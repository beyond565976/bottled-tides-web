(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Yc="180",zf=0,Il=1,Of=2,_u=1,yu=2,di=3,xi=0,Kt=1,Qe=2,Ni=0,$i=1,bi=2,Nl=3,Dl=4,kf=5,qi=100,Bf=101,Hf=102,Gf=103,Vf=104,Wf=200,Xf=201,jf=202,qf=203,Kr=204,$r=205,Yf=206,Kf=207,$f=208,Zf=209,Jf=210,Qf=211,ed=212,td=213,nd=214,Zr=0,Jr=1,Qr=2,Is=3,ec=4,tc=5,nc=6,ic=7,Mu=0,id=1,sd=2,Di=0,ad=1,od=2,rd=3,wu=4,cd=5,ld=6,hd=7,Fl="attached",ud="detached",Su=300,Ns=301,Ds=302,sc=303,ac=304,Vo=306,Gn=1e3,Li=1001,Do=1002,Jt=1003,Tu=1004,fa=1005,rn=1006,Ao=1007,Yn=1008,Qn=1009,Eu=1010,Au=1011,ya=1012,Kc=1013,Ji=1014,kn=1015,Ua=1016,$c=1017,Zc=1018,Ma=1020,Ru=35902,Cu=35899,Pu=1021,Lu=1022,An=1023,wa=1026,Sa=1027,Jc=1028,Qc=1029,Iu=1030,el=1031,tl=1033,Ro=33776,Co=33777,Po=33778,Lo=33779,oc=35840,rc=35841,cc=35842,lc=35843,hc=36196,uc=37492,fc=37496,dc=37808,pc=37809,mc=37810,gc=37811,vc=37812,xc=37813,bc=37814,_c=37815,yc=37816,Mc=37817,wc=37818,Sc=37819,Tc=37820,Ec=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Lc=36284,Ic=36285,Nc=36286,Ta=2300,Ea=2301,Jo=2302,Ul=2400,zl=2401,Ol=2402,fd=2500,dd=0,Nu=1,Dc=2,pd=3200,md=3201,Du=0,gd=1,Ci="",Ft="srgb",ln="srgb-linear",Fo="linear",Et="srgb",ns=7680,kl=519,vd=512,xd=513,bd=514,Fu=515,_d=516,yd=517,Md=518,wd=519,Fc=35044,Bl="300 es",Kn=2e3,Uo=2001;class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hl=1234567;const ga=Math.PI/180,Fs=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function nl(s,e){return(s%e+e)%e}function Sd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Td(s,e,t){return s!==e?(t-s)/(e-s):0}function va(s,e,t){return(1-t)*s+t*e}function Ed(s,e,t,n){return va(s,e,1-Math.exp(-t*n))}function Ad(s,e=1){return e-Math.abs(nl(s,e*2)-e)}function Rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Cd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Pd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ld(s,e){return s+Math.random()*(e-s)}function Id(s){return s*(.5-Math.random())}function Nd(s){s!==void 0&&(Hl=s);let e=Hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dd(s){return s*ga}function Fd(s){return s*Fs}function Ud(s){return(s&s-1)===0&&s!==0}function zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kd(s,e,t,n,i){const a=Math.cos,o=Math.sin,r=a(t/2),l=o(t/2),c=a((e+n)/2),h=o((e+n)/2),u=a((e-n)/2),f=o((e-n)/2),d=a((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(r*h,l*u,l*f,r*c);break;case"YZY":s.set(l*f,r*h,l*u,r*c);break;case"ZXZ":s.set(l*u,l*f,r*h,r*c);break;case"XZX":s.set(r*h,l*m,l*d,r*c);break;case"YXY":s.set(l*d,r*h,l*m,r*c);break;case"ZYZ":s.set(l*m,l*d,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const St={DEG2RAD:ga,RAD2DEG:Fs,generateUUID:Pn,clamp:at,euclideanModulo:nl,mapLinear:Sd,inverseLerp:Td,lerp:va,damp:Ed,pingpong:Ad,smoothstep:Rd,smootherstep:Cd,randInt:Pd,randFloat:Ld,randFloatSpread:Id,seededRandom:Nd,degToRad:Dd,radToDeg:Fd,isPowerOfTwo:Ud,ceilPowerOfTwo:zd,floorPowerOfTwo:Od,setQuaternionFromProperEuler:kd,normalize:Mt,denormalize:zn};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*i+e.x,this.y=a*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,o,r){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=a[o+0],d=a[o+1],m=a[o+2],x=a[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-r;const p=l*f+c*d+h*m+u*x,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const M=Math.sqrt(b),y=Math.atan2(M,p*_);g=Math.sin(g*y)/M,r=Math.sin(r*y)/M}const v=r*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-r){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,o){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[o],f=a[o+1],d=a[o+2],m=a[o+3];return e[t]=r*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-r*d,e[t+2]=c*m+h*d+r*f-l*u,e[t+3]=h*m-r*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),u=r(a/2),f=l(n/2),d=l(i/2),m=l(a/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],o=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+r+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(o-i)*d}else if(n>r&&n>u){const d=2*Math.sqrt(1+n-r-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(a+c)/d}else if(r>u){const d=2*Math.sqrt(1+r-n-u);this._w=(a-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-r);this._w=(o-i)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,o=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*r+i*c-a*l,this._y=i*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-i*r,this._w=o*h-n*r-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*e._w+n*e._x+i*e._y+a*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*i-r*n),h=2*(r*t-a*i),u=2*(a*n-o*t);return this.x=t+l*c+o*u-r*h,this.y=n+l*h+r*c-a*u,this.z=i+l*u+a*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,o=t.x,r=t.y,l=t.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qo=new I,Gl=new cn;class nt{constructor(e,t,n,i,a,o,r,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,r,l,c)}set(e,t,n,i,a,o,r,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=r,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],b=i[4],v=i[7],M=i[2],y=i[5],A=i[8];return a[0]=o*x+r*_+l*M,a[3]=o*g+r*b+l*y,a[6]=o*p+r*v+l*A,a[1]=c*x+h*_+u*M,a[4]=c*g+h*b+u*y,a[7]=c*p+h*v+u*A,a[2]=f*x+d*_+m*M,a[5]=f*g+d*b+m*y,a[8]=f*p+d*v+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*r*c-n*a*h+n*r*l+i*a*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*o-r*c,f=r*l-h*a,d=c*a-o*l,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(r*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-r*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+e,-i*c,i*l,-i*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(er.makeScale(e,t)),this}rotate(e){return this.premultiply(er.makeRotation(-e)),this}translate(e,t){return this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const er=new nt;function Uu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){const s=Aa("canvas");return s.style.display="block",s}const Vl={};function Ra(s){s in Vl||(Vl[s]=!0,console.warn(s))}function Hd(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Wl=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const s={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Et&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?Fo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,o){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ln]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}const dt=Gd();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let is;class Vd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=Aa("canvas")),is.width=e.width,is.height=e.height;const i=is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=gi(a[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class il{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(tr(i[o].image)):a.push(tr(i[o]))}else a=tr(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const nr=new I;class Wt extends Gs{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=Li,i=Li,a=rn,o=Yn,r=An,l=Qn,c=Wt.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Pn(),this.name="",this.source=new il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Su;Wt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,i=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(d+1)/2,M=(p+1)/2,y=(h+f)/4,A=(u+x)/4,E=(m+g)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=y/n,a=A/n):v>M?v<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),n=y/i,a=E/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=A/a,i=E/a),this.set(n,i,a,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends Gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Wt(i);this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new il(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zu extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(a,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}const i=e.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Xa.subVectors(this.max,$s),ss.subVectors(e.a,$s),as.subVectors(e.b,$s),os.subVectors(e.c,$s),_i.subVectors(as,ss),yi.subVectors(os,as),Oi.subVectors(ss,os);let t=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!ir(t,ss,as,os,Xa)||(t=[1,0,0,0,1,0,0,0,1],!ir(t,ss,as,os,Xa))?!1:(ja.crossVectors(_i,yi),t=[ja.x,ja.y,ja.z],ir(t,ss,as,os,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,Wa=new Ln,ss=new I,as=new I,os=new I,_i=new I,yi=new I,Oi=new I,$s=new I,Xa=new I,ja=new I,ki=new I;function ir(s,e,t,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){ki.fromArray(s,a);const r=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Yd=new Ln,Zs=new I,sr=new I;class ii{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let i=0;for(let a=0,o=e.length;a<o;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const t=Zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(sr)),this.expandByPoint(Zs.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ci=new I,ar=new I,qa=new I,Mi=new I,or=new I,Ya=new I,rr=new I;class za{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ar.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(ar);const a=e.distanceTo(t)*.5,o=-this.direction.dot(qa),r=Mi.dot(this.direction),l=-Mi.dot(qa),c=Mi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-r,f=o*r-l,m=a*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*r)+f*(o*u+f+2*l)+c}else f=a,u=Math.max(0,-(o*f+r)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(o*f+r)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*a+r)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(o*a+r)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=o>0?-a:a,u=Math.max(0,-(o*f+r)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ar).addScaledVector(qa,f),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),i=ci.dot(ci)-n*n,a=e.radius*e.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),u>=0?(r=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(r=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,a){or.subVectors(t,e),Ya.subVectors(n,e),rr.crossVectors(or,Ya);let o=this.direction.dot(rr),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Mi.subVectors(this.origin,e);const l=r*this.direction.dot(Ya.crossVectors(Mi,Ya));if(l<0)return null;const c=r*this.direction.dot(or.cross(Mi));if(c<0||l+c>o)return null;const h=-r*Mi.dot(rr);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,n,i,a,o,r,l,c,h,u,f,d,m,x,g){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,r,l,c,h,u,f,d,m,x,g)}set(e,t,n,i,a,o,r,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),a=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=o*h,d=o*u,m=r*h,x=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-r*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*r,t[4]=m*r-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-r,t[2]=d*r-m,t[6]=x+f*r,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*r,t[4]=-o*u,t[8]=m+d*r,t[1]=d+m*r,t[5]=o*h,t[9]=x-f*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,m=r*h,x=r*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,m=r*l,x=r*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-r*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,d=o*c,m=r*l,x=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=r*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,$d)}lookAt(e,t,n){const i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),wi.crossVectors(n,mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),wi.crossVectors(n,mn)),wi.normalize(),Ka.crossVectors(mn,wi),i[0]=wi.x,i[4]=Ka.x,i[8]=mn.x,i[1]=wi.y,i[5]=Ka.y,i[9]=mn.y,i[2]=wi.z,i[6]=Ka.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],b=n[7],v=n[11],M=n[15],y=i[0],A=i[4],E=i[8],S=i[12],w=i[1],L=i[5],F=i[9],k=i[13],B=i[2],W=i[6],X=i[10],C=i[14],D=i[3],H=i[7],Z=i[11],Q=i[15];return a[0]=o*y+r*w+l*B+c*D,a[4]=o*A+r*L+l*W+c*H,a[8]=o*E+r*F+l*X+c*Z,a[12]=o*S+r*k+l*C+c*Q,a[1]=h*y+u*w+f*B+d*D,a[5]=h*A+u*L+f*W+d*H,a[9]=h*E+u*F+f*X+d*Z,a[13]=h*S+u*k+f*C+d*Q,a[2]=m*y+x*w+g*B+p*D,a[6]=m*A+x*L+g*W+p*H,a[10]=m*E+x*F+g*X+p*Z,a[14]=m*S+x*k+g*C+p*Q,a[3]=_*y+b*w+v*B+M*D,a[7]=_*A+b*L+v*W+M*H,a[11]=_*E+b*F+v*X+M*Z,a[15]=_*S+b*k+v*C+M*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],o=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+a*l*u-i*c*u-a*r*f+n*c*f+i*r*d-n*l*d)+x*(+t*l*d-t*c*f+a*o*f-i*o*d+i*c*h-a*l*h)+g*(+t*c*u-t*r*d-a*o*u+n*o*d+a*r*h-n*c*h)+p*(-i*r*h-t*l*u+t*r*f+i*o*u-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*c-x*f*c+x*l*d-r*g*d-u*l*p+r*f*p,b=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*r*d-o*x*d-h*r*p+o*u*p,M=m*u*l-h*x*l-m*r*f+o*x*f+h*r*g-o*u*g,y=t*_+n*b+i*v+a*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/y;return e[0]=_*A,e[1]=(x*f*a-u*g*a-x*i*d+n*g*d+u*i*p-n*f*p)*A,e[2]=(r*g*a-x*l*a+x*i*c-n*g*c-r*i*p+n*l*p)*A,e[3]=(u*l*a-r*f*a-u*i*c+n*f*c+r*i*d-n*l*d)*A,e[4]=b*A,e[5]=(h*g*a-m*f*a+m*i*d-t*g*d-h*i*p+t*f*p)*A,e[6]=(m*l*a-o*g*a-m*i*c+t*g*c+o*i*p-t*l*p)*A,e[7]=(o*f*a-h*l*a+h*i*c-t*f*c-o*i*d+t*l*d)*A,e[8]=v*A,e[9]=(m*u*a-h*x*a-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*a-m*r*a+m*n*c-t*x*c-o*n*p+t*r*p)*A,e[11]=(h*r*a-o*u*a-h*n*c+t*u*c+o*n*d-t*r*d)*A,e[12]=M*A,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*r*i-o*x*i-m*n*l+t*x*l+o*n*g-t*r*g)*A,e[15]=(o*u*i-h*r*i+h*n*l-t*u*l-o*n*f+t*r*f)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,o=e.x,r=e.y,l=e.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*o,0,c*l-i*r,h*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,o){return this.set(1,n,a,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,o=t._y,r=t._z,l=t._w,c=a+a,h=o+o,u=r+r,f=a*c,d=a*h,m=a*u,x=o*h,g=o*u,p=r*u,_=l*c,b=l*h,v=l*u,M=n.x,y=n.y,A=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+v)*M,i[2]=(m-b)*M,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+p))*y,i[6]=(g+_)*y,i[7]=0,i[8]=(m+b)*A,i[9]=(g-_)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=rs.set(i[0],i[1],i[2]).length();const o=rs.set(i[4],i[5],i[6]).length(),r=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);const c=1/a,h=1/o,u=1/r;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=r,this}makePerspective(e,t,n,i,a,o,r=Kn,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,x;if(l)m=a/(o-a),x=o*a/(o-a);else if(r===Kn)m=-(o+a)/(o-a),x=-2*o*a/(o-a);else if(r===Uo)m=-o/(o-a),x=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,o,r=Kn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,x;if(l)m=1/(o-a),x=o/(o-a);else if(r===Kn)m=-2/(o-a),x=-(o+a)/(o-a);else if(r===Uo)m=-1/(o-a),x=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new I,Nn=new ze,Kd=new I(0,0,0),$d=new I(1,1,1),wi=new I,Ka=new I,mn=new I,jl=new ze,ql=new cn;class hn{constructor(e=0,t=0,n=0,i=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],o=i[4],r=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const Yl=new I,cs=new cn,li=new ze,$a=new I,Js=new I,Jd=new I,Qd=new cn,Kl=new I(1,0,0),$l=new I(0,1,0),Zl=new I(0,0,1),Jl={type:"added"},ep={type:"removed"},ls={type:"childadded",child:null},cr={type:"childremoved",child:null};class xt extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new I,t=new hn,n=new cn,i=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new nt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Zl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Js,$a,this.up):li.lookAt($a,Js,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),cs.setFromRotationMatrix(li),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),cr.child=e,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(r=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(e.materials,this.material[l]));i.material=r}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new I(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new I,hi=new I,lr=new I,ui=new I,hs=new I,us=new I,Ql=new I,hr=new I,ur=new I,fr=new I,dr=new pt,pr=new pt,mr=new pt;class En{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Dn.subVectors(i,t),hi.subVectors(n,t),lr.subVectors(e,t);const o=Dn.dot(Dn),r=Dn.dot(hi),l=Dn.dot(lr),c=hi.dot(hi),h=hi.dot(lr),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-r*h)*f,m=(o*h-r*l)*f;return a.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,a,o,r,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(r,ui.z),l)}static getInterpolatedAttribute(e,t,n,i,a,o){return dr.setScalar(0),pr.setScalar(0),mr.setScalar(0),dr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(dr,a.x),o.addScaledVector(pr,a.y),o.addScaledVector(mr,a.z),o}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),hi.subVectors(e,t),Dn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Dn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return En.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let o,r;hs.subVectors(i,n),us.subVectors(a,n),hr.subVectors(e,n);const l=hs.dot(hr),c=us.dot(hr);if(l<=0&&c<=0)return t.copy(n);ur.subVectors(e,i);const h=hs.dot(ur),u=us.dot(ur);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(hs,o);fr.subVectors(e,a);const d=hs.dot(fr),m=us.dot(fr);if(m>=0&&d<=m)return t.copy(a);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return r=c/(c-m),t.copy(n).addScaledVector(us,r);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Ql.subVectors(a,i),r=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(Ql,r);const p=1/(g+x+f);return o=x*p,r=f*p,t.copy(n).addScaledVector(hs,o).addScaledVector(us,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Za={h:0,s:0,l:0};function gr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=nl(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=gr(o,a,e+1/3),this.g=gr(o,a,e),this.b=gr(o,a,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ft){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=Ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return dt.workingToColorSpace(en.copy(this),e),Math.round(at(en.r*255,0,255))*65536+Math.round(at(en.g*255,0,255))*256+Math.round(at(en.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(en.copy(this),t);const n=en.r,i=en.g,a=en.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ft){dt.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Za);const n=va(Si.h,Za.h,t),i=va(Si.s,Za.s,t),a=va(Si.l,Za.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ue;Ue.NAMES=Ou;let tp=0;class Bn extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=$i,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=$r,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(t){const a=i(e.textures),o=i(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ki extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new I,Ja=new pe;let np=0;class bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),a=Mt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}}class ku extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bu extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ip=0;const Mn=new ze,vr=new xt,fs=new I,gn=new Ln,Qs=new Ln,Yt=new I;class ht extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Bu:ku)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];gn.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];Qs.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(gn.min,Qs.min),gn.expandByPoint(Yt),Yt.addVectors(gn.max,Qs.max),gn.expandByPoint(Yt)):(gn.expandByPoint(Qs.min),gn.expandByPoint(Qs.max))}gn.getCenter(n);let i=0;for(let a=0,o=e.count;a<o;a++)Yt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Yt.fromBufferAttribute(r,c),l&&(fs.fromBufferAttribute(e,c),Yt.add(fs)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let E=0;E<n.count;E++)r[E]=new I,l[E]=new I;const c=new I,h=new I,u=new I,f=new pe,d=new pe,m=new pe,x=new I,g=new I;function p(E,S,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(a,E),d.fromBufferAttribute(a,S),m.fromBufferAttribute(a,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),r[E].add(x),r[S].add(x),r[w].add(x),l[E].add(g),l[S].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,S=_.length;E<S;++E){const w=_[E],L=w.start,F=w.count;for(let k=L,B=L+F;k<B;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new I,v=new I,M=new I,y=new I;function A(E){M.fromBufferAttribute(i,E),y.copy(M);const S=r[E];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(y,S);const L=v.dot(l[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,L)}for(let E=0,S=_.length;E<S;++E){const w=_[E],L=w.start,F=w.count;for(let k=L,B=L+F;k<B;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,a=new I,o=new I,r=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,a),u.subVectors(i,a),h.cross(u),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){r.isInterleavedBufferAttribute?d=l[x]*r.data.stride+r.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=e(l,n);t.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new ze,Bi=new za,Qa=new ii,th=new I,eo=new I,to=new I,no=new I,xr=new I,io=new I,nh=new I,so=new I;class Ne extends xt{constructor(e=new ht,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const r=this.morphTargetInfluences;if(a&&r){io.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],u=a[l];h!==0&&(xr.fromBufferAttribute(u,e),o?io.addScaledVector(xr,h):io.addScaledVector(xr.sub(t),h))}t.add(io)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(a),Bi.copy(e.ray).recast(e.near),!(Qa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Qa,th)===null||Bi.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(a).invert(),Bi.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){const y=r.getX(v),A=r.getX(v+1),E=r.getX(v+2);i=ao(this,p,e,n,c,h,u,y,A,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(r.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=r.getX(g),b=r.getX(g+1),v=r.getX(g+2);i=ao(this,o,e,n,c,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){const y=v,A=v+1,E=v+2;i=ao(this,p,e,n,c,h,u,y,A,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=g,b=g+1,v=g+2;i=ao(this,o,e,n,c,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function sp(s,e,t,n,i,a,o,r){let l;if(e.side===Kt?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,e.side===xi,r),l===null)return null;so.copy(r),so.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:s}}function ao(s,e,t,n,i,a,o,r,l,c){s.getVertexPosition(r,eo),s.getVertexPosition(l,to),s.getVertexPosition(c,no);const h=sp(s,e,t,n,eo,to,no,nh);if(h){const u=new I;En.getBarycoord(nh,eo,to,no,u),i&&(h.uv=En.getInterpolatedAttribute(i,r,l,c,u,new pe)),a&&(h.uv1=En.getInterpolatedAttribute(a,r,l,c,u,new pe)),o&&(h.normal=En.getInterpolatedAttribute(o,r,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new I,materialIndex:0};En.getNormal(eo,to,no,f.normal),h.face=f,h.barycoord=u}return h}class Ye extends ht{constructor(e=1,t=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,a,0),m("z","y","x",1,-1,n,t,-e,o,a,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function m(x,g,p,_,b,v,M,y,A,E,S){const w=v/A,L=M/E,F=v/2,k=M/2,B=y/2,W=A+1,X=E+1;let C=0,D=0;const H=new I;for(let Z=0;Z<X;Z++){const Q=Z*L-k;for(let se=0;se<W;se++){const ue=se*w-F;H[x]=ue*_,H[g]=Q*b,H[p]=B,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[p]=y>0?1:-1,h.push(H.x,H.y,H.z),u.push(se/A),u.push(1-Z/E),C+=1}}for(let Z=0;Z<E;Z++)for(let Q=0;Q<A;Q++){const se=f+Q+W*Z,ue=f+Q+W*(Z+1),ve=f+(Q+1)+W*(Z+1),de=f+(Q+1)+W*Z;l.push(se,ue,de),l.push(ue,ve,de),D+=6}r.addGroup(d,D,S),d+=D,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){const e={};for(let t=0;t<s.length;t++){const n=Us(s[t]);for(const i in n)e[i]=n[i]}return e}function ap(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const op={clone:Us,merge:an};var rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gu extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new I,ih=new pe,sh=new pe;class on extends Gu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,n,i,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ds=-90,ps=1;class lp extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(ds,ps,e,t);i.layers=this.layers,this.add(i);const a=new on(ds,ps,e,t);a.layers=this.layers,this.add(a);const o=new on(ds,ps,e,t);o.layers=this.layers,this.add(o);const r=new on(ds,ps,e,t);r.layers=this.layers,this.add(r);const l=new on(ds,ps,e,t);l.layers=this.layers,this.add(l);const c=new on(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,o,r,l]=t;for(const c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Vu extends Wt{constructor(e=[],t=Ns,n,i,a,o,r,l,c,h){super(e,t,n,i,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hp extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),a=new ei({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Ni});a.uniforms.tEquirect.value=t;const o=new Ne(i,a),r=t.minFilter;return t.minFilter===Yn&&(t.minFilter=rn),new lp(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(a)}}class kt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const up={type:"move"};class br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(up)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wu extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new I;class Ca{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),a=Mt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ju extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ms;const ea=new I,gs=new I,vs=new I,xs=new pe,ta=new pe,qu=new ze,oo=new I,na=new I,ro=new I,ah=new pe,_r=new pe,oh=new pe;class fp extends xt{constructor(e=new ju){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xu(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Ca(n,3,0,!1)),ms.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-vs.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const o=this.center;co(oo.set(-.5,-.5,0),vs,o,gs,i,a),co(na.set(.5,-.5,0),vs,o,gs,i,a),co(ro.set(.5,.5,0),vs,o,gs,i,a),ah.set(0,0),_r.set(1,0),oh.set(1,1);let r=e.ray.intersectTriangle(oo,na,ro,!1,ea);if(r===null&&(co(na.set(-.5,.5,0),vs,o,gs,i,a),_r.set(0,1),r=e.ray.intersectTriangle(oo,ro,na,!1,ea),r===null))return;const l=e.ray.origin.distanceTo(ea);l<e.near||l>e.far||t.push({distance:l,point:ea.clone(),uv:En.getInterpolation(ea,oo,na,ro,ah,_r,oh,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function co(s,e,t,n,i,a){xs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ta.x=a*xs.x-i*xs.y,ta.y=i*xs.x+a*xs.y):ta.copy(xs),s.copy(e),s.x+=ta.x,s.y+=ta.y,s.applyMatrix4(qu)}const rh=new I,ch=new pt,lh=new pt,dp=new I,hh=new ze,lo=new I,yr=new ii,uh=new ze,Mr=new za;class pp extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fl,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),e.ray.intersectsSphere(yr)!==!1&&(uh.copy(i).invert(),Mr.copy(e.ray).applyMatrix4(uh),!(this.boundingBox!==null&&Mr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ch.fromBufferAttribute(i.attributes.skinIndex,e),lh.fromBufferAttribute(i.attributes.skinWeight,e),rh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const o=lh.getComponent(a);if(o!==0){const r=ch.getComponent(a);hh.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(dp.copy(rh).applyMatrix4(hh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Yu extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class al extends Wt{constructor(e=null,t=1,n=1,i,a,o,r,l,c=Jt,h=Jt,u,f){super(null,o,r,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fh=new ze,mp=new ze;class ol{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,o=e.length;a<o;a++){const r=e[a]?e[a].matrixWorld:mp;fh.multiplyMatrices(r,t[a]),fh.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ol(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new al(t,e,e,An,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const a=e.bones[n];let o=t[a];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),o=new Yu),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){const o=t[i];e.bones.push(o.uuid);const r=n[i];e.boneInverses.push(r.toArray())}return e}}class ti extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new ze,dh=new ze,ho=[],ph=new Ln,gp=new ze,ia=new Ne,sa=new ii;class yt extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),ph.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(ph)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),sa.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,bs),dh.multiplyMatrices(n,bs),ia.matrixWorld=dh,ia.raycast(e,ho);for(let o=0,r=ho.length;o<r;o++){const l=ho[o];l.instanceId=a,l.object=this,t.push(l)}ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(i*this.count),i,this.count,Jc,kn));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=i*e;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wr=new I,vp=new I,xp=new nt;class Ri{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=wr.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xp.getNormalMatrix(e),i=this.coplanarPoint(wr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new ii,bp=new pe(.5,.5),uo=new I;class rl{constructor(e=new Ri,t=new Ri,n=new Ri,i=new Ri,a=new Ri,o=new Ri){this.planes=[e,t,n,i,a,o]}set(e,t,n,i,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){const i=this.planes,a=e.elements,o=a[0],r=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],m=a[8],x=a[9],g=a[10],p=a[11],_=a[12],b=a[13],v=a[14],M=a[15];if(i[0].setComponents(c-o,d-h,p-m,M-_).normalize(),i[1].setComponents(c+o,d+h,p+m,M+_).normalize(),i[2].setComponents(c+r,d+u,p+x,M+b).normalize(),i[3].setComponents(c-r,d-u,p-x,M-b).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,p-g,M-v).normalize();else if(i[4].setComponents(c-l,d-f,p-g,M-v).normalize(),t===Kn)i[5].setComponents(c+l,d+f,p+g,M+v).normalize();else if(t===Uo)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=bp.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(uo.x=i.normal.x>0?e.max.x:e.min.x,uo.y=i.normal.y>0?e.max.y:e.min.y,uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ku extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zo=new I,Oo=new I,mh=new ze,aa=new za,fo=new ii,Sr=new I,gh=new I;class cl extends xt{constructor(e=new ht,t=new Ku){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)zo.fromBufferAttribute(t,i-1),Oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=zo.distanceTo(Oo);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=a,e.ray.intersectsSphere(fo)===!1)return;mh.copy(i).invert(),aa.copy(e.ray).applyMatrix4(mh);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),_=h.getX(x+1),b=po(this,e,aa,l,p,_,x);b&&t.push(b)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=po(this,e,aa,l,x,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=po(this,e,aa,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=po(this,e,aa,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function po(s,e,t,n,i,a,o){const r=s.geometry.attributes.position;if(zo.fromBufferAttribute(r,i),Oo.fromBufferAttribute(r,a),t.distanceSqToSegment(zo,Oo,Sr,gh)>n)return;Sr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Sr);if(!(c<e.near||c>e.far))return{distance:c,point:gh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const vh=new I,xh=new I;class Uc extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)vh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vh.distanceTo(xh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _p extends cl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $u extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bh=new ze,zc=new za,mo=new ii,go=new I;class Pa extends xt{constructor(e=new ht,t=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=a,e.ray.intersectsSphere(mo)===!1)return;bh.copy(i).invert(),zc.copy(e.ray).applyMatrix4(bh);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);go.fromBufferAttribute(u,g),_h(go,g,l,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)go.fromBufferAttribute(u,m),_h(go,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function _h(s,e,t,n,i,a,o){const r=zc.distanceSqToPoint(s);if(r<t){const l=new I;zc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Zu extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Jt,this.minFilter=Jt,this.generateMipmaps=!1,this.needsUpdate=!0}}class Oa extends Wt{constructor(e,t,n,i,a,o,r,l,c){super(e,t,n,i,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ju extends Wt{constructor(e,t,n=Ji,i,a,o,r=Jt,l=Jt,c,h=wa,u=1){if(h!==wa&&h!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qu extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class La extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],o=[],r=[],l=[],c=new I,h=new pe;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Le extends ht{constructor(e=1,t=1,n=1,i=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function _(){const v=new I,M=new I;let y=0;const A=(t-e)/n;for(let E=0;E<=a;E++){const S=[],w=E/a,L=w*(t-e)+e;for(let F=0;F<=i;F++){const k=F/i,B=k*l+r,W=Math.sin(B),X=Math.cos(B);M.x=L*W,M.y=-w*n+g,M.z=L*X,u.push(M.x,M.y,M.z),v.set(W,A,X).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-w),S.push(m++)}x.push(S)}for(let E=0;E<i;E++)for(let S=0;S<a;S++){const w=x[S][E],L=x[S+1][E],F=x[S+1][E+1],k=x[S][E+1];(e>0||S!==0)&&(h.push(w,L,k),y+=3),(t>0||S!==a-1)&&(h.push(L,F,k),y+=3)}c.addGroup(p,y,0),p+=y}function b(v){const M=m,y=new pe,A=new I;let E=0;const S=v===!0?e:t,w=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;const L=m;for(let F=0;F<=i;F++){const B=F/i*l+r,W=Math.cos(B),X=Math.sin(B);A.x=S*X,A.y=g*w,A.z=S*W,u.push(A.x,A.y,A.z),f.push(0,w,0),y.x=W*.5+.5,y.y=X*.5*w+.5,d.push(y.x,y.y),m++}for(let F=0;F<i;F++){const k=M+F,B=L+F;v===!0?h.push(B,B+1,k):h.push(B+1,B,k),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Le(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends Le{constructor(e=1,t=1,n=32,i=1,a=!1,o=0,r=Math.PI*2){super(0,e,t,n,i,a,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(e){return new bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],o=[];r(i),c(n),h(),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(a.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const b=new I,v=new I,M=new I;for(let y=0;y<t.length;y+=3)d(t[y+0],b),d(t[y+1],v),d(t[y+2],M),l(b,v,M,_)}function l(_,b,v,M){const y=M+1,A=[];for(let E=0;E<=y;E++){A[E]=[];const S=_.clone().lerp(v,E/y),w=b.clone().lerp(v,E/y),L=y-E;for(let F=0;F<=L;F++)F===0&&E===y?A[E][F]=S:A[E][F]=S.clone().lerp(w,F/L)}for(let E=0;E<y;E++)for(let S=0;S<2*(y-E)-1;S++){const w=Math.floor(S/2);S%2===0?(f(A[E][w+1]),f(A[E+1][w]),f(A[E][w])):(f(A[E][w+1]),f(A[E+1][w+1]),f(A[E+1][w]))}}function c(_){const b=new I;for(let v=0;v<a.length;v+=3)b.x=a[v+0],b.y=a[v+1],b.z=a[v+2],b.normalize().multiplyScalar(_),a[v+0]=b.x,a[v+1]=b.y,a[v+2]=b.z}function h(){const _=new I;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const v=g(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;o.push(v,1-M)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){const b=o[_+0],v=o[_+2],M=o[_+4],y=Math.max(b,v,M),A=Math.min(b,v,M);y>.9&&A<.1&&(b<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function f(_){a.push(_.x,_.y,_.z)}function d(_,b){const v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){const _=new I,b=new I,v=new I,M=new I,y=new pe,A=new pe,E=new pe;for(let S=0,w=0;S<a.length;S+=9,w+=6){_.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),v.set(a[S+6],a[S+7],a[S+8]),y.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),M.copy(_).add(b).add(v).divideScalar(3);const L=g(M);x(y,w+0,_,L),x(A,w+2,b,L),x(E,w+4,v,L)}}function x(_,b,v,M){M<0&&_.x===1&&(o[b]=_.x-1),v.x===0&&v.z===0&&(o[b]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.vertices,e.indices,e.radius,e.details)}}class Xo extends Wo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xo(e.radius,e.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let o;t?o=t:o=e*n[a-1];let r=0,l=a-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-o,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(a-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const o=this.getPoint(i),r=this.getPoint(a),l=t||(o.isVector2?new pe:new I);return l.copy(r).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],a=[],o=[],r=new I,l=new ze;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new I)}a[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],r),o[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),o[d]=o[d-1].clone(),r.crossVectors(i[d-1],i[d]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(at(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(r,m))}o[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(at(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(r.crossVectors(a[0],a[e]))>0&&(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ll extends si{constructor(e=0,t=0,n=1,i=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new pe){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(o?a=0:a=i),this.aClockwise===!0&&!o&&(a===i?a=-i:a=a-i);const r=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yp extends ll{constructor(e,t,n,i,a,o){super(e,t,n,n,i,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let s=0,e=0,t=0,n=0;function i(a,o,r,l){s=a,e=r,t=-3*a+3*o-2*r-l,n=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){i(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,u){let f=(o-a)/c-(r-a)/(c+h)+(r-o)/h,d=(r-o)/h-(l-o)/(h+u)+(l-r)/u;f*=h,d*=h,i(o,r,f,d)},calc:function(a){const o=a*a,r=o*a;return s+e*a+t*o+n*r}}}const vo=new I,Tr=new hl,Er=new hl,Ar=new hl;class $n extends si{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,a=i.length,o=(a-(this.closed?0:1))*e;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%a]:(vo.subVectors(i[0],i[1]).add(i[0]),c=vo);const u=i[r%a],f=i[(r+1)%a];if(this.closed||r+2<a?h=i[(r+2)%a]:(vo.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Tr.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Er.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Ar.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Tr.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Er.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ar.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tr.calc(l),Er.calc(l),Ar.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yh(s,e,t,n,i){const a=(n-e)*.5,o=(i-t)*.5,r=s*s,l=s*r;return(2*t-2*n+a+o)*l+(-3*t+3*n-2*a-o)*r+a*s+t}function Mp(s,e){const t=1-s;return t*t*e}function wp(s,e){return 2*(1-s)*s*e}function Sp(s,e){return s*s*e}function xa(s,e,t,n){return Mp(s,e)+wp(s,t)+Sp(s,n)}function Tp(s,e){const t=1-s;return t*t*t*e}function Ep(s,e){const t=1-s;return 3*t*t*s*e}function Ap(s,e){return 3*(1-s)*s*s*e}function Rp(s,e){return s*s*s*e}function ba(s,e,t,n,i){return Tp(s,e)+Ep(s,t)+Ap(s,n)+Rp(s,i)}class ef extends si{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){const n=t,i=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ba(e,i.x,a.x,o.x,r.x),ba(e,i.y,a.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends si{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ba(e,i.x,a.x,o.x,r.x),ba(e,i.y,a.y,o.y,r.y),ba(e,i.z,a.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tf extends si{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends si{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nf extends si{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,i=this.v0,a=this.v1,o=this.v2;return n.set(xa(e,i.x,a.x,o.x),xa(e,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sf extends si{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,o=this.v2;return n.set(xa(e,i.x,a.x,o.x),xa(e,i.y,a.y,o.y),xa(e,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ul extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,i=this.points,a=(i.length-1)*e,o=Math.floor(a),r=a-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(r,l.x,c.x,h.x,u.x),yh(r,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:yp,CatmullRomCurve3:$n,CubicBezierCurve:ef,CubicBezierCurve3:Cp,EllipseCurve:ll,LineCurve:tf,LineCurve3:Pp,QuadraticBezierCurve:nf,QuadraticBezierCurve3:sf,SplineCurve:ul});class Lp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const o=i[a]-n,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const o=a[i],r=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ko[i.type]().fromJSON(i))}return this}}class Mh extends Lp{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tf(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new nf(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,o){const r=new ef(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ul(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,i,a,o),this}absarc(e,t,n,i,a,o){return this.absellipse(e,t,n,n,i,a,o),this}ellipse(e,t,n,i,a,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,o,r,l),this}absellipse(e,t,n,i,a,o,r,l){const c=new ll(e,t,n,i,a,o,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jo extends Mh{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Mh().fromJSON(i))}return this}}function Ip(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=af(s,0,i,t,!0);const o=[];if(!a||a.next===a.prev)return o;let r,l,c;if(n&&(a=zp(s,e,a,t)),s.length>80*t){r=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const d=s[f],m=s[f+1];d<r&&(r=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-r,u-l),c=c!==0?32767/c:0}return Ia(a,o,t,r,l,c,0),o}function af(s,e,t,n,i){let a;if(i===Yp(s,e,t,n)>0)for(let o=e;o<t;o+=n)a=wh(o/n|0,s[o],s[o+1],a);else for(let o=t-n;o>=e;o-=n)a=wh(o/n|0,s[o],s[o+1],a);return a&&zs(a,a.next)&&(Da(a),a=a.next),a}function es(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(zs(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(s,e,t,n,i,a,o){if(!s)return;!o&&a&&Gp(s,n,i,a);let r=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(a?Dp(s,n,i,a):Np(s)){e.push(l.i,s.i,c.i),Da(s),s=c.next,r=c.next;continue}if(s=c,s===r){o?o===1?(s=Fp(es(s),e),Ia(s,e,t,n,i,a,2)):o===2&&Up(s,e,t,n,i,a):Ia(es(s),e,t,n,i,a,1);break}}}function Np(s){const e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;const i=e.x,a=t.x,o=n.x,r=e.y,l=t.y,c=n.y,h=Math.min(i,a,o),u=Math.min(r,l,c),f=Math.max(i,a,o),d=Math.max(r,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&da(i,r,a,l,o,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Dp(s,e,t,n){const i=s.prev,a=s,o=s.next;if(Ot(i,a,o)>=0)return!1;const r=i.x,l=a.x,c=o.x,h=i.y,u=a.y,f=o.y,d=Math.min(r,l,c),m=Math.min(h,u,f),x=Math.max(r,l,c),g=Math.max(h,u,f),p=Oc(d,m,e,t,n),_=Oc(x,g,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&da(r,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&da(r,h,l,u,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&da(r,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&da(r,h,l,u,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fp(s,e){let t=s;do{const n=t.prev,i=t.next.next;!zs(n,i)&&rf(n,t,t.next,i)&&Na(n,i)&&Na(i,n)&&(e.push(n.i,t.i,i.i),Da(t),Da(t.next),t=s=i),t=t.next}while(t!==s);return es(t)}function Up(s,e,t,n,i,a){let o=s;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&Xp(o,r)){let l=cf(o,r);o=es(o,o.next),l=es(l,l.next),Ia(o,e,t,n,i,a,0),Ia(l,e,t,n,i,a,0);return}r=r.next}o=o.next}while(o!==s)}function zp(s,e,t,n){const i=[];for(let a=0,o=e.length;a<o;a++){const r=e[a]*n,l=a<o-1?e[a+1]*n:s.length,c=af(s,r,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Wp(c))}i.sort(Op);for(let a=0;a<i.length;a++)t=kp(i[a],t);return t}function Op(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function kp(s,e){const t=Bp(s,e);if(!t)return e;const n=cf(t,s);return es(n,n.next),es(t,t.next)}function Bp(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,o;if(zs(s,t))return t;do{if(zs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const r=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&of(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);Na(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Hp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==r);return o}function Hp(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Gp(s,e,t,n){let i=s;do i.z===0&&(i.z=Oc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Vp(i)}function Vp(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let o=n,r=0;for(let c=0;c<t&&(r++,o=o.nextZ,!!o);c++);let l=t;for(;r>0||l>0&&o;)r!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,r--):(i=o,o=o.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=o}a.nextZ=null,t*=2}while(e>1);return s}function Oc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Wp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function of(s,e,t,n,i,a,o,r){return(i-o)*(e-r)>=(s-o)*(a-r)&&(s-o)*(n-r)>=(t-o)*(e-r)&&(t-o)*(a-r)>=(i-o)*(n-r)}function da(s,e,t,n,i,a,o,r){return!(s===o&&e===r)&&of(s,e,t,n,i,a,o,r)}function Xp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!jp(s,e)&&(Na(s,e)&&Na(e,s)&&qp(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||zs(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function zs(s,e){return s.x===e.x&&s.y===e.y}function rf(s,e,t,n){const i=bo(Ot(s,e,t)),a=bo(Ot(s,e,n)),o=bo(Ot(t,n,s)),r=bo(Ot(t,n,e));return!!(i!==a&&o!==r||i===0&&xo(s,t,e)||a===0&&xo(s,n,e)||o===0&&xo(t,s,n)||r===0&&xo(t,e,n))}function xo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function bo(s){return s>0?1:s<0?-1:0}function jp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Na(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function qp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function cf(s,e){const t=kc(s.i,s.x,s.y),n=kc(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function wh(s,e,t,n){const i=kc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(s,e,t,n){let i=0;for(let a=e,o=t-n;a<t;a+=n)i+=(s[o]-s[a])*(s[a+1]+s[o+1]),o=a;return i}class Kp{static triangulate(e,t,n=2){return Ip(e,t,n)}}class Ts{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return Ts.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];Sh(e),Th(n,e);let o=e.length;t.forEach(Sh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Th(n,t[l]);const r=Kp.triangulate(n,i);for(let l=0;l<r.length;l+=3)a.push(r.slice(l,l+3));return a}}function Sh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Th(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ka extends ht{constructor(e=new jo([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];o(c)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(a,2)),this.computeVertexNormals();function o(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$p;let b,v=!1,M,y,A,E;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,M=p.computeFrenetFrames(h,!1),y=new I,A=new I,E=new I),f||(g=0,d=0,m=0,x=0);const S=r.extractPoints(c);let w=S.shape;const L=S.holes;if(!Ts.isClockWise(w)){w=w.reverse();for(let U=0,q=L.length;U<q;U++){const j=L[U];Ts.isClockWise(j)&&(L[U]=j.reverse())}}function k(U){const j=10000000000000001e-36;let K=U[0];for(let oe=1;oe<=U.length;oe++){const le=oe%U.length,ne=U[le],xe=ne.x-K.x,Ae=ne.y-K.y,N=xe*xe+Ae*Ae,R=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(K.x),Math.abs(K.y)),$=j*R*R;if(N<=$){U.splice(le,1),oe--;continue}K=ne}}k(w),L.forEach(k);const B=L.length,W=w;for(let U=0;U<B;U++){const q=L[U];w=w.concat(q)}function X(U,q,j){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(q,j)}const C=w.length;function D(U,q,j){let K,oe,le;const ne=U.x-q.x,xe=U.y-q.y,Ae=j.x-U.x,N=j.y-U.y,R=ne*ne+xe*xe,$=ne*N-xe*Ae;if(Math.abs($)>Number.EPSILON){const ae=Math.sqrt(R),me=Math.sqrt(Ae*Ae+N*N),fe=q.x-xe/ae,Ge=q.y+ne/ae,Se=j.x-N/me,ke=j.y+Ae/me,Be=((Se-fe)*N-(ke-Ge)*Ae)/(ne*N-xe*Ae);K=fe+ne*Be-U.x,oe=Ge+xe*Be-U.y;const be=K*K+oe*oe;if(be<=2)return new pe(K,oe);le=Math.sqrt(be/2)}else{let ae=!1;ne>Number.EPSILON?Ae>Number.EPSILON&&(ae=!0):ne<-Number.EPSILON?Ae<-Number.EPSILON&&(ae=!0):Math.sign(xe)===Math.sign(N)&&(ae=!0),ae?(K=-xe,oe=ne,le=Math.sqrt(R)):(K=ne,oe=xe,le=Math.sqrt(R/2))}return new pe(K/le,oe/le)}const H=[];for(let U=0,q=W.length,j=q-1,K=U+1;U<q;U++,j++,K++)j===q&&(j=0),K===q&&(K=0),H[U]=D(W[U],W[j],W[K]);const Z=[];let Q,se=H.concat();for(let U=0,q=B;U<q;U++){const j=L[U];Q=[];for(let K=0,oe=j.length,le=oe-1,ne=K+1;K<oe;K++,le++,ne++)le===oe&&(le=0),ne===oe&&(ne=0),Q[K]=D(j[K],j[le],j[ne]);Z.push(Q),se=se.concat(Q)}let ue;if(g===0)ue=Ts.triangulateShape(W,L);else{const U=[],q=[];for(let j=0;j<g;j++){const K=j/g,oe=d*Math.cos(K*Math.PI/2),le=m*Math.sin(K*Math.PI/2)+x;for(let ne=0,xe=W.length;ne<xe;ne++){const Ae=X(W[ne],H[ne],le);re(Ae.x,Ae.y,-oe),K===0&&U.push(Ae)}for(let ne=0,xe=B;ne<xe;ne++){const Ae=L[ne];Q=Z[ne];const N=[];for(let R=0,$=Ae.length;R<$;R++){const ae=X(Ae[R],Q[R],le);re(ae.x,ae.y,-oe),K===0&&N.push(ae)}K===0&&q.push(N)}}ue=Ts.triangulateShape(U,q)}const ve=ue.length,de=m+x;for(let U=0;U<C;U++){const q=f?X(w[U],se[U],de):w[U];v?(A.copy(M.normals[0]).multiplyScalar(q.x),y.copy(M.binormals[0]).multiplyScalar(q.y),E.copy(b[0]).add(A).add(y),re(E.x,E.y,E.z)):re(q.x,q.y,0)}for(let U=1;U<=h;U++)for(let q=0;q<C;q++){const j=f?X(w[q],se[q],de):w[q];v?(A.copy(M.normals[U]).multiplyScalar(j.x),y.copy(M.binormals[U]).multiplyScalar(j.y),E.copy(b[U]).add(A).add(y),re(E.x,E.y,E.z)):re(j.x,j.y,u/h*U)}for(let U=g-1;U>=0;U--){const q=U/g,j=d*Math.cos(q*Math.PI/2),K=m*Math.sin(q*Math.PI/2)+x;for(let oe=0,le=W.length;oe<le;oe++){const ne=X(W[oe],H[oe],K);re(ne.x,ne.y,u+j)}for(let oe=0,le=L.length;oe<le;oe++){const ne=L[oe];Q=Z[oe];for(let xe=0,Ae=ne.length;xe<Ae;xe++){const N=X(ne[xe],Q[xe],K);v?re(N.x,N.y+b[h-1].y,b[h-1].x+j):re(N.x,N.y,u+j)}}}te(),G();function te(){const U=i.length/3;if(f){let q=0,j=C*q;for(let K=0;K<ve;K++){const oe=ue[K];V(oe[2]+j,oe[1]+j,oe[0]+j)}q=h+g*2,j=C*q;for(let K=0;K<ve;K++){const oe=ue[K];V(oe[0]+j,oe[1]+j,oe[2]+j)}}else{for(let q=0;q<ve;q++){const j=ue[q];V(j[2],j[1],j[0])}for(let q=0;q<ve;q++){const j=ue[q];V(j[0]+C*h,j[1]+C*h,j[2]+C*h)}}n.addGroup(U,i.length/3-U,0)}function G(){const U=i.length/3;let q=0;ie(W,q),q+=W.length;for(let j=0,K=L.length;j<K;j++){const oe=L[j];ie(oe,q),q+=oe.length}n.addGroup(U,i.length/3-U,1)}function ie(U,q){let j=U.length;for(;--j>=0;){const K=j;let oe=j-1;oe<0&&(oe=U.length-1);for(let le=0,ne=h+g*2;le<ne;le++){const xe=C*le,Ae=C*(le+1),N=q+K+xe,R=q+oe+xe,$=q+oe+Ae,ae=q+K+Ae;z(N,R,$,ae)}}}function re(U,q,j){l.push(U),l.push(q),l.push(j)}function V(U,q,j){O(U),O(q),O(j);const K=i.length/3,oe=_.generateTopUV(n,i,K-3,K-2,K-1);T(oe[0]),T(oe[1]),T(oe[2])}function z(U,q,j,K){O(U),O(q),O(K),O(q),O(j),O(K);const oe=i.length/3,le=_.generateSideWallUV(n,i,oe-6,oe-3,oe-2,oe-1);T(le[0]),T(le[1]),T(le[3]),T(le[1]),T(le[2]),T(le[3])}function O(U){i.push(l[U*3+0]),i.push(l[U*3+1]),i.push(l[U*3+2])}function T(U){a.push(U.x),a.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zp(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,o=e.shapes.length;a<o;a++){const r=t[e.shapes[a]];n.push(r)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ko[i.type]().fromJSON(i)),new ka(n,e.options)}}const $p={generateTopUV:function(s,e,t,n,i){const a=e[t*3],o=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new pe(a,o),new pe(r,l),new pe(c,h)]},generateSideWallUV:function(s,e,t,n,i,a){const o=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[a*3],g=e[a*3+1],p=e[a*3+2];return Math.abs(r-h)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-u),new pe(f,1-m),new pe(x,1-p)]:[new pe(r,1-l),new pe(h,1-u),new pe(d,1-m),new pe(g,1-p)]}};function Zp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vs extends Wo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vs(e.radius,e.detail)}}class qo extends ht{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],h=1/t,u=new I,f=new pe,d=new I,m=new I,x=new I;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){const b=n+_*h*i,v=Math.sin(b),M=Math.cos(b);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*M,o.push(u.x,u.y,u.z),f.x=_/t,f.y=y/(e.length-1),r.push(f.x,f.y);const A=l[3*y+0]*v,E=l[3*y+1],S=l[3*y+0]*M;c.push(A,E,S)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){const v=b+_*e.length,M=v,y=v+e.length,A=v+e.length+1,E=v+1;a.push(M,y,E),a.push(A,E,y)}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(r,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.points,e.segments,e.phiStart,e.phiLength)}}class mt extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,o=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,u=e/r,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const _=p*f-o;for(let b=0;b<c;b++){const v=b*u-a;m.push(v,-_,0),x.push(0,0,1),g.push(b/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const b=_+c*p,v=_+c*(p+1),M=_+1+c*(p+1),y=_+1+c*p;d.push(b,v,y),d.push(v,M,y)}this.setIndex(d),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.width,e.height,e.widthSegments,e.heightSegments)}}class st extends ht{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const y=M/t;u.x=-e*Math.cos(i+y*a)*Math.sin(o+b*r),u.y=e*Math.cos(o+b*r),u.z=e*Math.sin(i+y*a)*Math.sin(o+b*r),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(y+v,1-b),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=h[p][_+1],v=h[p][_],M=h[p+1][_],y=h[p+1][_+1];(p!==0||o>0)&&d.push(b,v,y),(p!==n-1||l<Math.PI)&&d.push(v,M,y)}this.setIndex(d),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class At extends ht{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const o=[],r=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const x=m/i*a,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),r.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vi extends ht{constructor(e=new sf(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};const o=e.computeFrenetFrames(t,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new I,l=new I,c=new pe;let h=new I;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function x(){for(let b=0;b<t;b++)g(b);g(a===!1?t:0),_(),p()}function g(b){h=e.getPointAt(b/t,h);const v=o.normals[b],M=o.binormals[b];for(let y=0;y<=i;y++){const A=y/i*Math.PI*2,E=Math.sin(A),S=-Math.cos(A);l.x=S*v.x+E*M.x,l.y=S*v.y+E*M.y,l.z=S*v.z+E*M.z,l.normalize(),f.push(l.x,l.y,l.z),r.x=h.x+n*l.x,r.y=h.y+n*l.y,r.z=h.z+n*l.z,u.push(r.x,r.y,r.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){const M=(i+1)*(b-1)+(v-1),y=(i+1)*b+(v-1),A=(i+1)*b+v,E=(i+1)*(b-1)+v;m.push(M,y,E),m.push(y,A,E)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vi(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class vt extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ai extends vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Jp extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qp extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _o(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function e0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function t0(s){function e(i,a){return s[i]-s[a]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Eh(s,e,t){const n=s.length,i=new s.constructor(n);for(let a=0,o=0;o!==n;++a){const r=t[a]*e;for(let l=0;l!==e;++l)i[o++]=s[r+l]}return i}function lf(s,e,t,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(e.push(a.time),t.push(...o)),a=s[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(e.push(a.time),o.toArray(t,t.length)),a=s[i++];while(a!==void 0);else do o=a[n],o!==void 0&&(e.push(a.time),t.push(o)),a=s[i++];while(a!==void 0)}class Ba{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let r=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(a=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=a)){const r=t[1];e<r&&(n=2,a=r);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){const r=n+o>>>1;e<t[r]?o=r:n=r+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let o=0;o!==i;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class n0 extends Ba{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,o=e+1,r=i[a],l=i[o];if(r===void 0)switch(this.getSettings_().endingStart){case zl:a=e,r=2*t-n;break;case Ol:a=i.length-2,r=t+i[a]-i[a+1];break;default:a=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:o=e,l=2*n-t;break;case Ol:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let M=0;M!==r;++M)a[M]=p*o[h+M]+_*o[c+M]+b*o[l+M]+v*o[u+M];return a}}class i0 extends Ba{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==r;++f)a[f]=o[c+f]*u+o[l+f]*h;return a}}class s0 extends Ba{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Vn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new s0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let a=0,o=i-1;for(;a!==i&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==i){a>=o&&(o=Math.max(o,1),a=o-1);const r=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==a;r++){const l=n[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),e=!1;break}o=l}if(i!==void 0&&e0(i))for(let r=0,l=i.length;r!==l;++r){const c=i[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jo,a=e.length-1;let o=1;for(let r=1;r<a;++r){let l=!1;const c=e[r],h=e[r+1];if(c!==h&&(r!==1||c!==e[0]))if(i)l=!0;else{const u=r*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(r!==o){e[o]=e[r];const u=r*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(a>0){e[o]=e[a];for(let r=a*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[r+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Ea;class Ws extends Vn{constructor(e,t,n){super(e,t,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ta;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class hf extends Vn{constructor(e,t,n,i){super(e,t,n,i)}}hf.prototype.ValueTypeName="color";class Os extends Vn{constructor(e,t,n,i){super(e,t,n,i)}}Os.prototype.ValueTypeName="number";class a0 extends Ba{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(n-t)/(i-t);let c=e*r;for(let h=c+r;c!==h;c+=4)cn.slerpFlat(a,0,o,c-r,o,c,l);return a}}class ks extends Vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new a0(this.times,this.values,this.getValueSize(),e)}}ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends Vn{constructor(e,t,n){super(e,t,n)}}Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ta;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Vn{constructor(e,t,n,i){super(e,t,n,i)}}Bs.prototype.ValueTypeName="vector";class o0{constructor(e="",t=-1,n=[],i=fd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,r=n.length;o!==r;++o)t.push(c0(n[o]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,o=n.length;a!==o;++a)t.push(Vn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,o=[];for(let r=0;r<a;r++){let l=[],c=[];l.push((r+a-1)%a,r,(r+1)%a),c.push(0,1,0);const h=t0(l);l=Eh(l,1,h),c=Eh(c,1,h),!i&&l[0]===0&&(l.push(a),c.push(c[0])),o.push(new Os(".morphTargetInfluences["+t[r].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let r=0,l=e.length;r<l;r++){const c=e[r],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const r in i)o.push(this.CreateFromMorphTargetSequence(r,i[r],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];lf(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],a=e.name||"default",o=e.fps||30,r=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){const b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new Os(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{const d=".bones["+t[u].name+"]";n(Bs,d+".position",f,"pos",i),n(ks,d+".quaternion",f,"rot",i),n(Bs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(a,l,i,r)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function r0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return hf;case"quaternion":return ks;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function c0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=r0(s.type);if(s.times===void 0){const t=[],n=[];lf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class l0{constructor(e,t,n){const i=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){r++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,r),o===r&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const uf=new l0;class js{constructor(e){this.manager=e!==void 0?e:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}js.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class h0 extends Error{constructor(e,t){super(e),this.response=t}}class ff extends js{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=mi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=fi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){_();function _(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let y=0,A=h.length;y<A;y++){const E=h[y];E.onProgress&&E.onProgress(M)}p.enqueue(v),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new h0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,r));case"json":return c.json();default:if(r==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(r),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{mi.add(`file:${e}`,c);const h=fi[e];delete fi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _s=new WeakMap;class u0 extends js{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);else{let u=_s.get(o);u===void 0&&(u=[],_s.set(o,u)),u.push({onLoad:t,onError:i})}return o}const r=Aa("img");function l(){h(),t&&t(this);const u=_s.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}_s.delete(this),a.manager.itemEnd(e)}function c(u){h(),i&&i(u),mi.remove(`image:${e}`);const f=_s.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}_s.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,r),a.manager.itemStart(e),r.src=e,r}}class fl extends js{constructor(e){super(e)}load(e,t,n,i){const a=new Wt,o=new u0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){a.image=r,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class Yo extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class f0 extends Yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Rr=new ze,Ah=new I,Rh=new I;class dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Rr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class d0 extends dl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class p0 extends Yo{constructor(e,t,n=0,i=Math.PI/3,a=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=o,this.map=null,this.shadow=new d0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ch=new ze,oa=new I,Cr=new I;class m0 extends dl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),n.position.copy(oa),Cr.copy(n.position),Cr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cr),n.updateMatrixWorld(),i.makeTranslation(-oa.x,-oa.y,-oa.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth)}}class g0 extends Yo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pl extends Gu{constructor(e=-1,t=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class v0 extends dl{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bc extends Yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new v0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _a{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Pr=new WeakMap;class x0 extends js{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(a.manager.itemStart(e),o.then){o.then(c=>{if(Pr.has(o)===!0)i&&i(Pr.get(o)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(c),a.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader,r.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Pr.set(l,c),mi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class b0 extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ml="\\[\\]\\.:\\/",_0=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",y0="[^"+ml.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",gl),w0=/(WCOD+)?/.source.replace("WCOD",y0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),E0=new RegExp("^"+M0+w0+S0+T0+"$"),A0=["material","materials","bones","map"];class R0{constructor(e,t,n){const i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new wt.Composite(e,t,n):new wt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){const t=E0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);A0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let o=0;o<a.length;o++){const r=a[o];if(r.name===t||r.uuid===t)return r;const l=n(r.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=wt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?r=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=R0;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Ph=new ze;class C0{constructor(e,t,n=0,i=1/0){this.ray=new za(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Lh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Hc(e[i],this,n,t);return n.sort(Lh),n}}function Lh(s,e){return s.distance-e.distance}function Hc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let o=0,r=a.length;o<r;o++)Hc(a[o],e,t,!0)}}function Ih(s,e,t,n){const i=P0(n);switch(t){case Pu:return s*e;case Jc:return s*e/i.components*i.byteLength;case Qc:return s*e/i.components*i.byteLength;case Iu:return s*e*2/i.components*i.byteLength;case el:return s*e*2/i.components*i.byteLength;case Lu:return s*e*3/i.components*i.byteLength;case An:return s*e*4/i.components*i.byteLength;case tl:return s*e*4/i.components*i.byteLength;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:case lc:return Math.max(s,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(s,8)*Math.max(e,8)/2;case hc:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pc:case Lc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ic:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(s){switch(s){case Qn:case Eu:return{byteLength:1,components:1};case ya:case Au:case Ua:return{byteLength:2,components:1};case $c:case Zc:return{byteLength:2,components:4};case Ji:case Kc:case kn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);function df(){let s=null,e=!1,t=null,n=null;function i(a,o){t(a,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function L0(s){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),r.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,r),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(s.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:a,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:I0,alphahash_pars_fragment:N0,alphamap_fragment:D0,alphamap_pars_fragment:F0,alphatest_fragment:U0,alphatest_pars_fragment:z0,aomap_fragment:O0,aomap_pars_fragment:k0,batching_pars_vertex:B0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:j0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:$0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:Q0,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:rm,colorspace_fragment:cm,colorspace_pars_fragment:lm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Sm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:wm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Im,lights_fragment_end:Nm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:zm,map_fragment:Om,map_pars_fragment:km,map_particle_fragment:Bm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:jm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:Km,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:rg,project_vertex:cg,dithering_fragment:lg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:vg,skinning_pars_vertex:xg,skinning_vertex:bg,skinnormal_vertex:_g,specularmap_fragment:yg,specularmap_pars_fragment:Mg,tonemapping_fragment:wg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Lg,background_frag:Ig,backgroundCube_vert:Ng,backgroundCube_frag:Dg,cube_vert:Fg,cube_frag:Ug,depth_vert:zg,depth_frag:Og,distanceRGBA_vert:kg,distanceRGBA_frag:Bg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:jg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Kg,meshmatcap_frag:$g,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Qg,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:a1,points_frag:o1,shadow_vert:r1,shadow_frag:c1,sprite_vert:l1,sprite_frag:h1},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qn={basic:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:an([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:an([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:an([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:an([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:an([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:an([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:an([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:an([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};qn.physical={uniforms:an([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const yo={r:0,b:0,g:0},Gi=new hn,u1=new ze;function f1(s,e,t,n,i,a,o){const r=new Ue(0);let l=a===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1;const M=m(b);M===null?p(r,l):M&&M.isColor&&(p(M,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const M=m(v);M&&(M.isCubeTexture||M.mapping===Vo)?(h===void 0&&(h=new Ne(new Ye(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Us(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(Gi)),h.material.toneMapped=dt.getTransfer(M.colorSpace)!==Et,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ne(new mt(2,2),new ei({name:"BackgroundMaterial",uniforms:Us(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(yo,Hu(s)),n.buffers.color.setClear(yo.r,yo.g,yo.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,v=1){r.set(b),l=v,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(r,l)},render:x,addToRenderList:g,dispose:_}}function d1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,o=!1;function r(w,L,F,k,B){let W=!1;const X=u(k,F,L);a!==X&&(a=X,c(a.object)),W=d(w,k,F,B),W&&m(w,k,F,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(w,L,F,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,F){const k=F.wireframe===!0;let B=n[w.id];B===void 0&&(B={},n[w.id]=B);let W=B[L.id];W===void 0&&(W={},B[L.id]=W);let X=W[k];return X===void 0&&(X=f(l()),W[k]=X),X}function f(w){const L=[],F=[],k=[];for(let B=0;B<t;B++)L[B]=0,F[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:w,attributes:{},index:null}}function d(w,L,F,k){const B=a.attributes,W=L.attributes;let X=0;const C=F.getAttributes();for(const D in C)if(C[D].location>=0){const Z=B[D];let Q=W[D];if(Q===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;X++}return a.attributesNum!==X||a.index!==k}function m(w,L,F,k){const B={},W=L.attributes;let X=0;const C=F.getAttributes();for(const D in C)if(C[D].location>=0){let Z=W[D];Z===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));const Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),B[D]=Q,X++}a.attributes=B,a.attributesNum=X,a.index=k}function x(){const w=a.newAttributes;for(let L=0,F=w.length;L<F;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const F=a.newAttributes,k=a.enabledAttributes,B=a.attributeDivisors;F[w]=1,k[w]===0&&(s.enableVertexAttribArray(w),k[w]=1),B[w]!==L&&(s.vertexAttribDivisor(w,L),B[w]=L)}function _(){const w=a.newAttributes,L=a.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==w[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function b(w,L,F,k,B,W,X){X===!0?s.vertexAttribIPointer(w,L,F,B,W):s.vertexAttribPointer(w,L,F,k,B,W)}function v(w,L,F,k){x();const B=k.attributes,W=F.getAttributes(),X=L.defaultAttributeValues;for(const C in W){const D=W[C];if(D.location>=0){let H=B[C];if(H===void 0&&(C==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),C==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){const Z=H.normalized,Q=H.itemSize,se=e.get(H);if(se===void 0)continue;const ue=se.buffer,ve=se.type,de=se.bytesPerElement,te=ve===s.INT||ve===s.UNSIGNED_INT||H.gpuType===Kc;if(H.isInterleavedBufferAttribute){const G=H.data,ie=G.stride,re=H.offset;if(G.isInstancedInterleavedBuffer){for(let V=0;V<D.locationSize;V++)p(D.location+V,G.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let V=0;V<D.locationSize;V++)g(D.location+V);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let V=0;V<D.locationSize;V++)b(D.location+V,Q/D.locationSize,ve,Z,ie*de,(re+Q/D.locationSize*V)*de,te)}else{if(H.isInstancedBufferAttribute){for(let G=0;G<D.locationSize;G++)p(D.location+G,H.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let G=0;G<D.locationSize;G++)g(D.location+G);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let G=0;G<D.locationSize;G++)b(D.location+G,Q/D.locationSize,ve,Z,Q*de,Q/D.locationSize*G*de,te)}}else if(X!==void 0){const Z=X[C];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(D.location,Z);break;case 3:s.vertexAttrib3fv(D.location,Z);break;case 4:s.vertexAttrib4fv(D.location,Z);break;default:s.vertexAttrib1fv(D.location,Z)}}}}_()}function M(){E();for(const w in n){const L=n[w];for(const F in L){const k=L[F];for(const B in k)h(k[B].object),delete k[B];delete L[F]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const F in L){const k=L[F];for(const B in k)h(k[B].object),delete k[B];delete L[F]}delete n[w.id]}function A(w){for(const L in n){const F=n[L];if(F[w.id]===void 0)continue;const k=F[w.id];for(const B in k)h(k[B].object),delete k[B];delete F[w.id]}}function E(){S(),o=!0,a!==i&&(a=i,c(a.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function p1(s,e,t){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function m1(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==An&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const E=A===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!E)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:M,maxSamples:y}}function g1(s){const e=this;let t=null,n=0,i=!1,a=!1;const o=new Ri,r=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||a&&!g)a?h(null):c();else{const _=a?0:n,b=_*4;let v=p.clippingState||null;l.value=v,v=h(m,f,b,d);for(let M=0;M!==b;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,_=f.matrixWorldInverse;r.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(_,r),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function v1(s){let e=new WeakMap;function t(o,r){return r===sc?o.mapping=Ns:r===ac&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===sc||r===ac)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hp(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Es=4,Nh=[.125,.215,.35,.446,.526,.582],Yi=20,Lr=new pl,Dh=new Ue;let Ir=null,Nr=0,Dr=0,Fr=!1;const ji=(1+Math.sqrt(5))/2,ys=1/ji,Fh=[new I(-ji,ys,0),new I(ji,ys,0),new I(-ys,0,ji),new I(ys,0,ji),new I(0,ji,-ys),new I(0,ji,ys),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],x1=new I;class Gc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){const{size:o=256,position:r=x1}=a;Ir=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,r),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ir,Nr,Dr),this._renderer.xr.enabled=Fr,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ir=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Ua,format:An,colorSpace:ln,depthBuffer:!1},i=Uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(a)),this._blurMaterial=_1(a,e,t)}return i}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Lr)}_sceneToCubeUV(e,t,n,i,a){const l=new on(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Dh),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new Ki({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new Ne(new Ye,x);let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Dh),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const M=this._cubeSize;Mo(i,v*M,b>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ns||e.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=e;const l=this._cubeSize;Mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Fh[(i-a-1)%Fh.length];this._blur(e,a-1,a,o,r)}t.autoClear=n}_blur(e,t,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",a),this._halfBlur(o,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ne(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),x=a/m,g=isFinite(a)?1+Math.floor(h*x):Yi;g>Yi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);const p=[];let _=0;for(let A=0;A<Yi;++A){const E=A/x,S=Math.exp(-E*E/2);p.push(S),A===0?_+=S:A<g&&(_+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;const v=this._sizeLods[i],M=3*v*(i>b-Es?i-b+Es:0),y=4*(this._cubeSize-v);Mo(t,M,y,3*v,2*v),l.setRenderTarget(t),l.render(u,Lr)}}function b1(s){const e=[],t=[],n=[];let i=s;const a=s-Es+1+Nh.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);t.push(r);let l=1/r;o>s-Es?l=Nh[o-s+Es-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let y=0;y<d;y++){const A=y%3*2/3-1,E=y>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(S,x*m*y),b.set(f,g*m*y);const w=[y,y,y,y,y,y];v.set(w,p*m*y)}const M=new ht;M.setAttribute("position",new bt(_,x)),M.setAttribute("uv",new bt(b,g)),M.setAttribute("faceIndex",new bt(v,p)),e.push(M),i>Es&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uh(s,e,t){const n=new Qi(s,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function _1(s,e,t){const n=new Float32Array(Yi),i=new I(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function zh(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Oh(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function y1(s){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===sc||l===ac,h=l===Ns||l===Ds;if(c||h){let u=e.get(r);const f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return t===null&&(t=new Gc(s)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Gc(s)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function M1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ra("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function w1(s,e,t,n){const i={},a=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const d=a.get(f);d&&(e.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function r(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let b=0,v=_.length;b<v;b+=3){const M=_[b+0],y=_[b+1],A=_[b+2];f.push(M,y,y,A,A,M)}}else if(m!==void 0){const _=m.array;x=m.version;for(let b=0,v=_.length/3-1;b<v;b+=3){const M=b+0,y=b+1,A=b+2;f.push(M,y,y,A,A,M)}}else return;const g=new(Uu(f)?Bu:ku)(f,1);g.version=x;const p=a.get(u);p&&e.remove(p),a.set(u,g)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function S1(s,e,t){let n;function i(f){n=f}let a,o;function r(f){a=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,a,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,a,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function T1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=r*(a/3);break;case s.LINES:t.lines+=r*(a/2);break;case s.LINE_STRIP:t.lines+=r*(a-1);break;case s.LINE_LOOP:t.lines+=r*a;break;case s.POINTS:t.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function E1(s,e,t){const n=new WeakMap,i=new pt;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(r);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=r.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*M*4*u),A=new zu(y,v,M,u);A.type=kn,A.needsUpdate=!0;const E=b*4;for(let w=0;w<u;w++){const L=g[w],F=p[w],k=_[w],B=v*M*4*w;for(let W=0;W<L.count;W++){const X=W*E;d===!0&&(i.fromBufferAttribute(L,W),y[B+X+0]=i.x,y[B+X+1]=i.y,y[B+X+2]=i.z,y[B+X+3]=0),m===!0&&(i.fromBufferAttribute(F,W),y[B+X+4]=i.x,y[B+X+5]=i.y,y[B+X+6]=i.z,y[B+X+7]=0),x===!0&&(i.fromBufferAttribute(k,W),y[B+X+8]=i.x,y[B+X+9]=i.y,y[B+X+10]=i.z,y[B+X+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new pe(v,M)},n.set(r,f),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=r.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function A1(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const pf=new Wt,kh=new Ju(1,1),mf=new zu,gf=new qd,vf=new Vu,Bh=[],Hh=[],Gh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function qs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Bh[i];if(a===void 0&&(a=new Float32Array(i),Bh[i]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,s[o].toArray(a,r)}return a}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ko(s,e){let t=Hh[e];t===void 0&&(t=new Int32Array(e),Hh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function R1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function C1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function P1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function L1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function I1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Wh.set(n),s.uniformMatrix2fv(this.addr,!1,Wh),qt(t,n)}}function N1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Vh.set(n),s.uniformMatrix3fv(this.addr,!1,Vh),qt(t,n)}}function D1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Gh.set(n),s.uniformMatrix4fv(this.addr,!1,Gh),qt(t,n)}}function F1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function U1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function z1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function O1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function k1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function B1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function H1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function G1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function V1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(kh.compareFunction=Fu,a=kh):a=pf,t.setTexture2D(e||a,i)}function W1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gf,i)}function X1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vf,i)}function j1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mf,i)}function q1(s){switch(s){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return L1;case 35674:return I1;case 35675:return N1;case 35676:return D1;case 5124:case 35670:return F1;case 35667:case 35671:return U1;case 35668:case 35672:return z1;case 35669:case 35673:return O1;case 5125:return k1;case 36294:return B1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return j1}}function Y1(s,e){s.uniform1fv(this.addr,e)}function K1(s,e){const t=qs(e,this.size,2);s.uniform2fv(this.addr,t)}function $1(s,e){const t=qs(e,this.size,3);s.uniform3fv(this.addr,t)}function Z1(s,e){const t=qs(e,this.size,4);s.uniform4fv(this.addr,t)}function J1(s,e){const t=qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Q1(s,e){const t=qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ev(s,e){const t=qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tv(s,e){s.uniform1iv(this.addr,e)}function nv(s,e){s.uniform2iv(this.addr,e)}function iv(s,e){s.uniform3iv(this.addr,e)}function sv(s,e){s.uniform4iv(this.addr,e)}function av(s,e){s.uniform1uiv(this.addr,e)}function ov(s,e){s.uniform2uiv(this.addr,e)}function rv(s,e){s.uniform3uiv(this.addr,e)}function cv(s,e){s.uniform4uiv(this.addr,e)}function lv(s,e,t){const n=this.cache,i=e.length,a=Ko(t,i);jt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||pf,a[o])}function hv(s,e,t){const n=this.cache,i=e.length,a=Ko(t,i);jt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||gf,a[o])}function uv(s,e,t){const n=this.cache,i=e.length,a=Ko(t,i);jt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||vf,a[o])}function fv(s,e,t){const n=this.cache,i=e.length,a=Ko(t,i);jt(n,a)||(s.uniform1iv(this.addr,a),qt(n,a));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||mf,a[o])}function dv(s){switch(s){case 5126:return Y1;case 35664:return K1;case 35665:return $1;case 35666:return Z1;case 35674:return J1;case 35675:return Q1;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return av;case 36294:return ov;case 36295:return rv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}class pv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q1(t.type)}}class mv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}}class gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(e,t[r.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function Xh(s,e){s.seq.push(e),s.map[e.id]=e}function vv(s,e,t){const n=s.name,i=n.length;for(Ur.lastIndex=0;;){const a=Ur.exec(n),o=Ur.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){Xh(t,c===void 0?new pv(r,s,e):new mv(r,s,e));break}else{let u=t.map[r];u===void 0&&(u=new gv(r),Xh(t,u)),t=u}}}class Io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),o=e.getUniformLocation(t,a.name);vv(a,o,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,o=t.length;a!==o;++a){const r=t[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function jh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const xv=37297;let bv=0;function _v(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const qh=new nt;function yv(s){dt._getMatrix(qh,dt.workingColorSpace,s);const e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Fo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+_v(s.getShaderSource(e),r)}else return a}function Mv(s,e){const t=yv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wv(s,e){let t;switch(e){case ad:t="Linear";break;case od:t="Reinhard";break;case rd:t="Cineon";break;case wu:t="ACESFilmic";break;case ld:t="AgX";break;case hd:t="Neutral";break;case cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wo=new I;function Sv(){dt.getLuminanceCoefficients(wo);const s=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Ev(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:s.getAttribLocation(e,o),locationSize:r}}return t}function pa(s){return s!==""}function Kh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $h(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(s){return s.replace(Rv,Pv)}const Cv=new Map;function Pv(s,e){let t=et[e];if(t===void 0){const n=Cv.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}const Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(s){return s.replace(Lv,Iv)}function Iv(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Jh(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_u?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===yu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Dv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ns:case Ds:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function Uv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mu:e="ENVMAP_BLENDING_MULTIPLY";break;case id:e="ENVMAP_BLENDING_MIX";break;case sd:e="ENVMAP_BLENDING_ADD";break}return e}function zv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ov(s,e,t,n){const i=s.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=Nv(t),c=Dv(t),h=Fv(t),u=Uv(t),f=zv(t),d=Tv(t),m=Ev(a),x=i.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(g=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?et.tonemapping_pars_fragment:"",t.toneMapping!==Di?wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),Sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Vc(o),o=Kh(o,t),o=$h(o,t),r=Vc(r),r=Kh(r,t),r=$h(r,t),o=Zh(o),r=Zh(r),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+g+o,v=_+p+r,M=jh(i,i.VERTEX_SHADER,b),y=jh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,y),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(L){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(y)||"",W=F.trim(),X=k.trim(),C=B.trim();let D=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,y);else{const Z=Yh(i,M,"vertex"),Q=Yh(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+Z+`
`+Q)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||C==="")&&(H=!1);H&&(L.diagnostics={runnable:D,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:C,prefix:p}})}i.deleteShader(M),i.deleteShader(y),E=new Io(i,x),S=Av(i,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,xv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=y,this}let kv=0;class Bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hv(e),t.set(e,n)),n}}class Hv{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}}function Gv(s,e,t,n,i,a,o){const r=new sl,l=new Bv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,L,F,k){const B=F.fog,W=k.geometry,X=S.isMeshStandardMaterial?F.environment:null,C=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),D=C&&C.mapping===Vo?C.image.height:null,H=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Q=Z!==void 0?Z.length:0;let se=0;W.morphAttributes.position!==void 0&&(se=1),W.morphAttributes.normal!==void 0&&(se=2),W.morphAttributes.color!==void 0&&(se=3);let ue,ve,de,te;if(H){const _t=qn[H];ue=_t.vertexShader,ve=_t.fragmentShader}else ue=S.vertexShader,ve=S.fragmentShader,l.update(S),de=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);const G=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),re=k.isInstancedMesh===!0,V=k.isBatchedMesh===!0,z=!!S.map,O=!!S.matcap,T=!!C,U=!!S.aoMap,q=!!S.lightMap,j=!!S.bumpMap,K=!!S.normalMap,oe=!!S.displacementMap,le=!!S.emissiveMap,ne=!!S.metalnessMap,xe=!!S.roughnessMap,Ae=S.anisotropy>0,N=S.clearcoat>0,R=S.dispersion>0,$=S.iridescence>0,ae=S.sheen>0,me=S.transmission>0,fe=Ae&&!!S.anisotropyMap,Ge=N&&!!S.clearcoatMap,Se=N&&!!S.clearcoatNormalMap,ke=N&&!!S.clearcoatRoughnessMap,Be=$&&!!S.iridescenceMap,be=$&&!!S.iridescenceThicknessMap,Pe=ae&&!!S.sheenColorMap,Ke=ae&&!!S.sheenRoughnessMap,Ve=!!S.specularMap,Re=!!S.specularColorMap,tt=!!S.specularIntensityMap,Y=me&&!!S.transmissionMap,Me=me&&!!S.thicknessMap,Te=!!S.gradientMap,Fe=!!S.alphaMap,_e=S.alphaTest>0,ge=!!S.alphaHash,He=!!S.extensions;let Je=Di;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Je=s.toneMapping);const Ct={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:ve,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:V,batchingColor:V&&k._colorsTexture!==null,instancing:re,instancingColor:re&&k.instanceColor!==null,instancingMorph:re&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ln,alphaToCoverage:!!S.alphaToCoverage,map:z,matcap:O,envMap:T,envMapMode:T&&C.mapping,envMapCubeUVHeight:D,aoMap:U,lightMap:q,bumpMap:j,normalMap:K,displacementMap:f&&oe,emissiveMap:le,normalMapObjectSpace:K&&S.normalMapType===gd,normalMapTangentSpace:K&&S.normalMapType===Du,metalnessMap:ne,roughnessMap:xe,anisotropy:Ae,anisotropyMap:fe,clearcoat:N,clearcoatMap:Ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:ke,dispersion:R,iridescence:$,iridescenceMap:Be,iridescenceThicknessMap:be,sheen:ae,sheenColorMap:Pe,sheenRoughnessMap:Ke,specularMap:Ve,specularColorMap:Re,specularIntensityMap:tt,transmission:me,transmissionMap:Y,thicknessMap:Me,gradientMap:Te,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:Fe,alphaTest:_e,alphaHash:ge,combine:S.combine,mapUv:z&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:q&&x(S.lightMap.channel),bumpMapUv:j&&x(S.bumpMap.channel),normalMapUv:K&&x(S.normalMap.channel),displacementMapUv:oe&&x(S.displacementMap.channel),emissiveMapUv:le&&x(S.emissiveMap.channel),metalnessMapUv:ne&&x(S.metalnessMap.channel),roughnessMapUv:xe&&x(S.roughnessMap.channel),anisotropyMapUv:fe&&x(S.anisotropyMap.channel),clearcoatMapUv:Ge&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(S.sheenRoughnessMap.channel),specularMapUv:Ve&&x(S.specularMap.channel),specularColorMapUv:Re&&x(S.specularColorMap.channel),specularIntensityMapUv:tt&&x(S.specularIntensityMap.channel),transmissionMapUv:Y&&x(S.transmissionMap.channel),thicknessMapUv:Me&&x(S.thicknessMap.channel),alphaMapUv:Fe&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(K||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(z||Fe),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:z&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qe,flipSided:S.side===Kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(w,S),b(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),w.gradientMap&&r.enable(22),S.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),S.push(r.mask)}function v(S){const w=m[S.type];let L;if(w){const F=qn[w];L=op.clone(F.uniforms)}else L=S.uniforms;return L}function M(S,w){let L;for(let F=0,k=h.length;F<k;F++){const B=h[F];if(B.cacheKey===w){L=B,++L.usedTimes;break}}return L===void 0&&(L=new Ov(s,w,S,a),h.push(L)),L}function y(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:E}}function Vv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let r=s.get(o);return r===void 0&&(r={},s.set(o,r)),r}function n(o){s.delete(o)}function i(o,r,l){s.get(o)[r]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function Wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function eu(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function r(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Wv),n.length>1&&n.sort(f||Qh),i.length>1&&i.sort(f||Qh)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:h,sort:c}}function Xv(){let s=new WeakMap;function e(n,i){const a=s.get(n);let o;return a===void 0?(o=new eu,s.set(n,[o])):i>=a.length?(o=new eu,a.push(o)):o=a[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function jv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function qv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Yv=0;function Kv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $v(s){const e=new jv,t=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new ze,o=new ze;function r(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,b=0,v=0,M=0,y=0,A=0;c.sort(Kv);for(let S=0,w=c.length;S<w;S++){const L=c[S],F=L.color,k=L.intensity,B=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*k,u+=F.g*k,f+=F.b*k;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],k);A++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=X,d++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(k),X.distance=B,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[x]=X;const C=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,C.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[x]=C.matrix,L.castShadow){const D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=W,v++}x++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(F).multiplyScalar(k),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const C=L.shadow,D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,D.shadowCameraNear=C.camera.near,D.shadowCameraFar=C.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(k),X.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=A,n.version=Yv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:r,setupView:l,state:n}}function tu(s){const e=new $v(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function Zv(s){let e=new WeakMap;function t(i,a=0){const o=e.get(i);let r;return o===void 0?(r=new tu(s),e.set(i,[r])):a>=o.length?(r=new tu(s),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function ex(s,e,t){let n=new rl;const i=new pe,a=new pe,o=new pt,r=new Jp({depthPacking:md}),l=new Qp,c={},h=t.maxTextureSize,u={[xi]:Kt,[Kt]:xi,[Qe]:Qe},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ht;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ne(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(y,A,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const S=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=p!==di&&this.type===di,B=p===di&&this.type!==di;for(let W=0,X=y.length;W<X;W++){const C=y[W],D=C.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const H=D.getFrameExtents();if(i.multiply(H),a.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/H.x),i.x=a.x*H.x,D.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/H.y),i.y=a.y*H.y,D.mapSize.y=a.y)),D.map===null||k===!0||B===!0){const Q=this.type!==di?{minFilter:Jt,magFilter:Jt}:{};D.map!==null&&D.map.dispose(),D.map=new Qi(i.x,i.y,Q),D.map.texture.name=C.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const Z=D.getViewportCount();for(let Q=0;Q<Z;Q++){const se=D.getViewport(Q);o.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),F.viewport(o),D.updateMatrices(C,Q),n=D.getFrustum(),v(A,E,D.camera,C,this.type)}D.isPointLightShadow!==!0&&this.type===di&&_(D,E),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,w,L)};function _(y,A){const E=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Qi(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,E,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,E,d,x,null)}function b(y,A,E,S){let w=null;const L=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?l:r,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=w.uuid,k=A.uuid;let B=c[F];B===void 0&&(B={},c[F]=B);let W=B[k];W===void 0&&(W=w.clone(),B[k]=W,A.addEventListener("dispose",M)),w=W}if(w.visible=A.visible,w.wireframe=A.wireframe,S===di?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=s.properties.get(w);F.light=E}return w}function v(y,A,E,S,w){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===di)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const k=e.update(y),B=y.material;if(Array.isArray(B)){const W=k.groups;for(let X=0,C=W.length;X<C;X++){const D=W[X],H=B[D.materialIndex];if(H&&H.visible){const Z=b(y,H,S,w);y.onBeforeShadow(s,y,A,E,k,Z,D),s.renderBufferDirect(E,null,k,Z,y,D),y.onAfterShadow(s,y,A,E,k,Z,D)}}}else if(B.visible){const W=b(y,B,S,w);y.onBeforeShadow(s,y,A,E,k,W,null),s.renderBufferDirect(E,null,k,W,y,null),y.onAfterShadow(s,y,A,E,k,W,null)}}const F=y.children;for(let k=0,B=F.length;k<B;k++)v(F[k],A,E,S,w)}function M(y){y.target.removeEventListener("dispose",M);for(const E in c){const S=c[E],w=y.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const tx={[Zr]:Jr,[Qr]:nc,[ec]:ic,[Is]:tc,[Jr]:Zr,[nc]:Qr,[ic]:ec,[tc]:Is};function nx(s,e){function t(){let Y=!1;const Me=new pt;let Te=null;const Fe=new pt(0,0,0,0);return{setMask:function(_e){Te!==_e&&!Y&&(s.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){Y=_e},setClear:function(_e,ge,He,Je,Ct){Ct===!0&&(_e*=Je,ge*=Je,He*=Je),Me.set(_e,ge,He,Je),Fe.equals(Me)===!1&&(s.clearColor(_e,ge,He,Je),Fe.copy(Me))},reset:function(){Y=!1,Te=null,Fe.set(-1,0,0,0)}}}function n(){let Y=!1,Me=!1,Te=null,Fe=null,_e=null;return{setReversed:function(ge){if(Me!==ge){const He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Me=ge;const Je=_e;_e=null,this.setClear(Je)}},getReversed:function(){return Me},setTest:function(ge){ge?G(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(ge){Te!==ge&&!Y&&(s.depthMask(ge),Te=ge)},setFunc:function(ge){if(Me&&(ge=tx[ge]),Fe!==ge){switch(ge){case Zr:s.depthFunc(s.NEVER);break;case Jr:s.depthFunc(s.ALWAYS);break;case Qr:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case ec:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case nc:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Fe=ge}},setLocked:function(ge){Y=ge},setClear:function(ge){_e!==ge&&(Me&&(ge=1-ge),s.clearDepth(ge),_e=ge)},reset:function(){Y=!1,Te=null,Fe=null,_e=null,Me=!1}}}function i(){let Y=!1,Me=null,Te=null,Fe=null,_e=null,ge=null,He=null,Je=null,Ct=null;return{setTest:function(_t){Y||(_t?G(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(_t){Me!==_t&&!Y&&(s.stencilMask(_t),Me=_t)},setFunc:function(_t,oi,Wn){(Te!==_t||Fe!==oi||_e!==Wn)&&(s.stencilFunc(_t,oi,Wn),Te=_t,Fe=oi,_e=Wn)},setOp:function(_t,oi,Wn){(ge!==_t||He!==oi||Je!==Wn)&&(s.stencilOp(_t,oi,Wn),ge=_t,He=oi,Je=Wn)},setLocked:function(_t){Y=_t},setClear:function(_t){Ct!==_t&&(s.clearStencil(_t),Ct=_t)},reset:function(){Y=!1,Me=null,Te=null,Fe=null,_e=null,ge=null,He=null,Je=null,Ct=null}}}const a=new t,o=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,M=null,y=null,A=new Ue(0,0,0),E=0,S=!1,w=null,L=null,F=null,k=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,C=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(D)[1]),X=C>=1):D.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),X=C>=2);let H=null,Z={};const Q=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),ue=new pt().fromArray(Q),ve=new pt().fromArray(se);function de(Y,Me,Te,Fe){const _e=new Uint8Array(4),ge=s.createTexture();s.bindTexture(Y,ge),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<Te;He++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Me,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(Me+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ge}const te={};te[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),G(s.DEPTH_TEST),o.setFunc(Is),j(!1),K(Il),G(s.CULL_FACE),U(Ni);function G(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function ie(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function re(Y,Me){return u[Y]!==Me?(s.bindFramebuffer(Y,Me),u[Y]=Me,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Me),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Me),!0):!1}function V(Y,Me){let Te=d,Fe=!1;if(Y){Te=f.get(Me),Te===void 0&&(Te=[],f.set(Me,Te));const _e=Y.textures;if(Te.length!==_e.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,He=_e.length;ge<He;ge++)Te[ge]=s.COLOR_ATTACHMENT0+ge;Te.length=_e.length,Fe=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,Fe=!0);Fe&&s.drawBuffers(Te)}function z(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}const O={[qi]:s.FUNC_ADD,[Bf]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};O[Gf]=s.MIN,O[Vf]=s.MAX;const T={[Wf]:s.ZERO,[Xf]:s.ONE,[jf]:s.SRC_COLOR,[Kr]:s.SRC_ALPHA,[Jf]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[Yf]:s.DST_ALPHA,[qf]:s.ONE_MINUS_SRC_COLOR,[$r]:s.ONE_MINUS_SRC_ALPHA,[Zf]:s.ONE_MINUS_DST_COLOR,[Kf]:s.ONE_MINUS_DST_ALPHA,[Qf]:s.CONSTANT_COLOR,[ed]:s.ONE_MINUS_CONSTANT_COLOR,[td]:s.CONSTANT_ALPHA,[nd]:s.ONE_MINUS_CONSTANT_ALPHA};function U(Y,Me,Te,Fe,_e,ge,He,Je,Ct,_t){if(Y===Ni){x===!0&&(ie(s.BLEND),x=!1);return}if(x===!1&&(G(s.BLEND),x=!0),Y!==kf){if(Y!==g||_t!==S){if((p!==qi||v!==qi)&&(s.blendEquation(s.FUNC_ADD),p=qi,v=qi),_t)switch(Y){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFunc(s.ONE,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,b=null,M=null,y=null,A.set(0,0,0),E=0,g=Y,S=_t}return}_e=_e||Me,ge=ge||Te,He=He||Fe,(Me!==p||_e!==v)&&(s.blendEquationSeparate(O[Me],O[_e]),p=Me,v=_e),(Te!==_||Fe!==b||ge!==M||He!==y)&&(s.blendFuncSeparate(T[Te],T[Fe],T[ge],T[He]),_=Te,b=Fe,M=ge,y=He),(Je.equals(A)===!1||Ct!==E)&&(s.blendColor(Je.r,Je.g,Je.b,Ct),A.copy(Je),E=Ct),g=Y,S=!1}function q(Y,Me){Y.side===Qe?ie(s.CULL_FACE):G(s.CULL_FACE);let Te=Y.side===Kt;Me&&(Te=!Te),j(Te),Y.blending===$i&&Y.transparent===!1?U(Ni):U(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),a.setMask(Y.colorWrite);const Fe=Y.stencilWrite;r.setTest(Fe),Fe&&(r.setMask(Y.stencilWriteMask),r.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),r.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),le(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(Y){w!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),w=Y)}function K(Y){Y!==zf?(G(s.CULL_FACE),Y!==L&&(Y===Il?s.cullFace(s.BACK):Y===Of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),L=Y}function oe(Y){Y!==F&&(X&&s.lineWidth(Y),F=Y)}function le(Y,Me,Te){Y?(G(s.POLYGON_OFFSET_FILL),(k!==Me||B!==Te)&&(s.polygonOffset(Me,Te),k=Me,B=Te)):ie(s.POLYGON_OFFSET_FILL)}function ne(Y){Y?G(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function xe(Y){Y===void 0&&(Y=s.TEXTURE0+W-1),H!==Y&&(s.activeTexture(Y),H=Y)}function Ae(Y,Me,Te){Te===void 0&&(H===null?Te=s.TEXTURE0+W-1:Te=H);let Fe=Z[Te];Fe===void 0&&(Fe={type:void 0,texture:void 0},Z[Te]=Fe),(Fe.type!==Y||Fe.texture!==Me)&&(H!==Te&&(s.activeTexture(Te),H=Te),s.bindTexture(Y,Me||te[Y]),Fe.type=Y,Fe.texture=Me)}function N(){const Y=Z[H];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Se(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ke(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pe(Y){ue.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),ue.copy(Y))}function Ke(Y){ve.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ve.copy(Y))}function Ve(Y,Me){let Te=c.get(Me);Te===void 0&&(Te=new WeakMap,c.set(Me,Te));let Fe=Te.get(Y);Fe===void 0&&(Fe=s.getUniformBlockIndex(Me,Y.name),Te.set(Y,Fe))}function Re(Y,Me){const Fe=c.get(Me).get(Y);l.get(Me)!==Fe&&(s.uniformBlockBinding(Me,Fe,Y.__bindingPointIndex),l.set(Me,Fe))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},H=null,Z={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,M=null,y=null,A=new Ue(0,0,0),E=0,S=!1,w=null,L=null,F=null,k=null,B=null,ue.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:G,disable:ie,bindFramebuffer:re,drawBuffers:V,useProgram:z,setBlending:U,setMaterial:q,setFlipSided:j,setCullFace:K,setLineWidth:oe,setPolygonOffset:le,setScissorTest:ne,activeTexture:xe,bindTexture:Ae,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:Be,texImage3D:be,updateUBOMapping:Ve,uniformBlockBinding:Re,texStorage2D:Se,texStorage3D:ke,texSubImage2D:ae,texSubImage3D:me,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ge,scissor:Pe,viewport:Ke,reset:tt}}function ix(s,e,t,n,i,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return d?new OffscreenCanvas(N,R):Aa("canvas")}function x(N,R,$){let ae=1;const me=Ae(N);if((me.width>$||me.height>$)&&(ae=$/Math.max(me.width,me.height)),ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const fe=Math.floor(ae*me.width),Ge=Math.floor(ae*me.height);u===void 0&&(u=m(fe,Ge));const Se=R?m(fe,Ge):u;return Se.width=fe,Se.height=Ge,Se.getContext("2d").drawImage(N,0,0,fe,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+fe+"x"+Ge+")."),Se}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,R,$,ae,me=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let fe=R;if(R===s.RED&&($===s.FLOAT&&(fe=s.R32F),$===s.HALF_FLOAT&&(fe=s.R16F),$===s.UNSIGNED_BYTE&&(fe=s.R8)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(fe=s.R8UI),$===s.UNSIGNED_SHORT&&(fe=s.R16UI),$===s.UNSIGNED_INT&&(fe=s.R32UI),$===s.BYTE&&(fe=s.R8I),$===s.SHORT&&(fe=s.R16I),$===s.INT&&(fe=s.R32I)),R===s.RG&&($===s.FLOAT&&(fe=s.RG32F),$===s.HALF_FLOAT&&(fe=s.RG16F),$===s.UNSIGNED_BYTE&&(fe=s.RG8)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(fe=s.RG8UI),$===s.UNSIGNED_SHORT&&(fe=s.RG16UI),$===s.UNSIGNED_INT&&(fe=s.RG32UI),$===s.BYTE&&(fe=s.RG8I),$===s.SHORT&&(fe=s.RG16I),$===s.INT&&(fe=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),$===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),$===s.UNSIGNED_INT&&(fe=s.RGB32UI),$===s.BYTE&&(fe=s.RGB8I),$===s.SHORT&&(fe=s.RGB16I),$===s.INT&&(fe=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),$===s.UNSIGNED_INT&&(fe=s.RGBA32UI),$===s.BYTE&&(fe=s.RGBA8I),$===s.SHORT&&(fe=s.RGBA16I),$===s.INT&&(fe=s.RGBA32I)),R===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),R===s.RGBA){const Ge=me?Fo:dt.getTransfer(ae);$===s.FLOAT&&(fe=s.RGBA32F),$===s.HALF_FLOAT&&(fe=s.RGBA16F),$===s.UNSIGNED_BYTE&&(fe=Ge===Et?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function v(N,R){let $;return N?R===null||R===Ji||R===Ma?$=s.DEPTH24_STENCIL8:R===kn?$=s.DEPTH32F_STENCIL8:R===ya&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ji||R===Ma?$=s.DEPTH_COMPONENT24:R===kn?$=s.DEPTH_COMPONENT32F:R===ya&&($=s.DEPTH_COMPONENT16),$}function M(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Jt&&N.minFilter!==rn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function y(N){const R=N.target;R.removeEventListener("dispose",y),E(R),R.isVideoTexture&&h.delete(R)}function A(N){const R=N.target;R.removeEventListener("dispose",A),w(R)}function E(N){const R=n.get(N);if(R.__webglInit===void 0)return;const $=N.source,ae=f.get($);if(ae){const me=ae[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(N),Object.keys(ae).length===0&&f.delete($)}n.remove(N)}function S(N){const R=n.get(N);s.deleteTexture(R.__webglTexture);const $=N.source,ae=f.get($);delete ae[R.__cacheKey],o.memory.textures--}function w(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let me=0;me<R.__webglFramebuffer[ae].length;me++)s.deleteFramebuffer(R.__webglFramebuffer[ae][me]);else s.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)s.deleteFramebuffer(R.__webglFramebuffer[ae]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const $=N.textures;for(let ae=0,me=$.length;ae<me;ae++){const fe=n.get($[ae]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove($[ae])}n.remove(N)}let L=0;function F(){L=0}function k(){const N=L;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),L+=1,N}function B(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function W(N,R){const $=n.get(N);if(N.isVideoTexture&&ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const ae=N.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te($,N,R);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function X(N,R){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){te($,N,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function C(N,R){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){te($,N,R);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function D(N,R){const $=n.get(N);if(N.version>0&&$.__version!==N.version){G($,N,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}const H={[Gn]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},Z={[Jt]:s.NEAREST,[Tu]:s.NEAREST_MIPMAP_NEAREST,[fa]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Ao]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},Q={[vd]:s.NEVER,[wd]:s.ALWAYS,[xd]:s.LESS,[Fu]:s.LEQUAL,[bd]:s.EQUAL,[Md]:s.GEQUAL,[_d]:s.GREATER,[yd]:s.NOTEQUAL};function se(N,R){if(R.type===kn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===rn||R.magFilter===Ao||R.magFilter===fa||R.magFilter===Yn||R.minFilter===rn||R.minFilter===Ao||R.minFilter===fa||R.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,H[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,H[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,H[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Z[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Z[R.minFilter]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Jt||R.minFilter!==fa&&R.minFilter!==Yn||R.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ue(N,R){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",y));const ae=R.source;let me=f.get(ae);me===void 0&&(me={},f.set(ae,me));const fe=B(R);if(fe!==N.__cacheKey){me[fe]===void 0&&(me[fe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),me[fe].usedTimes++;const Ge=me[N.__cacheKey];Ge!==void 0&&(me[N.__cacheKey].usedTimes--,Ge.usedTimes===0&&S(R)),N.__cacheKey=fe,N.__webglTexture=me[fe].texture}return $}function ve(N,R,$){return Math.floor(Math.floor(N/$)/R)}function de(N,R,$,ae){const fe=N.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,$,ae,R.data);else{fe.sort((be,Pe)=>be.start-Pe.start);let Ge=0;for(let be=1;be<fe.length;be++){const Pe=fe[Ge],Ke=fe[be],Ve=Pe.start+Pe.count,Re=ve(Ke.start,R.width,4),tt=ve(Pe.start,R.width,4);Ke.start<=Ve+1&&Re===tt&&ve(Ke.start+Ke.count-1,R.width,4)===Re?Pe.count=Math.max(Pe.count,Ke.start+Ke.count-Pe.start):(++Ge,fe[Ge]=Ke)}fe.length=Ge+1;const Se=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Be=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let be=0,Pe=fe.length;be<Pe;be++){const Ke=fe[be],Ve=Math.floor(Ke.start/4),Re=Math.ceil(Ke.count/4),tt=Ve%R.width,Y=Math.floor(Ve/R.width),Me=Re,Te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,tt,Y,Me,Te,$,ae,R.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Be)}}function te(N,R,$){let ae=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ae=s.TEXTURE_3D);const me=ue(N,R),fe=R.source;t.bindTexture(ae,N.__webglTexture,s.TEXTURE0+$);const Ge=n.get(fe);if(fe.version!==Ge.__version||me===!0){t.activeTexture(s.TEXTURE0+$);const Se=dt.getPrimaries(dt.workingColorSpace),ke=R.colorSpace===Ci?null:dt.getPrimaries(R.colorSpace),Be=R.colorSpace===Ci||Se===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let be=x(R.image,!1,i.maxTextureSize);be=xe(R,be);const Pe=a.convert(R.format,R.colorSpace),Ke=a.convert(R.type);let Ve=b(R.internalFormat,Pe,Ke,R.colorSpace,R.isVideoTexture);se(ae,R);let Re;const tt=R.mipmaps,Y=R.isVideoTexture!==!0,Me=Ge.__version===void 0||me===!0,Te=fe.dataReady,Fe=M(R,be);if(R.isDepthTexture)Ve=v(R.format===Sa,R.type),Me&&(Y?t.texStorage2D(s.TEXTURE_2D,1,Ve,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,Ve,be.width,be.height,0,Pe,Ke,null));else if(R.isDataTexture)if(tt.length>0){Y&&Me&&t.texStorage2D(s.TEXTURE_2D,Fe,Ve,tt[0].width,tt[0].height);for(let _e=0,ge=tt.length;_e<ge;_e++)Re=tt[_e],Y?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Re.width,Re.height,Pe,Ke,Re.data):t.texImage2D(s.TEXTURE_2D,_e,Ve,Re.width,Re.height,0,Pe,Ke,Re.data);R.generateMipmaps=!1}else Y?(Me&&t.texStorage2D(s.TEXTURE_2D,Fe,Ve,be.width,be.height),Te&&de(R,be,Pe,Ke)):t.texImage2D(s.TEXTURE_2D,0,Ve,be.width,be.height,0,Pe,Ke,be.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Ve,tt[0].width,tt[0].height,be.depth);for(let _e=0,ge=tt.length;_e<ge;_e++)if(Re=tt[_e],R.format!==An)if(Pe!==null)if(Y){if(Te)if(R.layerUpdates.size>0){const He=Ih(Re.width,Re.height,R.format,R.type);for(const Je of R.layerUpdates){const Ct=Re.data.subarray(Je*He/Re.data.BYTES_PER_ELEMENT,(Je+1)*He/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Je,Re.width,Re.height,1,Pe,Ct)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Re.width,Re.height,be.depth,Pe,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Ve,Re.width,Re.height,be.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Re.width,Re.height,be.depth,Pe,Ke,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Ve,Re.width,Re.height,be.depth,0,Pe,Ke,Re.data)}else{Y&&Me&&t.texStorage2D(s.TEXTURE_2D,Fe,Ve,tt[0].width,tt[0].height);for(let _e=0,ge=tt.length;_e<ge;_e++)Re=tt[_e],R.format!==An?Pe!==null?Y?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Re.width,Re.height,Pe,Ke,Re.data):t.texImage2D(s.TEXTURE_2D,_e,Ve,Re.width,Re.height,0,Pe,Ke,Re.data)}else if(R.isDataArrayTexture)if(Y){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Ve,be.width,be.height,be.depth),Te)if(R.layerUpdates.size>0){const _e=Ih(be.width,be.height,R.format,R.type);for(const ge of R.layerUpdates){const He=be.data.subarray(ge*_e/be.data.BYTES_PER_ELEMENT,(ge+1)*_e/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,be.width,be.height,1,Pe,Ke,He)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Pe,Ke,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,be.width,be.height,be.depth,0,Pe,Ke,be.data);else if(R.isData3DTexture)Y?(Me&&t.texStorage3D(s.TEXTURE_3D,Fe,Ve,be.width,be.height,be.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Pe,Ke,be.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,be.width,be.height,be.depth,0,Pe,Ke,be.data);else if(R.isFramebufferTexture){if(Me)if(Y)t.texStorage2D(s.TEXTURE_2D,Fe,Ve,be.width,be.height);else{let _e=be.width,ge=be.height;for(let He=0;He<Fe;He++)t.texImage2D(s.TEXTURE_2D,He,Ve,_e,ge,0,Pe,Ke,null),_e>>=1,ge>>=1}}else if(tt.length>0){if(Y&&Me){const _e=Ae(tt[0]);t.texStorage2D(s.TEXTURE_2D,Fe,Ve,_e.width,_e.height)}for(let _e=0,ge=tt.length;_e<ge;_e++)Re=tt[_e],Y?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Pe,Ke,Re):t.texImage2D(s.TEXTURE_2D,_e,Ve,Pe,Ke,Re);R.generateMipmaps=!1}else if(Y){if(Me){const _e=Ae(be);t.texStorage2D(s.TEXTURE_2D,Fe,Ve,_e.width,_e.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ke,be)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Pe,Ke,be);g(R)&&p(ae),Ge.__version=fe.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function G(N,R,$){if(R.image.length!==6)return;const ae=ue(N,R),me=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);const fe=n.get(me);if(me.version!==fe.__version||ae===!0){t.activeTexture(s.TEXTURE0+$);const Ge=dt.getPrimaries(dt.workingColorSpace),Se=R.colorSpace===Ci?null:dt.getPrimaries(R.colorSpace),ke=R.colorSpace===Ci||Ge===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const Be=R.isCompressedTexture||R.image[0].isCompressedTexture,be=R.image[0]&&R.image[0].isDataTexture,Pe=[];for(let ge=0;ge<6;ge++)!Be&&!be?Pe[ge]=x(R.image[ge],!0,i.maxCubemapSize):Pe[ge]=be?R.image[ge].image:R.image[ge],Pe[ge]=xe(R,Pe[ge]);const Ke=Pe[0],Ve=a.convert(R.format,R.colorSpace),Re=a.convert(R.type),tt=b(R.internalFormat,Ve,Re,R.colorSpace),Y=R.isVideoTexture!==!0,Me=fe.__version===void 0||ae===!0,Te=me.dataReady;let Fe=M(R,Ke);se(s.TEXTURE_CUBE_MAP,R);let _e;if(Be){Y&&Me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,tt,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){_e=Pe[ge].mipmaps;for(let He=0;He<_e.length;He++){const Je=_e[He];R.format!==An?Ve!==null?Y?Te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Je.width,Je.height,Ve,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,tt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Je.width,Je.height,Ve,Re,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,tt,Je.width,Je.height,0,Ve,Re,Je.data)}}}else{if(_e=R.mipmaps,Y&&Me){_e.length>0&&Fe++;const ge=Ae(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,tt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(be){Y?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Pe[ge].width,Pe[ge].height,Ve,Re,Pe[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,tt,Pe[ge].width,Pe[ge].height,0,Ve,Re,Pe[ge].data);for(let He=0;He<_e.length;He++){const Ct=_e[He].image[ge].image;Y?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,Ct.width,Ct.height,Ve,Re,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,tt,Ct.width,Ct.height,0,Ve,Re,Ct.data)}}else{Y?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ve,Re,Pe[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,tt,Ve,Re,Pe[ge]);for(let He=0;He<_e.length;He++){const Je=_e[He];Y?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,Ve,Re,Je.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,tt,Ve,Re,Je.image[ge])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),fe.__version=me.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ie(N,R,$,ae,me,fe){const Ge=a.convert($.format,$.colorSpace),Se=a.convert($.type),ke=b($.internalFormat,Ge,Se,$.colorSpace),Be=n.get(R),be=n.get($);if(be.__renderTarget=R,!Be.__hasExternalTextures){const Pe=Math.max(1,R.width>>fe),Ke=Math.max(1,R.height>>fe);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,fe,ke,Pe,Ke,R.depth,0,Ge,Se,null):t.texImage2D(me,fe,ke,Pe,Ke,0,Ge,Se,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),le(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,me,be.__webglTexture,0,oe(R)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,me,be.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){const ae=R.depthTexture,me=ae&&ae.isDepthTexture?ae.type:null,fe=v(R.stencilBuffer,me),Ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=oe(R);le(R)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,fe,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,fe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,fe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,N)}else{const ae=R.textures;for(let me=0;me<ae.length;me++){const fe=ae[me],Ge=a.convert(fe.format,fe.colorSpace),Se=a.convert(fe.type),ke=b(fe.internalFormat,Ge,Se,fe.colorSpace),Be=oe(R);$&&le(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,ke,R.width,R.height):le(R)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be,ke,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ke,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function V(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=n.get(R.depthTexture);ae.__renderTarget=R,(!ae.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);const me=ae.__webglTexture,fe=oe(R);if(R.depthTexture.format===wa)le(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(R.depthTexture.format===Sa)le(R)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function z(N){const R=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const ae=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ae){const me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ae.removeEventListener("dispose",me)};ae.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=ae}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ae=N.texture.mipmaps;ae&&ae.length>0?V(R.__webglFramebuffer[0],N):V(R.__webglFramebuffer,N)}else if($){R.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ae]),R.__webglDepthbuffer[ae]===void 0)R.__webglDepthbuffer[ae]=s.createRenderbuffer(),re(R.__webglDepthbuffer[ae],N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,fe)}}else{const ae=N.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),re(R.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,fe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function O(N,R,$){const ae=n.get(N);R!==void 0&&ie(ae.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&z(N)}function T(N){const R=N.texture,$=n.get(N),ae=n.get(R);N.addEventListener("dispose",A);const me=N.textures,fe=N.isWebGLCubeRenderTarget===!0,Ge=me.length>1;if(Ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=R.version,o.memory.textures++),fe){$.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[Se]=[];for(let ke=0;ke<R.mipmaps.length;ke++)$.__webglFramebuffer[Se][ke]=s.createFramebuffer()}else $.__webglFramebuffer[Se]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)$.__webglFramebuffer[Se]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Se=0,ke=me.length;Se<ke;Se++){const Be=n.get(me[Se]);Be.__webglTexture===void 0&&(Be.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&le(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Se=0;Se<me.length;Se++){const ke=me[Se];$.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[Se]);const Be=a.convert(ke.format,ke.colorSpace),be=a.convert(ke.type),Pe=b(ke.internalFormat,Be,be,ke.colorSpace,N.isXRRenderTarget===!0),Ke=oe(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Pe,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,$.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),re($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),se(s.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)ie($.__webglFramebuffer[Se][ke],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke);else ie($.__webglFramebuffer[Se],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Se=0,ke=me.length;Se<ke;Se++){const Be=me[Se],be=n.get(Be);let Pe=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pe=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,be.__webglTexture),se(Pe,Be),ie($.__webglFramebuffer,N,Be,s.COLOR_ATTACHMENT0+Se,Pe,0),g(Be)&&p(Pe)}t.unbindTexture()}else{let Se=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),se(Se,R),R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)ie($.__webglFramebuffer[ke],N,R,s.COLOR_ATTACHMENT0,Se,ke);else ie($.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,Se,0);g(R)&&p(Se),t.unbindTexture()}N.depthBuffer&&z(N)}function U(N){const R=N.textures;for(let $=0,ae=R.length;$<ae;$++){const me=R[$];if(g(me)){const fe=_(N),Ge=n.get(me).__webglTexture;t.bindTexture(fe,Ge),p(fe),t.unbindTexture()}}}const q=[],j=[];function K(N){if(N.samples>0){if(le(N)===!1){const R=N.textures,$=N.width,ae=N.height;let me=s.COLOR_BUFFER_BIT;const fe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=n.get(N),Se=R.length>1;if(Se)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const ke=N.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),Se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);const be=n.get(R[Be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,be,0)}s.blitFramebuffer(0,0,$,ae,0,0,$,ae,me,s.NEAREST),l===!0&&(q.length=0,j.length=0,q.push(s.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(q.push(fe),j.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);const be=n.get(R[Be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function oe(N){return Math.min(i.maxSamples,N.samples)}function le(N){const R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ne(N){const R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function xe(N,R){const $=N.colorSpace,ae=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==ln&&$!==Ci&&(dt.getTransfer($)===Et?(ae!==An||me!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=C,this.setTextureCube=D,this.rebindTextures=O,this.setupRenderTarget=T,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=le}function sx(s,e){function t(n,i=Ci){let a;const o=dt.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===$c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return s.BYTE;if(n===Au)return s.SHORT;if(n===ya)return s.UNSIGNED_SHORT;if(n===Kc)return s.INT;if(n===Ji)return s.UNSIGNED_INT;if(n===kn)return s.FLOAT;if(n===Ua)return s.HALF_FLOAT;if(n===Pu)return s.ALPHA;if(n===Lu)return s.RGB;if(n===An)return s.RGBA;if(n===wa)return s.DEPTH_COMPONENT;if(n===Sa)return s.DEPTH_STENCIL;if(n===Jc)return s.RED;if(n===Qc)return s.RED_INTEGER;if(n===Iu)return s.RG;if(n===el)return s.RG_INTEGER;if(n===tl)return s.RGBA_INTEGER;if(n===Ro||n===Co||n===Po||n===Lo)if(o===Et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ro)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ro)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===rc||n===cc||n===lc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===oc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===hc||n===uc)return o===Et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===bc||n===_c||n===yc||n===Mc||n===wc||n===Sc||n===Tc||n===Ec)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===dc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ac)return o===Et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Lc||n===Ic||n===Nc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Pc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ma?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class rx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ei({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cx extends Gs{constructor(e,t){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new rx,p={},_=t.getContextAttributes();let b=null,v=null;const M=[],y=[],A=new pe;let E=null;const S=new on;S.viewport=new pt;const w=new on;w.viewport=new pt;const L=[S,w],F=new b0;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let G=M[te];return G===void 0&&(G=new br,M[te]=G),G.getTargetRaySpace()},this.getControllerGrip=function(te){let G=M[te];return G===void 0&&(G=new br,M[te]=G),G.getGripSpace()},this.getHand=function(te){let G=M[te];return G===void 0&&(G=new br,M[te]=G),G.getHandSpace()};function W(te){const G=y.indexOf(te.inputSource);if(G===-1)return;const ie=M[G];ie!==void 0&&(ie.update(te.inputSource,te.frame,c||o),ie.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",C);for(let te=0;te<M.length;te++){const G=y[te];G!==null&&(y[te]=null,M[te].disconnect(G))}k=null,B=null,g.reset();for(const te in p)delete p[te];e.setRenderTarget(b),d=null,f=null,u=null,i=null,v=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",X),i.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,re=null,V=null;_.depth&&(V=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Sa:wa,re=_.stencil?Ma:Ji);const z={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(z),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Qi(f.textureWidth,f.textureHeight,{format:An,type:Qn,depthTexture:new Ju(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qi(d.framebufferWidth,d.framebufferHeight,{format:An,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),de.setContext(i),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(te){for(let G=0;G<te.removed.length;G++){const ie=te.removed[G],re=y.indexOf(ie);re>=0&&(y[re]=null,M[re].disconnect(ie))}for(let G=0;G<te.added.length;G++){const ie=te.added[G];let re=y.indexOf(ie);if(re===-1){for(let z=0;z<M.length;z++)if(z>=y.length){y.push(ie),re=z;break}else if(y[z]===null){y[z]=ie,re=z;break}if(re===-1)break}const V=M[re];V&&V.connect(ie)}}const D=new I,H=new I;function Z(te,G,ie){D.setFromMatrixPosition(G.matrixWorld),H.setFromMatrixPosition(ie.matrixWorld);const re=D.distanceTo(H),V=G.projectionMatrix.elements,z=ie.projectionMatrix.elements,O=V[14]/(V[10]-1),T=V[14]/(V[10]+1),U=(V[9]+1)/V[5],q=(V[9]-1)/V[5],j=(V[8]-1)/V[0],K=(z[8]+1)/z[0],oe=O*j,le=O*K,ne=re/(-j+K),xe=ne*-j;if(G.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(xe),te.translateZ(ne),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),V[10]===-1)te.projectionMatrix.copy(G.projectionMatrix),te.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const Ae=O+ne,N=T+ne,R=oe-xe,$=le+(re-xe),ae=U*T/N*Ae,me=q*T/N*Ae;te.projectionMatrix.makePerspective(R,$,ae,me,Ae,N),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Q(te,G){G===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(G.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let G=te.near,ie=te.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),F.near=w.near=S.near=G,F.far=w.far=S.far=ie,(k!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,B=F.far),F.layers.mask=te.layers.mask|6,S.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;const re=te.parent,V=F.cameras;Q(F,re);for(let z=0;z<V.length;z++)Q(V[z],re);V.length===2?Z(F,S,w):F.projectionMatrix.copy(S.projectionMatrix),se(te,F,re)};function se(te,G,ie){ie===null?te.matrix.copy(G.matrixWorld):(te.matrix.copy(ie.matrixWorld),te.matrix.invert(),te.matrix.multiply(G.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(G.projectionMatrix),te.projectionMatrixInverse.copy(G.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Fs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(te){return p[te]};let ue=null;function ve(te,G){if(h=G.getViewerPose(c||o),m=G,h!==null){const ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let re=!1;ie.length!==F.cameras.length&&(F.cameras.length=0,re=!0);for(let T=0;T<ie.length;T++){const U=ie[T];let q=null;if(d!==null)q=d.getViewport(U);else{const K=u.getViewSubImage(f,U);q=K.viewport,T===0&&(e.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(v))}let j=L[T];j===void 0&&(j=new on,j.layers.enable(T),j.viewport=new pt,L[T]=j),j.matrix.fromArray(U.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(U.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(q.x,q.y,q.width,q.height),T===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),re===!0&&F.cameras.push(j)}const V=i.enabledFeatures;if(V&&V.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const T=u.getDepthInformation(ie[0]);T&&T.isValid&&T.texture&&g.init(T,i.renderState)}if(V&&V.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<ie.length;T++){const U=ie[T].camera;if(U){let q=p[U];q||(q=new Qu,p[U]=q);const j=u.getCameraImage(U);q.sourceTexture=j}}}}for(let ie=0;ie<M.length;ie++){const re=y[ie],V=M[ie];re!==null&&V!==void 0&&V.update(re,G,c||o)}ue&&ue(te,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),m=null}const de=new df;de.setAnimationLoop(ve),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}}const Vi=new hn,lx=new ze;function hx(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),u(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),x(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(Vi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ux(s,e,t,n){let i={},a={},o=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const v=b.program;n.uniformBlockBinding(_,v)}function c(_,b){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const M=b.program;n.updateUBOMapping(_,M);const y=e.render.frame;a[_.id]!==y&&(f(_),a[_.id]=y)}function h(_){const b=u();_.__bindingPointIndex=b;const v=s.createBuffer(),M=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<r;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,A=v.length;y<A;y++){const E=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,w=E.length;S<w;S++){const L=E[S];if(d(L,y,S,M)===!0){const F=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let W=0;W<k.length;W++){const X=k[W],C=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,F+B,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,B),B+=C.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,b,v,M){const y=_.value,A=b+"_"+v;if(M[A]===void 0)return typeof y=="number"||typeof y=="boolean"?M[A]=y:M[A]=y.clone(),!0;{const E=M[A];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[A]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(_){const b=_.uniforms;let v=0;const M=16;for(let A=0,E=b.length;A<E;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let w=0,L=S.length;w<L;w++){const F=S[w],k=Array.isArray(F.value)?F.value:[F.value];for(let B=0,W=k.length;B<W;B++){const X=k[B],C=x(X),D=v%M,H=D%C.boundary,Z=D+H;v+=H,Z!==0&&M-Z<C.storage&&(v+=M-Z),F.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=C.storage}}}const y=v%M;return y>0&&(v+=M-y),_.__size=v,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){const b=_.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},a={}}return{bind:l,update:c,dispose:p}}class fx{constructor(e={}){const{canvas:t=Bd(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Ft;let y=0,A=0,E=null,S=-1,w=null;const L=new pt,F=new pt;let k=null;const B=new Ue(0);let W=0,X=t.width,C=t.height,D=1,H=null,Z=null;const Q=new pt(0,0,X,C),se=new pt(0,0,X,C);let ue=!1;const ve=new rl;let de=!1,te=!1;const G=new ze,ie=new I,re=new pt,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let z=!1;function O(){return E===null?D:1}let T=n;function U(P,J){return t.getContext(P,J)}try{const P={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yc}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),T===null){const J="webgl2";if(T=U(J,P),T===null)throw U(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let q,j,K,oe,le,ne,xe,Ae,N,R,$,ae,me,fe,Ge,Se,ke,Be,be,Pe,Ke,Ve,Re,tt;function Y(){q=new M1(T),q.init(),Ve=new sx(T,q),j=new m1(T,q,e,Ve),K=new nx(T,q),j.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),oe=new T1(T),le=new Vv,ne=new ix(T,q,K,le,j,Ve,oe),xe=new v1(v),Ae=new y1(v),N=new L0(T),Re=new d1(T,N),R=new w1(T,N,oe,Re),$=new A1(T,R,N,oe),be=new E1(T,j,ne),Se=new g1(le),ae=new Gv(v,xe,Ae,q,j,Re,Se),me=new hx(v,le),fe=new Xv,Ge=new Zv(q),Be=new f1(v,xe,Ae,K,$,d,l),ke=new ex(v,$,j),tt=new ux(T,oe,j,K),Pe=new p1(T,q,oe),Ke=new S1(T,q,oe),oe.programs=ae.programs,v.capabilities=j,v.extensions=q,v.properties=le,v.renderLists=fe,v.shadowMap=ke,v.state=K,v.info=oe}Y();const Me=new cx(v,T);this.xr=Me,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(X,C,!1))},this.getSize=function(P){return P.set(X,C)},this.setSize=function(P,J,ce=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,C=J,t.width=Math.floor(P*D),t.height=Math.floor(J*D),ce===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(X*D,C*D).floor()},this.setDrawingBufferSize=function(P,J,ce){X=P,C=J,D=ce,t.width=Math.floor(P*ce),t.height=Math.floor(J*ce),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,J,ce,he){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,J,ce,he),K.viewport(L.copy(Q).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,J,ce,he){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,J,ce,he),K.scissor(F.copy(se).multiplyScalar(D).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(P){K.setScissorTest(ue=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){Z=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(P=!0,J=!0,ce=!0){let he=0;if(P){let ee=!1;if(E!==null){const ye=E.texture.format;ee=ye===tl||ye===el||ye===Qc}if(ee){const ye=E.texture.type,Ce=ye===Qn||ye===Ji||ye===ya||ye===Ma||ye===$c||ye===Zc,Oe=Be.getClearColor(),De=Be.getClearAlpha(),qe=Oe.r,$e=Oe.g,Xe=Oe.b;Ce?(m[0]=qe,m[1]=$e,m[2]=Xe,m[3]=De,T.clearBufferuiv(T.COLOR,0,m)):(x[0]=qe,x[1]=$e,x[2]=Xe,x[3]=De,T.clearBufferiv(T.COLOR,0,x))}else he|=T.COLOR_BUFFER_BIT}J&&(he|=T.DEPTH_BUFFER_BIT),ce&&(he|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Be.dispose(),fe.dispose(),Ge.dispose(),le.dispose(),xe.dispose(),Ae.dispose(),$.dispose(),Re.dispose(),tt.dispose(),ae.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Wn),Me.removeEventListener("sessionend",El),Ui.stop()};function Te(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=oe.autoReset,J=ke.enabled,ce=ke.autoUpdate,he=ke.needsUpdate,ee=ke.type;Y(),oe.autoReset=P,ke.enabled=J,ke.autoUpdate=ce,ke.needsUpdate=he,ke.type=ee}function _e(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){const J=P.target;J.removeEventListener("dispose",ge),He(J)}function He(P){Je(P),le.remove(P)}function Je(P){const J=le.get(P).programs;J!==void 0&&(J.forEach(function(ce){ae.releaseProgram(ce)}),P.isShaderMaterial&&ae.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,ce,he,ee,ye){J===null&&(J=V);const Ce=ee.isMesh&&ee.matrixWorld.determinant()<0,Oe=Lf(P,J,ce,he,ee);K.setMaterial(he,Ce);let De=ce.index,qe=1;if(he.wireframe===!0){if(De=R.getWireframeAttribute(ce),De===void 0)return;qe=2}const $e=ce.drawRange,Xe=ce.attributes.position;let lt=$e.start*qe,Tt=($e.start+$e.count)*qe;ye!==null&&(lt=Math.max(lt,ye.start*qe),Tt=Math.min(Tt,(ye.start+ye.count)*qe)),De!==null?(lt=Math.max(lt,0),Tt=Math.min(Tt,De.count)):Xe!=null&&(lt=Math.max(lt,0),Tt=Math.min(Tt,Xe.count));const Bt=Tt-lt;if(Bt<0||Bt===1/0)return;Re.setup(ee,he,Oe,ce,De);let Lt,Rt=Pe;if(De!==null&&(Lt=N.get(De),Rt=Ke,Rt.setIndex(Lt)),ee.isMesh)he.wireframe===!0?(K.setLineWidth(he.wireframeLinewidth*O()),Rt.setMode(T.LINES)):Rt.setMode(T.TRIANGLES);else if(ee.isLine){let je=he.linewidth;je===void 0&&(je=1),K.setLineWidth(je*O()),ee.isLineSegments?Rt.setMode(T.LINES):ee.isLineLoop?Rt.setMode(T.LINE_LOOP):Rt.setMode(T.LINE_STRIP)}else ee.isPoints?Rt.setMode(T.POINTS):ee.isSprite&&Rt.setMode(T.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const je=ee._multiDrawStarts,Ut=ee._multiDrawCounts,gt=ee._multiDrawCount,dn=De?N.get(De).bytesPerElement:1,ts=le.get(he).currentProgram.getUniforms();for(let pn=0;pn<gt;pn++)ts.setValue(T,"_gl_DrawID",pn),Rt.render(je[pn]/dn,Ut[pn])}else if(ee.isInstancedMesh)Rt.renderInstances(lt,Bt,ee.count);else if(ce.isInstancedBufferGeometry){const je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ut=Math.min(ce.instanceCount,je);Rt.renderInstances(lt,Bt,Ut)}else Rt.render(lt,Bt)};function Ct(P,J,ce){P.transparent===!0&&P.side===Qe&&P.forceSinglePass===!1?(P.side=Kt,P.needsUpdate=!0,Va(P,J,ce),P.side=xi,P.needsUpdate=!0,Va(P,J,ce),P.side=Qe):Va(P,J,ce)}this.compile=function(P,J,ce=null){ce===null&&(ce=P),p=Ge.get(ce),p.init(J),b.push(p),ce.traverseVisible(function(ee){ee.isLight&&ee.layers.test(J.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),P!==ce&&P.traverseVisible(function(ee){ee.isLight&&ee.layers.test(J.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();const he=new Set;return P.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const ye=ee.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){const Oe=ye[Ce];Ct(Oe,ce,ee),he.add(Oe)}else Ct(ye,ce,ee),he.add(ye)}),p=b.pop(),he},this.compileAsync=function(P,J,ce=null){const he=this.compile(P,J,ce);return new Promise(ee=>{function ye(){if(he.forEach(function(Ce){le.get(Ce).currentProgram.isReady()&&he.delete(Ce)}),he.size===0){ee(P);return}setTimeout(ye,10)}q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let _t=null;function oi(P){_t&&_t(P)}function Wn(){Ui.stop()}function El(){Ui.start()}const Ui=new df;Ui.setAnimationLoop(oi),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(P){_t=P,Me.setAnimationLoop(P),P===null?Ui.stop():Ui.start()},Me.addEventListener("sessionstart",Wn),Me.addEventListener("sessionend",El),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(J),J=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,J,E),p=Ge.get(P,b.length),p.init(J),b.push(p),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ve.setFromProjectionMatrix(G,Kn,J.reversedDepth),te=this.localClippingEnabled,de=Se.init(this.clippingPlanes,te),g=fe.get(P,_.length),g.init(),_.push(g),Me.enabled===!0&&Me.isPresenting===!0){const ye=v.xr.getDepthSensingMesh();ye!==null&&$o(ye,J,-1/0,v.sortObjects)}$o(P,J,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,Z),z=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,z&&Be.addToRenderList(g,P),this.info.render.frame++,de===!0&&Se.beginShadows();const ce=p.state.shadowsArray;ke.render(ce,P,J),de===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const he=g.opaque,ee=g.transmissive;if(p.setupLights(),J.isArrayCamera){const ye=J.cameras;if(ee.length>0)for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++){const De=ye[Ce];Rl(he,ee,P,De)}z&&Be.render(P);for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++){const De=ye[Ce];Al(g,P,De,De.viewport)}}else ee.length>0&&Rl(he,ee,P,J),z&&Be.render(P),Al(g,P,J);E!==null&&A===0&&(ne.updateMultisampleRenderTarget(E),ne.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,J),Re.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],de===!0&&Se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function $o(P,J,ce,he){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)ce=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ve.intersectsSprite(P)){he&&re.setFromMatrixPosition(P.matrixWorld).applyMatrix4(G);const Ce=$.update(P),Oe=P.material;Oe.visible&&g.push(P,Ce,Oe,ce,re.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ve.intersectsObject(P))){const Ce=$.update(P),Oe=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),re.copy(P.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),re.copy(Ce.boundingSphere.center)),re.applyMatrix4(P.matrixWorld).applyMatrix4(G)),Array.isArray(Oe)){const De=Ce.groups;for(let qe=0,$e=De.length;qe<$e;qe++){const Xe=De[qe],lt=Oe[Xe.materialIndex];lt&&lt.visible&&g.push(P,Ce,lt,ce,re.z,Xe)}}else Oe.visible&&g.push(P,Ce,Oe,ce,re.z,null)}}const ye=P.children;for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++)$o(ye[Ce],J,ce,he)}function Al(P,J,ce,he){const ee=P.opaque,ye=P.transmissive,Ce=P.transparent;p.setupLightsView(ce),de===!0&&Se.setGlobalState(v.clippingPlanes,ce),he&&K.viewport(L.copy(he)),ee.length>0&&Ga(ee,J,ce),ye.length>0&&Ga(ye,J,ce),Ce.length>0&&Ga(Ce,J,ce),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Rl(P,J,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new Qi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Ua:Qn,minFilter:Yn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ye=p.state.transmissionRenderTarget[he.id],Ce=he.viewport||L;ye.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Oe=v.getRenderTarget(),De=v.getActiveCubeFace(),qe=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(B),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),z&&Be.render(ce);const $e=v.toneMapping;v.toneMapping=Di;const Xe=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),de===!0&&Se.setGlobalState(v.clippingPlanes,he),Ga(P,ce,he),ne.updateMultisampleRenderTarget(ye),ne.updateRenderTargetMipmap(ye),q.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Tt=0,Bt=J.length;Tt<Bt;Tt++){const Lt=J[Tt],Rt=Lt.object,je=Lt.geometry,Ut=Lt.material,gt=Lt.group;if(Ut.side===Qe&&Rt.layers.test(he.layers)){const dn=Ut.side;Ut.side=Kt,Ut.needsUpdate=!0,Cl(Rt,ce,he,je,Ut,gt),Ut.side=dn,Ut.needsUpdate=!0,lt=!0}}lt===!0&&(ne.updateMultisampleRenderTarget(ye),ne.updateRenderTargetMipmap(ye))}v.setRenderTarget(Oe,De,qe),v.setClearColor(B,W),Xe!==void 0&&(he.viewport=Xe),v.toneMapping=$e}function Ga(P,J,ce){const he=J.isScene===!0?J.overrideMaterial:null;for(let ee=0,ye=P.length;ee<ye;ee++){const Ce=P[ee],Oe=Ce.object,De=Ce.geometry,qe=Ce.group;let $e=Ce.material;$e.allowOverride===!0&&he!==null&&($e=he),Oe.layers.test(ce.layers)&&Cl(Oe,J,ce,De,$e,qe)}}function Cl(P,J,ce,he,ee,ye){P.onBeforeRender(v,J,ce,he,ee,ye),P.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(v,J,ce,he,P,ye),ee.transparent===!0&&ee.side===Qe&&ee.forceSinglePass===!1?(ee.side=Kt,ee.needsUpdate=!0,v.renderBufferDirect(ce,J,he,ee,P,ye),ee.side=xi,ee.needsUpdate=!0,v.renderBufferDirect(ce,J,he,ee,P,ye),ee.side=Qe):v.renderBufferDirect(ce,J,he,ee,P,ye),P.onAfterRender(v,J,ce,he,ee,ye)}function Va(P,J,ce){J.isScene!==!0&&(J=V);const he=le.get(P),ee=p.state.lights,ye=p.state.shadowsArray,Ce=ee.state.version,Oe=ae.getParameters(P,ee.state,ye,J,ce),De=ae.getProgramCacheKey(Oe);let qe=he.programs;he.environment=P.isMeshStandardMaterial?J.environment:null,he.fog=J.fog,he.envMap=(P.isMeshStandardMaterial?Ae:xe).get(P.envMap||he.environment),he.envMapRotation=he.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",ge),qe=new Map,he.programs=qe);let $e=qe.get(De);if($e!==void 0){if(he.currentProgram===$e&&he.lightsStateVersion===Ce)return Ll(P,Oe),$e}else Oe.uniforms=ae.getUniforms(P),P.onBeforeCompile(Oe,v),$e=ae.acquireProgram(Oe,De),qe.set(De,$e),he.uniforms=Oe.uniforms;const Xe=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),Ll(P,Oe),he.needsLights=Nf(P),he.lightsStateVersion=Ce,he.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.directionalShadowMap.value=ee.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotShadowMap.value=ee.state.spotShadowMap,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMap.value=ee.state.pointShadowMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),he.currentProgram=$e,he.uniformsList=null,$e}function Pl(P){if(P.uniformsList===null){const J=P.currentProgram.getUniforms();P.uniformsList=Io.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function Ll(P,J){const ce=le.get(P);ce.outputColorSpace=J.outputColorSpace,ce.batching=J.batching,ce.batchingColor=J.batchingColor,ce.instancing=J.instancing,ce.instancingColor=J.instancingColor,ce.instancingMorph=J.instancingMorph,ce.skinning=J.skinning,ce.morphTargets=J.morphTargets,ce.morphNormals=J.morphNormals,ce.morphColors=J.morphColors,ce.morphTargetsCount=J.morphTargetsCount,ce.numClippingPlanes=J.numClippingPlanes,ce.numIntersection=J.numClipIntersection,ce.vertexAlphas=J.vertexAlphas,ce.vertexTangents=J.vertexTangents,ce.toneMapping=J.toneMapping}function Lf(P,J,ce,he,ee){J.isScene!==!0&&(J=V),ne.resetTextureUnits();const ye=J.fog,Ce=he.isMeshStandardMaterial?J.environment:null,Oe=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ln,De=(he.isMeshStandardMaterial?Ae:xe).get(he.envMap||Ce),qe=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,$e=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Xe=!!ce.morphAttributes.position,lt=!!ce.morphAttributes.normal,Tt=!!ce.morphAttributes.color;let Bt=Di;he.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Bt=v.toneMapping);const Lt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Rt=Lt!==void 0?Lt.length:0,je=le.get(he),Ut=p.state.lights;if(de===!0&&(te===!0||P!==w)){const nn=P===w&&he.id===S;Se.setState(he,P,nn)}let gt=!1;he.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ut.state.version||je.outputColorSpace!==Oe||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==De||he.fog===!0&&je.fog!==ye||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Se.numPlanes||je.numIntersection!==Se.numIntersection)||je.vertexAlphas!==qe||je.vertexTangents!==$e||je.morphTargets!==Xe||je.morphNormals!==lt||je.morphColors!==Tt||je.toneMapping!==Bt||je.morphTargetsCount!==Rt)&&(gt=!0):(gt=!0,je.__version=he.version);let dn=je.currentProgram;gt===!0&&(dn=Va(he,J,ee));let ts=!1,pn=!1,Ks=!1;const zt=dn.getUniforms(),_n=je.uniforms;if(K.useProgram(dn.program)&&(ts=!0,pn=!0,Ks=!0),he.id!==S&&(S=he.id,pn=!0),ts||w!==P){K.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),zt.setValue(T,"projectionMatrix",P.projectionMatrix),zt.setValue(T,"viewMatrix",P.matrixWorldInverse);const un=zt.map.cameraPosition;un!==void 0&&un.setValue(T,ie.setFromMatrixPosition(P.matrixWorld)),j.logarithmicDepthBuffer&&zt.setValue(T,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&zt.setValue(T,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,pn=!0,Ks=!0)}if(ee.isSkinnedMesh){zt.setOptional(T,ee,"bindMatrix"),zt.setOptional(T,ee,"bindMatrixInverse");const nn=ee.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),zt.setValue(T,"boneTexture",nn.boneTexture,ne))}ee.isBatchedMesh&&(zt.setOptional(T,ee,"batchingTexture"),zt.setValue(T,"batchingTexture",ee._matricesTexture,ne),zt.setOptional(T,ee,"batchingIdTexture"),zt.setValue(T,"batchingIdTexture",ee._indirectTexture,ne),zt.setOptional(T,ee,"batchingColorTexture"),ee._colorsTexture!==null&&zt.setValue(T,"batchingColorTexture",ee._colorsTexture,ne));const yn=ce.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&be.update(ee,ce,dn),(pn||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,zt.setValue(T,"receiveShadow",ee.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(_n.envMap.value=De,_n.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&J.environment!==null&&(_n.envMapIntensity.value=J.environmentIntensity),pn&&(zt.setValue(T,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&If(_n,Ks),ye&&he.fog===!0&&me.refreshFogUniforms(_n,ye),me.refreshMaterialUniforms(_n,he,D,C,p.state.transmissionRenderTarget[P.id]),Io.upload(T,Pl(je),_n,ne)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Io.upload(T,Pl(je),_n,ne),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&zt.setValue(T,"center",ee.center),zt.setValue(T,"modelViewMatrix",ee.modelViewMatrix),zt.setValue(T,"normalMatrix",ee.normalMatrix),zt.setValue(T,"modelMatrix",ee.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){const nn=he.uniformsGroups;for(let un=0,Zo=nn.length;un<Zo;un++){const zi=nn[un];tt.update(zi,dn),tt.bind(zi,dn)}}return dn}function If(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Nf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,J,ce){const he=le.get(P);he.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),le.get(P.texture).__webglTexture=J,le.get(P.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ce,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,J){const ce=le.get(P);ce.__webglFramebuffer=J,ce.__useDefaultFramebuffer=J===void 0};const Df=T.createFramebuffer();this.setRenderTarget=function(P,J=0,ce=0){E=P,y=J,A=ce;let he=!0,ee=null,ye=!1,Ce=!1;if(P){const De=le.get(P);if(De.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(T.FRAMEBUFFER,null),he=!1;else if(De.__webglFramebuffer===void 0)ne.setupRenderTarget(P);else if(De.__hasExternalTextures)ne.rebindTextures(P,le.get(P.texture).__webglTexture,le.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Xe=P.depthTexture;if(De.__boundDepthTexture!==Xe){if(Xe!==null&&le.has(Xe)&&(P.width!==Xe.image.width||P.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(P)}}const qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);const $e=le.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[J])?ee=$e[J][ce]:ee=$e[J],ye=!0):P.samples>0&&ne.useMultisampledRTT(P)===!1?ee=le.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[ce]:ee=$e,L.copy(P.viewport),F.copy(P.scissor),k=P.scissorTest}else L.copy(Q).multiplyScalar(D).floor(),F.copy(se).multiplyScalar(D).floor(),k=ue;if(ce!==0&&(ee=Df),K.bindFramebuffer(T.FRAMEBUFFER,ee)&&he&&K.drawBuffers(P,ee),K.viewport(L),K.scissor(F),K.setScissorTest(k),ye){const De=le.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,ce)}else if(Ce){const De=J;for(let qe=0;qe<P.textures.length;qe++){const $e=le.get(P.textures[qe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+qe,$e.__webglTexture,ce,De)}}else if(P!==null&&ce!==0){const De=le.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,ce)}S=-1},this.readRenderTargetPixels=function(P,J,ce,he,ee,ye,Ce,Oe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){K.bindFramebuffer(T.FRAMEBUFFER,De);try{const qe=P.textures[Oe],$e=qe.format,Xe=qe.type;if(!j.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-he&&ce>=0&&ce<=P.height-ee&&(P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Oe),T.readPixels(J,ce,he,ee,Ve.convert($e),Ve.convert(Xe),ye))}finally{const qe=E!==null?le.get(E).__webglFramebuffer:null;K.bindFramebuffer(T.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,J,ce,he,ee,ye,Ce,Oe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(J>=0&&J<=P.width-he&&ce>=0&&ce<=P.height-ee){K.bindFramebuffer(T.FRAMEBUFFER,De);const qe=P.textures[Oe],$e=qe.format,Xe=qe.type;if(!j.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,lt),T.bufferData(T.PIXEL_PACK_BUFFER,ye.byteLength,T.STREAM_READ),P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Oe),T.readPixels(J,ce,he,ee,Ve.convert($e),Ve.convert(Xe),0);const Tt=E!==null?le.get(E).__webglFramebuffer:null;K.bindFramebuffer(T.FRAMEBUFFER,Tt);const Bt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Hd(T,Bt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,lt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ye),T.deleteBuffer(lt),T.deleteSync(Bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,J=null,ce=0){const he=Math.pow(2,-ce),ee=Math.floor(P.image.width*he),ye=Math.floor(P.image.height*he),Ce=J!==null?J.x:0,Oe=J!==null?J.y:0;ne.setTexture2D(P,0),T.copyTexSubImage2D(T.TEXTURE_2D,ce,0,0,Ce,Oe,ee,ye),K.unbindTexture()};const Ff=T.createFramebuffer(),Uf=T.createFramebuffer();this.copyTextureToTexture=function(P,J,ce=null,he=null,ee=0,ye=null){ye===null&&(ee!==0?(Ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=ee,ee=0):ye=0);let Ce,Oe,De,qe,$e,Xe,lt,Tt,Bt;const Lt=P.isCompressedTexture?P.mipmaps[ye]:P.image;if(ce!==null)Ce=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,De=ce.isBox3?ce.max.z-ce.min.z:1,qe=ce.min.x,$e=ce.min.y,Xe=ce.isBox3?ce.min.z:0;else{const yn=Math.pow(2,-ee);Ce=Math.floor(Lt.width*yn),Oe=Math.floor(Lt.height*yn),P.isDataArrayTexture?De=Lt.depth:P.isData3DTexture?De=Math.floor(Lt.depth*yn):De=1,qe=0,$e=0,Xe=0}he!==null?(lt=he.x,Tt=he.y,Bt=he.z):(lt=0,Tt=0,Bt=0);const Rt=Ve.convert(J.format),je=Ve.convert(J.type);let Ut;J.isData3DTexture?(ne.setTexture3D(J,0),Ut=T.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ne.setTexture2DArray(J,0),Ut=T.TEXTURE_2D_ARRAY):(ne.setTexture2D(J,0),Ut=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,J.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,J.unpackAlignment);const gt=T.getParameter(T.UNPACK_ROW_LENGTH),dn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ts=T.getParameter(T.UNPACK_SKIP_PIXELS),pn=T.getParameter(T.UNPACK_SKIP_ROWS),Ks=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Lt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Lt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,qe),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Xe);const zt=P.isDataArrayTexture||P.isData3DTexture,_n=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){const yn=le.get(P),nn=le.get(J),un=le.get(yn.__renderTarget),Zo=le.get(nn.__renderTarget);K.bindFramebuffer(T.READ_FRAMEBUFFER,un.__webglFramebuffer),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let zi=0;zi<De;zi++)zt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,le.get(P).__webglTexture,ee,Xe+zi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,le.get(J).__webglTexture,ye,Bt+zi)),T.blitFramebuffer(qe,$e,Ce,Oe,lt,Tt,Ce,Oe,T.DEPTH_BUFFER_BIT,T.NEAREST);K.bindFramebuffer(T.READ_FRAMEBUFFER,null),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(ee!==0||P.isRenderTargetTexture||le.has(P)){const yn=le.get(P),nn=le.get(J);K.bindFramebuffer(T.READ_FRAMEBUFFER,Ff),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,Uf);for(let un=0;un<De;un++)zt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,yn.__webglTexture,ee,Xe+un):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,yn.__webglTexture,ee),_n?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,nn.__webglTexture,ye,Bt+un):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,nn.__webglTexture,ye),ee!==0?T.blitFramebuffer(qe,$e,Ce,Oe,lt,Tt,Ce,Oe,T.COLOR_BUFFER_BIT,T.NEAREST):_n?T.copyTexSubImage3D(Ut,ye,lt,Tt,Bt+un,qe,$e,Ce,Oe):T.copyTexSubImage2D(Ut,ye,lt,Tt,qe,$e,Ce,Oe);K.bindFramebuffer(T.READ_FRAMEBUFFER,null),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else _n?P.isDataTexture||P.isData3DTexture?T.texSubImage3D(Ut,ye,lt,Tt,Bt,Ce,Oe,De,Rt,je,Lt.data):J.isCompressedArrayTexture?T.compressedTexSubImage3D(Ut,ye,lt,Tt,Bt,Ce,Oe,De,Rt,Lt.data):T.texSubImage3D(Ut,ye,lt,Tt,Bt,Ce,Oe,De,Rt,je,Lt):P.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ye,lt,Tt,Ce,Oe,Rt,je,Lt.data):P.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ye,lt,Tt,Lt.width,Lt.height,Rt,Lt.data):T.texSubImage2D(T.TEXTURE_2D,ye,lt,Tt,Ce,Oe,Rt,je,Lt);T.pixelStorei(T.UNPACK_ROW_LENGTH,gt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,dn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ts),T.pixelStorei(T.UNPACK_SKIP_ROWS,pn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ks),ye===0&&J.generateMipmaps&&T.generateMipmap(Ut),K.unbindTexture()},this.initRenderTarget=function(P){le.get(P).__webglFramebuffer===void 0&&ne.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ne.setTextureCube(P,0):P.isData3DTexture?ne.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ne.setTexture2DArray(P,0):ne.setTexture2D(P,0),K.unbindTexture()},this.resetState=function(){y=0,A=0,E=null,K.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Nt=St.clamp,it=St.lerp;function ft(s,e,t){const n=Nt((t-s)/(e-s),0,1);return n*n*(3-2*n)}function tn(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}const Rn=[[-4.91,.424],[-4.76,.415],[-4.48,.428],[-4.19,.479],[-3.86,.598],[-3.55,.78],[-3.25,1.001],[-2.96,1.218],[-2.69,1.395],[-2.4,1.528],[-2.08,1.617],[-1.68,1.681],[-1.18,1.732],[-.6,1.765],[.02,1.784],[.64,1.79],[1.27,1.774],[1.88,1.737],[2.46,1.675],[2.96,1.59],[3.32,1.493],[3.59,1.389],[3.8,1.263],[3.95,1.123],[4.05,.968],[4.096,.814],[4.11,.66],[4.11,0]],Wc=2*Math.max(...Rn.map(([,s])=>s));function pi(s){if(s<Rn[0][0])return 0;for(let e=1;e<Rn.length;e++){const[t,n]=Rn[e-1],[i,a]=Rn[e];if(s<=i)return it(n,a,(s-t)/(i-t))}return 0}const dx=`
const float mouthX=${Rn[0][0]};
float radius(float x) {
 if(x < mouthX) return 0.;
 ${Rn.slice(1).map(([s,e],t)=>{const[n,i]=Rn[t];return n<s?`if(x<=${s})return mix(${i},${e},(x-(${n}))/${(s-n).toFixed(6)});`:""}).join(`
`)}
 return 0.;
}`,nu=tn(318),xf=Array.from({length:18},(s,e)=>{const t=.47*1.285**e,n=(nu()-.46)*2.9;return[t*Math.cos(n),t*Math.sin(n),.31*.768**e,Math.sqrt(3.4*t),nu()*6.283]}),Hs=.1,Ha=`
uniform vec2 uTravel;
float sea(vec2 p){
 p+=uTravel*${Hs};
 float h=0.;
 ${xf.map(([s,e,t,n,i])=>`h+=${t.toFixed(7)}*sin(dot(p,vec2(${s.toFixed(7)},${e.toFixed(7)}))-${n.toFixed(7)}*uTime+${i.toFixed(7)});`).join(`
`)}
 return -1.025+uSea*h;
}`;function bf(s,e,t,n){let i=0;for(const[a,o,r,l,c]of xf)i+=r*Math.sin(s*a+e*o-t*l+c);return-1.025+n*i}const px=`
float water(vec2 p) {
 return uTide+dot(p-vec2(.53,0.),uSlope)
 +.013*sin(p.x*5.-p.y*2.-uTime*2.1)+.009*sin(p.y*9.+p.x*2.+uTime*2.7)
 +.005*sin(p.x*13.+p.y*7.-uTime*3.6);
}`;function mx(s,e,t,n,i){return n+(s-.53)*i.x+e*i.y+.013*Math.sin(s*5-e*2-t*2.1)+.009*Math.sin(e*9+s*2+t*2.7)+.005*Math.sin(s*13+e*7-t*3.6)}const Fa=[new pe(-.68,-.83),new pe(.36,.93)],gx=new pe(1.39,.27),zr=gx.x-1.31;function It(s,e){const t=Math.hypot((s-2.76+.14*Math.sin(4*e))/1.38,(e+.38+.15*Math.sin(s*4))/.96),n=Math.hypot((s+.03+.45*e)/.62,(e-.04)/1.22),i=Math.hypot((s+1.76)/.92,(e+1.3)/.6);return Math.max(.02-.46*t**1.87,-.625-.26*n**2,-.5-.38*i**2,-1.12+.092*Math.sin(3*s+2*e)+.06*Math.cos(6*e-s))+.025*Math.sin(7*s+4*e)*Math.sin(8*e-3*s)+.012*Math.cos(16*s+e*5)}const vx=`
float sand(vec2 p){
 float d=length(vec2((p.x-2.76+.14*sin(4.*p.y))/1.38,(p.y+.38+.15*sin(p.x*4.))/.96));
 float shoal=length(vec2((p.x+.03+.45*p.y)/.62,(p.y-.04)/1.22));
 float shelf=length(vec2((p.x+1.76)/.92,(p.y+1.3)/.6));
 float h=max(max(.02-.46*pow(d,1.87),-.625-.26*shoal*shoal),
   max(-.5-.38*shelf*shelf,-1.12+.092*sin(3.*p.x+2.*p.y)+.06*cos(6.*p.y-p.x)));
 return h+.025*sin(7.*p.x+4.*p.y)*sin(8.*p.y-3.*p.x)+.012*cos(16.*p.x+p.y*5.);
}`,Zn=1.5,ni=new pe(24.5,-232),xx=14,xl=[[6,-91,25.7],[-16,-100,22],[28,-105,21],[-5,-121,18],[15,-118,18],[41,-92,8]],_f=[3,-62.3,1.05];function yf([s,e,t]){return[ni.x+s*Zn,ni.y+e*Zn,t*Zn]}const bl=xl.map(yf),Zi=yf(_f);function Zt(s,e){let t=1/0;for(const[n,i,a]of xl)t=Math.min(t,Math.hypot(s-n,e-i)-a);return t}class bx{position=new pe;yaw=0;speed=0;accel=0;throttle=0;helm=0;turn=0;departing=!0;held=0;get thrust(){return this.throttle}get turnRate(){return this.turn}get isDeparting(){return this.departing}get targetSpeed(){return this.throttle>0?it(3,9,Math.min(1,this.held/.3)):this.throttle*1.6}set thrust(e){e!==this.throttle&&(this.throttle=e,this.held=0,e<0&&(this.departing=!1),e&&(this.speed=it(this.speed,this.targetSpeed,.32)))}step(e){let t=this.helm;if(t&&(this.departing=!1),this.thrust>0&&(this.held+=e),this.departing&&this.thrust>0&&this.held>.3){const f=Zi[0]-this.position.x,d=Zi[1]-this.position.y,m=Math.atan2(-d,f)-this.yaw;t=Nt(m*3,-1,1),Math.abs(m)<.001&&Math.abs(this.turn)<.003&&(this.departing=!1)}this.turn=it(this.turn,t*.74,1-Math.exp(-e*9.2)),this.yaw+=this.turn*e;const n=this.speed,i=this.targetSpeed,a=i*this.speed<0?3.6:this.thrust?1.42:.95;this.speed=it(this.speed,i,1-Math.exp(-e*a)),Math.abs(this.speed)<.001&&(this.speed=0);const o=e>1e-5?(this.speed-n)/e:0;this.accel=it(this.accel,Nt(o,-12,12),1-Math.exp(-e*8.5)),Math.abs(this.accel)<.005&&(this.accel=0);const r=Math.cos(this.yaw),l=Math.sin(this.yaw),c=this.position;let h=r*this.speed*e,u=-l*this.speed*e;for(const[f,d,m]of bl){const x=c.x-f,g=c.y-d,p=Math.hypot(x,g),_=p-m-xx,b=_<.01?0:_*.65;if(b>=Math.abs(this.speed))continue;const v=-(h*x+u*g)/p;if(v<=0)continue;const M=Math.max(0,v-b*e);h+=x/p*M,u+=g/p*M,v>.9999*Math.abs(this.speed)*e&&M>0&&(this.speed=Math.sign(this.speed)*b)}c.x+=h,c.y+=u}}const Or=["晴","风","雨","暴风雨"],kr=["黄昏","白天","夜晚"],_x={暮潮:[.88,-.398,0,.17,0],晴:[.26,-.457,0,0,1],风:[.96,-.422,1,0,.19],雨:[.72,-.27,.083,.85,.014],暴风雨:[1.64,-.345,.86,1,0]};class yx{voyage=new bx;time=0;cloud=0;sea=.88;level=-.398;wind=0;rain=.17;clear=0;day=0;night=0;sky="暮潮";hour="黄昏";lights=.65;heave=0;tilt=0;roll=0;gust=0;flash=0;flashDir=0;thunder=0;stormClock=0;nextBolt=3.2;boltAge=99;boltIndex=0;tidePhase=-1.18;slope=new pe;rate=new pe;pos=new pe(-1.65,.1);drift=new pe;velocity=new pe;offset=new pe;height(e,t){return mx(e,t,this.time,this.level,this.slope)}swell(e,t){const{position:n,yaw:i}=this.voyage,a=Math.cos(i),o=Math.sin(i);return bf(n.x*Hs+a*e+o*t,n.y*Hs-o*e+a*t,this.time,this.sea)}get boatY(){const{x:e,y:t}=this.pos;return Math.max(this.height(e,t),It(e,t)+.047)}get frequency(){return .115+.108*this.sea+.066*this.wind}flow(e,t,n){const i=this.time,a=Math.max(0,this.sea-1),o=this.frequency*(.98+.12*this.wind)*Math.cos(this.tidePhase)+.34*this.slope.x+.26*this.rate.x+.055*this.sea*Math.sin(i*.9-t*3);let r=o+.068*a*Math.sin(i*2.36+e),l=(.064-t)*.42+.085*Math.sin(this.tidePhase+.42*e)+.042*Math.sin(i*.77+e*1.4)*this.sea+.17*this.slope.y+.21*a*Math.sin(i*.92+e*2.07);for(const c of Fa){const h=e-c.x,u=t-c.y,f=Math.max(h*h+u*u,.28),d=.105*o/(f*f);r+=d*(u*u-h*h),l-=d*(2*h*u)}r-=.11*(e+.65),r+=ft(-1.43,-1.94,e)*(.17+Math.max(0,-r))-ft(zr-.39,zr,e)*(.17+Math.max(0,r)),n.set(r,l)}step(e){this.voyage.step(e),this.time+=e,this.cloud+=e*(.004+.069*this.wind);const t=1-Math.exp(-e*.77),[n,i,a,o,r]=_x[this.sky];this.sea=it(this.sea,n,t),this.level=it(this.level,i,t),this.wind=it(this.wind,a,t),this.tidePhase+=e*this.frequency,this.rain=it(this.rain,o,t),this.clear=it(this.clear,r,t),this.day=it(this.day,+(this.hour==="白天"),t),this.night=it(this.night,+(this.hour==="夜晚"),t),this.lights=.65-.57*this.day+.35*this.night;const l=ft(.25,.78,this.rain)*ft(.22,.62,this.wind),c=.5+.28*Math.sin(this.time*.73)+.15*Math.sin(this.time*1.91+1.2)+.07*Math.sin(this.time*3.4-.5);if(this.gust=it(this.gust,this.wind*(.35+.65*c),1-Math.exp(-e*2.4)),l>.25){if(this.stormClock+=e,this.stormClock>=this.nextBolt){this.stormClock=0,this.boltAge=0,this.boltIndex++,this.thunder++;const b=Math.sin(this.boltIndex*12.9898+78.233)*43758.5453,v=b-Math.floor(b);this.flashDir=this.boltIndex===1?.38:-.12+v*1.04;const M=Math.sin(this.boltIndex*45.164+19.19)*19341.23,y=M-Math.floor(M);this.nextBolt=6.2+y*5.4}}else this.stormClock=0,this.nextBolt=2.8;if(this.boltAge+=e,this.boltAge<.85&&l>.05){const b=this.boltAge,v=(b-.045)/.032,M=(b-.165)/.048,y=(b-.32)/.075,A=.78*Math.exp(-v*v),E=1.18*Math.exp(-M*M),S=.46*Math.exp(-y*y),w=.34*Math.exp(-Math.max(0,b-.14)*5.2)*ft(.01,.08,b);this.flash=Nt((A+E+S+w)*l,0,1.35)}else this.flash=it(this.flash,0,1-Math.exp(-e*14));const h=1-Math.exp(-e*2.6),u=(this.swell(-2.6,0)+this.swell(0,0)+this.swell(2.6,0)+3.075)/3;this.heave=it(this.heave,u*.82-.11,h);const f=l*(.018*Math.sin(this.time*2.6)+.011*this.gust*Math.cos(this.time*4.1)),d=l*(.022*Math.sin(this.time*2.15+.8)+.014*this.gust*Math.sin(this.time*3.7)),m=(this.swell(-3,0)-this.swell(3,0))*.116+f;this.tilt=it(this.tilt,Nt(m,-.205,.205),h),this.roll=it(this.roll,Nt((this.swell(0,-1)-this.swell(0,1))*.215+d,-.15,.15),h),this.rate.x+=e*(29*(-Math.tan(this.tilt)-this.slope.x)-6.8*this.rate.x),this.rate.y+=e*(29*(Math.tan(this.roll)-this.slope.y)-6.8*this.rate.y),this.slope.addScaledVector(this.rate,e);const x=Math.min(-.036,(this.level+.092)/2.65);this.slope.x<x&&(this.slope.x=x,this.rate.x=Math.max(0,this.rate.x));const g=this.pos,p=this.velocity;this.flow(g.x,g.y,this.drift),p.lerp(this.drift,1-Math.exp(-e*2.23)),g.addScaledVector(p,e);for(const b of Fa){const v=this.offset.subVectors(g,b),M=v.length(),y=.56+.38*(v.x/Math.max(M,.001))**2;M<y&&(v.normalize(),g.addScaledVector(v,y-M),p.addScaledVector(v,-Math.min(0,p.dot(v))))}g.x=Nt(g.x,-1.94,zr);const _=Math.min(.67,Math.sqrt(Math.max(0,pi(g.x-.8)**2-this.boatY**2))-.32);g.y=Nt(g.y,-_,_)}}class Mx{muted=!1;ctx;master;noiseBuf;surf;wind;windFilter;rain;downpour;wake;wakeFilter;wakeHiss;next=9;nextGull=14;lastThunder=-1;start(){if(this.ctx){this.ctx.resume();return}const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=this.muted?0:.21,t.connect(e.destination);const n=this.noiseBuf=e.createBuffer(1,e.sampleRate*18,e.sampleRate),i=n.getChannelData(0);for(let l=0;l<i.length;l++)i[l]=Math.random()*2-1;const a=(l,c,h,u="bandpass")=>{const f=e.createBufferSource();f.buffer=n,f.loop=!0,f.playbackRate.value=h;const d=e.createBiquadFilter();d.type=u,d.frequency.value=l,d.Q.value=c;const m=e.createGain();return m.gain.value=0,f.connect(d).connect(m).connect(t),f.start(0,Math.random()*14),{gain:m,filter:d}};this.surf=a(216,.51,.71).gain;const o=a(486,3.2,1.21);this.wind=o.gain,this.windFilter=o.filter,this.rain=a(4160,.84,.947).gain,this.downpour=a(1120,.62,.83).gain;const r=a(820,1.15,1.08);this.wake=r.gain,this.wakeFilter=r.filter,this.wakeHiss=a(2650,.9,1.16).gain}toggle(){this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.21,this.ctx.currentTime,.08)}note(e,t,n){if(!this.ctx)return;const i=this.ctx,a=i.currentTime+t;for(const[o,r]of[[1,1],[2.008,.19],[3.01,.047]]){const l=i.createOscillator();l.frequency.value=e*o;const c=i.createGain();c.gain.setValueAtTime(1e-5,a),c.gain.exponentialRampToValueAtTime(n*r,a+.04),c.gain.exponentialRampToValueAtTime(1e-5,a+4.8),l.connect(c).connect(this.master),l.start(a),l.stop(a+5)}}triggerThunder(e){if(!this.ctx||!this.noiseBuf||!this.master)return;const t=this.ctx,n=.32+Math.random()*.75,i=t.currentTime+n,a=t.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(420,i),o.frequency.exponentialRampToValueAtTime(110,i+.85),o.Q.value=1.1;const r=t.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.95*e,i+.045),r.gain.exponentialRampToValueAtTime(1e-4,i+1.1),a.connect(o).connect(r).connect(this.master),a.start(i,Math.random()*12),a.stop(i+1.25);const l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,l.playbackRate.value=.48;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(155,i),c.frequency.exponentialRampToValueAtTime(58,i+4.4);const h=t.createGain();h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(1.45*e,i+.18),h.gain.exponentialRampToValueAtTime(.48*e,i+1.15),h.gain.linearRampToValueAtTime(.72*e,i+1.75),h.gain.exponentialRampToValueAtTime(1e-4,i+4.8),l.connect(c).connect(h).connect(this.master),l.start(i,Math.random()*12),l.stop(i+5.1)}gullCall(){if(!this.ctx||!this.master)return;const e=this.ctx,t=e.currentTime,n=Math.random()>.45?2:1;for(let i=0;i<n;i++){const a=t+i*.42,o=e.createOscillator();o.type="triangle";const r=1620+Math.random()*280;o.frequency.setValueAtTime(r*.86,a),o.frequency.exponentialRampToValueAtTime(r,a+.09),o.frequency.exponentialRampToValueAtTime(r*.72,a+.34);const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1550,l.Q.value=2.4;const c=e.createGain();c.gain.setValueAtTime(1e-5,a),c.gain.linearRampToValueAtTime(.022,a+.05),c.gain.exponentialRampToValueAtTime(1e-5,a+.38),o.connect(l).connect(c).connect(this.master),o.start(a),o.stop(a+.42)}}update(e){if(!this.ctx)return;const t=this.ctx.currentTime,n=Math.max(0,e.sea-1);this.surf.gain.setTargetAtTime(.36+e.sea*(.53+.31*Math.sin(t*.75)+.16*Math.sin(t*1.44)),t,.23);const i=e.wind*(.72+.48*e.gust)+n*.18;this.wind.gain.setTargetAtTime(i*(.88+.12*Math.sin(t*.49)),t,.26),this.windFilter.frequency.setTargetAtTime(390+e.wind*190+e.gust*260,t,.24),this.rain.gain.setTargetAtTime(e.rain*(.46+.24*n),t,.22),this.downpour.gain.setTargetAtTime(e.rain*(.28+.48*n),t,.24);const a=Math.min(1,Math.abs(e.voyage.speed)/9),o=a*a;this.wake.gain.setTargetAtTime(o*(.58+.18*Math.sin(t*2.8)),t,.14),this.wakeFilter.frequency.setTargetAtTime(640+a*960,t,.14),this.wakeHiss.gain.setTargetAtTime(o*.38,t,.14),this.lastThunder<0?this.lastThunder=e.thunder:e.thunder>this.lastThunder&&(this.lastThunder=e.thunder,this.triggerThunder(.75+.4*Math.min(1,n))),t>this.next&&(this.next=t+6+Math.random()*9,this.note([220,293.66,329.63,440,554.37][Math.floor(Math.random()*5)],0,.079)),t>this.nextGull&&(this.nextGull=t+17+Math.random()*16,e.night<.35&&e.rain<.35&&this.gullCall())}}const Ei=[-.473,.166,10.96,-.227,.24,0];class wx{camera=new on(31,1,.04,640);heading=new kt;lag=0;baseFov=0;lastAspect=0;fovBoost=0;pullBack=0;pitchDip=0;bank=0;turnLook=0;orbitHold=0;chopPhase=0;target=Ei.slice();current=Ei.slice();film=[];elapsed=0;ray=new C0;drag="";start=new pe;spin=new pe;moved=0;constructor(e){this.heading.add(this.camera),e.addEventListener("pointerdown",n=>{this.stop()||(this.drag=n.button||n.shiftKey?"pan":"orbit",this.orbitHold=1.6,this.spin.set(0,0),this.start.set(n.clientX,n.clientY),e.setPointerCapture(n.pointerId),e.style.cursor="grabbing")}),e.addEventListener("pointermove",n=>{if(this.film.length||!this.drag)return;this.orbitHold=1.6;const i=n.clientX-this.start.x,a=n.clientY-this.start.y;this.drag==="orbit"?(this.turn(-i*2*Math.PI/innerWidth,a*Math.PI/innerHeight),this.spin.set(-i*2*Math.PI/innerWidth,a*Math.PI/innerHeight),this.moved=performance.now(),this.start.set(n.clientX,n.clientY)):this.drag==="pan"&&(this.pan(i,a),this.start.set(n.clientX,n.clientY))});const t=()=>{(this.drag!=="orbit"||performance.now()-this.moved>60)&&this.spin.set(0,0),this.drag="",e.style.cursor="grab"};e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("lostpointercapture",t),e.addEventListener("pointerleave",()=>{this.drag||t()}),window.addEventListener("blur",t),e.addEventListener("wheel",n=>{if(n.preventDefault(),this.stop())return;this.orbitHold=Math.max(this.orbitHold,.8);const i=this.target[2],a=Nt(i*Math.exp(n.deltaY*.0013),1.5,21.5);if(a<i){this.ray.setFromCamera(new pe(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),this.camera);const[o,r,l]=this.target.slice(3),c=new I(o,r,l);this.ray.ray.applyMatrix4(this.heading.matrixWorld.clone().invert());const h=new I(0,0,-1).applyQuaternion(this.camera.quaternion),u=this.ray.ray.intersectPlane(new Ri().setFromNormalAndCoplanarPoint(h,c),new I);u&&this.aim(c.lerp(u,1-a/i))}else a>i&&this.aim(new I(...this.target.slice(3)).lerp(new I(...Ei.slice(3)),Nt((a-i)/(Ei[2]-i+.001),0,1)));this.target[2]=a},{passive:!1}),window.addEventListener("keydown",n=>{this.stop()&&n.preventDefault()})}turn(e,t){this.target[0]+=e,this.target[1]=Nt(this.target[1]+t,-.12,1.5)}aim(e){this.target.splice(3,3,Nt(e.x,-3.9,4.6),Nt(e.y,-.9,1.3),Nt(e.z,-1.3,1.3))}pan(e,t){const n=2*this.target[2]*Math.tan(this.camera.fov*Math.PI/360)/innerHeight,i=new I(...this.target.slice(3)),a=new I().setFromMatrixColumn(this.camera.matrix,0),o=new I().setFromMatrixColumn(this.camera.matrix,1);this.aim(i.addScaledVector(a,-e*n).addScaledVector(o,t*n))}restore(){this.spin.set(0,0),this.orbitHold=0,this.current[0]=Ei[0]+St.euclideanModulo(this.current[0]-Ei[0]+Math.PI,2*Math.PI)-Math.PI,this.target=Ei.slice()}tour(){document.body.classList.add("tour"),this.elapsed=0,this.restore(),this.film=[this.current.slice(),[-.31,.056,18,.32,.25,0],[.71,.232,4.08,3.99,.04,0],[.53,.47,4.67,3.42,-.11,0],[-.23,1.16,9.32,-.12,-.27,0],[.17,1.19,8.4,.1,-.29,0],[-.3,.42,5.03,1.62,.27,0],[.33,.21,5.42,-2.57,.47,-.13],[.44,.26,5.26,-2.32,.5,0],Ei]}stop(){return this.film.length?(this.film=[],document.body.classList.remove("tour"),this.restore(),!0):!1}update(e,t){const n=this.camera;(!this.baseFov||Math.abs(n.aspect-this.lastAspect)>1e-4)&&(this.baseFov=n.fov,this.lastAspect=n.aspect),!this.drag&&this.orbitHold>0&&(this.orbitHold=Math.max(0,this.orbitHold-e));const i=t.voyage,a=i.yaw,o=i.speed,r=Nt(o/9,-.35,1),l=Math.min(1,Math.abs(o)/9),h=!this.film.length&&!this.drag?St.smoothstep(this.current[2],5.5,9.5):0;if(!this.film.length){const T=a-this.heading.rotation.y;this.current[0]-=T;const U=this.orbitHold>0?it(.25,1,1-this.orbitHold/1.6):1,q=i.isDeparting?0:h*U*it(.42,.94,Math.min(1,Math.abs(o)/5.5));this.target[0]-=T*(1-q)}this.heading.rotation.y=a,this.heading.updateMatrixWorld();const u=!this.drag&&!i.isDeparting&&Math.abs(i.turnRate)>.04,f=1-Math.exp(-e*(this.drag?22:u?5.2:8.5)),d=1-Math.exp(-e*(this.drag?22:8.5));if(!this.drag&&this.spin.lengthSq()>1e-8&&(this.turn(this.spin.x,this.spin.y),this.spin.multiplyScalar(Math.exp(-e*5))),this.film.length){this.elapsed+=e;const T=Nt(this.elapsed/25,0,1)*(this.film.length-1),U=Math.floor(T),q=St.smootherstep(T-U,0,1);this.film[6][3]=-t.pos.x,this.film[6][5]=t.pos.y,this.current=this.film[U].map((j,K)=>it(j,this.film[U+1]?.[K]??j,q)),this.elapsed>=25&&this.stop()}else this.current=this.current.map((T,U)=>it(T,this.target[U],U===0?f:d));const[m,x,g,p,_,b]=this.current,v=this.film.length||this.drag?0:St.smoothstep(g,5.5,9.5),M=Math.max(0,r),y=Nt(i.accel/8,-1,1),A=Nt(i.turnRate/.74,-1,1),E=v*(1.18*Math.sign(r)*Math.pow(Math.abs(r),.85)+.42*y);this.lag=it(this.lag,E,1-Math.exp(-e*5.2));const S=v*(5.4*Math.pow(M,1.15)+.9*Math.max(0,y)-1.4*Math.max(0,-r));this.fovBoost=it(this.fovBoost,S,1-Math.exp(-e*4.5));const w=this.baseFov+this.fovBoost;Math.abs(w-n.fov)>.001&&(n.fov=w,n.updateProjectionMatrix());const L=v*(1.25*Math.pow(M,1.1)+.35*Math.max(0,y)-.55*Math.max(0,-r));this.pullBack=it(this.pullBack,L,1-Math.exp(-e*4.2));const F=v*.038*Math.pow(M,1.2);this.pitchDip=it(this.pitchDip,F,1-Math.exp(-e*4));const k=.3+.7*l,B=v*A*k*.058;this.bank=it(this.bank,B,1-Math.exp(-e*6.5));const W=-v*A*l*.62;this.turnLook=it(this.turnLook,W,1-Math.exp(-e*5.5)),this.chopPhase+=e*(4.2+5.8*l);const C=v*M*M*(.018+.014*Math.min(1.4,t.sea))*(Math.sin(this.chopPhase)+.45*Math.sin(this.chopPhase*1.73+1.1)),D=g+this.pullBack,H=Nt(x-this.pitchDip,-.1,1.5),Z=p-this.lag,Q=b+this.turnLook,se=Z*Math.cos(a)+Q*Math.sin(a),ue=-Z*Math.sin(a)+Q*Math.cos(a);let ve=Z+D*Math.cos(H)*Math.sin(m),de=b+D*Math.cos(H)*Math.cos(m);const te=i.position,G=ve*Math.cos(a)+de*Math.sin(a),ie=-ve*Math.sin(a)+de*Math.cos(a);let re=1;for(const[T,U,q]of bl){const j=T-te.x,K=U-te.y,oe=Math.hypot(j,K),le=(G*j+ie*K)/oe;le>oe-q-2.5&&(re=Math.min(re,(oe-q-2.5)/le))}ve*=re,de*=re;const V=_+D*Math.sin(H)+(1-re)*D+C,z=Math.hypot(te.x+G*re-Zi[0],te.y+ie*re-Zi[1])-Zi[2],O=St.smoothstep(Math.hypot(ve/4.4,de/1.7),.7,1.25);n.position.set(ve,Math.max(V,2.5-z,it(-1,t.swell(ve,de)+.42,O)),de),n.lookAt(se,_+C*.35,ue),Math.abs(this.bank)>1e-5&&n.rotateZ(this.bank),this.heading.updateMatrixWorld()}}const Sx={晴:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0",风:"M3 8h10a3 3 0 1 0-3-3 M2 12h17a2.5 2.5 0 1 0-2.5-2.5 M5 16h9a2.5 2.5 0 1 1-2.5 2.5",雨:"M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11 1 4 4 0 1 1 1 8 M9 13l-2 5m7-5-3 8m7-4-1 3",暴风雨:"M6 15a4.5 4.5 0 0 1 .3-9 6 6 0 0 1 11 1 4 4 0 1 1 .5 8 M13 10l-4 6h4l-2 6 6-8h-5",黄昏:"M2 17h20M5 21h14M6 14a6 6 0 0 1 12 0M12 2v3M3 6l2 2m16-2-2 2",夜晚:"M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12M17 3v6m-3-3h6",运镜:"M3 6h12v12H3z M15 10l6-4v12l-6-4",声音:"M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6m3-9q6 6 0 12",静音:"M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6",全屏:"M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5",复位:"M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0"},Tx=["N","NE","E","SE","S","SW","W","NW"];function Wi(s){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Sx[s]}"/></svg>`}function Ex(){let s="";for(let e=0;e<360;e+=15){const t=e%90===0,n=e%45===0,i=t?22.5:n?24.2:25.4,a=e*Math.PI/180,o=Math.sin(a),r=Math.cos(a);s+=`<line x1="${(32+i*o).toFixed(2)}" y1="${(32-i*r).toFixed(2)}" x2="${(32+27.6*o).toFixed(2)}" y2="${(32-27.6*r).toFixed(2)}" class="${t?"t-maj":n?"t-mid":"t-min"}"/>`}return`<svg class="compass" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="28" class="c-ring"/>
    <circle cx="32" cy="32" r="20.5" class="c-inner"/>
    <g class="compass-dial">
      ${s}
      <text x="32" y="16" class="c-card c-north">N</text>
      <text x="48" y="32" class="c-card">E</text>
      <text x="32" y="48" class="c-card">S</text>
      <text x="16" y="32" class="c-card">W</text>
    </g>
    <g class="compass-beacon">
      <polygon points="32,3.4 29.4,6.9 32,10.4 34.6,6.9" class="c-island"/>
    </g>
    <path class="helm-arc" d=""/>
    <polygon points="32,-1.2 29.4,3.4 34.6,3.4" class="c-lubber"/>
    <line x1="32" y1="30" x2="32" y2="23.5" class="c-bow"/>
    <circle cx="32" cy="32" r="2.1" class="c-hub"/>
  </svg>`}function Ax(s,e,t){const n=document.createElement("nav");n.innerHTML=`
  <section class="helm" aria-label="航海罗盘与航速">
    ${Ex()}
    <div class="telemetry">
      <div class="speed-row">
        <span class="knots">0.0</span><span class="unit">kn</span>
        <span class="heading">090° E</span>
      </div>
      <div class="wake-meter"><span class="wake-fill"></span></div>
      <div class="landmark"><span class="beacon-dot"></span><span class="island-info">孤岛 · 324 m</span></div>
    </div>
  </section>
  <section class="tools">
    <button title="自动运镜 · 按任意键退出" aria-label="自动运镜">${Wi("运镜")}</button>
    <button title="静音">${Wi("声音")}</button>
    <button title="恢复视角">${Wi("复位")}</button>
    <button title="全屏">${Wi("全屏")}</button>
  </section>
  <section class="weather">${Or.map(C=>`<button title="${C}">${Wi(C)}${C}</button>`).join("")}</section>
  <section class="clock">
    <button title="切换昼夜"></button>
  </section>
  <aside class="arrival" aria-live="polite">
    <div class="arrival-title">潮汐彼岸</div>
    <span class="arrival-rule" aria-hidden="true"></span>
    <div class="arrival-sub">童话城堡岛</div>
  </aside>`,document.body.append(n);const i=n.querySelector(".arrival"),a=n.querySelector(".helm"),o=n.querySelector(".compass"),r=n.querySelector(".compass-beacon"),l=n.querySelector(".helm-arc"),c=n.querySelector(".knots"),h=n.querySelector(".heading"),u=n.querySelector(".wake-fill"),f=n.querySelector(".island-info"),[d,m,x,g]=n.querySelectorAll(".tools button"),p=n.querySelector(".clock button"),_=n.querySelectorAll(".weather button"),b=new Set,v=()=>{const C=(D,H)=>Number(b.has("Key"+D)||b.has("Arrow"+H));s.voyage.thrust=C("W","Up")-C("S","Down"),s.voyage.helm=C("A","Left")-C("D","Right")},M=()=>{b.clear(),v()};window.addEventListener("keydown",C=>{C.ctrlKey||C.metaKey||C.altKey||C.repeat||!/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(C.code)||(C.preventDefault(),b.add(C.code),v())}),window.addEventListener("keyup",C=>{b.delete(C.code)&&v()}),window.addEventListener("blur",M),document.addEventListener("visibilitychange",M),d.onclick=()=>{d.blur(),M(),e.tour()},m.onclick=()=>{t.toggle(),m.title=t.muted?"开启声音":"静音",m.innerHTML=Wi(t.muted?"静音":"声音")},x.onclick=()=>e.restore(),g.onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.addEventListener("fullscreenchange",()=>g.title=document.fullscreenElement?"退出全屏":"全屏"),p.onclick=()=>{s.hour=kr[(kr.indexOf(s.hour)+1)%kr.length]},_.forEach((C,D)=>C.onclick=()=>{s.sky=Or[D]}),window.addEventListener("pointerdown",()=>t.start(),{once:!0}),window.addEventListener("keydown",()=>t.start(),{once:!0});let y="",A=NaN,E=NaN,S=-1,w="",L="",F="",k="",B="",W=!0,X=0;return()=>{const C=s.voyage,D=(C.yaw-Math.PI/2)*180/Math.PI;(Math.abs(D-A)>.05||Number.isNaN(A))&&(A=D,o.style.setProperty("--dial",`${D.toFixed(2)}deg`));const H=Zi[0]-C.position.x,Z=Zi[1]-C.position.y,Q=Math.atan2(-Z,H),se=(C.yaw-Q)*180/Math.PI;(Math.abs(se-E)>.1||Number.isNaN(E))&&(E=se,r.style.transform=`rotate(${se.toFixed(2)}deg)`);const ue=Math.max(-1,Math.min(1,C.turnRate/.74));let ve="";if(Math.abs(ue)>.025){const j=-ue*.62,K=32+28*Math.sin(j),oe=32-28*Math.cos(j);ve=`M32 4 A28 28 0 0 ${j>=0?1:0} ${K.toFixed(2)} ${oe.toFixed(2)}`}ve!==k&&(k=ve,l.setAttribute("d",ve));const de=C.speed*1.5,te=Math.abs(de)<.05?"0.0":de.toFixed(1);te!==w&&(w=te,c.textContent=te);const G=((90-C.yaw*180/Math.PI)%360+360)%360,ie=Math.round(G)%360,re=`${String(ie).padStart(3,"0")}° ${Tx[Math.round(G/45)%8]}`;re!==L&&(L=re,h.textContent=re);const V=Math.min(1,Math.abs(C.speed)/9);Math.abs(V-S)>.003&&(S=V,u.style.transform=`scaleX(${V.toFixed(3)})`);const z=Math.max(0,Math.round(Zt((C.position.x-ni.x)/Zn,(C.position.y-ni.y)/Zn)*Zn)),O=z<=24?`近岸 · ${z} m`:`孤岛 · ${z} m`;O!==F&&(F=O,f.textContent=O),W&&z<=55?(W=!1,i.classList.add("show"),window.clearTimeout(X),X=window.setTimeout(()=>i.classList.remove("show"),4500)):!W&&z>120&&(W=!0);const T=Math.abs(((se+180)%360+360)%360-180)<12,U=(C.speed>.2?"sailing":C.speed<-.1?"astern":"idle")+(T?" aligned":"")+(z<=24?" near":"");U!==B&&(B=U,a.dataset.state=U);const q=s.hour+s.sky;q!==y&&(y=q,_.forEach((j,K)=>j.setAttribute("aria-pressed",String(Or[K]===s.sky))),p.innerHTML=Wi(s.hour==="白天"?"晴":s.hour)+s.hour)}}function Rx(){const e=new Uint8Array(1048576),t=tn(9343),n=Float32Array.from({length:512*512},t);function i(o,r,l){const c=Math.floor(o),h=Math.floor(r),u=o-c,f=r-h,d=c&l-1,m=h&l-1,x=c+1&l-1,g=h+1&l-1,p=u*u*(3-2*u),_=f*f*(3-2*f);return(n[d+m*512]*(1-p)+n[x+m*512]*p)*(1-_)+(n[d+g*512]*(1-p)+n[x+g*512]*p)*_}for(let o=0;o<512;o++)for(let r=0;r<512;r++){const l=r+512*o;let c=0,h=0,u=0;for(let f=4;f<=512;f*=2){const d=r*f/512,m=o*f/512;c+=(i(d,m,f)-.5)*(.56*(4/f)**.68),f>=16&&(h+=(i(d+f/512,m,f)-i(d-f/512,m,f))*(16/f)**.76,u+=(i(d,m+f/512,f)-i(d,m-f/512,f))*(16/f)**.76)}e[l*4]=n[l]*255,e[l*4+1]=St.clamp(128+c*280,0,255),e[l*4+2]=St.clamp(128+h*360,0,255),e[l*4+3]=St.clamp(128+u*360,0,255)}const a=new al(e,512,512);return a.wrapS=a.wrapT=Gn,a.magFilter=rn,a.minFilter=Yn,a.generateMipmaps=!0,a.needsUpdate=!0,a}const we={sun:{value:new I},uTravel:{value:new pe},uSpeed:{value:0},uNoise:{value:Rx()},uCloud:{value:0},uTime:{value:0},uSea:{value:.88},uTide:{value:-.398},uSlope:{value:new pe},uDay:{value:0},uNight:{value:0},uWind:{value:0},uRain:{value:.17},uLight:{value:0},uClear:{value:0},uInv:{value:new ze},uSize:{value:new pe},uBeam:{value:new I},uLamps:{value:Array.from({length:24},()=>new pt(0,0,0,0))},uBoat:{value:new I},uDrift:{value:new pe},uRocks:{value:[new pe,new pe]},uScreen:{value:new Zu(1,1)},uWhale:{value:new pt},uWhaleTime:{value:0},uFlash:{value:0},uFlashDir:{value:0},uGust:{value:0}},Bo=`
uniform sampler2D uNoise;
uniform float uCloud,uTime,uSea,uTide,uDay,uNight,uWind,uRain,uLight,uClear,uFlash,uFlashDir,uGust;
uniform vec2 uSlope,uDrift,uSize,uRocks[2];
uniform vec3 uBoat,uBeam;
uniform vec4 uLamps[24];
uniform mat4 uInv;
varying vec3 vP,vN,vW;
float sat(float a){return clamp(a,0.,1.);}
float sq(float a){return a*a;}
float gauss(float a){return exp(-a*a);}
float fb(vec2 p){return texture2D(uNoise,p).g;}
float grain(vec2 p){return texture2D(uNoise,p).r;}
vec2 detail(vec2 p){return texture2D(uNoise,p).ba-.5;}
vec3 lighting(vec3 dusk,vec3 day,vec3 night){return mix(mix(dusk,day,uDay),night,uNight);}
uniform vec3 sun;
float rainCover(){return smoothstep(.21,.82,uRain);}
float tempest(){return rainCover()*smoothstep(.19,.47,uWind);}
float stormShade(){return (1.-uDay)*max(tempest(),rainCover()*uNight);}
float duskLight(){return (1.-uDay)*(1.-uNight)*(1.-rainCover())*(1.-smoothstep(.02,.61,uClear));}
float starlight(){return uNight*uClear*smoothstep(.7,1.,uLight);}
// One continuous slanted veil on both sides of the horizon.
float rainVeil(vec3 d){
 float slant=.36+.56*(uWind+.28*uGust);
 vec2 q=vec2(d.x+d.y*slant-.64*uCloud,d.y+.048*uTime);
 q+=.042*detail(q*1.74);
 float broad=.58*fb(q*vec2(1.55,1.25))+.42*fb(q*vec2(5.4,2.1)+.038*uTime);
 float sheets=fb(vec2(d.x*3.4+d.y*slant*2.6-uCloud*1.45,d.y*1.2+.09*uTime));
 return mix(broad,max(broad,sheets*1.12),tempest());
}
float lightning(){
 float phase=mod(uTime+14.,23.)-11.5;
 return max(uFlash,tempest()*.18*gauss(phase*3.8));
}
vec3 sunColor(){
 vec3 light=lighting(vec3(1.,.49,.154),vec3(.97,.95,.84),vec3(.20,.31,.49));
 return light*(1.-.84*rainCover())*(1.-.31*uWind);
}
vec3 haze(){
 vec3 base=lighting(vec3(.37,.512,.654),vec3(.55,.752,.885),vec3(.065,.124,.196));
 vec3 rain=lighting(vec3(.295,.355,.415),vec3(.42,.505,.575),vec3(.12,.182,.232));
 vec3 cloud=lighting(vec3(.115,.168,.232),vec3(.185,.262,.345),vec3(.088,.112,.184));
 return mix(mix(base,rain,rainCover()),cloud,tempest())+vec3(.76,.88,1.)*lightning()*.58;
}
vec3 horizon(vec3 d){
 float f=pow(sat(dot(d,sun)),16.);
 float glow=gauss((d.x-sun.x)*6.)*smoothstep(-.52,.97,-d.z);
 return haze()+sunColor()*f*lighting(vec3(.85),vec3(.163),vec3(.285))
    +starlight()*(vec3(.035,.048,.083)+vec3(.164,.212,.346)*glow);
}
vec3 skyLight(vec3 d){
 float h=max(d.y,0.);
 float f=pow(sat(dot(d,sun)),21.);
 vec3 zenith=lighting(vec3(.087,.175,.255),vec3(.066,.365,.708),vec3(.012,.029,.085));
 zenith=mix(zenith,haze()*.58,rainCover());
 float gleam=mix(.73,.23,uDay);
 return mix(zenith,haze(),exp(-h*(6.+uClear*5.)))+f*sunColor()*gleam*exp(-h*7.);
}
vec3 rollOff(vec3 c){
 vec3 top=max(c-.78,vec3(0.));
 return min(c,vec3(.78))+.218*top/(.218+top);
}
${dx}
${px}
${vx}
// Length of a sight line inside the water: out through the surface, or the glass.
float soak(vec3 p,vec3 dir){
 float h=max(water(p.xz)-p.y,0.);
 float a=max(dot(dir.yz,dir.yz),.0004),b=dot(p.yz,dir.yz),c=dot(p.yz,p.yz)-sq(radius(p.x));
 float side=(sqrt(max(b*b-a*c,0.))-b)/a;
 return min(min(dir.y>.001?h/dir.y:9.,side),6.);
}
// Red goes first, then the water's own scattered light takes over. Linear RGB.
vec3 scatter(){
 return lighting(vec3(.012,.155,.167),vec3(.022,.31,.36),vec3(.004,.022,.045))*(1.-.35*rainCover());
}
vec3 murk(vec3 c,vec3 p,vec3 dir){
 float s=soak(p,dir);
 return c*exp(-s*vec3(1.25,.56,.36))+scatter()*(1.-exp(-s*.78));
}
vec3 display(vec3 c){return pow(max(c,vec3(0.)),vec3(1./2.2));}
`;function Ze(s,e,t={}){return new ei({uniforms:we,vertexShader:Bo+s,fragmentShader:Bo+e,...t})}const xn=`
void main(){
 vP=position;
 vN=normalize(mat3(modelMatrix)*normal);
 vW=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,Mf=`
uniform vec2 uTravel;
float stars(vec2 p,float chance){
 vec2 box=(floor(p)+.5)/512.;
 vec2 jitter=detail(box);
 float power=grain(box);
 vec2 d=fract(p)-.5-.63*jitter;
 return smoothstep(chance,1.,power)*gauss(length(d)*7.);
}
void main(){
 vec3 d=normalize(vW-cameraPosition);
 float h=max(d.y,.001);
 float rain=rainCover(),storm=tempest();
 float wind=uWind*(1.-rain);
 vec2 p=d.xz/(h+.075)*.096+uTravel*.00038;
 p.x-=uCloud;
 p.y*=1.+wind*.64;
 float base=fb(p);
 float c=.48*base+.32*fb(p*2.91+base*.23)+.2*fb(p*8.2+base*.24);
 // Second billowing anvil layer deepens overcast & storm cumulonimbus.
 vec2 p2=p*1.45+vec2(-uCloud*.55+.17,.29*base);
 float billow=.58*fb(p2)+.42*fb(p2*3.1-vec2(uCloud*.4,0.));
 float mask=smoothstep(.308,.591,c+.22*smoothstep(.015,.22,h)+rain*.27+storm*.12-uClear*.49+wind*.041);
 float facing=pow(sat(dot(d,sun)),14.);
 float glow=gauss((h-.043)*17.)*(.34+facing*.95);
 vec3 rim=sunColor()*glow*(1.-.93*uDay)*(1.-.53*uNight);
 vec3 cloud=lighting(vec3(.121,.234,.364),vec3(.44,.57,.69),vec3(.023,.055,.109));
 cloud+=vec3(.29,.34,.35)*sat((.68-c)*2.25)*(1.-.78*uNight);
 cloud+=rim*sat((.64-c)*2.8);
 cloud=mix(cloud,lighting(vec3(.235,.268,.308),vec3(.38,.455,.518),vec3(.062,.118,.158))
       *(.52+.96*sat(1.-c))+.14*(base-.5),rain);
 float anvil=smoothstep(.25,.78,billow);
 float underbelly=smoothstep(.03,.24,h)*smoothstep(.65,.18,h);
 float stormDepth=clamp(.52+1.45*(.5-c)+.55*(base-.5)-.38*anvil*underbelly,.16,1.38);
 vec3 stormCloud=lighting(vec3(.098,.122,.186),vec3(.138,.182,.252),vec3(.065,.078,.145))*stormDepth;
 stormCloud+=lighting(vec3(.11,.15,.21),vec3(.18,.23,.29),vec3(.05,.07,.12))*smoothstep(.58,.88,1.-billow)*.35;
 cloud=mix(cloud,stormCloud,storm);
 float flash=lightning();
 float az=atan(d.x,-d.z);
 float daz=mod(az-uFlashDir+3.14159,6.28318)-3.14159;
 float sheet=gauss(daz*2.4)*(.42+1.25*sat(1.-c)+.6*billow)*smoothstep(.0,.12,h);
 cloud+=vec3(.74,.86,1.08)*flash*(.22+.95*sheet);
 vec3 col=mix(skyLight(d)+rim,cloud,mask);
 if(flash>.32 && d.y>.005 && d.y<.34){
   float jitter=(fb(vec2(d.y*7.8+uFlashDir*2.1,uFlashDir*4.3+.3))-.5)*.085
     +(fb(vec2(d.y*24.,uFlashDir*9.7))-.5)*.024;
   float trunk=abs(daz-jitter);
   float bolt=exp(-trunk*220.)+exp(-trunk*52.)*.42;
   float branchOff=daz-jitter-.035*sign(jitter+.001)*(0.22-d.y)*4.5;
   float branch=exp(-abs(branchOff)*260.)*smoothstep(.04,.18,d.y)*(1.-smoothstep(.17,.22,d.y))*.65;
   float span=smoothstep(.008,.035,d.y)*(1.-smoothstep(.18,.29,d.y));
   float strike=smoothstep(.34,.92,flash);
   col+=vec3(.92,.96,1.15)*(bolt+branch)*span*strike*1.65;
 }
 col+=sunColor()*(1.-rain)*duskLight()*gauss((h-.031)*23.)*facing*.42;
 col+=sunColor()*pow(sat(dot(d,sun)),730.)*.56*(1.-mask)*(1.-.95*uDay)*(1.-uNight);
 if(uNight>.002){
   vec2 arc=vec2(atan(d.x,-d.z),asin(d.y));
   float star=stars(arc*159.,.951)+stars(arc.yx*313.+.13,.932)*.67+stars(arc*81.,.965);
   float milky=gauss((arc.y-.12-.45*arc.x+.088*(fb(arc*1.41)-.5))*13.);
   float nebula=fb(arc*2.3)+.48*fb(arc*7.)+.18*fb(arc*19.);
   float a=length(d-sun);
   vec3 galaxy=vec3(.17,.162,.274)*milky*smoothstep(.39,1.2,nebula);
   galaxy+=vec3(.86,.928,1.)*star*(.64+.57*milky);
   vec3 moon=vec3(.48,.637,.86)*(.53*gauss(a*19.)+.36*gauss(a*45.));
   moon+=vec3(.77,.80,.75)*(1.-smoothstep(.014,.0152,a))*(.52+.51*fb(arc*16.)+.079*fb(arc*43.));
   col+=(moon+galaxy)*(1.-mask)*uNight;
 }
 float veil=rainVeil(d)*(.085+.095*storm);
 col+=rain*veil*(1.-.52*uNight)+vec3(.65,.78,1.)*veil*flash*.28;
 col=mix(horizon(d),col,smoothstep(.0,.037+rain*.032+storm*.038+.025*starlight(),d.y));
 float r=length(d-sun);
 float amber=duskLight()*(1.-.74*mask);
 col+=vec3(.49,.154,.024)*amber*(gauss(r*13.)+.36*gauss(r*5.));
 col=mix(col,vec3(2.6,1.8,1.03),amber*(1.-smoothstep(.013,.0145,r)));
 gl_FragColor=vec4(rollOff(col),1.);
}`;function Cx(s,e){const t=tn(851),n=new ht,i=Array.from({length:10800},()=>[t()*42-21,t()*16,t()*42-21]);n.setAttribute("position",new We(i.flatMap(v=>[...v,...v]),3)),n.setAttribute("tip",new We(i.flatMap(()=>[0,1]),1));const a=new Uc(n,Ze(`
    attribute float tip;
    varying float strength;
    varying float nearBottle;
    void main(){
      vec3 p=position;
      float storm=tempest();
      float key=fract(position.y*81.7+position.x*13.3);
      float layer=step(.55,key);
      float fallSpeed=(9.8+storm*4.8+uGust*2.0)*(.85+.35*layer);
      float shear=.12+(uWind+.25*uGust)*(.44+.18*storm);
      p.y=mod(position.y-fallSpeed*uTime,16.)-2.4;
      p.x=mod(p.x+21.+uTime*(.64+shear*3.8),42.)-21.;
      float streak=(.095+key*.072+storm*.095+uGust*.035)*(.85+.30*layer);
      p.y+=tip*streak;
      p.x-=shear*p.y;
      p.z+=sin(uTime*.8+position.x*.25)*(.03+.06*uGust)*tip;
      vP=(uInv*vec4(p,1.)).xyz;
      float distanceToEye=length(p-cameraPosition);
      float nearFade=smoothstep(2.2,6.5,distanceToEye)*(1.-smoothstep(16.,35.,distanceToEye));
      strength=nearFade*step(key,.56+.44*max(uRain,storm))*(.95-.68*tip);
      nearBottle=exp(-length(vP.xz-vec2(1.4,0.))*.42);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,`varying float strength;
    varying float nearBottle;
    void main(){
      if(length(vP.yz)<radius(vP.x)+.096)discard;
      float flash=lightning();
      vec3 col=mix(vec3(.74,.86,.96),vec3(.92,.96,1.08),sat(flash*.85));
      col+=vec3(.95,.54,.2)*nearBottle*(.16+.28*uLight)*(1.-.65*uDay);
      float alpha=strength*(.46+.18*tempest()+.34*flash)*uRain*(1.-uNight*.32);
      gl_FragColor=vec4(col,alpha);
    }`,{transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=6,s.add(a);const o=new ht,r=2200,l=new Float32Array(r*3),c=new Float32Array(r*3);for(let v=0;v<r;v++)l[v*3]=t()*46-23,l[v*3+1]=t(),l[v*3+2]=t()*46-23,c[v*3]=t(),c[v*3+1]=t(),c[v*3+2]=t();o.setAttribute("position",new bt(l,3)),o.setAttribute("aSeed",new bt(c,3));const h=new Pa(o,Ze(Ha+`
    attribute vec3 aSeed;
    varying float vAlpha;
    varying float vKind;
    void main(){
      float storm=tempest();
      float windAmt=sat(uWind+.35*uGust);
      bool isSpindrift=position.y<.46;
      vKind=isSpindrift?1.:0.;
      vec2 xz=position.xz;
      if(isSpindrift){
        // Drift rapidly downwind across the ocean; lift off tall wave crests.
        float speed=2.4+windAmt*5.8+storm*2.6;
        xz.x=mod(xz.x-uTravel.x+23.-uTime*speed+aSeed.x*4.,46.)-23.;
        xz.y=mod(xz.y-uTravel.y+23.+uTime*(.5+.8*aSeed.y)*windAmt,46.)-23.;
        float h=sea(xz);
        float crest=smoothstep(-.82,-.25,h);
        float life=fract(uTime*(.38+.35*aSeed.z)+aSeed.x);
        float lift=(.12+1.35*life*(.45+.55*storm))*(.35+.65*crest);
        vec3 p=vec3(xz.x,h+lift,xz.y);
        vP=(uInv*vec4(p,1.)).xyz;
        float dist=length(p-cameraPosition);
        float vis=smoothstep(6.5,13.,dist)*(1.-smoothstep(22.,42.,dist));
        float env=sin(life*3.14159);
        vAlpha=vis*env*(.10*windAmt*crest+.17*storm)*smoothstep(.18,.65,windAmt+storm*.7);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=(8.+aSeed.y*14.+storm*9.)*(10./max(dist,6.))*uSize.y/720.;
      }else{
        // Crisp raindrop splashes jumping briefly above the ocean surface.
        xz=mod(xz-uTravel+23.,46.)-23.;
        float h=sea(xz);
        float life=fract(uTime*(1.65+aSeed.z*1.1)+aSeed.x*7.3);
        float arc=4.*life*(1.-life)*(.14+.16*aSeed.y+.12*storm);
        vec3 p=vec3(xz.x+(aSeed.y-.5)*.22*life,h+.02+arc,xz.y+(aSeed.z-.5)*.22*life);
        vP=(uInv*vec4(p,1.)).xyz;
        float dist=length(p-cameraPosition);
        float vis=smoothstep(2.2,5.5,dist)*(1.-smoothstep(15.,34.,dist));
        vAlpha=vis*(1.-life)*smoothstep(.0,.12,life)*uRain*(.52+.38*storm);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=(2.2+aSeed.y*2.8+storm*1.2)*(10./max(dist,3.5))*uSize.y/720.;
      }
    }`,`varying float vAlpha;
    varying float vKind;
    void main(){
      if(vAlpha<.004)discard;
      if(length(vP.yz)<radius(vP.x)+.11)discard;
      float r=length(gl_PointCoord-.5);
      if(r>.5)discard;
      float soft=vKind>.5?exp(-r*r*15.):(1.-smoothstep(.15,.5,r));
      float flash=lightning();
      vec3 base=mix(haze()*1.28+vec3(.12),vec3(.88,.95,1.),.42+.45*flash);
      base*=1.-.38*uNight*(1.-.75*flash);
      gl_FragColor=vec4(base,vAlpha*soft);
    }`,{transparent:!0,depthWrite:!1}));h.frustumCulled=!1,h.renderOrder=7,s.add(h);const u=new ht,f=260,d=new Float32Array(f*3);for(let v=0;v<f;v++)d[v*3]=t(),d[v*3+1]=t(),d[v*3+2]=t();u.setAttribute("position",new bt(d,3));const m=new Pa(u,Ze(`
    uniform float uSpeed;
    varying float vAlpha;
    void main(){
      float spd=abs(uSpeed);
      float run=smoothstep(.9,7.5,spd);
      float dir=uSpeed>=0.?1.:-1.;
      float side=position.y>.5?1.:-1.;
      float life=fract(uTime*(1.45+position.z*.95+run*.8)+position.x*9.7);
      // Launch near the leading end just outside the glass waterline, arc out & aft.
      float bowX=dir>0.?-4.35:3.85;
      float x=bowX+dir*(life*(2.4+3.8*run)+position.z*.6);
      float rHull=radius(clamp(x,mouthX,4.11));
      float spread=rHull+.12+life*(.55+1.15*run)*(.55+.65*position.z);
      float z=side*spread;
      float arc=4.*life*(1.-life)*(.22+.48*run)*(.5+.7*position.z);
      float y=-.98+arc-.22*life;
      vec3 local=vec3(x,y,z);
      vW=(modelMatrix*vec4(local,1.)).xyz;
      vP=local;
      float dist=length(vW-cameraPosition);
      vAlpha=run*(1.-life)*smoothstep(.0,.12,life)*(.42+.32*position.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
      gl_PointSize=(2.6+position.z*3.6+run*2.2)*(10./max(dist,3.5))*uSize.y/720.;
    }`,`varying float vAlpha;
    void main(){
      if(vAlpha<.005)discard;
      float r=length(gl_PointCoord-.5);
      if(r>.5)discard;
      float soft=1.-smoothstep(.12,.5,r);
      vec3 col=mix(haze()*1.35+vec3(.16),vec3(.96,.99,1.),.48)*(1.-.42*uNight);
      gl_FragColor=vec4(col,vAlpha*soft);
    }`,{transparent:!0,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=7,e.add(m);const x=new ht,g=Array.from({length:106},()=>({x:t()*4.38-2.47,z:t()*2.7-1.35,phase:t()})),p=new We(new Float32Array(g.length*6),3);x.setAttribute("position",p);const _=new Uc(x,Ze(xn,`
    void main(){
      if(length(vP.yz)>radius(vP.x)-.014)discard;
      gl_FragColor=vec4(.57,1.,.90,.39+.31*uNight);
    }`,{transparent:!0,depthWrite:!1}));_.frustumCulled=!1,_.renderOrder=3,e.add(_);const b=new pe;return(v,M)=>{we.uFlash.value=v.flash,we.uFlashDir.value=v.flashDir,we.uGust.value=v.gust,a.visible=v.rain>.04,h.visible=v.rain>.05||v.wind>.2,m.visible=Math.abs(v.voyage.speed)>.8,g.forEach((y,A)=>{v.flow(y.x,y.z,b),y.x+=b.x*M,y.z+=b.y*M,(y.x>1.88||Math.abs(y.z)>1.37||y.x<-2.7||Fa.some(F=>Math.hypot(F.x-y.x,F.y-y.z)<.33))&&(y.x=b.x>=0?-2.54+t()*.19:1.27+t()*.24,y.z=t()*2.59-1.3);const E=v.height(y.x,y.z),S=.21*(.55+.45*Math.sin(y.phase*17+v.time*1.46)),w=y.x+b.x*S,L=y.z+b.y*S;p.setXYZ(2*A,y.x,E+.007,y.z),It(y.x,y.z)>E?p.setXYZ(2*A+1,y.x,E+.007,y.z):p.setXYZ(2*A+1,w,v.height(w,L)+.007,L)}),p.needsUpdate=!0}}const Px=Ha+`
varying float vCrest;
void main(){
 vec2 p=position.xz;
 float h=sea(p);
 vW=vec3(p.x,h,p.y);
 vP=(uInv*vec4(vW,1.)).xyz;
 float e=.046;
 float hx=sea(p+vec2(e,0.)),hz=sea(p+vec2(0.,e));
 vN=vec3((h-hx)/e,1.,(h-hz)/e);
 vCrest=h+1.025;
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,Lx=`
varying float vCrest;
uniform vec2 uTravel;
uniform float uSpeed;

// Procedural raindrop impact ripples in world-anchored water coordinates.
vec3 rainRipples(vec2 p,float scale,float speed,float seedOff){
  vec2 g=p*scale;
  vec2 id=floor(g),f=fract(g)-.5;
  vec2 cell=(id+.5+seedOff)/512.;
  float h=grain(cell);
  vec2 jit=detail(cell+vec2(.13,.29))*.52;
  vec2 d=f-jit;
  float r=length(d);
  float age=fract(uTime*speed+h*6.283);
  float ringR=.06+age*.41;
  float ring=sin((r-ringR)*48.)*exp(-sq((r-ringR)*16.))*sq(1.-age)*smoothstep(.0,.08,age);
  float splash=exp(-r*r*95.)*(1.-smoothstep(.0,.14,age));
  vec2 dir=d/(r+.001);
  return vec3(dir*ring,splash)*smoothstep(.22,.82,h);
}
void main(){
 float radial=length(vP.yz)-radius(clamp(vP.x,mouthX,4.105))-.025;
 float gap=max(radial,max(mouthX-vP.x,vP.x-4.11));
 float coverage=smoothstep(-max(.002,fwidth(gap)),max(.002,fwidth(gap)),gap);
 if(coverage<.01) discard;
 vec2 p=vW.xz+uTravel;
 vec3 V=normalize(cameraPosition-vW);
 float dist=length(cameraPosition-vW);
 float storm=tempest(),rain=rainCover();
 vec2 waves=vW.xz+uTravel*${Hs};
 vec2 q=waves+vec2(-uTime*.38,uTime*.11);
 vec2 a=detail(q*.063);
 vec2 b=detail((waves.yx+uTime*vec2(.24,-.43))*.159+a*.025);
 // Full-speed 1.0x uTravel capillary chop so sailing velocity reads cleanly on open ocean.
 vec2 pDrift=p+vec2(-uTime*.26,uTime*.08);
 vec2 c=detail(pDrift*.34+b*.022);
 vec2 c2=detail((pDrift.yx+vec2(uTime*.19,-uTime*.23))*.78+c*.03);
 vec2 grad=vN.xz+(a*.92+b.yx*.52+c*.34+c2*.18)*min(uSea+.12,1.22);
 float waveSlope=length(vN.xz+a*.55);
 float rainSplash=0.;
 if(uRain>.05 && dist<42.){
   float rainFade=uRain*(1.-smoothstep(14.,42.,dist));
   vec3 rip1=rainRipples(p,1.65,1.55,11.);
   vec3 rip2=rainRipples(p+vec2(3.7,-2.1),2.55,1.95,73.);
   grad+=(rip1.xy+rip2.xy*.78)*(.32+.20*storm)*rainFade;
   rainSplash=(rip1.z+rip2.z*.8)*rainFade;
 }
 // Kelvin V-wake normal & foam terms (bottle-local vP, anchored to world p for true speed).
 float spd=abs(uSpeed);
 float run=smoothstep(.04,1.6,spd);
 float fast=smoothstep(1.0,8.0,spd);
 float wakeFoam=0.;
 float wakeTurb=0.;
 if(spd>.02){
   float dirSign=sign(uSpeed);
   float aft=vP.x*dirSign;
   float bowX=dirSign>0.?-4.65:-4.05;
   float along=aft-bowX;
   float wakeLen=16.+38.*fast;
   if(along>-1.2 && along<wakeLen && abs(vP.z)<2.2+along*.52){
     float armFade=smoothstep(.6,3.8,along)*(1.-smoothstep(wakeLen*.32,wakeLen,along));
     float armZ=1.18+.33*max(0.,along-.6);
     float armDist=abs(vP.z)-armZ;
     float armWidth=.26+.042*max(0.,along);
     float armEnv=exp(-sq(armDist/armWidth))*armFade;
     // World-anchored texture makes wake foam stay behind in the water as the bottle moves.
     float wTex=fb(p*.28+vec2(a.x,b.y)*.08)+.48*fb(p*.88-vec2(uTime*.14,0.));
     float chev=sin((along*.58-abs(vP.z)*1.2)*2.1-uTime*4.4);
     float armCrest=armEnv*smoothstep(.64,1.14,wTex+.16*chev);
     // Add real wave slope along the Kelvin arms so sunlight & sky glint off the V-wake.
     float armSlope=armDist/armWidth*armEnv*(.28+.34*fast)*run;
     vec2 localZ=vec2(uInv[0][2],uInv[2][2]);
     grad+=localZ*sign(vP.z)*armSlope;
     // Central aerated bubble wash trailing straight behind the bottle.
     float sternStart=dirSign>0.?3.6:4.0;
     float aftStern=aft-sternStart;
     float centerEnv=smoothstep(-1.4,1.6,aftStern)*(1.-smoothstep(wakeLen*.24,wakeLen*.84,aftStern))
       *exp(-sq(vP.z/(1.18+.085*max(0.,aftStern))));
     float bubbles=fb(p*.46+c*.07)+.52*fb(p*1.32+vec2(uTime*.10,-uTime*.08));
     float centerWash=centerEnv*smoothstep(.58,1.14,bubbles)*(.44+.42*fast);
     // Bow push-wave breaking foam hugging the leading shoulder.
     float bowEnv=exp(-sq((along-1.05)/1.05))*exp(-sq(vP.z/1.45))*smoothstep(.02,.38,gap);
     float bowBreak=bowEnv*smoothstep(.52,1.06,wTex)*(.58+.52*fast);
     wakeFoam=run*(armCrest*(.46+.40*fast)+centerWash*.72+bowBreak);
     wakeTurb=run*(centerEnv*.85+armEnv*.52+bowEnv);
   }
 }
 vec3 N=normalize(vec3(grad.x,1.,grad.y));
 if(dot(N,V)<0.)N=normalize(vec3(grad.x*.35,1.,grad.y*.35));
 vec3 R=reflect(-V,N);
 float fres=pow(1.-sat(dot(N,V)),3.3);
 float face=sat(dot(R,sun));
 float sunPath=pow(face,300.)*1.25+pow(face,33.)*.26;
 vec3 reflection=skyLight(vec3(R.x,abs(R.y),R.z))*(.64+.36*fb(R.xz*1.4+q*.03));
 // Subtle world-anchored current variation gives mid-ocean surface depth & passing motion.
 float patchVar=fb(p*.036+a*.03)-.5;
 float scatter=sat(.34+vCrest*.65+dot(grad,vec2(.16,.21))+.18*patchVar);
 vec3 deep=lighting(vec3(.016,.082,.133),vec3(.018,.14,.203),vec3(.011,.035,.076));
 vec3 cyan=lighting(vec3(.035,.32,.36),vec3(.05,.61,.69),vec3(.024,.138,.21));
 vec3 col=mix(deep,cyan,scatter*scatter*(.55+.45*sat(dot(N,sun)+.6)));
 col=mix(col,cyan*1.12,sat(wakeTurb*.24)*(1.-.5*fres));
 col=mix(col,reflection,.095+.82*fres);
 col+=sunColor()*sunPath*(.32+.68*fres)*(1.-.58*uDay);
 float track=gauss((dot(V.xz,vec2(-sun.z,sun.x))+.115*grad.x)*12.);
 col+=sunColor()*track*duskLight()*smoothstep(.65,.96,dot(-V,sun))*
   (.105+1.34*smoothstep(.88,.994,face)+.34*scatter*scatter);
 float moonPath=gauss((V.x+sun.x+grad.x*.31)*10.)*uNight*(1.-rain);
 col+=vec3(.38,.56,.83)*moonPath*(.077+.84*smoothstep(.65,.973,face));
 col*=1.-.28*rain-.25*storm;
 float dark=stormShade();
 col+=vec3(.09,.164,.214)*dark*(.16+.47*fres+.62*scatter*scatter+.38*smoothstep(.04,.48,vCrest));
 float flash=lightning();
 if(flash>.005){
   vec3 boltDir=normalize(vec3(sin(uFlashDir),.32,-cos(uFlashDir)));
   float boltSpec=pow(sat(dot(R,boltDir)),38.)*.85+pow(sat(dot(R,boltDir)),8.)*.28;
   col+=vec3(.42,.58,.86)*flash*(.28+fres*.9+boltSpec*(.55+.75*fres));
 }
 float d=length(vP.xz-vec2(2.38,-.18));
 col*=mix(.47,.72,dark)+mix(.53,.28,dark)*smoothstep(-.08,1.02,gap);
 col+=vec3(.86,.36,.085)*exp(-d*.96)*(.33+uLight*.35)*(.19+fres+sat(R.y));
 col+=vec3(.52,.23,.064)*exp(-length(vP.xz-uBoat.xz)*2.)*(.18+fres);
 if(d<5. && (uLight>.01||duskLight()>.001)){
   vec2 dir=normalize((mat3(uInv)*V).xz+vec2(.0001,0.));
   vec2 across=vec2(dir.y,-dir.x);
   float lit=0.;
   for(int i=0;i<15;i++){
     vec2 rel=vP.xz-uLamps[i].xz;
     float along=dot(rel,dir);
     float off=dot(rel,across)+grad.x*.57+.26*a.x;
     lit+=uLamps[i].w*gauss(off/(.065+.056*abs(along)))*smoothstep(.7,1.75,along);
   }
   float sheen=.31+.76*smoothstep(.02,.23,a.y+.38*b.x+grad.y);
   col+=vec3(1.,.49,.14)*lit*sheen*exp(-.97*d)*(.52+1.45*uNight)*max(duskLight(),smoothstep(.0,.07,uLight));
 }
 // Blend swell foam with 1.0x world-anchored lace & wind-driven Langmuir foam streaks.
 vec2 foamUV=(q+grad*.195+vec2(a.y,b.x)*.19)*vec2(.31,.16);
 float strands=fb(foamUV)+.23*fb(foamUV*4.5)+.075*grain(foamUV*.5);
 vec2 worldFoamUV=(p+grad*.12)*vec2(.22,.22);
 float worldLace=fb(worldFoamUV)+.32*fb(worldFoamUV*3.4);
 float windrow=fb(vec2(p.x*.055+a.x*.12,p.y*.26+b.y*.18))+.3*fb(p*vec2(.18,.62));
 // Keep storm whitecaps lacy and broken rather than saturating whole wave faces flat gray.
 float crestRaw=smoothstep(.96,1.34,strands+.34*min(vCrest,.65)+.08*min(waveSlope,1.3)+.07*storm*smoothstep(.12,.58,vCrest));
 float lacy=smoothstep(.46,.94,strands*.58+worldLace*.46);
 float white=crestRaw*(.12+.88*lacy);
 // Subtle world-anchored surface foam flecks visible even in calm cruising for speed readability.
 float flecks=smoothstep(.99,1.26,worldLace+.12*fb(p*.85))*(.24+.26*uWind)*(1.-smoothstep(18.,72.,dist));
 white+=flecks+smoothstep(.99,1.24,windrow)*(.10+.32*uWind+.20*storm)*(1.-smoothstep(24.,95.,dist));
 white+=rainSplash*(.32+.24*storm);
 float shoreWhite=0.;
 vec2 local=(p-vec2(${ni.x.toFixed(1)},${ni.y.toFixed(1)}))/${Zn.toFixed(2)};
 if(length(local-vec2(6.,-104.))<64.){
   float shore=30.;
   ${xl.map(([s,e,t])=>`shore=min(shore,distance(local,vec2(${s.toFixed(2)},${e.toFixed(2)}))-${t.toFixed(2)});`).join(`
`)}
   float tide=shore*${Zn.toFixed(2)}+.52*vCrest+.62*(strands-.5);
   // Fast luminous emerald-turquoise shallow shelf derived directly from cyan (zero extra lighting() calls).
   float shelfOuter=1.-smoothstep(1.0,15.5,tide);
   float shelfInner=1.-smoothstep(-.15,4.2,tide);
   float coveSand=exp(-sq((local.x-3.0)/11.5)-sq((local.y+66.0)/9.5));
   vec3 shallowCol=cyan*mix(vec3(1.12,1.18,.94),vec3(1.65,1.46,1.04),shelfInner*(.45+.55*coveSand));
   col=mix(col,shallowCol,sat((shelfOuter*.46+shelfInner*.52)*(1.-.60*fres)));
   if(shelfInner>.05 && dist<45.){
     col+=shallowCol*smoothstep(.65,1.16,worldLace)*shelfInner*(.18+.20*uDay)*(1.-.6*rain)*(1.-fres);
   }
   float edge=gauss((tide-.18)*2.05);
   float swash=gauss((tide-1.35-.46*sin(uTime*1.35+p.x*.30+p.y*.26+strands*1.6))*2.75);
   shoreWhite=(edge*1.08+swash*.56)*smoothstep(.24,.76,strands*.65+worldLace*.42)*(.76+.24*sat(uSea+.3));
 }
 // A narrow ribbon at the waterline flows from the leading end to the trailing end.
 if(gap<.85 && spd>.01){
   float aft=vP.x*sign(uSpeed);
   float ripples=fb(vec2((aft-uTime*1.9)*.74,gap*3.1+vP.z*.28));
   float line=gap-.11-.14*sat(.5+.16*aft)-.16*(ripples-.5);
   wakeFoam+=run*.92*gauss(line*6.5)*smoothstep(.26,.68,ripples)*(1.-smoothstep(.56,.85,gap));
 }
 if(gap<.45){
   float wash=sat(.54+vCrest*.64+grad.y*.3);
   float rim=max(0.,gap-.036);
   vec2 along=vec2(vP.x+.36*vP.z-.094*uTime,rim);
   float patchy=fb(along*vec2(.48,1.6)+.041*a);
   vec2 uv=along*vec2(1.62,6.8)+.034*detail(along*vec2(1.4,2.));
   float lace=.54*fb(uv)+.31*fb(uv*2.8)+.15*fb(uv*6.3);
   float swell=smoothstep(.38,.83,patchy+.16*(wash-.5));
   float width=.026+(.096+.174*wash)*swell;
   float froth=(1.-smoothstep(.0,width,rim))*smoothstep(.39,.64,lace);
   float wet=gauss(rim/(.004+.009*lace));
   white=white*(.49+.51*smoothstep(0.,.24,gap))+froth*(.46+.79*swell)+.21*wet;
   col+=vec3(.16,.29,.31)*wet*(.16+.49*patchy);
 }
 // Subtle night bioluminescence along wake & disturbed crests.
 if(uNight>.15 && dist<32.){
   float bioSpark=smoothstep(.76,.96,grain(p*.38+vec2(-uTime*.01,uTime*.006)));
   float bioMask=(wakeTurb*.85+smoothstep(.25,.65,vCrest)*.35)*(1.-smoothstep(12.,32.,dist));
   col+=vec3(.04,.78,.95)*bioMask*bioSpark*uNight*(.45+.95*fast);
 }
 float foamShade=.76+.26*sat(N.y)+.16*sat(dot(N,sun));
 vec3 foamCol=min(vec3(.96),(haze()*1.29+.087+.052*dark)*foamShade+vec3(.24,.30,.40)*flash);
 float foamAlpha=max(min(.84,white)*sat(.29+uSea),min(.86,shoreWhite));
 col=mix(col,foamCol,foamAlpha);
 // Sailing Kelvin V-wake & bow froth stays crisp even on calm sunny seas (uSea=0.26).
 vec3 wakeCol=min(vec3(.96),(haze()*1.30+.14+.04*dark)*foamShade+vec3(.22,.28,.38)*flash);
 col=mix(col,wakeCol,min(.76,wakeFoam));
 col*=mix(.85,1.,smoothstep(0.,.34,gl_FragCoord.y/uSize.y));
 float curtain=rain*(rainVeil(-V)-.5);
 float mist=1.-exp(-max(dist-12.,0.)*(.021+uRain*.048+storm*.028+.038*curtain-.008*starlight()));
 col=mix(col,horizon(-V),mist);
 gl_FragColor=vec4(rollOff(col),coverage);
}`;function Ix(s){const e=new Ne(new st(560,44,32),Ze(xn,Mf,{side:Kt,depthWrite:!1}));e.renderOrder=2;const t=new mt(2,2,420,420).rotateX(-Math.PI/2),n=t.attributes.position,i=o=>o*10+o**3*18+o**11*155;for(let o=0;o<n.count;o++)n.setXYZ(o,i(n.getX(o)),0,i(n.getZ(o)));const a=new Ne(t,Ze(Px,Lx,{side:Qe,alphaToCoverage:!0}));s.add(e,a)}function ct(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},o={},r=s[0].morphTargetsRelative,l=new ht;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in a){const u=iu(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=iu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function iu(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const o=new e(a),r=new bt(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const x=h.getComponent(f,m);r.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(r.gpuType=i),r}function su(s,e){if(e===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Dc||e===Nu){let t=s.getIndex();if(t===null){const o=[],r=s.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Dc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=s.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class wf extends js{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new Zx(t)})}load(e,t,n,i){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=_a.extractUrlBase(e);o=_a.resolveURL(c,this.path)}else o=_a.extractUrlBase(e);this.manager.itemStart(e);const r=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new ff(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,o,function(h){t(h),a.manager.itemEnd(e)},r)}catch(h){r(h)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a;const o={},r={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sf){try{o[rt.KHR_BINARY_GLTF]=new Jx(e)}catch(u){i&&i(u);return}a=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new ub(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[u.name]=u,o[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new Fx;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Qx(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new eb;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new tb;break;default:f.indexOf(u)>=0&&r[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(r),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}}function Nx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Dx{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ln);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new g0(h),c.distance=u;break;case"spot":c=new p0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],r=(a.extensions&&a.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return n._getNodeRef(t.cache,r,l)})}}class Fx{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ki}extendParams(e,t,n){const i=[];e.color=new Ue(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,Ft))}return Promise.all(i)}}class Ux{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class zx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(a)}}class Ox{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class kx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class Bx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class Hx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class Gx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],ln),Promise.all(a)}}class Vx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Wx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],ln),o.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(a)}}class Xx{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class jx{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class qx{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class Yx{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=i.images[o.source];let l=n.textureLoader;if(r.uri){const c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class Kx{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=i.images[o.source];let l=n.textureLoader;if(r.uri){const c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class $x{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(r){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(r,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Zx{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,r=[],l={};for(const c in o)r.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new ze,g=new I,p=new cn,_=new I(1,1,1),b=new yt(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(g,p,_));for(const v in l)if(v==="_COLOR_0"){const M=l[v];b.instanceColor=new ti(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);xt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Sf="glTF",ra=12,au={JSON:1313821514,BIN:5130562};class Jx{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ra,a=new DataView(e,ra);let o=0;for(;o<i;){const r=a.getUint32(o,!0);o+=4;const l=a.getUint32(o,!0);if(o+=4,l===au.JSON){const c=new Uint8Array(e,ra+o,r);this.content=n.decode(c)}else if(l===au.BIN){const c=ra+o;this.body=e.slice(c,c+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Qx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},l={},c={};for(const h in o){const u=Xc[h]||h.toLowerCase();r[u]=o[h]}for(const h in e.attributes){const u=Xc[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Cs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},r,c,ln,f)})})}}class eb{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class tb{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class Tf extends Ba{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[a+o];return t}interpolate_(e,t,n,i){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,_=1-g,b=p-f+u;for(let v=0;v!==r;v++){const M=o[x+v+r],y=o[x+v+l]*h,A=o[m+v+r],E=o[m+v]*h;a[v]=_*M+b*y+g*A+p*E}return a}}const nb=new cn;class ib extends Tf{interpolate_(e,t,n,i){const a=super.interpolate_(e,t,n,i);return nb.fromArray(a).normalize().toArray(a),a}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ou={9728:Jt,9729:rn,9984:Tu,9985:Ao,9986:fa,9987:Yn},ru={33071:Li,33648:Do,10497:Gn},Br={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sb={CUBICSPLINE:void 0,LINEAR:Ea,STEP:Ta},Hr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ab(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function Xi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ob(s,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(s);const o=[],r=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;r.push(f)}if(a){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),a&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function rb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cb(s){let e;const t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gr(t.attributes):e=s.indices+":"+Gr(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gr(s.targets[n]);return e}function Gr(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function jc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hb=new ze;class ub{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=r.indexOf("Firefox")>-1,o=a?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&o<98?this.textureLoader=new fl(this.options.manager):this.textureLoader=new x0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ff(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Xi(a,r,i),jn(r,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const o=t[i].joints;for(let r=0,l=o.length;r<l;r++)e[o[r]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),a=(o,r)=>{const l=this.associations.get(o);l!=null&&this.associations.set(r,l);for(const[c,h]of o.children.entries())a(h,r.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,o){n.load(_a.resolveURL(t.uri,i.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Br[i.type],r=Cs[i.componentType],l=i.normalized===!0,c=new r(i.count*o);return Promise.resolve(new bt(c,o,l))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(o){const r=o[0],l=Br[i.type],c=Cs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(_);b||(x=new c(r,p*d,i.count*d/h),b=new Xu(x,d/h),t.cache.add(_,b)),g=new Ca(b,l,f%d/h,m)}else r===null?x=new c(i.count*l):x=new c(r,f,i.count*l),g=new bt(x,l,m);if(i.sparse!==void 0){const p=Br.SCALAR,_=Cs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new _(o[1],b,i.sparse.count*p),y=new c(o[2],v,i.sparse.count*l);r!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,E=M.length;A<E;A++){const S=M[A];if(g.setX(S,y[A*l]),l>=2&&g.setY(S,y[A*l+1]),l>=3&&g.setZ(S,y[A*l+2]),l>=4&&g.setW(S,y[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,o=t.images[a];let r=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(r=l)}return this.loadTextureImage(e,a,r)}loadTextureImage(e,t,n){const i=this,a=this.json,o=a.textures[e],r=a.images[t],l=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const f=(a.samplers||{})[o.sampler]||{};return h.magFilter=ou[f.magFilter]||rn,h.minFilter=ou[f.minFilter]||Yn,h.wrapS=ru[f.wrapS]||Gn,h.wrapT=ru[f.wrapT]||Gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],r=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=r.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){const g=new Wt(x);g.needsUpdate=!0,f(g)}),t.load(_a.resolveURL(u,a.path),m,void 0,d)})}).then(function(u){return c===!0&&r.revokeObjectURL(l),jn(u,o),u.userData.mimeType=o.mimeType||lb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const a=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),a.extensions[rt.KHR_TEXTURE_TRANSFORM]){const r=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=a.associations.get(o);o=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),a.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+n.uuid;let l=this.cache.get(r);l||(l=new $u,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(r,l)),n=l}else if(e.isLine){const r="LineBasicMaterial:"+n.uuid;let l=this.cache.get(r);l||(l=new Ku,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(r,l)),n=l}if(i||a||o){let r="ClonedMaterial:"+n.uuid+":";i&&(r+="derivative-tangents:"),a&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=n.clone(),a&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,a=n.materials[e];let o;const r={},l=a.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){const u=i[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(r,a,t))}else{const u=a.pbrMetallicRoughness||{};if(r.color=new Ue(1,1,1),r.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;r.color.setRGB(f[0],f[1],f[2],ln),r.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",u.baseColorTexture,Ft)),r.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,r.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,r)})))}a.doubleSided===!0&&(r.side=Qe);const h=a.alphaMode||Hr.OPAQUE;if(h===Hr.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Hr.MASK&&(r.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Ki&&(c.push(t.assignTexture(r,"normalMap",a.normalTexture)),r.normalScale=new pe(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;r.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&o!==Ki&&(c.push(t.assignTexture(r,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Ki){const u=a.emissiveFactor;r.emissive=new Ue().setRGB(u[0],u[1],u[2],ln)}return a.emissiveTexture!==void 0&&o!==Ki&&c.push(t.assignTexture(r,"emissiveMap",a.emissiveTexture,Ft)),Promise.all(c).then(function(){const u=new o(r);return a.name&&(u.name=a.name),jn(u,a),t.associations.set(u,{materials:e}),a.extensions&&Xi(i,u,a),u})}createUniqueName(e){const t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function a(r){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return cu(l,r,t)})}const o=[];for(let r=0,l=e.length;r<l;r++){const c=e[r],h=cb(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=cu(new ht,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,a=n.meshes[e],o=a.primitives,r=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?ab(this.cache):this.getDependency("material",o[l].material);r.push(h)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=o[d];let p;const _=c[d];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)p=a.isSkinnedMesh===!0?new pp(x,_):new Ne(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?p.geometry=su(p.geometry,Nu):g.mode===wn.TRIANGLE_FAN&&(p.geometry=su(p.geometry,Dc));else if(g.mode===wn.LINES)p=new Uc(x,_);else if(g.mode===wn.LINE_STRIP)p=new cl(x,_);else if(g.mode===wn.LINE_LOOP)p=new _p(x,_);else if(g.mode===wn.POINTS)p=new Pa(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&rb(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),jn(p,a),g.extensions&&Xi(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&Xi(i,u[0],a),u[0];const f=new kt;a.extensions&&Xi(i,f,a),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(St.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const a=i.pop(),o=i,r=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){r.push(u);const f=new ze;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ol(r,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,o=[],r=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),r.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,v=f.length;b<v;b++){const M=f[b],y=d[b],A=m[b],E=x[b],S=g[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const w=n._createAnimationTracks(M,y,A,E,S);if(w)for(let L=0;L<w.length;L++)p.push(w[L])}const _=new o0(a,void 0,p);return jn(_,i),_})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){const o=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let l=0,c=i.weights.length;l<c;l++)r.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),o=[],r=i.children||[];for(let c=0,h=r.length;c<h;c++)o.push(n.getDependency("node",r[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,hb)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?i.createUniqueName(a.name):"",r=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&r.push(l),a.camera!==void 0&&r.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let h;if(a.isBone===!0?h=new Yu:c.length>1?h=new kt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=o),jn(h,a),a.extensions&&Xi(n,h,a),a.matrix!==void 0){const u=new ze;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,a=new kt;n.name&&(a.name=i.createUniqueName(n.name)),jn(a,n),n.extensions&&Xi(t,a,n);const o=n.nodes||[],r=[];for(let l=0,c=o.length;l<c;l++)r.push(i.getDependency("node",o[l]));return Promise.all(r).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Bn||f instanceof Wt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){const o=[],r=e.name?e.name:e.uuid,l=[];Ai[a.path]===Ai.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(r);let c;switch(Ai[a.path]){case Ai.weights:c=Os;break;case Ai.rotation:c=ks;break;case Ai.translation:case Ai.scale:c=Bs;break;default:n.itemSize===1?c=Os:c=Bs;break}const h=i.interpolation!==void 0?sb[i.interpolation]:Ea,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+Ai[a.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=jc(t.constructor),i=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ks?ib:Tf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fb(s,e,t){const n=e.attributes,i=new Ln;if(n.POSITION!==void 0){const r=t.json.accessors[n.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),r.normalized){const h=jc(Cs[r.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const r=new I,l=new I;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=jc(Cs[f.componentType]);l.multiplyScalar(x)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}s.boundingBox=i;const o=new ii;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function cu(s,e,t){const n=e.attributes,i=[];function a(o,r){return t.getDependency("accessor",o).then(function(l){s.setAttribute(r,l)})}for(const o in n){const r=Xc[o]||o.toLowerCase();r in s.attributes||i.push(a(n[o],r))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(r){s.setIndex(r)});i.push(o)}return dt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),jn(s,e),fb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ob(s,e.targets,t):s})}var Ef=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?r(e):r(s),a,o=WebAssembly.instantiate(i,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function r(p){for(var _=new Uint8Array(p.length),b=0;b<p.length;++b){var v=p.charCodeAt(b);_[b]=v>96?v-97:v>64?v-39:v+4}for(var M=0,b=0;b<p.length;++b)_[M++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,M)}function l(p,_,b,v,M,y,A){var E=p.exports.sbrk,S=v+3&-4,w=E(S*M),L=E(y.length),F=new Uint8Array(p.exports.memory.buffer);F.set(y,L);var k=_(w,v,M,L,y.length);if(k==0&&A&&A(w,S,M),b.set(F.subarray(w,w+v*M)),E(w-E(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(b){var v=b.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(b),M=u.length;M<p;++M)u[M]=d(v);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function x(p,_,b,v,M){for(var y=u[0],A=1;A<u.length;++A)u[A].pending<y.pending&&(y=u[A]);return new Promise(function(E,S){var w=new Uint8Array(b),L=++f;y.pending+=p,y.requests[L]={resolve:E,reject:S},y.object.postMessage({id:L,count:p,size:_,source:w,mode:v,filter:M},[w.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(b){try{var v=new Uint8Array(_.count*_.size);l(b,b.exports[_.mode],v,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:_.id,count:_.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,b,v,M){l(a,a.exports.meshopt_decodeVertexBuffer,p,_,b,v,a.exports[c[M]])},decodeIndexBuffer:function(p,_,b,v){l(a,a.exports.meshopt_decodeIndexBuffer,p,_,b,v)},decodeIndexSequence:function(p,_,b,v){l(a,a.exports.meshopt_decodeIndexSequence,p,_,b,v)},decodeGltfBuffer:function(p,_,b,v,M,y){l(a,a.exports[h[M]],p,_,b,v,a.exports[c[y]])},decodeGltfBufferAsync:function(p,_,b,v,M){return u.length>0?x(p,_,b,h[v],c[M]):o.then(function(){var y=new Uint8Array(p*_);return l(a,a.exports[h[v]],y,p,_,b,a.exports[c[M]]),y})}}})();const lu=s=>`
  for(int i=0;i<15;i++){
    vec3 d=uLamps[i].xyz-vP;
    float d2=dot(d,d)+.02;
    glow+=uLamps[i].w*${s}/(d2*(1.+5.*d2));
  }`;function Un(s,{sway:e=0,leaf:t,ground:n,shade:i=""}={}){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,we),n&&Object.assign(a.uniforms,{uMossMap:{value:n.map},uMossNormal:{value:n.normal}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vP,vW;
        uniform mat4 uInv;
        uniform float uTime,uWind;
        ${t?`uniform vec4 uLamps[24];
 varying float vGlow;`:""}`).replace("#include <project_vertex>",`
        vec4 placed=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          placed=instanceMatrix*placed;
        #endif
        placed=modelMatrix*placed;
        vP=(uInv*placed).xyz;
        ${e?`float gust=${e.toFixed(4)}*(.5+2.6*uWind);
        placed.x+=gust*(sin(uTime*1.7+vP.x*3.1+vP.z*2.)+.45*sin(uTime*4.3+vP.y*11.+vP.x*7.));
        placed.y+=.5*gust*sin(uTime*3.1+vP.z*9.+vP.x*5.);`:""}
        vW=placed.xyz;
        vec4 mvPosition=viewMatrix*placed;
        gl_Position=projectionMatrix*mvPosition;
        ${t?`float glow=0.;${lu(".72")} vGlow=glow;`:""}`);let o=a.fragmentShader.replace("#include <common>",`#include <common>
        ${Bo}
        ${t?"varying float vGlow;":""}
        ${n?`uniform sampler2D uMossMap,uMossNormal;
        float moss;`:""}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if(length(vP.yz)>radius(vP.x)-.012)discard;
        vec3 eye=mat3(uInv)*normalize(cameraPosition-vW);
        float under=water(vP.xz)-vP.y;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        float soaked=smoothstep(-.075,.0,under+.05*(fb(vP.xz*.9+vP.y)-.5));
        diffuseColor.rgb*=mix(1.,${t?".9":".58"},soaked);
        roughnessFactor=mix(roughnessFactor,${t?".5":".28"},soaked*.8);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec3 up=mat3(uInv)*inverseTransformDirection(normal,viewMatrix);
        ${t?"float glow=vGlow;":`float glow=0.;${lu("(.16+.84*sat(dot(up,d)*inversesqrt(d2)))")}`}
        vec3 d=uBoat+vec3(-.845,.45,0.)-vP;
        float d2=dot(d,d)+.012;
        glow+=.54*(.25+.75*sat(dot(up,d)*inversesqrt(d2)))/d2*exp(-d2*4.);
        glow=3.2*glow/(21.+glow);
        reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.38,.074)*glow*(1.-.84*uDay);
        float occ=1.;
        ${i}
        reflectedLight.indirectDiffuse*=occ;
        reflectedLight.directDiffuse*=mix(1.,occ,.4);
        reflectedLight.indirectSpecular*=occ${t?"*.2":""};
        ${t?"reflectedLight.directSpecular*=.3;":""}`).replace("#include <opaque_fragment>",`
        if(under>0.){
          vec2 w=vP.xz*.8+vec2(.07,-.034)*uTime;
          vec2 bend=detail(w*.8)*.06;
          float web=gauss((fb(w+bend)+fb(w.yx*.83-uTime*.04)-1.)*21.);
          outgoingLight*=1.+2.3*web*smoothstep(0.,.14,under)*exp(-under*1.5)*sat(up.y)*(1.-.5*rainCover());
          outgoingLight=murk(outgoingLight,vP,eye);
        }
        #include <opaque_fragment>`);t&&(o=o.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          // Sunlight arriving on the far side glows through, a little yellower.
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.05,.5)*.28*
            directionalLights[0].color*sat(-dot(normal,directionalLights[0].direction));
        #endif`)),n&&(o=o.replace("#include <map_fragment>",`
        float patchy=fb(vP.xz*.62)-.5;
        moss=smoothstep(-.20,-.075,vP.y+.2*patchy+.07*(grain(vP.xz*.21)-.5));
        vec3 dry=texture2D(map,vMapUv).rgb*vec3(2.25,1.86,1.36);
        vec2 shore=vP.xz;
        float ridges=sin(shore.x*41.+shore.y*14.+6.*fb(shore*.43)+1.5*fb(shore*.98));
        dry*=1.+.135*ridges*smoothstep(.06,.37,under);
        vec3 turf=texture2D(uMossMap,vMapUv*1.3).rgb*vec3(1.05,1.22,.8);
        diffuseColor.rgb*=mix(dry*(1.+.5*patchy),turf,moss);`).replace("#include <normal_fragment_maps>",et.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(uMossNormal,vNormalMapUv*1.3).xyz,moss)"))),a.fragmentShader=o},s.customProgramCacheKey=()=>[e,t,!!n,i].join("|"),s}const ot=15314264,Dt=2306872,Pt=7420191,fn=4466712,_l=11940635,Fn=1857111,db=new I(0,1,0);class Fi{parts=new Map;add(e,t,n="paint"){const i=e.attributes.position.count;if(t!==void 0){const a=new Ue(t),o=new Float32Array(i*3);for(let r=0;r<o.length;r+=3)a.toArray(o,r);e.setAttribute("color",new bt(o,3))}this.parts.has(n)||this.parts.set(n,[]),this.parts.get(n).push(e.index?e:e.setIndex(Array.from({length:i},(a,o)=>o)))}box(e,t,n,i=0,a="paint"){this.add(new Ye(...t).rotateZ(i).translate(...e),n,a)}rod(e,t,n,i,a=n,o=10){const r=new I(...t).sub(new I(...e)),l=new I(...e).addScaledVector(r,.5);this.add(new Le(a,n,r.length(),o).applyQuaternion(new cn().setFromUnitVectors(db,r.normalize())).translate(l.x,l.y,l.z),i,i===ot||i===Dt?"metal":"paint")}ring(e,t,n,i,a=!1){this.add(new At(t,n,7,40).rotateX(a?0:Math.PI/2).translate(...e),i,i===ot?"metal":"paint")}line(e,t,n){this.add(new vi(new $n(e.map(i=>new I(...i))),e.length*3,t,6),n)}build(e,t){if(t){const n=[...this.parts.values()].flat();for(const i of n)i.deleteAttribute("uv");e.add(new Ne(ct(n),t));return}for(const[n,i]of this.parts){const a=n==="metal",o=n==="lamp",r=new vt({vertexColors:!0,side:Qe,roughness:a?.32:.77,metalness:a?.68:0,emissive:o?16740889:0,emissiveIntensity:1.9});Un(r,{shade:o?"totalEmissiveRadiance*=.06+1.45*uLight;":a?"":`
        vec3 q=vP${n==="wood"?"-uBoat":""};
        vec2 face=q.xy+q.z*vec2(.53,.82);
        float grainTone=fb(face*vec2(.85,6.)+.018*detail(face*.72));
        float pore=grain(face*.23);
        ${n==="wood"?`
          float streak=fb(face*vec2(.52,11.)+.034*detail(face*.82));
          reflectedLight.directDiffuse*=.64+.76*streak;
        `:""}
        ${n==="masonry"?`
          vec2 surface=vec2(atan(q.z+.205,q.x-3.08)*.25,q.y);
          float age=fb(surface*vec2(2.5,.51)+.051*detail(surface*1.82));
          float salt=smoothstep(.48,.75,age+.24*(pore-.5));
          reflectedLight.directDiffuse*=mix(vec3(1.),vec3(.44,.32,.21),salt*.94);
          reflectedLight.indirectDiffuse*=1.-salt*.55;
        `:""}
        occ=.57+.54*grainTone+.34*pore;
        reflectedLight.directDiffuse*=.77+.28*grainTone+.18*pore;`});const l=new Ne(ct(i),r);l.castShadow=!o,l.receiveShadow=!0,e.add(l)}}}function pb(s){const e=document.createElement("canvas");e.width=512,e.height=768;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,768);if(n.addColorStop(0,"#edbd85"),n.addColorStop(.32,"#fff6dc"),n.addColorStop(.75,"#f7dbb5"),n.addColorStop(1,"#cc915f"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#854427",t.lineWidth=6,t.strokeRect(4,4,504,760),t.fillStyle="#245356",t.fillRect(0,711,512,30),t.fillStyle="#b77c38",t.fillRect(0,698,512,6),s){t.save(),t.translate(265,362),t.transform(.87,.13,0,1,0,0);for(const a of[126,143])t.beginPath(),t.arc(0,0,a,0,2*Math.PI),t.strokeStyle=a===126?"#ba7934":"#315259",t.lineWidth=a===126?10:4,t.stroke();for(let a=0;a<8;a++){const o=a%2?115:194;for(const r of[-1,1])t.beginPath(),t.moveTo(0,0),t.lineTo(35*r,-54),t.lineTo(0,-o),t.closePath(),t.fillStyle=a%2?r<0?"#bb7431":"#edb45c":r<0?"#153e49":"#347272",t.fill();t.rotate(Math.PI/4)}t.beginPath(),t.arc(0,0,23,0,2*Math.PI),t.fillStyle="#fac568",t.fill(),t.stroke(),t.restore()}t.fillStyle="#63341e80";for(let a=1;a<6;a++){const o=a*512/6;t.fillRect(o-1,0,2,768);for(const r of[288,576])t.beginPath(),t.arc(o,r,4,0,2*Math.PI),t.fill(),t.fillRect(o-1,r,2,16)}const i=new Oa(e);return i.colorSpace=Ft,i}function Vr(s,e,t,n,i,a="jib"){const o=a==="flag",r=36,l=24,c=new mt(1,1,r,l),h=c.attributes.position,u=c.attributes.uv,f=new Float32Array(h.count*3),d=new Float32Array(h.count*3);for(let p=0;p<h.count;p++){const _=u.getX(p),b=u.getY(p);for(let E=0;E<3;E++)f[p*3+E]=St.lerp(St.lerp(e[E],t[E],_),St.lerp(i[E],n[E],_),b);const v=Math.min(_,b,1-_,1-b)<.012,M=Math.abs(_*6-Math.round(_*6))<.01,y=Math.abs(b-.25)<.001||Math.abs(b-.625)<.001,A=o?_<.09?16169034:_l:v?11762242:y?16772557:M?15191986:a==="jib"?16769721:16777215;new Ue(A).multiplyScalar(.93+.07*Math.sin(p*421)).toArray(d,p*3)}c.setAttribute("color",new bt(d,3));const m=a==="main"||a==="fore"?pb(a==="main"):null,x=Un(new vt({map:m,vertexColors:!0,side:Qe,roughness:.94}),{leaf:!0,shade:`
      vec2 sailUV=(vP-uBoat).xy;
      occ=.78+.26*fb(sailUV*1.2)+.15*grain(sailUV*.28);
      reflectedLight.directDiffuse*=vec3(1.12,1.,.9)*(.87+.29*fb(sailUV*vec2(2.8,.72)));
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.22,.095,.024)*(1.-.95*uNight);
      ${m?`
      float edge=min(vMapUv.x,1.-vMapUv.x);
      float fold=.91+.09*cos(37.7*vMapUv.x+1.2*vMapUv.y);
      occ*=fold*(.55+.45*smoothstep(0.,.19,edge))*(.69+.31*smoothstep(0.,.25,vMapUv.y));`:""}
      vec3 ray=vP-uLamps[0].xyz;
      float range=dot(ray,uBeam);
      float beam=gauss(length(ray-range*uBeam)/(.06+.097*max(range,0.)))*smoothstep(0.,1.,range)
                  *(1.-smoothstep(4.6,5.6,range));
      reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.72,.78,.23)*beam*(1.-uDay);`}),g=new Ne(c,x);return g.castShadow=g.receiveShadow=!0,s.add(g),(p,_)=>{for(let b=0;b<h.count;b++){const v=u.getX(b),M=u.getY(b),y=Math.sin(9*v+M*2-p*(4+_*5)+e[0]),A=Math.sin(v*Math.PI)*Math.sin(M*Math.PI);h.setXYZ(b,f[3*b]+(o?.085*v*(1-Math.abs(2*M-1)):.034*A-.043*v*Math.sin(M*Math.PI)),f[3*b+1]+(o?.014*v*y:-.036*Math.sin(v*Math.PI)*(1-M)),f[3*b+2]+(o?.036*v*y:A*(.132+.054*_+.009*Math.cos(38*v)+.012*y)))}h.needsUpdate=!0,c.computeVertexNormals()}}const mb=new wf().setMeshoptDecoder(Ef),gb=new fl;async function Sn(s){const{scene:e}=await mb.loadAsync(`models/${s}.glb`);e.updateMatrixWorld(!0);const t=[];return e.traverse(n=>{if(!(n instanceof Ne))return;const i=new ht;for(const a of["position","normal","uv","color"]){const o=n.geometry.getAttribute(a);if(!o)continue;const r=a==="color"?3:o.itemSize,l=new Float32Array(o.count*r);for(let c=0;c<o.count;c++)for(let h=0;h<r;h++)l[c*r+h]=o.getComponent(c,h);i.setAttribute(a,new bt(l,r))}i.setIndex(n.geometry.index).applyMatrix4(n.matrixWorld);for(const a of[n.material.map,n.material.normalMap,n.material.roughnessMap])a&&(a.anisotropy=8);t.push({name:n.name||n.parent.name,geometry:i,material:n.material})}),t}async function ca(s,e=!1){const t=await gb.loadAsync(`models/${s}.webp`);return t.wrapS=t.wrapT=Gn,t.anisotropy=8,e&&(t.colorSpace=Ft),t}function Ms(s){s.computeBoundingBox();const e=s.boundingBox,t=e.getSize(new I),n=1/Math.max(t.x,t.z);return s.translate(-(e.min.x+e.max.x)/2,-e.min.y,-(e.min.z+e.max.z)/2).scale(n,n,n),s}function No(s,e=!0){return s.castShadow=e,s.receiveShadow=!0,s}const ws=(s,e,t,n=0,i=1,a=i,o=i,r=0)=>new ze().compose(new I(s,e,t),new cn().setFromEuler(new hn(r,n,r*.6,"YXZ")),new I(i,a,o));function Ss(s,e,t,n=!0){const i=No(new yt(s,e,t.length),n);return t.forEach((a,o)=>i.setMatrixAt(o,a)),i.frustumCulled=!1,i}async function vb(){const s=new kt,[e,t,n,i,a,o,r,l,c,h,u,f,d]=await Promise.all([Sn("rock_moss_set_01"),Sn("rock_moss_set_02"),Sn("pebbles"),Sn("modular_wooden_pier"),Sn("fern_02"),Sn("shrub_03"),Sn("grass_bermuda_01"),Sn("lambis_shell"),ca("sand_Diffuse",!0),ca("sand_nor_gl"),ca("sand_arm"),ca("moss_Diffuse",!0),ca("moss_nor_gl")]),m=tn(20261),x=[[2.98,-.22,.35],[2.31,-.38,.33]],g=[...e,...t].map(V=>({...V,geometry:Ms(V.geometry)}));for(const V of new Set(g.map(z=>z.material)))Un(Object.assign(V,{metalness:0}),{shade:"occ=mix(.42,1.,smoothstep(0.,.13,vP.y-sand(vP.xz)));"});e[0].material.color.setRGB(.86,.93,1.04);const p=g.map(()=>[]);function _(V,z,O,T,U,q=1,j=.2){p[V].push(ws(z,It(z,O)-j*T*.5*q,O,U,T,T*q,T,(m()-.5)*.24)),x.push([z,O,T*.5])}_(3,3.46,-.6,.66,2.4,.95),_(4,3.05,-1.02,.66,2.2,1.1),_(0,3.66,-.12,.52,4.1,1.1),_(5,2.5,-1.12,.56,1.1,1.05),_(1,2.02,-.98,.44,5.2,1),_(9,3.4,.36,.46,2.7,1.15),_(11,2.98,.56,.34,.4,1.1),_(7,3.7,.28,.3,1.7,1.1),_(8,1.74,-.64,.32,3.4,1),_(10,3.14,.52,.2,.9,1),_(12,2.26,-1.18,.28,2.1,1),_(2,1.95,-.74,.2,.2,1),_(5,3.33,.14,.48,1.8,1.24),_(1,3.03,.23,.35,2.4,1.25),_(3,2.63,.33,.291,4,1.1),_(4,2.11,-.78,.38,2,1.1),_(5,2.66,-.76,.42,1.4,1.03),_(7,1.91,-.12,.315,2,1.15),_(4,3.48,.48,.49,.9,1.45),_(5,3.13,.608,.482,1.2,1.38),_(3,2.836,.565,.385,1.64,1.24),_(9,2.535,.566,.373,2.45,1.29),_(5,2.306,.527,.24,1.35,1.45),_(2,2.01,.531,.238,3.24,1.46),_(1,-1.93,.894,.535,1.3,1.9),_(4,2.62,.94,.5,.9,1),_(9,2.22,1.02,.34,4,1),_(0,3.16,1,.44,3,1),_(11,1.32,-.62,.36,5,1),_(7,1.02,-.34,.22,2,1),_(10,1.9,.86,.2,1,1),_(12,1.24,.66,.17,3,1),_(4,-2.27,-.92,.6,1.9,1.55),_(5,-1.99,-1.03,.48,2.2,1.42),_(1,-2.48,-.74,.36,1.7,1.46);for(let V=0;V<46;V++){const z=m()*6.4-2.9,O=(m()-.5)*2.6,T=It(z,O),U=.07+.2*m()**3;Math.hypot(T,O)>pi(z)-U*.9||T>-.5||Math.abs(z+2.08)<.5&&T>-.8||_(6+Math.floor(m()*7),z,O,U,m()*6.3,.9)}const b=n.map(V=>Ms(V.geometry)),v=b.map(()=>[]);for(let V=0;V<340;V++){const z=m()*6.7-2.9,O=(m()-.5)*2.8,T=It(z,O),U=.012+.036*m()**3;Math.hypot(T,O)>pi(z)-.05||T>-.16||v[V%v.length].push(ws(z,T-U*.14,O,m()*6.3,U,U*.9,U))}g.forEach((V,z)=>p[z].length&&s.add(Ss(V.geometry,V.material,p[z]))),b.forEach((V,z)=>s.add(Ss(V,t[0].material,v[z])));const M=new ze().compose(new I(1.47,-.47,.205),new cn().setFromEuler(new hn(0,Math.PI/2,0)),new I(.152,.135,.145)).multiply(new ze().makeTranslation(0,0,0)),y=new Ln;for(const{geometry:V}of i)V.computeBoundingBox(),y.union(V.boundingBox);const A=new ze().makeTranslation(-(y.min.x+y.max.x)/2,0,-y.min.z),E=new Set;for(const{geometry:V,material:z}of i)V.applyMatrix4(A).applyMatrix4(M),E.has(z)||(z.color.setRGB(1.5,1.22,.98),Un(Object.assign(z,{metalness:0})),E.add(z)),s.add(No(new Ne(V,z)));for(let V=0;V<9;V++)x.push([1.54+V*.1,.205,.13]);const S=new mt(7.41,Wc,370,Math.ceil(Wc*50)).rotateX(-Math.PI/2).translate(.402,0,0),w=S.attributes.position,L=S.attributes.uv,F=new Float32Array(w.count);for(let V=0;V<w.count;V++){const z=w.getX(V),O=w.getZ(V);w.setY(V,It(z,O)),L.setXY(V,z*.62,O*.62);let T=1;for(const[U,q,j]of x){const K=((z-U)**2+(O-q)**2)/(j*j*1.35);K<6&&(T*=1-.62*Math.exp(-K))}F[V]=Math.max(T,.16)}S.computeVertexNormals(),S.setAttribute("color",new bt(Float32Array.from({length:w.count*3},(V,z)=>F[z/3|0]),3));const k=Un(new vt({map:c,normalMap:h,roughnessMap:u,normalScale:new pe(.85,.85),vertexColors:!0}),{ground:{map:f,normal:d},shade:`
      for(int i=0;i<2;i++)occ*=1.-.6*gauss(length(vP.xz-uRocks[i])*2.5);
      occ*=1.-.5*gauss(length((vP.xz-uBoat.xz)*vec2(2.6,4.4)));`});s.add(No(new Ne(S,k)));const B=(V,z,O)=>Math.hypot(V-2.98,z+.22)>.33&&Math.hypot(V-2.31,z+.38)>.36&&!(V<2.42&&Math.abs(z-.205)<.2)&&x.slice(2,14).every(([T,U,q])=>Math.hypot(V-T,z-U)>q*O),W=r.map(V=>{const z=Ms(V.geometry),O=z.attributes.normal;z.computeBoundingBox();const T=1/Math.max(1,z.boundingBox.max.y);z.scale(T,T,T);for(let U=0;U<O.count;U++)O.setXYZ(U,0,1,0);return{...V,geometry:z}});W[0].material.normalMap=null,Un(Object.assign(W[0].material,{side:Qe,alphaTest:.4,metalness:0}),{leaf:!0,sway:.0014,shade:"occ=mix(.4,1.05,smoothstep(0.,.07,vP.y-sand(vP.xz)));"}),W[0].material.color.setRGB(1.25,1.5,.8);const X=W.map(()=>[]);for(let V=0;V<15e3;V++){const z=1.55+m()*2.3,O=-1.3+m()*1.9,T=It(z,O);if(T<-.19+m()*.12||!B(z,O,.62))continue;const U=.05+.06*m();X[Math.floor(m()*W.length)].push(ws(z,T-.004,O,m()*6.3,U,U*(.8+.5*m()),U,(m()-.5)*.5))}W.forEach((V,z)=>s.add(Ss(V.geometry,W[0].material,X[z],!1)));const C=a.map(V=>({...V,geometry:Ms(V.geometry)})),D=C[0].material;Object.assign(D,{side:Qe,alphaTest:.4,transparent:!1,depthWrite:!0,metalness:0}),D.color.setRGB(1.3,1.45,1),Un(D,{leaf:!0,sway:.003,shade:"occ=mix(.35,1.1,smoothstep(0.,.12,vP.y-sand(vP.xz)));"});const H=C.map(()=>[]);for(const[V,z,O,T]of[[0,3.44,-.29,.43],[1,2.98,-.78,.42],[0,2.36,-.74,.53],[2,2.92,.34,.42],[1,3.48,-.03,.44],[3,2.43,.29,.31],[3,3.18,.39,.45],[2,1.96,-.5,.54],[0,2.72,-.93,.55],[2,2.56,-.92,.49],[0,1.91,-.24,.49],[1,3.26,-.83,.48],[2,3.28,.28,.49]])H[V].push(ws(z,It(z,O)-.012,O,m()*6.3,T));C.forEach((V,z)=>s.add(Ss(V.geometry,D,H[z])));const Z=o.map(V=>({...V,geometry:Ms(V.geometry)})),Q=Z[0].material;Object.assign(Q,{side:Qe,alphaTest:.35,transparent:!1,depthWrite:!0,metalness:0}),Q.color.setRGB(1.3,1.5,.9),Un(Q,{leaf:!0,sway:.012});const se=Z.map(()=>[]);for(const[V,z]of[[-2.18,-.93],[-1.48,.81],[-1.09,.92],[.88,-.96],[1.2,.98],[-.2,-1.12]])for(let O=0;O<7;O++){const T=V+(m()-.5)*.42,U=z+(m()-.5)*.3,q=It(T,U),j=.12+.1*m();Math.hypot(q,U)>pi(T)-.07||q>-.72||se[O%4].push(ws(T,q-.01,U,m()*6.3,j,j*.8,j))}Z.forEach((V,z)=>s.add(Ss(V.geometry,Q,se[z])));const[ue]=l;Ms(ue.geometry),Un(Object.assign(ue.material,{metalness:0})),s.add(Ss(ue.geometry,ue.material,[[2.5,.47,.13,.7],[1.73,-.28,.09,2.6],[-.1,.12,.1,4],[3.2,.72,.08,1]].map(([V,z,O,T])=>ws(V,It(V,z)-.006,z,T,O,O,O,.1))));const ve=new Fi;for(const[V,z,O]of[[-1.96,.81,.24],[-1.73,.85,.15],[-.73,.95,.27],[.89,.89,.19],[1.34,.92,.24],[1.46,.88,.14],[2.28,.99,.18],[-.12,-1.02,.19],[-.33,-1.08,.2]]){const T=It(V,z);if(Math.hypot(T,z)>pi(V)-.05)continue;const U=m()>.5?15239248:13127730,q=(j,K,oe,le)=>{const ne=[j[0]+Math.sin(K)*oe,j[1]+Math.cos(K)*oe,j[2]+(m()-.5)*oe*.67];ve.rod(j,ne,oe*.138,U,oe*.091,6),le>0&&(q(ne,K-.19-m()*.6,oe*.74,le-1),q(ne,K+.17+m()*.62,oe*.73,le-1))};q([V,T-.018,z],m()*.5-.25,O*.395,4)}const de=[15299944,15443026,11038645,15126418,14243912];for(const[V,z,O,T]of[[-1.58,.92,.09,0],[-1.06,1.03,.085,2],[-.34,1.06,.095,1],[.62,1.01,.09,4],[1.62,.94,.085,3],[2.04,.88,.075,0]]){const U=It(V,z);if(Math.hypot(U,z)>pi(V)-.06)continue;const q=de[T%de.length],j=de[(T+3)%de.length];for(let K=0;K<5;K++){const oe=K*1.26+m()*.5,le=O*(.25+.42*m()),ne=O*(.32+.22*m()),xe=V+Math.cos(oe)*le,Ae=z+Math.sin(oe)*le;ve.add(new Vs(ne,1).scale(1.15,.72,1.05).translate(xe,It(xe,Ae)+ne*.35,Ae),q)}for(let K=0;K<6;K++){const oe=K*1.05+m()*.4,le=.25+m()*.38,ne=O*(.95+.65*m()),xe=[V+Math.cos(oe)*O*.25,U-.01,z+Math.sin(oe)*O*.25],Ae=[xe[0]+Math.cos(oe)*ne*le,xe[1]+ne*.62,xe[2]+Math.sin(oe)*ne*le],N=[Ae[0]+Math.cos(oe+.3)*ne*.35,Ae[1]+ne*.48,Ae[2]+Math.sin(oe+.3)*ne*.35];ve.rod(xe,Ae,O*.16,q,O*.12,6),ve.rod(Ae,N,O*.115,j,O*.07,6),ve.add(new st(O*.078,6,5).translate(...N),16768944)}}const te=new I(0,1,0),G=new I,ie=new cn;for(const[V,z,O,T,U]of[[-.82,.96,.096,.4,15885884],[.18,1.04,.082,1.9,16035394],[1.06,.95,.092,3.1,15291710],[2.16,.76,.078,4.7,16102220]]){const q=It(V,z);if(Math.hypot(q,z)>pi(V)-.05)continue;const j=(It(V+.03,z)-It(V-.03,z))/.06,K=(It(V,z+.03)-It(V,z-.03))/.06;G.set(-j,1,-K).normalize(),ie.setFromUnitVectors(te,G);const oe=new ze().compose(new I(V,q+.007,z),ie.clone().multiply(new cn().setFromAxisAngle(te,T)),new I(1,1,1)),le=new st(O*.28,8,6).scale(1,.46,1).applyMatrix4(oe);ve.add(le,U);for(let ne=0;ne<5;ne++){const xe=ne*Math.PI*2/5,Ae=new bn(O*.22,O*.95,6).rotateZ(-Math.PI/2).scale(1,.38,1).translate(O*.44,0,0).rotateY(xe).applyMatrix4(oe);ve.add(Ae,U)}}const re=[16774360,16170574,15759970];for(let V=0;V<110;V++){const z=1.68+m()*2.05,O=-1.18+m()*1.72;if(It(z,O)<-.13||!B(z,O,.75))continue;const U=re[V%re.length],q=2+Math.floor(m()*2);for(let j=0;j<q;j++){const K=(m()-.5)*.055,oe=(m()-.5)*.055,le=z+K,ne=O+oe,xe=It(le,ne);ve.add(new Xo(.011+.005*m()).translate(le,xe+.018+.015*m(),ne),U)}}return ve.build(s),Fa.forEach((V,z)=>{const O=new kt,T=(z?e:t)[0].material.clone();T.color.setRGB(.82,.86,.86),Un(T,{shade:"occ=mix(.4,1.,smoothstep(0.,.3,vP.y-sand(vP.xz)));"});for(let U=0;U<3;U++){const q=z?[0,5,4][U]:[11,9,7][U],j=No(new Ne(g[q].geometry,T)),[K,oe,le,ne,xe]=z?[[0,0,.7,2.05,1.2],[-.16,.15,.42,2.3,3.4],[.19,-.13,.4,1.8,5]][U]:[[0,0,.7,2.15,.4],[.2,.13,.42,2,2.2],[-.18,-.12,.4,2.5,4.4]][U];j.position.set(K,-1.16,oe),j.scale.set(le*.86,le*ne*.9,le*.86),j.rotation.y=xe,O.add(j)}O.position.set(V.x,0,V.y),s.add(O)}),s}const hu=new I,uu=new cn,fu=new hn,du=new I;function $t(s,e,t,n,i,a=i,o=i){return hu.set(s,e,t),fu.set(0,n,0,"YXZ"),uu.setFromEuler(fu),du.set(i,a,o),new ze().compose(hu,uu,du)}function xb(s){s.updateMatrixWorld(!0);const e=new Map;for(const t of s.children){const n=[],i=t.matrixWorld.clone().invert(),a=new Ln;if(t.traverse(r=>{if(!(r instanceof Ne))return;const l=new ze().multiplyMatrices(i,r.matrixWorld),c=r.name.includes("fan"),h=t.name.startsWith("flag_"),u=r.geometry;if(u.computeBoundingBox(),u.boundingBox){const f=u.boundingBox.clone().applyMatrix4(l);a.union(f)}n.push({geometry:u,localMatrix:l,isFan:c,isWave:h})}),!n.length)continue;const o=a.getSize(new I);e.set(t.name,{parts:n,size:o,minY:a.min.y})}return e}function bb(s){const{parent:e,ground:t,kit:n,kitMat:i,fanMat:a,waveMat:o,plinthMat:r,windowMat:l,enhancePbr:c,addBeacon:h,addLampPost:u}=s,f=xb(n),d=tn(442),m=[],x=new Map,g=[],p=[],_=[],b=(z,O,T)=>{let U=x.get(z);U||(U={mat:O,matrices:[]},x.set(z,U)),U.matrices.push(T)};function v(z,O,T,U,q=0,j={}){const K=f.get(z);if(!K)return null;const oe=j.sy??U,ne=(j.yFixed??t(O,T))+(j.yOffset??0),xe=$t(O,ne-K.minY*oe,T,q,U,oe,U);for(const N of K.parts){const R=new ze().multiplyMatrices(xe,N.localMatrix),$=N.isFan?a:N.isWave?o:i;b(N.geometry,$,R)}if(j.plinth!==!1){const N=j.plinthPad??1.04,R=j.plinthDepth??4.6,$=Math.max(K.size.x*U*N,1),ae=Math.max(K.size.z*U*N,1);g.push($t(O,ne-R*.5+.14,T,q,$,R,ae))}if(j.windows)for(const[N,R,$,ae,me]of j.windows){const fe=$t(N,R,$,0,ae,me,.08);p.push(new ze().multiplyMatrices(xe,fe))}const Ae=j.footprint??Math.max(K.size.x,K.size.z)*U*.52;return Ae>0&&m.push({x:O,z:T,r:Ae}),{x:O,y:ne,z:T,topY:ne+(K.size.y-K.minY)*oe}}function M(z,O,T,U,q,j,K,oe,le=0){for(const ne of q)for(let xe=0;xe<j;xe++){const Ae=le+xe*Math.PI*2/j,N=z+Math.sin(Ae)*U,R=T+Math.cos(Ae)*U;p.push($t(N,O+ne,R,Ae,K,oe,.09))}}const y=Math.max(t(6,-103),15);g.push($t(6,y-4.4,-103.2,.15,13.8,9.2,12.8)),g.push($t(6,y-6.8,-103.2,.45,16.5,9.6,15.2));const A=v("building_castle_blue",6.4,-103.6,2.65,.16,{yFixed:y+.15,plinthPad:1.08,plinthDepth:7.5,footprint:4.5});A&&(M(6.4,y+.2,-103.6,1.88,[2.4,4.6,6.8],6,.28,.54,.2),Cb(e,6.4,A.topY-.35,-103.6,c),h({x:6.4,y:A.topY+2.4,z:-103.6,size:6,pulse:!0,color:[1,.78,.42]}),v("flag_blue",4.1,-100.8,3.2,.2,{yFixed:y+5.6,plinth:!1,footprint:0}),v("flag_yellow",8.9,-101.2,3,-.3,{yFixed:y+5.2,plinth:!1,footprint:0}));const E=y-.55,S=v("building_church_blue",-.4,-101.2,3.35,.35,{yFixed:E,plinthPad:1.12,plinthDepth:7.5,footprint:3.4});S&&(M(-.4,E,-101.2,1.32,[1.7,3.1],4,.3,.64,.35),h({x:-.4,y:S.topY+.3,z:-101.2,size:4,color:[1,.74,.36]}));const w=[["building_tower_B_blue",12.2,-101.4,2.75,-.3,y-1.1],["building_tower_A_blue",1.8,-108.6,2.55,2.6,y-.9],["building_tower_B_blue",11.2,-108.4,2.65,-2.5,y-1.3],["building_tower_A_blue",5.8,-97.6,2.3,.1,y-2.3],["building_tower_A_red",-5.4,-104.2,2.45,.8,t(-5.4,-104.2)+.2]];for(const[z,O,T,U,q,j]of w){const K=v(z,O,T,U,q,{yFixed:j,plinthPad:1.1,plinthDepth:7,footprint:2.3});K&&h({x:O,y:K.topY-.4,z:T,size:2.6,color:[1,.68,.32]})}const L=18;for(let z=0;z<L;z++){const O=z/L*Math.PI*2,T=6+Math.sin(O)*10.6,U=-102.8+Math.cos(O)*9.4;if(Zt(T,U)>-4)continue;const q=Math.abs(Math.sin(O))<.22&&Math.cos(O)>.8,j=O,K=q?"wall_straight_gate":"wall_straight",oe=t(T,U);v(K,T,U,2.05,j,{yFixed:oe-.15,plinthPad:.96,plinthDepth:5.5,footprint:1.8}),q&&(u({x:T-1.5,y:oe+.2,z:U+1,height:1.5}),u({x:T+1.5,y:oe+.2,z:U+1,height:1.5}))}v("building_windmill_red",-14.8,-89.8,3,.52,{yOffset:.25,plinthPad:1.12,plinthDepth:5.5,footprint:2.9})&&u({x:-12.6,y:t(-12.6,-88),z:-88,height:1.3}),v("building_windmill_blue",22.8,-91.8,2.9,-.48,{yOffset:.25,plinthPad:1.12,plinthDepth:5.5,footprint:2.9})&&u({x:20.6,y:t(20.6,-89.8),z:-89.8,height:1.3});const B=v("building_tower_A_blue",40.2,-91.6,2.7,-.4,{yOffset:.15,plinthPad:1.15,plinthDepth:6.5,footprint:2.4});B&&(h({x:40.2,y:B.topY+.1,z:-91.6,size:4,pulse:!0,color:[1,.72,.34]}),v("flag_blue",40.2,-91.6,2.8,-.2,{yFixed:B.topY-.1,plinth:!1,footprint:0})),Sb(e,t,r,c,u,m);const W=v("building_tower_B_red",10.6,-71.2,2.55,-.22,{yOffset:.25,plinthPad:1.15,plinthDepth:5.5,footprint:2.5});W&&(M(10.6,W.y,-71.2,.72,[1.85,3.25],4,.2,.36,-.22),h({x:10.6,y:W.topY+.15,z:-71.2,size:4.4,pulse:!0,color:[1,.72,.34]}),v("flag_red",10.6,-71.2,2.6,.1,{yFixed:W.topY-.1,plinth:!1,footprint:0}));const X=v("building_tower_A_red",-7.2,-73.4,2.25,.32,{yOffset:.2,plinthPad:1.12,plinthDepth:5.2,footprint:2.2});X&&(M(-7.2,X.y,-73.4,.64,[1.75,2.95],4,.18,.32,.32),h({x:-7.2,y:X.topY+.1,z:-73.4,size:2.8,color:[1,.68,.3]}));const C=v("building_tavern_red",-2.4,-71.6,2.45,.26,{yOffset:.08,plinthPad:1.06,plinthDepth:4.5,footprint:2.6});if(C){const z=C.y;p.push($t(-2.05,z+.88,-70.48,.26,.34,.4,.08)),p.push($t(-2.78,z+.88,-70.66,.26,.34,.4,.08)),p.push($t(-2.38,z+1.68,-70.58,.26,.3,.36,.08))}const D=v("building_market_red",6.8,-72.8,2.25,-.25,{yOffset:.08,plinthPad:1.04,plinthDepth:4.5,footprint:2.5});D&&(p.push($t(6.55,D.y+.85,-71.75,-.25,.3,.36,.08)),p.push($t(7.15,D.y+.85,-71.9,-.25,.3,.36,.08))),v("building_blacksmith_red",-13.4,-79.2,2.35,.45,{yOffset:.1,plinthPad:1.06,plinthDepth:4.8,footprint:2.4}),v("building_well_blue",3,-73.2,1.85,.2,{yOffset:.05,plinth:!1,footprint:1.2}),m.push({x:-9.6,z:-76.5,r:2.6}),m.push({x:-9.9,z:-72.5,r:2.6}),m.push({x:-10.2,z:-68.8,r:2.8});const H=16.5,Z=-71.8,Q=Mb(e,t,H,Z,r,c,h,u);m.push({x:H,z:Z,r:3.9});const se=t(3,-78.2);v("wall_straight_gate",3,-78.2,2.25,.03,{yFixed:se-.1,plinthPad:.96,plinthDepth:4.8,footprint:2}),u({x:1.3,y:t(1.3,-77.1),z:-77.1,height:1.4}),u({x:4.7,y:t(4.7,-77.1),z:-77.1,height:1.4});const ue=[[-1.4,-77.6,.18],[-5.8,-76.5,.35],[-10.2,-74.6,.52],[7.4,-77.6,-.16],[11.6,-76.2,-.34],[20.2,-74.8,-.52]];for(const[z,O,T]of ue)Zt(z,O)>-2.5||v("wall_straight",z,O,2.15,T,{yOffset:-.15,plinthPad:.94,plinthDepth:5,footprint:1.6});const ve=[["barrel",1.45,-67.6,2.2,.3],["barrel",1.75,-68.1,2,1.1],["crate_A_big",4.45,-67.8,2.2,-.2],["crate_A_big",4.75,-68.4,1.9,.5],["barrel",-.4,-69.2,2.1,.8],["flag_red",1.25,-67.2,2.5,.1],["flag_blue",4.75,-67.2,2.5,-.1]];for(const[z,O,T,U,q]of ve)v(z,O,T,U,q,{yOffset:.04,plinth:!1,footprint:.55});Ab(e,c,h,m),Eb(e,r,c);const de=[];let te=0;for(let z=-67.2;z>=-93;z-=.68){const O=3+Math.sin((z+67.2)*.14)*1.15;if(Zt(O,z)>-1.4)continue;const T=t(O,z);_.push($t(O,T-.62,z,0,2.25,1.48,.86));for(const U of[-1,1]){const q=O+U*1.24;if(de.push(Ie(new Ye(.24,.56,.78).translate(q,T+.16,z),13944494)),de.push(Ie(new Ye(.3,.09,.82).translate(q,T+.46,z),14931905)),te%6===2){const j=(te+(U>0?1:0))%3===0?14707583:te%3===1?15908681:8035030,K=(te+1)%2===0?16246724:15437157;yl(de,q,T+.5,z,j,K,.85)}}(Math.abs(z+69.5)<.36||Math.abs(z+75)<.36||Math.abs(z+83)<.36||Math.abs(z+89)<.36)&&(u({x:O-1.36,y:T+.28,z,height:1.18}),u({x:O+1.36,y:T+.28,z,height:1.18})),te++}if(de.length){const z=c(new vt({vertexColors:!0,roughness:.78,metalness:.03}),{wet:!1}),O=new Ne(ct(de),z);O.castShadow=!1,O.receiveShadow=!1,e.add(O)}const G=["building_home_A_red","building_home_B_red","building_home_A_blue","building_home_B_blue","building_home_A_yellow","building_home_B_yellow"],ie=[["building_tavern_blue",12.6,-83.8,2.35,-.35],["building_market_blue",-6.8,-83.2,2.25,.35],["building_tavern_red",19.2,-84.2,2.25,-.55],["building_blacksmith_red",-17.4,-97.2,2.2,.85],["building_tower_A_red",-23.2,-92,2.35,.9],["building_tower_A_blue",26.5,-101.8,2.35,-1],["building_tavern_blue",-4.2,-118.4,2.35,Math.PI-.2],["building_market_red",14.5,-116.5,2.25,Math.PI+.3],["building_tower_B_red",4.8,-123.5,2.45,Math.PI]];for(const[z,O,T,U,q]of ie){if(Zt(O,T)>-3.5)continue;const j=v(z,O,T,U,q,{yOffset:.1,plinthPad:1.08,plinthDepth:5.5,footprint:2.5});j&&M(O,j.y,T,.86,[.95,1.75],4,.24,.32,q)}const re=[{rx:14.5,rz:13,count:16,scaleMin:2.2,scaleMax:2.65},{rx:19.8,rz:17.8,count:22,scaleMin:2.15,scaleMax:2.6},{rx:25.5,rz:22,count:24,scaleMin:2.05,scaleMax:2.5}];let V=0;for(const z of re)for(let O=0;O<z.count;O++){const T=O/z.count*Math.PI*2+(d()-.5)*.14,U=.88+d()*.24,q=5.5+Math.sin(T)*z.rx*U,j=-101.5+Math.cos(T)*z.rz*U;if(Zt(q,j)>-4.2||Math.abs(q-3)<3.4&&j>-93.5||m.some(xe=>Math.hypot(xe.x-q,xe.z-j)<xe.r+2.35))continue;const K=G[V++%G.length],oe=z.scaleMin+d()*(z.scaleMax-z.scaleMin),le=Math.atan2(q-5.5,j+101.5)+(d()-.5)*.45,ne=v(K,q,j,oe,le,{yOffset:.08,plinthPad:1.06,plinthDepth:5.5,footprint:2.15});if(ne){const xe=.62*(oe/2.3);p.push($t(q+Math.sin(le)*xe,ne.y+.88,j+Math.cos(le)*xe,le,.22,.3,.08)),V%3!==0&&p.push($t(q+Math.sin(le)*xe*.92,ne.y+1.48,j+Math.cos(le)*xe*.92,le,.18,.24,.08)),V%4===0&&u({x:q+Math.sin(le)*1.9,y:t(q+Math.sin(le)*1.9,j+Math.cos(le)*1.9),z:j+Math.cos(le)*1.9,height:1.15})}}for(let z=0;z<65;z++){const O=-30+d()*68,T=-128+d()*54,U=-Zt(O,T);if(U<4.5||U>20||Math.hypot(O-6,T+103)<13.5||Math.abs(O-3)<3.6&&T>-94||m.some(oe=>Math.hypot(oe.x-O,oe.z-T)<oe.r+2.5))continue;const q=G[V++%G.length],j=2+d()*.55,K=Math.atan2(O-5.5,T+101.5)+(d()-.5)*.55;v(q,O,T,j,K,{yOffset:.08,plinthPad:1.06,plinthDepth:5.2,footprint:2.05})}for(const[z,{mat:O,matrices:T}]of x){if(!T.length)continue;const U=new yt(z,O,T.length);U.castShadow=!1,U.receiveShadow=!1,U.frustumCulled=!1,T.forEach((q,j)=>U.setMatrixAt(j,q)),U.instanceMatrix.needsUpdate=!0,e.add(U)}if(g.length){const z=Tb(),O=new yt(z,r,g.length);O.castShadow=!1,O.receiveShadow=!1,O.frustumCulled=!1,g.forEach((T,U)=>O.setMatrixAt(U,T)),O.instanceMatrix.needsUpdate=!0,e.add(O)}if(_.length){const z=new Ye(1,1,1),O=new yt(z,r,_.length);O.castShadow=!1,O.receiveShadow=!1,O.frustumCulled=!1,_.forEach((T,U)=>O.setMatrixAt(U,T)),O.instanceMatrix.needsUpdate=!0,e.add(O)}if(p.length){const z=new Ye(1,1,1),O=new yt(z,l,p.length);O.castShadow=!1,O.receiveShadow=!1,O.frustumCulled=!1,p.forEach((T,U)=>O.setMatrixAt(U,T)),O.instanceMatrix.needsUpdate=!0,e.add(O)}return wb(e,t,H,Q,Z,c),Rb(e,t,H,Q,Z,c),m}function Ie(s,e){const t=s.index?s.toNonIndexed():s.clone();t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals();const n=t.attributes.position.count,i=new Ue(e),a=new Float32Array(n*3);for(let o=0;o<n;o++)a[o*3]=i.r,a[o*3+1]=i.g,a[o*3+2]=i.b;return t.setAttribute("color",new bt(a,3)),t}function _b(s,e,t,n,i){const a=new Ue(n),o=new Ue(i),r=[],l=[];for(let h=0;h<t;h++){const u=h/t*Math.PI*2,f=(h+1)/t*Math.PI*2,d=h%2===0?a:o;r.push(0,e,0,Math.cos(f)*s,0,Math.sin(f)*s,Math.cos(u)*s,0,Math.sin(u)*s);for(let m=0;m<3;m++)l.push(d.r,d.g,d.b);r.push(0,.04,0,Math.cos(u)*s,.04,Math.sin(u)*s,Math.cos(f)*s,.04,Math.sin(f)*s);for(let m=0;m<3;m++)l.push(.92,.86,.74)}const c=new ht;return c.setAttribute("position",new We(r,3)),c.setAttribute("color",new We(l,3)),c.computeVertexNormals(),c}function yb(){const s=[];s.push(Ie(new st(1,10,8).scale(.16,.17,.42),15919835)),s.push(Ie(new st(.165,8,6).translate(0,.03,.28),15919835)),s.push(Ie(new st(.16,8,6).translate(0,.02,-.27),15919835)),s.push(Ie(new Le(.085,.13,.38,8).rotateX(.42).translate(0,.25,.34),15919835)),s.push(Ie(new st(.105,8,6).scale(.88,.92,1.35).rotateX(.32).translate(0,.41,.47),15919835)),s.push(Ie(new bn(.026,.09,5).rotateX(-.15).translate(-.045,.51,.41),15919835)),s.push(Ie(new bn(.026,.09,5).rotateX(-.15).translate(.045,.51,.41),15919835)),s.push(Ie(new Ye(.048,.32,.14).rotateX(.48).translate(0,.3,.26),13212760)),s.push(Ie(new Le(.032,.068,.42,6).rotateX(-.55).translate(0,-.08,-.49),13212760)),s.push(Ie(new st(1,10,6).scale(.185,.13,.22).translate(0,.09,0),9516347)),s.push(Ie(new At(.16,.018,5,12).rotateX(Math.PI/2).translate(0,.05,0),14464092));for(const o of[-1,1]){const r=o*.085;s.push(Ie(new Le(.042,.032,.28,6).rotateX(-.55).translate(r,-.14,.32),15919835)),s.push(Ie(new Le(.03,.024,.22,6).rotateX(.45).translate(r,-.28,.36),6047286)),s.push(Ie(new Le(.046,.032,.32,6).rotateX(.42).translate(r,-.17,-.32),15919835)),s.push(Ie(new Le(.03,.024,.24,6).rotateX(.12).translate(r,-.38,-.4),6047286))}return ct(s)}function Mb(s,e,t,n,i,a,o,r){const c=Math.max(e(t,n)+.32,3.35),h=c+4.4,u=[new Le(3.04,3.62,h,24).translate(0,-h*.5+.02,0),new Le(3.26,3.3,.26,24).translate(0,-1.55,0)];for(let k=0;k<10;k++){const B=k/10*Math.PI*2,W=Math.cos(B)*3.16,X=Math.sin(B)*3.16;u.push(new Ye(.46,h*.85,.42).rotateY(-B).translate(W,-h*.44,X))}const f=new Ne(ct(u.map(k=>k.index?k.toNonIndexed():k)),i);f.position.set(t,c,n),f.castShadow=!1,f.receiveShadow=!1,s.add(f);const d=[Ie(new Le(3.32,3.18,.24,24).translate(0,.02,0),14931646),Ie(new At(3.24,.065,6,28).rotateX(Math.PI/2).translate(0,.14,0),12950354)];for(let k=0;k<14;k++){const B=k/14*Math.PI*2;if(Math.cos(B)<-.55&&Math.abs(Math.sin(B))<.65)continue;const W=Math.cos(B)*3.04,X=Math.sin(B)*3.04;if(d.push(Ie(new Le(.055,.072,.56,6).translate(W,.38,X),14602682)),d.push(Ie(new st(.075,6,5).translate(W,.69,X),13608025)),k%2===0){const C=Math.cos(B+.22)*2.98,D=Math.sin(B+.22)*2.98,H=k%4===0?14904450:15909454,Z=k%4===0?16180930:15239780;yl(d,C,.14,D,H,Z,1)}}const m=a(new vt({vertexColors:!0,roughness:.72,metalness:.12}),{wet:!1}),x=new Ne(ct(d),m);x.position.set(t,c,n),x.castShadow=!1,x.receiveShadow=!1,s.add(x);const g=new kt;g.position.set(t,c+.12,n),s.add(g);const p=[Ie(new Le(2.68,2.74,.14,28).translate(0,.07,0),7292460),Ie(new Le(2.5,2.55,.2,28).translate(0,.24,0),10052928),Ie(new At(2.52,.045,6,28).rotateX(Math.PI/2).translate(0,.34,0),13739091),Ie(new Le(.84,.96,.26,16).translate(0,.44,0),14273458),Ie(new Le(.56,.66,2.48,16).translate(0,1.78,0),15327178),Ie(new Le(.76,.58,.28,16).translate(0,2.92,0),13607506),_b(2.76,1.92,16,15722195,9252919).translate(0,3.04,0),Ie(new Le(2.76,2.78,.28,24,1,!0).translate(0,2.92,0),9121590),Ie(new At(2.76,.055,6,28).rotateX(Math.PI/2).translate(0,3.05,0),14265947),Ie(new At(2.77,.045,6,28).rotateX(Math.PI/2).translate(0,2.78,0),14265947),Ie(new Le(.28,.46,.34,12).translate(0,5.02,0),14002260),Ie(new st(.22,10,8).translate(0,5.3,0),15122025),Ie(new bn(.08,.56,8).translate(0,5.68,0),15122025)];for(let k=0;k<8;k++){const B=k/8*Math.PI*2,W=Math.cos(B),X=Math.sin(B);p.push(Ie(new Ye(.08,2.25,.08).rotateY(-B).translate(W*.62,1.75,X*.62),9384762)),p.push(Ie(new Le(.048,.058,2.66,8).translate(W*2.28,1.66,X*2.28),14068310)),p.push(Ie(new Le(.028,.028,2.72,6).translate(W*1.6,1.68,X*1.6),14859374))}const _=a(new vt({vertexColors:!0,roughness:.62,metalness:.14,side:Qe}),{wet:!1,carousel:{speed:.44,warmLit:!0}}),b=new Ne(ct(p),_);b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,g.add(b);const v=yb(),M=a(new vt({vertexColors:!0,roughness:.56,metalness:.06}),{wet:!1,carousel:{speed:.44,bob:!0,warmLit:!0}}),y=8,A=new yt(v,M,y);A.castShadow=!1,A.receiveShadow=!1,A.frustumCulled=!1;const E=[16777215,16445148,16180968,15660022];for(let k=0;k<y;k++){const B=k/y*Math.PI*2;A.setMatrixAt(k,$t(Math.cos(B)*1.6,1.32,Math.sin(B)*1.6,-B,1.08,1.08,1.08)),A.setColorAt(k,new Ue(E[k%E.length]))}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),g.add(A);const S=24,w=new st(.068,6,5),L=Ze(`
    varying float vBulbId;
    void main(){
      vBulbId = float(gl_InstanceID);
      vec4 placed = instanceMatrix * vec4(position, 1.);
      float ang = uTime * ${.44.toFixed(3)};
      float c = cos(ang), s = sin(ang);
      placed.xz = mat2(c, -s, s, c) * placed.xz;
      placed = modelMatrix * placed;
      vW = placed.xyz;
      vP = position;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * placed;
    }`,`
    varying float vBulbId;
    void main(){
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float lit = sat(uLight * (1.0 - 0.82 * uDay));
      float twinkle = 0.84 + 0.16 * sin(uTime * 3.4 + vBulbId * 1.7);
      vec3 dayCol = vec3(0.95, 0.89, 0.75);
      vec3 nightCol = vec3(1.38, 0.90, 0.36) * twinkle * (0.95 + 0.35 * uNight);
      vec3 col = mix(dayCol, nightCol, lit);
      float fog = 1.0 - exp(-max(0.0, dist - 28.0) * (0.0030 + 0.0062 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(400.0, 550.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog * (1.0 - lit * 0.42)))), 1.0);
    }`),F=new yt(w,L,S);F.castShadow=!1,F.receiveShadow=!1,F.frustumCulled=!1;for(let k=0;k<S;k++){const B=k/S*Math.PI*2;F.setMatrixAt(k,$t(Math.cos(B)*2.79,2.79,Math.sin(B)*2.79,0,1))}return F.instanceMatrix.needsUpdate=!0,g.add(F),o({x:t,y:c+2.35,z:n,size:4.8,color:[1,.74,.34]}),o({x:t,y:c+5.75,z:n,size:2.6,color:[1,.8,.44]}),r({x:t-2.95,y:c+.08,z:n+1.05,height:1.35}),r({x:t-2.95,y:c+.08,z:n-1.05,height:1.35}),c}function wb(s,e,t,n,i,a){const o=[{ax:-.5,ay:e(-.5,-68.8)+2.55,az:-68.8,bx:6.5,by:e(6.5,-69)+2.55,bz:-69,poleA:!0,poleB:!0},{ax:-1.6,ay:e(-1.6,-71.5)+2.75,az:-71.5,bx:1.4,by:e(1.4,-77.6)+3.05,bz:-77.6,poleA:!0,poleB:!1},{ax:4.6,ay:e(4.6,-77.6)+3.05,az:-77.6,bx:9.2,by:e(9.2,-71.8)+2.95,bz:-71.8,poleA:!1,poleB:!0},{ax:11.4,ay:e(11.4,-71.4)+3.05,az:-71.4,bx:t-2.65,by:n+2.65,bz:i+.35,poleA:!1,poleB:!0},{ax:-4.2,ay:e(-4.2,-82.2)+2.85,az:-82.2,bx:9.8,by:e(9.8,-82.8)+2.85,bz:-82.8,poleA:!0,poleB:!0}],r=[11027003,14796166,4091266,13141628].map(p=>new Ue(p)),l=[],c=[],h=[],u=[],f=(p,_,b)=>{const v=e(p,b),M=Math.max(1.2,_-v+.65);u.push(Ie(new Le(.042,.058,M,6).translate(p,_-M*.5,b),6046255)),u.push(Ie(new st(.068,6,5).translate(p,_+.04,b),13608025))};let d=0;for(const p of o){p.poleA&&f(p.ax,p.ay,p.az),p.poleB&&f(p.bx,p.by,p.bz);const _=new I(p.ax,p.ay,p.az),b=new I(p.bx,p.by,p.bz),v=_.distanceTo(b),M=Math.min(1.35,v*.105),y=[],A=16;for(let w=0;w<=A;w++){const L=w/A,F=new I().lerpVectors(_,b,L);F.y-=4*M*L*(1-L),y.push(F)}const E=new $n(y);u.push(Ie(new vi(E,18,.018,5,!1),4929836));const S=Math.max(6,Math.floor(v/.54));for(let w=0;w<S;w++){const L=(w+.16)/S,F=(w+.84)/S,k=(L+F)*.5,B=E.getPoint(L),W=E.getPoint(F),X=E.getPoint(k),C=.44+w%2*.06,D=new I(X.x,X.y-C,X.z),H=r[d++%r.length];l.push(B.x,B.y,B.z,W.x,W.y,W.z,D.x,D.y,D.z),c.push(H.r,H.g,H.b,H.r,H.g,H.b,H.r*.92,H.g*.92,H.b*.92),h.push(0,0,1)}}if(u.length){const p=a(new vt({vertexColors:!0,roughness:.86,metalness:.05}),{wet:!1}),_=new Ne(ct(u),p);_.castShadow=!1,_.receiveShadow=!1,s.add(_)}const m=new ht;m.setAttribute("position",new We(l,3)),m.setAttribute("color",new We(c,3)),m.setAttribute("aFlutter",new We(h,1)),m.computeVertexNormals();const x=a(new vt({vertexColors:!0,roughness:.82,metalness:0,side:Qe}),{wet:!1,bunting:!0}),g=new Ne(m,x);g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,s.add(g)}function Sb(s,e,t,n,i,a){const o=new I(26.4,0,-94.2),r=new I(38,0,-91.8),l=new I().subVectors(r,o),c=l.length(),h=Math.atan2(l.x,l.z),u=Math.max(e(o.x,o.z),e(r.x,r.z),5.6)+.35,f=new kt;f.position.set((o.x+r.x)*.5,0,(o.z+r.z)*.5),f.rotation.y=h,s.add(f);const d=[],m=[],x=2.05;d.push(new Ye(x,.72,c+1.4).translate(0,u-.36,0));for(const F of[-1,1]){const k=F*(x*.5-.14);d.push(new Ye(.28,.58,c+1.2).translate(k,u+.29,0)),m.push(Ie(new Ye(.36,.12,c+1.25).translate(k,u+.62,0),14471095))}const g=3,p=c/g;for(let F=0;F<=g;F++){const k=-c*.5+F*p,B=u+2.4;d.push(new Ye(x*.96,B,.95).translate(0,u-.55-B*.5,k)),d.push(new Ye(x*1.24,B*.55,1.32).translate(0,-2.5+B*.275,k));for(const W of[-1,1])m.push(Ie(new Ye(.42,.82,.42).translate(W*(x*.5-.12),u+.44,k),14207922));if(F<g){const W=k+p*.5,X=(p-.9)*.5,C=u-.72-X*.72,D=7;for(let H=0;H<D;H++){const Z=H/(D-1)*Math.PI,Q=W-Math.cos(Z)*X,se=C+Math.sin(Z)*X*.78,ue=(Z-Math.PI*.5)*.82;d.push(new Ye(x*.92,.42,X*Math.PI/D+.12).rotateX(ue).translate(0,se,Q));const ve=Math.max(.15,u-.62-se);d.push(new Ye(x*.88,ve,p/D+.08).translate(0,se+ve*.5,Q))}}}const _=ct(d.map(F=>F.index?F.toNonIndexed():F)),b=new Ne(_,t);b.castShadow=!1,b.receiveShadow=!1,f.add(b);const v=n(new vt({vertexColors:!0,roughness:.76,metalness:.04}),{wet:!1}),M=new Ne(ct(m),v);M.castShadow=!1,M.receiveShadow=!1,f.add(M);const y=Math.sin(h),A=Math.cos(h),E=Math.cos(h),S=-Math.sin(h),w=(o.x+r.x)*.5,L=(o.z+r.z)*.5;for(const F of[-p*.5,p*.5]){const k=w+y*F-E*(x*.5-.12),B=L+A*F-S*(x*.5-.12);i({x:k,y:u+.65,z:B,height:1.05})}a.push({x:w,z:L,r:3.2})}function Tb(){const s=new Le(.68,.8,.9,8,1).rotateY(Math.PI/8).translate(0,-.05,0),e=new Le(.73,.7,.1,8,1).rotateY(Math.PI/8).translate(0,.45,0);return ct([s.toNonIndexed(),e.toNonIndexed()])}function Eb(s,e,t){const o=[new Ye(6,2.75,3.2).translate(3,-1.18,-68.1),new Ye(2,2.4,2.5).rotateY(.28).translate(-.5499999999999998,-1.04,-68.35),new Ye(2,2.4,2.5).rotateY(-.28).translate(6.55,-1.04,-68.35)];for(const u of[-2.75,-.95,.95,2.75])o.push(new Ye(.42,2.65,.42).translate(3+u,.2-1.35,-68.1+1.56));const r=new Ne(ct(o.map(u=>u.index?u.toNonIndexed():u)),e);r.castShadow=!1,r.receiveShadow=!1,s.add(r);const l=[Ie(new Ye(6.3,.16,3.45).translate(3,.2+.04,-68.1),14865852),Ie(new Ye(2.15,.15,2.68).rotateY(.28).translate(3-3.55,.2-.02,-68.1-.25),14602422),Ie(new Ye(2.15,.15,2.68).rotateY(-.28).translate(3+3.55,.2-.02,-68.1-.25),14602422)];for(const u of[-2.45,-1.25,1.25,2.45])l.push(Ie(new Ye(.16,2.1,.14).translate(3+u,.2-1.02,-68.1+1.68),6045480));for(const u of[-2.55,2.55])l.push(Ie(new Le(.11,.14,.34,8).translate(3+u,.2+.28,-68.1+1.36),3488834)),l.push(Ie(new Le(.145,.11,.08,8).translate(3+u,.2+.46,-68.1+1.36),4541780)),l.push(Ie(new At(.19,.045,6,12).rotateX(Math.PI/2).translate(3+u*.85,.2+.15,-68.1+1.28),13215079));for(const[u,f,d,m]of[[3-2.6,-68.1-.8,14904192,16246982],[3+2.6,-68.1-.8,15908168,15238492],[3-3.4,-68.1+.35,8035030,16182226],[3+3.4,-68.1+.35,14707583,16041044]])yl(l,u,.2+.1,f,d,m,1.05);const c=t(new vt({vertexColors:!0,roughness:.78,metalness:.06}),{wet:!0}),h=new Ne(ct(l),c);h.castShadow=!1,h.receiveShadow=!1,s.add(h)}function yl(s,e,t,n,i,a,o=1){s.push(Ie(new Le(.2*o,.13*o,.24*o,8).translate(e,t+.12*o,n),12084290)),s.push(Ie(new At(.195*o,.028*o,5,10).rotateX(Math.PI/2).translate(e,t+.23*o,n),13136976));const r=[[0,.3,0,.17,3564587],[-.1,.27,.08,.13,4947254],[.1,.28,-.07,.13,5671483]];for(const[c,h,u,f,d]of r)s.push(Ie(new Vs(f*o,0).scale(1.15,.72,1.15).translate(e+c*o,t+h*o,n+u*o),d));const l=[[-.08,.38,.07,i],[.09,.37,.05,a],[.01,.41,-.06,i],[-.12,.33,-.05,a],[.11,.34,-.08,i],[.02,.36,.11,a]];for(const[c,h,u,f]of l)s.push(Ie(new st(.052*o,5,4).translate(e+c*o,t+h*o,n+u*o),f))}function Ab(s,e,t,n){const i=[],a=[{x:5.55,y:.24,z:-68.15,yaw:-.22,stripeA:12077117,stripeB:15919314},{x:.45,y:.24,z:-68.15,yaw:.22,stripeA:3894668,stripeB:15919314}],o=6045222,r=9397826;for(const h of a){const u=[];u.push(Ie(new Ye(1.48,.64,.72).translate(0,.32,0),r)),u.push(Ie(new Ye(1.58,.08,.84).translate(0,.66,0),o));for(const g of[-.68,.68])for(const p of[-.3,.3]){const _=p>0?1.56:1.76;u.push(Ie(new Le(.042,.05,_,6).translate(g,_*.5,p),o))}const f=6,d=1.72/f;for(let g=0;g<f;g++){const p=g%2===0?h.stripeA:h.stripeB,_=-.86+(g+.5)*d;u.push(Ie(new Ye(d+.005,.055,1.12).rotateX(.24).translate(_,1.66,.04),p)),u.push(Ie(new Ye(d*.92,.18,.04).translate(_,1.46,.57),p))}const m=[[-.44,.78,.04,15246384],[0,.78,-.02,13189690],[.44,.78,.04,8744632]];for(const[g,p,_,b]of m){u.push(Ie(new Ye(.36,.14,.32).translate(g,p-.02,_),8148791));for(let v=0;v<4;v++){const M=(v%2-.5)*.13,y=(Math.floor(v/2)-.5)*.11;u.push(Ie(new st(.068,5,4).translate(g+M,p+.07,_+y),b))}}u.push(Ie(new Le(.055,.042,.14,6).translate(0,1.42,.32),16173416));const x=$t(h.x,h.y,h.z,h.yaw,1);for(const g of u)g.applyMatrix4(x),i.push(g);t({x:h.x,y:h.y+1.38,z:h.z+.3,size:1.55,color:[1,.76,.38]}),n.push({x:h.x,z:h.z,r:.9})}const l=e(new vt({vertexColors:!0,roughness:.8,metalness:.03}),{wet:!1}),c=new Ne(ct(i),l);c.castShadow=!1,c.receiveShadow=!1,s.add(c)}function Rb(s,e,t,n,i,a){const o=[],r=tn(733),l=[3367466,4552756,5869117,7053382],c=(d,m,x,g,p,_)=>{const b=g*.68,v=p*.66,M=5+Math.floor(r()*3);for(let y=0;y<M;y++){const A=y/M*Math.PI*2+r()*.7,E=(y===0?.06:.36+r()*.52)*b,S=(.36+r()*.24)*b,w=(.36+r()*.24)*v,L=Math.cos(A)*E,F=Math.sin(A)*E,k=w*.48+(y===0?v*.16:0),B=new st(1,10,7).scale(S,w,S*(.86+r()*.28)),W=B.attributes.position;for(let X=0;X<W.count;X++){const C=W.getX(X),D=W.getY(X),H=W.getZ(X),Z=1+.12*Math.sin(C*7.5+y)*Math.cos(H*6.8-y);W.setXYZ(X,C*Z+d+L,D*Z+m+k,H*Z+x+F)}B.computeVertexNormals(),o.push(Ie(B,l[(y+Math.floor(r()*2))%l.length]))}if(_){const y=5+Math.floor(r()*4);for(let A=0;A<y;A++){const E=r()*Math.PI*2,S=(.2+r()*.72)*b,w=d+Math.cos(E)*S,L=x+Math.sin(E)*S,F=m+v*(.5+.36*(1-S/Math.max(b,.1)));o.push(Ie(new st(.044+r()*.024,5,4).translate(w,F,L),_))}}},h=[[-1.4,-67.8,.95,.75,15234187],[-4,-68.4,1.2,.92,15910226],[-5.8,-70,1.15,.88,8823772],[7.4,-68.4,1.05,.82,15234187],[9.8,-69,1.25,.95,15910226],[12.8,-70.6,1.3,.98,15234187],[.6,-71.2,.85,.7,15910226],[5.6,-71,.85,.7,15234187],[.9,-75,.92,.74,8823772],[5.7,-75.2,.92,.74,15910226],[.5,-80.2,1.05,.82,15234187],[6,-80.6,1.05,.82,15910226],[13.4,-73.8,1.15,.9,15234187],[19.5,-73,1.25,.96,15910226],[21.8,-76.5,1.35,1.05,8823772],[25.2,-82,1.4,1.08,15234187],[27.5,-86.5,1.3,1,15910226],[-5.2,-73,1.15,.88,15234187],[-8.4,-70.4,1.2,.95,8823772]];for(const[d,m,x,g,p]of h){const _=e(d,m);_<-.3||c(d,_-.14,m,x,g,p)}for(let d=0;d<4;d++){const m=.55+d*.62;c(t+Math.cos(m)*3.12,n-.15,i+Math.sin(m)*3.12,.62,.55,d%2===0?15234187:16041812)}const u=a(new vt({vertexColors:!0,roughness:.86,metalness:0}),{wet:!1,canopy:!0}),f=new Ne(ct(o),u);f.castShadow=!1,f.receiveShadow=!1,s.add(f)}function Cb(s,e,t,n,i){const a=[Ie(new Le(.42,.52,.95,8).translate(0,.45,0),14207924),Ie(new bn(.56,2.35,8).translate(0,2.05,0),3892108),Ie(new At(.48,.055,5,12).rotateX(Math.PI/2).translate(0,.94,0),14068050),Ie(new Le(.03,.04,.72,6).translate(0,3.45,0),14858852),Ie(new st(.11,7,5).translate(0,3.3,0),15451246)],o=i(new vt({vertexColors:!0,roughness:.62,metalness:.18}),{wet:!1}),r=new Ne(ct(a),o);r.position.set(e,t,n),r.castShadow=!1,r.receiveShadow=!1,s.add(r)}function On(s,e,t){const n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453123;return n-Math.floor(n)}function Pb(s,e,t,n){const i=Math.floor(s),a=Math.floor(e),o=s-i,r=e-a,l=o*o*(3-2*o),c=r*r*(3-2*r),h=b=>(b%t+t)%t,u=h(i),f=h(i+1),d=h(a),m=h(a+1),x=On(u,d,n),g=On(f,d,n),p=On(u,m,n),_=On(f,m,n);return(x*(1-l)+g*l)*(1-c)+(p*(1-l)+_*l)*c}function Ps(s,e,t,n){let i=0,a=.55,o=t;for(let r=0;r<4;r++)i+=Pb(s*o,e*o,o,n+r*17)*a,o*=2,a*=.5;return i}function Ml(s,e,t){const n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d"),a=i.createImageData(e,e),o=a.data,r=(c,h)=>s[(h+e)%e*e+(c+e)%e];for(let c=0;c<e;c++)for(let h=0;h<e;h++){const u=r(h-1,c-1),f=r(h,c-1),d=r(h+1,c-1),m=r(h-1,c),x=r(h+1,c),g=r(h-1,c+1),p=r(h,c+1),_=r(h+1,c+1),b=(d+2*x+_-(u+2*m+g))*t,v=(g+2*p+_-(u+2*f+d))*t,M=1,y=1/Math.hypot(b,v,M),A=(c*e+h)*4;o[A]=Math.round((-b*y*.5+.5)*255),o[A+1]=Math.round((v*y*.5+.5)*255),o[A+2]=Math.round((M*y*.5+.5)*255),o[A+3]=255}i.putImageData(a,0,0);const l=new Oa(n);return l.wrapS=l.wrapT=Gn,l.anisotropy=8,l.needsUpdate=!0,l}function wl(s){const e=new Oa(s);return e.wrapS=e.wrapT=Gn,e.colorSpace=Ft,e.anisotropy=8,e.needsUpdate=!0,e}function Lb(s=256){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createImageData(s,s),i=n.data,a=new Float32Array(s*s),o=8,r=[],l=[];for(let c=0;c<o;c++){const h=4+c%2,u=[0],f=[],d=c%2*.13+(On(c,3,11)-.5)*.06;for(let m=1;m<h;m++){const x=(On(c,m,23)-.5)*(.32/h);u.push((m/h+d+x+1)%1)}u.sort((m,x)=>m-x);for(let m=0;m<u.length;m++){const x=On(c*13+m,c,41),g=On(m,c*7,59),p=.72+.24*x;f.push({r:p*(1.04+.08*(g-.5)),g:p*(.98+.05*(g-.5)),b:p*(.86-.08*(g-.5)),h:.74+.22*On(m,c,97)})}r.push(u),l.push(f)}for(let c=0;c<s;c++){const h=c/s,u=h*o,f=Math.floor(u)%o,d=u-Math.floor(u),m=r[f],x=l[f];for(let g=0;g<s;g++){const p=g/s,_=Ps(p,h,16,5),b=Ps(p,h,8,19),v=(p+(b-.5)*.012+1)%1,M=d+(b-.5)*.055;let y=m.length-1;for(let V=0;V<m.length;V++)v>=m[V]&&(y=V);const A=m[y],E=y+1<m.length?m[y+1]:m[0]+1,S=Math.max(.05,E-A),w=(v-A+1)%1/S,L=Math.min(w,1-w)*S*5,F=Math.min(Math.max(0,M),Math.max(0,1-M)),k=Math.min(Math.min(1,Math.max(0,(L-.032)/.085)),Math.min(1,Math.max(0,(F-.055)/.13))),B=k*k*(3-2*k),W=x[y],X=.86+.24*_+.12*(b-.5),C=.18+B*(W.h*.72+.16*_);a[c*s+g]=C;const D=.68*(.92+.16*_),H=.63*(.92+.16*_),Z=.54*(.92+.16*_),Q=W.r*X,se=W.g*X,ue=W.b*X,ve=.87+.13*B,de=(1-B)*Math.max(0,(b-.54)*1.8);let te=(D*(1-B)+Q*B)*ve,G=(H*(1-B)+se*B)*ve,ie=(Z*(1-B)+ue*B)*ve;te=te*(1-de*.38)+.28*de*.38,G=G*(1-de*.38)+.42*de*.38,ie=ie*(1-de*.38)+.2*de*.38;const re=(c*s+g)*4;i[re]=Math.min(255,Math.max(0,Math.round(te*255))),i[re+1]=Math.min(255,Math.max(0,Math.round(G*255))),i[re+2]=Math.min(255,Math.max(0,Math.round(ie*255))),i[re+3]=255}}return t.putImageData(n,0,0),{map:wl(e),normal:Ml(a,s,2.6)}}function Ib(s=256){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createImageData(s,s),i=n.data,a=new Float32Array(s*s),o=10,r=10;for(let l=0;l<s;l++){const c=l/s,h=c*o,u=Math.floor(h),f=h-u;for(let d=0;d<s;d++){const m=d/s,x=u%2*.5,g=m*r+x,p=Math.floor(g)%r,_=g-Math.floor(g),b=(_-.5)*2,v=f+.18*(b*b),M=v>=1?(u+1)%o:u%o,y=v>=1?v-1:v,A=v>=1?Math.floor(m*r+(u+1)%2*.5)%r:p,E=Ps(m,c,12,31),S=On(A,M,71),w=On(M,A,83),L=Math.min(1,y/.22),F=Math.min(_,1-_),k=Math.min(1,F/.08),W=(.25+.55*(1-y)+.14*(1-b*b))*(.72+.28*k)+.08*E;a[l*s+d]=W;const C=(.8+.28*S)*(.64+.36*L)*(.82+.18*k)*(.9+.18*E),D=y>.84?1.07:1,H=C*D*(1+.06*(w-.5)),Z=C*D*(1+.02*(w-.5)),Q=C*D*(1-.06*(w-.5)),se=(l*s+d)*4;i[se]=Math.min(255,Math.max(0,Math.round(H*235))),i[se+1]=Math.min(255,Math.max(0,Math.round(Z*235))),i[se+2]=Math.min(255,Math.max(0,Math.round(Q*235))),i[se+3]=255}}return t.putImageData(n,0,0),{map:wl(e),normal:Ml(a,s,2.3)}}function Nb(s=256){const e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=t.createImageData(s,s),i=n.data,a=new Float32Array(s*s);for(let o=0;o<s;o++){const r=o/s;for(let l=0;l<s;l++){const c=l/s,h=Ps(c,r,6,47),u=Ps(c*1+.15*h,r*1,14,61),f=Ps(c,r,28,89),d=.45*h+.35*u+.2*f;a[o*s+l]=d;const m=.84+.22*(h-.5)+.16*(u-.5)+.08*(f-.5),x=(o*s+l)*4;i[x]=Math.min(255,Math.max(0,Math.round(m*246))),i[x+1]=Math.min(255,Math.max(0,Math.round(m*240))),i[x+2]=Math.min(255,Math.max(0,Math.round(m*228))),i[x+3]=255}}return t.putImageData(n,0,0),{map:wl(e),normal:Ml(a,s,1.45)}}let So=null;function Db(){if(So)return So;const s=Lb(256),e=Ib(256),t=Nb(256);return So={stoneMap:s.map,stoneNormal:s.normal,shingleMap:e.map,shingleNormal:e.normal,plasterMap:t.map,plasterNormal:t.normal},So}const Fb=new wf().setMeshoptDecoder(Ef),Ub=new fl;function Xt(s,e={}){const{kit:t=!1,masonry:n=!1,spin:i=!1,wave:a=!1,leaf:o=!1,canopy:r=!1,blossomTint:l,wet:c=!0,terrain:h,archTex:u,boatBob:f=!1,carousel:d,bunting:m=!1,balloon:x}=e;s.onBeforeCompile=b=>{Object.assign(b.uniforms,we),h&&Object.assign(b.uniforms,{uMossMap:{value:h.mossMap},uMossNormal:{value:h.mossNormal}}),u&&Object.assign(b.uniforms,{uStoneMap:{value:u.stoneMap},uStoneNormal:{value:u.stoneNormal},uShingleMap:{value:u.shingleMap},uShingleNormal:{value:u.shingleNormal},uPlasterMap:{value:u.plasterMap},uPlasterNormal:{value:u.plasterNormal}}),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vP, vN, vW;
        uniform vec2 uTravel;
        uniform float uTime, uWind, uSea;
        ${m?"attribute float aFlutter;":""}
        ${x?"varying float vBalloonY;":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${i?`float spinA = uTime * (1.05 + 1.35 * uWind) + float(gl_InstanceID) * 1.9;
               float sc = cos(spinA), ss = sin(spinA);
               objectNormal.xy = mat2(sc, -ss, ss, sc) * objectNormal.xy;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${i?"transformed.xy = mat2(sc, -ss, ss, sc) * transformed.xy;":""}
        ${a?`float flutter = smoothstep(0.02, 0.24, abs(transformed.z) + abs(transformed.x));
               float ph = uTime * (4.2 + 3.8 * uWind) + float(gl_InstanceID) * 2.3 + transformed.y * 14.;
               transformed.x += flutter * (0.024 + 0.032 * uWind) * sin(ph);`:""}
        ${m?`float bPh = uTime * (3.4 + 3.2 * uWind) + transformed.x * 1.15 + transformed.z * 0.95;
               float bAmp = aFlutter * (0.065 + 0.085 * uWind);
               transformed.x += bAmp * sin(bPh);
               transformed.z += bAmp * 0.75 * cos(bPh * 0.85 + 0.6);`:""}
        ${f?`#ifdef USE_INSTANCING
                 float bSeed = instanceMatrix[3].x * 0.73 + instanceMatrix[3].z * 0.51;
               #else
                 float bSeed = 1.2;
               #endif
               float heaveAmp = 0.055 + 0.085 * min(uSea, 1.4);
               float pitchA = (0.045 + 0.065 * min(uSea, 1.4)) * sin(uTime * 1.65 + bSeed);
               float rollA = (0.065 + 0.085 * min(uSea, 1.4)) * cos(uTime * 1.38 + bSeed * 1.4);
               float pc = cos(pitchA), ps = sin(pitchA), rc = cos(rollA), rs = sin(rollA);
               transformed.yz = mat2(pc, -ps, ps, pc) * transformed.yz;
               transformed.xy = mat2(rc, -rs, rs, rc) * transformed.xy;
               transformed.y += heaveAmp * sin(uTime * 1.52 + bSeed * 0.8);`:""}`).replace("#include <project_vertex>",`vec4 placed = vec4(transformed, 1.);
        vec3 worldNorm = objectNormal;
        #ifdef USE_INSTANCING
          placed = instanceMatrix * placed;
          worldNorm = mat3(instanceMatrix) * worldNorm;
        #endif
        ${d?`${d.bob?"placed.y += 0.22 * sin(uTime * 2.2 + float(gl_InstanceID) * 1.5708);":""}
              float cAng = uTime * ${d.speed.toFixed(4)};
              float cc = cos(cAng), cs = sin(cAng);
              placed.xz = mat2(cc, -cs, cs, cc) * placed.xz;
              worldNorm.xz = mat2(cc, -cs, cs, cc) * worldNorm.xz;`:""}
        ${x?`vBalloonY = position.y;
              float bAng = uTime * ${x.speed.toFixed(4)} + ${x.phase.toFixed(4)};
              float bSway = (0.035 + 0.055 * uWind) * sin(uTime * 0.85 + ${x.phase.toFixed(4)});
              float bc = cos(bSway), bs = sin(bSway);
              placed.xy = mat2(bc, -bs, bs, bc) * placed.xy;
              worldNorm.xy = mat2(bc, -bs, bs, bc) * worldNorm.xy;
              placed.xyz += vec3(
                ${x.cx.toFixed(3)} + cos(bAng) * ${x.rx.toFixed(3)},
                ${x.cy.toFixed(3)} + sin(uTime * 0.52 + ${(x.phase*1.7).toFixed(3)}) * ${x.bob.toFixed(3)},
                ${x.cz.toFixed(3)} + sin(bAng) * ${x.rz.toFixed(3)}
              );`:""}
        placed = modelMatrix * placed;
        vN = normalize(mat3(modelMatrix) * worldNorm);
        vP = vec3(placed.x + uTravel.x, placed.y, placed.z + uTravel.y);
        ${o?`float gust = 0.055 * (0.35 + 1.8 * uWind);
               placed.x += gust * sin(uTime * 1.45 + vP.x * 0.45 + vP.z * 0.37) * smoothstep(0.0, 1.2, transformed.y);
               placed.z += 0.6 * gust * cos(uTime * 1.25 + vP.z * 0.51 + vP.x * 0.29) * smoothstep(0.0, 1.2, transformed.y);`:""}
        vW = placed.xyz;
        vec4 mvPosition = viewMatrix * placed;
        gl_Position = projectionMatrix * mvPosition;`);let v=b.fragmentShader.replace("#include <common>",`#include <common>
        ${Bo}
        uniform vec2 uTravel;
        ${h?`uniform sampler2D uMossMap, uMossNormal;
 float vMossMix, vRockMix;`:""}
        ${u?`uniform sampler2D uStoneMap, uStoneNormal, uShingleMap, uShingleNormal, uPlasterMap, uPlasterNormal;
        vec2 gTriUv;
        vec3 gArchBump;
        float gArchBumpStr;
        float gWinGlow;
        float gWinMask;`:""}
        ${x?"varying float vBalloonY;":""}`).replace("#include <map_fragment>",h?`
            vec2 wp = vP.xz * 0.085;
            // Consolidated 3-tap noise budget for locked 60 FPS with rich Miyazaki geology & meadow detail
            float n1 = fb(wp * 0.72) - 0.5;
            float n2 = fb(wp * 2.35 + 0.37) - 0.5;
            float nMeadow = fb(wp * 0.44 + 0.19);
            vec3 nrm = normalize(vN);
            float upY = sat(nrm.y);
            float coveBias = exp(-sq((vP.x - 29.0) / 17.5) - sq((vP.z + 332.0) / 14.0));
            float sandMask = smoothstep(0.95 + 0.55 * coveBias, -0.65, vP.y + 0.36 * n1) * smoothstep(0.56, 0.86, upY);
            float strata = sin(vP.y * 1.45 + n1 * 5.2 + n2 * 1.4);
            vMossMix = smoothstep(0.42, 0.80, upY + 0.16 * n1 + smoothstep(-0.3, 0.8, strata) * 0.08) * smoothstep(-0.15, 1.35, vP.y + 0.45 * n1) * (1. - sandMask);
            vRockMix = 1. - max(vMossMix, sandMask);

            vec3 sandCol = texture2D(map, vMapUv * 1.35).rgb * vec3(1.18, 1.04, 0.80) * (0.90 + 0.20 * n2);

            vec3 mossTex = texture2D(uMossMap, vMapUv * 1.45).rgb;
            vec3 turfTint = mix(vec3(0.40, 0.64, 0.27), vec3(0.54, 0.78, 0.34), smoothstep(0.22, 0.72, nMeadow));
            turfTint = mix(turfTint, vec3(0.76, 0.88, 0.38), smoothstep(0.56, 0.88, nMeadow + 0.35 * n2));
            vec3 mossCol = (0.36 + 0.78 * mossTex) * turfTint;
            // Sunlit buttercup/daisy meadow stipple derived directly from nMeadow + n2 (zero extra texture tap)
            float flwSpot = smoothstep(0.30, 0.48, n2) * smoothstep(0.52, 0.82, nMeadow) * smoothstep(0.68, 0.90, upY);
            mossCol = mix(mossCol, vec3(0.96, 0.86, 0.42), flwSpot * 0.28);

            // Stratified coastal limestone & granite cliff rock (zero extra texture taps!)
            float strataBand = 0.5 + 0.5 * strata;
            float fissure = smoothstep(0.14, 0.42, abs(n2 + 0.35 * sin((vP.x + vP.z) * 0.55)));
            vec3 cliffCol = mix(vec3(0.17, 0.18, 0.20), vec3(0.45, 0.39, 0.31), sat(0.26 + 0.56 * strataBand + 0.38 * n2));
            cliffCol = mix(cliffCol, vec3(0.56, 0.47, 0.35), smoothstep(0.45, 0.82, nMeadow) * 0.46);
            cliffCol *= (0.68 + 0.38 * fissure) * (0.86 + 0.28 * mossTex.g);
            float lichenBand = smoothstep(0.28, 0.60, upY + 0.16 * strata) * (1.0 - vMossMix) * smoothstep(0.3, 3.0, vP.y);
            cliffCol = mix(cliffCol, vec3(0.32, 0.45, 0.24), lichenBand * 0.56);

            // Winding sunlit sandstone garden paths around harbour promenade & stair approach
            vec2 isLoc = (vP.xz - vec2(24.5, -232.0)) / 1.5;
            float laneDist = abs(isLoc.x - (3.0 + sin((isLoc.y + 67.2) * 0.14) * 1.15));
            float mainLane = smoothstep(2.6, 1.25, laneDist) * smoothstep(-65.0, -68.0, isLoc.y) * smoothstep(-95.0, -90.0, isLoc.y);
            float quayProm = smoothstep(3.4, 1.4, abs(isLoc.y + 71.0 - 0.14 * (isLoc.x - 3.0))) * smoothstep(-10.0, -4.0, isLoc.x) * smoothstep(18.5, 13.0, isLoc.x);
            float pathMask = sat(max(mainLane, quayProm * 0.85)) * smoothstep(0.58, 0.82, upY);
            vec3 pathCol = vec3(0.68, 0.59, 0.44) * (0.88 + 0.24 * n2);

            vec3 landCol = mix(cliffCol, mossCol, vMossMix);
            landCol = mix(landCol, pathCol, pathMask * 0.72);
            landCol = mix(landCol, sandCol, sandMask);
            diffuseColor.rgb *= landCol;`:n&&u?`
              #include <map_fragment>
              // Hand-dressed warm Normandy limestone ashlar masonry with triplanar PBR normal relief & creeping moss.
              vec3 nM = normalize(vN);
              gTriUv = abs(nM.y) > 0.72 ? vP.xz * 0.28 : (abs(nM.x) > abs(nM.z) ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y)) * 0.34;
              vec3 stoneSample = texture2D(uStoneMap, gTriUv).rgb;
              gArchBump = texture2D(uStoneNormal, gTriUv).xyz * 2.0 - 1.0;
              gArchBumpStr = 0.78;
              gWinGlow = 0.0;
              gWinMask = 0.0;
              float macroVar = 0.88 + 0.24 * fb(gTriUv * 0.48 + 0.17);
              // Subtle warm sunlit limestone patina + organic creeping coastal ivy & blossom flecks near coping/bases
              float mossPatch = smoothstep(0.54, 0.82, fb(vP.xz * 0.16 + vP.y * 0.09) + 0.22 * sat(nM.y));
              float baseMoss = smoothstep(2.4, 0.1, vP.y + 0.8 * fb(vP.xz * 0.22));
              float ivyVine = smoothstep(0.60, 0.84, fb(vec2((vP.x + vP.z) * 0.28, vP.y * 0.14))) * smoothstep(0.45, 0.15, abs(nM.y)) * smoothstep(0.5, 5.5, vP.y);
              vec3 masonryCol = diffuseColor.rgb * stoneSample * macroVar * 1.24;
              masonryCol = mix(masonryCol, vec3(0.24, 0.38, 0.18), sat(mossPatch * 0.36 + baseMoss * 0.30 + ivyVine * 0.52));
              // Delicate sunlit rose-bougainvillea flecks tucked naturally inside the creeping ivy
              float vineBloom = ivyVine * smoothstep(0.78, 0.92, grain(gTriUv * 2.8));
              masonryCol = mix(masonryCol, vec3(0.86, 0.42, 0.50), vineBloom * 0.65);
              diffuseColor.rgb = masonryCol;`:t&&u?`
              #include <map_fragment>
              // Material-aware Ghibli/Pixar architectural PBR shader with branched texture fetches (2 taps/pixel -> 60 FPS!)
              vec3 nK = normalize(vN);
              vec3 rawCol = diffuseColor.rgb;
              float maxC = max(rawCol.r, max(rawCol.g, rawCol.b));
              float minC = min(rawCol.r, min(rawCol.g, rawCol.b));
              float chroma = maxC - minC;
              float luma = dot(rawCol, vec3(0.299, 0.587, 0.114));
              float absNY = abs(nK.y);
              vec2 wallUv = abs(nK.x) > abs(nK.z) ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y);
              vec2 roofUv = absNY > 0.72 ? vP.xz : wallUv;
              float macroN = fb(wallUv * 0.28 + 0.11);

              // Detect material family smoothly from KayKit swatch color + surface slope
              float isWindow = smoothstep(0.092, 0.032, luma) * smoothstep(0.048, 0.015, chroma) * smoothstep(0.42, 0.16, absNY) * smoothstep(0.25, 1.1, vP.y);
              float isRoof = smoothstep(0.11, 0.24, chroma) * smoothstep(0.08, 0.34, absNY) * (1.0 - isWindow);
              float isStucco = smoothstep(0.28, 0.56, luma) * smoothstep(0.22, 0.08, chroma) * (1.0 - isRoof) * (1.0 - isWindow);
              float isWood = smoothstep(0.03, 0.12, rawCol.r - rawCol.b) * smoothstep(0.32, 0.14, luma) * (1.0 - isRoof) * (1.0 - isWindow);
              float isStone = sat(1.0 - isRoof - isStucco - isWood - isWindow);

              vec3 styled = mix(vec3(luma), rawCol, mix(0.76, 0.86, isRoof));
              styled *= mix(vec3(1.02, 0.99, 0.94), vec3(1.06, 1.00, 0.91), uDay);
              styled = mix(styled, styled * vec3(1.10, 1.05, 0.93), isStone * 0.75);

              // Branched PBR sampling: only sample the maps active for this surface!
              vec3 shCol = vec3(0.88), shN = vec3(0.0, 0.0, 1.0);
              if (isRoof > 0.04) {
                shCol = texture2D(uShingleMap, roofUv * 0.62).rgb;
                shN = texture2D(uShingleNormal, roofUv * 0.62).xyz * 2.0 - 1.0;
              }
              vec3 stCol = vec3(0.85), stN = vec3(0.0, 0.0, 1.0);
              if (isStone > 0.04) {
                stCol = texture2D(uStoneMap, wallUv * 0.42).rgb;
                stN = texture2D(uStoneNormal, wallUv * 0.42).xyz * 2.0 - 1.0;
              }
              vec3 plCol = vec3(0.92), plN = vec3(0.0, 0.0, 1.0);
              if (isStucco + isWood > 0.04) {
                plCol = texture2D(uPlasterMap, wallUv * 0.46).rgb;
                plN = texture2D(uPlasterNormal, wallUv * 0.46).xyz * 2.0 - 1.0;
              }

              vec3 roofFinal = styled * (0.28 + 0.92 * shCol) * (0.88 + 0.22 * macroN);
              float roofMoss = smoothstep(0.64, 0.90, macroN) * smoothstep(0.35, 0.85, nK.y);
              roofFinal = mix(roofFinal, vec3(0.28, 0.40, 0.22), roofMoss * 0.24);

              vec3 stuccoFinal = styled * (0.36 + 0.76 * plCol) * (0.92 + 0.16 * macroN);
              float timberBelt = smoothstep(0.09, 0.02, abs(fract(vP.y * 0.38) - 0.5)) * smoothstep(0.45, 0.15, absNY);
              stuccoFinal = mix(stuccoFinal, vec3(0.24, 0.16, 0.11), timberBelt * 0.42);

              vec3 stoneFinal = styled * (0.34 + 0.86 * stCol) * (0.90 + 0.20 * macroN);
              vec3 woodFinal = styled * (0.82 + 0.34 * macroN);

              vec2 mUv = fract(wallUv * 1.45);
              float mullion = smoothstep(0.06, 0.12, min(mUv.x, 1.0 - mUv.x)) * smoothstep(0.06, 0.12, min(mUv.y, 1.0 - mUv.y));
              float paneHash = grain(floor(vP.xz * 0.45) * 0.13 + floor(vP.y * 0.45) * 0.07);
              float litChance = smoothstep(0.15, 0.48, paneHash);
              vec3 winFinal = mix(vec3(0.09, 0.10, 0.12), vec3(0.24, 0.38, 0.50) * (0.86 + 0.28 * macroN), mullion);

              vec3 combined =
                roofFinal * isRoof +
                stuccoFinal * isStucco +
                stoneFinal * isStone +
                woodFinal * isWood +
                winFinal * isWindow;

              float wallIvy = smoothstep(0.58, 0.82, macroN) * smoothstep(4.2, 0.8, vP.y) * smoothstep(0.45, 0.15, absNY) * (1.0 - isRoof) * (1.0 - isWindow);
              combined = mix(combined, vec3(0.20, 0.36, 0.16), wallIvy * 0.48);

              diffuseColor.rgb = combined;
              gTriUv = wallUv;
              gArchBump = normalize(shN * isRoof + stN * isStone + plN * (isStucco + isWood) + vec3(0.0, 0.0, 1.0) * (0.15 + isWindow));
              gArchBumpStr = 0.72 * isRoof + 0.74 * isStone + 0.45 * isStucco + 0.35 * isWood;
              gWinMask = isWindow;
              gWinGlow = isWindow * mullion * (0.55 + 0.45 * litChance);`:l?`
              #include <map_fragment>
              // Preserve photogrammetry leaf detail & alpha while shifting hue to fairytale sakura/gold.
              float leafLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
              float leafVar = 0.86 + 0.28 * fb(vP.xz * 0.45 + vP.y * 0.22);
              diffuseColor.rgb = vec3(leafLuma * 1.48) * vec3(${l[0].toFixed(3)}, ${l[1].toFixed(3)}, ${l[2].toFixed(3)}) * leafVar;`:r?`
              #include <map_fragment>
              // Dappled painterly foliage stipple so distant storybook crowns never look like smooth clay.
              float dapple = 0.78 + 0.36 * fb(vP.xz * 1.45 + vP.y * 0.95) + 0.14 * (grain(vP.xz * 0.85 + vP.y * 0.65) - 0.5);
              diffuseColor.rgb *= dapple;`:"#include <map_fragment>").replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${u&&t?"roughnessFactor = mix(roughnessFactor, 0.22, gWinMask * 0.85);":""}
        ${c?`float wetLine = smoothstep(0.15, -1.05, vW.y + 0.22 * (fb(vP.xz * 0.35) - 0.5));
               diffuseColor.rgb *= mix(1.0, 0.52, wetLine);
               roughnessFactor = mix(roughnessFactor, 0.20, wetLine * 0.82);`:""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // Calibrate exposure across sunny noon, golden dusk, deep night and storms.
        float stormDim = 1.0 - 0.34 * rainCover() - 0.18 * tempest();
        float dayTrim = mix(1.0, 0.72, uDay);
        float nightFloor = mix(1.0, 0.52, uNight);
        reflectedLight.directDiffuse *= stormDim * dayTrim * nightFloor;
        reflectedLight.indirectDiffuse *= stormDim * mix(0.95, 0.64, uDay) * mix(1.0, 0.56, uNight);
        reflectedLight.directSpecular *= stormDim * mix(1.0, 0.55, uDay);
        reflectedLight.indirectSpecular *= stormDim * 0.54;
        // Subtle sunlit warm key-side lift & cool coastal sky shadow depth in bright daylight
        reflectedLight.directDiffuse *= mix(vec3(1.0), vec3(1.06, 1.02, 0.94), uDay);
        reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.92, 0.98, 1.08), uDay);
        // Cozy warm harbour lantern spill light bathing pier timbers, quay stone & lower steps at dusk/night
        float harbourProx = exp(-dot(vP.xz - vec2(29.0, -333.5), vP.xz - vec2(29.0, -333.5)) * 0.0055) * smoothstep(10.0, -0.5, vW.y);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.82, 0.48, 0.18) * harbourProx * uLight * (1.0 - 0.84 * uDay) * (0.45 + 0.45 * uNight);
        ${o?`#if NUM_DIR_LIGHTS > 0
                 reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.0, 0.48) * 0.22 *
                   directionalLights[0].color * sat(-dot(normal, directionalLights[0].direction)) * stormDim;
               #endif`:""}
        ${t?`// Warm ambient hearth bounce across lower castle/town walls at dusk & night + glowing modeled windows!
               float townHeight = smoothstep(-0.5, 22.0, vW.y);
               reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.42, 0.21, 0.06) * uLight * (0.28 + 0.18 * (1.0 - townHeight));
               ${u?`float winLit = sat(uLight * (1.0 - 0.86 * uDay)) * gWinGlow;
                      float winShimmer = 0.90 + 0.10 * sin(uTime * 2.1 + vP.x * 1.4 + vP.z * 1.1);
                      reflectedLight.directDiffuse += vec3(1.55, 0.92, 0.34) * winLit * winShimmer * (0.95 + 0.45 * uNight);`:""}`:""}
        ${d?.warmLit?`// Warm golden interior fairy-light glow beneath the carousel canopy at dusk & night.
               reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.78, 0.46, 0.16) * uLight * (0.42 + 0.38 * uNight);`:""}
        ${x?.lit?`// Internal propane burner warm orange glow illuminating the balloon silk at dusk & night.
               float burnerMask = smoothstep(3.15, -0.35, vBalloonY);
               float flicker = 0.80 + 0.20 * sin(uTime * 4.4 + ${(x.phase*3.1).toFixed(3)}) * cos(uTime * 2.1 + 0.7);
               float duskGlow = uLight * (1.0 - 0.82 * uDay) * (0.85 + 0.45 * uNight);
               reflectedLight.indirectDiffuse += mix(vec3(1.18, 0.56, 0.16), diffuseColor.rgb * vec3(1.25, 0.72, 0.28), 0.45) * burnerMask * flicker * duskGlow * 1.35;`:""}`).replace("#include <fog_fragment>",`vec3 viewDir = normalize(vW - cameraPosition);
        float dist = length(vW - cameraPosition);
        // Atmospheric perspective silhouette at long range, keeping close/mid views crystal clear!
        float farT = smoothstep(115.0, 290.0, dist);
        vec3 sil = lighting(vec3(0.088, 0.138, 0.205), vec3(0.175, 0.34, 0.48), vec3(0.018, 0.044, 0.082));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, sil, farT * 0.44);
        float fogAmt = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
        // Low coastal sea-mist hugs only distant cliffs (>105m) so close side views stay crisp.
        float seaMist = smoothstep(105.0, 250.0, dist) * (1.0 - smoothstep(-0.8, 7.2, vW.y)) * 0.40;
        fogAmt = max(fogAmt, seaMist);
        fogAmt = mix(fogAmt, 1.0, smoothstep(420.0, 560.0, dist));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, rollOff(horizon(viewDir)), sat(fogAmt));`);h?v=v.replace("#include <normal_fragment_maps>",et.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap, vNormalMapUv).xyz, texture2D(uMossNormal, vNormalMapUv * 1.25).xyz, vMossMix)")):u&&(n||t)&&(v=v.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (gArchBumpStr > 0.01) {
          vec3 wN = normalize(vN);
          vec3 wT = abs(wN.y) > 0.72 ? vec3(1.0, 0.0, 0.0) : (abs(wN.x) > abs(wN.z) ? vec3(0.0, 0.0, sign(wN.x)) : vec3(sign(wN.z), 0.0, 0.0));
          wT = normalize(wT - wN * dot(wT, wN));
          vec3 wB = normalize(cross(wN, wT));
          vec3 pertW = normalize(wN + (wT * gArchBump.x + wB * gArchBump.y) * gArchBumpStr);
          normal = normalize((viewMatrix * vec4(pertW, 0.0)).xyz);
        }`)),b.fragmentShader=v};const g=d?`${d.speed}|${!!d.bob}|${!!d.warmLit}`:"",p=x?`${x.cx}|${x.cz}|${x.speed}|${x.phase}|${!!x.lit}`:"",_=l?l.join(","):"";return s.customProgramCacheKey=()=>`offshore|${t}|${n}|${!!u}|${f}|${i}|${a}|${o}|${r}|${_}|${c}|${!!h}|${m}|${g}|${p}`,s}async function la(s,e=!1){const t=await Ub.loadAsync(`models/${s}.webp`);return t.wrapS=t.wrapT=Gn,t.anisotropy=8,e&&(t.colorSpace=Ft),t}function pu(s){s.computeBoundingBox();const e=s.boundingBox,t=e.getSize(new I),n=1/Math.max(t.x,t.z);return s.translate(-(e.min.x+e.max.x)/2,-e.min.y,-(e.min.z+e.max.z)/2).scale(n,n,n),s}function vn(s,e,t,n=0,i=1,a=i,o=i,r=0){return new ze().compose(new I(s,e,t),new cn().setFromEuler(new hn(r,n,r*.6,"YXZ")),new I(i,a,o))}function Tn(s,e,t){const n=new yt(s,e,t.length);return n.castShadow=!1,n.receiveShadow=!1,n.frustumCulled=!1,t.forEach((i,a)=>n.setMatrixAt(a,i)),n.instanceMatrix.needsUpdate=!0,n}function Vt(s,e){const t=-Zt(s,e);if(t<=0)return-1.025+t*1.65;const n=Math.exp(-(((s-3)/8.8)**2)-((e+67.2)/6.2)**2),i=ft(-122,-133,e)*ft(-6,4,s)*ft(28,17,s),a=Math.min(t*it(1.05,.42,Math.max(n,i)),4.6),o=5.4*ft(2.5,19.5,t)*(1-.72*n),r=Math.hypot((s-6)/14.5,(e+103)/12.8),l=7.4*Math.exp(-r*r*1.45),c=3.2*Math.exp(-(((s+15.5)/10.5)**2)-((e+91.5)/9.5)**2),h=2.9*Math.exp(-(((s-23.5)/10.5)**2)-((e+93.5)/9.5)**2),u=Math.hypot((s-40.5)/6.6,(e+91.8)/6.4),d=(4.1+.52*Math.sin(Math.atan2(e+91.8,s-40.5)*5+u*1.8)*ft(.25,.9,u))*Math.exp(-u*u*1.15),m=3.6*Math.exp(-(((s-4)/18)**2)-((e+118)/10)**2),x=Math.exp(-(((s-6)/6.5)**2)-((e+103)/6)**2),g=(.42*Math.sin(s*.38+e*.29)+.26*Math.cos(s*.76-e*.62)+.16*Math.sin(s*1.45+e*1.18))*(1-.72*x)*(1-.78*n);let p=-1.025+a+o+l+c+h+d+m+g;if(p>1.8&&p<12.8&&x<.4&&n<.35&&u>1.15){const _=Math.sin(p*2.15)*.19;p+=_*(1-x)*(1-n)}return x>.25&&(p=it(p,14.3,ft(.25,.75,x)*.72)),p}function zb(s){const[e,t,n]=s.color??[1,.72,.34],i=s.pulse?"float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * cos(uTime * 0.72 + 1.1), 5.0);":"float pulse = 0.86 + 0.14 * sin(uTime * 2.1 + vW.x * 0.7);",a=new Ne(new mt(s.size,s.size),Ze(`
      void main(){
        vP = position;
        vec4 worldCenter = modelMatrix * vec4(0., 0., 0., 1.);
        vW = worldCenter.xyz;
        vec4 origin = viewMatrix * worldCenter;
        origin.xy += position.xy * length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
        gl_Position = projectionMatrix * origin;
      }`,`
      void main(){
        float r = length(vP.xy) / ${(s.size*.5).toFixed(3)};
        if (r > 1.0) discard;
        float dist = length(vW - cameraPosition);
        float fade = 1.0 - smoothstep(380.0, 540.0, dist);
        ${i}
        float core = gauss(r * 4.4) + 0.34 * gauss(r * 2.1);
        float vis = (0.12 + 0.88 * uLight) * (1.0 - 0.84 * uDay) * (1.0 - 0.35 * rainCover());
        gl_FragColor = vec4(${e.toFixed(3)}, ${t.toFixed(3)}, ${n.toFixed(3)}, core * pulse * vis * fade);
      }`,{transparent:!0,depthWrite:!1,blending:bi}));return a.position.set(s.x,s.y,s.z),a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,a}function Ob(){return Ze(`
    void main(){
      vec4 wp = vec4(position, 1.);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      wp = modelMatrix * wp;
      vW = wp.xyz;
      vP = position;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    void main(){
      float lit = sat(uLight * (1.0 - 0.88 * uDay));
      if (lit < 0.02) discard;
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float shimmer = 0.90 + 0.10 * sin(uTime * 1.9 + vW.x * 1.3 + vW.z * 0.9);
      vec3 warmLit = vec3(1.18, 0.72, 0.28) * shimmer * (0.88 + 0.35 * uNight);
      float fog = 1.0 - exp(-max(0.0, dist - 30.0) * (0.0028 + 0.006 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(400.0, 550.0, dist));
      float glowKeep = lit * 0.38;
      gl_FragColor = vec4(rollOff(mix(warmLit, horizon(d), sat(fog * (1.0 - glowKeep)))), lit * 0.95);
    }`,{transparent:!0,depthWrite:!1})}function kb(){return Ze(`
    void main(){
      vec4 wp = vec4(position, 1.);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      wp = modelMatrix * wp;
      vW = wp.xyz;
      vP = position;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    void main(){
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float lit = sat(uLight * (1.0 - 0.85 * uDay));
      vec3 dayPane = vec3(0.42, 0.48, 0.52);
      vec3 warmLit = vec3(1.22, 0.78, 0.32) * (0.9 + 0.3 * uNight);
      vec3 col = mix(dayPane, warmLit, lit);
      float fog = 1.0 - exp(-max(0.0, dist - 28.0) * (0.0032 + 0.0065 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(400.0, 550.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog * (1.0 - lit * 0.35)))), 1.0);
    }`)}function Bb(s,e,t,n){const[i,a]=_f,o=new Ln;for(const y of e)y.geometry.computeBoundingBox(),o.union(y.geometry.boundingBox);const r=o.getSize(new I),l=o.getCenter(new I),c=new ze().makeTranslation(-l.x,-o.max.y,-o.max.z),h=1.95,u=2.85,f=h/Math.max(r.x,.001),d=u/Math.max(r.z,.001),m=(f+d)*.56,x=new Set;for(const y of e)y.geometry.applyMatrix4(c),x.has(y.material)||(y.material.color.setRGB(1.24,1.04,.86),y.material.metalness=0,y.material.roughness=Math.max(y.material.roughness,.78),Xt(y.material,{wet:!0}),x.add(y.material));const g=-.14;for(let y=0;y<2;y++){const A=a-y*(u*.84),E=g+y*.1;for(const S of e){const w=new Ne(S.geometry,S.material);w.position.set(i,E,A),w.scale.set(f,m,d),w.castShadow=!1,w.receiveShadow=!1,s.add(w)}}const p=Xt(new vt({color:6045997,roughness:.92,metalness:0}),{wet:!0}),_=new Ye(.16,.22,5.4),b=[];for(const y of[-1,1])b.push(vn(i+y*.86,g-.14,a-2.75,0,1,1,1));s.add(Tn(_,p,b));const v=new Le(.095,.115,2.5,8),M=[];for(let y=0;y<6;y++){const A=a-.22-y*.96,E=g+(y>=3?.1:0);for(const S of[-1,1])M.push(vn(i+S*.86,E-1.32,A,y*.5,1,1,1))}s.add(Tn(v,p,M));for(const y of[-1,1]){const A=i+y*.92;t({x:A,y:g-.02,z:a-.18,height:1.05}),t({x:A,y:g+.12,z:a-3.45,height:1.05}),n({x:A,y:g+1.08,z:a-.18,size:1.55,color:[1,.74,.36]})}}async function Hb(s){const[e,t,n,i,a,o,r,l,c,h]=await Promise.all([Fb.loadAsync("models/fairytale-island/fairytale-kit.glb"),Sn("rock_moss_set_01"),Sn("rock_moss_set_02"),Sn("modular_wooden_pier"),Sn("fern_02"),la("sand_Diffuse",!0),la("sand_nor_gl"),la("sand_arm"),la("moss_Diffuse",!0),la("moss_nor_gl")]),u=tn(157),f=Db();let d=null;e.scene.traverse(G=>{!d&&G instanceof Ne&&G.material instanceof vt&&(d=G.material)});const m=(d??new vt({color:16777215})).clone();m.metalness=0,m.roughness=.82,m.map&&(m.map.colorSpace=Ft,m.map.anisotropy=8),Xt(m,{kit:!0,archTex:f,wet:!1});const x=m.clone();Xt(x,{kit:!0,archTex:f,spin:!0,wet:!1});const g=m.clone();Xt(g,{kit:!0,archTex:f,wave:!0,wet:!1});const p=Xt(new vt({color:12760735,roughness:.9,metalness:0}),{masonry:!0,archTex:f,wet:!0}),_=Ob(),b=[],v=[],M=G=>b.push(G),y=G=>v.push(G),A=new mt(102,92,160,144).rotateX(-Math.PI/2).translate(6,0,-103),E=A.attributes.position,S=A.attributes.uv;for(let G=0;G<E.count;G++){const ie=E.getX(G),re=E.getZ(G),z=-Zt(ie,re)>0?(u()-.5)*.08:0;E.setY(G,Vt(ie,re)+z),S.setXY(G,ie*.14,re*.14)}A.computeVertexNormals();const w=bb({parent:s,ground:Vt,kit:e.scene,kitMat:m,fanMat:x,waveMat:g,plinthMat:p,windowMat:_,enhancePbr:Xt,addBeacon:M,addLampPost:y}),L=new Float32Array(E.count*3),F=A.attributes.normal;for(let G=0;G<E.count;G++){const ie=E.getX(G),re=E.getZ(G),V=E.getY(G);let z=.88+.14*F.getY(G);if(V>0)for(const O of w){const T=(ie-O.x)**2+(re-O.z)**2,U=O.r*O.r;T<U*2.4&&(z=Math.min(z,.44+.56*ft(.45,2.2,T/U)))}L[G*3]=z,L[G*3+1]=z,L[G*3+2]=z}A.setAttribute("color",new bt(L,3));const k=Xt(new vt({map:o,normalMap:r,roughnessMap:l,normalScale:new pe(.85,.85),roughness:.94,metalness:0,vertexColors:!0}),{terrain:{mossMap:c,mossNormal:h},wet:!0}),B=new Ne(A,k);B.castShadow=!1,B.receiveShadow=!1,s.add(B);const W=[...t,...n].map(G=>({...G,geometry:pu(G.geometry)})),X=new Set;for(const G of W)X.has(G.material)||(G.material.metalness=0,G.material.roughness=Math.max(G.material.roughness,.82),Xt(G.material,{wet:!0}),X.add(G.material));t[0].material.color.setRGB(.98,.93,.84),n[0].material.color.setRGB(.9,.89,.85);const C=W.map(()=>[]),D=(G,ie,re,V,z,O,T=1,U=0)=>{C[G%W.length].push(vn(ie,re,V,O,z,z*T,z*(.82+.32*u()),U))},H=(G,ie,re)=>{const V=Vt(G,ie);let z=V,O=V;for(let T=0;T<8;T++){const U=T*Math.PI/4,q=Vt(G+Math.cos(U)*re,ie+Math.sin(U)*re);q<z&&(z=q),q>O&&(O=q)}return{center:V,minY:z,maxY:O,maxDrop:O-z}},Z=52;for(let G=0;G<Z;G++){const ie=G/Z*Math.PI*2,re=Math.sin(ie),V=Math.cos(ie);let z=0;for(let K=2;K<56;K+=.45)if(Zt(6+re*K,-101+V*K)>-2.1){z=K;break}if(z<=2)continue;const O=6+re*z,T=-101+V*z;if(Math.abs(O-3)<2.9&&T>-70.5||Math.abs(O+10)<2.5&&T>-74.5&&T<-66.5||Math.abs(O-31.5)<2.6&&T>-91&&T<-82||T<-124&&O>1&&O<20)continue;const U=5.6+u()*3.8,q=1.25+u()*.72,j=Math.min(Vt(O,T)-U*.62*q,-2.35);D(G,O,j,T,U,u()*Math.PI*2,q,(u()-.5)*.14)}for(let G=0;G<28;G++){const ie=u()*84-36,re=-124+u()*60,V=Zt(ie,re);if(V>-.7||V<-4.2||Math.abs(ie-3)<2.8&&re>-70.5||Math.abs(ie+10)<2.5&&re>-74.5&&re<-66.5||Math.abs(ie-31.5)<2.6&&re>-91&&re<-82||re<-123&&ie>1&&ie<21)continue;const z=2.6+u()*2.8,O=.95+u()*.55,T=Math.min(Vt(ie,re)-z*.54*O,-2.2);D(G+5,ie,T,re,z,u()*Math.PI*2,O,(u()-.5)*.12)}for(let G=0;G<16;G++){const ie=G/16*Math.PI*2+(u()-.5)*.1,re=6.8+u()*3.4,V=6+Math.sin(ie)*re,z=-103+Math.cos(ie)*re*.92;if(Math.abs(V-3)<2.2&&z>-94)continue;const O=5.8+u()*3,T=1.45+u()*.65,U=H(V,z,O*.52),q=Math.min(U.minY-O*.4,U.center-O*.78*T);D(G+2,V,q,z,O,u()*Math.PI*2,T,(u()-.5)*.1)}for(let G=0;G<14;G++){const ie=G/14*Math.PI*2,re=3.8+u()*2.5,V=40.5+Math.sin(ie)*re,z=-91.8+Math.cos(ie)*re;if(Zt(V,z)>.2)continue;const O=7.2+u()*3,T=1.85+u()*.62;D(G+7,V,-3.2,z,O,u()*Math.PI*2,T,(u()-.5)*.08)}for(let G=0;G<8;G++){const ie=G/8*Math.PI*2+.2,re=1.8+u()*2,V=40.5+Math.sin(ie)*re,z=-91.8+Math.cos(ie)*re,O=5.8+u()*2.2,T=H(V,z,O*.45),U=1.55+u()*.5,q=Math.min(T.minY-1.5,Vt(V,z)-O*.62*U);D(G+1,V,q,z,O,u()*Math.PI*2,U,(u()-.5)*.08)}for(let G=0;G<16;G++){const re=(G%2===0?1:-1)>0?15+u()*20:-26+u()*18,V=-102+u()*32,z=-Zt(re,V);if(z<1.4||z>6.8||Math.abs(re-31.5)<2.6&&V>-91&&V<-82||w.some(j=>Math.hypot(j.x-re,j.z-V)<j.r+1.4))continue;const O=6.2+u()*3.2,T=-2.65,U=Math.min(Vt(re,V)+.5,6.2),q=Math.max(1.4,Math.min(2.6,(U-T)/(O*.56)));D(G+3,re,T,V,O,u()*Math.PI*2,q,(u()-.5)*.08)}const Q=[[-4.8,-66.8,3.6,1.15,.8],[-8.2,-69,4.4,1.35,2.1],[-11.6,-71.5,4.8,1.5,3.4],[9.4,-67.2,4,1.25,1.2],[13,-68.4,4.8,1.48,4.5],[16.2,-67.8,4.6,1.42,.4],[19.5,-69.5,5.2,1.55,2.8],[22.4,-72.8,5.4,1.65,5.1],[-6.2,-64.2,2.1,.72,1.6],[11.4,-64.8,2.5,.65,3.9],[18.8,-65.2,2.6,.85,.9],[44.2,-90.4,7.4,1.95,1.4]];for(let G=0;G<Q.length;G++){const[ie,re,V,z,O]=Q[G];D(G+2,ie,ie>40?-3.65:-2.65,re,V,O,z,0)}W.forEach((G,ie)=>{C[ie].length&&s.add(Tn(G.geometry,G.material,C[ie]))}),Bb(s,i,y,M),Wb(s,w,H,u);const se=a.map(G=>({...G,geometry:pu(G.geometry)})),ue=se[0].material;Object.assign(ue,{side:Qe,alphaTest:.4,transparent:!1,depthWrite:!0,metalness:0}),ue.color.setRGB(.92,1.08,.72),Xt(ue,{leaf:!0,wet:!1});const ve=(G,ie)=>Math.abs(Vt(G+.9,ie)-Vt(G-.9,ie))<.56&&Math.abs(Vt(G,ie+.9)-Vt(G,ie-.9))<.56,de=se.map(()=>[]);let te=0;for(let G=0;G<190&&te<58;G++){const ie=-20+u()*52,re=-98+u()*32;if(-Zt(ie,re)<2)continue;const z=Vt(ie,re);if(z<.35||z>10.5||!ve(ie,re)||Math.abs(ie-3)<2.4&&re>-72||w.some(T=>Math.hypot(T.x-ie,T.z-re)<T.r+.65))continue;const O=.85+u()*.75;de[te%se.length].push(vn(ie,z-.08,re,u()*Math.PI*2,O)),te++}if(se.forEach((G,ie)=>{de[ie].length&&s.add(Tn(G.geometry,ue,de[ie]))}),v.length){const G=Xt(new vt({color:2435888,roughness:.48,metalness:.52}),{wet:!1}),ie=Xt(new vt({color:12950094,roughness:.38,metalness:.58}),{wet:!1}),re=[new Le(.068,.095,.16,8).translate(0,-.42,0),new Le(.026,.044,.84,8).translate(0,.04,0),new At(.048,.014,5,10).rotateX(Math.PI/2).translate(0,.44,0)],V=ct(re.map(ne=>ne.index?ne.toNonIndexed():ne)),z=[new Le(.11,.06,.045,6).translate(0,-.14,0),new bn(.155,.11,6).translate(0,.145,0),new Le(.155,.145,.024,6).translate(0,.085,0)];for(let ne=0;ne<4;ne++){const xe=ne*Math.PI/2+Math.PI/4;z.push(new Le(.008,.008,.23,4).translate(Math.cos(xe)*.095,-.02,Math.sin(xe)*.095))}const O=ct(z.map(ne=>ne.index?ne.toNonIndexed():ne)),T=new st(.032,6,5),U=new Le(.095,.068,.21,6),q=[],j=[],K=[],oe=[];for(const ne of v){const xe=ne.height??1.25;q.push(vn(ne.x,ne.y+xe*.5-.06,ne.z,0,1,xe,1)),oe.push(vn(ne.x,ne.y+xe+.06,ne.z,0,1,1,1)),j.push(vn(ne.x,ne.y+xe+.08,ne.z,0,1,1,1)),K.push(vn(ne.x,ne.y+xe+.3,ne.z,0,1,1,1)),q.length%2===1&&M({x:ne.x,y:ne.y+xe+.07,z:ne.z,size:1.45,color:[1,.72,.34]})}const le=kb();s.add(Tn(V,G,q)),s.add(Tn(O,G,j)),s.add(Tn(T,ie,K)),s.add(Tn(U,le,oe))}for(const G of b)s.add(zb(G));qb(s,M),Xb(s,W,p,u),Yb(s),Kb(s),Jb(s),Qb(s,u)}function Gb(s,e,t,n){const i=s.index?s.toNonIndexed():s.clone();i.attributes.uv&&i.deleteAttribute("uv");const a=i.attributes.position,o=new Ue(e),r=new Ue(t),l=new Ue,c=new Float32Array(a.count*3);let h=1/0,u=-1/0;for(let d=0;d<a.count;d++){const m=a.getX(d),x=a.getY(d),g=a.getZ(d),p=1+.14*Math.sin(m*3.1+n)*Math.cos(g*2.9-n)+.08*Math.sin(x*4.2+m*2.1);a.setXYZ(d,m*p,x*(.94+.08*Math.cos(m*2.5+g*2.5)),g*p),a.getY(d)<h&&(h=a.getY(d)),a.getY(d)>u&&(u=a.getY(d))}const f=Math.max(u-h,.001);for(let d=0;d<a.count;d++){const m=ft(0,1,(a.getY(d)-h)/f);l.copy(r).lerp(o,m),c[d*3]=l.r,c[d*3+1]=l.g,c[d*3+2]=l.b}return i.computeVertexNormals(),i.setAttribute("color",new bt(c,3)),i}function Vb(){const s=[],e=new Ue(7165506),t=new Ue(4666921),n=(i,a,o,r,l,c,h=0,u=0)=>{const d=new Le(i,a,o,7,1).rotateX(h).rotateZ(u).translate(r,l,c).toNonIndexed();d.attributes.uv&&d.deleteAttribute("uv");const m=d.attributes.position,x=new Float32Array(m.count*3),g=new Ue;for(let p=0;p<m.count;p++){const _=Math.max(0,Math.min(1,m.getY(p)/1.4));g.copy(t).lerp(e,_),x[p*3]=g.r,x[p*3+1]=g.g,x[p*3+2]=g.b}return d.setAttribute("color",new bt(x,3)),d.computeVertexNormals(),d};return s.push(n(.11,.21,1.38,0,.56,0,.04,-.05)),s.push(n(.055,.095,.62,.16,1.24,.06,.18,-.44)),s.push(n(.055,.09,.58,-.17,1.22,-.07,-.22,.42)),ct(s)}function Wr(s,e,t){const i=[[0,1.5,0,.82,.44,.82],[.54,1.36,.24,.56,.34,.56],[-.52,1.4,-.26,.58,.34,.56],[-.22,1.34,.52,.5,.3,.5],[.28,1.32,-.5,.5,.3,.5],[.04,1.72,-.04,.54,.3,.54]].map(([a,o,r,l,c,h],u)=>{const f=new Vs(1,2).scale(l,c,h).translate(a,o,r);return Gb(f,s,e,t+u*1.7)});return ct(i)}function Wb(s,e,t,n){const i=Vb(),a=Xt(new vt({vertexColors:!0,roughness:.92,metalness:0}),{wet:!1}),o=Xt(new vt({vertexColors:!0,roughness:.85,metalness:0}),{leaf:!0,canopy:!0,wet:!1}),r=[Wr(8627810,4547384,1.1),Wr(14925682,10647098,3.7),Wr(15648716,11694976,6.3)],l=[],c=[[],[],[]],h=[[13.4,-74.6,1.85,2],[11.6,-79.4,1.72,1],[19.6,-77.6,1.95,2],[-8.5,-79.5,1.85,2],[24.5,-83.5,1.95,0],[15.4,-85.5,1.95,0],[-16.5,-85,2,1]];for(const[u,f,d,m]of h){if(-Zt(u,f)<3.4)continue;const x=t(u,f,.9);if(x.minY<.8)continue;const g=vn(u,x.minY-.45,f,n()*Math.PI*2,d,d*1.05,d);l.push(g),c[m].push(g)}for(let u=0;u<420;u++){const f=-34+n()*78,d=-136+n()*68;if(-Zt(f,d)<5.2)continue;const x=Vt(f,d);if(x<1.2||x>13.6||Math.abs(f-3)<3.6&&d>-92||d>-76.5&&f>-8&&f<18||e.some(E=>Math.hypot(E.x-f,E.z-d)<E.r+1.55))continue;const g=1.05+n()*.65,p=Math.max(.85,.48*g),_=t(f,d,p);if(_.minY<.9||_.maxDrop>1.05)continue;const b=g*(.94+n()*.24),v=_.minY-.5,M=vn(f,v,d,n()*Math.PI*2,g,b,g);l.push(M);const y=n(),A=y<.54?0:y<.78?1:2;c[A].push(M)}l.length&&s.add(Tn(i,a,l)),r.forEach((u,f)=>{c[f].length&&s.add(Tn(u,o,c[f]))})}function Xb(s,e,t,n){const i=new $n([new I(-9.55,6.25,-76.2),new I(-9.72,4.65,-73.8),new I(-9.9,2.95,-71.5),new I(-10.05,1.05,-69.5),new I(-10.18,-1.25,-68.1)]),a=26,o=10,r=[],l=[],c=[];for(let _=0;_<=a;_++){const b=_/a,v=i.getPoint(b),M=it(.68,1.48,ft(0,1,b));for(let y=0;y<=o;y++){const A=y/o,E=(A-.5)*2,S=(1-E*E)*.28*Math.sin(b*Math.PI);r.push(v.x+E*M,v.y,v.z+S),l.push(A,b)}}for(let _=0;_<a;_++)for(let b=0;b<o;b++){const v=_*(o+1)+b,M=v+1,y=(_+1)*(o+1)+b,A=y+1;c.push(v,y,M,M,y,A)}const h=new ht;h.setAttribute("position",new We(r,3)),h.setAttribute("uv",new We(l,2)),h.setIndex(c),h.computeVertexNormals();const u=Ze(`
    varying vec2 vUv;
    void main(){
      vUv = uv;
      vec3 p = position;
      float ripple = sin(uv.y * 22.0 - uTime * 9.5 + uv.x * 6.0) * 0.045 * sin(uv.y * 3.14159);
      p.z += ripple;
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vW = wp.xyz;
      vP = p;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    varying vec2 vUv;
    void main(){
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float flow1 = fb(vec2(vUv.x * 4.5, vUv.y * 3.2 - uTime * 1.18));
      float flow2 = fb(vec2(vUv.x * 11.0 + 0.3, vUv.y * 6.5 - uTime * 1.92));
      float streak = smoothstep(0.28, 0.78, flow1 * 0.62 + flow2 * 0.58);
      float edgeMask = smoothstep(0.0, 0.20, vUv.x) * smoothstep(1.0, 0.80, vUv.x);
      float topFade = smoothstep(0.0, 0.08, vUv.y);
      float midShelf = gauss((vUv.y - 0.50) * 9.0) * 0.55;
      float splashBoost = smoothstep(0.72, 1.0, vUv.y);
      float foam = sat(streak * 0.88 + midShelf + splashBoost * 0.65);

      vec3 waterTint = lighting(vec3(0.38, 0.62, 0.72), vec3(0.46, 0.84, 0.88), vec3(0.14, 0.26, 0.38));
      vec3 silkWhite = lighting(vec3(0.96, 0.86, 0.76), vec3(0.98, 0.99, 1.0), vec3(0.46, 0.58, 0.72));
      vec3 col = mix(waterTint, silkWhite, foam);
      col *= 1.0 - 0.26 * rainCover();
      float alpha = edgeMask * topFade * (0.56 + 0.40 * foam);
      float fog = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(420.0, 560.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), sat(alpha * (1.0 - smoothstep(320.0, 480.0, dist))));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),f=new Ne(h,u);f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,f.renderOrder=3,s.add(f);const d=[];for(let _=0;_<7;_++){const b=_/6,v=-9.9+(b-.5)*3.8,M=3.25+Math.sin(b*Math.PI)*.62,y=(.5-b)*.58;d.push(new Ye(.68,.24,.96).rotateZ(y).translate(v,M,-71.3)),d.push(new Ye(.66,.34,.14).rotateZ(y).translate(v,M+.26,-70.88)),d.push(new Ye(.66,.34,.14).rotateZ(y).translate(v,M+.26,-71.72))}const m=new Ne(ct(d.map(_=>_.index?_.toNonIndexed():_)),t);m.castShadow=!1,m.receiveShadow=!1,s.add(m);const x=Ze(`
    varying vec2 vUv;
    void main(){
      vUv = uv * 2.0 - 1.0;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vW = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    varying vec2 vUv;
    void main(){
      float r = length(vUv);
      if (r > 1.0) discard;
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float ang = atan(vUv.y, vUv.x);
      float churn = fb(vec2(ang * 0.8 + uTime * 0.16, r * 2.6 - uTime * 0.68));
      float ring = gauss((r - 0.56 + 0.14 * (churn - 0.5)) * 4.0) * smoothstep(0.24, 0.78, churn);
      float core = smoothstep(0.64, 0.05, r) * (0.58 + 0.42 * churn);
      float alpha = sat((core + ring * 0.92) * smoothstep(1.0, 0.40, r) * 0.82);
      if (alpha < 0.01) discard;
      vec3 jade = lighting(vec3(0.42, 0.74, 0.72), vec3(0.45, 0.88, 0.82), vec3(0.18, 0.34, 0.44));
      vec3 foam = lighting(vec3(0.94, 0.86, 0.78), vec3(0.98, 0.99, 1.0), vec3(0.46, 0.58, 0.72));
      vec3 col = mix(jade, foam, sat(core * 0.65 + ring));
      float fog = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), alpha * (1.0 - smoothstep(260.0, 420.0, dist)));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),g=new Ne(new mt(7.8,6.8).rotateX(-Math.PI/2),x);g.position.set(-10.18,-.92,-67.6),g.castShadow=!1,g.receiveShadow=!1,g.renderOrder=3,s.add(g);const p=Ze(`
    varying vec2 vUv;
    void main(){
      vUv = uv;
      vec4 center = modelMatrix * vec4(0., 0., 0., 1.);
      vW = center.xyz;
      vec4 origin = viewMatrix * center;
      float sc = length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
      origin.xy += position.xy * sc;
      gl_Position = projectionMatrix * origin;
    }`,`
    varying vec2 vUv;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float n = fb(vec2(vUv.x * 2.4 + 0.15 * sin(uTime * 0.4), vUv.y * 2.4 - uTime * 0.38));
      float mask = smoothstep(1.0, 0.12, r) * smoothstep(0.24, 0.84, n);
      float alpha = mask * 0.36 * (1.0 - smoothstep(220.0, 380.0, dist));
      if (alpha < 0.01) discard;
      vec3 col = lighting(vec3(0.94, 0.87, 0.80), vec3(0.97, 0.99, 1.0), vec3(0.42, 0.54, 0.68));
      float fog = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), alpha);
    }`,{transparent:!0,depthWrite:!1});for(const[_,b,v,M]of[[-10.2,.05,-67.8,4.8],[-10.9,.35,-68.4,3.8],[-9.4,.28,-68.2,3.8],[-9.9,2.35,-71,3.1]]){const y=new Ne(new mt(M,M*.72),p);y.position.set(_,b,v),y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1,y.renderOrder=3,s.add(y)}if(e.length){const _=[[-11.8,-75.6,2.8,1.35,.4],[-7.8,-75.4,2.6,1.25,1.8],[-12,-72,3.1,1.45,2.5],[-8,-71.8,2.9,1.35,3.9],[-12.3,-68.6,3.4,1.4,1.1],[-8.1,-68.4,3.1,1.35,4.6]],b=[];for(const[v,M,y,A,E]of _){const S=Math.min(Vt(v,M)-y*.62*A,-2);b.push(vn(v,S,M,E,y,y*A,y*(.85+.2*n())))}s.add(Tn(e[0].geometry,e[0].material,b))}}function jb(s,e,t){const n=[],i=(h,u)=>{const f=h.index?h.toNonIndexed():h.clone();f.attributes.uv&&f.deleteAttribute("uv"),f.attributes.normal||f.computeVertexNormals();const d=new Ue(u),m=f.attributes.position.count,x=new Float32Array(m*3);for(let g=0;g<m;g++)x[g*3]=d.r,x[g*3+1]=d.g,x[g*3+2]=d.b;f.setAttribute("color",new bt(x,3)),n.push(f)},a=new Le(.42,.24,.42,10,2,!1),o=a.attributes.position;for(let h=0;h<o.count;h++){const u=o.getX(h),f=o.getY(h),d=o.getZ(h),m=d/.42,x=1-.72*m*m,g=.14*m*m;o.setXYZ(h,u*1.15*x,f+g,d*2.55)}a.computeVertexNormals(),i(a,s);const r=new At(.44,.045,5,14).rotateX(Math.PI/2).scale(.95,1,2.38).translate(0,.24,0);i(r,e),i(new Ye(.62,.05,1.55).translate(0,.08,0),9200189),i(new Ye(.68,.06,.18).translate(0,.16,.35),7556396),i(new Ye(.66,.06,.18).translate(0,.16,-.32),7556396),i(new Ye(.05,.06,.45).rotateX(.18).translate(0,.28,-.96),6044706),i(new Le(.022,.034,1.72,6).translate(0,.94,.16),7031342),i(new Le(.016,.02,1.15,5).rotateX(-1.38).translate(0,.56,-.34),8017462);const l=new mt(1,1,4,5),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=l.attributes.uv.getX(h),f=l.attributes.uv.getY(h),d=(1-f)*1.12*u,m=Math.sin(u*Math.PI)*Math.sin(f*Math.PI)*.22+u*(1-f)*.08,x=.54+f*1.18+u*.08,g=.14-d;c.setXYZ(h,m,x,g)}return l.computeVertexNormals(),i(l,t),i(new Le(.018,.018,1.32,5).rotateX(Math.PI/2).translate(.24,.21,-.04),10515786),i(new Le(.09,.08,.22,6).translate(-.14,.2,.52),10250043),i(new Le(.042,.042,.11,6).translate(0,.4,.92),14198862),ct(n)}function qb(s,e){const t=[{x:-1.4,z:-63.4,yaw:.48,scale:1.18,hull:3894394,stripe:15918798,sail:16183003},{x:7.4,z:-63.9,yaw:-.55,scale:1.12,hull:10239288,stripe:15455388,sail:16116950},{x:-7.5,z:-63,yaw:.82,scale:1.06,hull:12749378,stripe:3497074,sail:15918796},{x:14.8,z:-62.4,yaw:-.92,scale:1.16,hull:4286597,stripe:15259056,sail:16183003},{x:22.8,z:-66.8,yaw:-1.25,scale:1.1,hull:9192507,stripe:15786952,sail:16050382}],n=Xt(new vt({vertexColors:!0,roughness:.72,metalness:.05,side:Qe}),{wet:!0,boatBob:!0}),i=Xt(new vt({color:5848360,roughness:.92,metalness:0}),{wet:!0}),a=new Le(.068,.088,1.85,7),o=[],r=[];if(t.forEach((l,c)=>{const h=jb(l.hull,l.stripe,l.sail),u=new yt(h,n,1);u.setMatrixAt(0,vn(l.x,-1,l.z,l.yaw,l.scale)),u.instanceMatrix.needsUpdate=!0,u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,s.add(u);const f=l.x+Math.sin(l.yaw)*.98*l.scale,d=l.z+Math.cos(l.yaw)*.98*l.scale,m=l.x+Math.sin(l.yaw)*1.55*l.scale,x=l.z+Math.cos(l.yaw)*1.55*l.scale;o.push(vn(m,-1.28,x,c*.8,1,1,1));const g=new $n([new I(f,-.68,d),new I((f+m)*.5,-.82,(d+x)*.5),new I(m,-.46,x)]);r.push(new vi(g,8,.018,4,!1)),e({x:l.x+Math.sin(l.yaw)*.92*l.scale,y:-.52,z:l.z+Math.cos(l.yaw)*.92*l.scale,size:1.15,color:[1,.74,.34]})}),s.add(Tn(a,i,o)),r.length){const l=Xt(new vt({color:12097120,roughness:.92,metalness:0}),{wet:!1}),c=new Ne(ct(r.map(h=>h.index?h.toNonIndexed():h)),l);c.castShadow=!1,c.receiveShadow=!1,s.add(c)}}function Yb(s){const e=new $n([new I(31.2,5.25,-90.2),new I(31.4,3.35,-86.2),new I(31.6,1.15,-82.8),new I(31.8,-1.25,-80.2)]),t=20,n=8,i=[],a=[],o=[];for(let u=0;u<=t;u++){const f=u/t,d=e.getPoint(f),m=it(.75,1.75,ft(0,1,f));for(let x=0;x<=n;x++){const g=x/n,p=(g-.5)*2,_=(1-p*p)*.32*Math.sin(f*Math.PI);i.push(d.x+p*m,d.y,d.z+_),a.push(g,f)}}for(let u=0;u<t;u++)for(let f=0;f<n;f++){const d=u*(n+1)+f,m=d+1,x=(u+1)*(n+1)+f,g=x+1;o.push(d,x,m,m,x,g)}const r=new ht;r.setAttribute("position",new We(i,3)),r.setAttribute("uv",new We(a,2)),r.setIndex(o),r.computeVertexNormals();const l=Ze(`
    varying vec2 vUv;
    void main(){
      vUv = uv;
      vec3 p = position;
      p.z += sin(uv.y * 20.0 - uTime * 9.0 + uv.x * 5.0) * 0.05 * sin(uv.y * 3.14159);
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vW = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    varying vec2 vUv;
    void main(){
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float f1 = fb(vec2(vUv.x * 4.2, vUv.y * 3.0 - uTime * 1.2));
      float f2 = fb(vec2(vUv.x * 10.0 + 0.4, vUv.y * 6.0 - uTime * 1.9));
      float streak = smoothstep(0.26, 0.78, f1 * 0.62 + f2 * 0.56);
      float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x) * smoothstep(0.0, 0.08, vUv.y);
      float foam = sat(streak * 0.88 + smoothstep(0.70, 1.0, vUv.y) * 0.68);
      vec3 tint = lighting(vec3(0.40, 0.64, 0.74), vec3(0.46, 0.86, 0.90), vec3(0.14, 0.28, 0.40));
      vec3 white = lighting(vec3(0.97, 0.87, 0.76), vec3(0.98, 0.99, 1.0), vec3(0.48, 0.60, 0.74));
      vec3 col = mix(tint, white, foam) * (1.0 - 0.25 * rainCover());
      float fog = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(420.0, 560.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), sat(edge * (0.60 + 0.36 * foam) * (1.0 - smoothstep(320.0, 480.0, dist))));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),c=new Ne(r,l);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.renderOrder=3,s.add(c);const h=Ze(`
    varying vec2 vUv;
    void main(){
      vUv = uv;
      vec4 center = modelMatrix * vec4(0., 0., 0., 1.);
      vW = center.xyz;
      vec4 origin = viewMatrix * center;
      float sc = length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
      origin.xy += position.xy * sc;
      gl_Position = projectionMatrix * origin;
    }`,`
    varying vec2 vUv;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float n = fb(vec2(vUv.x * 2.2 + 0.14 * sin(uTime * 0.4), vUv.y * 2.2 - uTime * 0.36));
      float alpha = smoothstep(1.0, 0.12, r) * smoothstep(0.24, 0.84, n) * 0.42 * (1.0 - smoothstep(240.0, 400.0, dist));
      if (alpha < 0.01) discard;
      vec3 col = lighting(vec3(0.95, 0.87, 0.78), vec3(0.96, 0.99, 1.0), vec3(0.42, 0.56, 0.70));
      float fog = 1.0 - exp(-max(0.0, dist - 42.0) * (0.0026 + 0.0068 * rainCover()));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), alpha);
    }`,{transparent:!0,depthWrite:!1});for(const[u,f,d,m]of[[31.8,.25,-80,5.6],[30.7,.55,-80.6,4.4],[32.9,.45,-80.4,4.4]]){const x=new Ne(new mt(m,m*.72),h);x.position.set(u,f,d),x.castShadow=!1,x.receiveShadow=!1,x.frustumCulled=!1,x.renderOrder=3,s.add(x)}}function Kb(s){const e=[[-2.4,Vt(-2.4,-71.6)+3.2,-71.6],[-13.4,Vt(-13.4,-79.2)+3,-79.2],[12.6,Vt(12.6,-83.8)+3.1,-83.8],[-6.8,Vt(-6.8,-83.2)+2.9,-83.2]],t=5,n=e.length*t,i=new mt(1,1),a=new Float32Array(n*4);let o=0;for(let h=0;h<e.length;h++){const[u,f,d]=e[h];for(let m=0;m<t;m++)a[o*4]=u,a[o*4+1]=f,a[o*4+2]=d,a[o*4+3]=(m/t+h*.19)%1,o++}i.setAttribute("aSmoke",new ti(a,4));const r=Ze(`
    attribute vec4 aSmoke;
    varying vec2 vUv;
    varying float vLife;
    void main(){
      vUv = uv;
      float life = fract(uTime * 0.14 + aSmoke.w);
      vLife = life;
      vec3 center = aSmoke.xyz + vec3(
        life * (1.2 + 2.4 * uWind) + sin(uTime * 0.9 + aSmoke.w * 6.283) * 0.35 * life,
        life * 4.2,
        cos(uTime * 0.7 + aSmoke.w * 6.283) * 0.25 * life
      );
      vec4 worldCenter = modelMatrix * vec4(center, 1.0);
      vW = worldCenter.xyz;
      vec4 origin = viewMatrix * worldCenter;
      float sc = (0.55 + life * 1.45) * length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
      origin.xy += position.xy * sc;
      gl_Position = projectionMatrix * origin;
    }`,`
    varying vec2 vUv;
    varying float vLife;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      if (r > 1.0) discard;
      float n = fb(vUv * 2.2 + vec2(vLife * 0.8, -uTime * 0.12));
      float shape = smoothstep(1.0, 0.15, r) * smoothstep(0.26, 0.82, n);
      float fade = smoothstep(0.0, 0.18, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife));
      float dist = length(vW - cameraPosition);
      float alpha = shape * fade * 0.26 * (1.0 - smoothstep(140.0, 260.0, dist)) * (1.0 - 0.5 * rainCover());
      if (alpha < 0.008) discard;
      vec3 col = lighting(vec3(0.92, 0.84, 0.78), vec3(0.94, 0.96, 0.98), vec3(0.32, 0.38, 0.48));
      gl_FragColor = vec4(rollOff(col), alpha);
    }`,{transparent:!0,depthWrite:!1}),l=new yt(i,r,n),c=new ze;for(let h=0;h<n;h++)l.setMatrixAt(h,c);l.instanceMatrix.needsUpdate=!0,l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.renderOrder=3,s.add(l)}function $b(s){const e=[[.52,0],[.68,.42],[1.06,1.05],[1.56,1.85],[1.96,2.75],[2.12,3.55],[1.96,4.3],[1.46,4.92],[.72,5.28],[.02,5.42]],t=16,n=[],i=[],a=s.map(r=>new Ue(r));for(let r=0;r<e.length-1;r++){const[l,c]=e[r],[h,u]=e[r+1];for(let f=0;f<t;f++){const d=f/t*Math.PI*2,m=(f+1)/t*Math.PI*2,x=1+.035*Math.sin(Math.PI*.5),g=(f+(r>=3&&r<=6?1:0))%a.length,p=r===4||r===5?1:.95,_=a[g],b=_.r*p,v=_.g*p,M=_.b*p,y=Math.cos(d)*l*x,A=Math.sin(d)*l*x,E=Math.cos(m)*l*x,S=Math.sin(m)*l*x,w=Math.cos(d)*h*x,L=Math.sin(d)*h*x,F=Math.cos(m)*h*x,k=Math.sin(m)*h*x;n.push(y,c,A,w,u,L,E,c,S,E,c,S,w,u,L,F,u,k);for(let B=0;B<6;B++)i.push(b,v,M)}}const o=new ht;return o.setAttribute("position",new We(n,3)),o.setAttribute("color",new We(i,3)),o.computeVertexNormals(),o}function Zb(){const s=[],e=(t,n)=>{const i=t.index?t.toNonIndexed():t.clone();i.attributes.uv&&i.deleteAttribute("uv");const a=new Ue(n),o=i.attributes.position.count,r=new Float32Array(o*3);for(let l=0;l<o;l++)r[l*3]=a.r,r[l*3+1]=a.g,r[l*3+2]=a.b;i.setAttribute("color",new bt(r,3)),i.computeVertexNormals(),s.push(i)};e(new Le(.5,.4,.72,10).translate(0,-1.48,0),9397825),e(new At(.5,.055,6,14).rotateX(Math.PI/2).translate(0,-1.12,0),6045222),e(new At(.53,.04,6,14).rotateX(Math.PI/2).translate(0,.02,0),7360822);for(let t=0;t<4;t++){const n=t*Math.PI*.5+Math.PI*.25;e(new Le(.018,.018,1.18,5).translate(Math.cos(n)*.48,-.55,Math.sin(n)*.48),5127213)}return ct(s)}function Jb(s){const e=[{anim:{cx:18.5,cy:13.8,cz:-84,rx:7.2,rz:4.8,speed:.072,phase:.35,bob:1.1,lit:!0},palette:[15721936,13068384,14592342,5142412],scale:.96},{anim:{cx:-8.5,cy:13.2,cz:-81.5,rx:6.4,rz:4.4,speed:-.064,phase:2.45,bob:1,lit:!0},palette:[15853775,6459269,14193512,9978442],scale:.88}],t=Zb();for(const n of e){const i=$b(n.palette);n.scale!==1&&i.scale(n.scale,n.scale,n.scale);const a=Xt(new vt({vertexColors:!0,roughness:.78,metalness:0,side:Qe}),{wet:!1,balloon:n.anim}),o=new Ne(i,a);o.castShadow=!1,o.receiveShadow=!1,o.frustumCulled=!1,s.add(o);const r=t.clone();n.scale!==1&&r.scale(n.scale,n.scale,n.scale);const l=Xt(new vt({vertexColors:!0,roughness:.88,metalness:.05}),{wet:!1,balloon:{...n.anim,lit:!1}}),c=new Ne(r,l);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,s.add(c);const{cx:h,cy:u,cz:f,rx:d,rz:m,speed:x,phase:g,bob:p}=n.anim,_=4.6*n.scale,b=Ze(`
      void main(){
        vP = position;
        float bAng = uTime * ${x.toFixed(4)} + ${g.toFixed(4)};
        vec3 bPos = vec3(
          ${h.toFixed(3)} + cos(bAng) * ${d.toFixed(3)},
          ${(u-.12*n.scale).toFixed(3)} + sin(uTime * 0.52 + ${(g*1.7).toFixed(3)}) * ${p.toFixed(3)},
          ${f.toFixed(3)} + sin(bAng) * ${m.toFixed(3)}
        );
        vec4 worldCenter = modelMatrix * vec4(bPos, 1.0);
        vW = worldCenter.xyz;
        vec4 origin = viewMatrix * worldCenter;
        float sc = length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
        origin.xy += position.xy * sc;
        gl_Position = projectionMatrix * origin;
      }`,`
      void main(){
        float r = length(vP.xy) / ${(_*.5).toFixed(3)};
        if (r > 1.0) discard;
        float dist = length(vW - cameraPosition);
        float fade = 1.0 - smoothstep(380.0, 540.0, dist);
        float flicker = 0.72 + 0.28 * sin(uTime * 4.4 + ${(g*3.1).toFixed(3)}) * cos(uTime * 2.1 + 0.7);
        float core = gauss(r * 3.6) + 0.52 * gauss(r * 1.75);
        float vis = (0.10 + 0.96 * uLight) * (1.0 - 0.88 * uDay) * (1.0 - 0.35 * rainCover());
        gl_FragColor = vec4(1.0, 0.62, 0.22, core * flicker * vis * fade);
      }`,{transparent:!0,depthWrite:!1,blending:bi}),v=new Ne(new mt(_,_),b);v.castShadow=!1,v.receiveShadow=!1,v.frustumCulled=!1,s.add(v)}}function Qb(s,e){const n=new Le(.24,.14,.38,6,1,!1),i=new Float32Array(112);for(let u=0;u<28;u++){const f=e()*Math.PI*2,d=3.5+e()*21;i[u*4]=5.5+Math.cos(f)*d,i[u*4+1]=-86.5+Math.sin(f)*d*.85,i[u*4+2]=e(),i[u*4+3]=.016+e()*.012}n.setAttribute("aSeed",new ti(i,4));const a=Ze(`
    attribute vec4 aSeed;
    varying float vCycle;
    varying float vLocalY;
    void main(){
      float cycle = fract(uTime * aSeed.w + aSeed.z);
      vCycle = cycle;
      vLocalY = position.y;
      float swayPh = uTime * 0.68 + aSeed.z * 6.2831;
      vec3 center = vec3(
        aSeed.x + sin(swayPh) * (1.2 + 1.4 * uWind) + cycle * 2.6,
        2.4 + cycle * 19.5,
        aSeed.y + cos(swayPh * 0.82 + 1.1) * 1.1
      );
      vec3 p = position;
      float tilt = 0.10 * sin(swayPh * 1.3);
      p.xy = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt)) * p.xy;
      vec4 wp = modelMatrix * vec4(center + p, 1.0);
      vW = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,`
    varying float vCycle;
    varying float vLocalY;
    void main(){
      float vis = smoothstep(0.12, 0.78, uLight) * (1.0 - 0.90 * uDay) * (1.0 - 0.55 * rainCover());
      if (vis < 0.015) discard;
      float life = smoothstep(0.0, 0.14, vCycle) * (1.0 - smoothstep(0.76, 1.0, vCycle));
      float flame = smoothstep(0.20, -0.18, vLocalY);
      float pulse = 0.90 + 0.10 * sin(uTime * 3.8 + vCycle * 18.0);
      vec3 col = mix(vec3(1.12, 0.56, 0.20), vec3(1.45, 0.96, 0.44), flame) * pulse;
      vec3 d = normalize(vW - cameraPosition);
      float dist = length(vW - cameraPosition);
      float fog = 1.0 - exp(-max(0.0, dist - 28.0) * (0.0026 + 0.0058 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(390.0, 540.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog * 0.55))), sat(vis * life * 0.92));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),o=new yt(n,a,28);o.castShadow=!1,o.receiveShadow=!1,o.frustumCulled=!1;const r=new ze;for(let u=0;u<28;u++)o.setMatrixAt(u,r);o.instanceMatrix.needsUpdate=!0,s.add(o);const l=[],c=[];let h=0;for(;l.length/3<140&&h<1400;){h++;const u=-24+e()*54,f=-114+e()*48;if(-Zt(u,f)<2.2)continue;const d=Vt(u,f);d<.4||d>15||(l.push(u,d+.75+e()*3.6,f),c.push(e()*6.2831,1.4+e()*2.2,.75+e()*.85))}if(l.length){const u=new ht;u.setAttribute("position",new We(l,3)),u.setAttribute("aSeed",new We(c,3));const f=Ze(`
      attribute vec3 aSeed;
      varying float vTwinkle;
      void main(){
        float t = uTime * aSeed.y * 0.45 + aSeed.x;
        vec3 p = position + vec3(sin(t) * 0.65, sin(t * 1.3 + 0.7) * 0.42, cos(t * 0.85) * 0.65);
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vW = wp.xyz;
        float dist = length(vW - cameraPosition);
        vTwinkle = pow(0.5 + 0.5 * sin(uTime * aSeed.y + aSeed.x), 3.0) * (1.0 - smoothstep(130.0, 240.0, dist));
        gl_Position = projectionMatrix * viewMatrix * wp;
        gl_PointSize = clamp((3.8 * aSeed.z * uSize.y) / max(dist * 11.0, 1.0), 1.5, 9.5);
      }`,`
      varying float vTwinkle;
      void main(){
        float vis = smoothstep(0.15, 0.80, uLight) * (1.0 - 0.92 * uDay) * (1.0 - 0.65 * rainCover());
        if (vis < 0.015 || vTwinkle < 0.02) discard;
        float r = length(gl_PointCoord - 0.5) * 2.0;
        if (r > 1.0) discard;
        float glow = gauss(r * 2.6);
        gl_FragColor = vec4(1.0, 0.84, 0.42, glow * vTwinkle * vis * 0.92);
      }`,{transparent:!0,depthWrite:!1,blending:bi}),d=new Pa(u,f);d.frustumCulled=!1,s.add(d)}}function Ht(s,e,t,n,i=0){const a=s.index?s.toNonIndexed():s;a.attributes.uv&&a.deleteAttribute("uv"),a.attributes.normal||a.computeVertexNormals();const o=a.attributes.position.count,r=new Float32Array(o*4);for(let l=0;l<o;l++)r[l*4]=e,r[l*4+1]=t,r[l*4+2]=n,r[l*4+3]=i;return a.setAttribute("aTint",new bt(r,4)),a}function Ii(s,e){return((s+e*.5)%e+e)%e-e*.5}function Jn(s,e,t,n,i,a){return bf(s+t*Hs,e+n*Hs,i,a)}function Ls(s,e,t){for(const[n,i,a]of bl)if(Math.hypot(s-n,e-i)<a+t)return!0;return!1}function e2(){const s=new st(1,12,8).scale(.23,.062,.056),e=new st(.056,10,6).translate(.195,.036,0),t=new bn(.024,.12,6).rotateZ(-Math.PI/2).translate(.285,.032,0),n=new mt(.19,.15,2,2).rotateX(-Math.PI/2),i=n.attributes.position;for(let o=0;o<i.count;o++){const r=i.getX(o),l=i.getZ(o),c=(.095-r)/.19;i.setXYZ(o,r-.24,.014-.01*c,l*(.38+.85*c))}const a=[s,e,t,n];for(const o of[-1,1]){const r=new mt(1,1,4,16),l=r.attributes.position;for(let c=0;c<l.count;c++){const h=r.attributes.uv.getY(c),u=l.getX(c),f=.095*Math.sin(4.4*h)-.078-.12*h*h,d=.21*(1-.82*h*h)+.028*(1-h),m=.165*Math.sin(h*3.12)+.032*(1-4*u*u)-.045*Math.max(0,h-.55);l.setXYZ(c,f+u*d,m,o*h*.82)}a.push(r)}return ct(a.map(o=>{const r=o.index?o.toNonIndexed():o;return r.attributes.uv&&r.deleteAttribute("uv"),r.attributes.normal||r.computeVertexNormals(),r}))}function t2(){return Ze(`
    varying float vFade;
    void main(){
      float i=float(gl_InstanceID);
      float storm=tempest();
      float wind=uWind+.3*uGust;
      float t=uTime*(1.+.28*wind+.35*storm)+i*2.37;
      // Alternating brisk wingbeats and long gliding intervals; faster beats in storm.
      float beatCycle=smoothstep(-.22-.28*storm,.42-.12*storm,sin(t*(.92+.35*storm)+i*.7));
      float span=abs(position.z);
      float flex=pow(span/.82,1.18);
      float flap=beatCycle*sin(t*(8.8+2.8*storm)-span*2.1);
      vec3 p=position;
      p.y+=flex*(.46*flap+.065*sin(t*2.1+i)-.08*wind*(1.-beatCycle));
      p.x-=flex*.045*flap;
      vP=position;
      vW=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      float dist=length(vW-cameraPosition);
      vFade=1.-smoothstep(68.,145.,dist);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying float vFade;
    void main(){
      if(vFade<.01)discard;
      vec3 d=normalize(vW-cameraPosition);
      vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));
      if(dot(n,-d)<0.)n=-n;
      float span=abs(vP.z);
      // Warm white plumage, silver-gray upper wing mantle, dark charcoal primaries, amber beak.
      float mantle=smoothstep(.08,.36,span)*smoothstep(-.05,.35,n.y);
      vec3 plumage=mix(vec3(.97,.95,.91),vec3(.66,.72,.78),mantle*.72);
      float wingTip=smoothstep(.54,.74,span);
      plumage=mix(plumage,vec3(.13,.15,.18),wingTip*.86);
      float isBeak=smoothstep(.22,.26,vP.x);
      plumage=mix(plumage,vec3(.96,.62,.14),isBeak);
      float sunTerm=sat(dot(n,sun));
      vec3 shade=plumage*(.34+.48*sat(.45+n.y*.55)+.42*sunTerm);
      shade+=sunColor()*pow(1.-sat(abs(dot(d,n))),3.)*.38*(1.-rainCover());
      shade*=mix(vec3(1.),vec3(.38,.48,.62),uNight*.82);
      shade+=vec3(.65,.78,1.)*lightning()*.45;
      float fog=sat(.08+.48*rainCover()+.22*tempest()+(1.-vFade)*.85);
      gl_FragColor=vec4(rollOff(mix(shade,horizon(d),fog)),1.);
    }`,{side:Qe})}function n2(s,e){const t=e2(),n=t2(),i=tn(409),a=5,o=Array.from({length:a},(f,d)=>{const m=d<3?(d-1)*10.5:i()*30-15,x=d<3?-20-d*5.5:i()*28-30;return{cx:m,cz:x,rx:14+i()*14,rz:11+i()*12,alt:4.2+i()*3.8,speed:.13+i()*.07,phase:i()*Math.PI*2,dir:d%2===0?1:-1,scale:.76+i()*.2}}),r=new yt(t,n,a);r.frustumCulled=!1,s.add(r);const l=3,c=Array.from({length:l},(f,d)=>{const m=d<2,x=m?ni.x+14:(d-2)*28,g=m?ni.y-140:-120-d*40;return{cx:x,cz:g,rx:22+i()*14,rz:18+i()*12,alt:10.5+i()*5.5,speed:.1+i()*.05,phase:i()*Math.PI*2,scale:.86+i()*.2}}),h=new yt(t,n,l);h.frustumCulled=!1,e.add(h);const u=new xt;return f=>{const d=we.uWind.value,m=we.uRain.value,x=ft(.21,.82,m)*ft(.19,.47,d),g=we.uTravel.value,p=Ii(-g.x*.22,44),_=Ii(-g.y*.22,44);for(let b=0;b<a;b++){const v=o[b],M=v.speed*(1+.35*d+.45*x),y=f*M*v.dir+v.phase,A=v.cx+Math.cos(y)*v.rx+Math.sin(y*2)*.16*v.rx,E=v.cz+Math.sin(y)*v.rz,S=(-Math.sin(y)*v.rx+Math.cos(y*2)*.32*v.rx)*v.dir,w=Math.cos(y)*v.rz*v.dir,L=b<3?A:Ii(A+p,64),F=b<3?E:Ii(E+_,64)-10,k=v.alt+Math.sin(f*.82+v.phase)*.68+x*2.4,B=Math.atan2(-w,S),W=(.24+.26*d)*v.dir*Math.cos(y)+.1*Math.sin(f*1.7+b),X=.08*Math.cos(f*1.1+v.phase)-.04*Math.sin(y*2),C=x>.75&&b>2?ft(.95,.75,x):1;u.position.set(L,k,F),u.rotation.set(X,B,W,"YXZ"),u.scale.setScalar(v.scale*C),u.updateMatrix(),r.setMatrixAt(b,u.matrix)}r.instanceMatrix.needsUpdate=!0;for(let b=0;b<l;b++){const v=c[b],M=f*v.speed*(1+.25*d)+v.phase,y=v.cx+Math.cos(M)*v.rx,A=v.cz+Math.sin(M)*v.rz,E=-Math.sin(M)*v.rx,S=Math.cos(M)*v.rz;u.position.set(y,v.alt+.85*Math.sin(f*.7+v.phase),A),u.rotation.set(.06*Math.cos(f*.9+b),Math.atan2(-S,E),.24,"YXZ"),u.scale.setScalar(v.scale),u.updateMatrix(),h.setMatrixAt(b,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function ha(s=!1){return Ze(`
    attribute vec4 aTint;
    varying vec4 vTint;
    varying float vId;
    void main(){
      vTint=aTint;
      vId=float(gl_InstanceID);
      vP=position;
      vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
      vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec4 vTint;
    varying float vId;
    void main(){
      vec3 d=normalize(vW-cameraPosition);
      vec3 n=normalize(vN);
      float dist=length(vW-cameraPosition);
      float diff=sat(dot(n,sun));
      vec3 amb=lighting(vec3(.25,.31,.39),vec3(.42,.52,.60),vec3(.07,.11,.18));
      vec3 col=vTint.rgb*(amb*(.68+.32*n.y)+sunColor()*(.45+.95*diff));
      // Wet glossy sheen near waterline + lightning catch.
      float wet=1.-smoothstep(-.1,.45,vP.y);
      col*=1.-.26*wet;
      col+=vec3(.55,.72,1.)*lightning()*(.24+.32*sat(n.y));
      // Warm maritime beacon lantern glow (brighter at dusk, night, and storms).
      if(vTint.a>.05){
        float pulse=${s?".42+.58*pow(.5+.5*sin(uTime*2.1+vId*2.3),2.2)":"1."};
        float boost=.65+1.45*uNight+.75*rainCover()+.55*duskLight();
        col+=vTint.rgb*vTint.a*pulse*boost*2.4;
      }
      float storm=tempest();
      float curtain=rainCover()*(rainVeil(d)-.5);
      float mist=1.-exp(-max(dist-12.,0.)*(.021+uRain*.048+storm*.028+.038*curtain-.008*starlight()));
      gl_FragColor=vec4(rollOff(mix(col,horizon(d),mist)),1.);
    }`)}function mu(){return Ze(`
    varying vec2 vUv;
    varying float vDist;
    void main(){
      vUv=uv*2.-1.;
      vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      vDist=length(vW-cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec2 vUv;
    varying float vDist;
    void main(){
      float r=length(vUv);
      if(r>1.||r<.28)discard;
      float ang=atan(vUv.y,vUv.x);
      float n=fb(vec2(ang*.45+uTime*.06,r*2.4-uTime*.18));
      float ring=gauss((r-.64+.11*(n-.5))*5.8)*smoothstep(.32,.78,n);
      float outer=gauss((r-.84+.08*sin(uTime*1.8+ang*3.))*8.)*smoothstep(.42,.82,n)*.55;
      float a=(ring+outer)*(.46+.28*uSea)*(1.-smoothstep(42.,78.,vDist));
      if(a<.01)discard;
      vec3 col=min(vec3(.95),haze()*1.25+.14+vec3(.2,.26,.36)*lightning());
      gl_FragColor=vec4(rollOff(col),sat(a));
    }`,{transparent:!0,depthWrite:!1,side:Qe})}function i2(){const s=[Ht(new Le(.56,.46,.32,16).translate(0,-.04,0),.68,.15,.12),Ht(new Le(.52,.56,.18,16).translate(0,.2,0),.91,.85,.74),Ht(new Le(.38,.5,.18,16).translate(0,.37,0),.68,.15,.12),Ht(new At(.54,.045,8,18).rotateX(Math.PI/2).translate(0,.02,0),.22,.2,.19),Ht(new Le(.24,.28,.07,12).translate(0,1.26,0),.26,.28,.3),Ht(new bn(.14,.22,12).translate(0,.98,0),.78,.6,.25),Ht(new Le(.11,.12,.22,12).translate(0,1.42,0),1,.66,.22,1.1),Ht(new bn(.16,.13,12).translate(0,1.59,0),.26,.34,.32)];for(let e=0;e<4;e++){const t=e*Math.PI/2+.35,n=new Le(.024,.032,.88,6).rotateZ(.14).rotateY(t).translate(Math.cos(t)*.29,.84,Math.sin(t)*.29);s.push(Ht(n,.34,.31,.29))}return ct(s)}function s2(){const s=new Le(.085,.115,2.05,8,5).rotateZ(Math.PI/2),e=s.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),a=e.getY(n),o=e.getZ(n);e.setXYZ(n,i,a+.04*Math.sin(i*1.8),o+.08*Math.sin(i*1.3))}const t=new Le(.03,.055,.38,6).rotateZ(.92).translate(.36,.09,.07);return ct([Ht(s,.45,.34,.24),Ht(t,.38,.29,.21)])}function a2(){const s=new qo([[0,-.42],[.24,-.42],[.3,-.24],[.33,0],[.3,.24],[.24,.42],[0,.42]].map(([n,i])=>new pe(n,i)),12).rotateZ(Math.PI/2),e=new At(.3,.02,6,14).rotateY(Math.PI/2).translate(-.21,0,0),t=new At(.3,.02,6,14).rotateY(Math.PI/2).translate(.21,0,0);return ct([Ht(s,.48,.32,.19),Ht(e,.18,.19,.21),Ht(t,.18,.19,.21)])}function o2(){const s=new st(.22,12,10),e=new At(.225,.018,6,14),t=new At(.225,.018,6,14).rotateY(Math.PI/2),n=new Le(.095,.095,.16,8).rotateZ(Math.PI/2).translate(.36,-.03,.14);return ct([Ht(s,.24,.64,.58,.12),Ht(e,.64,.54,.36),Ht(t,.64,.54,.36),Ht(n,.72,.56,.36)])}function r2(){return Ze(`
    varying vec2 vUv;
    varying float vDist;
    void main(){
      vUv=uv*2.-1.;
      vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      vDist=length(vW-cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec2 vUv;
    varying float vDist;
    void main(){
      float r=length(vUv);
      if(r>1.)discard;
      float n=fb(vUv*1.35+vec2(uTime*.03,-uTime*.02))+.38*fb(vUv*3.8);
      float mask=smoothstep(1.,.22,r)*smoothstep(.56,1.02,n);
      float a=mask*(.34+.22*uSea)*(1.-smoothstep(28.,68.,vDist));
      if(a<.01)discard;
      vec3 col=min(vec3(.96),haze()*1.28+.15+vec3(.2,.26,.36)*lightning());
      gl_FragColor=vec4(rollOff(col),sat(a));
    }`,{transparent:!0,depthWrite:!1,side:Qe})}function c2(){const s=(e,t,n,i,a,o)=>{const r=new bn(e,t,7,4),l=r.attributes.position;for(let c=0;c<l.count;c++){const h=l.getX(c),u=l.getY(c),f=l.getZ(c),d=.78+.3*Math.sin(h*2.1+u*1.4)+.22*Math.cos(f*2.4-u);l.setXYZ(c,h*d,u,f*d)}return r.rotateZ(o).translate(n,i,a)};return ct([Ht(s(2.1,5.2,0,1.7,0,.12),.26,.28,.31),Ht(s(1.4,3.1,1.9,.95,.7,-.22),.23,.25,.28),Ht(s(1.6,1.9,-1.7,.45,-.6,.18),.21,.24,.26)])}function l2(s,e){const n=tn(733),i=(y,A,E,S)=>{const w=[];for(;w.length<y;){const L=(n()-.5)*160,F=(n()-.5)*160;Math.hypot(L,F)<A||w.push({bx:L,bz:F,yaw:n()*Math.PI*2,scale:it(E,S,n()),bob:n()*6.283})}return w},a=[{bx:-5.2,bz:-28.5,yaw:.4,scale:1.02,bob:.3},{bx:25,bz:-20.5,yaw:2.1,scale:.96,bob:2.1},{bx:-58,bz:-60,yaw:1.1,scale:1,bob:3.6},{bx:54,bz:46,yaw:3.8,scale:.98,bob:4.4}],o=i(4,24,.75,1.05),r=i(2,28,.75,.92),l=i(5,22,.75,1),c=i(14,14,1.6,3.1),h=new yt(i2(),ha(!0),a.length),u=new mt(3.2,3.2).rotateX(-Math.PI/2),f=new yt(u,mu(),a.length),d=new yt(s2(),ha(),o.length),m=new yt(a2(),ha(),r.length),x=new yt(o2(),ha(!1),l.length),g=new yt(new mt(2.2,2.2).rotateX(-Math.PI/2),r2(),c.length);for(const y of[h,f,d,m,x,g])y.frustumCulled=!1,s.add(y);f.renderOrder=2,g.renderOrder=2;const p=[[-86,-74,1.15,.4],[106,-116,1.25,1.9],[-104,-218,1.45,2.7],[122,-204,1.3,.9],[-74,82,1.15,3.5],[86,68,1.2,5.1]],_=new yt(c2(),ha(),p.length),b=new yt(new mt(14,14).rotateX(-Math.PI/2),mu(),p.length);_.frustumCulled=!1,b.frustumCulled=!1,b.renderOrder=2;const v=new xt;p.forEach(([y,A,E,S],w)=>{v.position.set(y,-.4,A),v.rotation.set(0,S,0),v.scale.setScalar(E),v.updateMatrix(),_.setMatrixAt(w,v.matrix),v.position.set(y,-.96,A),v.scale.setScalar(E),v.updateMatrix(),b.setMatrixAt(w,v.matrix)}),_.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,e.add(_,b);const M=(y,A,E,S,w,L,F,k,B)=>{for(let X=0;X<A.length;X++){const C=A[X],D=Ii(C.bx-w,160),H=Ii(C.bz-L,160),Z=Math.hypot(D,H),Q=ft(10.5,16,Z),se=(1-ft(58,76,Z))*Q,ue=w+D,ve=L+H;if(se<.01||Ls(ue,ve,34)){v.position.set(0,-50,0),v.scale.setScalar(0),v.updateMatrix(),y.setMatrixAt(X,v.matrix),B?.setMatrixAt(X,v.matrix);continue}const de=Jn(D,H,w,L,E,S),te=Jn(D+.75,H,w,L,E,S),G=Jn(D,H+.75,w,L,E,S),ie=(te-de)/.75,re=(G-de)/.75,V=.04*Math.sin(E*1.9+C.bob);v.position.set(D,de+F+V,H),v.rotation.set(Math.atan(re)*k+.05*Math.sin(E*1.6+C.bob),C.yaw+.08*Math.sin(E*.5+C.bob),-Math.atan(ie)*k+.05*Math.cos(E*1.4+C.bob),"YXZ"),v.scale.setScalar(C.scale*se),v.updateMatrix(),y.setMatrixAt(X,v.matrix),B&&(v.position.set(D,de+.04,H),v.rotation.set(Math.atan(re)*.7,C.yaw,-Math.atan(ie)*.7,"YXZ"),v.scale.setScalar(C.scale*se),v.updateMatrix(),B.setMatrixAt(X,v.matrix))}y.instanceMatrix.needsUpdate=!0,B&&(B.instanceMatrix.needsUpdate=!0)};return y=>{const A=we.uSea.value,E=we.uTravel.value.x,S=we.uTravel.value.y;M(h,a,y,A,E,S,.02,.72,f),M(d,o,y,A,E,S,-.05,.92),M(m,r,y,A,E,S,-.09,.85),M(x,l,y,A,E,S,-.03,.9),M(g,c,y,A,E,S,.03,.95)}}const Xr=new ze,jr=new I,ua=new I;function Sl(){Xr.copy(we.uInv.value).invert(),jr.set(-4.91,0,0).applyMatrix4(Xr),ua.set(-1,0,0).transformDirection(Xr);const s=Math.hypot(ua.x,ua.z)||1,e=ua.x/s,t=ua.z/s;return{bowX:jr.x,bowZ:jr.z,fx:e,fz:t,rx:-t,rz:e}}function h2(s,e,t,n,i,a,o=5.8,r=3.1){const l=s*t+e*n,c=s*i+e*a,h=l-.35,u=Math.hypot(h/o,c/r);if(u<1&&u>1e-4){const f=1.06/u,d=.35+h*f,m=c*f;return[d*t+m*i,d*n+m*a]}return[s,e]}function u2(){const s=new mt(1,1,12,16),e=s.attributes.position;for(let a=0;a<e.count;a++){const o=s.attributes.uv.getY(a),r=s.attributes.uv.getX(a)*Math.PI*2,l=Math.sqrt(Math.max(0,1-(2*o-1)**2))*(.35+.85*o)+.1*(1-o);e.setXYZ(a,o*.68-.32,Math.cos(r)*l*.12,Math.sin(r)*l*.078)}const t=[s],n=a=>{const o=new ht;o.setAttribute("position",new We(a.flat(),3));const r=[];for(let l=2;l<a.length;l++)r.push(0,l-1,l);t.push(o.setIndex(r))};n([[-.28,0,0],[-.47,.14,0],[-.54,.12,0],[-.43,0,0],[-.54,-.12,0],[-.47,-.14,0]]),n([[.16,.075,0],[.02,.17,0],[-.17,.12,0],[-.22,.04,0]]);for(const a of[-1,1])n([[.14,-.02,a*.055],[.02,-.06,a*.14],[-.08,-.045,a*.135],[-.04,-.015,a*.05]]);const i=ct(t.map(a=>{const o=a.index?a.toNonIndexed():a;return o.attributes.uv&&o.deleteAttribute("uv"),o.attributes.normal||o.computeVertexNormals(),o}));return i.computeVertexNormals(),i}function f2(s){const t=tn(619),n=[{cx:-3.6,cz:5.1,rx:2.1,rz:.78,speed:.44,dir:1,palette:0,count:20,phase:.6},{cx:11.6,cz:-1.8,rx:2.4,rz:1.35,speed:.38,dir:-1,palette:1,count:18,phase:2.4},{cx:-10.8,cz:-5.6,rx:2.7,rz:1.45,speed:.34,dir:1,palette:2,count:16,phase:4.2}],i=[];n.forEach((h,u)=>{for(let f=0;f<h.count;f++)i.push({school:u,lag:f*.145+(t()-.5)*.07,lat:(t()-.5)*1.05,depthOff:(t()-.5)*.022,scale:.44+t()*.22,phase:t(),bio:t()})});const a=u2(),o=new Float32Array(i.length*4);i.forEach((h,u)=>{o[u*4]=n[h.school].palette,o[u*4+1]=h.phase,o[u*4+2]=h.scale,o[u*4+3]=h.bio}),a.setAttribute("aFish",new ti(o,4));const r=Ze(`
    attribute vec4 aFish;
    varying vec4 vFish;
    varying vec3 vLocal;
    varying float vDist;
    void main(){
      vFish=aFish;
      vLocal=position;
      vec3 p=position;
      float tail=pow(clamp((.28-p.x)/.82,0.,1.),1.45);
      p.z+=tail*.17*sin(uTime*(10.5+2.6*aFish.z)+aFish.y*6.283-p.x*7.4);
      mat4 world=modelMatrix*instanceMatrix;
      vW=(world*vec4(p,1.)).xyz;
      vP=(uInv*vec4(vW,1.)).xyz;
      vN=normalize(mat3(world)*normal);
      vDist=length(vW-cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec4 vFish;
    varying vec3 vLocal;
    varying float vDist;
    void main(){
      // Never clip inside the glass bottle volume.
      if(vP.x>mouthX-.28 && vP.x<4.38 && length(vP.yz)<radius(clamp(vP.x,mouthX,4.105))+.24)discard;
      float fade=1.-smoothstep(26.,48.,vDist);
      if(fade<.01)discard;
      vec3 V=normalize(cameraPosition-vW);
      vec3 N=normalize(vN);
      if(dot(N,V)<0.)N=-N;
      float pal=vFish.x;
      float back=smoothstep(-.05,.09,vLocal.y);
      // School 0: silver-blue mackerel; School 1: sea-green & warm gold; School 2: pale silver-cyan & amber
      vec3 dorsal0=vec3(.09,.36,.58),flank0=vec3(.78,.91,.98);
      vec3 dorsal1=vec3(.08,.48,.44),flank1=vec3(.96,.80,.42);
      vec3 dorsal2=vec3(.14,.42,.64),flank2=vec3(.88,.94,.86);
      vec3 dorsal=pal<.5?dorsal0:(pal<1.5?dorsal1:dorsal2);
      vec3 flank=pal<.5?flank0:(pal<1.5?flank1:flank2);
      vec3 col=mix(flank,dorsal,back);
      float stripe=gauss((vLocal.y-.015)*28.);
      col=mix(col,pal<1.5&&pal>.5?vec3(1.,.78,.28):vec3(.65,.94,1.),stripe*.42);
      // Shimmering fine scale glint & sun catch
      float scales=.86+.26*grain(vLocal.xy*24.+vFish.y*11.);
      float irid=pow(1.-sat(dot(N,V)),2.1);
      vec3 H=normalize(V+sun);
      float spec=pow(sat(dot(N,H)),28.)*(1.-.7*rainCover());
      vec3 dayTint=lighting(vec3(1.06,.88,.72),vec3(1.08,1.08,1.04),vec3(.24,.38,.56));
      col=col*scales*dayTint*(.56+.44*sat(dot(N,sun)+.35));
      col+=mix(vec3(.32,.80,.92),vec3(1.,.86,.48),step(.5,pal)*step(pal,1.5))*irid*.46*(1.-.65*uNight);
      col+=sunColor()*spec*.95;
      // Refracted shallow-sea optical veil so fish sit naturally inside clear surface water
      vec3 shallow=lighting(vec3(.04,.34,.38),vec3(.06,.60,.68),vec3(.02,.15,.24));
      col=mix(col,shallow,.22+.18*irid);
      // Soft cyan-aquamarine night bioluminescence
      float bioPulse=.58+.42*sin(uTime*2.6+vFish.w*6.283+vLocal.x*5.);
      col+=vec3(.12,.86,1.)*uNight*bioPulse*(.72+.55*irid);
      float storm=tempest();
      float mist=1.-exp(-max(vDist-12.,0.)*(.021+uRain*.048+storm*.028));
      col=mix(col,horizon(-V),mist);
      float alpha=(.78+.14*(1.-irid))*fade*(1.-.28*storm);
      gl_FragColor=vec4(rollOff(col),sat(alpha));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),l=new yt(a,r,i.length);l.frustumCulled=!1,l.renderOrder=2,s.add(l);const c=new xt;return h=>{const u=we.uSea.value,f=we.uTravel.value.x,d=we.uTravel.value.y,{fx:m,fz:x,rx:g,rz:p}=Sl(),_=.6;for(let b=0;b<i.length;b++){const v=i[b],M=n[v.school],y=h*M.speed*M.dir+M.phase-v.lag,A=M.cx+Math.cos(y)*M.rx+Math.sin(y*2)*.22*M.rx,E=M.cz+Math.sin(y)*M.rz,S=(-Math.sin(y)*M.rx+Math.cos(y*2)*.44*M.rx)*M.dir,w=Math.cos(y)*M.rz*M.dir,L=Math.hypot(S,w)||1,F=-w/L,k=S/L,B=v.lat+.16*Math.sin(h*1.3+v.phase*6.283);let W=Ii(A+F*B-f,76),X=Ii(E+k*B-d,76);[W,X]=h2(W,X,m,x,g,p,5.8,3);const C=Math.hypot(W,X),D=1-ft(30,44,C);if(D<.01||Ls(f+W,d+X,12)){c.position.set(0,-50,0),c.scale.setScalar(0),c.updateMatrix(),l.setMatrixAt(b,c.matrix);continue}const H=Jn(W,X,f,d,h,u),Z=Jn(W+_,X,f,d,h,u),Q=Jn(W,X+_,f,d,h,u),se=(Z-H)/_,ue=(Q-H)/_,ve=Math.atan2(-w,S),de=v.scale*D;c.position.set(W,H+.062+v.depthOff+.014*Math.sin(h*2.2+v.phase*6.28),X),c.rotation.set(Math.atan(ue)*.7,ve,-Math.atan(se)*.7,"YXZ"),c.scale.set(de,de*.72,de),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}l.instanceMatrix.needsUpdate=!0}}function d2(){const s=new mt(1,1,20,28),e=s.attributes.position;for(let a=0;a<e.count;a++){const o=s.attributes.uv.getY(a),r=s.attributes.uv.getX(a)*Math.PI*2,l=-1.12+o*2.2;let c,h,u;if(o<.87){const f=o/.87,d=Math.pow(Math.sin(Math.max(0,Math.min(1,f))*Math.PI),.76),m=Math.exp(-(((o-.78)/.075)**2))*.055;c=.042+.245*d+m,h=.038+.215*d,u=.05*Math.sin(f*Math.PI)-.03*(1-f)}else{const f=(o-.87)/.13;c=.058*(1-.78*f*f),h=.054*(1-.8*f*f),u=-.045-.02*f}e.setXYZ(a,l,u+Math.cos(r)*c,Math.sin(r)*h)}const t=[],n=(a,o)=>{const r=a.index?a.toNonIndexed():a;r.attributes.uv&&r.deleteAttribute("uv"),r.computeVertexNormals();const l=r.attributes.position.count;r.setAttribute("aPart",new We(new Float32Array(l).fill(o),1)),t.push(r)};n(s,0),((a,o,r)=>{const l=new jo;l.moveTo(a[0][0],a[0][1]);for(let h=1;h<a.length;h++)l.lineTo(a[h][0],a[h][1]);l.closePath();const c=new ka(l,{depth:o,bevelEnabled:!0,bevelThickness:o*.45,bevelSize:o*.35,bevelSegments:2});return c.translate(0,0,-o*.5),n(c,r),c})([[.16,.18,0],[-.04,.34,0],[-.24,.47,0],[-.2,.31,0],[-.28,.16,0]],.026,1);for(const a of[-1,1]){const o=new mt(1,1,6,8),r=o.attributes.position;for(let l=0;l<r.count;l++){const c=o.attributes.uv.getY(l),h=o.attributes.uv.getX(l)-.5,u=.21*(1-.74*c*c)+.03*(1-c),f=-.22*c-.07*c*c;r.setXYZ(l,.3+f+h*u,-.12-.17*c,a*(.13+.24*c))}n(o,1)}for(const a of[-1,1]){const o=new mt(1,1,6,10),r=o.attributes.position;for(let l=0;l<r.count;l++){const c=o.attributes.uv.getY(l),h=o.attributes.uv.getX(l)-.5,u=.27*(1-.74*c*c)+.04*(1-c),f=-.15*c-.11*c*c,d=.03*c*c;r.setXYZ(l,-1.06+f+h*u,-.015+d,a*(.015+.4*c))}n(o,1)}return ct(t)}function Af(s="vec3(.96,.98,1.)"){return Ze(`
    attribute vec4 aRing;
    varying vec2 vUv;
    varying float vAge;
    varying float vDist;
    void main(){
      vUv=uv*2.-1.;
      vAge=aRing.x;
      vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      vDist=length(vW-cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec2 vUv;
    varying float vAge;
    varying float vDist;
    void main(){
      if(vAge<=0.||vAge>=1.)discard;
      float r=length(vUv);
      if(r>1.)discard;
      float ang=atan(vUv.y,vUv.x);
      float n=fb(vec2(ang*.55+uTime*.12,r*2.6-vAge*1.8));
      float rMain=.25+.68*vAge;
      float ring=gauss((r-rMain+.09*(n-.5))*7.5)*smoothstep(.26,.74,n);
      float inner=gauss((r-rMain*.62)*9.)*(1.-vAge)*smoothstep(.35,.82,n)*.7;
      float burst=exp(-r*r*9.)*pow(1.-vAge,2.2)*.65;
      float env=smoothstep(0.,.08,vAge)*pow(1.-vAge,1.35);
      float a=(ring+inner+burst)*env*(1.-smoothstep(45.,90.,vDist));
      if(a<.01)discard;
      vec3 col=min(${s},haze()*1.28+.18+vec3(.2,.26,.36)*lightning());
      gl_FragColor=vec4(rollOff(col),sat(a*.88));
    }`,{transparent:!0,depthWrite:!1,side:Qe})}function p2(s){const n=d2(),i=new Float32Array([0,2.1,4.2]);n.setAttribute("aPhase",new ti(i,1));const a=Ze(`
    attribute float aPart;
    attribute float aPhase;
    varying float vPart;
    varying vec3 vLocal;
    void main(){
      vPart=aPart;
      vLocal=position;
      vec3 p=position;
      // Graceful vertical peduncle & fluke beat plus natural leaping spine arch
      float tail=pow(clamp((.12-p.x)/1.58,0.,1.),1.55);
      p.y+=tail*.22*sin(uTime*8.4+aPhase-p.x*1.6);
      p.y-=.065*p.x*p.x;
      mat4 world=modelMatrix*instanceMatrix;
      vW=(world*vec4(p,1.)).xyz;
      vN=normalize(mat3(world)*normal);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,Ha+`
    varying float vPart;
    varying vec3 vLocal;
    void main(){
      // Cleanly slice submerged body at the real wave surface
      if(vW.y<sea(vW.xz)-.04)discard;
      vec3 V=normalize(cameraPosition-vW);
      vec3 N=normalize(vN);
      if(dot(N,V)<0.)N=-N;
      vec3 R=reflect(-V,N);
      // Countershaded pelagic grey-blue back, cool slate flank, creamy silver belly
      float dorsal=smoothstep(-.12,.14,vLocal.y+.03*sin(vLocal.x*2.4));
      vec3 belly=vec3(.78,.83,.86);
      vec3 flank=vec3(.38,.49,.58);
      vec3 back=vec3(.14,.23,.34);
      vec3 skin=mix(belly,mix(flank,back,smoothstep(.25,.78,dorsal)),smoothstep(.04,.55,dorsal));
      if(vPart>.5)skin=mix(back,vec3(.10,.16,.24),.55);
      float diff=sat(dot(N,sun));
      vec3 amb=lighting(vec3(.28,.36,.46),vec3(.45,.56,.66),vec3(.08,.13,.22));
      vec3 col=skin*(amb*(.72+.28*N.y)+sunColor()*(.42+1.05*diff));
      // Glossy wet marine skin reflection & sunlit rim
      float fres=pow(1.-sat(dot(N,V)),3.2);
      vec3 env=skyLight(vec3(R.x,abs(R.y),R.z));
      col=mix(col,env,.16+.54*fres);
      col+=sunColor()*pow(sat(dot(R,sun)),68.)*1.15*(1.-.75*rainCover());
      col+=vec3(.6,.76,1.)*lightning()*(.25+.4*fres);
      float dist=length(vW-cameraPosition);
      float storm=tempest();
      float mist=1.-exp(-max(dist-12.,0.)*(.021+uRain*.048+storm*.028));
      gl_FragColor=vec4(rollOff(mix(col,horizon(-V),mist)),1.);
    }`,{side:Qe}),o=new yt(n,a,3);o.frustumCulled=!1,s.add(o);const r=new mt(6.8,6.8).rotateX(-Math.PI/2),l=new Float32Array(24),c=new ti(l,4);r.setAttribute("aRing",c);const h=new yt(r,Af(),6);h.frustumCulled=!1,h.renderOrder=2,s.add(h);const u=Array.from({length:6},()=>new pt(0,-50,0,-1)),f=52,d=6*f,m=tn(821),x=new Float32Array(d*3),g=new Float32Array(d*4);for(let ue=0;ue<6;ue++)for(let ve=0;ve<f;ve++){const de=ue*f+ve;x[de*3]=ue,x[de*3+1]=m(),x[de*3+2]=m(),g[de*4]=m(),g[de*4+1]=m(),g[de*4+2]=m(),g[de*4+3]=ue%2}const p=new ht;p.setAttribute("position",new bt(x,3)),p.setAttribute("aMeta",new bt(g,4));const _=Ze(`
    attribute vec4 aMeta;
    uniform vec4 uDolphinSplash[6];
    varying float vAlpha;
    void main(){
      int idx=int(position.x+.5);
      vec4 ev=uDolphinSplash[0];
      for(int k=1;k<6;k++){if(k==idx)ev=uDolphinSplash[k];}
      float age=ev.w-aMeta.y*.16;
      if(age<=0.||age>1.05){
        vAlpha=0.;
        gl_Position=vec4(2.,2.,2.,1.);
        gl_PointSize=0.;
        return;
      }
      float ang=position.y*6.28318;
      float rSpd=(1.1+2.5*aMeta.x)*(1.+.25*aMeta.w);
      float vy=(2.9+3.0*position.z)*(1.+.24*aMeta.w);
      vec3 w=vec3(
        ev.x+cos(ang)*rSpd*age,
        ev.z+vy*age-4.8*age*age,
        ev.y+sin(ang)*rSpd*age
      );
      float dist=length(w-cameraPosition);
      vAlpha=smoothstep(0.,.05,age)*(1.-smoothstep(.46,1.04,age))*(1.-smoothstep(45.,92.,dist));
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      gl_PointSize=(2.8+aMeta.z*4.2)*uSize.y/720.*clamp(18./max(dist,4.),.55,1.8);
    }`,`
    varying float vAlpha;
    void main(){
      if(vAlpha<.01)discard;
      float d=length(gl_PointCoord-.5);
      if(d>.5)discard;
      float soft=1.-smoothstep(.12,.5,d);
      vec3 col=mix(vec3(.98,.97,.92),vec3(.56,.76,.96),uNight);
      col+=vec3(.22,.28,.38)*lightning();
      gl_FragColor=vec4(rollOff(col),vAlpha*soft*.86);
    }`,{uniforms:{...we,uDolphinSplash:{value:u}},transparent:!0,depthWrite:!1}),b=new Pa(p,_);b.frustumCulled=!1,b.renderOrder=3,s.add(b);const v=[{delay:0,lat:0,along:0,scale:1.06,bank:.12},{delay:.34,lat:-1.75,along:-1.25,scale:.95,bank:-.1},{delay:.66,lat:1.65,along:-2.15,scale:.88,bank:.15}],M=9.5,y=1.95,A=9.4,E=3.45,S=-1.15,w=.092,L=.908,F=new xt;let k=-1,B=!1,W=0,X=0,C=1,D=0,H=0,Z=1,Q=0,se=0;return ue=>{const ve=we.uSea.value,de=we.uTravel.value.x,te=we.uTravel.value.y,G=ue+7.7,ie=Math.floor(G/M),re=G-ie*M;if(ie!==k){k=ie;const{fx:T,fz:U,rx:q,rz:j}=Sl(),K=ft(1.5,5.5,Math.abs(we.uSpeed.value)),oe=ie%2===1,le=it(oe?-7.6:13.4,oe?16.5:14.2,K),ne=it(oe?-13.8:-10.8,oe?9.2:-9,K);W=T*le+q*ne,X=U*le+j*ne;const xe=oe?1:-1,Ae=T*.92+q*(.38*xe),N=U*.92+j*(.38*xe),R=Math.hypot(Ae,N)||1;C=Ae/R,D=N/R,H=-D,Z=C,Q=de,se=te;const $=de+W,ae=te+X;B=Ls($,ae,19)||Ls($+C*5,ae+D*5,16)||Ls($-C*5,ae-D*5,16)}const V=re<y+2.7&&!B;if(o.visible=V,h.visible=V,b.visible=V,!V)return;const z=de-Q,O=te-se;for(let T=0;T<3;T++){const U=v[T],q=re-U.delay,j=q/y,K=W+C*U.along+H*U.lat-z*.65,oe=X+D*U.along+Z*U.lat-O*.65;if(j>=0&&j<=1){const ne=(j-.5)*A,xe=K+C*ne,Ae=oe+D*ne,N=Jn(xe,Ae,de,te,ue,ve),R=S+4*j*(1-j)*E,$=4*(1-2*j)*E,ae=Math.atan2($,A),me=Math.atan2(-D,C);F.position.set(xe,N+R,Ae),F.rotation.set(0,me,ae,"YXZ"),F.rotateX(U.bank*Math.sin(j*Math.PI)),F.scale.setScalar(U.scale)}else F.position.set(0,-50,0),F.scale.setScalar(0);F.updateMatrix(),o.setMatrixAt(T,F.matrix);const le=[[T*2,w],[T*2+1,L]];for(const[ne,xe]of le){const Ae=q-xe*y,N=(xe-.5)*A,R=W+C*(U.along+N)+H*U.lat-z,$=X+D*(U.along+N)+Z*U.lat-O,ae=Jn(R,$,de,te,ue,ve);if(Ae>=0&&Ae<1.85){const me=Ae/1.85;l[ne*4]=me,F.position.set(R,ae+.05,$),F.rotation.set(0,T*1.7+ne,0),F.scale.setScalar(.82+me*.42),F.updateMatrix(),h.setMatrixAt(ne,F.matrix),u[ne].set(R,$,ae,Ae)}else l[ne*4]=-1,F.position.set(0,-50,0),F.scale.setScalar(0),F.updateMatrix(),h.setMatrixAt(ne,F.matrix),u[ne].set(0,-50,0,-1)}}o.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0}}function m2(){const s=new mt(1,1,10,14),e=s.attributes.position;for(let o=0;o<e.count;o++){const r=s.attributes.uv.getY(o),l=s.attributes.uv.getX(o)*Math.PI*2,c=Math.sqrt(Math.max(0,1-(2*r-1)**2))*(.34+.84*r)+.1*(1-r);e.setXYZ(o,r*.76-.38,Math.cos(l)*c*.1,Math.sin(l)*c*.078)}const t=[],n=(o,r)=>{const l=o.index?o.toNonIndexed():o;l.attributes.uv&&l.deleteAttribute("uv"),l.computeVertexNormals();const c=l.attributes.position.count;l.setAttribute("aPart",new We(new Float32Array(c).fill(r),1)),t.push(l)};n(s,0);const i=new ht,a=[-.34,0,0,-.56,.14,0,-.62,.11,0,-.48,0,0,-.65,-.18,0,-.58,-.21,0];i.setAttribute("position",new We(a,3)),i.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]),n(i,0);for(const o of[-1,1]){const r=new mt(1,1,5,10),l=r.attributes.position;for(let u=0;u<l.count;u++){const f=r.attributes.uv.getY(u),d=r.attributes.uv.getX(u)-.5,m=.23*(1-.66*f*f)+.042*(1-f),x=-.22*f-.07*f*f,g=.065*f+.028*Math.sin(f*Math.PI);l.setXYZ(u,.18+x+d*m,.018+g,o*(.05+.56*f))}n(r,1);const c=new mt(1,1,3,5),h=c.attributes.position;for(let u=0;u<h.count;u++){const f=c.attributes.uv.getY(u),d=c.attributes.uv.getX(u)-.5,m=.105*(1-.7*f*f);h.setXYZ(u,-.15-.09*f+d*m,-.018+.02*f,o*(.035+.2*f))}n(c,1)}return ct(t)}function g2(s){const t=m2(),n=Ze(`
    attribute float aPart;
    varying float vPart;
    varying vec3 vLocal;
    varying float vDist;
    void main(){
      vPart=aPart;
      vLocal=position;
      vec3 p=position;
      float id=float(gl_InstanceID);
      if(aPart>.5){
        float span=abs(p.z);
        p.y+=span*.14*sin(uTime*32.+id*2.9);
      }else{
        float tail=pow(clamp((.08-p.x)/.56,0.,1.),1.5);
        p.z+=tail*.085*sin(uTime*26.+id*3.7);
      }
      mat4 world=modelMatrix*instanceMatrix;
      vW=(world*vec4(p,1.)).xyz;
      vN=normalize(mat3(world)*normal);
      vDist=length(vW-cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying float vPart;
    varying vec3 vLocal;
    varying float vDist;
    void main(){
      vec3 V=normalize(cameraPosition-vW);
      vec3 N=normalize(vN);
      if(dot(N,V)<0.)N=-N;
      vec3 R=reflect(-V,N);
      float fres=pow(1.-sat(dot(N,V)),2.2);
      float spec=pow(sat(dot(R,sun)),46.)*(1.-.7*rainCover());
      vec3 amb=lighting(vec3(.34,.42,.52),vec3(.52,.64,.74),vec3(.12,.18,.30));
      vec3 col;
      float alpha=1.;
      if(vPart>.5){
        // Translucent iridescent pearl-silver pectoral glider wings with crisp leading edge & fin ribs
        float ribs=.80+.20*sin(abs(vLocal.z)*72.+vLocal.x*18.);
        float edge=smoothstep(.04,.16,vLocal.x+.12*abs(vLocal.z));
        col=mix(vec3(.76,.91,.99),vec3(1.,1.,1.),fres*.55+edge*.45)*ribs*(amb*.95+sunColor()*.95+.22);
        col+=sunColor()*spec*1.45+vec3(.20,.78,.96)*uNight*.55;
        alpha=(.70+.24*fres+.12*edge)*(1.-smoothstep(.54,.63,abs(vLocal.z))*.40);
      }else{
        // Metallic cobalt-blue dorsal ridge & bright gleaming silver flank
        float back=smoothstep(-.025,.065,vLocal.y);
        vec3 bodyCol=mix(vec3(.95,.98,1.),vec3(.12,.34,.62),back);
        col=bodyCol*(amb*(.78+.28*N.y)+sunColor()*(.52+1.05*sat(dot(N,sun))));
        col+=sunColor()*spec*1.35+vec3(.24,.82,1.)*uNight*.38*fres;
      }
      float storm=tempest();
      float mist=1.-exp(-max(vDist-12.,0.)*(.021+uRain*.048+storm*.028));
      gl_FragColor=vec4(rollOff(mix(col,horizon(-V),mist)),sat(alpha));
    }`,{transparent:!0,depthWrite:!1,side:Qe}),i=new yt(t,n,5);i.frustumCulled=!1,i.renderOrder=3,s.add(i);const a=new mt(3.4,3.4).rotateX(-Math.PI/2),o=new Float32Array(20),r=new ti(o,4);a.setAttribute("aRing",r);const l=new yt(a,Af("vec3(.95,.98,1.)"),5);l.frustumCulled=!1,l.renderOrder=2,s.add(l);const c=Array.from({length:5},()=>({active:!1,age:0,delay:0,dur:1.5,startWX:0,startWZ:0,vx:0,vz:0,peak:1,side:1,scale:1,splashAge:-1,splashWX:0,splashWZ:0})),h=tn(947),u=new xt;let f=-1,d=8.5;return m=>{const x=f<0?0:Nt(m-f,0,.1);f=m;const g=we.uSpeed.value,p=Math.abs(g),_=we.uSea.value,b=we.uTravel.value.x,v=we.uTravel.value.y;if(p>3.6){if(d-=x,d<=0){const{bowX:A,bowZ:E,fx:S,fz:w,rx:L,rz:F}=Sl(),k=g>=0?1:-1,B=S*k,W=w*k,X=L*k,C=F*k,D=k>0?A:-A*.85,H=k>0?E:-E*.85,Z=1+Math.floor(h()*2),Q=h()<.5?-1:1,se=p*.85+2;let ue=0;for(let ve=0;ve<5;ve++){const de=c[ve];if(ve>=Z||de.active)continue;const te=Q,G=7.8+h()*4.5,ie=5.2+ve*1.4+h()*2.2,re=b+D+B*ie+X*te*G,V=v+H+W*ie+C*te*G;if(Ls(re,V,42))continue;const z=(2.2+h()*1.4)*te,O=B*(se+h()*1)+X*z,T=W*(se+h()*1)+C*z;de.active=!0,de.age=0,de.delay=ve*.14+h()*.08,de.dur=1.25+h()*.32,de.startWX=re,de.startWZ=V,de.vx=O,de.vz=T,de.peak=.55+h()*.28,de.side=te,de.scale=.62+h()*.16,de.splashAge=-1,ue++}d=ue>0?16+h()*9:4.5}}else d=Math.min(d,8.5);let M=!1,y=!1;for(let A=0;A<5;A++){const E=c[A];if(E.active){E.age+=x;const S=E.age-E.delay;if(S>=0&&S<=E.dur){M=!0;const w=S/E.dur,L=E.startWX+E.vx*S-b,F=E.startWZ+E.vz*S-v,k=Jn(L,F,b,v,m,_),B=Math.pow(Math.sin(w*Math.PI),.68),W=.08*Math.sin(w*Math.PI*3),X=k+.16+B*E.peak+W*Math.sin(w*Math.PI),C=.68*Math.pow(Math.max(.01,Math.sin(w*Math.PI)),-.32)*Math.cos(w*Math.PI)*Math.PI*E.peak/E.dur,D=Math.hypot(E.vx,E.vz)||1,H=Nt(Math.atan2(C,D),-.45,.48),Z=Math.atan2(-E.vz,E.vx);u.position.set(L,X,F),u.rotation.set(0,Z,H,"YXZ"),u.rotateX(E.side*.24*Math.sin(w*Math.PI)),u.scale.setScalar(E.scale),u.updateMatrix(),i.setMatrixAt(A,u.matrix)}else S>E.dur?(E.active=!1,E.splashWX=E.startWX+E.vx*E.dur,E.splashWZ=E.startWZ+E.vz*E.dur,E.splashAge=0,u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(A,u.matrix)):(u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(A,u.matrix))}else u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(A,u.matrix);if(E.splashAge>=0)if(E.splashAge+=x,E.splashAge<1.15){y=!0;const S=E.splashAge/1.15,w=E.splashWX-b,L=E.splashWZ-v,F=Jn(w,L,b,v,m,_);o[A*4]=S,u.position.set(w,F+.05,L),u.rotation.set(0,A*1.3,0),u.scale.setScalar(.75+S*.55),u.updateMatrix(),l.setMatrixAt(A,u.matrix)}else E.splashAge=-1,o[A*4]=-1,u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),l.setMatrixAt(A,u.matrix);else o[A*4]=-1}i.visible=M,l.visible=y,M&&(i.instanceMatrix.needsUpdate=!0),y&&(l.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}function v2(s){const i=new ht,a=[],o=[],r=[],l=.435,c=.29,h=.093,u=.023;for(let Q=0;Q<=64;Q++){const se=Q/64,ue=se*Math.PI,ve=l-Math.cos(ue)*c,de=Math.sin(ue)*h-.006;for(let te=0;te<=10;te++){const G=te/10,ie=(G-.35)*u,re=-Math.cos(ue)*ie*1.45,V=Math.sin(ue)*ie,z=ve+re,O=de+V,T=Math.cos(O);a.push(420*T*Math.sin(z),420*Math.sin(O),-420*T*Math.cos(z)),o.push(se,G)}}for(let Q=0;Q<64;Q++)for(let se=0;se<10;se++){const ue=Q*11+se,ve=ue+10+1;r.push(ue,ve,ue+1,ve,ve+1,ue+1)}i.setAttribute("position",new We(a,3)),i.setAttribute("uv",new We(o,2)),i.setIndex(r);const f={value:0},d=Ze(`
    varying vec2 vUv;
    void main(){
      vUv=uv;
      vW=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    uniform float uRainbow;
    varying vec2 vUv;
    void main(){
      if(uRainbow<.005)discard;
      vec3 d=normalize(vW-cameraPosition);
      // Primary spectral band centered around vUv.y in [0.16, 0.62]
      float t=clamp((vUv.y-.16)/.46,0.,1.);
      float primaryMask=smoothstep(.10,.24,vUv.y)*(1.-smoothstep(.54,.68,vUv.y));
      // Soft painterly 7-color spectrum (inner dusty violet -> indigo -> cerulean -> mint -> butter gold -> apricot -> warm coral-red)
      vec3 c0=vec3(.58,.46,.84); // violet
      vec3 c1=vec3(.36,.50,.88); // indigo
      vec3 c2=vec3(.30,.72,.92); // cerulean
      vec3 c3=vec3(.46,.84,.60); // sea-mint green
      vec3 c4=vec3(.96,.88,.44); // butter gold
      vec3 c5=vec3(.96,.64,.36); // warm apricot
      vec3 c6=vec3(.92,.42,.40); // soft coral red
      float s=t*6.;
      vec3 spec=s<1.?mix(c0,c1,s):
                s<2.?mix(c1,c2,s-1.):
                s<3.?mix(c2,c3,s-2.):
                s<4.?mix(c3,c4,s-3.):
                s<5.?mix(c4,c5,s-4.):
                     mix(c5,c6,s-5.);
      // Ultra-faint reversed secondary bow in outer halo vUv.y in [0.74, 0.96]
      float t2=1.-clamp((vUv.y-.74)/.22,0.,1.);
      float secMask=smoothstep(.70,.80,vUv.y)*(1.-smoothstep(.90,.99,vUv.y))*.20;
      float s2=t2*6.;
      vec3 spec2=s2<1.?mix(c0,c1,s2):s2<2.?mix(c1,c2,s2-1.):s2<3.?mix(c2,c3,s2-2.):
                 s2<4.?mix(c3,c4,s2-3.):s2<5.?mix(c4,c5,s2-4.):mix(c5,c6,s2-5.);
      vec3 col=primaryMask>=secMask?spec:spec2;
      // Blend gently with warm dusk light or clear daylight sky haze
      vec3 atm=horizon(d);
      col=mix(col,col*lighting(vec3(1.12,.92,.80),vec3(1.04,1.04,1.06),vec3(.4,.5,.7)),.55);
      col=mix(atm,col,.82);
      // Soft atmospheric cloud wisps & graceful horizon fade at both feet
      float wisp=.78+.22*fb(vec2(vUv.x*3.6-uCloud*.6,vUv.y*1.8));
      float feet=smoothstep(.008,.038,d.y)*smoothstep(0.,.12,vUv.x)*(1.-smoothstep(.88,1.,vUv.x));
      float a=(primaryMask+secMask)*uRainbow*feet*wisp*(.46-.18*rainCover())*(1.-uNight);
      if(a<.004)discard;
      gl_FragColor=vec4(rollOff(col),sat(a));
    }`,{uniforms:{...we,uRainbow:f},transparent:!0,depthWrite:!1,side:Qe}),m=new Ne(i,d);m.frustumCulled=!1,m.renderOrder=3,s.add(m);const x=2,g=new mt(1,1,12,2),p=new Float32Array(x*4),_=new ti(p,4);g.setAttribute("aMeteor",_);const b=Ze(`
    attribute vec4 aMeteor;
    varying vec2 vUv;
    varying vec4 vMeta;
    void main(){
      vUv=uv;
      vMeta=aMeteor;
      vec3 p=position;
      // Taper width gracefully from fine pinpoint at tail (uv.x=0) to luminous head (uv.x=1)
      float taper=mix(.18,1.,pow(uv.x,.65));
      p.y*=taper;
      vW=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec2 vUv;
    varying vec4 vMeta;
    void main(){
      if(vMeta.x<.005)discard;
      float along=vUv.x; // 0 = tail, 1 = leading head
      float across=abs(vUv.y*2.-1.);
      float core=exp(-across*across*9.5);
      float halo=exp(-across*across*2.2)*.46;
      float trail=pow(along,2.05)*(1.-smoothstep(.95,1.,along)*.12);
      // Sparkling diamond pinpoint at leading tip
      float tipDist=length(vec2((along-.95)*11.,(vUv.y-.5)*2.4));
      float tip=exp(-tipDist*tipDist*3.8)*1.85;
      float shimmer=.84+.16*sin(along*34.-uTime*18.+vMeta.z*6.283);
      vec3 tailCol=vec3(1.,.82,.50);   // warm gold ember tail
      vec3 midCol=vec3(.90,.95,1.);    // silver-blue streak
      vec3 headCol=vec3(1.,.99,.96);   // crisp white-silver star head
      vec3 col=mix(tailCol,midCol,smoothstep(.12,.68,along));
      col=mix(col,headCol,smoothstep(.74,.96,along));
      float intensity=((core+halo)*trail*shimmer+tip)*vMeta.x*vMeta.y;
      if(intensity<.008)discard;
      gl_FragColor=vec4(col*intensity*2.15,sat(intensity*1.2));
    }`,{transparent:!0,depthWrite:!1,blending:bi,side:Qe}),v=new yt(g,b,x);v.frustumCulled=!1,v.renderOrder=3,s.add(v);const M=Array.from({length:x},()=>({active:!1,age:0,dur:1.3,az0:.3,el0:.095,dAz:.22,dEl:-.05,len:56,wid:1.35,seed:0})),y=tn(1031),A=new xt,E=new I,S=new I,w=new I,L=new I,F=new I,k=new I,B=new ze,W=(Q,se,ue,ve)=>{const de=Math.cos(se);return ve.set(ue*de*Math.sin(Q),ue*Math.sin(se),-ue*de*Math.cos(Q))};let X=-1,C=0,D=0,H=1.2,Z=0;return Q=>{const se=X<0?0:Nt(Q-X,0,.1);X=Q;const ue=we.uRain.value,ve=we.uNight.value,de=we.uClear.value;ue>.35?C=Math.min(1,C+se*.55):C>0&&(C=Math.max(0,C-se*.032));const te=C>.18&&ue<.44&&ve<.48?ft(.44,.12,ue)*ft(.18,.42,C)*ft(.48,.12,ve):0;D=it(D,te,1-Math.exp(-se*(te>D?1.35:.65)));const G=de>.68&&ue<.08&&ve<.25?.24*ft(.68,.95,de)*ft(.25,.05,ve)*(.45+.55*Math.sin(Q*.12+.6)):0,ie=Math.max(D,G);f.value=ie,m.visible=ie>.005;const re=ft(.35,.65,ve)*(1-.68*ft(.21,.82,ue));if(ve>.35){if(H-=se,H<=0){const O=M.find(T=>!T.active);if(O){Z++;const T=Z%5!==0,U=T?-.12+y()*.58:y()*Math.PI*2,q=T?.084+y()*.032:.085+y()*.09,j=U>.2?-1:1;O.active=!0,O.age=0,O.dur=1.25+y()*.45,O.az0=U,O.el0=q,O.dAz=j*(.22+y()*.16),O.dEl=-(.046+y()*.032),O.len=72+y()*34,O.wid=3.6+y()*1.2,O.seed=y()}H=2.8+y()*3}}else H=Math.min(H,1.2);let V=!1;const z=440;for(let O=0;O<x;O++){const T=M[O];if(T.active){T.age+=se;const U=T.age/T.dur;if(U>=1||re<.01){T.active=!1,p[O*4]=0,A.position.set(0,-500,0),A.scale.setScalar(0),A.updateMatrix(),v.setMatrixAt(O,A.matrix);continue}V=!0;const q=Math.pow(U,.88),j=T.az0+T.dAz*q,K=T.el0+T.dEl*q;W(j,K,z,E),W(j+T.dAz*.05,K+T.dEl*.05,z,S).sub(E).normalize(),w.copy(E).negate().normalize(),L.crossVectors(w,S).normalize(),w.crossVectors(S,L).normalize();const oe=T.len*(.45+.55*ft(0,.28,U))*(1-.25*ft(.72,1,U));E.addScaledVector(S,-oe*.42),F.copy(S).multiplyScalar(oe),k.copy(L).multiplyScalar(T.wid),B.makeBasis(F,k,w),B.setPosition(E),v.setMatrixAt(O,B);const le=ft(0,.16,U)*(1-ft(.62,1,U));p[O*4]=le*re,p[O*4+1]=1.15,p[O*4+2]=T.seed}else p[O*4]=0,A.position.set(0,-500,0),A.scale.setScalar(0),A.updateMatrix(),v.setMatrixAt(O,A.matrix)}v.visible=V,V&&(v.instanceMatrix.needsUpdate=!0,_.needsUpdate=!0)}}async function x2(s){const e=new kt;s.add(e);const t=new kt;t.position.set(ni.x,1.025*(Zn-1),ni.y),t.scale.setScalar(Zn),e.add(t),await Hb(t);const n=n2(s,e),i=l2(s,e),a=f2(s),o=p2(s),r=g2(s),l=v2(s);return we.uWhaleTime.value=99,c=>{e.position.set(-we.uTravel.value.x,0,-we.uTravel.value.y),n(c),i(c),a(c),o(c),r(c),l(c)}}function Ho(s,e=192){return new qo(s.map(([t,n])=>new pe(n,t)),e).rotateZ(-Math.PI/2)}const b2=Ha+`
uniform sampler2D uScreen;

// Blur only the etched ends. Offsets live in screen space so the silhouette
// stays sharp and the moving water behind the glass still contributes colour.
vec3 diffuseGlass(vec2 uv,float spread){
 float angle=6.283185*textureLod(uNoise,gl_FragCoord.xy/512.,0.).r;
 vec2 offset=vec2(cos(angle),sin(angle));
 vec3 sum=vec3(0.);
 for(int i=0;i<16;i++){
   offset=mat2(-.737,.676,-.676,-.737)*offset;
   sum+=texture2D(uScreen,uv+offset*sqrt(float(i)+.5)*spread/uSize).rgb;
 }
 return sum/16.;
}

void main(){
 vec3 V=normalize(cameraPosition-vW);
 vec3 N=normalize(vN);
 vec2 p=vec2(vP.x,atan(vP.z,vP.y)*1.65);
 if(vP.x>4.09)p=vP.zy;
 // Beads are anchored to the glass. A few slide along the curve in rain.
 vec2 grid=p*vec2(7.,5.);
 vec2 cell=(floor(grid)+.5)/512.;
 float key=textureLod(uNoise,cell,0.).r;
 vec3 seed=vec3(textureLod(uNoise,cell+23./512.,0.).r,textureLod(uNoise,cell+51./512.,0.).r,
                textureLod(uNoise,cell+76./512.,0.).r);
 float wet=rainCover();
 float slide=step(.89,seed.z);
 float phase=fract(uTime*(.089+.09*seed.x)+seed.y);
 float visible=smoothstep(.0,.17,phase)*(1.-smoothstep(.81,1.,phase));
 float size=.029+(.193+wet*.026)*seed.x*seed.x;
 vec2 delta=fract(grid)-.5;
 float signY=sign(p.y);
 delta.x+=.56*(seed.y-.5)+.034*slide*sin(p.y*16.+seed.z*34.);
 delta.y+=mix(.41*(seed.z-.5),signY*(.27-.53*smoothstep(.12,.94,phase)),slide);
 delta.y*=1.4;
 vec2 shape=delta/size;
 shape.x*=.88+seed.y*.28;
 shape.y*=1.+.14*seed.y-.27*slide;
 shape.x+=.12*shape.y*(seed.z-.5);
 float radial=length(shape);
 float density=smoothstep(.66-.29*wet,.91-.29*wet,key)*(.32+.68*smoothstep(.12,1.,vP.y));
 density*=mix(1.,visible*wet,slide);
 float drop=density*(1.-smoothstep(.59,1.04,radial));
 float tail=-signY*delta.y;
 float trail=density*slide*gauss(delta.x*73.)*smoothstep(.0,.14,tail)
              *(1.-smoothstep(.12,.29,tail))*smoothstep(.0,.095,min(fract(grid.y),1.-fract(grid.y)));
 vec2 d=detail(p*.051)*.013+detail(p*.15)*.005+drop*shape*.68;
 N=normalize(N+vec3(d.x,d.y,.15*d.x));
 float f=abs(dot(N,V));
 float edge=pow(1.-f,3.);
 float thick=smoothstep(3.73,4.2,vP.x)+1.-smoothstep(mouthX,mouthX+.27,vP.x);
 float above=vW.y<.46?vW.y-sea(vW.xz):1.;
 float film=1.-smoothstep(.0,.066+.094*fb(p*1.7),above);
 float rim=length(vP.yz);
 float dish=smoothstep(4.1,4.15,vP.x)*(1.-smoothstep(.44,.82,rim));
 // Fade along the whole shoulder. Keep the shorter heel clear near the lighthouse.
 float heel=sq(smoothstep(3.06,4.07,vP.x))*(1.-.27*dish);
 // The polished lip reveals the wood, then blends back into the etched neck.
 float neck=mix(.23,1.,smoothstep(.08,.77,vP.x-mouthX))*(1.-smoothstep(-3.12,-1.14,vP.x));
 float frost=(heel+neck)*(1.-.81*sat(film+drop+trail));
 vec3 R=reflect(-V,N);
 vec3 env=skyLight(vec3(R.x,abs(R.y),R.z));
 env*=.63+.65*fb(R.xz*.55+vec2(uTime*.002));
 env*=mix(vec3(.17,.41,.49)*(.6+fb(R.xy*1.83)),vec3(1.),smoothstep(-.18,.15,R.y));
 vec3 localR=mat3(uInv)*R;
 float strip=gauss((localR.y-.72)*15.)*smoothstep(-.56,-.36,localR.z)*(.15+.23*fb(p*.18));
 float softbox=dot(N,normalize(vec3(-.04,.82,.57)))+.006*sin(1.17*p.x)+.019*N.x;
 float reflection=smoothstep(.959,.998,softbox)*(.48+.52*fb(p*.33))*smoothstep(-.08,.46,N.y);
 strip+=reflection*.37+gauss((softbox-.981)*231.)*.27;
 strip+=gauss((localR.y-.68)*73.)*.86*smoothstep(.32,.63,N.y);
 strip+=gauss((R.y+.74)*76.)*.46;
 strip+=gauss((R.y-.35)*31.)*.32*smoothstep(.38,.79,abs(N.x));
 strip+=gauss((R.y-.045)*64.)*(.11+thick*.5);
 strip*=.09+.91*smoothstep(.12,.69,1.-f+.37*abs(N.x));
 strip*=1.-.83*smoothstep(.5,.85,V.y)*smoothstep(.48,.82,f);
 // Reflected skylight follows the curvature of the rolled lip and heel.
 float panel=dot(N,normalize(vec3(-.065,.758,.65)))+.005*sin(p.x*1.2);
 float streak=smoothstep(.989,.999,panel)*smoothstep(-3.1,-2.1,p.x)*(1.-smoothstep(2.8,3.91,p.x));
 float gleam=gauss((f-.255)*29.)+.46*gauss((f-.45)*52.);
 vec2 shift=(mat3(viewMatrix)*N).xy;
 vec2 uv=gl_FragCoord.xy/uSize;
 float border=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 float section=smoothstep(.055,.42,f);
 vec2 refr=shift*(.0014+.010*edge+.005*thick+.005*drop)*section*smoothstep(0.,.028,border)*vec2(uSize.y/uSize.x,1.);
 vec3 bg=texture2D(uScreen,uv-refr).rgb;
 // Subtle prism dispersion along thick blown-glass shoulders, heel and rolled lip.
 float disp=(.0009*edge+.0016*thick)*(1.-.75*frost)*smoothstep(0.,.035,border);
 if(disp>.00025){
   vec2 dShift=shift*disp*vec2(uSize.y/uSize.x,1.);
   bg.r=mix(bg.r,texture2D(uScreen,uv-refr-dShift).r,.72);
   bg.b=mix(bg.b,texture2D(uScreen,uv-refr+dShift).b,.72);
 }
 // Sparse hand-blown seed micro-bubbles trapped inside the thicker glass zones.
 vec2 bGrid=p*vec2(19.,14.);
 vec2 bCell=(floor(bGrid)+.5)/512.;
 float bKey=textureLod(uNoise,bCell+vec2(.37,.61),0.).r;
 vec2 bOff=vec2(textureLod(uNoise,bCell+.19,0.).r,textureLod(uNoise,bCell+.41,0.).r)-.5;
 float bDist=length((fract(bGrid)-.5-.52*bOff)/(.065+.07*bKey));
 float seedBubble=smoothstep(.945,.992,bKey)*(1.-smoothstep(.45,1.,bDist))*(.25+.75*sat(thick+heel*.8+neck*.55));
 if(frost>.002){
   float spread=.0057*frost*uSize.y;
   vec3 blur=diffuseGlass(uv-refr,spread);
   vec3 tint=lighting(vec3(.62,.78,.81),vec3(.77,.89,.93),vec3(.157,.31,.412));
   float sky=.78+.26*N.y+.085*dot(N,sun)+.063*(grain(p*.57)-.5);
   bg=mix(bg,mix(blur,tint*sky,.72),frost);
 }
 bg*=mix(vec3(1.),vec3(.36,.74,.70),sat(.55*edge+.26*thick+.43*gauss((f-.28)*12.)));
 vec3 col=mix(bg,env,(.065+.71*edge+.065*thick)*(1.-.67*frost));
 strip*=1.-.82*frost;
 col+=vec3(.86,.94,.97)*((.23+.45*edge)*strip+.16*gauss(f*14.)+.08*trail);
 float runX=p.x+.021*sin(p.y*5.+p.x*2.)+.006*sin(13.*p.y+p.x*2.);
 float runSeed=textureLod(uNoise,vec2((floor(runX*2.)+.5)/512.,.251),0.).r;
 float run=gauss((fract(runX*2.)-.46)*115.)*smoothstep(.54,.86,runSeed)
     *smoothstep(.04,1.28,vP.y)*smoothstep(.27,.67,fb(p*.58));
 col+=vec3(.54,.73,.81)*run*(.055+.29*wet)*sq(1.-frost);
 col+=vec3(.79,.9,1.)*drop*(.64*gauss(length(shape-vec2(-.27,-.34*signY))*3.6)+.22*sat(shape.y*signY+.12));
 col+=vec3(.88,.97,1.)*seedBubble*(.38+.45*edge)*(1.-.55*uNight);
 col+=vec3(.81,.94,1.)*(.152*streak+.31*gleam*(.34+.66*abs(N.y))*(1.-.85*frost)+.17*strip)
      *(.57+.43*fb(p*.16))*(1.-.53*uNight);
 col+=vec3(.16,.29,.3)*(.36*gauss((rim-.71)*12.)*heel+.19*gauss((vP.x-mouthX-.06)*24.));
 col+=sunColor()*(.54*pow(sat(dot(sun,R)),320.)+.48*pow(sat(dot(sun,R)),18.))*(1.-.78*frost);
 col+=vec3(.17,.27,.27)*gauss((f-.195)*44.)*(.4+.6*sat(N.y+.4))*(1.-.77*frost);
 col+=vec3(.27,.38,.38)*gauss((f-.39)*40.)*(.16+thick*.62)*(1.-.85*frost);
 col+=vec3(.18,.33,.38)*stormShade()*(.55*edge+.34*gauss((f-.21)*16.));
 col+=vec3(.47,.58,.56)*smoothstep(.2,.54,N.y)*(.083+.26*edge);
 if(vW.y<.46){
   vec3 rinse=vec3(.049,.194,.235)+.39*env;
   col=mix(col,rinse,.34*film);
   col+=vec3(.33,.44,.47)*film*gauss((above-.035)*89.)*(.36+fb(p*1.8));
 }
 gl_FragColor=vec4(col,1.);
}`;function _2(s,e){const t=[Rn[0],[-4.926,.451],[-4.92,.487],[-4.891,.516],[-4.844,.525],[-4.77,.514],[-4.69,.502],[-4.59,.497],...Rn.slice(2,-1).map(([o,r])=>[o+.116*St.smoothstep(o,3.28,4.11),r+.072]),[4.221,.666],[4.205,.581],[4.171,.464],[4.158,.326],[4.155,0]],n=new Ne(Ho(Rn),Ze(xn,`
    void main(){
      float f=abs(dot(normalize(vN),normalize(cameraPosition-vW)));
      float wall=smoothstep(.82,1.59,length(vP.yz));
      float base=smoothstep(3.75,4.11,vP.x);
      float alpha=.021+.31*pow(1.-f,2.);
      gl_FragColor=vec4(.34,.76,.76,mix(alpha,.018+.11*wall,base));
    }`,{transparent:!0,depthWrite:!1,side:Qe}));n.renderOrder=4;const i=new ul(t.map(([o,r])=>new pe(o,r))),a=new Ne(Ho(i.getPoints((t.length-1)*4).map(o=>o.toArray())),Ze(xn,b2,{transparent:!0,depthWrite:!1}));return a.renderOrder=10,a.onBeforeRender=()=>e.copyFramebufferToTexture(we.uScreen.value),s.add(n,a),a}const y2=`
void main(){
 float r=radius(vP.x);
 float gap=r-length(vP.yz);
 if(gap<-.004||vP.x< -3.99) discard;
 vec2 p=vP.xz;
 vec3 V=normalize(cameraPosition-vW);
 vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));
 if(dot(N,V)<0.)N=-N;
 vec2 ripples=detail(p*.34+vec2(-.06,.025)*uTime)+detail(p.yx*.52+uTime*.037)+.5*detail(p*1.3-uTime*.06);
 N=normalize(N+.26*vec3(ripples.x,0.,ripples.y));
 vec3 R=reflect(-V,N);
 float f=.03+.97*pow(1.-sat(dot(N,V)),5.);
 vec3 localV=mat3(uInv)*V;
 vec2 aim=normalize(localV.xz+vec2(.0001,0.));
 float light=0.;
 // Project the harbour lights across the wave facets in bottle space.
 if(p.x>-.4){
   for(int i=0;i<15;i++){
     vec3 d=uLamps[i].xyz-vP;
     float across=dot(d.xz,vec2(aim.y,-aim.x))+.2*ripples.x;
     float along=dot(-d.xz,aim);
     float shine=gauss(across/(.03+.05*abs(along)))*smoothstep(-.05,.3,along);
     light+=uLamps[i].w*shine*(1.+1.2*uNight)/(.62+dot(d,d));
   }
 }
 vec2 boat=p-uBoat.xz-vec2(-.845,0.);
 float across=dot(boat,vec2(aim.y,-aim.x));
 light+=1.3*gauss(across*12.+ripples.x*1.8)*gauss(length(boat)*1.8)*smoothstep(-.04,.24,dot(boat,aim));
 light*=.19+.81*smoothstep(-.12,.26,ripples.y+.5*ripples.x+.08);
 float glints=pow(sat(dot(R,sun)),240.);
 // Depth over the real seabed softens the shoreline into wet sand.
 float depth=vP.y-sand(p);
 float shallow=smoothstep(.0,.05,depth);
 vec3 color=skyLight(vec3(R.x,abs(R.y),R.z))*(.82+.4*(fb(R.xz*1.4+p*.05)-.5));
 color+=sunColor()*glints*1.2;
 float lace=fb(p*1.15+.05*detail(p*2.)+uTime*.012)+.4*fb(p*3.9-uTime*.02);
 float swash=.016+.014*sin(uTime*1.1+p.x*3.+p.y*4.);
 float foam=gauss((depth-swash)/(.011+.016*lace))*smoothstep(.52,.86,lace);
 foam+=.5*gauss((depth-.055-swash)/.02)*smoothstep(.72,.98,lace);
 for(int i=0;i<2;i++){
   float ring=length(p-uRocks[i])-.36-.05*lace;
   foam+=.55*gauss(ring*17.)*smoothstep(.6,.95,lace);
 }
 // Waterline of the flared hull, broken up by capillary waves.
 vec2 delta=(p-uBoat.xz)/vec2(1.19,1.05);
 float keel=length((delta+vec2(.053,0.))/vec2(.654,.171));
 float contact=gauss((keel-1.15+.105*lace)*7.);
 foam+=contact*smoothstep(.42,.99,lace)*.81;
 float aft=delta.x*sign(uDrift.x);
 float wash=gauss((abs(delta.y)-.2-.17*max(0.,-aft)+ripples.x*.06)*23.)*
    smoothstep(-1.39,-.68,aft)*(1.-smoothstep(-.54,.31,aft))*smoothstep(.025,.26,abs(uDrift.x));
 foam+=wash*.48*smoothstep(.53,.91,lace);
 // Disturbed plankton light the wake in fading light.
 float disturbed=gauss((keel-1.48+.21*lace)*1.9)+wash;
 float sparks=smoothstep(.69,.94,grain(p*.096+vec2(-uTime*.002,.004*ripples.y)));
 float blue=disturbed*(.16+.69*uNight)*(1.-uDay)*(.17+sparks*1.9);
 float shadow=gauss(keel*.81);
 vec2 reflected=delta-aim*(.35+.21*ripples.y);
 float canvas=gauss(length(reflected*vec2(1.65,2.9)))*smoothstep(.28,.74,lace+.24*ripples.y);
 color=mix(color,lighting(vec3(.11,.56,.56),vec3(.07,.72,.72),vec3(.04,.25,.35)),.37);
 float flicker=gauss((ripples.x+.48*ripples.y-.19)*18.)*smoothstep(.47,.79,lace);
 color+=vec3(.41,.63,.58)*flicker*(1.-.7*uNight);
 color+=vec3(.51,.34,.18)*canvas*(1.-.65*uNight);
 color*=1.-shadow*.72;
 color+=vec3(1.,.51,.14)*min(light*1.75,1.68)*(1.-.82*uDay);
 float wall=gauss(gap*52.);
 float wallRim=gauss((gap-.018)*95.);
 color=mix(color,haze()*1.1+vec3(.16),sat(foam));
 color+=vec3(.035,.82,1.)*blue;
 color+=vec3(.58,.80,.83)*wall*.42+vec3(.86,.96,.98)*wallRim*.18*(1.-.55*uNight);
 float edge=smoothstep(-fwidth(gap),fwidth(gap)+.0001,gap);
 float cover=shallow*(f+.113+.23*flicker+.61*shadow+.25*canvas+.5*glints+.74*sat(light))+.8*sat(foam)+.16*wall;
 gl_FragColor=vec4(rollOff(color),edge*sat(cover+blue)*smoothstep(-.004,.004,depth));
}`;function M2(s){const e=new Ne(new mt(8.72,Wc,244,108).rotateX(-Math.PI/2).translate(-.21,0,0),Ze(xn.replace("vP=position;","vP=position;vP.y=water(vP.xz);").replace("vec4(position,","vec4(vP,"),y2,{side:Qe,transparent:!0,depthWrite:!1,forceSinglePass:!0}));e.renderOrder=2;const t=Ho(Rn),n=new Ne(t,Ze(xn,Ha+`
    void main(){
      float h=water(vP.xz)-vP.y;
      if(h<0.||vP.x< -3.99){
        // Above the inner water but below a passing swell, the glass meets the open sea.
        if(vW.y>sea(vW.xz)+.01)discard;
        gl_FragColor=vec4(lighting(vec3(.022,.135,.168),vec3(.04,.31,.40),vec3(.015,.06,.10))*(.8+.4*fb(vW.xz*.2+vW.y*.2)),1.);
        return;
      }
      vec3 eye=mat3(uInv)*normalize(cameraPosition-vW);
      vec3 silt=vec3(.11,.10,.065)*(.6+.8*fb(vP.xz*.7))*lighting(vec3(.8),vec3(1.3),vec3(.22));
      vec3 open=scatter()*mix(1.5,.62,smoothstep(0.,1.25,h))*(.84+.32*fb(vP.xz*.35+vP.y*.2+uTime*.006));
      vec3 c=murk(mix(open,silt,smoothstep(.5,1.,h)),vP,eye);
      gl_FragColor=vec4(display(c),1.);
    }`,{side:Kt})),i=new Ne(t,Ze(xn,`
    void main(){
      float depth=water(vP.xz)-vP.y;
      if(depth<-.03||vP.x< -3.99) discard;
      float pixel=max(fwidth(depth),.002);
      if(vP.y<sand(vP.xz)){
        // Packed sand pressed against the glass, darker and wetter below.
        float seam=vP.y*26.+2.5*fb(vP.xz*.6+vP.y*.4);
        float lip=smoothstep(0.,.05,sand(vP.xz)-vP.y);
        vec3 silt=vec3(.40,.255,.135)*(.30+.55*grain(vP.xy*.71+vP.z*.4)+.45*grain(vP.xy*.23)+.5*fb(vP.xy*1.3))*(1.+.16*sin(seam));
        silt*=mix(.8,.3,smoothstep(0.,.3,depth))*lighting(vec3(.62),vec3(1.05),vec3(.17));
        gl_FragColor=vec4(display(silt*(.75+.25*lip)),smoothstep(-pixel,pixel,depth+.004)*.98);
        return;
      }
      float meniscus=gauss((depth-.008)/(.006+pixel));
      float bead=gauss((depth-.003)/(.0035+pixel));
      float warmGlow=smoothstep(.6,2.8,vP.x)*(1.-.8*uDay)*uLight;
      vec3 col=mix(display(scatter()),haze()+.16,meniscus);
      col+=vec3(.72,.92,.95)*bead*.26*(1.-.55*uNight)+vec3(1.,.64,.26)*meniscus*.22*warmGlow;
      gl_FragColor=vec4(col,smoothstep(-pixel,pixel,depth+.002)*(.05+.54*meniscus+.14*gauss((depth-.03)*40.)));
    }`,{transparent:!0,depthWrite:!1}));i.renderOrder=3;const a=new Ne(t,Ze(xn,`
    void main(){
      float h=vP.y-water(vP.xz);
      float a=smoothstep(0.,.08,h)*(1.-smoothstep(.78,1.65,vP.y));
      vec3 c=lighting(vec3(.056,.229,.272),vec3(.21,.52,.59),vec3(.018,.084,.135));
      gl_FragColor=vec4(c,a*.57);
    }`,{side:Kt,transparent:!0,depthWrite:!1}));a.renderOrder=1,s.add(n,i,e,a)}function gu(s,e){const t=new mt(1,1,16,24),n=t.attributes.position;for(let h=0;h<n.count;h++){const u=t.attributes.uv.getY(h),f=t.attributes.uv.getX(h)*Math.PI*2,d=Math.sqrt(1-(2*u-1)**2)*(.33+.91*u)+.135*(1-u);n.setXYZ(h,u*.78-.31,Math.cos(f)*d*(e?.254:.179),Math.sin(f)*d*.102)}const i=[t];function a(h){const u=new ht;u.setAttribute("position",new We(h.flat(),3));const f=[];for(let d=2;d<h.length;d++)f.push(0,d-1,d);i.push(u.setIndex(f))}a([[-.255,0,0],[-.48,.176,0],[-.54,.157,0],[-.47,0,0],[-.54,-.157,0],[-.48,-.176,0]]),a([[.25,.09,0],[.11,e?.27:.21,0],[-.18,.152,0],[-.25,.052,0],[-.13,.033,0]]),a([[.03,-.09,0],[-.17,-.19,0],[-.21,-.065,0]]);for(const h of[-1,1])a([[.19,0,h*.07],[.11,-.073,h*.09],[-.065,-.105,h*.156],[-.02,-.03,h*.135]]);const o=new st(.033,12,8);for(const h of[-1,1])i.push(o.clone().translate(.315,.035,h*.079));for(const[h,u]of i.entries()){u.deleteAttribute("uv"),u.deleteAttribute("normal");const f=u.attributes.position.count;u.setAttribute("part",new We(new Float32Array(f).fill(h===0?0:h<6?1:2),1))}const r=ct(i);r.computeVertexNormals();const l=Ze(`
    attribute float part;
    varying vec3 local;
    varying float kind;
    void main(){
      local=position;kind=part;
      vec3 p=position;
      float beat=11.*uTime+float(gl_InstanceID)*2.4+4.7*p.x;
      p.z+=.21*sq(.47-p.x)*sin(beat);
      mat4 world=modelMatrix*instanceMatrix;
      vW=(world*vec4(p,1.)).xyz;
      vP=(uInv*vec4(vW,1.)).xyz;
      vN=normalize(mat3(world)*normal);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying vec3 local;
    varying float kind;
    void main(){
      if(length(vP.yz)>radius(vP.x)-.01||water(vP.xz)<vP.y)discard;
      vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
      float x=local.x,y=local.y;
      vec3 gold=vec3(1.,.65,.115);
      vec3 c=mix(vec3(.93,1.,.96),vec3(.06,.34,.56),smoothstep(-.06,.105,y));
      c=mix(c,gold,.85*gauss((y+.011)*53.));
      if(kind>.5)c=mix(gold,vec3(.94,.36,.065),smoothstep(.03,.16,abs(y)));
      ${e?`
        c=vec3(1.,.36,.043);
        float band=min(abs(x-.205+.18*y),min(abs(x+.049+.045*cos(y*16.)),abs(x+.261)+.02));
        c=mix(c,vec3(.085,.08,.115),1.-smoothstep(.05,.065,band));
        c=mix(c,vec3(1.,.973,.86),1.-smoothstep(.029,.041,band));
        if(kind>.5)c=mix(c,vec3(.06,.065,.083),smoothstep(.117,.164,abs(y)));`:""}
      c*=.73+.35*abs(N.y+.22)+.16*grain(vP.xy*.42);
      ${e?"":"float irid=pow(1.-abs(dot(N,V)),2.5); c+=vec3(.18,.48,.58)*irid*(.35+.65*sin(x*18.+uTime*2.));"}
      c+=.39*pow(sat(dot(N,normalize(V+vec3(.36,.78,.18)))),18.);
      if(kind>1.5){
        vec2 eye=local.xy-vec2(.315,.035);
        c=mix(vec3(.017,.033,.038),gold,smoothstep(.019,.028,length(eye)));
        c+=.86*gauss(length(eye-vec2(.006,.009))*144.);
      }
      c*=lighting(vec3(1.09,1.,.95),vec3(1.1),vec3(.47,.65,.83));
      gl_FragColor=vec4(rollOff(murk(c,vP,mat3(uInv)*V)),1.);
    }`,{side:Qe}),c=new yt(r,l,s);return c.frustumCulled=!1,c}function w2(){const s=new Fi,e=new kt,t=16077604,n=16773058;for(let i=0;i<7;i++){const a=.021-.0018*i;s.add(new st(a,12,8).scale(1.25,1,.84).translate(.026-i*.015,.043-.001*Math.pow(i-2,2),0),i%2?n:t)}for(const i of[-1,1]){s.add(new st(.005,10,7).translate(.043,.051,i*.012),1251096),s.add(new st(.013,10,6).scale(1.5,.28,.63).rotateY(i*.46).translate(-.077,.026,i*.009),t);for(let a=0;a<5;a++){const o=.037-.014*a;s.line([[o,.039,0],[o+.013,.026,i*.016],[o+.005,0,i*.029]],.0018,n)}s.line([[.042,.043,0],[.071,.074,i*.013],[.118,.091,i*.047],[.153,.069,i*.069]],.0014,n)}return s.build(e),e}function S2(){const s=new Fi,e=new kt,t=tn(237);for(const[n,i,a]of[[-1.43,1.05,.126],[-1.55,1.14,.081],[-.665,1.043,.086],[1.22,1.048,.118],[1.44,1.11,.088]])for(let o=0;o<45;o++){const r=o*2.4,l=a*Math.sin(r),c=a*Math.cos(r),h=Math.sqrt(o/45),u=n+l*h,f=i+c*h,d=It(u,f),m=a*(1.8-.79*h+t()*.33),x=[u,d+m,f];s.line([[u-l*.22,d-.035,f-c*.22],[u-l*.18,d+m*.55,f-c*.21],[u+l*.09,d+m*.83,f+c*.08],x],a*.079,o%3?14766665:15959138),s.add(new st(a*.103,7,5).translate(...x),16760182)}return s.build(e),e.traverse(n=>{n instanceof Ne&&Un(n.material,{sway:.006,leaf:!0})}),e}function vu(s=0,e="vec3(.29,.45,.94)",t="vec3(.45,1.,1.)"){const n=[],i=new st(.094,48,16,0,Math.PI*2,0,1.79).scale(1,.76,1);n.push(i);for(let o=0;o<14;o++){const r=o*2.4,l=o<4?.023:.08,c=Array.from({length:10},(h,u)=>{const f=u/9,d=l*(1-.36*f)+.008*Math.sin(u+r);return new I(d*Math.sin(r),-.012-f*(.116+.041*Math.sin(r)),d*Math.cos(r))});n.push(new vi(new $n(c),18,o<4?.006:.0015,5))}const a=new Ne(ct(n),Ze(`
    varying float light;
    void main(){
      vec3 p=position;
      float pulse=sin(3.1*uTime+${s.toFixed(2)}+position.y*14.);
      float skirt=smoothstep(.03,.09,length(p.xz));
      float ribs=cos(12.*atan(p.z,p.x+.00001));
      p.y+=.004*ribs*skirt;
      p.xz*=1.+.14*pulse;
      p.x+=max(0.,-p.y)*.24*sin(2.*uTime+${s.toFixed(2)}+19.*p.y);
      vW=(modelMatrix*vec4(p,1.)).xyz;
      vP=(uInv*vec4(vW,1.)).xyz;
      vN=mat3(modelMatrix)*normal;
      light=.16+.11*ribs+.65*gauss((position.y+.014)*132.)+.26*step(position.y,-.016);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying float light;
    void main(){
      if(water(vP.xz)<vP.y||length(vP.yz)>radius(vP.x))discard;
      float rim=sq(1.-abs(dot(normalize(cameraPosition-vW),normalize(vN))));
      gl_FragColor=vec4(mix(${e},${t},light+rim),
        (.25+.49*uNight)*(light+.54*rim));
    }`,{transparent:!0,depthWrite:!1,blending:bi,side:Qe}));return a.renderOrder=1,a}function T2(s){const e=new st(1,8,6),t=Ze(`
    varying float vFade;
    void main(){
      mat4 world=modelMatrix*instanceMatrix;
      vW=(world*vec4(position,1.)).xyz;
      vP=(uInv*vec4(vW,1.)).xyz;
      vN=normalize(mat3(world)*normal);
      float below=water(vP.xz)-vP.y;
      vFade=smoothstep(0.,.06,below)*smoothstep(.02,.12,vP.y-sand(vP.xz));
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
    }`,`
    varying float vFade;
    void main(){
      if(water(vP.xz)<vP.y+.005||length(vP.yz)>radius(vP.x)-.015)discard;
      vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
      float f=pow(1.-abs(dot(N,V)),2.2);
      float glint=pow(sat(dot(reflect(-V,N),normalize(sun+vec3(0.,.6,.3)))),24.);
      vec3 col=mix(vec3(.55,.88,.95),vec3(1.,.98,.92),glint);
      col+=vec3(.35,.22,.08)*uLight*(1.-uDay)*smoothstep(.2,2.4,vP.x);
      gl_FragColor=vec4(col,vFade*(.16+.56*f+.5*glint)*(.82-.32*uNight));
    }`,{transparent:!0,depthWrite:!1}),n=new yt(e,t,s);return n.frustumCulled=!1,n.renderOrder=1,n}function E2(s){const e=gu(6,!1),t=gu(2,!0),n=w2(),i=vu(0),a=vu(2.1,"vec3(.44,.34,.92)","vec3(.62,.92,1.)");a.scale.setScalar(.72);const o=[[-1.44,1.03],[-.65,1.04],[.62,1.01],[1.24,1.03],[1.56,.96]],r=18,l=T2(r),c=Array.from({length:r},(f,d)=>({vent:o[d%o.length],phase:d/r+.13*(d%3),speed:.12+.055*(d%4),size:.009+.0065*(d*7%5)/4,drift:(d%2?1:-1)*(.012+.008*(d%3))}));s.add(e,t,n,i,a,l,S2());const h=new xt,u=new I;return f=>{const d=f.time;for(const v of[e,t]){const M=v===t;for(let y=0;y<v.count;y++){const A=M?.204-y*.048:.152+.037*Math.sin(12*y+2),E=(S,w)=>{const L=M?S*.86+y*2.5:S*.42-.059*y+1.21,F=M?-1.21+.36*Math.sin(L):.12+1.16*Math.cos(L)+.215*(y-2.5),k=ft(.85,.09,Math.abs(F-f.pos.x))*ft(.03,.23,f.drift.length()),B=M?1.09+.106*Math.cos(L):1.255+.085*Math.sin(L)+.038*Math.sin(y*3.71)+.023*k,W=Math.max(It(F,B),-Math.sqrt(pi(F)**2-B*B)),X=f.height(F,B),C=.56+.105*Math.sin(S*1.65+y*4.5)+(y%2?1:-1)*(.095+.114*k);w.set(F,Nt(it(W,X,C),W+.065,X-.066),B)};E(d,h.position),E(d+.04,u),u.sub(h.position),h.rotation.set(0,Math.atan2(-u.z,u.x),Nt(u.y/(u.length()+.001),-.27,.27),"YXZ"),h.scale.setScalar(A),h.updateMatrix(),v.setMatrixAt(y,h.matrix)}v.instanceMatrix.needsUpdate=!0}const m=1.64+.21*Math.sin(d*.48),x=1.128+.05*Math.cos(d*.48);i.position.set(m,Math.min(f.height(m,x)-.115,-.675+.043*Math.sin(d*3.1)),x),i.rotation.z=.19*Math.cos(d*.73);const g=-1.18+.19*Math.cos(d*.41),p=1.06+.055*Math.sin(d*.41),_=Math.max(It(g,p),-Math.sqrt(Math.max(.01,pi(g)**2-p*p)));a.position.set(g,Nt(-.72+.038*Math.sin(d*3.1+2.1),_+.16,f.height(g,p)-.12),p),a.rotation.z=-.16*Math.sin(d*.66);const b=-.922+.051*Math.sin(d*.82);n.position.set(b,It(b,1.138)+.024+.008*Math.sin(d*4),1.138),n.rotation.y=.31*Math.sin(d*.92);for(let v=0;v<r;v++){const M=c[v],y=(d*M.speed+M.phase)%1,A=M.vent[0]+Math.sin(d*2.1+v*1.9)*M.drift+.025*y*Math.cos(v),E=M.vent[1]+Math.cos(d*1.8+v*2.3)*M.drift*.7,S=It(A,E)+.02,w=f.height(A,E)-.015,L=it(S,Math.max(S+.05,w),y),F=M.size*(.75+.45*y)*(1-.35*Math.max(0,(y-.82)/.18));h.position.set(A,L,E),h.rotation.set(0,0,0),h.scale.set(F,F*(.9+.18*Math.sin(d*5+v)),F),h.updateMatrix(),l.setMatrixAt(v,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function A2(){const s=document.createElement("canvas");s.width=256,s.height=384;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,384);t.addColorStop(0,"#ead7b1"),t.addColorStop(.5,"#e2c99c"),t.addColorStop(1,"#cfa977"),e.fillStyle=t,e.fillRect(0,0,256,384),e.strokeStyle="#7a4f2d",e.lineWidth=4,e.strokeRect(18,22,220,340),e.strokeStyle="#a8794d",e.lineWidth=1.5,e.strokeRect(26,30,204,324),e.beginPath(),e.arc(128,54,14,0,Math.PI*2),e.fillStyle="#5c3a21",e.fill(),e.beginPath(),e.arc(128,54,9,0,Math.PI*2),e.fillStyle="#2a1a10",e.fill(),e.save(),e.translate(128,154),e.strokeStyle="#5a3620",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,42,0,Math.PI*2),e.stroke();for(let i=0;i<8;i++){const a=i%2?32:52;e.beginPath(),e.moveTo(0,-a),e.lineTo(7,-10),e.lineTo(0,0),e.lineTo(-7,-10),e.closePath(),e.fillStyle=i%2?"#8c5a34":"#472b19",e.fill(),e.rotate(Math.PI/4)}e.restore(),e.strokeStyle="#583823",e.lineWidth=3.2,e.lineCap="round";for(const[i,a,o]of[[242,136,3.5],[270,118,2.8],[298,142,3.2],[326,88,2.5]]){e.beginPath();for(let r=0;r<=a;r+=8){const l=128-a/2+r,c=i+Math.sin(r*.17+i)*o;r===0?e.moveTo(l,c):e.lineTo(l,c)}e.stroke()}const n=new Oa(s);return n.colorSpace=Ft,n.anisotropy=8,n}function R2(){const s=new kt,e=Ho([[-5.45,0],[-5.45,.433],[-5.447,.456],[-5.438,.474],[-5.422,.485],[-5.4,.49],[-5.37,.491],[-5.04,.491],[-5.012,.489],[-4.99,.483],[-4.976,.47],[-4.965,.436],[-4.953,.423],[-4.91,.422],[-4.76,.415],[-4.03,.409],[-3.997,.382],[-3.997,0]]);s.add(new Ne(e,Ze(xn,`
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
      // Cut through off-centre growth rings, continuous across the rounded edge.
      vec2 cut=vP.yz+vec2(.88,.26)+vec2(.034,-.021)*(vP.x-mouthX);
      float r=length(cut)+.038*(fb(cut*.62)-.5);
      float rings=r*18.+.72*fb(vec2(r*2.6,.36))+.19*fb(cut*1.2);
      float line=gauss((fract(rings)-.5)*8.)*(1.-smoothstep(.22,.65,fwidth(rings)));
      float fibre=fb(vec2(vP.x*.75,r*22.));
      float pore=grain(vP.yz*.42+vP.x*.13);
      float streak=grain(vec2(vP.x*.042+vP.z*.12,r*.52));
      float tone=1.+.31*(fibre-.5)+.24*(pore-.5)-.136*line-.24*smoothstep(.63,.95,streak);
      // Subtle branded compass ring stamped into the flat outer crown of the cork.
      float endFace=smoothstep(-5.432,-5.448,vP.x);
      float rad=length(vP.yz);
      float brand=endFace*(gauss((rad-.305)*48.)*.55+gauss((rad-.255)*58.)*.38);
      vec3 wood=vec3(.895,.698,.512)*tone*(1.-.42*brand);
      float key=sat(.33+.65*N.y+.08*N.x);
      wood*=lighting(vec3(.43,.365,.33),vec3(.455,.425,.412),vec3(.14,.175,.24))
            +lighting(vec3(.84,.785,.67),vec3(.83,.87,.93),vec3(.26,.32,.4))*key*(1.-.56*rainCover());
      float contact=gauss((vP.x-mouthX+.037)*18.);
      float sheen=pow(sat(dot(N,normalize(V+vec3(.08,1.,.03)))),18.);
      wood+=lighting(vec3(1.,.84,.58),vec3(1.,.95,.8),vec3(.3,.55,.8))*sheen*(.066+.12*fibre);
      gl_FragColor=vec4(rollOff(wood*(1.-.62*contact)),1.);
    }`)));const t=Ze(xn,`
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
      if(!gl_FrontFacing)N=-N;
      vec3 R=reflect(-V,N);
      float f=pow(1.-sat(dot(N,V)),4.);
      float brush=fb(vP.yz*14.+vP.x*6.);
      vec3 base=vec3(.84,.61,.27)*(.82+.32*brush);
      float diff=sat(.28+.72*dot(N,normalize(sun+vec3(0.,.5,.2))));
      vec3 env=skyLight(vec3(R.x,abs(R.y),R.z));
      vec3 col=base*(lighting(vec3(.45,.36,.3),vec3(.52,.5,.48),vec3(.14,.18,.25))
        +lighting(vec3(1.,.78,.54),vec3(1.,.96,.88),vec3(.28,.36,.48))*diff);
      col=mix(col,env*vec3(1.,.84,.58),.28+.48*f);
      col+=sunColor()*pow(sat(dot(R,sun)),48.)*(.9+.5*brush);
      gl_FragColor=vec4(rollOff(col),1.);
    }`,{side:Qe}),n=Ze(xn,`
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
      if(!gl_FrontFacing)N=-N;
      float ply=sin((vP.x*180.+atan(vP.z,vP.y)*18.)*1.2);
      float rough=fb(vP.xy*12.+vP.z*9.);
      float wet=rainCover();
      vec3 hemp=vec3(.73,.56,.36)*(.78+.18*ply+.26*(rough-.5))*(1.-.26*wet);
      float key=sat(.32+.68*dot(N,normalize(vec3(.2,.85,.45))));
      hemp*=lighting(vec3(.42,.35,.31),vec3(.48,.46,.44),vec3(.14,.18,.26))
           +lighting(vec3(.88,.76,.62),vec3(.88,.9,.92),vec3(.26,.34,.46))*key*(1.-.45*wet);
      float rim=pow(1.-sat(dot(N,V)),3.)*.22;
      hemp+=haze()*rim;
      gl_FragColor=vec4(rollOff(hemp),1.);
    }`,{side:Qe}),i=[new Le(.12,.142,.026,28).rotateZ(Math.PI/2).translate(-5.463,0,0),new Le(.044,.058,.058,20).rotateZ(Math.PI/2).translate(-5.494,0,0),new At(.038,.015,10,24).translate(-5.53,0,0),new At(.145,.018,12,36).rotateX(.46).rotateY(Math.PI/2-.22).translate(-5.545,-.128,.062)],a=new I(-4.57,-.312,.412),o=new I(-4.68,-.555,.342),r=new hn(.08,.32,-.14),l=new I(0,-.032,.005).applyEuler(r).add(o);i.push(new At(.014,.0042,8,18).rotateX(r.x).rotateY(r.y).rotateZ(r.z).translate(l.x,l.y,l.z));for(const F of i)F.deleteAttribute("uv");s.add(new Ne(ct(i),t));const c=F=>F<-4.59?St.lerp(.502,.497,(F+4.69)/.1):St.lerp(.497,.501,(F+4.59)/.11),h=[],u=5,f=180,d=[],m=Math.atan2(a.y,a.z);for(let F=0;F<=f;F++){const k=F/f,B=-4.67+k*.195+.003*Math.sin(k*Math.PI*14),W=m+k*u*Math.PI*2,X=c(B)+.0155+.0022*Math.sin(W*3+k*9);d.push(new I(B,Math.sin(W)*X,Math.cos(W)*X))}d[0].lerp(a,.45),d[f].lerp(a,.45),h.push(new vi(new $n(d),180,.0145,7,!1));for(const[F,k,B,W,X]of[[-.012,-.005,.006,.3,.5],[.014,-.008,.008,-.4,.2]])h.push(new At(.025,.0125,8,16).rotateX(W).rotateY(X).translate(a.x+F,a.y+k,a.z+B));const x=new I(-4.49,-.57,.395);h.push(new vi(new $n([a,new I(-4.525,-.445,.418),x.clone().add(new I(0,.055,0))]),14,.0085,6,!1)),h.push(new vi(new $n([a,new I(-4.63,-.438,.386),l]),14,.0075,6,!1));for(const F of h)F.deleteAttribute("uv");s.add(new Ne(ct(h),n));const g=new Le(.088,.094,.026,36,2),p=g.attributes.position;for(let F=0;F<p.count;F++){const k=p.getX(F),B=p.getY(F),W=p.getZ(F),X=Math.hypot(k,W),C=Math.atan2(W,k),D=1+.085*Math.sin(C*5+1.1)+.05*Math.cos(C*3-.7)+.03*Math.sin(C*9),H=Math.exp(-(((X-.072)/.018)**2))*.008,Z=X<.058?-.0045*(1-(X/.058)**2):0;p.setXYZ(F,k*D,B+(B>0?H+Z:-H*.4),W*D)}g.computeVertexNormals(),g.rotateX(Math.PI/2).rotateY(.18).translate(x.x,x.y,x.z);const _=Ze(xn,`
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
      if(!gl_FrontFacing)N=-N;
      vec2 d=vP.xy-vec2(${x.x.toFixed(3)},${x.y.toFixed(3)});
      float r=length(d),ang=atan(d.y,d.x);
      // Embossed star & ring inside the stamped wax medallion.
      float ring=gauss((r-.054)*110.);
      float star=gauss((r-.026-.012*cos(ang*4.))*130.)*smoothstep(.048,.012,r);
      float relief=sat(ring+star);
      vec3 wax=mix(vec3(.56,.085,.07),vec3(.78,.18,.12),relief*.65+.25*fb(vP.xy*16.));
      float key=sat(.28+.72*dot(N,normalize(sun+vec3(.1,.7,.5))));
      wax*=lighting(vec3(.45,.36,.34),vec3(.52,.5,.48),vec3(.16,.19,.28))
          +lighting(vec3(1.,.82,.65),vec3(.96,.95,.92),vec3(.32,.4,.55))*key;
      vec3 H=normalize(V+normalize(sun+vec3(0.,.6,.4)));
      float spec=pow(sat(dot(N,H)),28.)*(.38+.35*relief);
      float sss=pow(1.-sat(dot(N,V)),2.5)*.22;
      wax+=vec3(.95,.36,.22)*sss+vec3(1.,.88,.76)*spec;
      gl_FragColor=vec4(rollOff(wax),1.);
    }`,{side:Qe});s.add(new Ne(g,_));const b=new jo,v=.082,M=.225;b.moveTo(-v*.55,0),b.lineTo(v*.55,0),b.lineTo(v,-.045),b.lineTo(v,-M),b.lineTo(-v,-M),b.lineTo(-v,-.045),b.closePath();const y=new ka(b,{depth:.009,bevelEnabled:!0,bevelSize:.0025,bevelThickness:.002,bevelSegments:2}),A=y.attributes.uv,E=y.attributes.position;for(let F=0;F<E.count;F++)A.setXY(F,(E.getX(F)+v)/(2*v),1+E.getY(F)/M);const S=A2(),w=Ze(`varying vec2 vUv;
     void main(){
       vUv=uv;
       float hang=clamp(-position.y/${M.toFixed(3)},0.,1.);
       float sway=(.05+.095*uWind)*sin(uTime*1.85+.7)+.018*sin(uTime*3.9);
       vec3 pos=position;
       pos.z+=hang*sway*.72;
       pos.x+=hang*sway*.42;
       vP=pos;
       vN=normalize(mat3(modelMatrix)*normal);
       vW=(modelMatrix*vec4(pos,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
     }`,`uniform sampler2D uTag;
     varying vec2 vUv;
     void main(){
       vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
       if(!gl_FrontFacing)N=-N;
       vec3 ink=texture2D(uTag,clamp(vUv,0.,1.)).rgb;
       float wet=rainCover();
       ink*=1.-.22*wet;
       float key=sat(.36+.64*dot(N,normalize(vec3(.2,.78,.55))));
       vec3 col=ink*(lighting(vec3(.46,.39,.34),vec3(.52,.5,.48),vec3(.15,.2,.28))
         +lighting(vec3(.92,.8,.66),vec3(.94,.95,.95),vec3(.28,.36,.48))*key*(1.-.45*wet));
       gl_FragColor=vec4(rollOff(col),1.);
     }`,{side:Qe});w.uniforms={...w.uniforms,uTag:{value:S}};const L=new Ne(y,w);return L.position.copy(o),L.rotation.copy(r),s.add(L),s}function C2(){const s=new kt,e=new Fi,t=[[-.76,.124,.285],[-.65,.18,.245],[-.45,.22,.196],[-.2,.236,.175],[.1,.237,.17],[.36,.203,.186],[.57,.132,.215],[.71,.057,.26],[.78,.005,.31]],n=(c,h,u)=>{const[f,d,m]=t[c];return[f*(.81+.19*h),-.146+(m+.146)*h,u*d*(.15+.9*Math.sin(h*1.92))]};function i(c,h){const u=new mt(1,1,c.length-1,1);c.forEach((f,d)=>f.forEach((m,x)=>u.attributes.position.setXYZ(d+x*c.length,...m))),u.computeVertexNormals(),e.add(u,h,"wood")}for(const c of[-1,1]){for(let h=0;h<12;h++)i(t.map((u,f)=>[n(f,h/12,c),n(f,(h+1)/12,c)]),h<4?5253144:h>8?Fn:[7750440,9787954,8669225][h%3]);for(const h of[.34,.43,.51,.59,.67,.75,.94,1])e.line(t.map((u,f)=>n(f,h,c)),h===1?.014:.005,h===1||h===.75?ot:5319451);for(let h=0;h<t.length-1;h++){const[u,f,d]=n(h,1,c);if(e.rod([u,f,d],[u,f+.068,d],.008,Pt),h>=2&&h<=4){const m=n(h,.845,c);m[2]+=c*.007,e.box(m,[.047,.044,.013],3941915),e.box([m[0],m[1],m[2]+c*.008],[.033,.032,.006],16759122,0,"lamp"),e.box([m[0],m[1]+.025,m[2]],[.055,.006,.018],ot)}}e.line(t.map((h,u)=>{const[f,d,m]=n(u,1,c);return[f,d+.067,m]}),.009,Pt)}for(const c of[0,8])i(Array.from({length:13},(h,u)=>[n(c,u/12,-1),n(c,u/12,1)]),Pt);for(let c=-6;c<6;c++)i(t.map((h,u)=>[n(u,1,c/6),n(u,1,(c+1)/6)]),c%2?11826499:13538390);e.box([-.545,.286,0],[.295,.143,.276],Pt);for(const c of[-1,1]){for(let h=0;h<5;h++)e.rod([-.684+h*.067,.253,.145*c],[-.684+h*.067,.354,.145*c],.007,ot);e.rod([-.727,.346,.151*c],[-.386,.346,.151*c],.007,ot),e.rod([-.733,.372,.153*c],[-.39,.372,.153*c],.008,ot);for(let h=0;h<3;h++)e.ring([.474,.222+h*.009,.055*c],.041,.006,12423261)}e.box([-.545,.361,0],[.34,.025,.32],Fn);for(const c of[-1,1]){for(let g=0;g<4;g++)e.box([-.645+g*.067,.305,.14*c],[.048,.062,.009],6699292,0,"wood");for(const g of[-.58,-.49])e.add(new La(.019,16).translate(g,.301,c*.15),16759636,"lamp"),e.ring([g,.301,c*.15],.02,.004,ot,!0);for(const g of[-.32,.244,.385])e.rod([g,.098,.231*c],[g,.226,.231*c],.009,4269334),e.line([[g-.025,.208,.219*c],[g,.126,.251*c],[g+.025,.208,.218*c]],.005,13015901);e.line([[.995,.423,0],[.846,.266,.024*c],[.641,.138,.081*c]],.004,fn),e.rod([-.71,.3,c*.128],[-.71,.46,c*.128],.009,ot),e.box([-.71,.44,c*.128],[.043,.068,.043],16764018,0,"lamp"),e.rod([-.71,.474,c*.128],[-.71,.505,c*.128],.041,Dt,.008);const h=-.655,u=.304,f=c*.159;for(let g=0;g<4;g++){const p=new At(.032,.0085,7,10,Math.PI/2).rotateZ(g*Math.PI/2).translate(h,u,f);e.add(p,g%2?16773590:_l)}const d=.585,m=.172,x=c*.142;e.rod([d+.02,m+.078,x-.014*c],[d,m+.082,x+.016*c],.008,Pt),e.rod([d,m+.078,x+.008*c],[d,m-.048,x+.008*c],.0055,Dt),e.rod([d,m+.065,x-.028*c],[d,m+.065,x+.044*c],.0045,Pt),e.line([[d-.042,m-.022,x+.008*c],[d,m-.054,x+.008*c],[d+.042,m-.022,x+.008*c]],.0055,Dt),e.ring([d,m+.084,x+.008*c],.012,.003,ot,!0),e.line([[d,m+.088,x+.008*c],[d-.018,m+.112,x-.006*c],[d-.038,m+.092,x-.018*c]],.0032,Dt)}e.rod([-.472,.373,0],[-.472,.448,0],.012,Pt,.01),e.ring([-.472,.412,0],.013,.003,ot),e.add(new At(.048,.0065,8,28).rotateY(Math.PI/2).translate(-.456,.448,0),Pt,"wood"),e.add(new At(.048,.0025,6,24).rotateY(Math.PI/2).translate(-.451,.448,0),ot,"metal");for(let c=0;c<8;c++){const h=c*Math.PI/4;e.rod([-.456,.448,0],[-.456,.448+Math.sin(h)*.064,Math.cos(h)*.064],.0032,c%2?Pt:ot)}e.rod([-.398,.373,0],[-.398,.432,0],.014,Pt,.011),e.add(new st(.016,14,10,0,Math.PI*2,0,Math.PI/2).translate(-.398,.432,0),ot,"metal"),e.box([-.408,.427,0],[.012,.012,.014],16761946,0,"lamp"),e.box([.08,.188,0],[.184,.045,.17],Pt);for(let c=0;c<7;c++)e.box([.012+c*.023,.216,0],[.012,.012,.16],ot);e.rod([.47,.205,0],[1.007,.431,0],.027,Pt,.012),e.add(new st(.018,12,8).translate(1.014,.434,0),ot,"metal"),e.rod([.82,.352,0],[.78,.225,0],.006,Pt,.004),e.line([[1.005,.43,0],[.78,.225,0],[.64,.16,0]],.0032,fn);const a=[];for(const[c,h,u]of[[-.228,1.482,.598],[.319,1.315,.444]]){const f=[c-.038,h,0];e.rod([c,.166,0],f,.027,Pt,.012,16);for(const b of[.245,.443,h-.23,h])e.rod([c-.025*b,b,0],[c-.025*b,b+.026,0],.033,ot);const d=h-.215,m=c-.025*d;e.box([m,d,0],[.078,.014,.118],Pt),e.ring([m,d+.032,0],.048,.004,ot);for(const b of[-1,1])e.rod([m,d,b*.046],[m,d+.034,b*.046],.004,Dt);c<0&&(e.rod([f[0],h+.022,0],[f[0],h+.056,0],.014,ot,.014),e.box([f[0],h+.062,0],[.028,.042,.028],16765562,0,"lamp"),e.rod([f[0],h+.083,0],[f[0],h+.108,0],.028,Dt,.005));const x=[c-.013,.449,.023],g=[c-u,.512,.098],p=[c-u*.76,h-.096,.071],_=[c-.034,h-.299,.023];e.rod(x,g,.015,Pt,.01),e.rod(_,p,.014,Pt,.009),e.rod(p,f,.004,fn),e.rod([c-.034,h-.19,0],[c-u*.86,.269,-.12],.0027,fn),e.rod([c-.038,h-.04,0],[c+.198,.21,-.162],.0028,fn),e.rod([(p[0]+_[0])/2,(p[1]+_[1])/2,.047],f,.0035,fn);for(let b=1;b<8;b++){const v=b/8;e.ring([c-.013-.021*v,.449+(h-.748)*v,0],.028,.003,ot)}e.rod(g,[c-u*.84,.255,0],.004,fn),a.push(Vr(s,x,g,p,_,c<0?"main":"fore"));for(const b of[-1,1]){const v=[c,.229,b*.215];for(const M of[-.092,0,.092])e.rod([c+M,v[1],v[2]],[c-.032,h-.22,0],.004,fn);for(let M=1;M<=11;M++){const y=M/14,A=.229+(h-.449)*y,E=v[2]*(1-y),S=c-.032*y;e.rod([S-.092*(1-y),A,E],[S+.092*(1-y),A,E],.0026,fn)}}c<0&&a.push(Vr(s,[f[0],h-.075,0],[c-.35,h-.1,0],[c-.35,h-.016,0],f,"flag"))}e.rod([-.266,1.482,0],[.281,1.315,0],.004,fn);for(const[c,h,u]of[[1.007,1.315,.712],[.685,1.036,.37]]){const f=[.285,h,0],d=[c,.43,0];e.rod(f,d,.004,fn),a.push(Vr(s,d,[u,.391,.082],[.29,h-.038,.009],f))}s.scale.set(1.19,1.03,1.05),e.build(s);const o=Pi(.54);o.position.set(-.71,.44,.142);const r=Pi(.42);r.position.set(-.71,.44,-.142);const l=Pi(.36,"255,176,78");return l.position.set(-.266,1.544,0),s.add(o,r,l),{group:s,animate(c){for(const u of a)u(c,we.uWind.value);const h=.74+.22*we.uNight.value;o.material.opacity=h,r.material.opacity=h*.85,l.material.opacity=(.18+.88*we.uLight.value)*(1-.68*we.uDay.value)*(.92+.08*Math.sin(c*3.3))}}}function Pi(s,e="255,143,38"){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);for(const[r,l]of[[0,1],[.1,.65],[.25,.25],[.5,.078],[1,0]])i.addColorStop(r,`rgba(${e},${l})`);n.fillStyle=i,n.fillRect(0,0,128,128);const a=new Oa(t);a.colorSpace=Ft;const o=new fp(new ju({map:a,blending:bi,depthWrite:!1}));return o.scale.setScalar(s),o.renderOrder=5,o}function P2(){const s=new kt,e=new Fi,t=15567414,n=16772040,i=9979172,a=(o,r,l)=>e.add(new st(1,20,14).scale(...r).translate(...o),l);a([0,.041,-.05],[.059,.046,.091],t),a([0,.037,.014],[.046,.034,.042],n),a([0,.074,.023],[.054,.046,.044],t);for(const o of[-1,1]){e.rod([o*.031,.099,.019],[o*.042,.137,.019],.023,t,.002,4),e.rod([o*.032,.105,.033],[o*.041,.127,.024],.012,13793636,.001,4),a([o*.021,.012,.045],[.016,.014,.027],n),a([o*.011,.06,.062],[.016,.013,.008],n),e.line([[o*.012,.079,.065],[o*.022,.076,.064],[o*.034,.08,.057]],.0024,3482140);for(const r of[.057,.062])e.rod([o*.017,r,.069],[o*.061,r-.003,.069],8e-4,n);for(let r=0;r<3;r++){const l=-.036-r*.025;e.line([[0,.086,l],[o*.038,.077,l-.006],[o*.054,.056,l]],.004,i)}}for(let o=-1;o<=1;o++)e.rod([.014*o,.111,.048],[.011*o,.093,.063],.004,i,.001);return a([0,.067,.07],[.006,.004,.003],7418917),e.line([[0,.035,-.125],[.06,.04,-.108],[.063,.019,-.011],[.048,.014,.028]],.013,t),e.build(s),s.position.set(1.788,.012,-.112),s}function L2(){const s=new kt,e=new kt,t=tn(678),n=.895;e.scale.y=n,s.add(e);let i=new Fi;const a=9602162,o=16772553,r=[];function l(C,D,H,Z=s){const Q=new vt({color:5913891,emissive:16745252}),se=new Ne(new Ye(...D),Q),ue=Pi(H);se.position.set(...C),ue.position.copy(se.position),ue.position.z+=D[2]*.54,Z.add(se,ue),Z===e&&(C[1]*=n),r.push({p:C,halo:ue,bulb:Q})}const c=3.08,h=-.205,u=(C,D,H,Z,Q,se=48)=>i.add(new Le(Z,H,D,se).translate(c,C+D*.5,h),Q,Q===ot||Q===Dt?"metal":"masonry");for(let C=0;C<5;C++){const D=.416-C*.018;u(-.303+C*.084,.083,D,D-.01,a);for(let H=0;H<22;H++){const Z=(H+C*.5)*Math.PI/11;i.add(new Le(D,D+.01,.079,4,1,!0,Z,.275).translate(c,-.262+C*.084,h),[11773075,9996918,7825496,11114110][H%4])}}u(.112,.045,.356,.35,o),u(.155,.054,.288,.268,8730149);for(let C=0;C<18;C++){const D=.254-.005*C;u(.208+.044*C,.044,D,D-.005,C<2||C>=7&&C<12?11220771:14931126),i.ring([c,.208+.044*C,h],D-.001,.002,C>=7&&C<=12?9515811:14206116)}for(let C=0;C<4;C++){const D=C*Math.PI/2,H=Math.sin(D),Z=Math.cos(D),Q=(se,ue)=>[c+se*H,ue,h+se*Z];for(const se of[.42,.837]){const ue=.255-(se-.21)*.114;i.add(new Ye(.095,.155,.023).rotateY(D).translate(...Q(ue,se)),Fn),l(Q(ue+.016,se),C%2?[.014,.11,.055]:[.055,.11,.014],.19,e),i.add(new Ye(.104,.016,.047).rotateY(D).translate(...Q(ue,se-.081)),a),i.add(new Ye(.086,.009,.01).rotateY(D).translate(...Q(ue+.025,se)),ot)}}i.box([c,.301,h+.247],[.139,.263,.061],4335898);for(let C=-2;C<=2;C++)i.box([c+C*.021,.301,h+.281],[.018,.221,.011],Fn);i.ring([c,.35,h+.29],.028,.005,ot,!0),i.add(new La(.024,16).translate(c,.35,h+.29),o,"lamp");for(const C of[-1,1])i.box([c+.047*C,.455,h+.281],[.121,.022,.063],Pt,-C*.52);const f=[];for(let C=0;C<=29;C++){const D=.29+C*.156,H=.163+C*.029,Z=(se,ue)=>[c+se*Math.sin(D),H+ue,h+se*Math.cos(D)],Q=.317-.0036*C;i.add(new Ye(.072,.018,.143).rotateY(D).translate(...Z(Q,0)),Dt),C%2===0&&i.rod(Z(Q+.06,0),Z(Q+.06,.105),.005,Dt),f.push(Z(Q+.06,.105))}i.line(f,.007,6637106),u(.951,.056,.181,.256,Dt),u(1.007,.026,.274,.274,ot),u(1.033,.026,.27,.27,Fn),u(1.059,.052,.181,.171,10368290);for(let C=0;C<20;C++){const D=C*Math.PI/10,H=(Z,Q)=>[c+Math.cos(D)*Z,Q,h+Math.sin(D)*Z];i.rod(H(.25,1.053),H(.25,1.173),.006,Dt),C%2===0&&(i.rod(H(.149,1.104),H(.149,1.339),.009,Dt),i.rod(H(.245,1.011),H(.167,.919),.009,Dt))}for(const C of[1.108,1.173])i.ring([c,C,h],.25,.007,ot);for(const C of[1.112,1.295,1.331])i.ring([c,C,h],.149,.009,ot);u(1.119,.207,.123,.123,16760913);for(let C=0;C<10;C++)i.ring([c,1.131+C*.02,h],.124,.008,o);i.add(new Le(.127,.127,.195,40).translate(c,1.22,h),16770951,"lamp"),u(1.329,.027,.206,.205,Dt);const d=(C,D)=>[c+.195*Math.cos(D)*Math.cos(C),1.355+.138*Math.sin(D),h+.195*Math.cos(D)*Math.sin(C)];i.add(new st(1,48,12,0,Math.PI*2,0,Math.PI/2).scale(.195,.138,.195).translate(c,1.355,h),5475449,"metal");for(let C=0;C<12;C++)i.line(Array.from({length:8},(D,H)=>d(C*Math.PI/6,H*Math.PI/14)),.006,10581315);i.ring([c,1.357,h],.195,.011,ot),u(1.488,.062,.027,.007,ot),i.add(new st(.023,16,10).translate(c,1.521,h),5078376,"metal"),i.rod([c-.075,1.518,h],[c+.075,1.518,h],.0035,ot),i.rod([c,1.518,h-.075],[c,1.518,h+.075],.0035,ot);const m=new kt,x=new Fi;x.rod([-.095,0,0],[.105,0,0],.004,ot),x.rod([.078,0,0],[.124,0,0],.014,ot,.001,6),x.box([-.088,.012,0],[.046,.024,.005],ot,.28,"metal"),x.box([-.088,-.012,0],[.046,.024,.005],ot,-.28,"metal"),x.build(m),m.position.set(c,1.552,h),e.add(m);const g=Pi(.95,"255,128,29");g.position.set(c,1.22,h+.163),e.add(g);const p=new Ne(new bn(.49,5.6,48,1,!0).rotateZ(-Math.PI/2).translate(-2.8,0,0),new ei({transparent:!0,depthWrite:!1,blending:bi,side:Qe,uniforms:{...we},vertexShader:`
      varying vec3 p; varying float t,axial; uniform mat4 uInv;
      void main(){vec4 w=modelMatrix*vec4(position,1.);p=(uInv*w).xyz;t=-position.x;
        vec3 axis=normalize(mat3(modelMatrix)*vec3(1.,0.,0.));
        axial=abs(dot(normalize(cameraPosition-w.xyz),axis));
      gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 p; varying float t,axial; uniform float uDay,uNight,uLight; uniform mat4 uInv;
      void main(){float f=(1.-smoothstep(3.74,4.06,p.x))*smoothstep(0.,.24,t)*(1.-smoothstep(0.,5.6,t))*(1.-smoothstep(1.36,1.59,length(p.yz)));
      vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
      vec3 sight=normalize((uInv*vec4(cameraPosition,1.)).xyz-p);
      float edge=smoothstep(.015,.65,abs(dot(norm,sight)));
      gl_FragColor=vec4(1.,.52,.14,f*edge*(1.-axial*.82)*(.22+.078*uNight+.054*uLight)*(1.-.84*uDay));}`}));p.position.set(c,1.22,h),p.renderOrder=5,e.add(p),i.build(e),i=new Fi;const _=4401948,b=15388581,v=[2505029,3426647,3031631,3755866,3163218],M=2.236,y=-.348,A=tn(481);function E(C,D,H){const Z=new jo;return Z.moveTo(-C/2,0),Z.lineTo(0,D),Z.lineTo(C/2,0),Z.closePath(),new ka(Z,{depth:H,bevelEnabled:!1}).translate(0,0,-H/2)}i.box([M,-.142,y],[.758,.359,.566],7562063);for(const C of[-1,1])for(let D=0;D<4;D++)for(let H=0;H<7;H++){const Z=M+(H-3)*.108;i.box([Z,-.181+.065*D,y+C*.285],[.104,.059,.017+t()*.019],t()<.5?9271652:11310203)}i.box([M,.241,y],[.74,.4,.54],b),i.add(E(.54,.272,.74).rotateY(Math.PI/2).translate(M,.44,y),b);for(const C of[.059,.135,.408])i.box([M,C,y],[.769,.025,.574],_);for(const C of[-1,1]){const D=M+C*.373;for(const Q of[-.257,0,.257])i.box([D,.242,y+Q],[.024,.394,.025],_);for(const Q of[-1,1])i.rod([D,.421,y+Q*.259],[D,.666,y],.015,_,.015,4),i.rod([D,.147,y],[D,.404,y+Q*.25],.014,_,.014,4);i.box([D,.558,y],[.024,.27,.024],_);const H=y+C*.277;for(const Q of[-.36,-.097,.097,.36])i.box([M+Q,.245,H],[.026,.408,.023],_);for(const Q of[-1,1])i.rod([M+Q*.112,.136,H+C*.012],[M+Q*.35,.399,H+C*.012],.013,_,.013,4);for(const Q of[-.229,.229]){const se=M+Q;i.box([se,.252,H],[.163,.207,.036],_),l([se,.251,H+C*.021],[.124,.161,.009],.36),i.box([se,.252,H+C*.03],[.011,.164,.011],_);for(const ue of[.22,.282])i.box([se,ue,H+C*.03],[.135,.009,.01],_);i.box([se,.15,H+C*.014],[.192,.023,.069],Pt);for(const ue of[-1,1]){const ve=se+ue*.106;i.box([ve,.253,H+C*.025],[.044,.194,.018],Fn);for(let de=-3;de<=3;de++)i.box([ve,.253+de*.024,H+C*.036],[.04,.015,.01],3764337)}i.box([se,.136,H+C*.062],[.204,.05,.061],Fn),i.box([se,.156,H+C*.062],[.216,.01,.069],12092493);for(let ue=0;ue<22;ue++){const ve=se+(A()-.5)*.195,de=H+C*(.049+A()*.05),te=.164+A()*.026;i.add(new Vs(.017).scale(1.2,.66,1).rotateZ(A()*2).translate(ve,te,de),[3756834,7569460,5334828][ue%3]),ue%2===0&&i.add(new Xo(.011).translate(ve,te+.015,de+C*.009),ue%4?15683619:o)}}i.box([M,.19,H],[.16,.297,.054],_);for(let Q=-2;Q<=2;Q++)i.box([M+.027*Q,.184,H+C*.028],[.023,.26,.008],Fn);i.ring([M,.251,H+C*.037],.038,.006,ot,!0),i.add(new La(.033,20).translate(M,.251,H+C*.037),o,"lamp");for(const Q of[0,Math.PI/2])i.box([M,.251,H+C*.04],[.071,.006,.008],_,Q);i.add(new st(.011,10,8).translate(M-.045,.187,H+C*.043),ot,"metal"),i.add(new Ye(.228,.02,.131).rotateX(C*.31).translate(M,.345,H+C*.053),_);for(let Q=0;Q<10;Q++)for(let se=0;se<15;se++){const ue=.309-Q*.032,ve=(se-7)*.056+(Q%2-.5)*.019;C>0&&Math.abs(Math.abs(ve)-.19)<.066&&ue>.139&&ue<.284||i.add(new Ye(.054,.015,.064).rotateX(C*.65).translate(M+ve,.728-ue+t()*.002,y+C*ue),v[Math.floor(t()*v.length)])}i.rod([M-.433,.391,y+C*.33],[M+.433,.391,y+C*.33],.015,Fn),i.rod([M-.433,.402,y+C*.34],[M+.433,.402,y+C*.34],.005,ot);for(const Q of[M-.422,M+.422])i.rod([Q,.39,y+C*.33],[Q,.729,y],.014,_);const Z=M+.19*C;i.box([Z,.52,-.167],[.15,.153,.169],Pt),i.add(E(.15,.083,.169).translate(Z,.593,-.167),b),i.box([Z,.543,-.079],[.113,.112,.016],_),i.box([Z,.543,-.068],[.078,.09,.008],16761181,0,"lamp"),i.box([Z,.543,-.062],[.008,.095,.007],_),i.box([Z,.543,-.062],[.085,.008,.007],_),i.box([Z,.479,-.075],[.151,.017,.055],Fn);for(const Q of[-1,1]){for(let se=0;se<4;se++)i.box([Z+Q*(.081-se*.023),.601+se*.022,-.161],[.046,.014,.228],v[se],-Q*.78);i.rod([Z+Q*.098,.578,-.048],[Z,.677,-.048],.009,_)}}i.rod([M-.436,.734,y],[M+.436,.734,y],.017,v[0]);for(let C=0;C<10;C++)i.box([2.104,.583+C*.031,-.431],[.106,.03,.108],C%3?9261888:10842709);i.box([2.104,.896,-.431],[.134,.032,.138],a),i.box([2.104,.914,-.431],[.073,.008,.073],Dt);for(const C of[-.578,-.113])i.rod([1.72,-.14,C],[1.72,.31,C],.016,_);i.box([1.788,.334,y],[.205,.028,.542],Fn,.31);for(let C=-3;C<=3;C++)i.box([1.788,.349,y+.082*C],[.205,.01,.009],5539706,.31);i.rod([1.684,.305,y-.275],[1.684,.305,y+.275],.007,ot),i.box([1.79,-.006,y],[.2,.036,.515],Pt);for(let C=0;C<3;C++)for(let D=0;D<5-C;D++){const H=2.453+D*.037+C*.017;i.rod([H,.021+.033*C,-.069],[H,.021+.033*C,.031+t()*.029],.019,8803377)}for(let C=0;C<6;C++)i.box([M,.027-.041*C,-.008+C*.059],[.238,.063,.073],a);for(let C=0;C<8;C++)i.box([2.43+C*.076,-.114+C*.035,.165],[.079,.127,.174],a);for(let C=0;C<4;C++){const D=2.426+C*.134,H=.049+.069*C;i.rod([D,H-.147,.253],[D,H,.253],.012,Dt),C<3&&i.rod([D,H,.253],[D+.134,H+.069,.253],.012,Pt)}for(let C=0;C<16;C++){const D=1.416+C*.054;i.box([D,-.147+.004*Math.sin(C*4),.27],[.052,.032,.318],C%3===0?10184251:11566673,0)}for(const C of[.14,.395])i.box([1.824,-.186,C],[.884,.047,.047],_);for(const C of[-1,1]){const D=.27+C*.163;for(let H=0;H<4;H++){const Z=1.45+H*.242;i.rod([Z,-.69,D],[Z,-.061,D],.026,Pt),i.ring([Z,-.108,D],.026,.005,ot),H<3&&i.line([[Z,-.064,D],[Z+.121,-.105,D],[Z+.242,-.064,D]],.005,fn),H||(l([Z,-.012,D],[.052,.083,.052],.42),i.rod([Z,.029,D],[Z,.065,D],.049,Dt,.014))}}for(const[C,D,H]of[[2.05,-.198,.19],[1.925,-.207,.242],[2.607,.04,.12]]){i.rod([C,D,H],[C,D+.13,H],.053,Pt,.053,14);for(const Z of[.012,.101])i.ring([C,D+Z,H],.053,.006,Dt)}i.rod([1.729,-.276,.363],[1.729,.172,.363],.016,Pt),i.line([[1.729,.166,.363],[1.708,.204,.363],[1.643,.208,.363],[1.633,.158,.363]],.007,Dt),i.box([1.633,.112,.363],[.043,.074,.043],16755778,0,"lamp"),i.rod([1.633,.147,.363],[1.633,.17,.363],.042,Dt,.012);for(const C of[.16,.294])for(let D=0;D<3;D++)i.ring([1.619,-.124+D*.009,C],.047,.007,9990211);i.add(new Le(.042,.03,.009,18).translate(1.792,.016,-.248),16117216),i.add(new Le(.032,.032,.003,16).translate(1.792,.021,-.248),16775142),i.add(new st(.016,10,8).scale(1.5,.38,.55).rotateY(.45).translate(1.792,.024,-.248),10271177,"metal"),i.line([[1.72,.268,-.113],[1.72,.284,-.152],[1.72,.252,-.164]],.005,Dt),i.box([1.72,.226,-.164],[.028,.042,.028],16760412,0,"lamp"),i.rod([1.72,.247,-.164],[1.72,.266,-.164],.028,Dt,.006);const S=1.815,w=-.103,L=.182;i.box([S,w,L],[.112,.054,.086],9198388,0,"wood");for(const C of[-.014,.014])i.box([S,w+C,L],[.118,.01,.092],Pt);i.add(new st(.024,14,10).translate(S-.022,w+.034,L-.01),3120012,"metal"),i.add(new st(.021,14,10).translate(S+.022,w+.031,L+.012),14255666,"metal"),i.ring([S-.022,w+.034,L-.01],.0245,.0025,fn,!0),i.ring([S+.022,w+.031,L+.012],.0215,.0025,fn);for(let C=0;C<4;C++)i.add(new At(.038,.01,7,10,Math.PI/2).rotateZ(C*Math.PI/2).translate(1.934,-.095,.463),C%2?16773590:_l);const F=[],k=(C,D,H,Z)=>{const Q=[];for(let se=0;se<=8;se++){const ue=se/8;Q.push([St.lerp(C[0],D[0],ue),St.lerp(C[1],D[1],ue)-H*Math.sin(ue*Math.PI),St.lerp(C[2],D[2],ue)])}i.line(Q,.003,Dt);for(let se=1;se<=Z;se++){const ue=se/(Z+1),ve=St.lerp(C[0],D[0],ue),de=St.lerp(C[1],D[1],ue)-H*Math.sin(ue*Math.PI)-.013,te=St.lerp(C[2],D[2],ue);i.add(new st(.012,10,8).translate(ve,de,te),16762980,"lamp");const G=Pi(.15,"255,170,68");G.position.set(ve,de,te),s.add(G),F.push(G)}};k([1.729,.17,.363],[1.825,.388,-.02],.105,4),k([1.729,.168,.363],[2.176,-.061,.433],.065,3);const B=Pi(.25,"255,165,64");B.position.set(1.72,.226,-.164),s.add(B),F.push(B),i.build(s);const W=P2();s.add(W);const X=Array.from({length:9},()=>{const C=Pi(.2,"238,235,225");return C.material.color.set(13100287),C.material.blending=$i,s.add(C),C});return{group:s,animate(C){W.scale.y=1+.032*Math.sin(C*2.6),X.forEach((H,Z)=>{const Q=(C*.255+Z/9)%1;H.position.set(2.104-Q*(.18+.52*we.uWind.value)+Q*.051*Math.sin(3*C-12*Q),.914+.535*Q,-.431+.06*Q),H.scale.setScalar(.155+.419*Q),H.material.opacity=.59*(1-Q)**2}),p.rotation.set(0,C*.57-1.44,.125,"YXZ"),m.rotation.y=.35+.24*Math.sin(C*.72)+.18*we.uWind.value*Math.sin(C*2.1),we.uBeam.value.set(-1,0,0).applyQuaternion(p.quaternion).multiply(e.scale).normalize();const D=1.12+.38*we.uLight.value+.15*Math.cos(C*1.14);g.material.opacity=D*.48*(1-.55*we.uDay.value),we.uLamps.value[0].set(c,1.22*n,h,D*2),r.forEach(({p:H,halo:Z,bulb:Q},se)=>{const ue=we.uLight.value;Q.emissiveIntensity=.038+3.1*ue,Z.material.opacity=ue*1.15*(1-.62*we.uDay.value),we.uLamps.value[se+1].set(...H,ue*.52)}),F.forEach((H,Z)=>{H.material.opacity=we.uLight.value*(1-.72*we.uDay.value)*(.84+.16*Math.sin(C*2.4+Z*1.7))})}}}function I2(s,e,t){const n=new Bc(16777215,3);n.castShadow=!0,n.shadow.mapSize.set(4096,2048),Object.assign(n.shadow.camera,{left:-3.4,right:3.4,top:1.9,bottom:-1.9,near:1,far:13}),n.shadow.bias=-6e-4,n.shadow.normalBias=.008,n.shadow.radius=2.2;const i=new Bc(16777215,1),a=new f0(16777215,5592405,1);n.target.position.set(0,0,0),e.add(n,n.target),i.target=e,s.add(i,a),t.shadowMap.autoUpdate=!1;const o=new ze,r=new ze,l=new ze;let c=0;const h=new Wu;h.add(new Ne(new st(30,40,24),Ze(xn,Mf,{side:Kt})));const u=new Gc(t);let f,d=[],m=0;const x=(b,v,M,y)=>(y.set(b).lerp(g.set(v),we.uDay.value),y.lerp(g.set(M),we.uNight.value)),g=new Ue,p=new Ue(13165567),_=(b,v,M)=>it(it(b,v,we.uDay.value),M,we.uNight.value);return b=>{const v=St.smoothstep(we.uRain.value,.21,.82),M=v*St.smoothstep(we.uWind.value,.22,.62),y=we.uFlash.value,A=(1-.64*v)*(1-.22*M);if(x(16761217,16773336,8829695,n.color),y>.01&&n.color.lerp(p,Math.min(1,y*.55)),n.intensity=_(3.6,4.1,.88)*A+y*1.15,n.position.set(-4.6,4.7,_(1.85,2.1,1.6)),c++%4===0?(t.shadowMap.needsUpdate=!0,o.copy(e.matrixWorld)):(c%4===2&&r.copy(n.shadow.matrix),n.shadow.matrix.copy(r).multiply(o).multiply(l.copy(e.matrixWorld).invert())),x(16747068,14676735,8825087,i.color),y>.01){i.color.lerp(p,Math.min(1,y*.88));const S=we.uFlashDir.value;i.position.copy(e.position).add(xu.set(Math.sin(S)*6.5,3.2,-Math.cos(S)*6.5))}else i.position.copy(e.position).add(xu.set(-1.4,1.9,-5));i.intensity=_(3.2,.9,1.2)*A+y*5.2,x(11124694,12574975,6127540,a.color),y>.01&&a.color.lerp(p,Math.min(1,y*.72)),x(8018496,10127978,2240575,a.groundColor),a.intensity=_(.75,1.5,.45)*(1-.24*M)+y*1.45,s.environmentIntensity=_(.52,.55,.42)*(1-.18*M)+y*.28,m-=b;const E=[we.uDay.value,we.uNight.value,we.uRain.value,we.uClear.value,we.uWind.value];if(!f||m<=0&&E.some((S,w)=>Math.abs(S-d[w])>.04)){const S=u.fromScene(h,.02,.1,60);f?.dispose(),f=S,s.environment=f.texture,d=E,m=.35}}}const xu=new I;uf.onProgress=(s,e,t)=>{window.__GAME_LOADING__?.setProgress?.(e,t)};const Hn=new fx({canvas:document.querySelector("canvas"),antialias:!0,powerPreference:"high-performance"});Hn.shadowMap.enabled=!0;Hn.shadowMap.type=yu;Hn.toneMapping=wu;const Ys=new Wu,ut=new yx,Cn=new kt;Cn.scale.x=-1;Ys.add(Cn);Ix(Ys);_2(Cn,Hn);M2(Cn);const[N2,D2]=await Promise.all([vb(),x2(Ys)]),Rf=L2(),Xn=C2();Cn.add(R2(),N2,Rf.group,Xn.group);const F2=E2(Cn);Fa.forEach((s,e)=>we.uRocks.value[e].copy(s));const Tl=new wx(Hn.domElement),ma=Tl.camera,Cf=new Mx,U2=Ax(ut,Tl,Cf),z2=Cx(Ys,Cn),O2=I2(Ys,Cn,Hn);let As=1,Go=1;function qc(s){As=s,Hn.setPixelRatio(As),Hn.setSize(innerWidth,innerHeight),Hn.getDrawingBufferSize(we.uSize.value),we.uScreen.value.dispose();const e=new Zu(we.uSize.value.x,we.uSize.value.y);e.minFilter=e.magFilter=rn,we.uScreen.value=e}function Pf(){ma.aspect=innerWidth/innerHeight,ma.fov=2*Math.atan(.492/Math.min(2.16,ma.aspect))*180/Math.PI,ma.updateProjectionMatrix(),Go=Math.min(devicePixelRatio,2,Math.sqrt(8294400/(innerWidth*innerHeight))),qc(Go)}Pf();window.addEventListener("resize",Pf);let To=0,qr=0,Yr=0,Eo=0;function k2(s){const e=Math.min(.05,(s-To)*.001);if(s-To<100&&!document.hidden&&(Yr+=s-To,++qr===120)){const c=Yr/qr;Eo=c<17.2?Eo+1:0,c>18.6&&As>1&&qc(Math.max(1,As-.2)),Eo>=6&&As<Go&&(qc(Math.min(Go,As+.1)),Eo=0),qr=Yr=0}To=s;const t=Math.max(1,Math.ceil(e*60));for(let c=0;c<t;c++)ut.step(e/t);we.uTime.value=ut.time,we.uCloud.value=ut.cloud,we.uSea.value=ut.sea,we.uTide.value=ut.level,we.uWind.value=ut.wind,we.uRain.value=ut.rain,we.uClear.value=ut.clear,we.uDay.value=ut.day,we.uNight.value=ut.night,we.uLight.value=ut.lights,we.uSlope.value.copy(ut.slope),Cn.position.y=ut.heave,Cn.rotation.set(ut.roll,ut.voyage.yaw,-ut.tilt,"YXZ"),we.uTravel.value.copy(ut.voyage.position);const n=ut.voyage.position,i=740+n.length(),a=.047+.028*Math.tanh(n.y/55);we.sun.value.set(.874-n.x/i,a,-1-n.y/i).normalize(),we.uSpeed.value=ut.voyage.speed,Cn.updateMatrixWorld(),we.uInv.value.copy(Cn.matrixWorld).invert();const{x:o,y:r}=ut.pos;Xn.group.position.set(o,ut.boatY,r),we.uBoat.value.copy(Xn.group.position),we.uDrift.value.copy(ut.drift);const l=1-Math.exp(-e*5.8);Xn.group.rotation.z=St.lerp(Xn.group.rotation.z,(ut.height(o+.59,r)-ut.height(o-.59,r))/1.18,l),Xn.group.rotation.x=St.lerp(Xn.group.rotation.x,(ut.height(o,r-.194)-ut.height(o,r+.194))/.388,l),Xn.group.rotation.y=St.lerp(Xn.group.rotation.y,St.clamp(-ut.drift.y*.62,-.14,.14),l),Rf.animate(ut.time),Xn.animate(ut.time),F2(ut),D2(ut.time),O2(e),z2(ut,e),U2(),Cf.update(ut),Tl.update(e,ut),Hn.render(Ys,ma),bu||(bu=!0,document.body.classList.add("ready"),window.__GAME_LOADING__?.ready?.())}let bu=!1;Hn.setAnimationLoop(k2);

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Wc="180",Cf=0,El=1,Pf=2,du=1,pu=2,li=3,pi=0,Yt=1,Ze=2,Li=0,Ki=1,mi=2,Al=3,Rl=4,Lf=5,ji=100,Df=101,If=102,Nf=103,Ff=104,Uf=200,zf=201,Of=202,kf=203,Xo=204,jo=205,Bf=206,Hf=207,Gf=208,Vf=209,Wf=210,Xf=211,jf=212,qf=213,Yf=214,qo=0,Yo=1,Ko=2,Ps=3,$o=4,Zo=5,Jo=6,Qo=7,mu=0,Kf=1,$f=2,Di=0,Zf=1,Jf=2,Qf=3,gu=4,ed=5,td=6,nd=7,Cl="attached",id="detached",vu=300,Ls=301,Ds=302,ec=303,tc=304,kr=306,gi=1e3,Ci=1001,Pr=1002,$t=1003,xu=1004,ha=1005,rn=1006,wr=1007,qn=1008,$n=1009,bu=1010,_u=1011,ba=1012,Xc=1013,Zi=1014,Un=1015,Ia=1016,jc=1017,qc=1018,_a=1020,yu=35902,Mu=35899,wu=1021,Su=1022,Tn=1023,ya=1026,Ma=1027,Yc=1028,Kc=1029,Tu=1030,$c=1031,Zc=1033,Sr=33776,Tr=33777,Er=33778,Ar=33779,nc=35840,ic=35841,sc=35842,ac=35843,rc=36196,oc=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,vc=37816,xc=37817,bc=37818,_c=37819,yc=37820,Mc=37821,wc=36492,Sc=36494,Tc=36495,Ec=36283,Ac=36284,Rc=36285,Cc=36286,wa=2300,Sa=2301,qr=2302,Pl=2400,Ll=2401,Dl=2402,sd=2500,ad=0,Eu=1,Pc=2,rd=3200,od=3201,Au=0,cd=1,Ai="",It="srgb",cn="srgb-linear",Lr="linear",Mt="srgb",ts=7680,Il=519,ld=512,hd=513,ud=514,Ru=515,fd=516,dd=517,pd=518,md=519,Lc=35044,Nl="300 es",Yn=2e3,Dr=2001;class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const pa=Math.PI/180,Is=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function Jc(s,e){return(s%e+e)%e}function gd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vd(s,e,t){return s!==e?(t-s)/(e-s):0}function ma(s,e,t){return(1-t)*s+t*e}function xd(s,e,t,n){return ma(s,e,1-Math.exp(-t*n))}function bd(s,e=1){return e-Math.abs(Jc(s,e*2)-e)}function _d(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Md(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wd(s,e){return s+Math.random()*(e-s)}function Sd(s){return s*(.5-Math.random())}function Td(s){s!==void 0&&(Fl=s);let e=Fl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ed(s){return s*pa}function Ad(s){return s*Is}function Rd(s){return(s&s-1)===0&&s!==0}function Cd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ld(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),f=r((e-n)/2),d=a((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const _t={DEG2RAD:pa,RAD2DEG:Is,generateUUID:Rn,clamp:nt,euclideanModulo:Jc,mapLinear:gd,inverseLerp:vd,lerp:ma,damp:xd,pingpong:bd,smoothstep:_d,smootherstep:yd,randInt:Md,randFloat:wd,randFloatSpread:Sd,seededRandom:Td,degToRad:Ed,radToDeg:Ad,isPowerOfTwo:Rd,ceilPowerOfTwo:Cd,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:xt,denormalize:Fn};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=a[r+0],d=a[r+1],m=a[r+2],x=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-o;const p=l*f+c*d+h*m+u*x,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const M=Math.sqrt(b),y=Math.atan2(M,p*_);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M}const v=o*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-o){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],m=a[r+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),f=l(n/2),d=l(i/2),m=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yr.copy(this).projectOnVector(e),this.sub(Yr)}reflect(e){return this.sub(Yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new I,Ul=new on;class et{constructor(e,t,n,i,a,r,o,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],b=i[4],v=i[7],M=i[2],y=i[5],R=i[8];return a[0]=r*x+o*_+l*M,a[3]=r*g+o*b+l*y,a[6]=r*p+o*v+l*R,a[1]=c*x+h*_+u*M,a[4]=c*g+h*b+u*y,a[7]=c*p+h*v+u*R,a[2]=f*x+d*_+m*M,a[5]=f*g+d*b+m*y,a[8]=f*p+d*v+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*r)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new et;function Cu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dd(){const s=Ta("canvas");return s.style.display="block",s}const zl={};function Ea(s){s in zl||(zl[s]=!0,console.warn(s))}function Id(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Ol=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Mt&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Mt&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Ol,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Ol,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const ut=Nd();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ns;class Fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=Ta("canvas")),ns.width=e.width,ns.height=e.height;const i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=fi(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class Qc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push($r(i[r].image)):a.push($r(i[r]))}else a=$r(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function $r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;const Zr=new I;class Vt extends Hs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Ci,i=Ci,a=rn,r=qn,o=Tn,l=$n,c=Vt.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Rn(),this.name="",this.source=new Qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=vu;Vt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,i=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(d+1)/2,M=(p+1)/2,y=(h+f)/4,R=(u+x)/4,E=(m+g)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=y/n,a=R/n):v>M?v<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),n=y/i,a=E/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=R/a,i=E/a),this.set(n,i,a,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Hs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const i={width:e,height:t,depth:n.depth},a=new Vt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends Od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pu extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Pn):Pn.fromBufferAttribute(a,r),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Va.subVectors(this.max,Ys),is.subVectors(e.a,Ys),ss.subVectors(e.b,Ys),as.subVectors(e.c,Ys),xi.subVectors(ss,is),bi.subVectors(as,ss),zi.subVectors(is,as);let t=[0,-xi.z,xi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,xi.z,0,-xi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-xi.y,xi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return!Jr(t,is,ss,as,Va)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,is,ss,as,Va))?!1:(Wa.crossVectors(xi,bi),t=[Wa.x,Wa.y,Wa.z],Jr(t,is,ss,as,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ii=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Ga=new xn,is=new I,ss=new I,as=new I,xi=new I,bi=new I,zi=new I,Ys=new I,Va=new I,Wa=new I,Oi=new I;function Jr(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Oi.fromArray(s,a);const o=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bd=new xn,Ks=new I,Qr=new I;class Qn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bd.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Qr)),this.expandByPoint(Ks.copy(e.center).sub(Qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const si=new I,eo=new I,Xa=new I,_i=new I,to=new I,ja=new I,no=new I;class Na{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){eo.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(eo);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Xa),o=_i.dot(this.direction),l=-_i.dot(Xa),c=_i.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*l-o,f=r*o-l,m=a*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eo).addScaledVector(Xa,f),d}intersectSphere(e,t){si.subVectors(e.center,this.origin);const n=si.dot(this.direction),i=si.dot(si)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,a){to.subVectors(t,e),ja.subVectors(n,e),no.crossVectors(to,ja);let r=this.direction.dot(no),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;_i.subVectors(this.origin,e);const l=o*this.direction.dot(ja.crossVectors(_i,ja));if(l<0)return null;const c=o*this.direction.dot(to.cross(_i));if(c<0||l+c>r)return null;const h=-o*_i.dot(no);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(e,t,n,i,a,r,o,l,c,h,u,f,d,m,x,g){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,u,f,d,m,x,g)}set(e,t,n,i,a,r,o,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),a=1/rs.setFromMatrixColumn(e,1).length(),r=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const f=r*h,d=r*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*o,t[4]=-r*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*h,t[9]=x-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,d=r*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,d=r*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){const f=r*l,d=r*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=r*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Gd)}lookAt(e,t,n){const i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),yi.crossVectors(n,mn),yi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),yi.crossVectors(n,mn)),yi.normalize(),qa.crossVectors(mn,yi),i[0]=yi.x,i[4]=qa.x,i[8]=mn.x,i[1]=yi.y,i[5]=qa.y,i[9]=mn.y,i[2]=yi.z,i[6]=qa.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],b=n[7],v=n[11],M=n[15],y=i[0],R=i[4],E=i[8],S=i[12],w=i[1],D=i[5],N=i[9],B=i[13],W=i[2],G=i[6],X=i[10],A=i[14],U=i[3],k=i[7],te=i[11],ee=i[15];return a[0]=r*y+o*w+l*W+c*U,a[4]=r*R+o*D+l*G+c*k,a[8]=r*E+o*N+l*X+c*te,a[12]=r*S+o*B+l*A+c*ee,a[1]=h*y+u*w+f*W+d*U,a[5]=h*R+u*D+f*G+d*k,a[9]=h*E+u*N+f*X+d*te,a[13]=h*S+u*B+f*A+d*ee,a[2]=m*y+x*w+g*W+p*U,a[6]=m*R+x*D+g*G+p*k,a[10]=m*E+x*N+g*X+p*te,a[14]=m*S+x*B+g*A+p*ee,a[3]=_*y+b*w+v*W+M*U,a[7]=_*R+b*D+v*G+M*k,a[11]=_*E+b*N+v*X+M*te,a[15]=_*S+b*B+v*A+M*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+a*l*u-i*c*u-a*o*f+n*c*f+i*o*d-n*l*d)+x*(+t*l*d-t*c*f+a*r*f-i*r*d+i*c*h-a*l*h)+g*(+t*c*u-t*o*d-a*r*u+n*r*d+a*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*f+i*r*u-n*r*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*c-x*f*c+x*l*d-o*g*d-u*l*p+o*f*p,b=m*f*c-h*g*c-m*l*d+r*g*d+h*l*p-r*f*p,v=h*x*c-m*u*c+m*o*d-r*x*d-h*o*p+r*u*p,M=m*u*l-h*x*l-m*o*f+r*x*f+h*o*g-r*u*g,y=t*_+n*b+i*v+a*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return e[0]=_*R,e[1]=(x*f*a-u*g*a-x*i*d+n*g*d+u*i*p-n*f*p)*R,e[2]=(o*g*a-x*l*a+x*i*c-n*g*c-o*i*p+n*l*p)*R,e[3]=(u*l*a-o*f*a-u*i*c+n*f*c+o*i*d-n*l*d)*R,e[4]=b*R,e[5]=(h*g*a-m*f*a+m*i*d-t*g*d-h*i*p+t*f*p)*R,e[6]=(m*l*a-r*g*a-m*i*c+t*g*c+r*i*p-t*l*p)*R,e[7]=(r*f*a-h*l*a+h*i*c-t*f*c-r*i*d+t*l*d)*R,e[8]=v*R,e[9]=(m*u*a-h*x*a-m*n*d+t*x*d+h*n*p-t*u*p)*R,e[10]=(r*x*a-m*o*a+m*n*c-t*x*c-r*n*p+t*o*p)*R,e[11]=(h*o*a-r*u*a-h*n*c+t*u*c+r*n*d-t*o*d)*R,e[12]=M*R,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*R,e[14]=(m*o*i-r*x*i-m*n*l+t*x*l+r*n*g-t*o*g)*R,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,m=a*u,x=r*h,g=r*u,p=o*u,_=l*c,b=l*h,v=l*u,M=n.x,y=n.y,R=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+v)*M,i[2]=(m-b)*M,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+p))*y,i[6]=(g+_)*y,i[7]=0,i[8]=(m+b)*R,i[9]=(g-_)*R,i[10]=(1-(f+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=rs.set(i[0],i[1],i[2]).length();const r=rs.set(i[4],i[5],i[6]).length(),o=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Ln.copy(this);const c=1/a,h=1/r,u=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=Yn,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,x;if(l)m=a/(r-a),x=r*a/(r-a);else if(o===Yn)m=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Dr)m=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=Yn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,x;if(l)m=1/(r-a),x=r/(r-a);else if(o===Yn)m=-2/(r-a),x=-(r+a)/(r-a);else if(o===Dr)m=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new I,Ln=new Ie,Hd=new I(0,0,0),Gd=new I(1,1,1),yi=new I,qa=new I,mn=new I,Bl=new Ie,Hl=new on;class ln{constructor(e=0,t=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const Gl=new I,os=new on,ai=new Ie,Ya=new I,$s=new I,Wd=new I,Xd=new on,Vl=new I(1,0,0),Wl=new I(0,1,0),Xl=new I(0,0,1),jl={type:"added"},jd={type:"removed"},cs={type:"childadded",child:null},io={type:"childremoved",child:null};class pt extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new I,t=new ln,n=new on,i=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new et}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt($s,Ya,this.up):ai.lookAt(Ya,$s,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),os.setFromRotationMatrix(ai),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jl),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jl),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new I(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new I,ri=new I,so=new I,oi=new I,ls=new I,hs=new I,ql=new I,ao=new I,ro=new I,oo=new I,co=new ft,lo=new ft,ho=new ft;class Sn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Dn.subVectors(i,t),ri.subVectors(n,t),so.subVectors(e,t);const r=Dn.dot(Dn),o=Dn.dot(ri),l=Dn.dot(so),c=ri.dot(ri),h=ri.dot(so),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(r*h-o*l)*f;return a.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,oi.x),l.addScaledVector(r,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return co.setScalar(0),lo.setScalar(0),ho.setScalar(0),co.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(co,a.x),r.addScaledVector(lo,a.y),r.addScaledVector(ho,a.z),r}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),ri.subVectors(e,t),Dn.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;ls.subVectors(i,n),hs.subVectors(a,n),ao.subVectors(e,n);const l=ls.dot(ao),c=hs.dot(ao);if(l<=0&&c<=0)return t.copy(n);ro.subVectors(e,i);const h=ls.dot(ro),u=hs.dot(ro);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(ls,r);oo.subVectors(e,a);const d=ls.dot(oo),m=hs.dot(oo);if(m>=0&&d<=m)return t.copy(a);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(hs,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ql.subVectors(a,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(ql,o);const p=1/(g+x+f);return r=x*p,o=f*p,t.copy(n).addScaledVector(ls,r).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function uo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Jc(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=uo(r,a,e+1/3),this.g=uo(r,a,e),this.b=uo(r,a,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ut.workingToColorSpace(Jt.copy(this),e),Math.round(nt(Jt.r*255,0,255))*65536+Math.round(nt(Jt.g*255,0,255))*256+Math.round(nt(Jt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,i=Jt.g,a=Jt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=It){ut.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,i=Jt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ka);const n=ma(Mi.h,Ka.h,t),i=ma(Mi.s,Ka.s,t),a=ma(Mi.l,Ka.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Ne;Ne.NAMES=Lu;let qd=0;class zn extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ki,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=jo,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yi extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new I,$a=new de;let Yd=0;class mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),a=xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}}class Du extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Iu extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kd=0;const yn=new Ie,fo=new pt,us=new I,gn=new xn,Zs=new xn,qt=new I;class ot extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?Iu:Du)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ge(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];gn.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(gn.min,Zs.min),gn.expandByPoint(qt),qt.addVectors(gn.max,Zs.max),gn.expandByPoint(qt)):(gn.expandByPoint(Zs.min),gn.expandByPoint(Zs.max))}gn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)qt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),qt.add(us)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new I,l[E]=new I;const c=new I,h=new I,u=new I,f=new de,d=new de,m=new de,x=new I,g=new I;function p(E,S,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(a,E),d.fromBufferAttribute(a,S),m.fromBufferAttribute(a,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),o[E].add(x),o[S].add(x),o[w].add(x),l[E].add(g),l[S].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,S=_.length;E<S;++E){const w=_[E],D=w.start,N=w.count;for(let B=D,W=D+N;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new I,v=new I,M=new I,y=new I;function R(E){M.fromBufferAttribute(i,E),y.copy(M);const S=o[E];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(y,S);const D=v.dot(l[E])<0?-1:1;r.setXYZW(E,b.x,b.y,b.z,D)}for(let E=0,S=_.length;E<S;++E){const w=_[E],D=w.start,N=w.count;for(let B=D,W=D+N;B<W;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,a=new I,r=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new mt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new Ie,ki=new Na,Za=new Qn,Kl=new I,Ja=new I,Qa=new I,er=new I,po=new I,tr=new I,$l=new I,nr=new I;class He extends pt{constructor(e=new ot,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){tr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(po.fromBufferAttribute(u,e),r?tr.addScaledVector(po,h):tr.addScaledVector(po.sub(t),h))}t.add(tr)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(a),ki.copy(e.ray).recast(e.near),!(Za.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Za,Kl)===null||ki.origin.distanceToSquared(Kl)>(e.far-e.near)**2))&&(Yl.copy(a).invert(),ki.copy(e.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=r[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){const y=o.getX(v),R=o.getX(v+1),E=o.getX(v+2);i=ir(this,p,e,n,c,h,u,y,R,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);i=ir(this,r,e,n,c,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=r[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){const y=v,R=v+1,E=v+2;i=ir(this,p,e,n,c,h,u,y,R,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const _=g,b=g+1,v=g+2;i=ir(this,r,e,n,c,h,u,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function $d(s,e,t,n,i,a,r,o){let l;if(e.side===Yt?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===pi,o),l===null)return null;nr.copy(o),nr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(nr);return c<t.near||c>t.far?null:{distance:c,point:nr.clone(),object:s}}function ir(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,Ja),s.getVertexPosition(l,Qa),s.getVertexPosition(c,er);const h=$d(s,e,t,n,Ja,Qa,er,$l);if(h){const u=new I;Sn.getBarycoord($l,Ja,Qa,er,u),i&&(h.uv=Sn.getInterpolatedAttribute(i,o,l,c,u,new de)),a&&(h.uv1=Sn.getInterpolatedAttribute(a,o,l,c,u,new de)),r&&(h.normal=Sn.getInterpolatedAttribute(r,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Sn.getNormal(Ja,Qa,er,f.normal),h.face=f,h.barycoord=u}return h}class Gt extends ot{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,a,4),m("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function m(x,g,p,_,b,v,M,y,R,E,S){const w=v/R,D=M/E,N=v/2,B=M/2,W=y/2,G=R+1,X=E+1;let A=0,U=0;const k=new I;for(let te=0;te<X;te++){const ee=te*D-B;for(let le=0;le<G;le++){const ce=le*w-N;k[x]=ce*_,k[g]=ee*b,k[p]=W,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[p]=y>0?1:-1,h.push(k.x,k.y,k.z),u.push(le/R),u.push(1-te/E),A+=1}}for(let te=0;te<E;te++)for(let ee=0;ee<R;ee++){const le=f+ee+G*te,ce=f+ee+G*(te+1),ge=f+(ee+1)+G*(te+1),xe=f+(ee+1)+G*te;l.push(le,ce,xe),l.push(ce,ge,xe),U+=6}o.addGroup(d,U,S),d+=U,f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function sn(s){const e={};for(let t=0;t<s.length;t++){const n=Ns(s[t]);for(const i in n)e[i]=n[i]}return e}function Zd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Nu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Jd={clone:Ns,merge:sn};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Fu extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new I,Zl=new de,Jl=new de;class an extends Fu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fs=-90,ds=1;class tp extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(fs,ds,e,t);i.layers=this.layers,this.add(i);const a=new an(fs,ds,e,t);a.layers=this.layers,this.add(a);const r=new an(fs,ds,e,t);r.layers=this.layers,this.add(r);const o=new an(fs,ds,e,t);o.layers=this.layers,this.add(o);const l=new an(fs,ds,e,t);l.layers=this.layers,this.add(l);const c=new an(fs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uu extends Vt{constructor(e=[],t=Ls,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class np extends Ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Uu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gt(5,5,5),a=new Zn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Li});a.uniforms.tEquirect.value=t;const r=new He(i,a),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=rn),new tp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class kt extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ip={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class zu extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ou{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new I;class Aa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),a=xt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Aa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ku extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ps;const Js=new I,ms=new I,gs=new I,vs=new de,Qs=new de,Bu=new Ie,sr=new I,ea=new I,ar=new I,Ql=new de,go=new de,eh=new de;class sp extends pt{constructor(e=new ku){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ou(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Aa(n,3,0,!1)),ps.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=ps,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Bu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;rr(sr.set(-.5,-.5,0),gs,r,ms,i,a),rr(ea.set(.5,-.5,0),gs,r,ms,i,a),rr(ar.set(.5,.5,0),gs,r,ms,i,a),Ql.set(0,0),go.set(1,0),eh.set(1,1);let o=e.ray.intersectTriangle(sr,ea,ar,!1,Js);if(o===null&&(rr(ea.set(-.5,.5,0),gs,r,ms,i,a),go.set(0,1),o=e.ray.intersectTriangle(sr,ar,ea,!1,Js),o===null))return;const l=e.ray.origin.distanceTo(Js);l<e.near||l>e.far||t.push({distance:l,point:Js.clone(),uv:Sn.getInterpolation(Js,sr,ea,ar,Ql,go,eh,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function rr(s,e,t,n,i,a){vs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qs.x=a*vs.x-i*vs.y,Qs.y=i*vs.x+a*vs.y):Qs.copy(vs),s.copy(e),s.x+=Qs.x,s.y+=Qs.y,s.applyMatrix4(Bu)}const th=new I,nh=new ft,ih=new ft,ap=new I,sh=new Ie,or=new I,vo=new Qn,ah=new Ie,xo=new Na;class rp extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,or),this.boundingBox.expandByPoint(or)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,or),this.boundingSphere.expandByPoint(or)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1&&(ah.copy(i).invert(),xo.copy(e.ray).applyMatrix4(ah),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;nh.fromBufferAttribute(i.attributes.skinIndex,e),ih.fromBufferAttribute(i.attributes.skinWeight,e),th.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=ih.getComponent(a);if(r!==0){const o=nh.getComponent(a);sh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ap.copy(th).applyMatrix4(sh),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Hu extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tl extends Vt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=$t,h=$t,u,f){super(null,r,o,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rh=new Ie,op=new Ie;class nl{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:op;rh.multiplyMatrices(o,t[a]),rh.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new tl(t,e,e,Tn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Hu),this.bones.push(r),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class vi extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xs=new Ie,oh=new Ie,cr=[],ch=new xn,cp=new Ie,ta=new He,na=new Qn;class wt extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ch.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ch)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),na.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,xs),oh.multiplyMatrices(n,xs),ta.matrixWorld=oh,ta.raycast(e,cr);for(let r=0,o=cr.length;r<o;r++){const l=cr[r];l.instanceId=a,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(i*this.count),i,this.count,Yc,Un));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bo=new I,lp=new I,hp=new et;class Ei{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=bo.subVectors(n,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hp.getNormalMatrix(e),i=this.coplanarPoint(bo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Qn,up=new de(.5,.5),lr=new I;class il{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,a=new Ei,r=new Ei){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],m=a[8],x=a[9],g=a[10],p=a[11],_=a[12],b=a[13],v=a[14],M=a[15];if(i[0].setComponents(c-r,d-h,p-m,M-_).normalize(),i[1].setComponents(c+r,d+h,p+m,M+_).normalize(),i[2].setComponents(c+o,d+u,p+x,M+b).normalize(),i[3].setComponents(c-o,d-u,p-x,M-b).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,p-g,M-v).normalize();else if(i[4].setComponents(c-l,d-f,p-g,M-v).normalize(),t===Yn)i[5].setComponents(c+l,d+f,p+g,M+v).normalize();else if(t===Dr)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=up.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(lr.x=i.normal.x>0?e.max.x:e.min.x,lr.y=i.normal.y>0?e.max.y:e.min.y,lr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gu extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ir=new I,Nr=new I,lh=new Ie,ia=new Na,hr=new Qn,_o=new I,hh=new I;class sl extends pt{constructor(e=new ot,t=new Gu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Ir.fromBufferAttribute(t,i-1),Nr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ir.distanceTo(Nr);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=a,e.ray.intersectsSphere(hr)===!1)return;lh.copy(i).invert(),ia.copy(e.ray).applyMatrix4(lh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),_=h.getX(x+1),b=ur(this,e,ia,l,p,_,x);b&&t.push(b)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=ur(this,e,ia,l,x,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=d,g=m-1;x<g;x+=c){const p=ur(this,e,ia,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=ur(this,e,ia,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ur(s,e,t,n,i,a,r){const o=s.geometry.attributes.position;if(Ir.fromBufferAttribute(o,i),Nr.fromBufferAttribute(o,a),t.distanceSqToSegment(Ir,Nr,_o,hh)>n)return;_o.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_o);if(!(c<e.near||c>e.far))return{distance:c,point:hh.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const uh=new I,fh=new I;class Dc extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uh.distanceTo(fh);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fp extends sl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vu extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dh=new Ie,Ic=new Na,fr=new Qn,dr=new I;class Fs extends pt{constructor(e=new ot,t=new Vu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=a,e.ray.intersectsSphere(fr)===!1)return;dh.copy(i).invert(),Ic.copy(e.ray).applyMatrix4(dh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);dr.fromBufferAttribute(u,g),ph(dr,g,l,i,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=f,x=d;m<x;m++)dr.fromBufferAttribute(u,m),ph(dr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ph(s,e,t,n,i,a,r){const o=Ic.distanceSqToPoint(s);if(o<t){const l=new I;Ic.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Wu extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=$t,this.minFilter=$t,this.generateMipmaps=!1,this.needsUpdate=!0}}class al extends Vt{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xu extends Vt{constructor(e,t,n=Zi,i,a,r,o=$t,l=$t,c,h=ya,u=1){if(h!==ya&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ju extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ra extends ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new I,h=new de;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(o,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends ot{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;_(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function _(){const v=new I,M=new I;let y=0;const R=(t-e)/n;for(let E=0;E<=a;E++){const S=[],w=E/a,D=w*(t-e)+e;for(let N=0;N<=i;N++){const B=N/i,W=B*l+o,G=Math.sin(W),X=Math.cos(W);M.x=D*G,M.y=-w*n+g,M.z=D*X,u.push(M.x,M.y,M.z),v.set(G,R,X).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-w),S.push(m++)}x.push(S)}for(let E=0;E<i;E++)for(let S=0;S<a;S++){const w=x[S][E],D=x[S+1][E],N=x[S+1][E+1],B=x[S][E+1];(e>0||S!==0)&&(h.push(w,D,B),y+=3),(t>0||S!==a-1)&&(h.push(D,N,B),y+=3)}c.addGroup(p,y,0),p+=y}function b(v){const M=m,y=new de,R=new I;let E=0;const S=v===!0?e:t,w=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;const D=m;for(let N=0;N<=i;N++){const W=N/i*l+o,G=Math.cos(W),X=Math.sin(W);R.x=S*X,R.y=g*w,R.z=S*G,u.push(R.x,R.y,R.z),f.push(0,w,0),y.x=G*.5+.5,y.y=X*.5*w+.5,d.push(y.x,y.y),m++}for(let N=0;N<i;N++){const B=M+N,W=D+N;v===!0?h.push(W,W+1,B):h.push(W+1,W,B),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cn extends Ye{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Cn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Br extends ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(a.slice(),3)),this.setAttribute("uv",new Ge(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new I,v=new I,M=new I;for(let y=0;y<t.length;y+=3)d(t[y+0],b),d(t[y+1],v),d(t[y+2],M),l(b,v,M,_)}function l(_,b,v,M){const y=M+1,R=[];for(let E=0;E<=y;E++){R[E]=[];const S=_.clone().lerp(v,E/y),w=b.clone().lerp(v,E/y),D=y-E;for(let N=0;N<=D;N++)N===0&&E===y?R[E][N]=S:R[E][N]=S.clone().lerp(w,N/D)}for(let E=0;E<y;E++)for(let S=0;S<2*(y-E)-1;S++){const w=Math.floor(S/2);S%2===0?(f(R[E][w+1]),f(R[E+1][w]),f(R[E][w])):(f(R[E][w+1]),f(R[E+1][w+1]),f(R[E+1][w]))}}function c(_){const b=new I;for(let v=0;v<a.length;v+=3)b.x=a[v+0],b.y=a[v+1],b.z=a[v+2],b.normalize().multiplyScalar(_),a[v+0]=b.x,a[v+1]=b.y,a[v+2]=b.z}function h(){const _=new I;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const v=g(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;r.push(v,1-M)}m(),u()}function u(){for(let _=0;_<r.length;_+=6){const b=r[_+0],v=r[_+2],M=r[_+4],y=Math.max(b,v,M),R=Math.min(b,v,M);y>.9&&R<.1&&(b<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),M<.2&&(r[_+4]+=1))}}function f(_){a.push(_.x,_.y,_.z)}function d(_,b){const v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){const _=new I,b=new I,v=new I,M=new I,y=new de,R=new de,E=new de;for(let S=0,w=0;S<a.length;S+=9,w+=6){_.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),v.set(a[S+6],a[S+7],a[S+8]),y.set(r[w+0],r[w+1]),R.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),M.copy(_).add(b).add(v).divideScalar(3);const D=g(M);x(y,w+0,_,D),x(R,w+2,b,D),x(E,w+4,v,D)}}function x(_,b,v,M){M<0&&_.x===1&&(r[b]=_.x-1),v.x===0&&v.z===0&&(r[b]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.vertices,e.indices,e.radius,e.details)}}class Hr extends Br{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hr(e.radius,e.detail)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new de:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],a=[],r=[],o=new I,l=new Ie;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(nt(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,m))}r[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(nt(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class rl extends ei{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dp extends rl{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+u)+(l-o)/u;f*=h,d*=h,i(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const pr=new I,yo=new ol,Mo=new ol,wo=new ol;class di extends ei{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(pr.subVectors(i[0],i[1]).add(i[0]),c=pr);const u=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(pr.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),yo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Mo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),wo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yo.calc(l),Mo.calc(l),wo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mh(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function pp(s,e){const t=1-s;return t*t*e}function mp(s,e){return 2*(1-s)*s*e}function gp(s,e){return s*s*e}function ga(s,e,t,n){return pp(s,e)+mp(s,t)+gp(s,n)}function vp(s,e){const t=1-s;return t*t*t*e}function xp(s,e){const t=1-s;return 3*t*t*s*e}function bp(s,e){return 3*(1-s)*s*s*e}function _p(s,e){return s*s*s*e}function va(s,e,t,n,i){return vp(s,e)+xp(s,t)+bp(s,n)+_p(s,i)}class qu extends ei{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(va(e,i.x,a.x,r.x,o.x),va(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yp extends ei{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(va(e,i.x,a.x,r.x,o.x),va(e,i.y,a.y,r.y,o.y),va(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yu extends ei{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends ei{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ku extends ei{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(ga(e,i.x,a.x,r.x),ga(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $u extends ei{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(ga(e,i.x,a.x,r.x),ga(e,i.y,a.y,r.y),ga(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cl extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(mh(o,l.x,c.x,h.x,u.x),mh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var Fr=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:di,CubicBezierCurve:qu,CubicBezierCurve3:yp,EllipseCurve:rl,LineCurve:Yu,LineCurve3:Mp,QuadraticBezierCurve:Ku,QuadraticBezierCurve3:$u,SplineCurve:cl});class wp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Fr[i.type]().fromJSON(i))}return this}}class gh extends wp{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yu(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new Ku(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new qu(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new cl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,r,o,l),this}absellipse(e,t,n,i,a,r,o,l){const c=new rl(e,t,n,i,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gr extends gh{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new gh().fromJSON(i))}return this}}function Sp(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=Zu(s,0,i,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=Cp(s,e,a,t)),s.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const d=s[f],m=s[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ca(a,r,t,o,l,c,0),r}function Zu(s,e,t,n,i){let a;if(i===Bp(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=vh(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=vh(r/n|0,s[r],s[r+1],a);return a&&Us(a,a.next)&&(La(a),a=a.next),a}function Qi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Nt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(s,e,t,n,i,a,r){if(!s)return;!r&&a&&Np(s,n,i,a);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(a?Ep(s,n,i,a):Tp(s)){e.push(l.i,s.i,c.i),La(s),s=c.next,o=c.next;continue}if(s=c,s===o){r?r===1?(s=Ap(Qi(s),e),Ca(s,e,t,n,i,a,2)):r===2&&Rp(s,e,t,n,i,a):Ca(Qi(s),e,t,n,i,a,1);break}}}function Tp(s){const e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;const i=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,a,r),u=Math.min(o,l,c),f=Math.max(i,a,r),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ua(i,o,a,l,r,c,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ep(s,e,t,n){const i=s.prev,a=s,r=s.next;if(Nt(i,a,r)>=0)return!1;const o=i.x,l=a.x,c=r.x,h=i.y,u=a.y,f=r.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),p=Nc(d,m,e,t,n),_=Nc(x,g,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==r&&ua(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&ua(o,h,l,u,c,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==r&&ua(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&ua(o,h,l,u,c,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ap(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Us(n,i)&&Qu(n,t,t.next,i)&&Pa(n,i)&&Pa(i,n)&&(e.push(n.i,t.i,i.i),La(t),La(t.next),t=s=i),t=t.next}while(t!==s);return Qi(t)}function Rp(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&zp(r,o)){let l=ef(r,o);r=Qi(r,r.next),l=Qi(l,l.next),Ca(r,e,t,n,i,a,0),Ca(l,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function Cp(s,e,t,n){const i=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,l=a<r-1?e[a+1]*n:s.length,c=Zu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Up(c))}i.sort(Pp);for(let a=0;a<i.length;a++)t=Lp(i[a],t);return t}function Pp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Lp(s,e){const t=Dp(s,e);if(!t)return e;const n=ef(t,s);return Qi(n,n.next),Qi(t,t.next)}function Dp(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,r;if(Us(s,t))return t;do{if(Us(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ju(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);Pa(t,s)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Ip(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Ip(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function Np(s,e,t,n){let i=s;do i.z===0&&(i.z=Nc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fp(i)}function Fp(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function Nc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Up(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ju(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function ua(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&Ju(s,e,t,n,i,a,r,o)}function zp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Op(s,e)&&(Pa(s,e)&&Pa(e,s)&&kp(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||Us(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Us(s,e){return s.x===e.x&&s.y===e.y}function Qu(s,e,t,n){const i=gr(Nt(s,e,t)),a=gr(Nt(s,e,n)),r=gr(Nt(t,n,s)),o=gr(Nt(t,n,e));return!!(i!==a&&r!==o||i===0&&mr(s,t,e)||a===0&&mr(s,n,e)||r===0&&mr(t,s,n)||o===0&&mr(t,e,n))}function mr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function gr(s){return s>0?1:s<0?-1:0}function Op(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Pa(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function kp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ef(s,e){const t=Fc(s.i,s.x,s.y),n=Fc(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function vh(s,e,t,n){const i=Fc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class Hp{static triangulate(e,t,n=2){return Sp(e,t,n)}}class Ss{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return Ss.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];xh(e),bh(n,e);let r=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,bh(n,t[l]);const o=Hp.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function xh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function bh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Fa extends ot{constructor(e=new Gr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new Ge(i,3)),this.setAttribute("uv",new Ge(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Gp;let b,v=!1,M,y,R,E;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,M=p.computeFrenetFrames(h,!1),y=new I,R=new I,E=new I),f||(g=0,d=0,m=0,x=0);const S=o.extractPoints(c);let w=S.shape;const D=S.holes;if(!Ss.isClockWise(w)){w=w.reverse();for(let O=0,$=D.length;O<$;O++){const Y=D[O];Ss.isClockWise(Y)&&(D[O]=Y.reverse())}}function B(O){const Y=10000000000000001e-36;let F=O[0];for(let j=1;j<=O.length;j++){const Z=j%O.length,ne=O[Z],ue=ne.x-F.x,pe=ne.y-F.y,P=ue*ue+pe*pe,T=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(F.x),Math.abs(F.y)),V=Y*T*T;if(P<=V){O.splice(Z,1),j--;continue}F=ne}}B(w),D.forEach(B);const W=D.length,G=w;for(let O=0;O<W;O++){const $=D[O];w=w.concat($)}function X(O,$,Y){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector($,Y)}const A=w.length;function U(O,$,Y){let F,j,Z;const ne=O.x-$.x,ue=O.y-$.y,pe=Y.x-O.x,P=Y.y-O.y,T=ne*ne+ue*ue,V=ne*P-ue*pe;if(Math.abs(V)>Number.EPSILON){const se=Math.sqrt(T),me=Math.sqrt(pe*pe+P*P),fe=$.x-ue/se,ke=$.y+ne/se,Te=Y.x-P/me,Ue=Y.y+pe/me,ze=((Te-fe)*P-(Ue-ke)*pe)/(ne*P-ue*pe);F=fe+ne*ze-O.x,j=ke+ue*ze-O.y;const _e=F*F+j*j;if(_e<=2)return new de(F,j);Z=Math.sqrt(_e/2)}else{let se=!1;ne>Number.EPSILON?pe>Number.EPSILON&&(se=!0):ne<-Number.EPSILON?pe<-Number.EPSILON&&(se=!0):Math.sign(ue)===Math.sign(P)&&(se=!0),se?(F=-ue,j=ne,Z=Math.sqrt(T)):(F=ne,j=ue,Z=Math.sqrt(T/2))}return new de(F/Z,j/Z)}const k=[];for(let O=0,$=G.length,Y=$-1,F=O+1;O<$;O++,Y++,F++)Y===$&&(Y=0),F===$&&(F=0),k[O]=U(G[O],G[Y],G[F]);const te=[];let ee,le=k.concat();for(let O=0,$=W;O<$;O++){const Y=D[O];ee=[];for(let F=0,j=Y.length,Z=j-1,ne=F+1;F<j;F++,Z++,ne++)Z===j&&(Z=0),ne===j&&(ne=0),ee[F]=U(Y[F],Y[Z],Y[ne]);te.push(ee),le=le.concat(ee)}let ce;if(g===0)ce=Ss.triangulateShape(G,D);else{const O=[],$=[];for(let Y=0;Y<g;Y++){const F=Y/g,j=d*Math.cos(F*Math.PI/2),Z=m*Math.sin(F*Math.PI/2)+x;for(let ne=0,ue=G.length;ne<ue;ne++){const pe=X(G[ne],k[ne],Z);ae(pe.x,pe.y,-j),F===0&&O.push(pe)}for(let ne=0,ue=W;ne<ue;ne++){const pe=D[ne];ee=te[ne];const P=[];for(let T=0,V=pe.length;T<V;T++){const se=X(pe[T],ee[T],Z);ae(se.x,se.y,-j),F===0&&P.push(se)}F===0&&$.push(P)}}ce=Ss.triangulateShape(O,$)}const ge=ce.length,xe=m+x;for(let O=0;O<A;O++){const $=f?X(w[O],le[O],xe):w[O];v?(R.copy(M.normals[0]).multiplyScalar($.x),y.copy(M.binormals[0]).multiplyScalar($.y),E.copy(b[0]).add(R).add(y),ae(E.x,E.y,E.z)):ae($.x,$.y,0)}for(let O=1;O<=h;O++)for(let $=0;$<A;$++){const Y=f?X(w[$],le[$],xe):w[$];v?(R.copy(M.normals[O]).multiplyScalar(Y.x),y.copy(M.binormals[O]).multiplyScalar(Y.y),E.copy(b[O]).add(R).add(y),ae(E.x,E.y,E.z)):ae(Y.x,Y.y,u/h*O)}for(let O=g-1;O>=0;O--){const $=O/g,Y=d*Math.cos($*Math.PI/2),F=m*Math.sin($*Math.PI/2)+x;for(let j=0,Z=G.length;j<Z;j++){const ne=X(G[j],k[j],F);ae(ne.x,ne.y,u+Y)}for(let j=0,Z=D.length;j<Z;j++){const ne=D[j];ee=te[j];for(let ue=0,pe=ne.length;ue<pe;ue++){const P=X(ne[ue],ee[ue],F);v?ae(P.x,P.y+b[h-1].y,b[h-1].x+Y):ae(P.x,P.y,u+Y)}}}ie(),he();function ie(){const O=i.length/3;if(f){let $=0,Y=A*$;for(let F=0;F<ge;F++){const j=ce[F];z(j[2]+Y,j[1]+Y,j[0]+Y)}$=h+g*2,Y=A*$;for(let F=0;F<ge;F++){const j=ce[F];z(j[0]+Y,j[1]+Y,j[2]+Y)}}else{for(let $=0;$<ge;$++){const Y=ce[$];z(Y[2],Y[1],Y[0])}for(let $=0;$<ge;$++){const Y=ce[$];z(Y[0]+A*h,Y[1]+A*h,Y[2]+A*h)}}n.addGroup(O,i.length/3-O,0)}function he(){const O=i.length/3;let $=0;be(G,$),$+=G.length;for(let Y=0,F=D.length;Y<F;Y++){const j=D[Y];be(j,$),$+=j.length}n.addGroup(O,i.length/3-O,1)}function be(O,$){let Y=O.length;for(;--Y>=0;){const F=Y;let j=Y-1;j<0&&(j=O.length-1);for(let Z=0,ne=h+g*2;Z<ne;Z++){const ue=A*Z,pe=A*(Z+1),P=$+F+ue,T=$+j+ue,V=$+j+pe,se=$+F+pe;H(P,T,V,se)}}}function ae(O,$,Y){l.push(O),l.push($),l.push(Y)}function z(O,$,Y){K(O),K($),K(Y);const F=i.length/3,j=_.generateTopUV(n,i,F-3,F-2,F-1);C(j[0]),C(j[1]),C(j[2])}function H(O,$,Y,F){K(O),K($),K(F),K($),K(Y),K(F);const j=i.length/3,Z=_.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);C(Z[0]),C(Z[1]),C(Z[3]),C(Z[1]),C(Z[2]),C(Z[3])}function K(O){i.push(l[O*3+0]),i.push(l[O*3+1]),i.push(l[O*3+2])}function C(O){a.push(O.x),a.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vp(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fr[i.type]().fromJSON(i)),new Fa(n,e.options)}}const Gp={generateTopUV:function(s,e,t,n,i){const a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new de(a,r),new de(o,l),new de(c,h)]},generateSideWallUV:function(s,e,t,n,i,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[a*3],g=e[a*3+1],p=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new de(r,1-l),new de(c,1-u),new de(f,1-m),new de(x,1-p)]:[new de(o,1-l),new de(h,1-u),new de(d,1-m),new de(g,1-p)]}};function Vp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ua extends Br{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ua(e.radius,e.detail)}}class za extends ot{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,u=new I,f=new de,d=new I,m=new I,x=new I;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){const b=n+_*h*i,v=Math.sin(b),M=Math.cos(b);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*M,r.push(u.x,u.y,u.z),f.x=_/t,f.y=y/(e.length-1),o.push(f.x,f.y);const R=l[3*y+0]*v,E=l[3*y+1],S=l[3*y+0]*M;c.push(R,E,S)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){const v=b+_*e.length,M=v,y=v+e.length,R=v+e.length+1,E=v+1;a.push(M,y,E),a.push(R,E,y)}this.setIndex(a),this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.points,e.segments,e.phiStart,e.phiLength)}}class gt extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const _=p*f-r;for(let b=0;b<c;b++){const v=b*u-a;m.push(v,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const b=_+c*p,v=_+c*(p+1),M=_+1+c*(p+1),y=_+1+c*p;d.push(b,v,y),d.push(v,M,y)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ht extends ot{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let v=0;p===0&&r===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const y=M/t;u.x=-e*Math.cos(i+y*a)*Math.sin(r+b*o),u.y=e*Math.cos(r+b*o),u.z=e*Math.sin(i+y*a)*Math.sin(r+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(y+v,1-b),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=h[p][_+1],v=h[p][_],M=h[p+1][_],y=h[p+1][_+1];(p!==0||r>0)&&d.push(b,v,y),(p!==n-1||l<Math.PI)&&d.push(v,M,y)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ft extends ot{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const x=m/i*a,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;r.push(x,g,_),r.push(g,p,_)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ii extends ot{constructor(e=new $u(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new I,l=new I,c=new de;let h=new I;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function x(){for(let b=0;b<t;b++)g(b);g(a===!1?t:0),_(),p()}function g(b){h=e.getPointAt(b/t,h);const v=r.normals[b],M=r.binormals[b];for(let y=0;y<=i;y++){const R=y/i*Math.PI*2,E=Math.sin(R),S=-Math.cos(R);l.x=S*v.x+E*M.x,l.y=S*v.y+E*M.y,l.z=S*v.z+E*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){const M=(i+1)*(b-1)+(v-1),y=(i+1)*b+(v-1),R=(i+1)*b+v,E=(i+1)*(b-1)+v;m.push(M,y,E),m.push(y,R,E)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ii(new Fr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ot extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ti extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wp extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xp extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function vr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qp(s){function e(i,a){return s[i]-s[a]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _h(s,e,t){const n=s.length,i=new s.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)i[r++]=s[o+l]}return i}function tf(s,e,t,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=s[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=s[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=s[i++];while(a!==void 0)}class Oa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yp extends Oa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,r=e+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:a=e,o=2*t-n;break;case Dl:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:r=e,l=2*n-t;break;case Dl:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let M=0;M!==o;++M)a[M]=p*r[h+M]+_*r[c+M]+b*r[l+M]+v*r[u+M];return a}}class Kp extends Oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*u+r[l+f]*h;return a}}class $p extends Oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let a=0,r=i-1;for(;a!==i&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&jp(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qr,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*n,f=r*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Sa;class Gs extends Bn{constructor(e,t,n){super(e,t,n)}}Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=wa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class nf extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}nf.prototype.ValueTypeName="color";class zs extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}zs.prototype.ValueTypeName="number";class Zp extends Oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Os extends Bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}}Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends Bn{constructor(e,t,n){super(e,t,n)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=wa;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class ks extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}ks.prototype.ValueTypeName="vector";class Jp{constructor(e="",t=-1,n=[],i=sd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(e0(n[r]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(Bn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=qp(l);l=_h(l,1,h),c=_h(c,1,h),!i&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new zs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];tf(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){const b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new zs(".morphTargetInfluence["+x+"]",g,p))}l=d.length*r}else{const d=".bones["+t[u].name+"]";n(ks,d+".position",f,"pos",i),n(Os,d+".quaternion",f,"rot",i),n(ks,d+".scale",f,"scl",i)}}return i.length===0?null:new this(a,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Qp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zs;case"vector":case"vector2":case"vector3":case"vector4":return ks;case"color":return nf;case"quaternion":return Os;case"bool":case"boolean":return Gs;case"string":return Vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function e0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Qp(s.type);if(s.times===void 0){const t=[],n=[];tf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ui={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class t0{constructor(e,t,n){const i=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const n0=new t0;class Ws{constructor(e){this.manager=e!==void 0?e:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class i0 extends Error{constructor(e,t){super(e),this.response=t}}class sf extends Ws{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=ui.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:i});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ci[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){_();function _(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let y=0,R=h.length;y<R;y++){const E=h[y];E.onProgress&&E.onProgress(M)}p.enqueue(v),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new i0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ui.add(`file:${e}`,c);const h=ci[e];delete ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const bs=new WeakMap;class s0 extends Ws{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ui.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=bs.get(r);u===void 0&&(u=[],bs.set(r,u)),u.push({onLoad:t,onError:i})}return r}const o=Ta("img");function l(){h(),t&&t(this);const u=bs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}bs.delete(this),a.manager.itemEnd(e)}function c(u){h(),i&&i(u),ui.remove(`image:${e}`);const f=bs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}bs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class ll extends Ws{constructor(e){super(e)}load(e,t,n,i){const a=new Vt,r=new s0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class Vr extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class a0 extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const So=new Ie,yh=new I,Mh=new I;class hl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),Mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mh),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class r0 extends hl{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class o0 extends Vr{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new r0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wh=new Ie,sa=new I,To=new I;class c0 extends hl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),To.copy(n.position),To.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-sa.x,-sa.y,-sa.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,n.coordinateSystem,n.reversedDepth)}}class l0 extends Vr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new c0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ul extends Fu{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class h0 extends hl{constructor(){super(new ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uc extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new h0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Eo=new WeakMap;class u0 extends Ws{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ui.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{if(Eo.has(r)===!0)i&&i(Eo.get(r)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(c),a.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Eo.set(l,c),ui.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class f0 extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const fl="\\[\\]\\.:\\/",d0=new RegExp("["+fl+"]","g"),dl="[^"+fl+"]",p0="[^"+fl.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",dl),g0=/(WCOD+)?/.source.replace("WCOD",p0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),b0=new RegExp("^"+m0+g0+v0+x0+"$"),_0=["material","materials","bones","map"];class y0{constructor(e,t,n){const i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){const t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);_0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=y0;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Sh=new Ie;class M0{constructor(e,t,n=0,i=1/0){this.ray=new Na(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(e,t=!0,n=[]){return zc(e,this,n,t),n.sort(Th),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)zc(e[i],this,n,t);return n.sort(Th),n}}function Th(s,e){return s.distance-e.distance}function zc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)zc(a[r],e,t,!0)}}function Eh(s,e,t,n){const i=w0(n);switch(t){case wu:return s*e;case Yc:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case Tu:return s*e*2/i.components*i.byteLength;case $c:return s*e*2/i.components*i.byteLength;case Su:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case Zc:return s*e*4/i.components*i.byteLength;case Sr:case Tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Er:case Ar:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:case ac:return Math.max(s,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(e,8)/2;case rc:case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case wc:case Sc:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(s){switch(s){case $n:case bu:return{byteLength:1,components:1};case ba:case _u:case Ia:return{byteLength:2,components:1};case jc:case qc:return{byteLength:2,components:4};case Zi:case Xc:case Un:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);function af(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function S0(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:T0,alphahash_pars_fragment:E0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:I0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:U0,bsdfs:z0,iridescence_fragment:O0,bumpmap_pars_fragment:k0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:j0,color_vertex:q0,common:Y0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:am,envmap_pars_vertex:rm,envmap_physical_pars_fragment:vm,envmap_vertex:om,fog_vertex:cm,fog_pars_vertex:lm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:xm,lights_toon_pars_fragment:bm,lights_phong_fragment:_m,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:wm,lights_fragment_begin:Sm,lights_fragment_maps:Tm,lights_fragment_end:Em,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Im,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Um,morphinstance_vertex:zm,morphcolor_vertex:Om,morphnormal_vertex:km,morphtarget_pars_vertex:Bm,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:jm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Qm,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:og,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:vg,transmission_fragment:xg,transmission_pars_fragment:bg,uv_pars_fragment:_g,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:wg,background_vert:Sg,background_frag:Tg,backgroundCube_vert:Eg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ig,equirect_vert:Ng,equirect_frag:Fg,linedashed_vert:Ug,linedashed_frag:zg,meshbasic_vert:Og,meshbasic_frag:kg,meshlambert_vert:Bg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:jg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:Kg,meshtoon_vert:$g,meshtoon_frag:Zg,points_vert:Jg,points_frag:Qg,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Xn={basic:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:sn([Ae.points,Ae.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:sn([Ae.common,Ae.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:sn([Ae.sprite,Ae.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:sn([Ae.lights,Ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Xn.physical={uniforms:sn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const xr={r:0,b:0,g:0},Hi=new ln,sv=new Ie;function av(s,e,t,n,i,a,r){const o=new Ne(0);let l=a===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1;const M=m(b);M===null?p(o,l):M&&M.isColor&&(p(M,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const M=m(v);M&&(M.isCubeTexture||M.mapping===kr)?(h===void 0&&(h=new He(new Gt(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ns(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hi.copy(v.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Hi)),h.material.toneMapped=ut.getTransfer(M.colorSpace)!==Mt,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new He(new gt(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ns(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(xr,Nu(s)),n.buffers.color.setClear(xr.r,xr.g,xr.b,v,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:g,dispose:_}}function rv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(w,D,N,B,W){let G=!1;const X=u(B,N,D);a!==X&&(a=X,c(a.object)),G=d(w,B,N,W),G&&m(w,B,N,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,v(w,D,N,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,D,N){const B=N.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let G=W[D.id];G===void 0&&(G={},W[D.id]=G);let X=G[B];return X===void 0&&(X=f(l()),G[B]=X),X}function f(w){const D=[],N=[],B=[];for(let W=0;W<t;W++)D[W]=0,N[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,D,N,B){const W=a.attributes,G=D.attributes;let X=0;const A=N.getAttributes();for(const U in A)if(A[U].location>=0){const te=W[U];let ee=G[U];if(ee===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor)),te===void 0||te.attribute!==ee||ee&&te.data!==ee.data)return!0;X++}return a.attributesNum!==X||a.index!==B}function m(w,D,N,B){const W={},G=D.attributes;let X=0;const A=N.getAttributes();for(const U in A)if(A[U].location>=0){let te=G[U];te===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));const ee={};ee.attribute=te,te&&te.data&&(ee.data=te.data),W[U]=ee,X++}a.attributes=W,a.attributesNum=X,a.index=B}function x(){const w=a.newAttributes;for(let D=0,N=w.length;D<N;D++)w[D]=0}function g(w){p(w,0)}function p(w,D){const N=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;N[w]=1,B[w]===0&&(s.enableVertexAttribArray(w),B[w]=1),W[w]!==D&&(s.vertexAttribDivisor(w,D),W[w]=D)}function _(){const w=a.newAttributes,D=a.enabledAttributes;for(let N=0,B=D.length;N<B;N++)D[N]!==w[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function b(w,D,N,B,W,G,X){X===!0?s.vertexAttribIPointer(w,D,N,W,G):s.vertexAttribPointer(w,D,N,B,W,G)}function v(w,D,N,B){x();const W=B.attributes,G=N.getAttributes(),X=D.defaultAttributeValues;for(const A in G){const U=G[A];if(U.location>=0){let k=W[A];if(k===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){const te=k.normalized,ee=k.itemSize,le=e.get(k);if(le===void 0)continue;const ce=le.buffer,ge=le.type,xe=le.bytesPerElement,ie=ge===s.INT||ge===s.UNSIGNED_INT||k.gpuType===Xc;if(k.isInterleavedBufferAttribute){const he=k.data,be=he.stride,ae=k.offset;if(he.isInstancedInterleavedBuffer){for(let z=0;z<U.locationSize;z++)p(U.location+z,he.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let z=0;z<U.locationSize;z++)g(U.location+z);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let z=0;z<U.locationSize;z++)b(U.location+z,ee/U.locationSize,ge,te,be*xe,(ae+ee/U.locationSize*z)*xe,ie)}else{if(k.isInstancedBufferAttribute){for(let he=0;he<U.locationSize;he++)p(U.location+he,k.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let he=0;he<U.locationSize;he++)g(U.location+he);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let he=0;he<U.locationSize;he++)b(U.location+he,ee/U.locationSize,ge,te,ee*xe,ee/U.locationSize*he*xe,ie)}}else if(X!==void 0){const te=X[A];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(U.location,te);break;case 3:s.vertexAttrib3fv(U.location,te);break;case 4:s.vertexAttrib4fv(U.location,te);break;default:s.vertexAttrib1fv(U.location,te)}}}}_()}function M(){E();for(const w in n){const D=n[w];for(const N in D){const B=D[N];for(const W in B)h(B[W].object),delete B[W];delete D[N]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const N in D){const B=D[N];for(const W in B)h(B[W].object),delete B[W];delete D[N]}delete n[w.id]}function R(w){for(const D in n){const N=n[D];if(N[w.id]===void 0)continue;const B=N[w.id];for(const W in B)h(B[W].object),delete B[W];delete N[w.id]}}function E(){S(),r=!0,a!==i&&(a=i,c(a.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function ov(s,e,t){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cv(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==Tn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const E=R===Ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==$n&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!E)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:M,maxSamples:y}}function lv(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Ei,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||a&&!g)a?h(null):c();else{const _=a?0:n,b=_*4;let v=p.clippingState||null;l.value=v,v=h(m,f,b,d);for(let M=0;M!==b;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)r.copy(u[b]).applyMatrix4(_,o),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function hv(s){let e=new WeakMap;function t(r,o){return o===ec?r.mapping=Ls:o===tc&&(r.mapping=Ds),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ec||o===tc)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new np(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Ts=4,Ah=[.125,.215,.35,.446,.526,.582],qi=20,Ao=new ul,Rh=new Ne;let Ro=null,Co=0,Po=0,Lo=!1;const Xi=(1+Math.sqrt(5))/2,_s=1/Xi,Ch=[new I(-Xi,_s,0),new I(Xi,_s,0),new I(-_s,0,Xi),new I(_s,0,Xi),new I(0,Xi,-_s),new I(0,Xi,_s),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],uv=new I;class Oc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=uv}=a;Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Co,Po),this._renderer.xr.enabled=Lo,e.scissorTest=!1,br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Ia,format:Tn,colorSpace:cn,depthBuffer:!1},i=Ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(a)),this._blurMaterial=dv(a,e,t)}return i}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,i,a){const l=new an(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Rh),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new Yi({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new He(new Gt,x);let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Rh),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const M=this._cubeSize;br(i,v*M,b>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ls||e.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new He(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;br(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Ao)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ch[(i-a-1)%Ch.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new He(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*qi-1),x=a/m,g=isFinite(a)?1+Math.floor(h*x):qi;g>qi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);const p=[];let _=0;for(let R=0;R<qi;++R){const E=R/x,S=Math.exp(-E*E/2);p.push(S),R===0?_+=S:R<g&&(_+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;const v=this._sizeLods[i],M=3*v*(i>b-Ts?i-b+Ts:0),y=4*(this._cubeSize-v);br(t,M,y,3*v,2*v),l.setRenderTarget(t),l.render(u,Ao)}}function fv(s){const e=[],t=[],n=[];let i=s;const a=s-Ts+1+Ah.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-Ts?l=Ah[r-s+Ts-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let y=0;y<d;y++){const R=y%3*2/3-1,E=y>2?0:-1,S=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];_.set(S,x*m*y),b.set(f,g*m*y);const w=[y,y,y,y,y,y];v.set(w,p*m*y)}const M=new ot;M.setAttribute("position",new mt(_,x)),M.setAttribute("uv",new mt(b,g)),M.setAttribute("faceIndex",new mt(v,p)),e.push(M),i>Ts&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ph(s,e,t){const n=new Ji(s,e,t);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function dv(s,e,t){const n=new Float32Array(qi),i=new I(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Lh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Dh(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function pv(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ec||l===tc,h=l===Ls||l===Ds;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Oc(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Oc(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function mv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ea("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gv(s,e,t,n){const i={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete i[f.id];const d=a.get(f);d&&(e.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let b=0,v=_.length;b<v;b+=3){const M=_[b+0],y=_[b+1],R=_[b+2];f.push(M,y,y,R,R,M)}}else if(m!==void 0){const _=m.array;x=m.version;for(let b=0,v=_.length/3-1;b<v;b+=3){const M=b+0,y=b+1,R=b+2;f.push(M,y,y,R,R,M)}}else return;const g=new(Cu(f)?Iu:Du)(f,1);g.version=x;const p=a.get(u);p&&e.remove(p),a.set(u,g)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function vv(s,e,t){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){s.drawElements(n,d,a,f*r),t.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,a,f*r,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bv(s,e,t){const n=new WeakMap,i=new ft;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*M*4*u),R=new Pu(y,v,M,u);R.type=Un,R.needsUpdate=!0;const E=b*4;for(let w=0;w<u;w++){const D=g[w],N=p[w],B=_[w],W=v*M*4*w;for(let G=0;G<D.count;G++){const X=G*E;d===!0&&(i.fromBufferAttribute(D,G),y[W+X+0]=i.x,y[W+X+1]=i.y,y[W+X+2]=i.z,y[W+X+3]=0),m===!0&&(i.fromBufferAttribute(N,G),y[W+X+4]=i.x,y[W+X+5]=i.y,y[W+X+6]=i.z,y[W+X+7]=0),x===!0&&(i.fromBufferAttribute(B,G),y[W+X+8]=i.x,y[W+X+9]=i.y,y[W+X+10]=i.z,y[W+X+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new de(v,M)},n.set(o,f),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function _v(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const rf=new Vt,Ih=new Xu(1,1),of=new Pu,cf=new kd,lf=new Uu,Nh=[],Fh=[],Uh=new Float32Array(16),zh=new Float32Array(9),Oh=new Float32Array(4);function Xs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Nh[i];if(a===void 0&&(a=new Float32Array(i),Nh[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wr(s,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function yv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Mv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function wv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function Sv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function Tv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;Oh.set(n),s.uniformMatrix2fv(this.addr,!1,Oh),jt(t,n)}}function Ev(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;zh.set(n),s.uniformMatrix3fv(this.addr,!1,zh),jt(t,n)}}function Av(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;Uh.set(n),s.uniformMatrix4fv(this.addr,!1,Uh),jt(t,n)}}function Rv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function Lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function Dv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Iv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function Nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function Uv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Ih.compareFunction=Ru,a=Ih):a=rf,t.setTexture2D(e||a,i)}function zv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cf,i)}function Ov(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||lf,i)}function kv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||of,i)}function Bv(s){switch(s){case 5126:return yv;case 35664:return Mv;case 35665:return wv;case 35666:return Sv;case 35674:return Tv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Iv;case 36295:return Nv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function Hv(s,e){s.uniform1fv(this.addr,e)}function Gv(s,e){const t=Xs(e,this.size,2);s.uniform2fv(this.addr,t)}function Vv(s,e){const t=Xs(e,this.size,3);s.uniform3fv(this.addr,t)}function Wv(s,e){const t=Xs(e,this.size,4);s.uniform4fv(this.addr,t)}function Xv(s,e){const t=Xs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jv(s,e){const t=Xs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qv(s,e){const t=Xs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Yv(s,e){s.uniform1iv(this.addr,e)}function Kv(s,e){s.uniform2iv(this.addr,e)}function $v(s,e){s.uniform3iv(this.addr,e)}function Zv(s,e){s.uniform4iv(this.addr,e)}function Jv(s,e){s.uniform1uiv(this.addr,e)}function Qv(s,e){s.uniform2uiv(this.addr,e)}function e1(s,e){s.uniform3uiv(this.addr,e)}function t1(s,e){s.uniform4uiv(this.addr,e)}function n1(s,e,t){const n=this.cache,i=e.length,a=Wr(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||rf,a[r])}function i1(s,e,t){const n=this.cache,i=e.length,a=Wr(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||cf,a[r])}function s1(s,e,t){const n=this.cache,i=e.length,a=Wr(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||lf,a[r])}function a1(s,e,t){const n=this.cache,i=e.length,a=Wr(t,i);Xt(n,a)||(s.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||of,a[r])}function r1(s){switch(s){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return jv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Kv;case 35668:case 35672:return $v;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Qv;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return a1}}class o1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}}class c1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}}class l1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function kh(s,e){s.seq.push(e),s.map[e.id]=e}function h1(s,e,t){const n=s.name,i=n.length;for(Do.lastIndex=0;;){const a=Do.exec(n),r=Do.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){kh(t,c===void 0?new o1(o,s,e):new c1(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new l1(o),kh(t,u)),t=u}}}class Rr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);h1(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Bh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const u1=37297;let f1=0;function d1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Hh=new et;function p1(s){ut._getMatrix(Hh,ut.workingColorSpace,s);const e=`mat3( ${Hh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Lr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+d1(s.getShaderSource(e),o)}else return a}function m1(s,e){const t=p1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g1(s,e){let t;switch(e){case Zf:t="Linear";break;case Jf:t="Reinhard";break;case Qf:t="Cineon";break;case gu:t="ACESFilmic";break;case td:t="AgX";break;case nd:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _r=new I;function v1(){ut.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),e=_r.y.toFixed(4),t=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function b1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function fa(s){return s!==""}function Vh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(s){return s.replace(y1,w1)}const M1=new Map;function w1(s,e){let t=Je[e];if(t===void 0){const n=M1.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kc(t)}const S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(s){return s.replace(S1,T1)}function T1(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function jh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function E1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function A1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function C1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case mu:e="ENVMAP_BLENDING_MULTIPLY";break;case Kf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function P1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L1(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=E1(t),c=A1(t),h=R1(t),u=C1(t),f=P1(t),d=x1(t),m=b1(a),x=i.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(g=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Je.tonemapping_pars_fragment:"",t.toneMapping!==Di?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),r=kc(r),r=Vh(r,t),r=Wh(r,t),o=kc(o),o=Vh(o,t),o=Wh(o,t),r=Xh(r),o=Xh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+g+r,v=_+p+o,M=Bh(i,i.VERTEX_SHADER,b),y=Bh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,y),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(D){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(y)||"",G=N.trim(),X=B.trim(),A=W.trim();let U=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,y);else{const te=Gh(i,M,"vertex"),ee=Gh(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+te+`
`+ee)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||A==="")&&(k=!1);k&&(D.diagnostics={runnable:U,programLog:G,vertexShader:{log:X,prefix:g},fragmentShader:{log:A,prefix:p}})}i.deleteShader(M),i.deleteShader(y),E=new Rr(i,x),S=_1(i,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,u1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=y,this}let D1=0;class I1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new N1(e),t.set(e,n)),n}}class N1{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}}function F1(s,e,t,n,i,a,r){const o=new el,l=new I1,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,D,N,B){const W=N.fog,G=B.geometry,X=S.isMeshStandardMaterial?N.environment:null,A=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),U=A&&A.mapping===kr?A.image.height:null,k=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=te!==void 0?te.length:0;let le=0;G.morphAttributes.position!==void 0&&(le=1),G.morphAttributes.normal!==void 0&&(le=2),G.morphAttributes.color!==void 0&&(le=3);let ce,ge,xe,ie;if(k){const vt=Xn[k];ce=vt.vertexShader,ge=vt.fragmentShader}else ce=S.vertexShader,ge=S.fragmentShader,l.update(S),xe=l.getVertexShaderID(S),ie=l.getFragmentShaderID(S);const he=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),ae=B.isInstancedMesh===!0,z=B.isBatchedMesh===!0,H=!!S.map,K=!!S.matcap,C=!!A,O=!!S.aoMap,$=!!S.lightMap,Y=!!S.bumpMap,F=!!S.normalMap,j=!!S.displacementMap,Z=!!S.emissiveMap,ne=!!S.metalnessMap,ue=!!S.roughnessMap,pe=S.anisotropy>0,P=S.clearcoat>0,T=S.dispersion>0,V=S.iridescence>0,se=S.sheen>0,me=S.transmission>0,fe=pe&&!!S.anisotropyMap,ke=P&&!!S.clearcoatMap,Te=P&&!!S.clearcoatNormalMap,Ue=P&&!!S.clearcoatRoughnessMap,ze=V&&!!S.iridescenceMap,_e=V&&!!S.iridescenceThicknessMap,Pe=se&&!!S.sheenColorMap,je=se&&!!S.sheenRoughnessMap,Be=!!S.specularMap,Re=!!S.specularColorMap,Qe=!!S.specularIntensityMap,q=me&&!!S.transmissionMap,we=me&&!!S.thicknessMap,Ee=!!S.gradientMap,De=!!S.alphaMap,ye=S.alphaTest>0,ve=!!S.alphaHash,Oe=!!S.extensions;let $e=Di;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&($e=s.toneMapping);const Tt={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:ce,fragmentShader:ge,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:z,batchingColor:z&&B._colorsTexture!==null,instancing:ae,instancingColor:ae&&B.instanceColor!==null,instancingMorph:ae&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:cn,alphaToCoverage:!!S.alphaToCoverage,map:H,matcap:K,envMap:C,envMapMode:C&&A.mapping,envMapCubeUVHeight:U,aoMap:O,lightMap:$,bumpMap:Y,normalMap:F,displacementMap:f&&j,emissiveMap:Z,normalMapObjectSpace:F&&S.normalMapType===cd,normalMapTangentSpace:F&&S.normalMapType===Au,metalnessMap:ne,roughnessMap:ue,anisotropy:pe,anisotropyMap:fe,clearcoat:P,clearcoatMap:ke,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ue,dispersion:T,iridescence:V,iridescenceMap:ze,iridescenceThicknessMap:_e,sheen:se,sheenColorMap:Pe,sheenRoughnessMap:je,specularMap:Be,specularColorMap:Re,specularIntensityMap:Qe,transmission:me,transmissionMap:q,thicknessMap:we,gradientMap:Ee,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:De,alphaTest:ye,alphaHash:ve,combine:S.combine,mapUv:H&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:Y&&x(S.bumpMap.channel),normalMapUv:F&&x(S.normalMap.channel),displacementMapUv:j&&x(S.displacementMap.channel),emissiveMapUv:Z&&x(S.emissiveMap.channel),metalnessMapUv:ne&&x(S.metalnessMap.channel),roughnessMapUv:ue&&x(S.roughnessMap.channel),anisotropyMapUv:fe&&x(S.anisotropyMap.channel),clearcoatMapUv:ke&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(S.sheenRoughnessMap.channel),specularMapUv:Be&&x(S.specularMap.channel),specularColorMapUv:Re&&x(S.specularColorMap.channel),specularIntensityMapUv:Qe&&x(S.specularIntensityMap.channel),transmissionMapUv:q&&x(S.transmissionMap.channel),thicknessMapUv:we&&x(S.thicknessMap.channel),alphaMapUv:De&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(F||pe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(H||De),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:H&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Z&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===Yt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(_(w,S),b(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const w=m[S.type];let D;if(w){const N=Xn[w];D=Jd.clone(N.uniforms)}else D=S.uniforms;return D}function M(S,w){let D;for(let N=0,B=h.length;N<B;N++){const W=h[N];if(W.cacheKey===w){D=W,++D.usedTimes;break}}return D===void 0&&(D=new L1(s,w,S,a),h.push(D)),D}function y(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:h,dispose:E}}function U1(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function z1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yh(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){const p=r(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,m,x,g){const p=r(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||z1),n.length>1&&n.sort(f||qh),i.length>1&&i.sort(f||qh)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function O1(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new Yh,s.set(n,[r])):i>=a.length?(r=new Yh,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function k1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ne};break;case"SpotLight":t={position:new I,direction:new I,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function B1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let H1=0;function G1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function V1(s){const e=new k1,t=B1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,a=new Ie,r=new Ie;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,b=0,v=0,M=0,y=0,R=0;c.sort(G1);for(let S=0,w=c.length;S<w;S++){const D=c[S],N=D.color,B=D.intensity,W=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],B);R++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const A=D.shadow,U=t.get(D);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=D.shadow.matrix,_++}n.directional[d]=X,d++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;const A=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,A.updateMatrices(D),D.castShadow&&y++),n.spotLightMatrix[x]=A.matrix,D.castShadow){const U=t.get(D);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=G,v++}x++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=X,g++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const A=D.shadow,U=t.get(D);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,U.shadowCameraNear=A.camera.near,U.shadowCameraFar=A.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=X,m++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(B),X.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=R,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=R,n.version=H1++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Kh(s){const e=new V1(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function W1(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new Kh(s),e.set(i,[o])):a>=r.length?(o=new Kh(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`;function q1(s,e,t){let n=new il;const i=new de,a=new de,r=new ft,o=new Wp({depthPacking:od}),l=new Xp,c={},h=t.maxTextureSize,u={[pi]:Yt,[Yt]:pi,[Ze]:Ze},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:X1,fragmentShader:j1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ot;m.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new He(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(y,R,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const S=s.getRenderTarget(),w=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Li),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==li&&this.type===li,W=p===li&&this.type!==li;for(let G=0,X=y.length;G<X;G++){const A=y[G],U=A.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const k=U.getFrameExtents();if(i.multiply(k),a.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/k.x),i.x=a.x*k.x,U.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/k.y),i.y=a.y*k.y,U.mapSize.y=a.y)),U.map===null||B===!0||W===!0){const ee=this.type!==li?{minFilter:$t,magFilter:$t}:{};U.map!==null&&U.map.dispose(),U.map=new Ji(i.x,i.y,ee),U.map.texture.name=A.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const te=U.getViewportCount();for(let ee=0;ee<te;ee++){const le=U.getViewport(ee);r.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),N.viewport(r),U.updateMatrices(A,ee),n=U.getFrustum(),v(R,E,U.camera,A,this.type)}U.isPointLightShadow!==!0&&this.type===li&&_(U,E),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,w,D)};function _(y,R){const E=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Ji(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(R,null,E,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(R,null,E,d,x,null)}function b(y,R,E,S){let w=null;const D=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)w=D;else if(w=E.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=w.uuid,B=R.uuid;let W=c[N];W===void 0&&(W={},c[N]=W);let G=W[B];G===void 0&&(G=w.clone(),W[B]=G,R.addEventListener("dispose",M)),w=G}if(w.visible=R.visible,w.wireframe=R.wireframe,S===li?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=s.properties.get(w);N.light=E}return w}function v(y,R,E,S,w){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===li)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const B=e.update(y),W=y.material;if(Array.isArray(W)){const G=B.groups;for(let X=0,A=G.length;X<A;X++){const U=G[X],k=W[U.materialIndex];if(k&&k.visible){const te=b(y,k,S,w);y.onBeforeShadow(s,y,R,E,B,te,U),s.renderBufferDirect(E,null,B,te,y,U),y.onAfterShadow(s,y,R,E,B,te,U)}}}else if(W.visible){const G=b(y,W,S,w);y.onBeforeShadow(s,y,R,E,B,G,null),s.renderBufferDirect(E,null,B,G,y,null),y.onAfterShadow(s,y,R,E,B,G,null)}}const N=y.children;for(let B=0,W=N.length;B<W;B++)v(N[B],R,E,S,w)}function M(y){y.target.removeEventListener("dispose",M);for(const E in c){const S=c[E],w=y.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Y1={[qo]:Yo,[Ko]:Jo,[$o]:Qo,[Ps]:Zo,[Yo]:qo,[Jo]:Ko,[Qo]:$o,[Zo]:Ps};function K1(s,e){function t(){let q=!1;const we=new ft;let Ee=null;const De=new ft(0,0,0,0);return{setMask:function(ye){Ee!==ye&&!q&&(s.colorMask(ye,ye,ye,ye),Ee=ye)},setLocked:function(ye){q=ye},setClear:function(ye,ve,Oe,$e,Tt){Tt===!0&&(ye*=$e,ve*=$e,Oe*=$e),we.set(ye,ve,Oe,$e),De.equals(we)===!1&&(s.clearColor(ye,ve,Oe,$e),De.copy(we))},reset:function(){q=!1,Ee=null,De.set(-1,0,0,0)}}}function n(){let q=!1,we=!1,Ee=null,De=null,ye=null;return{setReversed:function(ve){if(we!==ve){const Oe=e.get("EXT_clip_control");ve?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),we=ve;const $e=ye;ye=null,this.setClear($e)}},getReversed:function(){return we},setTest:function(ve){ve?he(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(ve){Ee!==ve&&!q&&(s.depthMask(ve),Ee=ve)},setFunc:function(ve){if(we&&(ve=Y1[ve]),De!==ve){switch(ve){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case Jo:s.depthFunc(s.GREATER);break;case Qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=ve}},setLocked:function(ve){q=ve},setClear:function(ve){ye!==ve&&(we&&(ve=1-ve),s.clearDepth(ve),ye=ve)},reset:function(){q=!1,Ee=null,De=null,ye=null,we=!1}}}function i(){let q=!1,we=null,Ee=null,De=null,ye=null,ve=null,Oe=null,$e=null,Tt=null;return{setTest:function(vt){q||(vt?he(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(vt){we!==vt&&!q&&(s.stencilMask(vt),we=vt)},setFunc:function(vt,ni,Hn){(Ee!==vt||De!==ni||ye!==Hn)&&(s.stencilFunc(vt,ni,Hn),Ee=vt,De=ni,ye=Hn)},setOp:function(vt,ni,Hn){(ve!==vt||Oe!==ni||$e!==Hn)&&(s.stencilOp(vt,ni,Hn),ve=vt,Oe=ni,$e=Hn)},setLocked:function(vt){q=vt},setClear:function(vt){Tt!==vt&&(s.clearStencil(vt),Tt=vt)},reset:function(){q=!1,we=null,Ee=null,De=null,ye=null,ve=null,Oe=null,$e=null,Tt=null}}}const a=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,M=null,y=null,R=new Ne(0,0,0),E=0,S=!1,w=null,D=null,N=null,B=null,W=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,A=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(U)[1]),X=A>=1):U.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),X=A>=2);let k=null,te={};const ee=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),ce=new ft().fromArray(ee),ge=new ft().fromArray(le);function xe(q,we,Ee,De){const ye=new Uint8Array(4),ve=s.createTexture();s.bindTexture(q,ve),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Ee;Oe++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(we+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return ve}const ie={};ie[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),ie[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ie[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),he(s.DEPTH_TEST),r.setFunc(Ps),Y(!1),F(El),he(s.CULL_FACE),O(Li);function he(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function be(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function ae(q,we){return u[q]!==we?(s.bindFramebuffer(q,we),u[q]=we,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=we),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=we),!0):!1}function z(q,we){let Ee=d,De=!1;if(q){Ee=f.get(we),Ee===void 0&&(Ee=[],f.set(we,Ee));const ye=q.textures;if(Ee.length!==ye.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Oe=ye.length;ve<Oe;ve++)Ee[ve]=s.COLOR_ATTACHMENT0+ve;Ee.length=ye.length,De=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,De=!0);De&&s.drawBuffers(Ee)}function H(q){return m!==q?(s.useProgram(q),m=q,!0):!1}const K={[ji]:s.FUNC_ADD,[Df]:s.FUNC_SUBTRACT,[If]:s.FUNC_REVERSE_SUBTRACT};K[Nf]=s.MIN,K[Ff]=s.MAX;const C={[Uf]:s.ZERO,[zf]:s.ONE,[Of]:s.SRC_COLOR,[Xo]:s.SRC_ALPHA,[Wf]:s.SRC_ALPHA_SATURATE,[Gf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[kf]:s.ONE_MINUS_SRC_COLOR,[jo]:s.ONE_MINUS_SRC_ALPHA,[Vf]:s.ONE_MINUS_DST_COLOR,[Hf]:s.ONE_MINUS_DST_ALPHA,[Xf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[qf]:s.CONSTANT_ALPHA,[Yf]:s.ONE_MINUS_CONSTANT_ALPHA};function O(q,we,Ee,De,ye,ve,Oe,$e,Tt,vt){if(q===Li){x===!0&&(be(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),q!==Lf){if(q!==g||vt!==S){if((p!==ji||v!==ji)&&(s.blendEquation(s.FUNC_ADD),p=ji,v=ji),vt)switch(q){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.ONE,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,b=null,M=null,y=null,R.set(0,0,0),E=0,g=q,S=vt}return}ye=ye||we,ve=ve||Ee,Oe=Oe||De,(we!==p||ye!==v)&&(s.blendEquationSeparate(K[we],K[ye]),p=we,v=ye),(Ee!==_||De!==b||ve!==M||Oe!==y)&&(s.blendFuncSeparate(C[Ee],C[De],C[ve],C[Oe]),_=Ee,b=De,M=ve,y=Oe),($e.equals(R)===!1||Tt!==E)&&(s.blendColor($e.r,$e.g,$e.b,Tt),R.copy($e),E=Tt),g=q,S=!1}function $(q,we){q.side===Ze?be(s.CULL_FACE):he(s.CULL_FACE);let Ee=q.side===Yt;we&&(Ee=!Ee),Y(Ee),q.blending===Ki&&q.transparent===!1?O(Li):O(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),a.setMask(q.colorWrite);const De=q.stencilWrite;o.setTest(De),De&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Z(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Y(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function F(q){q!==Cf?(he(s.CULL_FACE),q!==D&&(q===El?s.cullFace(s.BACK):q===Pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),D=q}function j(q){q!==N&&(X&&s.lineWidth(q),N=q)}function Z(q,we,Ee){q?(he(s.POLYGON_OFFSET_FILL),(B!==we||W!==Ee)&&(s.polygonOffset(we,Ee),B=we,W=Ee)):be(s.POLYGON_OFFSET_FILL)}function ne(q){q?he(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function ue(q){q===void 0&&(q=s.TEXTURE0+G-1),k!==q&&(s.activeTexture(q),k=q)}function pe(q,we,Ee){Ee===void 0&&(k===null?Ee=s.TEXTURE0+G-1:Ee=k);let De=te[Ee];De===void 0&&(De={type:void 0,texture:void 0},te[Ee]=De),(De.type!==q||De.texture!==we)&&(k!==Ee&&(s.activeTexture(Ee),k=Ee),s.bindTexture(q,we||ie[q]),De.type=q,De.texture=we)}function P(){const q=te[k];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ke(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ue(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ze(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(q){ce.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ce.copy(q))}function je(q){ge.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),ge.copy(q))}function Be(q,we){let Ee=c.get(we);Ee===void 0&&(Ee=new WeakMap,c.set(we,Ee));let De=Ee.get(q);De===void 0&&(De=s.getUniformBlockIndex(we,q.name),Ee.set(q,De))}function Re(q,we){const De=c.get(we).get(q);l.get(we)!==De&&(s.uniformBlockBinding(we,De,q.__bindingPointIndex),l.set(we,De))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,te={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,b=null,v=null,M=null,y=null,R=new Ne(0,0,0),E=0,S=!1,w=null,D=null,N=null,B=null,W=null,ce.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:he,disable:be,bindFramebuffer:ae,drawBuffers:z,useProgram:H,setBlending:O,setMaterial:$,setFlipSided:Y,setCullFace:F,setLineWidth:j,setPolygonOffset:Z,setScissorTest:ne,activeTexture:ue,bindTexture:pe,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:ze,texImage3D:_e,updateUBOMapping:Be,uniformBlockBinding:Re,texStorage2D:Te,texStorage3D:Ue,texSubImage2D:se,texSubImage3D:me,compressedTexSubImage2D:fe,compressedTexSubImage3D:ke,scissor:Pe,viewport:je,reset:Qe}}function $1(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Ta("canvas")}function x(P,T,V){let se=1;const me=pe(P);if((me.width>V||me.height>V)&&(se=V/Math.max(me.width,me.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const fe=Math.floor(se*me.width),ke=Math.floor(se*me.height);u===void 0&&(u=m(fe,ke));const Te=T?m(fe,ke):u;return Te.width=fe,Te.height=ke,Te.getContext("2d").drawImage(P,0,0,fe,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+fe+"x"+ke+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,T,V,se,me=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe=T;if(T===s.RED&&(V===s.FLOAT&&(fe=s.R32F),V===s.HALF_FLOAT&&(fe=s.R16F),V===s.UNSIGNED_BYTE&&(fe=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(fe=s.R8UI),V===s.UNSIGNED_SHORT&&(fe=s.R16UI),V===s.UNSIGNED_INT&&(fe=s.R32UI),V===s.BYTE&&(fe=s.R8I),V===s.SHORT&&(fe=s.R16I),V===s.INT&&(fe=s.R32I)),T===s.RG&&(V===s.FLOAT&&(fe=s.RG32F),V===s.HALF_FLOAT&&(fe=s.RG16F),V===s.UNSIGNED_BYTE&&(fe=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(fe=s.RG8UI),V===s.UNSIGNED_SHORT&&(fe=s.RG16UI),V===s.UNSIGNED_INT&&(fe=s.RG32UI),V===s.BYTE&&(fe=s.RG8I),V===s.SHORT&&(fe=s.RG16I),V===s.INT&&(fe=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),V===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),V===s.UNSIGNED_INT&&(fe=s.RGB32UI),V===s.BYTE&&(fe=s.RGB8I),V===s.SHORT&&(fe=s.RGB16I),V===s.INT&&(fe=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),V===s.UNSIGNED_INT&&(fe=s.RGBA32UI),V===s.BYTE&&(fe=s.RGBA8I),V===s.SHORT&&(fe=s.RGBA16I),V===s.INT&&(fe=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),T===s.RGBA){const ke=me?Lr:ut.getTransfer(se);V===s.FLOAT&&(fe=s.RGBA32F),V===s.HALF_FLOAT&&(fe=s.RGBA16F),V===s.UNSIGNED_BYTE&&(fe=ke===Mt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function v(P,T){let V;return P?T===null||T===Zi||T===_a?V=s.DEPTH24_STENCIL8:T===Un?V=s.DEPTH32F_STENCIL8:T===ba&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===_a?V=s.DEPTH_COMPONENT24:T===Un?V=s.DEPTH_COMPONENT32F:T===ba&&(V=s.DEPTH_COMPONENT16),V}function M(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==$t&&P.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),E(T),T.isVideoTexture&&h.delete(T)}function R(P){const T=P.target;T.removeEventListener("dispose",R),w(T)}function E(P){const T=n.get(P);if(T.__webglInit===void 0)return;const V=P.source,se=f.get(V);if(se){const me=se[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(P),Object.keys(se).length===0&&f.delete(V)}n.remove(P)}function S(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const V=P.source,se=f.get(V);delete se[T.__cacheKey],r.memory.textures--}function w(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let me=0;me<T.__webglFramebuffer[se].length;me++)s.deleteFramebuffer(T.__webglFramebuffer[se][me]);else s.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)s.deleteFramebuffer(T.__webglFramebuffer[se]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let se=0,me=V.length;se<me;se++){const fe=n.get(V[se]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),r.memory.textures--),n.remove(V[se])}n.remove(P)}let D=0;function N(){D=0}function B(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function W(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){const V=n.get(P);if(P.isVideoTexture&&ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const se=P.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function X(P,T){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ie(V,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function A(P,T){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ie(V,P,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function U(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){he(V,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}const k={[gi]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Pr]:s.MIRRORED_REPEAT},te={[$t]:s.NEAREST,[xu]:s.NEAREST_MIPMAP_NEAREST,[ha]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[wr]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},ee={[ld]:s.NEVER,[md]:s.ALWAYS,[hd]:s.LESS,[Ru]:s.LEQUAL,[ud]:s.EQUAL,[pd]:s.GEQUAL,[fd]:s.GREATER,[dd]:s.NOTEQUAL};function le(P,T){if(T.type===Un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===rn||T.magFilter===wr||T.magFilter===ha||T.magFilter===qn||T.minFilter===rn||T.minFilter===wr||T.minFilter===ha||T.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,k[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,k[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,k[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,te[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==ha&&T.minFilter!==qn||T.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const se=T.source;let me=f.get(se);me===void 0&&(me={},f.set(se,me));const fe=W(T);if(fe!==P.__cacheKey){me[fe]===void 0&&(me[fe]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),me[fe].usedTimes++;const ke=me[P.__cacheKey];ke!==void 0&&(me[P.__cacheKey].usedTimes--,ke.usedTimes===0&&S(T)),P.__cacheKey=fe,P.__webglTexture=me[fe].texture}return V}function ge(P,T,V){return Math.floor(Math.floor(P/V)/T)}function xe(P,T,V,se){const fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,se,T.data);else{fe.sort((_e,Pe)=>_e.start-Pe.start);let ke=0;for(let _e=1;_e<fe.length;_e++){const Pe=fe[ke],je=fe[_e],Be=Pe.start+Pe.count,Re=ge(je.start,T.width,4),Qe=ge(Pe.start,T.width,4);je.start<=Be+1&&Re===Qe&&ge(je.start+je.count-1,T.width,4)===Re?Pe.count=Math.max(Pe.count,je.start+je.count-Pe.start):(++ke,fe[ke]=je)}fe.length=ke+1;const Te=s.getParameter(s.UNPACK_ROW_LENGTH),Ue=s.getParameter(s.UNPACK_SKIP_PIXELS),ze=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let _e=0,Pe=fe.length;_e<Pe;_e++){const je=fe[_e],Be=Math.floor(je.start/4),Re=Math.ceil(je.count/4),Qe=Be%T.width,q=Math.floor(Be/T.width),we=Re,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,Qe,q,we,Ee,V,se,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Te),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,ze)}}function ie(P,T,V){let se=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=s.TEXTURE_3D);const me=ce(P,T),fe=T.source;t.bindTexture(se,P.__webglTexture,s.TEXTURE0+V);const ke=n.get(fe);if(fe.version!==ke.__version||me===!0){t.activeTexture(s.TEXTURE0+V);const Te=ut.getPrimaries(ut.workingColorSpace),Ue=T.colorSpace===Ai?null:ut.getPrimaries(T.colorSpace),ze=T.colorSpace===Ai||Te===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let _e=x(T.image,!1,i.maxTextureSize);_e=ue(T,_e);const Pe=a.convert(T.format,T.colorSpace),je=a.convert(T.type);let Be=b(T.internalFormat,Pe,je,T.colorSpace,T.isVideoTexture);le(se,T);let Re;const Qe=T.mipmaps,q=T.isVideoTexture!==!0,we=ke.__version===void 0||me===!0,Ee=fe.dataReady,De=M(T,_e);if(T.isDepthTexture)Be=v(T.format===Ma,T.type),we&&(q?t.texStorage2D(s.TEXTURE_2D,1,Be,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,Be,_e.width,_e.height,0,Pe,je,null));else if(T.isDataTexture)if(Qe.length>0){q&&we&&t.texStorage2D(s.TEXTURE_2D,De,Be,Qe[0].width,Qe[0].height);for(let ye=0,ve=Qe.length;ye<ve;ye++)Re=Qe[ye],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,Pe,je,Re.data):t.texImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,Pe,je,Re.data);T.generateMipmaps=!1}else q?(we&&t.texStorage2D(s.TEXTURE_2D,De,Be,_e.width,_e.height),Ee&&xe(T,_e,Pe,je)):t.texImage2D(s.TEXTURE_2D,0,Be,_e.width,_e.height,0,Pe,je,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Be,Qe[0].width,Qe[0].height,_e.depth);for(let ye=0,ve=Qe.length;ye<ve;ye++)if(Re=Qe[ye],T.format!==Tn)if(Pe!==null)if(q){if(Ee)if(T.layerUpdates.size>0){const Oe=Eh(Re.width,Re.height,T.format,T.type);for(const $e of T.layerUpdates){const Tt=Re.data.subarray($e*Oe/Re.data.BYTES_PER_ELEMENT,($e+1)*Oe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,$e,Re.width,Re.height,1,Pe,Tt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,_e.depth,Pe,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,Be,Re.width,Re.height,_e.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,_e.depth,Pe,je,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,Be,Re.width,Re.height,_e.depth,0,Pe,je,Re.data)}else{q&&we&&t.texStorage2D(s.TEXTURE_2D,De,Be,Qe[0].width,Qe[0].height);for(let ye=0,ve=Qe.length;ye<ve;ye++)Re=Qe[ye],T.format!==Tn?Pe!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ee&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,Pe,je,Re.data):t.texImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,Pe,je,Re.data)}else if(T.isDataArrayTexture)if(q){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Be,_e.width,_e.height,_e.depth),Ee)if(T.layerUpdates.size>0){const ye=Eh(_e.width,_e.height,T.format,T.type);for(const ve of T.layerUpdates){const Oe=_e.data.subarray(ve*ye/_e.data.BYTES_PER_ELEMENT,(ve+1)*ye/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,_e.width,_e.height,1,Pe,je,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Pe,je,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,_e.width,_e.height,_e.depth,0,Pe,je,_e.data);else if(T.isData3DTexture)q?(we&&t.texStorage3D(s.TEXTURE_3D,De,Be,_e.width,_e.height,_e.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Pe,je,_e.data)):t.texImage3D(s.TEXTURE_3D,0,Be,_e.width,_e.height,_e.depth,0,Pe,je,_e.data);else if(T.isFramebufferTexture){if(we)if(q)t.texStorage2D(s.TEXTURE_2D,De,Be,_e.width,_e.height);else{let ye=_e.width,ve=_e.height;for(let Oe=0;Oe<De;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Be,ye,ve,0,Pe,je,null),ye>>=1,ve>>=1}}else if(Qe.length>0){if(q&&we){const ye=pe(Qe[0]);t.texStorage2D(s.TEXTURE_2D,De,Be,ye.width,ye.height)}for(let ye=0,ve=Qe.length;ye<ve;ye++)Re=Qe[ye],q?Ee&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Pe,je,Re):t.texImage2D(s.TEXTURE_2D,ye,Be,Pe,je,Re);T.generateMipmaps=!1}else if(q){if(we){const ye=pe(_e);t.texStorage2D(s.TEXTURE_2D,De,Be,ye.width,ye.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,je,_e)}else t.texImage2D(s.TEXTURE_2D,0,Be,Pe,je,_e);g(T)&&p(se),ke.__version=fe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function he(P,T,V){if(T.image.length!==6)return;const se=ce(P,T),me=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const fe=n.get(me);if(me.version!==fe.__version||se===!0){t.activeTexture(s.TEXTURE0+V);const ke=ut.getPrimaries(ut.workingColorSpace),Te=T.colorSpace===Ai?null:ut.getPrimaries(T.colorSpace),Ue=T.colorSpace===Ai||ke===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ze=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let ve=0;ve<6;ve++)!ze&&!_e?Pe[ve]=x(T.image[ve],!0,i.maxCubemapSize):Pe[ve]=_e?T.image[ve].image:T.image[ve],Pe[ve]=ue(T,Pe[ve]);const je=Pe[0],Be=a.convert(T.format,T.colorSpace),Re=a.convert(T.type),Qe=b(T.internalFormat,Be,Re,T.colorSpace),q=T.isVideoTexture!==!0,we=fe.__version===void 0||se===!0,Ee=me.dataReady;let De=M(T,je);le(s.TEXTURE_CUBE_MAP,T);let ye;if(ze){q&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Qe,je.width,je.height);for(let ve=0;ve<6;ve++){ye=Pe[ve].mipmaps;for(let Oe=0;Oe<ye.length;Oe++){const $e=ye[Oe];T.format!==Tn?Be!==null?q?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,$e.width,$e.height,Be,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,$e.width,$e.height,Be,Re,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Qe,$e.width,$e.height,0,Be,Re,$e.data)}}}else{if(ye=T.mipmaps,q&&we){ye.length>0&&De++;const ve=pe(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Qe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(_e){q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Pe[ve].width,Pe[ve].height,Be,Re,Pe[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Qe,Pe[ve].width,Pe[ve].height,0,Be,Re,Pe[ve].data);for(let Oe=0;Oe<ye.length;Oe++){const Tt=ye[Oe].image[ve].image;q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,Tt.width,Tt.height,Be,Re,Tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Qe,Tt.width,Tt.height,0,Be,Re,Tt.data)}}else{q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Be,Re,Pe[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Qe,Be,Re,Pe[ve]);for(let Oe=0;Oe<ye.length;Oe++){const $e=ye[Oe];q?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,Be,Re,$e.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Qe,Be,Re,$e.image[ve])}}}g(T)&&p(s.TEXTURE_CUBE_MAP),fe.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,V,se,me,fe){const ke=a.convert(V.format,V.colorSpace),Te=a.convert(V.type),Ue=b(V.internalFormat,ke,Te,V.colorSpace),ze=n.get(T),_e=n.get(V);if(_e.__renderTarget=T,!ze.__hasExternalTextures){const Pe=Math.max(1,T.width>>fe),je=Math.max(1,T.height>>fe);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,fe,Ue,Pe,je,T.depth,0,ke,Te,null):t.texImage2D(me,fe,Ue,Pe,je,0,ke,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Z(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,me,_e.__webglTexture,0,j(T)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,me,_e.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(P,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const se=T.depthTexture,me=se&&se.isDepthTexture?se.type:null,fe=v(T.stencilBuffer,me),ke=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=j(T);Z(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,fe,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,fe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ke,s.RENDERBUFFER,P)}else{const se=T.textures;for(let me=0;me<se.length;me++){const fe=se[me],ke=a.convert(fe.format,fe.colorSpace),Te=a.convert(fe.type),Ue=b(fe.internalFormat,ke,Te,fe.colorSpace),ze=j(T);V&&Z(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Ue,T.width,T.height):Z(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze,Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function z(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=n.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);const me=se.__webglTexture,fe=j(T);if(T.depthTexture.format===ya)Z(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(T.depthTexture.format===Ma)Z(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function H(P){const T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const se=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",me)};se.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=se}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const se=P.texture.mipmaps;se&&se.length>0?z(T.__webglFramebuffer[0],P):z(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=s.createRenderbuffer(),ae(T.__webglDepthbuffer[se],P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,fe)}}else{const se=P.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ae(T.__webglDepthbuffer,P,!1);else{const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,fe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function K(P,T,V){const se=n.get(P);T!==void 0&&be(se.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&H(P)}function C(P){const T=P.texture,V=n.get(P),se=n.get(T);P.addEventListener("dispose",R);const me=P.textures,fe=P.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=T.version,r.memory.textures++),fe){V.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Te]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)V.__webglFramebuffer[Te][Ue]=s.createFramebuffer()}else V.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)V.__webglFramebuffer[Te]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ke)for(let Te=0,Ue=me.length;Te<Ue;Te++){const ze=n.get(me[Te]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&Z(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Te=0;Te<me.length;Te++){const Ue=me[Te];V.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Te]);const ze=a.convert(Ue.format,Ue.colorSpace),_e=a.convert(Ue.type),Pe=b(Ue.internalFormat,ze,_e,Ue.colorSpace,P.isXRRenderTarget===!0),je=j(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Pe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,V.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),le(s.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)be(V.__webglFramebuffer[Te][Ue],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue);else be(V.__webglFramebuffer[Te],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Te=0,Ue=me.length;Te<Ue;Te++){const ze=me[Te],_e=n.get(ze);let Pe=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,_e.__webglTexture),le(Pe,ze),be(V.__webglFramebuffer,P,ze,s.COLOR_ATTACHMENT0+Te,Pe,0),g(ze)&&p(Pe)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,se.__webglTexture),le(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)be(V.__webglFramebuffer[Ue],P,T,s.COLOR_ATTACHMENT0,Te,Ue);else be(V.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Te,0);g(T)&&p(Te),t.unbindTexture()}P.depthBuffer&&H(P)}function O(P){const T=P.textures;for(let V=0,se=T.length;V<se;V++){const me=T[V];if(g(me)){const fe=_(P),ke=n.get(me).__webglTexture;t.bindTexture(fe,ke),p(fe),t.unbindTexture()}}}const $=[],Y=[];function F(P){if(P.samples>0){if(Z(P)===!1){const T=P.textures,V=P.width,se=P.height;let me=s.COLOR_BUFFER_BIT;const fe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=n.get(P),Te=T.length>1;if(Te)for(let ze=0;ze<T.length;ze++)t.bindFramebuffer(s.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const Ue=P.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ze=0;ze<T.length;ze++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const _e=n.get(T[ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,V,se,0,0,V,se,me,s.NEAREST),l===!0&&($.length=0,Y.length=0,$.push(s.COLOR_ATTACHMENT0+ze),P.depthBuffer&&P.resolveDepthBuffer===!1&&($.push(fe),Y.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let ze=0;ze<T.length;ze++){t.bindFramebuffer(s.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,ke.__webglColorRenderbuffer[ze]);const _e=n.get(T[ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function j(P){return Math.min(i.maxSamples,P.samples)}function Z(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ne(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ue(P,T){const V=P.colorSpace,se=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==cn&&V!==Ai&&(ut.getTransfer(V)===Mt?(se!==Tn||me!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=A,this.setTextureCube=U,this.rebindTextures=K,this.setupRenderTarget=C,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Z}function Z1(s,e){function t(n,i=Ai){let a;const r=ut.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===jc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return s.BYTE;if(n===_u)return s.SHORT;if(n===ba)return s.UNSIGNED_SHORT;if(n===Xc)return s.INT;if(n===Zi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===Ia)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===Su)return s.RGB;if(n===Tn)return s.RGBA;if(n===ya)return s.DEPTH_COMPONENT;if(n===Ma)return s.DEPTH_STENCIL;if(n===Yc)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===Tu)return s.RG;if(n===$c)return s.RG_INTEGER;if(n===Zc)return s.RGBA_INTEGER;if(n===Sr||n===Tr||n===Er||n===Ar)if(r===Mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Sr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Sr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===ac)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===nc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===cc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===rc||n===oc)return r===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===bc||n===_c||n===yc||n===Mc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===lc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Sc||n===Tc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===wc)return r===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===Rc||n===Cc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ec)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_a?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`;class ex{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ju(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zn({vertexShader:J1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tx extends Hs{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new ex,p={},_=t.getContextAttributes();let b=null,v=null;const M=[],y=[],R=new de;let E=null;const S=new an;S.viewport=new ft;const w=new an;w.viewport=new ft;const D=[S,w],N=new f0;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let he=M[ie];return he===void 0&&(he=new mo,M[ie]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ie){let he=M[ie];return he===void 0&&(he=new mo,M[ie]=he),he.getGripSpace()},this.getHand=function(ie){let he=M[ie];return he===void 0&&(he=new mo,M[ie]=he),he.getHandSpace()};function G(ie){const he=y.indexOf(ie.inputSource);if(he===-1)return;const be=M[he];be!==void 0&&(be.update(ie.inputSource,ie.frame,c||r),be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",A);for(let ie=0;ie<M.length;ie++){const he=y[ie];he!==null&&(y[ie]=null,M[ie].disconnect(he))}B=null,W=null,g.reset();for(const ie in p)delete p[ie];e.setRenderTarget(b),d=null,f=null,u=null,i=null,v=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",A),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ae=null,z=null;_.depth&&(z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Ma:ya,ae=_.stencil?_a:Zi);const H={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(H),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ji(f.textureWidth,f.textureHeight,{format:Tn,type:$n,depthTexture:new Xu(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ji(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function A(ie){for(let he=0;he<ie.removed.length;he++){const be=ie.removed[he],ae=y.indexOf(be);ae>=0&&(y[ae]=null,M[ae].disconnect(be))}for(let he=0;he<ie.added.length;he++){const be=ie.added[he];let ae=y.indexOf(be);if(ae===-1){for(let H=0;H<M.length;H++)if(H>=y.length){y.push(be),ae=H;break}else if(y[H]===null){y[H]=be,ae=H;break}if(ae===-1)break}const z=M[ae];z&&z.connect(be)}}const U=new I,k=new I;function te(ie,he,be){U.setFromMatrixPosition(he.matrixWorld),k.setFromMatrixPosition(be.matrixWorld);const ae=U.distanceTo(k),z=he.projectionMatrix.elements,H=be.projectionMatrix.elements,K=z[14]/(z[10]-1),C=z[14]/(z[10]+1),O=(z[9]+1)/z[5],$=(z[9]-1)/z[5],Y=(z[8]-1)/z[0],F=(H[8]+1)/H[0],j=K*Y,Z=K*F,ne=ae/(-Y+F),ue=ne*-Y;if(he.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(ue),ie.translateZ(ne),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),z[10]===-1)ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const pe=K+ne,P=C+ne,T=j-ue,V=Z+(ae-ue),se=O*C/P*pe,me=$*C/P*pe;ie.projectionMatrix.makePerspective(T,V,se,me,pe,P),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ee(ie,he){he===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(he.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let he=ie.near,be=ie.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(be=g.depthFar)),N.near=w.near=S.near=he,N.far=w.far=S.far=be,(B!==N.near||W!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,W=N.far),N.layers.mask=ie.layers.mask|6,S.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;const ae=ie.parent,z=N.cameras;ee(N,ae);for(let H=0;H<z.length;H++)ee(z[H],ae);z.length===2?te(N,S,w):N.projectionMatrix.copy(S.projectionMatrix),le(ie,N,ae)};function le(ie,he,be){be===null?ie.matrix.copy(he.matrixWorld):(ie.matrix.copy(be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(he.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Is*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(ie){return p[ie]};let ce=null;function ge(ie,he){if(h=he.getViewerPose(c||r),m=he,h!==null){const be=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ae=!1;be.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let C=0;C<be.length;C++){const O=be[C];let $=null;if(d!==null)$=d.getViewport(O);else{const F=u.getViewSubImage(f,O);$=F.viewport,C===0&&(e.setRenderTargetTextures(v,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(v))}let Y=D[C];Y===void 0&&(Y=new an,Y.layers.enable(C),Y.viewport=new ft,D[C]=Y),Y.matrix.fromArray(O.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(O.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set($.x,$.y,$.width,$.height),C===0&&(N.matrix.copy(Y.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(Y)}const z=i.enabledFeatures;if(z&&z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const C=u.getDepthInformation(be[0]);C&&C.isValid&&C.texture&&g.init(C,i.renderState)}if(z&&z.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<be.length;C++){const O=be[C].camera;if(O){let $=p[O];$||($=new ju,p[O]=$);const Y=u.getCameraImage(O);$.sourceTexture=Y}}}}for(let be=0;be<M.length;be++){const ae=y[be],z=M[be];ae!==null&&z!==void 0&&z.update(ae,he,c||r)}ce&&ce(ie,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}const xe=new af;xe.setAnimationLoop(ge),this.setAnimationLoop=function(ie){ce=ie},this.dispose=function(){}}}const Gi=new ln,nx=new Ie;function ix(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),u(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),x(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,Gi.copy(v),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Gi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sx(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const v=b.program;n.uniformBlockBinding(_,v)}function c(_,b){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const M=b.program;n.updateUBOMapping(_,M);const y=e.render.frame;a[_.id]!==y&&(f(_),a[_.id]=y)}function h(_){const b=u();_.__bindingPointIndex=b;const v=s.createBuffer(),M=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,R=v.length;y<R;y++){const E=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,w=E.length;S<w;S++){const D=E[S];if(d(D,y,S,M)===!0){const N=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let G=0;G<B.length;G++){const X=B[G],A=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+W,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,W),W+=A.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,b,v,M){const y=_.value,R=b+"_"+v;if(M[R]===void 0)return typeof y=="number"||typeof y=="boolean"?M[R]=y:M[R]=y.clone(),!0;{const E=M[R];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[R]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(_){const b=_.uniforms;let v=0;const M=16;for(let R=0,E=b.length;R<E;R++){const S=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,D=S.length;w<D;w++){const N=S[w],B=Array.isArray(N.value)?N.value:[N.value];for(let W=0,G=B.length;W<G;W++){const X=B[W],A=x(X),U=v%M,k=U%A.boundary,te=U+k;v+=k,te!==0&&M-te<A.storage&&(v+=M-te),N.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=A.storage}}}const y=v%M;return y>0&&(v+=M-y),_.__size=v,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){const b=_.target;b.removeEventListener("dispose",g);const v=r.indexOf(b.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);r=[],i={},a={}}return{bind:l,update:c,dispose:p}}class ax{constructor(e={}){const{canvas:t=Dd(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=It;let y=0,R=0,E=null,S=-1,w=null;const D=new ft,N=new ft;let B=null;const W=new Ne(0);let G=0,X=t.width,A=t.height,U=1,k=null,te=null;const ee=new ft(0,0,X,A),le=new ft(0,0,X,A);let ce=!1;const ge=new il;let xe=!1,ie=!1;const he=new Ie,be=new I,ae=new ft,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function K(){return E===null?U:1}let C=n;function O(L,J){return t.getContext(L,J)}try{const L={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wc}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),C===null){const J="webgl2";if(C=O(J,L),C===null)throw O(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let $,Y,F,j,Z,ne,ue,pe,P,T,V,se,me,fe,ke,Te,Ue,ze,_e,Pe,je,Be,Re,Qe;function q(){$=new mv(C),$.init(),Be=new Z1(C,$),Y=new cv(C,$,e,Be),F=new K1(C,$),Y.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),j=new xv(C),Z=new U1,ne=new $1(C,$,F,Z,Y,Be,j),ue=new hv(v),pe=new pv(v),P=new S0(C),Re=new rv(C,P),T=new gv(C,P,j,Re),V=new _v(C,T,P,j),_e=new bv(C,Y,ne),Te=new lv(Z),se=new F1(v,ue,pe,$,Y,Re,Te),me=new ix(v,Z),fe=new O1,ke=new W1($),ze=new av(v,ue,pe,F,V,d,l),Ue=new q1(v,V,Y),Qe=new sx(C,j,Y,F),Pe=new ov(C,$,j),je=new vv(C,$,j),j.programs=se.programs,v.capabilities=Y,v.extensions=$,v.properties=Z,v.renderLists=fe,v.shadowMap=Ue,v.state=F,v.info=j}q();const we=new tx(v,C);this.xr=we,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const L=$.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=$.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(L){L!==void 0&&(U=L,this.setSize(X,A,!1))},this.getSize=function(L){return L.set(X,A)},this.setSize=function(L,J,re=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,A=J,t.width=Math.floor(L*U),t.height=Math.floor(J*U),re===!0&&(t.style.width=L+"px",t.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(X*U,A*U).floor()},this.setDrawingBufferSize=function(L,J,re){X=L,A=J,U=re,t.width=Math.floor(L*re),t.height=Math.floor(J*re),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(ee)},this.setViewport=function(L,J,re,oe){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,J,re,oe),F.viewport(D.copy(ee).multiplyScalar(U).round())},this.getScissor=function(L){return L.copy(le)},this.setScissor=function(L,J,re,oe){L.isVector4?le.set(L.x,L.y,L.z,L.w):le.set(L,J,re,oe),F.scissor(N.copy(le).multiplyScalar(U).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(L){F.setScissorTest(ce=L)},this.setOpaqueSort=function(L){k=L},this.setTransparentSort=function(L){te=L},this.getClearColor=function(L){return L.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,re=!0){let oe=0;if(L){let Q=!1;if(E!==null){const Me=E.texture.format;Q=Me===Zc||Me===$c||Me===Kc}if(Q){const Me=E.texture.type,Ce=Me===$n||Me===Zi||Me===ba||Me===_a||Me===jc||Me===qc,Fe=ze.getClearColor(),Le=ze.getClearAlpha(),Xe=Fe.r,qe=Fe.g,Ve=Fe.b;Ce?(m[0]=Xe,m[1]=qe,m[2]=Ve,m[3]=Le,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Xe,x[1]=qe,x[2]=Ve,x[3]=Le,C.clearBufferiv(C.COLOR,0,x))}else oe|=C.COLOR_BUFFER_BIT}J&&(oe|=C.DEPTH_BUFFER_BIT),re&&(oe|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze.dispose(),fe.dispose(),ke.dispose(),Z.dispose(),ue.dispose(),pe.dispose(),V.dispose(),Re.dispose(),Qe.dispose(),se.dispose(),we.dispose(),we.removeEventListener("sessionstart",Hn),we.removeEventListener("sessionend",_l),Fi.stop()};function Ee(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=j.autoReset,J=Ue.enabled,re=Ue.autoUpdate,oe=Ue.needsUpdate,Q=Ue.type;q(),j.autoReset=L,Ue.enabled=J,Ue.autoUpdate=re,Ue.needsUpdate=oe,Ue.type=Q}function ye(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ve(L){const J=L.target;J.removeEventListener("dispose",ve),Oe(J)}function Oe(L){$e(L),Z.remove(L)}function $e(L){const J=Z.get(L).programs;J!==void 0&&(J.forEach(function(re){se.releaseProgram(re)}),L.isShaderMaterial&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,re,oe,Q,Me){J===null&&(J=z);const Ce=Q.isMesh&&Q.matrixWorld.determinant()<0,Fe=wf(L,J,re,oe,Q);F.setMaterial(oe,Ce);let Le=re.index,Xe=1;if(oe.wireframe===!0){if(Le=T.getWireframeAttribute(re),Le===void 0)return;Xe=2}const qe=re.drawRange,Ve=re.attributes.position;let rt=qe.start*Xe,yt=(qe.start+qe.count)*Xe;Me!==null&&(rt=Math.max(rt,Me.start*Xe),yt=Math.min(yt,(Me.start+Me.count)*Xe)),Le!==null?(rt=Math.max(rt,0),yt=Math.min(yt,Le.count)):Ve!=null&&(rt=Math.max(rt,0),yt=Math.min(yt,Ve.count));const zt=yt-rt;if(zt<0||zt===1/0)return;Re.setup(Q,oe,Fe,re,Le);let At,St=Pe;if(Le!==null&&(At=P.get(Le),St=je,St.setIndex(At)),Q.isMesh)oe.wireframe===!0?(F.setLineWidth(oe.wireframeLinewidth*K()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(Q.isLine){let We=oe.linewidth;We===void 0&&(We=1),F.setLineWidth(We*K()),Q.isLineSegments?St.setMode(C.LINES):Q.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else Q.isPoints?St.setMode(C.POINTS):Q.isSprite&&St.setMode(C.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if($.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const We=Q._multiDrawStarts,Lt=Q._multiDrawCounts,dt=Q._multiDrawCount,dn=Le?P.get(Le).bytesPerElement:1,es=Z.get(oe).currentProgram.getUniforms();for(let pn=0;pn<dt;pn++)es.setValue(C,"_gl_DrawID",pn),St.render(We[pn]/dn,Lt[pn])}else if(Q.isInstancedMesh)St.renderInstances(rt,zt,Q.count);else if(re.isInstancedBufferGeometry){const We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Lt=Math.min(re.instanceCount,We);St.renderInstances(rt,zt,Lt)}else St.render(rt,zt)};function Tt(L,J,re){L.transparent===!0&&L.side===Ze&&L.forceSinglePass===!1?(L.side=Yt,L.needsUpdate=!0,Ha(L,J,re),L.side=pi,L.needsUpdate=!0,Ha(L,J,re),L.side=Ze):Ha(L,J,re)}this.compile=function(L,J,re=null){re===null&&(re=L),p=ke.get(re),p.init(J),b.push(p),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),L!==re&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();const oe=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Me=Q.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){const Fe=Me[Ce];Tt(Fe,re,Q),oe.add(Fe)}else Tt(Me,re,Q),oe.add(Me)}),p=b.pop(),oe},this.compileAsync=function(L,J,re=null){const oe=this.compile(L,J,re);return new Promise(Q=>{function Me(){if(oe.forEach(function(Ce){Z.get(Ce).currentProgram.isReady()&&oe.delete(Ce)}),oe.size===0){Q(L);return}setTimeout(Me,10)}$.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let vt=null;function ni(L){vt&&vt(L)}function Hn(){Fi.stop()}function _l(){Fi.start()}const Fi=new af;Fi.setAnimationLoop(ni),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(L){vt=L,we.setAnimationLoop(L),L===null?Fi.stop():Fi.start()},we.addEventListener("sessionstart",Hn),we.addEventListener("sessionend",_l),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(J),J=we.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,J,E),p=ke.get(L,b.length),p.init(J),b.push(p),he.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ge.setFromProjectionMatrix(he,Yn,J.reversedDepth),ie=this.localClippingEnabled,xe=Te.init(this.clippingPlanes,ie),g=fe.get(L,_.length),g.init(),_.push(g),we.enabled===!0&&we.isPresenting===!0){const Me=v.xr.getDepthSensingMesh();Me!==null&&Xr(Me,J,-1/0,v.sortObjects)}Xr(L,J,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(k,te),H=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,H&&ze.addToRenderList(g,L),this.info.render.frame++,xe===!0&&Te.beginShadows();const re=p.state.shadowsArray;Ue.render(re,L,J),xe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=g.opaque,Q=g.transmissive;if(p.setupLights(),J.isArrayCamera){const Me=J.cameras;if(Q.length>0)for(let Ce=0,Fe=Me.length;Ce<Fe;Ce++){const Le=Me[Ce];Ml(oe,Q,L,Le)}H&&ze.render(L);for(let Ce=0,Fe=Me.length;Ce<Fe;Ce++){const Le=Me[Ce];yl(g,L,Le,Le.viewport)}}else Q.length>0&&Ml(oe,Q,L,J),H&&ze.render(L),yl(g,L,J);E!==null&&R===0&&(ne.updateMultisampleRenderTarget(E),ne.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(v,L,J),Re.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],xe===!0&&Te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Xr(L,J,re,oe){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ge.intersectsSprite(L)){oe&&ae.setFromMatrixPosition(L.matrixWorld).applyMatrix4(he);const Ce=V.update(L),Fe=L.material;Fe.visible&&g.push(L,Ce,Fe,re,ae.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ge.intersectsObject(L))){const Ce=V.update(L),Fe=L.material;if(oe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ae.copy(L.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ae.copy(Ce.boundingSphere.center)),ae.applyMatrix4(L.matrixWorld).applyMatrix4(he)),Array.isArray(Fe)){const Le=Ce.groups;for(let Xe=0,qe=Le.length;Xe<qe;Xe++){const Ve=Le[Xe],rt=Fe[Ve.materialIndex];rt&&rt.visible&&g.push(L,Ce,rt,re,ae.z,Ve)}}else Fe.visible&&g.push(L,Ce,Fe,re,ae.z,null)}}const Me=L.children;for(let Ce=0,Fe=Me.length;Ce<Fe;Ce++)Xr(Me[Ce],J,re,oe)}function yl(L,J,re,oe){const Q=L.opaque,Me=L.transmissive,Ce=L.transparent;p.setupLightsView(re),xe===!0&&Te.setGlobalState(v.clippingPlanes,re),oe&&F.viewport(D.copy(oe)),Q.length>0&&Ba(Q,J,re),Me.length>0&&Ba(Me,J,re),Ce.length>0&&Ba(Ce,J,re),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Ml(L,J,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Ji(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ia:$n,minFilter:qn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const Me=p.state.transmissionRenderTarget[oe.id],Ce=oe.viewport||D;Me.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Fe=v.getRenderTarget(),Le=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(Me),v.getClearColor(W),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),H&&ze.render(re);const qe=v.toneMapping;v.toneMapping=Di;const Ve=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),xe===!0&&Te.setGlobalState(v.clippingPlanes,oe),Ba(L,re,oe),ne.updateMultisampleRenderTarget(Me),ne.updateRenderTargetMipmap(Me),$.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let yt=0,zt=J.length;yt<zt;yt++){const At=J[yt],St=At.object,We=At.geometry,Lt=At.material,dt=At.group;if(Lt.side===Ze&&St.layers.test(oe.layers)){const dn=Lt.side;Lt.side=Yt,Lt.needsUpdate=!0,wl(St,re,oe,We,Lt,dt),Lt.side=dn,Lt.needsUpdate=!0,rt=!0}}rt===!0&&(ne.updateMultisampleRenderTarget(Me),ne.updateRenderTargetMipmap(Me))}v.setRenderTarget(Fe,Le,Xe),v.setClearColor(W,G),Ve!==void 0&&(oe.viewport=Ve),v.toneMapping=qe}function Ba(L,J,re){const oe=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,Me=L.length;Q<Me;Q++){const Ce=L[Q],Fe=Ce.object,Le=Ce.geometry,Xe=Ce.group;let qe=Ce.material;qe.allowOverride===!0&&oe!==null&&(qe=oe),Fe.layers.test(re.layers)&&wl(Fe,J,re,Le,qe,Xe)}}function wl(L,J,re,oe,Q,Me){L.onBeforeRender(v,J,re,oe,Q,Me),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(v,J,re,oe,L,Me),Q.transparent===!0&&Q.side===Ze&&Q.forceSinglePass===!1?(Q.side=Yt,Q.needsUpdate=!0,v.renderBufferDirect(re,J,oe,Q,L,Me),Q.side=pi,Q.needsUpdate=!0,v.renderBufferDirect(re,J,oe,Q,L,Me),Q.side=Ze):v.renderBufferDirect(re,J,oe,Q,L,Me),L.onAfterRender(v,J,re,oe,Q,Me)}function Ha(L,J,re){J.isScene!==!0&&(J=z);const oe=Z.get(L),Q=p.state.lights,Me=p.state.shadowsArray,Ce=Q.state.version,Fe=se.getParameters(L,Q.state,Me,J,re),Le=se.getProgramCacheKey(Fe);let Xe=oe.programs;oe.environment=L.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(L.isMeshStandardMaterial?pe:ue).get(L.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",ve),Xe=new Map,oe.programs=Xe);let qe=Xe.get(Le);if(qe!==void 0){if(oe.currentProgram===qe&&oe.lightsStateVersion===Ce)return Tl(L,Fe),qe}else Fe.uniforms=se.getUniforms(L),L.onBeforeCompile(Fe,v),qe=se.acquireProgram(Fe,Le),Xe.set(Le,qe),oe.uniforms=Fe.uniforms;const Ve=oe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ve.clippingPlanes=Te.uniform),Tl(L,Fe),oe.needsLights=Tf(L),oe.lightsStateVersion=Ce,oe.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.lightProbe.value=Q.state.probe,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.directionalShadowMap.value=Q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotShadowMap.value=Q.state.spotShadowMap,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMap.value=Q.state.pointShadowMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),oe.currentProgram=qe,oe.uniformsList=null,qe}function Sl(L){if(L.uniformsList===null){const J=L.currentProgram.getUniforms();L.uniformsList=Rr.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Tl(L,J){const re=Z.get(L);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function wf(L,J,re,oe,Q){J.isScene!==!0&&(J=z),ne.resetTextureUnits();const Me=J.fog,Ce=oe.isMeshStandardMaterial?J.environment:null,Fe=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:cn,Le=(oe.isMeshStandardMaterial?pe:ue).get(oe.envMap||Ce),Xe=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,qe=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ve=!!re.morphAttributes.position,rt=!!re.morphAttributes.normal,yt=!!re.morphAttributes.color;let zt=Di;oe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(zt=v.toneMapping);const At=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,St=At!==void 0?At.length:0,We=Z.get(oe),Lt=p.state.lights;if(xe===!0&&(ie===!0||L!==w)){const tn=L===w&&oe.id===S;Te.setState(oe,L,tn)}let dt=!1;oe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Lt.state.version||We.outputColorSpace!==Fe||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==Le||oe.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Te.numPlanes||We.numIntersection!==Te.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==qe||We.morphTargets!==Ve||We.morphNormals!==rt||We.morphColors!==yt||We.toneMapping!==zt||We.morphTargetsCount!==St)&&(dt=!0):(dt=!0,We.__version=oe.version);let dn=We.currentProgram;dt===!0&&(dn=Ha(oe,J,Q));let es=!1,pn=!1,qs=!1;const Dt=dn.getUniforms(),bn=We.uniforms;if(F.useProgram(dn.program)&&(es=!0,pn=!0,qs=!0),oe.id!==S&&(S=oe.id,pn=!0),es||w!==L){F.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(C,"projectionMatrix",L.projectionMatrix),Dt.setValue(C,"viewMatrix",L.matrixWorldInverse);const hn=Dt.map.cameraPosition;hn!==void 0&&hn.setValue(C,be.setFromMatrixPosition(L.matrixWorld)),Y.logarithmicDepthBuffer&&Dt.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Dt.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,pn=!0,qs=!0)}if(Q.isSkinnedMesh){Dt.setOptional(C,Q,"bindMatrix"),Dt.setOptional(C,Q,"bindMatrixInverse");const tn=Q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Dt.setValue(C,"boneTexture",tn.boneTexture,ne))}Q.isBatchedMesh&&(Dt.setOptional(C,Q,"batchingTexture"),Dt.setValue(C,"batchingTexture",Q._matricesTexture,ne),Dt.setOptional(C,Q,"batchingIdTexture"),Dt.setValue(C,"batchingIdTexture",Q._indirectTexture,ne),Dt.setOptional(C,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Dt.setValue(C,"batchingColorTexture",Q._colorsTexture,ne));const _n=re.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&_e.update(Q,re,dn),(pn||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,Dt.setValue(C,"receiveShadow",Q.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(bn.envMap.value=Le,bn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(bn.envMapIntensity.value=J.environmentIntensity),pn&&(Dt.setValue(C,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&Sf(bn,qs),Me&&oe.fog===!0&&me.refreshFogUniforms(bn,Me),me.refreshMaterialUniforms(bn,oe,U,A,p.state.transmissionRenderTarget[L.id]),Rr.upload(C,Sl(We),bn,ne)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Rr.upload(C,Sl(We),bn,ne),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Dt.setValue(C,"center",Q.center),Dt.setValue(C,"modelViewMatrix",Q.modelViewMatrix),Dt.setValue(C,"normalMatrix",Q.normalMatrix),Dt.setValue(C,"modelMatrix",Q.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const tn=oe.uniformsGroups;for(let hn=0,jr=tn.length;hn<jr;hn++){const Ui=tn[hn];Qe.update(Ui,dn),Qe.bind(Ui,dn)}}return dn}function Sf(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Tf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,J,re){const oe=Z.get(L);oe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Z.get(L.texture).__webglTexture=J,Z.get(L.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){const re=Z.get(L);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};const Ef=C.createFramebuffer();this.setRenderTarget=function(L,J=0,re=0){E=L,y=J,R=re;let oe=!0,Q=null,Me=!1,Ce=!1;if(L){const Le=Z.get(L);if(Le.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(C.FRAMEBUFFER,null),oe=!1;else if(Le.__webglFramebuffer===void 0)ne.setupRenderTarget(L);else if(Le.__hasExternalTextures)ne.rebindTextures(L,Z.get(L.texture).__webglTexture,Z.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ve=L.depthTexture;if(Le.__boundDepthTexture!==Ve){if(Ve!==null&&Z.has(Ve)&&(L.width!==Ve.image.width||L.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(L)}}const Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);const qe=Z.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qe[J])?Q=qe[J][re]:Q=qe[J],Me=!0):L.samples>0&&ne.useMultisampledRTT(L)===!1?Q=Z.get(L).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[re]:Q=qe,D.copy(L.viewport),N.copy(L.scissor),B=L.scissorTest}else D.copy(ee).multiplyScalar(U).floor(),N.copy(le).multiplyScalar(U).floor(),B=ce;if(re!==0&&(Q=Ef),F.bindFramebuffer(C.FRAMEBUFFER,Q)&&oe&&F.drawBuffers(L,Q),F.viewport(D),F.scissor(N),F.setScissorTest(B),Me){const Le=Z.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+J,Le.__webglTexture,re)}else if(Ce){const Le=J;for(let Xe=0;Xe<L.textures.length;Xe++){const qe=Z.get(L.textures[Xe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,re,Le)}}else if(L!==null&&re!==0){const Le=Z.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Le.__webglTexture,re)}S=-1},this.readRenderTargetPixels=function(L,J,re,oe,Q,Me,Ce,Fe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Z.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){F.bindFramebuffer(C.FRAMEBUFFER,Le);try{const Xe=L.textures[Fe],qe=Xe.format,Ve=Xe.type;if(!Y.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-oe&&re>=0&&re<=L.height-Q&&(L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(J,re,oe,Q,Be.convert(qe),Be.convert(Ve),Me))}finally{const Xe=E!==null?Z.get(E).__webglFramebuffer:null;F.bindFramebuffer(C.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,J,re,oe,Q,Me,Ce,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Z.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(J>=0&&J<=L.width-oe&&re>=0&&re<=L.height-Q){F.bindFramebuffer(C.FRAMEBUFFER,Le);const Xe=L.textures[Fe],qe=Xe.format,Ve=Xe.type;if(!Y.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.bufferData(C.PIXEL_PACK_BUFFER,Me.byteLength,C.STREAM_READ),L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(J,re,oe,Q,Be.convert(qe),Be.convert(Ve),0);const yt=E!==null?Z.get(E).__webglFramebuffer:null;F.bindFramebuffer(C.FRAMEBUFFER,yt);const zt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Id(C,zt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Me),C.deleteBuffer(rt),C.deleteSync(zt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,re=0){const oe=Math.pow(2,-re),Q=Math.floor(L.image.width*oe),Me=Math.floor(L.image.height*oe),Ce=J!==null?J.x:0,Fe=J!==null?J.y:0;ne.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,re,0,0,Ce,Fe,Q,Me),F.unbindTexture()};const Af=C.createFramebuffer(),Rf=C.createFramebuffer();this.copyTextureToTexture=function(L,J,re=null,oe=null,Q=0,Me=null){Me===null&&(Q!==0?(Ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Q,Q=0):Me=0);let Ce,Fe,Le,Xe,qe,Ve,rt,yt,zt;const At=L.isCompressedTexture?L.mipmaps[Me]:L.image;if(re!==null)Ce=re.max.x-re.min.x,Fe=re.max.y-re.min.y,Le=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,qe=re.min.y,Ve=re.isBox3?re.min.z:0;else{const _n=Math.pow(2,-Q);Ce=Math.floor(At.width*_n),Fe=Math.floor(At.height*_n),L.isDataArrayTexture?Le=At.depth:L.isData3DTexture?Le=Math.floor(At.depth*_n):Le=1,Xe=0,qe=0,Ve=0}oe!==null?(rt=oe.x,yt=oe.y,zt=oe.z):(rt=0,yt=0,zt=0);const St=Be.convert(J.format),We=Be.convert(J.type);let Lt;J.isData3DTexture?(ne.setTexture3D(J,0),Lt=C.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ne.setTexture2DArray(J,0),Lt=C.TEXTURE_2D_ARRAY):(ne.setTexture2D(J,0),Lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,J.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,J.unpackAlignment);const dt=C.getParameter(C.UNPACK_ROW_LENGTH),dn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),es=C.getParameter(C.UNPACK_SKIP_PIXELS),pn=C.getParameter(C.UNPACK_SKIP_ROWS),qs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xe),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ve);const Dt=L.isDataArrayTexture||L.isData3DTexture,bn=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){const _n=Z.get(L),tn=Z.get(J),hn=Z.get(_n.__renderTarget),jr=Z.get(tn.__renderTarget);F.bindFramebuffer(C.READ_FRAMEBUFFER,hn.__webglFramebuffer),F.bindFramebuffer(C.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let Ui=0;Ui<Le;Ui++)Dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Z.get(L).__webglTexture,Q,Ve+Ui),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Z.get(J).__webglTexture,Me,zt+Ui)),C.blitFramebuffer(Xe,qe,Ce,Fe,rt,yt,Ce,Fe,C.DEPTH_BUFFER_BIT,C.NEAREST);F.bindFramebuffer(C.READ_FRAMEBUFFER,null),F.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||Z.has(L)){const _n=Z.get(L),tn=Z.get(J);F.bindFramebuffer(C.READ_FRAMEBUFFER,Af),F.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rf);for(let hn=0;hn<Le;hn++)Dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_n.__webglTexture,Q,Ve+hn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_n.__webglTexture,Q),bn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,Me,zt+hn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,Me),Q!==0?C.blitFramebuffer(Xe,qe,Ce,Fe,rt,yt,Ce,Fe,C.COLOR_BUFFER_BIT,C.NEAREST):bn?C.copyTexSubImage3D(Lt,Me,rt,yt,zt+hn,Xe,qe,Ce,Fe):C.copyTexSubImage2D(Lt,Me,rt,yt,Xe,qe,Ce,Fe);F.bindFramebuffer(C.READ_FRAMEBUFFER,null),F.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else bn?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Lt,Me,rt,yt,zt,Ce,Fe,Le,St,We,At.data):J.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,Me,rt,yt,zt,Ce,Fe,Le,St,At.data):C.texSubImage3D(Lt,Me,rt,yt,zt,Ce,Fe,Le,St,We,At):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Me,rt,yt,Ce,Fe,St,We,At.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Me,rt,yt,At.width,At.height,St,At.data):C.texSubImage2D(C.TEXTURE_2D,Me,rt,yt,Ce,Fe,St,We,At);C.pixelStorei(C.UNPACK_ROW_LENGTH,dt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,dn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,es),C.pixelStorei(C.UNPACK_SKIP_ROWS,pn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qs),Me===0&&J.generateMipmaps&&C.generateMipmap(Lt),F.unbindTexture()},this.initRenderTarget=function(L){Z.get(L).__webglFramebuffer===void 0&&ne.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ne.setTextureCube(L,0):L.isData3DTexture?ne.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ne.setTexture2DArray(L,0):ne.setTexture2D(L,0),F.unbindTexture()},this.resetState=function(){y=0,R=0,E=null,F.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Ct=_t.clamp,tt=_t.lerp;function lt(s,e,t){const n=Ct((t-s)/(e-s),0,1);return n*n*(3-2*n)}function en(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}const En=[[-4.91,.424],[-4.76,.415],[-4.48,.428],[-4.19,.479],[-3.86,.598],[-3.55,.78],[-3.25,1.001],[-2.96,1.218],[-2.69,1.395],[-2.4,1.528],[-2.08,1.617],[-1.68,1.681],[-1.18,1.732],[-.6,1.765],[.02,1.784],[.64,1.79],[1.27,1.774],[1.88,1.737],[2.46,1.675],[2.96,1.59],[3.32,1.493],[3.59,1.389],[3.8,1.263],[3.95,1.123],[4.05,.968],[4.096,.814],[4.11,.66],[4.11,0]],Bc=2*Math.max(...En.map(([,s])=>s));function hi(s){if(s<En[0][0])return 0;for(let e=1;e<En.length;e++){const[t,n]=En[e-1],[i,a]=En[e];if(s<=i)return tt(n,a,(s-t)/(i-t))}return 0}const rx=`
const float mouthX=${En[0][0]};
float radius(float x) {
 if(x < mouthX) return 0.;
 ${En.slice(1).map(([s,e],t)=>{const[n,i]=En[t];return n<s?`if(x<=${s})return mix(${i},${e},(x-(${n}))/${(s-n).toFixed(6)});`:""}).join(`
`)}
 return 0.;
}`,$h=en(318),hf=Array.from({length:18},(s,e)=>{const t=.47*1.285**e,n=($h()-.46)*2.9;return[t*Math.cos(n),t*Math.sin(n),.31*.768**e,Math.sqrt(3.4*t),$h()*6.283]}),Bs=.1,ka=`
uniform vec2 uTravel;
float sea(vec2 p){
 p+=uTravel*${Bs};
 float h=0.;
 ${hf.map(([s,e,t,n,i])=>`h+=${t.toFixed(7)}*sin(dot(p,vec2(${s.toFixed(7)},${e.toFixed(7)}))-${n.toFixed(7)}*uTime+${i.toFixed(7)});`).join(`
`)}
 return -1.025+uSea*h;
}`;function uf(s,e,t,n){let i=0;for(const[a,r,o,l,c]of hf)i+=o*Math.sin(s*a+e*r-t*l+c);return-1.025+n*i}const ox=`
float water(vec2 p) {
 return uTide+dot(p-vec2(.53,0.),uSlope)
 +.013*sin(p.x*5.-p.y*2.-uTime*2.1)+.009*sin(p.y*9.+p.x*2.+uTime*2.7)
 +.005*sin(p.x*13.+p.y*7.-uTime*3.6);
}`;function cx(s,e,t,n,i){return n+(s-.53)*i.x+e*i.y+.013*Math.sin(s*5-e*2-t*2.1)+.009*Math.sin(e*9+s*2+t*2.7)+.005*Math.sin(s*13+e*7-t*3.6)}const Da=[new de(-.68,-.83),new de(.36,.93)],lx=new de(1.39,.27),Io=lx.x-1.31;function Rt(s,e){const t=Math.hypot((s-2.76+.14*Math.sin(4*e))/1.38,(e+.38+.15*Math.sin(s*4))/.96),n=Math.hypot((s+.03+.45*e)/.62,(e-.04)/1.22),i=Math.hypot((s+1.76)/.92,(e+1.3)/.6);return Math.max(.02-.46*t**1.87,-.625-.26*n**2,-.5-.38*i**2,-1.12+.092*Math.sin(3*s+2*e)+.06*Math.cos(6*e-s))+.025*Math.sin(7*s+4*e)*Math.sin(8*e-3*s)+.012*Math.cos(16*s+e*5)}const hx=`
float sand(vec2 p){
 float d=length(vec2((p.x-2.76+.14*sin(4.*p.y))/1.38,(p.y+.38+.15*sin(p.x*4.))/.96));
 float shoal=length(vec2((p.x+.03+.45*p.y)/.62,(p.y-.04)/1.22));
 float shelf=length(vec2((p.x+1.76)/.92,(p.y+1.3)/.6));
 float h=max(max(.02-.46*pow(d,1.87),-.625-.26*shoal*shoal),
   max(-.5-.38*shelf*shelf,-1.12+.092*sin(3.*p.x+2.*p.y)+.06*cos(6.*p.y-p.x)));
 return h+.025*sin(7.*p.x+4.*p.y)*sin(8.*p.y-3.*p.x)+.012*cos(16.*p.x+p.y*5.);
}`,Kn=1.5,Jn=new de(24.5,-232),ux=14,ml=[[6,-91,25.7],[-16,-100,22],[28,-105,21],[-5,-121,18],[15,-118,18],[41,-92,8]],ff=[3,-62.3,1.05];function df([s,e,t]){return[Jn.x+s*Kn,Jn.y+e*Kn,t*Kn]}const gl=ml.map(df),$i=df(ff);function Kt(s,e){let t=1/0;for(const[n,i,a]of ml)t=Math.min(t,Math.hypot(s-n,e-i)-a);return t}class fx{position=new de;yaw=0;speed=0;accel=0;throttle=0;helm=0;turn=0;departing=!0;held=0;get thrust(){return this.throttle}get turnRate(){return this.turn}get isDeparting(){return this.departing}get targetSpeed(){return this.throttle>0?tt(3,9,Math.min(1,this.held/.3)):this.throttle*1.6}set thrust(e){e!==this.throttle&&(this.throttle=e,this.held=0,e<0&&(this.departing=!1),e&&(this.speed=tt(this.speed,this.targetSpeed,.32)))}step(e){let t=this.helm;if(t&&(this.departing=!1),this.thrust>0&&(this.held+=e),this.departing&&this.thrust>0&&this.held>.3){const f=$i[0]-this.position.x,d=$i[1]-this.position.y,m=Math.atan2(-d,f)-this.yaw;t=Ct(m*3,-1,1),Math.abs(m)<.001&&Math.abs(this.turn)<.003&&(this.departing=!1)}this.turn=tt(this.turn,t*.74,1-Math.exp(-e*9.2)),this.yaw+=this.turn*e;const n=this.speed,i=this.targetSpeed,a=i*this.speed<0?3.6:this.thrust?1.42:.95;this.speed=tt(this.speed,i,1-Math.exp(-e*a)),Math.abs(this.speed)<.001&&(this.speed=0);const r=e>1e-5?(this.speed-n)/e:0;this.accel=tt(this.accel,Ct(r,-12,12),1-Math.exp(-e*8.5)),Math.abs(this.accel)<.005&&(this.accel=0);const o=Math.cos(this.yaw),l=Math.sin(this.yaw),c=this.position;let h=o*this.speed*e,u=-l*this.speed*e;for(const[f,d,m]of gl){const x=c.x-f,g=c.y-d,p=Math.hypot(x,g),_=p-m-ux,b=_<.01?0:_*.65;if(b>=Math.abs(this.speed))continue;const v=-(h*x+u*g)/p;if(v<=0)continue;const M=Math.max(0,v-b*e);h+=x/p*M,u+=g/p*M,v>.9999*Math.abs(this.speed)*e&&M>0&&(this.speed=Math.sign(this.speed)*b)}c.x+=h,c.y+=u}}const No=["晴","风","雨","暴风雨"],Fo=["黄昏","白天","夜晚"],dx={暮潮:[.88,-.398,0,.17,0],晴:[.26,-.457,0,0,1],风:[.96,-.422,1,0,.19],雨:[.72,-.27,.083,.85,.014],暴风雨:[1.64,-.345,.86,1,0]};class px{voyage=new fx;time=0;cloud=0;sea=.88;level=-.398;wind=0;rain=.17;clear=0;day=0;night=0;sky="暮潮";hour="黄昏";lights=.65;heave=0;tilt=0;roll=0;gust=0;flash=0;flashDir=0;thunder=0;stormClock=0;nextBolt=3.2;boltAge=99;boltIndex=0;tidePhase=-1.18;slope=new de;rate=new de;pos=new de(-1.65,.1);drift=new de;velocity=new de;offset=new de;height(e,t){return cx(e,t,this.time,this.level,this.slope)}swell(e,t){const{position:n,yaw:i}=this.voyage,a=Math.cos(i),r=Math.sin(i);return uf(n.x*Bs+a*e+r*t,n.y*Bs-r*e+a*t,this.time,this.sea)}get boatY(){const{x:e,y:t}=this.pos;return Math.max(this.height(e,t),Rt(e,t)+.047)}get frequency(){return .115+.108*this.sea+.066*this.wind}flow(e,t,n){const i=this.time,a=Math.max(0,this.sea-1),r=this.frequency*(.98+.12*this.wind)*Math.cos(this.tidePhase)+.34*this.slope.x+.26*this.rate.x+.055*this.sea*Math.sin(i*.9-t*3);let o=r+.068*a*Math.sin(i*2.36+e),l=(.064-t)*.42+.085*Math.sin(this.tidePhase+.42*e)+.042*Math.sin(i*.77+e*1.4)*this.sea+.17*this.slope.y+.21*a*Math.sin(i*.92+e*2.07);for(const c of Da){const h=e-c.x,u=t-c.y,f=Math.max(h*h+u*u,.28),d=.105*r/(f*f);o+=d*(u*u-h*h),l-=d*(2*h*u)}o-=.11*(e+.65),o+=lt(-1.43,-1.94,e)*(.17+Math.max(0,-o))-lt(Io-.39,Io,e)*(.17+Math.max(0,o)),n.set(o,l)}step(e){this.voyage.step(e),this.time+=e,this.cloud+=e*(.004+.069*this.wind);const t=1-Math.exp(-e*.77),[n,i,a,r,o]=dx[this.sky];this.sea=tt(this.sea,n,t),this.level=tt(this.level,i,t),this.wind=tt(this.wind,a,t),this.tidePhase+=e*this.frequency,this.rain=tt(this.rain,r,t),this.clear=tt(this.clear,o,t),this.day=tt(this.day,+(this.hour==="白天"),t),this.night=tt(this.night,+(this.hour==="夜晚"),t),this.lights=.65-.57*this.day+.35*this.night;const l=lt(.25,.78,this.rain)*lt(.22,.62,this.wind),c=.5+.28*Math.sin(this.time*.73)+.15*Math.sin(this.time*1.91+1.2)+.07*Math.sin(this.time*3.4-.5);if(this.gust=tt(this.gust,this.wind*(.35+.65*c),1-Math.exp(-e*2.4)),l>.25){if(this.stormClock+=e,this.stormClock>=this.nextBolt){this.stormClock=0,this.boltAge=0,this.boltIndex++,this.thunder++;const b=Math.sin(this.boltIndex*12.9898+78.233)*43758.5453,v=b-Math.floor(b);this.flashDir=this.boltIndex===1?.38:-.12+v*1.04;const M=Math.sin(this.boltIndex*45.164+19.19)*19341.23,y=M-Math.floor(M);this.nextBolt=6.2+y*5.4}}else this.stormClock=0,this.nextBolt=2.8;if(this.boltAge+=e,this.boltAge<.85&&l>.05){const b=this.boltAge,v=(b-.045)/.032,M=(b-.165)/.048,y=(b-.32)/.075,R=.78*Math.exp(-v*v),E=1.18*Math.exp(-M*M),S=.46*Math.exp(-y*y),w=.34*Math.exp(-Math.max(0,b-.14)*5.2)*lt(.01,.08,b);this.flash=Ct((R+E+S+w)*l,0,1.35)}else this.flash=tt(this.flash,0,1-Math.exp(-e*14));const h=1-Math.exp(-e*2.6),u=(this.swell(-2.6,0)+this.swell(0,0)+this.swell(2.6,0)+3.075)/3;this.heave=tt(this.heave,u*.82-.11,h);const f=l*(.018*Math.sin(this.time*2.6)+.011*this.gust*Math.cos(this.time*4.1)),d=l*(.022*Math.sin(this.time*2.15+.8)+.014*this.gust*Math.sin(this.time*3.7)),m=(this.swell(-3,0)-this.swell(3,0))*.116+f;this.tilt=tt(this.tilt,Ct(m,-.205,.205),h),this.roll=tt(this.roll,Ct((this.swell(0,-1)-this.swell(0,1))*.215+d,-.15,.15),h),this.rate.x+=e*(29*(-Math.tan(this.tilt)-this.slope.x)-6.8*this.rate.x),this.rate.y+=e*(29*(Math.tan(this.roll)-this.slope.y)-6.8*this.rate.y),this.slope.addScaledVector(this.rate,e);const x=Math.min(-.036,(this.level+.092)/2.65);this.slope.x<x&&(this.slope.x=x,this.rate.x=Math.max(0,this.rate.x));const g=this.pos,p=this.velocity;this.flow(g.x,g.y,this.drift),p.lerp(this.drift,1-Math.exp(-e*2.23)),g.addScaledVector(p,e);for(const b of Da){const v=this.offset.subVectors(g,b),M=v.length(),y=.56+.38*(v.x/Math.max(M,.001))**2;M<y&&(v.normalize(),g.addScaledVector(v,y-M),p.addScaledVector(v,-Math.min(0,p.dot(v))))}g.x=Ct(g.x,-1.94,Io);const _=Math.min(.67,Math.sqrt(Math.max(0,hi(g.x-.8)**2-this.boatY**2))-.32);g.y=Ct(g.y,-_,_)}}class mx{muted=!1;ctx;master;noiseBuf;surf;wind;windFilter;rain;downpour;wake;wakeFilter;wakeHiss;next=9;nextGull=14;lastThunder=-1;start(){if(this.ctx){this.ctx.resume();return}const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=this.muted?0:.21,t.connect(e.destination);const n=this.noiseBuf=e.createBuffer(1,e.sampleRate*18,e.sampleRate),i=n.getChannelData(0);for(let l=0;l<i.length;l++)i[l]=Math.random()*2-1;const a=(l,c,h,u="bandpass")=>{const f=e.createBufferSource();f.buffer=n,f.loop=!0,f.playbackRate.value=h;const d=e.createBiquadFilter();d.type=u,d.frequency.value=l,d.Q.value=c;const m=e.createGain();return m.gain.value=0,f.connect(d).connect(m).connect(t),f.start(0,Math.random()*14),{gain:m,filter:d}};this.surf=a(216,.51,.71).gain;const r=a(486,3.2,1.21);this.wind=r.gain,this.windFilter=r.filter,this.rain=a(4160,.84,.947).gain,this.downpour=a(1120,.62,.83).gain;const o=a(820,1.15,1.08);this.wake=o.gain,this.wakeFilter=o.filter,this.wakeHiss=a(2650,.9,1.16).gain}toggle(){this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.21,this.ctx.currentTime,.08)}note(e,t,n){if(!this.ctx)return;const i=this.ctx,a=i.currentTime+t;for(const[r,o]of[[1,1],[2.008,.19],[3.01,.047]]){const l=i.createOscillator();l.frequency.value=e*r;const c=i.createGain();c.gain.setValueAtTime(1e-5,a),c.gain.exponentialRampToValueAtTime(n*o,a+.04),c.gain.exponentialRampToValueAtTime(1e-5,a+4.8),l.connect(c).connect(this.master),l.start(a),l.stop(a+5)}}triggerThunder(e){if(!this.ctx||!this.noiseBuf||!this.master)return;const t=this.ctx,n=.32+Math.random()*.75,i=t.currentTime+n,a=t.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(420,i),r.frequency.exponentialRampToValueAtTime(110,i+.85),r.Q.value=1.1;const o=t.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(.95*e,i+.045),o.gain.exponentialRampToValueAtTime(1e-4,i+1.1),a.connect(r).connect(o).connect(this.master),a.start(i,Math.random()*12),a.stop(i+1.25);const l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,l.playbackRate.value=.48;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(155,i),c.frequency.exponentialRampToValueAtTime(58,i+4.4);const h=t.createGain();h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(1.45*e,i+.18),h.gain.exponentialRampToValueAtTime(.48*e,i+1.15),h.gain.linearRampToValueAtTime(.72*e,i+1.75),h.gain.exponentialRampToValueAtTime(1e-4,i+4.8),l.connect(c).connect(h).connect(this.master),l.start(i,Math.random()*12),l.stop(i+5.1)}gullCall(){if(!this.ctx||!this.master)return;const e=this.ctx,t=e.currentTime,n=Math.random()>.45?2:1;for(let i=0;i<n;i++){const a=t+i*.42,r=e.createOscillator();r.type="triangle";const o=1620+Math.random()*280;r.frequency.setValueAtTime(o*.86,a),r.frequency.exponentialRampToValueAtTime(o,a+.09),r.frequency.exponentialRampToValueAtTime(o*.72,a+.34);const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1550,l.Q.value=2.4;const c=e.createGain();c.gain.setValueAtTime(1e-5,a),c.gain.linearRampToValueAtTime(.022,a+.05),c.gain.exponentialRampToValueAtTime(1e-5,a+.38),r.connect(l).connect(c).connect(this.master),r.start(a),r.stop(a+.42)}}update(e){if(!this.ctx)return;const t=this.ctx.currentTime,n=Math.max(0,e.sea-1);this.surf.gain.setTargetAtTime(.36+e.sea*(.53+.31*Math.sin(t*.75)+.16*Math.sin(t*1.44)),t,.23);const i=e.wind*(.72+.48*e.gust)+n*.18;this.wind.gain.setTargetAtTime(i*(.88+.12*Math.sin(t*.49)),t,.26),this.windFilter.frequency.setTargetAtTime(390+e.wind*190+e.gust*260,t,.24),this.rain.gain.setTargetAtTime(e.rain*(.46+.24*n),t,.22),this.downpour.gain.setTargetAtTime(e.rain*(.28+.48*n),t,.24);const a=Math.min(1,Math.abs(e.voyage.speed)/9),r=a*a;this.wake.gain.setTargetAtTime(r*(.58+.18*Math.sin(t*2.8)),t,.14),this.wakeFilter.frequency.setTargetAtTime(640+a*960,t,.14),this.wakeHiss.gain.setTargetAtTime(r*.38,t,.14),this.lastThunder<0?this.lastThunder=e.thunder:e.thunder>this.lastThunder&&(this.lastThunder=e.thunder,this.triggerThunder(.75+.4*Math.min(1,n))),t>this.next&&(this.next=t+6+Math.random()*9,this.note([220,293.66,329.63,440,554.37][Math.floor(Math.random()*5)],0,.079)),t>this.nextGull&&(this.nextGull=t+17+Math.random()*16,e.night<.35&&e.rain<.35&&this.gullCall())}}const Si=[-.473,.166,10.96,-.227,.24,0];class gx{camera=new an(31,1,.04,640);heading=new kt;lag=0;baseFov=0;lastAspect=0;fovBoost=0;pullBack=0;pitchDip=0;bank=0;turnLook=0;orbitHold=0;chopPhase=0;target=Si.slice();current=Si.slice();film=[];elapsed=0;ray=new M0;drag="";start=new de;spin=new de;moved=0;constructor(e){this.heading.add(this.camera),e.addEventListener("pointerdown",n=>{this.stop()||(this.drag=n.button||n.shiftKey?"pan":"orbit",this.orbitHold=1.6,this.spin.set(0,0),this.start.set(n.clientX,n.clientY),e.setPointerCapture(n.pointerId),e.style.cursor="grabbing")}),e.addEventListener("pointermove",n=>{if(this.film.length||!this.drag)return;this.orbitHold=1.6;const i=n.clientX-this.start.x,a=n.clientY-this.start.y;this.drag==="orbit"?(this.turn(-i*2*Math.PI/innerWidth,a*Math.PI/innerHeight),this.spin.set(-i*2*Math.PI/innerWidth,a*Math.PI/innerHeight),this.moved=performance.now(),this.start.set(n.clientX,n.clientY)):this.drag==="pan"&&(this.pan(i,a),this.start.set(n.clientX,n.clientY))});const t=()=>{(this.drag!=="orbit"||performance.now()-this.moved>60)&&this.spin.set(0,0),this.drag="",e.style.cursor="grab"};e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("lostpointercapture",t),e.addEventListener("pointerleave",()=>{this.drag||t()}),window.addEventListener("blur",t),e.addEventListener("wheel",n=>{if(n.preventDefault(),this.stop())return;this.orbitHold=Math.max(this.orbitHold,.8);const i=this.target[2],a=Ct(i*Math.exp(n.deltaY*.0013),1.5,21.5);if(a<i){this.ray.setFromCamera(new de(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),this.camera);const[r,o,l]=this.target.slice(3),c=new I(r,o,l);this.ray.ray.applyMatrix4(this.heading.matrixWorld.clone().invert());const h=new I(0,0,-1).applyQuaternion(this.camera.quaternion),u=this.ray.ray.intersectPlane(new Ei().setFromNormalAndCoplanarPoint(h,c),new I);u&&this.aim(c.lerp(u,1-a/i))}else a>i&&this.aim(new I(...this.target.slice(3)).lerp(new I(...Si.slice(3)),Ct((a-i)/(Si[2]-i+.001),0,1)));this.target[2]=a},{passive:!1}),window.addEventListener("keydown",n=>{this.stop()&&n.preventDefault()})}turn(e,t){this.target[0]+=e,this.target[1]=Ct(this.target[1]+t,-.12,1.5)}aim(e){this.target.splice(3,3,Ct(e.x,-3.9,4.6),Ct(e.y,-.9,1.3),Ct(e.z,-1.3,1.3))}pan(e,t){const n=2*this.target[2]*Math.tan(this.camera.fov*Math.PI/360)/innerHeight,i=new I(...this.target.slice(3)),a=new I().setFromMatrixColumn(this.camera.matrix,0),r=new I().setFromMatrixColumn(this.camera.matrix,1);this.aim(i.addScaledVector(a,-e*n).addScaledVector(r,t*n))}restore(){this.spin.set(0,0),this.orbitHold=0,this.current[0]=Si[0]+_t.euclideanModulo(this.current[0]-Si[0]+Math.PI,2*Math.PI)-Math.PI,this.target=Si.slice()}tour(){document.body.classList.add("tour"),this.elapsed=0,this.restore(),this.film=[this.current.slice(),[-.31,.056,18,.32,.25,0],[.71,.232,4.08,3.99,.04,0],[.53,.47,4.67,3.42,-.11,0],[-.23,1.16,9.32,-.12,-.27,0],[.17,1.19,8.4,.1,-.29,0],[-.3,.42,5.03,1.62,.27,0],[.33,.21,5.42,-2.57,.47,-.13],[.44,.26,5.26,-2.32,.5,0],Si]}stop(){return this.film.length?(this.film=[],document.body.classList.remove("tour"),this.restore(),!0):!1}update(e,t){const n=this.camera;(!this.baseFov||Math.abs(n.aspect-this.lastAspect)>1e-4)&&(this.baseFov=n.fov,this.lastAspect=n.aspect),!this.drag&&this.orbitHold>0&&(this.orbitHold=Math.max(0,this.orbitHold-e));const i=t.voyage,a=i.yaw,r=i.speed,o=Ct(r/9,-.35,1),l=Math.min(1,Math.abs(r)/9),h=!this.film.length&&!this.drag?_t.smoothstep(this.current[2],5.5,9.5):0;if(!this.film.length){const C=a-this.heading.rotation.y;this.current[0]-=C;const O=this.orbitHold>0?tt(.25,1,1-this.orbitHold/1.6):1,$=i.isDeparting?0:h*O*tt(.42,.94,Math.min(1,Math.abs(r)/5.5));this.target[0]-=C*(1-$)}this.heading.rotation.y=a,this.heading.updateMatrixWorld();const u=!this.drag&&!i.isDeparting&&Math.abs(i.turnRate)>.04,f=1-Math.exp(-e*(this.drag?22:u?5.2:8.5)),d=1-Math.exp(-e*(this.drag?22:8.5));if(!this.drag&&this.spin.lengthSq()>1e-8&&(this.turn(this.spin.x,this.spin.y),this.spin.multiplyScalar(Math.exp(-e*5))),this.film.length){this.elapsed+=e;const C=Ct(this.elapsed/25,0,1)*(this.film.length-1),O=Math.floor(C),$=_t.smootherstep(C-O,0,1);this.film[6][3]=-t.pos.x,this.film[6][5]=t.pos.y,this.current=this.film[O].map((Y,F)=>tt(Y,this.film[O+1]?.[F]??Y,$)),this.elapsed>=25&&this.stop()}else this.current=this.current.map((C,O)=>tt(C,this.target[O],O===0?f:d));const[m,x,g,p,_,b]=this.current,v=this.film.length||this.drag?0:_t.smoothstep(g,5.5,9.5),M=Math.max(0,o),y=Ct(i.accel/8,-1,1),R=Ct(i.turnRate/.74,-1,1),E=v*(1.18*Math.sign(o)*Math.pow(Math.abs(o),.85)+.42*y);this.lag=tt(this.lag,E,1-Math.exp(-e*5.2));const S=v*(5.4*Math.pow(M,1.15)+.9*Math.max(0,y)-1.4*Math.max(0,-o));this.fovBoost=tt(this.fovBoost,S,1-Math.exp(-e*4.5));const w=this.baseFov+this.fovBoost;Math.abs(w-n.fov)>.001&&(n.fov=w,n.updateProjectionMatrix());const D=v*(1.25*Math.pow(M,1.1)+.35*Math.max(0,y)-.55*Math.max(0,-o));this.pullBack=tt(this.pullBack,D,1-Math.exp(-e*4.2));const N=v*.038*Math.pow(M,1.2);this.pitchDip=tt(this.pitchDip,N,1-Math.exp(-e*4));const B=.3+.7*l,W=v*R*B*.058;this.bank=tt(this.bank,W,1-Math.exp(-e*6.5));const G=-v*R*l*.62;this.turnLook=tt(this.turnLook,G,1-Math.exp(-e*5.5)),this.chopPhase+=e*(4.2+5.8*l);const A=v*M*M*(.018+.014*Math.min(1.4,t.sea))*(Math.sin(this.chopPhase)+.45*Math.sin(this.chopPhase*1.73+1.1)),U=g+this.pullBack,k=Ct(x-this.pitchDip,-.1,1.5),te=p-this.lag,ee=b+this.turnLook,le=te*Math.cos(a)+ee*Math.sin(a),ce=-te*Math.sin(a)+ee*Math.cos(a);let ge=te+U*Math.cos(k)*Math.sin(m),xe=b+U*Math.cos(k)*Math.cos(m);const ie=i.position,he=ge*Math.cos(a)+xe*Math.sin(a),be=-ge*Math.sin(a)+xe*Math.cos(a);let ae=1;for(const[C,O,$]of gl){const Y=C-ie.x,F=O-ie.y,j=Math.hypot(Y,F),Z=(he*Y+be*F)/j;Z>j-$-2.5&&(ae=Math.min(ae,(j-$-2.5)/Z))}ge*=ae,xe*=ae;const z=_+U*Math.sin(k)+(1-ae)*U+A,H=Math.hypot(ie.x+he*ae-$i[0],ie.y+be*ae-$i[1])-$i[2],K=_t.smoothstep(Math.hypot(ge/4.4,xe/1.7),.7,1.25);n.position.set(ge,Math.max(z,2.5-H,tt(-1,t.swell(ge,xe)+.42,K)),xe),n.lookAt(le,_+A*.35,ce),Math.abs(this.bank)>1e-5&&n.rotateZ(this.bank),this.heading.updateMatrixWorld()}}const vx={晴:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0",风:"M3 8h10a3 3 0 1 0-3-3 M2 12h17a2.5 2.5 0 1 0-2.5-2.5 M5 16h9a2.5 2.5 0 1 1-2.5 2.5",雨:"M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11 1 4 4 0 1 1 1 8 M9 13l-2 5m7-5-3 8m7-4-1 3",暴风雨:"M6 15a4.5 4.5 0 0 1 .3-9 6 6 0 0 1 11 1 4 4 0 1 1 .5 8 M13 10l-4 6h4l-2 6 6-8h-5",黄昏:"M2 17h20M5 21h14M6 14a6 6 0 0 1 12 0M12 2v3M3 6l2 2m16-2-2 2",夜晚:"M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12M17 3v6m-3-3h6",运镜:"M3 6h12v12H3z M15 10l6-4v12l-6-4",声音:"M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6m3-9q6 6 0 12",静音:"M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6",全屏:"M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5",复位:"M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0"},xx=["N","NE","E","SE","S","SW","W","NW"];function Vi(s){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${vx[s]}"/></svg>`}function bx(){let s="";for(let e=0;e<360;e+=15){const t=e%90===0,n=e%45===0,i=t?22.5:n?24.2:25.4,a=e*Math.PI/180,r=Math.sin(a),o=Math.cos(a);s+=`<line x1="${(32+i*r).toFixed(2)}" y1="${(32-i*o).toFixed(2)}" x2="${(32+27.6*r).toFixed(2)}" y2="${(32-27.6*o).toFixed(2)}" class="${t?"t-maj":n?"t-mid":"t-min"}"/>`}return`<svg class="compass" viewBox="0 0 64 64" aria-hidden="true">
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
  </svg>`}function _x(s,e,t){const n=document.createElement("nav");n.innerHTML=`
  <section class="helm" aria-label="航海罗盘与航速">
    ${bx()}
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
    <button title="自动运镜 · 按任意键退出" aria-label="自动运镜">${Vi("运镜")}</button>
    <button title="静音">${Vi("声音")}</button>
    <button title="恢复视角">${Vi("复位")}</button>
    <button title="全屏">${Vi("全屏")}</button>
  </section>
  <section class="weather">${No.map(A=>`<button title="${A}">${Vi(A)}${A}</button>`).join("")}</section>
  <section class="clock">
    <button title="切换昼夜"></button>
  </section>
  <aside class="arrival" aria-live="polite">
    <div class="arrival-title">潮汐彼岸</div>
    <span class="arrival-rule" aria-hidden="true"></span>
    <div class="arrival-sub">童话城堡岛</div>
  </aside>`,document.body.append(n);const i=n.querySelector(".arrival"),a=n.querySelector(".helm"),r=n.querySelector(".compass"),o=n.querySelector(".compass-beacon"),l=n.querySelector(".helm-arc"),c=n.querySelector(".knots"),h=n.querySelector(".heading"),u=n.querySelector(".wake-fill"),f=n.querySelector(".island-info"),[d,m,x,g]=n.querySelectorAll(".tools button"),p=n.querySelector(".clock button"),_=n.querySelectorAll(".weather button"),b=new Set,v=()=>{const A=(U,k)=>Number(b.has("Key"+U)||b.has("Arrow"+k));s.voyage.thrust=A("W","Up")-A("S","Down"),s.voyage.helm=A("A","Left")-A("D","Right")},M=()=>{b.clear(),v()};window.addEventListener("keydown",A=>{A.ctrlKey||A.metaKey||A.altKey||A.repeat||!/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(A.code)||(A.preventDefault(),b.add(A.code),v())}),window.addEventListener("keyup",A=>{b.delete(A.code)&&v()}),window.addEventListener("blur",M),document.addEventListener("visibilitychange",M),d.onclick=()=>{d.blur(),M(),e.tour()},m.onclick=()=>{t.toggle(),m.title=t.muted?"开启声音":"静音",m.innerHTML=Vi(t.muted?"静音":"声音")},x.onclick=()=>e.restore(),g.onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.addEventListener("fullscreenchange",()=>g.title=document.fullscreenElement?"退出全屏":"全屏"),p.onclick=()=>{s.hour=Fo[(Fo.indexOf(s.hour)+1)%Fo.length]},_.forEach((A,U)=>A.onclick=()=>{s.sky=No[U]}),window.addEventListener("pointerdown",()=>t.start(),{once:!0}),window.addEventListener("keydown",()=>t.start(),{once:!0});let y="",R=NaN,E=NaN,S=-1,w="",D="",N="",B="",W="",G=!0,X=0;return()=>{const A=s.voyage,U=(A.yaw-Math.PI/2)*180/Math.PI;(Math.abs(U-R)>.05||Number.isNaN(R))&&(R=U,r.style.setProperty("--dial",`${U.toFixed(2)}deg`));const k=$i[0]-A.position.x,te=$i[1]-A.position.y,ee=Math.atan2(-te,k),le=(A.yaw-ee)*180/Math.PI;(Math.abs(le-E)>.1||Number.isNaN(E))&&(E=le,o.style.transform=`rotate(${le.toFixed(2)}deg)`);const ce=Math.max(-1,Math.min(1,A.turnRate/.74));let ge="";if(Math.abs(ce)>.025){const Y=-ce*.62,F=32+28*Math.sin(Y),j=32-28*Math.cos(Y);ge=`M32 4 A28 28 0 0 ${Y>=0?1:0} ${F.toFixed(2)} ${j.toFixed(2)}`}ge!==B&&(B=ge,l.setAttribute("d",ge));const xe=A.speed*1.5,ie=Math.abs(xe)<.05?"0.0":xe.toFixed(1);ie!==w&&(w=ie,c.textContent=ie);const he=((90-A.yaw*180/Math.PI)%360+360)%360,be=Math.round(he)%360,ae=`${String(be).padStart(3,"0")}° ${xx[Math.round(he/45)%8]}`;ae!==D&&(D=ae,h.textContent=ae);const z=Math.min(1,Math.abs(A.speed)/9);Math.abs(z-S)>.003&&(S=z,u.style.transform=`scaleX(${z.toFixed(3)})`);const H=Math.max(0,Math.round(Kt((A.position.x-Jn.x)/Kn,(A.position.y-Jn.y)/Kn)*Kn)),K=H<=24?`近岸 · ${H} m`:`孤岛 · ${H} m`;K!==N&&(N=K,f.textContent=K),G&&H<=55?(G=!1,i.classList.add("show"),window.clearTimeout(X),X=window.setTimeout(()=>i.classList.remove("show"),4500)):!G&&H>120&&(G=!0);const C=Math.abs(((le+180)%360+360)%360-180)<12,O=(A.speed>.2?"sailing":A.speed<-.1?"astern":"idle")+(C?" aligned":"")+(H<=24?" near":"");O!==W&&(W=O,a.dataset.state=O);const $=s.hour+s.sky;$!==y&&(y=$,_.forEach((Y,F)=>Y.setAttribute("aria-pressed",String(No[F]===s.sky))),p.innerHTML=Vi(s.hour==="白天"?"晴":s.hour)+s.hour)}}function yx(){const e=new Uint8Array(1048576),t=en(9343),n=Float32Array.from({length:512*512},t);function i(r,o,l){const c=Math.floor(r),h=Math.floor(o),u=r-c,f=o-h,d=c&l-1,m=h&l-1,x=c+1&l-1,g=h+1&l-1,p=u*u*(3-2*u),_=f*f*(3-2*f);return(n[d+m*512]*(1-p)+n[x+m*512]*p)*(1-_)+(n[d+g*512]*(1-p)+n[x+g*512]*p)*_}for(let r=0;r<512;r++)for(let o=0;o<512;o++){const l=o+512*r;let c=0,h=0,u=0;for(let f=4;f<=512;f*=2){const d=o*f/512,m=r*f/512;c+=(i(d,m,f)-.5)*(.56*(4/f)**.68),f>=16&&(h+=(i(d+f/512,m,f)-i(d-f/512,m,f))*(16/f)**.76,u+=(i(d,m+f/512,f)-i(d,m-f/512,f))*(16/f)**.76)}e[l*4]=n[l]*255,e[l*4+1]=_t.clamp(128+c*280,0,255),e[l*4+2]=_t.clamp(128+h*360,0,255),e[l*4+3]=_t.clamp(128+u*360,0,255)}const a=new tl(e,512,512);return a.wrapS=a.wrapT=gi,a.magFilter=rn,a.minFilter=qn,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Se={sun:{value:new I},uTravel:{value:new de},uSpeed:{value:0},uNoise:{value:yx()},uCloud:{value:0},uTime:{value:0},uSea:{value:.88},uTide:{value:-.398},uSlope:{value:new de},uDay:{value:0},uNight:{value:0},uWind:{value:0},uRain:{value:.17},uLight:{value:0},uClear:{value:0},uInv:{value:new Ie},uSize:{value:new de},uBeam:{value:new I},uLamps:{value:Array.from({length:24},()=>new ft(0,0,0,0))},uBoat:{value:new I},uDrift:{value:new de},uRocks:{value:[new de,new de]},uScreen:{value:new Wu(1,1)},uWhale:{value:new ft},uWhaleTime:{value:0},uFlash:{value:0},uFlashDir:{value:0},uGust:{value:0}},Ur=`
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
${rx}
${ox}
${hx}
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
`;function Ke(s,e,t={}){return new Zn({uniforms:Se,vertexShader:Ur+s,fragmentShader:Ur+e,...t})}const fn=`
void main(){
 vP=position;
 vN=normalize(mat3(modelMatrix)*normal);
 vW=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,pf=`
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
}`;function Mx(s,e){const t=en(851),n=new ot,i=Array.from({length:10800},()=>[t()*42-21,t()*16,t()*42-21]);n.setAttribute("position",new Ge(i.flatMap(v=>[...v,...v]),3)),n.setAttribute("tip",new Ge(i.flatMap(()=>[0,1]),1));const a=new Dc(n,Ke(`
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
    }`,{transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=6,s.add(a);const r=new ot,o=2200,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let v=0;v<o;v++)l[v*3]=t()*46-23,l[v*3+1]=t(),l[v*3+2]=t()*46-23,c[v*3]=t(),c[v*3+1]=t(),c[v*3+2]=t();r.setAttribute("position",new mt(l,3)),r.setAttribute("aSeed",new mt(c,3));const h=new Fs(r,Ke(ka+`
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
    }`,{transparent:!0,depthWrite:!1}));h.frustumCulled=!1,h.renderOrder=7,s.add(h);const u=new ot,f=260,d=new Float32Array(f*3);for(let v=0;v<f;v++)d[v*3]=t(),d[v*3+1]=t(),d[v*3+2]=t();u.setAttribute("position",new mt(d,3));const m=new Fs(u,Ke(`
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
    }`,{transparent:!0,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=7,e.add(m);const x=new ot,g=Array.from({length:106},()=>({x:t()*4.38-2.47,z:t()*2.7-1.35,phase:t()})),p=new Ge(new Float32Array(g.length*6),3);x.setAttribute("position",p);const _=new Dc(x,Ke(fn,`
    void main(){
      if(length(vP.yz)>radius(vP.x)-.014)discard;
      gl_FragColor=vec4(.57,1.,.90,.39+.31*uNight);
    }`,{transparent:!0,depthWrite:!1}));_.frustumCulled=!1,_.renderOrder=3,e.add(_);const b=new de;return(v,M)=>{Se.uFlash.value=v.flash,Se.uFlashDir.value=v.flashDir,Se.uGust.value=v.gust,a.visible=v.rain>.04,h.visible=v.rain>.05||v.wind>.2,m.visible=Math.abs(v.voyage.speed)>.8,g.forEach((y,R)=>{v.flow(y.x,y.z,b),y.x+=b.x*M,y.z+=b.y*M,(y.x>1.88||Math.abs(y.z)>1.37||y.x<-2.7||Da.some(N=>Math.hypot(N.x-y.x,N.y-y.z)<.33))&&(y.x=b.x>=0?-2.54+t()*.19:1.27+t()*.24,y.z=t()*2.59-1.3);const E=v.height(y.x,y.z),S=.21*(.55+.45*Math.sin(y.phase*17+v.time*1.46)),w=y.x+b.x*S,D=y.z+b.y*S;p.setXYZ(2*R,y.x,E+.007,y.z),Rt(y.x,y.z)>E?p.setXYZ(2*R+1,y.x,E+.007,y.z):p.setXYZ(2*R+1,w,v.height(w,D)+.007,D)}),p.needsUpdate=!0}}const wx=ka+`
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
}`,Sx=`
varying float vCrest;
uniform vec2 uTravel;
uniform float uSpeed;
uniform vec4 uWhale;
uniform float uWhaleTime;

// Project the submerged silhouette through the moving wave facets. Below
// the glass the sea remains opaque, so no extra full-screen refraction pass.
float whale(vec2 p,vec3 V,vec3 N){
  vec3 ray=refract(-V,N,.75);
  vec2 q=p-uWhale.xy+ray.xz*1.58;
  vec2 axis=uWhale.zw;
  float x=dot(q,axis),z=abs(dot(q,vec2(-axis.y,axis.x)));
  float body=length(vec2((x-.72)*.201,z/(1.21+.124*x)));
  float fin=length(vec2((z-1.84)*.52,(x-2.24+.63*z+.113*z*z)*1.93));
  float fluke=length(vec2(z*.42,(x+4.73+.43*z)*1.61));
  float form=min(min(body,fin),fluke);
  return (1.-smoothstep(.81,1.21,form))*(.72+.28*sat(form));
}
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
 vec2 waves=vW.xz+uTravel*${Bs};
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
 float pass=uWhaleTime;
 if(pass<18. && distance(p,uWhale.xy)<9.){
   float mask=whale(p,V,N)*smoothstep(.5,2.4,pass)*(1.-smoothstep(12.,18.,pass));
   col=mix(col,vec3(.003,.022,.043)+.18*cyan*scatter,mask*(.91-.52*fres));
 }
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
 vec2 local=(p-vec2(${Jn.x.toFixed(1)},${Jn.y.toFixed(1)}))/${Kn.toFixed(2)};
 if(length(local-vec2(6.,-104.))<58.){
   float shore=30.;
   ${ml.map(([s,e,t])=>`shore=min(shore,distance(local,vec2(${s.toFixed(2)},${e.toFixed(2)}))-${t.toFixed(2)});`).join(`
`)}
   float tide=shore*${Kn.toFixed(2)}+.53*vCrest+.48*(strands-.5);
   float shallows=1.-smoothstep(.3,6.,tide);
   col=mix(col,cyan*1.42,shallows*(.62-.48*fres));
   float edge=gauss((tide-.16)*1.86);
   float breaker=gauss((tide-1.27-.48*sin(uTime*1.5+p.x*.6+p.y*.3))*3.);
   white+=(edge+.48*breaker)*smoothstep(.28,.77,strands);
 }
 if(pass>18.&&pass<28.){
   float ring=length(p-uWhale.xy+uWhale.zw*max(0.,4.1-(pass-18.)*1.09));
   float splash=gauss((ring-1.36-.84*max(0.,pass-23.))*1.17);
   white+=splash*smoothstep(.29,.69,strands)*smoothstep(18.7,20.,pass)*(1.-smoothstep(24.,28.,pass));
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
 col=mix(col,foamCol,min(.84,white)*sat(.29+uSea));
 // Sailing Kelvin V-wake & bow froth stays crisp even on calm sunny seas (uSea=0.26).
 vec3 wakeCol=min(vec3(.96),(haze()*1.30+.14+.04*dark)*foamShade+vec3(.22,.28,.38)*flash);
 col=mix(col,wakeCol,min(.76,wakeFoam));
 col*=mix(.85,1.,smoothstep(0.,.34,gl_FragCoord.y/uSize.y));
 float curtain=rain*(rainVeil(-V)-.5);
 float mist=1.-exp(-max(dist-12.,0.)*(.021+uRain*.048+storm*.028+.038*curtain-.008*starlight()));
 col=mix(col,horizon(-V),mist);
 gl_FragColor=vec4(rollOff(col),coverage);
}`;function Tx(s){const e=new He(new ht(560,44,32),Ke(fn,pf,{side:Yt,depthWrite:!1}));e.renderOrder=2;const t=new gt(2,2,420,420).rotateX(-Math.PI/2),n=t.attributes.position,i=r=>r*10+r**3*18+r**11*155;for(let r=0;r<n.count;r++)n.setXYZ(r,i(n.getX(r)),0,i(n.getZ(r)));const a=new He(t,Ke(wx,Sx,{side:Ze,alphaToCoverage:!0}));s.add(e,a)}function Ut(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new ot;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in a){const u=Zh(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const m=Zh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Zh(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new mt(r,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Jh(s,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Pc||e===Eu){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Pc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=s.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class mf extends Ws{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Px(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Wx(t)})}load(e,t,n,i){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=xa.extractUrlBase(e);r=xa.resolveURL(c,this.path)}else r=xa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new sf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gf){try{r[at.KHR_BINARY_GLTF]=new Xx(e)}catch(u){i&&i(u);return}a=JSON.parse(r[at.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new sb(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:r[u]=new Rx;break;case at.KHR_DRACO_MESH_COMPRESSION:r[u]=new jx(a,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:r[u]=new qx;break;case at.KHR_MESH_QUANTIZATION:r[u]=new Yx;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}}function Ex(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ax{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],cn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Uc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new l0(h),c.distance=u;break;case"spot":c=new o0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Rx{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Yi}extendParams(e,t,n){const i=[];e.color=new Ne(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],cn),e.opacity=r[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,It))}return Promise.all(i)}}class Cx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class Px{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(o,o)}return Promise.all(a)}}class Lx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class Dx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class Ix{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],cn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,It)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class Nx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class Fx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(o[0],o[1],o[2],cn),Promise.all(a)}}class Ux{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class zx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(o[0],o[1],o[2],cn),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,It)),Promise.all(a)}}class Ox{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class kx{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class Bx{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Hx{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Gx{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Vx{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Wx{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new Ie,g=new I,p=new on,_=new I(1,1,1),b=new wt(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(g,p,_));for(const v in l)if(v==="_COLOR_0"){const M=l[v];b.instanceColor=new vi(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);pt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const gf="glTF",aa=12,Qh={JSON:1313821514,BIN:5130562};class Xx{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-aa,a=new DataView(e,aa);let r=0;for(;r<i;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===Qh.JSON){const c=new Uint8Array(e,aa+r,o);this.content=n.decode(c)}else if(l===Qh.BIN){const c=aa+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class jx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=Hc[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=Hc[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Rs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},o,c,cn,f)})})}}class qx{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Yx{constructor(){this.name=at.KHR_MESH_QUANTIZATION}}class vf extends Oa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,_=1-g,b=p-f+u;for(let v=0;v!==o;v++){const M=r[x+v+o],y=r[x+v+l]*h,R=r[m+v+o],E=r[m+v]*h;a[v]=_*M+b*y+g*R+p*E}return a}}const Kx=new on;class $x extends vf{interpolate_(e,t,n,i){const a=super.interpolate_(e,t,n,i);return Kx.fromArray(a).normalize().toArray(a),a}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eu={9728:$t,9729:rn,9984:xu,9985:wr,9986:ha,9987:qn},tu={33071:Ci,33648:Pr,10497:gi},Uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zx={CUBICSPLINE:void 0,LINEAR:Sa,STEP:wa},zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),s.DefaultMaterial}function Wi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qx(s,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(s);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(a){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),a&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function eb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tb(s){let e;const t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oo(t.attributes):e=s.indices+":"+Oo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oo(s.targets[n]);return e}function Oo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Gc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ib=new Ie;class sb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ex,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&r<98?this.textureLoader=new ll(this.options.manager):this.textureLoader=new u0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Wi(a,o,i),Vn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,r){n.load(xa.resolveURL(t.uri,i.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Uo[i.type],o=Rs[i.componentType],l=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new mt(c,r,l))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Uo[i.type],c=Rs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(_);b||(x=new c(o,p*d,i.count*d/h),b=new Ou(x,d/h),t.cache.add(_,b)),g=new Aa(b,l,f%d/h,m)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),g=new mt(x,l,m);if(i.sparse!==void 0){const p=Uo.SCALAR,_=Rs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new _(r[1],b,i.sparse.count*p),y=new c(r[2],v,i.sparse.count*l);o!==null&&(g=new mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,E=M.length;R<E;R++){const S=M[R];if(g.setX(S,y[R*l]),l>=2&&g.setY(S,y[R*l+1]),l>=3&&g.setZ(S,y[R*l+2]),l>=4&&g.setW(S,y[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const i=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(a.samplers||{})[r.sampler]||{};return h.magFilter=eu[f.magFilter]||rn,h.minFilter=eu[f.minFilter]||qn,h.wrapS=tu[f.wrapS]||gi,h.wrapT=tu[f.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){const g=new Vt(x);g.needsUpdate=!0,f(g)}),t.load(xa.resolveURL(u,a.path),m,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Vn(u,r),u.userData.mimeType=r.mimeType||nb(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[at.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Vu,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Gu,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||a||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ot}loadMaterial(e){const t=this,n=this.json,i=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){const u=i[at.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],cn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Ze);const h=a.alphaMode||zo.OPAQUE;if(h===zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zo.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Yi&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new de(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==Yi&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Yi){const u=a.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],cn)}return a.emissiveTexture!==void 0&&r!==Yi&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,It)),Promise.all(c).then(function(){const u=new r(o);return a.name&&(u.name=a.name),Vn(u,a),t.associations.set(u,{materials:e}),a.extensions&&Wi(i,u,a),u})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return nu(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=tb(c),u=i[h];if(u)r.push(u.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=nu(new ot,c,t),i[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Jx(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=r[d];let p;const _=c[d];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=a.isSkinnedMesh===!0?new rp(x,_):new He(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=Jh(p.geometry,Eu):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=Jh(p.geometry,Pc));else if(g.mode===Mn.LINES)p=new Dc(x,_);else if(g.mode===Mn.LINE_STRIP)p=new sl(x,_);else if(g.mode===Mn.LINE_LOOP)p=new fp(x,_);else if(g.mode===Mn.POINTS)p=new Fs(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&eb(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Vn(p,a),g.extensions&&Wi(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&Wi(i,u[0],a),u[0];const f=new kt;a.extensions&&Wi(i,f,a),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(_t.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ul(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const a=i.pop(),r=i,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const f=new Ie;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new nl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,v=f.length;b<v;b++){const M=f[b],y=d[b],R=m[b],E=x[b],S=g[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const w=n._createAnimationTracks(M,y,R,E,S);if(w)for(let D=0;D<w.length;D++)p.push(w[D])}const _=new Jp(a,void 0,p);return Vn(_,i),_})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ib)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?i.createUniqueName(a.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Hu:c.length>1?h=new kt:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),Vn(h,a),a.extensions&&Wi(n,h,a),a.matrix!==void 0){const u=new Ie;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,a=new kt;n.name&&(a.name=i.createUniqueName(n.name)),Vn(a,n),n.extensions&&Wi(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(i.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof zn||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){const r=[],o=e.name?e.name:e.uuid,l=[];Ti[a.path]===Ti.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Ti[a.path]){case Ti.weights:c=zs;break;case Ti.rotation:c=Os;break;case Ti.translation:case Ti.scale:c=ks;break;default:n.itemSize===1?c=zs:c=ks;break}const h=i.interpolation!==void 0?Zx[i.interpolation]:Sa,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+Ti[a.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gc(t.constructor),i=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Os?$x:vf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ab(s,e,t){const n=e.attributes,i=new xn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Gc(Rs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new I,l=new I;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=Gc(Rs[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const r=new Qn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function nu(s,e,t){const n=e.attributes,i=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){s.setAttribute(o,l)})}for(const r in n){const o=Hc[r]||r.toLowerCase();o in s.attributes||i.push(a(n[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return ut.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Vn(s,e),ab(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Qx(s,e.targets,t):s})}var xf=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),a,r=WebAssembly.instantiate(i,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),b=0;b<p.length;++b){var v=p.charCodeAt(b);_[b]=v>96?v-97:v>64?v-39:v+4}for(var M=0,b=0;b<p.length;++b)_[M++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,M)}function l(p,_,b,v,M,y,R){var E=p.exports.sbrk,S=v+3&-4,w=E(S*M),D=E(y.length),N=new Uint8Array(p.exports.memory.buffer);N.set(y,D);var B=_(w,v,M,D,y.length);if(B==0&&R&&R(w,S,M),b.set(N.subarray(w,w+v*M)),E(w-E(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(b){var v=b.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(b),M=u.length;M<p;++M)u[M]=d(v);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function x(p,_,b,v,M){for(var y=u[0],R=1;R<u.length;++R)u[R].pending<y.pending&&(y=u[R]);return new Promise(function(E,S){var w=new Uint8Array(b),D=++f;y.pending+=p,y.requests[D]={resolve:E,reject:S},y.object.postMessage({id:D,count:p,size:_,source:w,mode:v,filter:M},[w.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(b){try{var v=new Uint8Array(_.count*_.size);l(b,b.exports[_.mode],v,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:_.id,count:_.count,action:"reject",value:M})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,b,v,M){l(a,a.exports.meshopt_decodeVertexBuffer,p,_,b,v,a.exports[c[M]])},decodeIndexBuffer:function(p,_,b,v){l(a,a.exports.meshopt_decodeIndexBuffer,p,_,b,v)},decodeIndexSequence:function(p,_,b,v){l(a,a.exports.meshopt_decodeIndexSequence,p,_,b,v)},decodeGltfBuffer:function(p,_,b,v,M,y){l(a,a.exports[h[M]],p,_,b,v,a.exports[c[y]])},decodeGltfBufferAsync:function(p,_,b,v,M){return u.length>0?x(p,_,b,h[v],c[M]):r.then(function(){var y=new Uint8Array(p*_);return l(a,a.exports[h[v]],y,p,_,b,a.exports[c[M]]),y})}}})();const iu=s=>`
  for(int i=0;i<15;i++){
    vec3 d=uLamps[i].xyz-vP;
    float d2=dot(d,d)+.02;
    glow+=uLamps[i].w*${s}/(d2*(1.+5.*d2));
  }`;function Nn(s,{sway:e=0,leaf:t,ground:n,shade:i=""}={}){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,Se),n&&Object.assign(a.uniforms,{uMossMap:{value:n.map},uMossNormal:{value:n.normal}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        ${t?`float glow=0.;${iu(".72")} vGlow=glow;`:""}`);let r=a.fragmentShader.replace("#include <common>",`#include <common>
        ${Ur}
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
        ${t?"float glow=vGlow;":`float glow=0.;${iu("(.16+.84*sat(dot(up,d)*inversesqrt(d2)))")}`}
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
        #include <opaque_fragment>`);t&&(r=r.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          // Sunlight arriving on the far side glows through, a little yellower.
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.05,.5)*.28*
            directionalLights[0].color*sat(-dot(normal,directionalLights[0].direction));
        #endif`)),n&&(r=r.replace("#include <map_fragment>",`
        float patchy=fb(vP.xz*.62)-.5;
        moss=smoothstep(-.20,-.075,vP.y+.2*patchy+.07*(grain(vP.xz*.21)-.5));
        vec3 dry=texture2D(map,vMapUv).rgb*vec3(2.25,1.86,1.36);
        vec2 shore=vP.xz;
        float ridges=sin(shore.x*41.+shore.y*14.+6.*fb(shore*.43)+1.5*fb(shore*.98));
        dry*=1.+.135*ridges*smoothstep(.06,.37,under);
        vec3 turf=texture2D(uMossMap,vMapUv*1.3).rgb*vec3(1.05,1.22,.8);
        diffuseColor.rgb*=mix(dry*(1.+.5*patchy),turf,moss);`).replace("#include <normal_fragment_maps>",Je.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(uMossNormal,vNormalMapUv*1.3).xyz,moss)"))),a.fragmentShader=r},s.customProgramCacheKey=()=>[e,t,!!n,i].join("|"),s}const it=15314264,Pt=2306872,Et=7420191,un=4466712,vl=11940635,In=1857111,rb=new I(0,1,0);class Ni{parts=new Map;add(e,t,n="paint"){const i=e.attributes.position.count;if(t!==void 0){const a=new Ne(t),r=new Float32Array(i*3);for(let o=0;o<r.length;o+=3)a.toArray(r,o);e.setAttribute("color",new mt(r,3))}this.parts.has(n)||this.parts.set(n,[]),this.parts.get(n).push(e.index?e:e.setIndex(Array.from({length:i},(a,r)=>r)))}box(e,t,n,i=0,a="paint"){this.add(new Gt(...t).rotateZ(i).translate(...e),n,a)}rod(e,t,n,i,a=n,r=10){const o=new I(...t).sub(new I(...e)),l=new I(...e).addScaledVector(o,.5);this.add(new Ye(a,n,o.length(),r).applyQuaternion(new on().setFromUnitVectors(rb,o.normalize())).translate(l.x,l.y,l.z),i,i===it||i===Pt?"metal":"paint")}ring(e,t,n,i,a=!1){this.add(new Ft(t,n,7,40).rotateX(a?0:Math.PI/2).translate(...e),i,i===it?"metal":"paint")}line(e,t,n){this.add(new Ii(new di(e.map(i=>new I(...i))),e.length*3,t,6),n)}build(e,t){if(t){const n=[...this.parts.values()].flat();for(const i of n)i.deleteAttribute("uv");e.add(new He(Ut(n),t));return}for(const[n,i]of this.parts){const a=n==="metal",r=n==="lamp",o=new Ot({vertexColors:!0,side:Ze,roughness:a?.32:.77,metalness:a?.68:0,emissive:r?16740889:0,emissiveIntensity:1.9});Nn(o,{shade:r?"totalEmissiveRadiance*=.06+1.45*uLight;":a?"":`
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
        reflectedLight.directDiffuse*=.77+.28*grainTone+.18*pore;`});const l=new He(Ut(i),o);l.castShadow=!r,l.receiveShadow=!0,e.add(l)}}}function ob(s){const e=document.createElement("canvas");e.width=512,e.height=768;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,768);if(n.addColorStop(0,"#edbd85"),n.addColorStop(.32,"#fff6dc"),n.addColorStop(.75,"#f7dbb5"),n.addColorStop(1,"#cc915f"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#854427",t.lineWidth=6,t.strokeRect(4,4,504,760),t.fillStyle="#245356",t.fillRect(0,711,512,30),t.fillStyle="#b77c38",t.fillRect(0,698,512,6),s){t.save(),t.translate(265,362),t.transform(.87,.13,0,1,0,0);for(const a of[126,143])t.beginPath(),t.arc(0,0,a,0,2*Math.PI),t.strokeStyle=a===126?"#ba7934":"#315259",t.lineWidth=a===126?10:4,t.stroke();for(let a=0;a<8;a++){const r=a%2?115:194;for(const o of[-1,1])t.beginPath(),t.moveTo(0,0),t.lineTo(35*o,-54),t.lineTo(0,-r),t.closePath(),t.fillStyle=a%2?o<0?"#bb7431":"#edb45c":o<0?"#153e49":"#347272",t.fill();t.rotate(Math.PI/4)}t.beginPath(),t.arc(0,0,23,0,2*Math.PI),t.fillStyle="#fac568",t.fill(),t.stroke(),t.restore()}t.fillStyle="#63341e80";for(let a=1;a<6;a++){const r=a*512/6;t.fillRect(r-1,0,2,768);for(const o of[288,576])t.beginPath(),t.arc(r,o,4,0,2*Math.PI),t.fill(),t.fillRect(r-1,o,2,16)}const i=new al(e);return i.colorSpace=It,i}function ko(s,e,t,n,i,a="jib"){const r=a==="flag",o=36,l=24,c=new gt(1,1,o,l),h=c.attributes.position,u=c.attributes.uv,f=new Float32Array(h.count*3),d=new Float32Array(h.count*3);for(let p=0;p<h.count;p++){const _=u.getX(p),b=u.getY(p);for(let E=0;E<3;E++)f[p*3+E]=_t.lerp(_t.lerp(e[E],t[E],_),_t.lerp(i[E],n[E],_),b);const v=Math.min(_,b,1-_,1-b)<.012,M=Math.abs(_*6-Math.round(_*6))<.01,y=Math.abs(b-.25)<.001||Math.abs(b-.625)<.001,R=r?_<.09?16169034:vl:v?11762242:y?16772557:M?15191986:a==="jib"?16769721:16777215;new Ne(R).multiplyScalar(.93+.07*Math.sin(p*421)).toArray(d,p*3)}c.setAttribute("color",new mt(d,3));const m=a==="main"||a==="fore"?ob(a==="main"):null,x=Nn(new Ot({map:m,vertexColors:!0,side:Ze,roughness:.94}),{leaf:!0,shade:`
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
      reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.72,.78,.23)*beam*(1.-uDay);`}),g=new He(c,x);return g.castShadow=g.receiveShadow=!0,s.add(g),(p,_)=>{for(let b=0;b<h.count;b++){const v=u.getX(b),M=u.getY(b),y=Math.sin(9*v+M*2-p*(4+_*5)+e[0]),R=Math.sin(v*Math.PI)*Math.sin(M*Math.PI);h.setXYZ(b,f[3*b]+(r?.085*v*(1-Math.abs(2*M-1)):.034*R-.043*v*Math.sin(M*Math.PI)),f[3*b+1]+(r?.014*v*y:-.036*Math.sin(v*Math.PI)*(1-M)),f[3*b+2]+(r?.036*v*y:R*(.132+.054*_+.009*Math.cos(38*v)+.012*y)))}h.needsUpdate=!0,c.computeVertexNormals()}}const cb=new mf().setMeshoptDecoder(xf),lb=new ll;async function vn(s){const{scene:e}=await cb.loadAsync(`models/${s}.glb`);e.updateMatrixWorld(!0);const t=[];return e.traverse(n=>{if(!(n instanceof He))return;const i=new ot;for(const a of["position","normal","uv","color"]){const r=n.geometry.getAttribute(a);if(!r)continue;const o=a==="color"?3:r.itemSize,l=new Float32Array(r.count*o);for(let c=0;c<r.count;c++)for(let h=0;h<o;h++)l[c*o+h]=r.getComponent(c,h);i.setAttribute(a,new mt(l,o))}i.setIndex(n.geometry.index).applyMatrix4(n.matrixWorld);for(const a of[n.material.map,n.material.normalMap,n.material.roughnessMap])a&&(a.anisotropy=8);t.push({name:n.name||n.parent.name,geometry:i,material:n.material})}),t}async function ra(s,e=!1){const t=await lb.loadAsync(`models/${s}.webp`);return t.wrapS=t.wrapT=gi,t.anisotropy=8,e&&(t.colorSpace=It),t}function ys(s){s.computeBoundingBox();const e=s.boundingBox,t=e.getSize(new I),n=1/Math.max(t.x,t.z);return s.translate(-(e.min.x+e.max.x)/2,-e.min.y,-(e.min.z+e.max.z)/2).scale(n,n,n),s}function Cr(s,e=!0){return s.castShadow=e,s.receiveShadow=!0,s}const Ms=(s,e,t,n=0,i=1,a=i,r=i,o=0)=>new Ie().compose(new I(s,e,t),new on().setFromEuler(new ln(o,n,o*.6,"YXZ")),new I(i,a,r));function ws(s,e,t,n=!0){const i=Cr(new wt(s,e,t.length),n);return t.forEach((a,r)=>i.setMatrixAt(r,a)),i.frustumCulled=!1,i}async function hb(){const s=new kt,[e,t,n,i,a,r,o,l,c,h,u,f,d]=await Promise.all([vn("rock_moss_set_01"),vn("rock_moss_set_02"),vn("pebbles"),vn("modular_wooden_pier"),vn("fern_02"),vn("shrub_03"),vn("grass_bermuda_01"),vn("lambis_shell"),ra("sand_Diffuse",!0),ra("sand_nor_gl"),ra("sand_arm"),ra("moss_Diffuse",!0),ra("moss_nor_gl")]),m=en(20261),x=[[2.98,-.22,.35],[2.31,-.38,.33]],g=[...e,...t].map(z=>({...z,geometry:ys(z.geometry)}));for(const z of new Set(g.map(H=>H.material)))Nn(Object.assign(z,{metalness:0}),{shade:"occ=mix(.42,1.,smoothstep(0.,.13,vP.y-sand(vP.xz)));"});e[0].material.color.setRGB(.86,.93,1.04);const p=g.map(()=>[]);function _(z,H,K,C,O,$=1,Y=.2){p[z].push(Ms(H,Rt(H,K)-Y*C*.5*$,K,O,C,C*$,C,(m()-.5)*.24)),x.push([H,K,C*.5])}_(3,3.46,-.6,.66,2.4,.95),_(4,3.05,-1.02,.66,2.2,1.1),_(0,3.66,-.12,.52,4.1,1.1),_(5,2.5,-1.12,.56,1.1,1.05),_(1,2.02,-.98,.44,5.2,1),_(9,3.4,.36,.46,2.7,1.15),_(11,2.98,.56,.34,.4,1.1),_(7,3.7,.28,.3,1.7,1.1),_(8,1.74,-.64,.32,3.4,1),_(10,3.14,.52,.2,.9,1),_(12,2.26,-1.18,.28,2.1,1),_(2,1.95,-.74,.2,.2,1),_(5,3.33,.14,.48,1.8,1.24),_(1,3.03,.23,.35,2.4,1.25),_(3,2.63,.33,.291,4,1.1),_(4,2.11,-.78,.38,2,1.1),_(5,2.66,-.76,.42,1.4,1.03),_(7,1.91,-.12,.315,2,1.15),_(4,3.48,.48,.49,.9,1.45),_(5,3.13,.608,.482,1.2,1.38),_(3,2.836,.565,.385,1.64,1.24),_(9,2.535,.566,.373,2.45,1.29),_(5,2.306,.527,.24,1.35,1.45),_(2,2.01,.531,.238,3.24,1.46),_(1,-1.93,.894,.535,1.3,1.9),_(4,2.62,.94,.5,.9,1),_(9,2.22,1.02,.34,4,1),_(0,3.16,1,.44,3,1),_(11,1.32,-.62,.36,5,1),_(7,1.02,-.34,.22,2,1),_(10,1.9,.86,.2,1,1),_(12,1.24,.66,.17,3,1),_(4,-2.27,-.92,.6,1.9,1.55),_(5,-1.99,-1.03,.48,2.2,1.42),_(1,-2.48,-.74,.36,1.7,1.46);for(let z=0;z<46;z++){const H=m()*6.4-2.9,K=(m()-.5)*2.6,C=Rt(H,K),O=.07+.2*m()**3;Math.hypot(C,K)>hi(H)-O*.9||C>-.5||Math.abs(H+2.08)<.5&&C>-.8||_(6+Math.floor(m()*7),H,K,O,m()*6.3,.9)}const b=n.map(z=>ys(z.geometry)),v=b.map(()=>[]);for(let z=0;z<340;z++){const H=m()*6.7-2.9,K=(m()-.5)*2.8,C=Rt(H,K),O=.012+.036*m()**3;Math.hypot(C,K)>hi(H)-.05||C>-.16||v[z%v.length].push(Ms(H,C-O*.14,K,m()*6.3,O,O*.9,O))}g.forEach((z,H)=>p[H].length&&s.add(ws(z.geometry,z.material,p[H]))),b.forEach((z,H)=>s.add(ws(z,t[0].material,v[H])));const M=new Ie().compose(new I(1.47,-.47,.205),new on().setFromEuler(new ln(0,Math.PI/2,0)),new I(.152,.135,.145)).multiply(new Ie().makeTranslation(0,0,0)),y=new xn;for(const{geometry:z}of i)z.computeBoundingBox(),y.union(z.boundingBox);const R=new Ie().makeTranslation(-(y.min.x+y.max.x)/2,0,-y.min.z),E=new Set;for(const{geometry:z,material:H}of i)z.applyMatrix4(R).applyMatrix4(M),E.has(H)||(H.color.setRGB(1.5,1.22,.98),Nn(Object.assign(H,{metalness:0})),E.add(H)),s.add(Cr(new He(z,H)));for(let z=0;z<9;z++)x.push([1.54+z*.1,.205,.13]);const S=new gt(7.41,Bc,370,Math.ceil(Bc*50)).rotateX(-Math.PI/2).translate(.402,0,0),w=S.attributes.position,D=S.attributes.uv,N=new Float32Array(w.count);for(let z=0;z<w.count;z++){const H=w.getX(z),K=w.getZ(z);w.setY(z,Rt(H,K)),D.setXY(z,H*.62,K*.62);let C=1;for(const[O,$,Y]of x){const F=((H-O)**2+(K-$)**2)/(Y*Y*1.35);F<6&&(C*=1-.62*Math.exp(-F))}N[z]=Math.max(C,.16)}S.computeVertexNormals(),S.setAttribute("color",new mt(Float32Array.from({length:w.count*3},(z,H)=>N[H/3|0]),3));const B=Nn(new Ot({map:c,normalMap:h,roughnessMap:u,normalScale:new de(.85,.85),vertexColors:!0}),{ground:{map:f,normal:d},shade:`
      for(int i=0;i<2;i++)occ*=1.-.6*gauss(length(vP.xz-uRocks[i])*2.5);
      occ*=1.-.5*gauss(length((vP.xz-uBoat.xz)*vec2(2.6,4.4)));`});s.add(Cr(new He(S,B)));const W=(z,H,K)=>Math.hypot(z-2.98,H+.22)>.33&&Math.hypot(z-2.31,H+.38)>.36&&!(z<2.42&&Math.abs(H-.205)<.2)&&x.slice(2,14).every(([C,O,$])=>Math.hypot(z-C,H-O)>$*K),G=o.map(z=>{const H=ys(z.geometry),K=H.attributes.normal;H.computeBoundingBox();const C=1/Math.max(1,H.boundingBox.max.y);H.scale(C,C,C);for(let O=0;O<K.count;O++)K.setXYZ(O,0,1,0);return{...z,geometry:H}});G[0].material.normalMap=null,Nn(Object.assign(G[0].material,{side:Ze,alphaTest:.4,metalness:0}),{leaf:!0,sway:.0014,shade:"occ=mix(.4,1.05,smoothstep(0.,.07,vP.y-sand(vP.xz)));"}),G[0].material.color.setRGB(1.25,1.5,.8);const X=G.map(()=>[]);for(let z=0;z<15e3;z++){const H=1.55+m()*2.3,K=-1.3+m()*1.9,C=Rt(H,K);if(C<-.19+m()*.12||!W(H,K,.62))continue;const O=.05+.06*m();X[Math.floor(m()*G.length)].push(Ms(H,C-.004,K,m()*6.3,O,O*(.8+.5*m()),O,(m()-.5)*.5))}G.forEach((z,H)=>s.add(ws(z.geometry,G[0].material,X[H],!1)));const A=a.map(z=>({...z,geometry:ys(z.geometry)})),U=A[0].material;Object.assign(U,{side:Ze,alphaTest:.4,transparent:!1,depthWrite:!0,metalness:0}),U.color.setRGB(1.3,1.45,1),Nn(U,{leaf:!0,sway:.003,shade:"occ=mix(.35,1.1,smoothstep(0.,.12,vP.y-sand(vP.xz)));"});const k=A.map(()=>[]);for(const[z,H,K,C]of[[0,3.44,-.29,.43],[1,2.98,-.78,.42],[0,2.36,-.74,.53],[2,2.92,.34,.42],[1,3.48,-.03,.44],[3,2.43,.29,.31],[3,3.18,.39,.45],[2,1.96,-.5,.54],[0,2.72,-.93,.55],[2,2.56,-.92,.49],[0,1.91,-.24,.49],[1,3.26,-.83,.48],[2,3.28,.28,.49]])k[z].push(Ms(H,Rt(H,K)-.012,K,m()*6.3,C));A.forEach((z,H)=>s.add(ws(z.geometry,U,k[H])));const te=r.map(z=>({...z,geometry:ys(z.geometry)})),ee=te[0].material;Object.assign(ee,{side:Ze,alphaTest:.35,transparent:!1,depthWrite:!0,metalness:0}),ee.color.setRGB(1.3,1.5,.9),Nn(ee,{leaf:!0,sway:.012});const le=te.map(()=>[]);for(const[z,H]of[[-2.18,-.93],[-1.48,.81],[-1.09,.92],[.88,-.96],[1.2,.98],[-.2,-1.12]])for(let K=0;K<7;K++){const C=z+(m()-.5)*.42,O=H+(m()-.5)*.3,$=Rt(C,O),Y=.12+.1*m();Math.hypot($,O)>hi(C)-.07||$>-.72||le[K%4].push(Ms(C,$-.01,O,m()*6.3,Y,Y*.8,Y))}te.forEach((z,H)=>s.add(ws(z.geometry,ee,le[H])));const[ce]=l;ys(ce.geometry),Nn(Object.assign(ce.material,{metalness:0})),s.add(ws(ce.geometry,ce.material,[[2.5,.47,.13,.7],[1.73,-.28,.09,2.6],[-.1,.12,.1,4],[3.2,.72,.08,1]].map(([z,H,K,C])=>Ms(z,Rt(z,H)-.006,H,C,K,K,K,.1))));const ge=new Ni;for(const[z,H,K]of[[-1.96,.81,.24],[-1.73,.85,.15],[-.73,.95,.27],[.89,.89,.19],[1.34,.92,.24],[1.46,.88,.14],[2.28,.99,.18],[-.12,-1.02,.19],[-.33,-1.08,.2]]){const C=Rt(z,H);if(Math.hypot(C,H)>hi(z)-.05)continue;const O=m()>.5?15239248:13127730,$=(Y,F,j,Z)=>{const ne=[Y[0]+Math.sin(F)*j,Y[1]+Math.cos(F)*j,Y[2]+(m()-.5)*j*.67];ge.rod(Y,ne,j*.138,O,j*.091,6),Z>0&&($(ne,F-.19-m()*.6,j*.74,Z-1),$(ne,F+.17+m()*.62,j*.73,Z-1))};$([z,C-.018,H],m()*.5-.25,K*.395,4)}const xe=[15299944,15443026,11038645,15126418,14243912];for(const[z,H,K,C]of[[-1.58,.92,.09,0],[-1.06,1.03,.085,2],[-.34,1.06,.095,1],[.62,1.01,.09,4],[1.62,.94,.085,3],[2.04,.88,.075,0]]){const O=Rt(z,H);if(Math.hypot(O,H)>hi(z)-.06)continue;const $=xe[C%xe.length],Y=xe[(C+3)%xe.length];for(let F=0;F<5;F++){const j=F*1.26+m()*.5,Z=K*(.25+.42*m()),ne=K*(.32+.22*m()),ue=z+Math.cos(j)*Z,pe=H+Math.sin(j)*Z;ge.add(new Ua(ne,1).scale(1.15,.72,1.05).translate(ue,Rt(ue,pe)+ne*.35,pe),$)}for(let F=0;F<6;F++){const j=F*1.05+m()*.4,Z=.25+m()*.38,ne=K*(.95+.65*m()),ue=[z+Math.cos(j)*K*.25,O-.01,H+Math.sin(j)*K*.25],pe=[ue[0]+Math.cos(j)*ne*Z,ue[1]+ne*.62,ue[2]+Math.sin(j)*ne*Z],P=[pe[0]+Math.cos(j+.3)*ne*.35,pe[1]+ne*.48,pe[2]+Math.sin(j+.3)*ne*.35];ge.rod(ue,pe,K*.16,$,K*.12,6),ge.rod(pe,P,K*.115,Y,K*.07,6),ge.add(new ht(K*.078,6,5).translate(...P),16768944)}}const ie=new I(0,1,0),he=new I,be=new on;for(const[z,H,K,C,O]of[[-.82,.96,.096,.4,15885884],[.18,1.04,.082,1.9,16035394],[1.06,.95,.092,3.1,15291710],[2.16,.76,.078,4.7,16102220]]){const $=Rt(z,H);if(Math.hypot($,H)>hi(z)-.05)continue;const Y=(Rt(z+.03,H)-Rt(z-.03,H))/.06,F=(Rt(z,H+.03)-Rt(z,H-.03))/.06;he.set(-Y,1,-F).normalize(),be.setFromUnitVectors(ie,he);const j=new Ie().compose(new I(z,$+.007,H),be.clone().multiply(new on().setFromAxisAngle(ie,C)),new I(1,1,1)),Z=new ht(K*.28,8,6).scale(1,.46,1).applyMatrix4(j);ge.add(Z,O);for(let ne=0;ne<5;ne++){const ue=ne*Math.PI*2/5,pe=new Cn(K*.22,K*.95,6).rotateZ(-Math.PI/2).scale(1,.38,1).translate(K*.44,0,0).rotateY(ue).applyMatrix4(j);ge.add(pe,O)}}const ae=[16774360,16170574,15759970];for(let z=0;z<110;z++){const H=1.68+m()*2.05,K=-1.18+m()*1.72;if(Rt(H,K)<-.13||!W(H,K,.75))continue;const O=ae[z%ae.length],$=2+Math.floor(m()*2);for(let Y=0;Y<$;Y++){const F=(m()-.5)*.055,j=(m()-.5)*.055,Z=H+F,ne=K+j,ue=Rt(Z,ne);ge.add(new Hr(.011+.005*m()).translate(Z,ue+.018+.015*m(),ne),O)}}return ge.build(s),Da.forEach((z,H)=>{const K=new kt,C=(H?e:t)[0].material.clone();C.color.setRGB(.82,.86,.86),Nn(C,{shade:"occ=mix(.4,1.,smoothstep(0.,.3,vP.y-sand(vP.xz)));"});for(let O=0;O<3;O++){const $=H?[0,5,4][O]:[11,9,7][O],Y=Cr(new He(g[$].geometry,C)),[F,j,Z,ne,ue]=H?[[0,0,.7,2.05,1.2],[-.16,.15,.42,2.3,3.4],[.19,-.13,.4,1.8,5]][O]:[[0,0,.7,2.15,.4],[.2,.13,.42,2,2.2],[-.18,-.12,.4,2.5,4.4]][O];Y.position.set(F,-1.16,j),Y.scale.set(Z*.86,Z*ne*.9,Z*.86),Y.rotation.y=ue,K.add(Y)}K.position.set(z.x,0,z.y),s.add(K)}),s}const su=new I,au=new on,ru=new ln,ou=new I;function Wn(s,e,t,n,i,a=i,r=i){return su.set(s,e,t),ru.set(0,n,0,"YXZ"),au.setFromEuler(ru),ou.set(i,a,r),new Ie().compose(su,au,ou)}function ub(s){s.updateMatrixWorld(!0);const e=new Map;for(const t of s.children){const n=[],i=t.matrixWorld.clone().invert(),a=new xn;if(t.traverse(o=>{if(!(o instanceof He))return;const l=new Ie().multiplyMatrices(i,o.matrixWorld),c=o.name.includes("fan"),h=t.name.startsWith("flag_"),u=o.geometry;if(u.computeBoundingBox(),u.boundingBox){const f=u.boundingBox.clone().applyMatrix4(l);a.union(f)}n.push({geometry:u,localMatrix:l,isFan:c,isWave:h})}),!n.length)continue;const r=a.getSize(new I);e.set(t.name,{parts:n,size:r,minY:a.min.y})}return e}function fb(s){const{parent:e,ground:t,kit:n,kitMat:i,fanMat:a,waveMat:r,plinthMat:o,windowMat:l,enhancePbr:c,addBeacon:h,addLampPost:u}=s,f=ub(n),d=en(442),m=[],x=new Map,g=[],p=[],_=[],b=(ae,z,H)=>{let K=x.get(ae);K||(K={mat:z,matrices:[]},x.set(ae,K)),K.matrices.push(H)};function v(ae,z,H,K,C=0,O={}){const $=f.get(ae);if(!$)return null;const Y=O.sy??K,j=(O.yFixed??t(z,H))+(O.yOffset??0),Z=Wn(z,j-$.minY*Y,H,C,K,Y,K);for(const ue of $.parts){const pe=new Ie().multiplyMatrices(Z,ue.localMatrix),P=ue.isFan?a:ue.isWave?r:i;b(ue.geometry,P,pe)}if(O.plinth!==!1){const ue=O.plinthPad??1.04,pe=O.plinthDepth??4.6,P=Math.max($.size.x*K*ue,1),T=Math.max($.size.z*K*ue,1);g.push(Wn(z,j-pe*.5+.14,H,C,P,pe,T))}if(O.windows)for(const[ue,pe,P,T,V]of O.windows){const se=Wn(ue,pe,P,0,T,V,.08);p.push(new Ie().multiplyMatrices(Z,se))}const ne=O.footprint??Math.max($.size.x,$.size.z)*K*.52;return ne>0&&m.push({x:z,z:H,r:ne}),{x:z,y:j,z:H,topY:j+($.size.y-$.minY)*Y}}function M(ae,z,H,K,C,O,$,Y,F=0){for(const j of C)for(let Z=0;Z<O;Z++){const ne=F+Z*Math.PI*2/O,ue=ae+Math.sin(ne)*K,pe=H+Math.cos(ne)*K;p.push(Wn(ue,z+j,pe,ne,$,Y,.09))}}const y=Math.max(t(6,-103),15);g.push(Wn(6,y-4.4,-103.2,.15,13.8,9.2,12.8)),g.push(Wn(6,y-6.8,-103.2,.45,16.5,9.6,15.2));const R=v("building_castle_blue",6.4,-103.6,2.65,.16,{yFixed:y+.15,plinthPad:1.08,plinthDepth:7.5,footprint:4.5});R&&(M(6.4,y+.2,-103.6,2.58,[2.1,4.3,6.6],6,.42,.68,.2),h({x:6.4,y:R.topY+.5,z:-103.6,size:7.5,pulse:!0,color:[1,.78,.42]}),v("flag_blue",4.1,-100.8,3.2,.2,{yFixed:y+5.6,plinth:!1,footprint:0}),v("flag_yellow",8.9,-101.2,3,-.3,{yFixed:y+5.2,plinth:!1,footprint:0}));const E=y-.55,S=v("building_church_blue",-.4,-101.2,3.35,.35,{yFixed:E,plinthPad:1.12,plinthDepth:7.5,footprint:3.4});S&&(M(-.4,E,-101.2,1.82,[1.6,3],4,.46,.85,.35),h({x:-.4,y:S.topY+.3,z:-101.2,size:4.6,color:[1,.74,.36]}));const w=[["building_tower_B_blue",12.2,-101.4,2.75,-.3,y-1.1],["building_tower_A_blue",1.8,-108.6,2.55,2.6,y-.9],["building_tower_B_blue",11.2,-108.4,2.65,-2.5,y-1.3],["building_tower_A_blue",5.8,-97.6,2.3,.1,y-2.3],["building_tower_A_red",-5.4,-104.2,2.45,.8,t(-5.4,-104.2)+.2]];for(const[ae,z,H,K,C,O]of w){const $=v(ae,z,H,K,C,{yFixed:O,plinthPad:1.1,plinthDepth:7,footprint:2.3});$&&(M(z,O,H,.95*K*.55,[K*.85,K*1.48],4,.32,.52,C),h({x:z,y:$.topY-.4,z:H,size:3.2,color:[1,.68,.32]}))}const D=18;for(let ae=0;ae<D;ae++){const z=ae/D*Math.PI*2,H=6+Math.sin(z)*10.6,K=-102.8+Math.cos(z)*9.4;if(Kt(H,K)>-4)continue;const C=Math.abs(Math.sin(z))<.22&&Math.cos(z)>.8,O=z,$=C?"wall_straight_gate":"wall_straight",Y=t(H,K);v($,H,K,2.05,O,{yFixed:Y-.15,plinthPad:.96,plinthDepth:5.5,footprint:1.8}),C&&(u({x:H-1.5,y:Y+.2,z:K+1,height:1.5}),u({x:H+1.5,y:Y+.2,z:K+1,height:1.5}))}const N=v("building_windmill_red",-14.8,-89.8,3,.52,{yOffset:.25,plinthPad:1.12,plinthDepth:5.5,footprint:2.9});N&&(M(-14.8,N.y,-89.8,1.48,[1.2,2.1],4,.34,.46,.52),u({x:-12.6,y:t(-12.6,-88),z:-88,height:1.3}));const B=v("building_windmill_blue",22.8,-91.8,2.9,-.48,{yOffset:.25,plinthPad:1.12,plinthDepth:5.5,footprint:2.9});B&&(M(22.8,B.y,-91.8,1.44,[1.2,2.1],4,.34,.46,-.48),u({x:20.6,y:t(20.6,-89.8),z:-89.8,height:1.3}));const W=v("building_tower_A_blue",40.2,-91.6,2.7,-.4,{yOffset:.15,plinthPad:1.15,plinthDepth:6.5,footprint:2.4});W&&(M(40.2,W.y,-91.6,1.02,[2.2,3.6],4,.26,.42,-.4),h({x:40.2,y:W.topY+.1,z:-91.6,size:4.5,pulse:!0,color:[1,.72,.34]}),v("flag_blue",40.2,-91.6,2.8,-.2,{yFixed:W.topY-.1,plinth:!1,footprint:0})),v("building_bridge_A",33.8,-93.6,2.45,1.25,{yOffset:.2,plinth:!1,footprint:2.4});const G=v("building_tower_B_red",10.6,-71.2,2.55,-.22,{yOffset:.25,plinthPad:1.15,plinthDepth:5.5,footprint:2.5});G&&(M(10.6,G.y,-71.2,1.02,[1.85,3.35],4,.28,.48,-.22),h({x:10.6,y:G.topY+.15,z:-71.2,size:5.8,pulse:!0,color:[1,.72,.34]}),v("flag_red",10.6,-71.2,2.6,.1,{yFixed:G.topY-.1,plinth:!1,footprint:0}));const X=v("building_tower_A_red",-7.2,-73.4,2.25,.32,{yOffset:.2,plinthPad:1.12,plinthDepth:5.2,footprint:2.2});X&&(M(-7.2,X.y,-73.4,.9,[1.8,3.1],4,.24,.42,.32),h({x:-7.2,y:X.topY+.1,z:-73.4,size:3.4,color:[1,.68,.3]}));const A=v("building_tavern_red",-2.4,-71.6,2.45,.26,{yOffset:.08,plinthPad:1.06,plinthDepth:4.5,footprint:2.6});A&&M(-2.4,A.y,-71.6,1.56,[.95,1.85],4,.38,.46,.26);const U=v("building_market_red",6.8,-72.8,2.25,-.25,{yOffset:.08,plinthPad:1.04,plinthDepth:4.5,footprint:2.5});U&&M(6.8,U.y,-72.8,1.55,[.9],2,.34,.4,-.25),v("building_blacksmith_red",-10.8,-77.6,2.35,.45,{yOffset:.1,plinthPad:1.06,plinthDepth:4.8,footprint:2.4}),v("building_well_blue",3,-73.2,1.85,.2,{yOffset:.05,plinth:!1,footprint:1.2}),m.push({x:-14.2,z:-83.2,r:2.8}),m.push({x:-14.4,z:-79.2,r:2.8}),m.push({x:-14.6,z:-75.4,r:2.8});const k=16.5,te=-71.8,ee=mb(e,t,k,te,o,c,h,u);m.push({x:k,z:te,r:3.9});const le=t(3,-78.2);v("wall_straight_gate",3,-78.2,2.25,.03,{yFixed:le-.1,plinthPad:.96,plinthDepth:4.8,footprint:2}),u({x:1.3,y:t(1.3,-77.1),z:-77.1,height:1.4}),u({x:4.7,y:t(4.7,-77.1),z:-77.1,height:1.4});const ce=[[-1.4,-77.6,.18],[-5.8,-76.5,.35],[-10.2,-74.6,.52],[7.4,-77.6,-.16],[11.6,-76.2,-.34],[20.2,-74.8,-.52]];for(const[ae,z,H]of ce)Kt(ae,z)>-2.5||v("wall_straight",ae,z,2.15,H,{yOffset:-.15,plinthPad:.94,plinthDepth:5,footprint:1.6});const ge=[["barrel",1.45,-67.6,2.2,.3],["barrel",1.75,-68.1,2,1.1],["crate_A_big",4.45,-67.8,2.2,-.2],["crate_A_big",4.75,-68.4,1.9,.5],["tent",6.1,-69.5,2.3,-.45],["barrel",-.4,-69.2,2.1,.8],["flag_red",1.25,-67.2,2.5,.1],["flag_blue",4.75,-67.2,2.5,-.1]];for(const[ae,z,H,K,C]of ge)v(ae,z,H,K,C,{yOffset:.04,plinth:!1,footprint:.55});g.push(Wn(3,-1.08,-68.1,0,5.4,2.55,2.8));for(let ae=-67.2;ae>=-93;ae-=.72){const z=3+Math.sin((ae+67.2)*.14)*1.15;if(Kt(z,ae)>-1.4)continue;const H=t(z,ae);_.push(Wn(z,H-.18,ae,0,2.15,.55,.82)),(Math.abs(ae+69.5)<.4||Math.abs(ae+75)<.4||Math.abs(ae+83)<.4||Math.abs(ae+89)<.4)&&(u({x:z-1.35,y:H+.08,z:ae,height:1.25}),u({x:z+1.35,y:H+.08,z:ae,height:1.25}))}const xe=["building_home_A_red","building_home_B_red","building_home_A_blue","building_home_B_blue","building_home_A_yellow","building_home_B_yellow"],ie=[["building_tavern_blue",12.6,-83.8,2.35,-.35],["building_market_blue",-6.8,-83.2,2.25,.35],["building_tavern_red",19.2,-84.2,2.25,-.55],["building_blacksmith_red",-17.4,-97.2,2.2,.85],["building_tower_A_red",-23.2,-92,2.35,.9],["building_tower_A_blue",26.5,-101.8,2.35,-1],["building_tavern_blue",-4.2,-118.4,2.35,Math.PI-.2],["building_market_red",14.5,-116.5,2.25,Math.PI+.3],["building_tower_B_red",4.8,-123.5,2.45,Math.PI]];for(const[ae,z,H,K,C]of ie){if(Kt(z,H)>-3.5)continue;const O=v(ae,z,H,K,C,{yOffset:.1,plinthPad:1.08,plinthDepth:5.5,footprint:2.5});O&&M(z,O.y,H,1.38,[1,1.9],4,.32,.42,C)}const he=[{rx:14.5,rz:13,count:16,scaleMin:2.2,scaleMax:2.65},{rx:19.8,rz:17.8,count:22,scaleMin:2.15,scaleMax:2.6},{rx:25.5,rz:22,count:24,scaleMin:2.05,scaleMax:2.5}];let be=0;for(const ae of he)for(let z=0;z<ae.count;z++){const H=z/ae.count*Math.PI*2+(d()-.5)*.14,K=.88+d()*.24,C=5.5+Math.sin(H)*ae.rx*K,O=-101.5+Math.cos(H)*ae.rz*K;if(Kt(C,O)>-4.2||Math.abs(C-3)<3.4&&O>-93.5||m.some(Z=>Math.hypot(Z.x-C,Z.z-O)<Z.r+2.35))continue;const $=xe[be++%xe.length],Y=ae.scaleMin+d()*(ae.scaleMax-ae.scaleMin),F=Math.atan2(C-5.5,O+101.5)+(d()-.5)*.45,j=v($,C,O,Y,F,{yOffset:.08,plinthPad:1.06,plinthDepth:5.5,footprint:2.15});j&&(M(C,j.y,O,.84*(Y/2.3),[.92,1.62],3,.24,.34,F),be%4===0&&u({x:C+Math.sin(F)*1.9,y:t(C+Math.sin(F)*1.9,O+Math.cos(F)*1.9),z:O+Math.cos(F)*1.9,height:1.15}))}for(let ae=0;ae<65;ae++){const z=-30+d()*68,H=-128+d()*54,K=-Kt(z,H);if(K<4.5||K>20||Math.hypot(z-6,H+103)<13.5||Math.abs(z-3)<3.6&&H>-94||m.some(F=>Math.hypot(F.x-z,F.z-H)<F.r+2.5))continue;const C=xe[be++%xe.length],O=2+d()*.55,$=Math.atan2(z-5.5,H+101.5)+(d()-.5)*.55,Y=v(C,z,H,O,$,{yOffset:.08,plinthPad:1.06,plinthDepth:5.2,footprint:2.05});Y&&be%2===0&&M(z,Y.y,H,.98*(O/2.3),[.95],2,.28,.36,$)}for(const[ae,{mat:z,matrices:H}]of x){if(!H.length)continue;const K=new wt(ae,z,H.length);K.castShadow=!1,K.receiveShadow=!1,K.frustumCulled=!1,H.forEach((C,O)=>K.setMatrixAt(O,C)),K.instanceMatrix.needsUpdate=!0,e.add(K)}if(g.length){const ae=new Gt(1,1,1),z=new wt(ae,o,g.length);z.castShadow=!1,z.receiveShadow=!1,z.frustumCulled=!1,g.forEach((H,K)=>z.setMatrixAt(K,H)),z.instanceMatrix.needsUpdate=!0,e.add(z)}if(_.length){const ae=new Gt(1,1,1),z=new wt(ae,o,_.length);z.castShadow=!1,z.receiveShadow=!1,z.frustumCulled=!1,_.forEach((H,K)=>z.setMatrixAt(K,H)),z.instanceMatrix.needsUpdate=!0,e.add(z)}if(p.length){const ae=new Gt(1,1,1),z=new wt(ae,l,p.length);z.castShadow=!1,z.receiveShadow=!1,z.frustumCulled=!1,p.forEach((H,K)=>z.setMatrixAt(K,H)),z.instanceMatrix.needsUpdate=!0,e.add(z)}return gb(e,t,k,ee,te,c),m}function st(s,e){const t=s.index?s.toNonIndexed():s.clone();t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals();const n=t.attributes.position.count,i=new Ne(e),a=new Float32Array(n*3);for(let r=0;r<n;r++)a[r*3]=i.r,a[r*3+1]=i.g,a[r*3+2]=i.b;return t.setAttribute("color",new mt(a,3)),t}function db(s,e,t,n,i){const a=new Ne(n),r=new Ne(i),o=[],l=[];for(let h=0;h<t;h++){const u=h/t*Math.PI*2,f=(h+1)/t*Math.PI*2,d=h%2===0?a:r;o.push(0,e,0,Math.cos(f)*s,0,Math.sin(f)*s,Math.cos(u)*s,0,Math.sin(u)*s);for(let m=0;m<3;m++)l.push(d.r,d.g,d.b);o.push(0,.04,0,Math.cos(u)*s,.04,Math.sin(u)*s,Math.cos(f)*s,.04,Math.sin(f)*s);for(let m=0;m<3;m++)l.push(.92,.86,.74)}const c=new ot;return c.setAttribute("position",new Ge(o,3)),c.setAttribute("color",new Ge(l,3)),c.computeVertexNormals(),c}function pb(){const s=[];s.push(st(new ht(1,10,8).scale(.16,.17,.42),15919835)),s.push(st(new ht(.165,8,6).translate(0,.03,.28),15919835)),s.push(st(new ht(.16,8,6).translate(0,.02,-.27),15919835)),s.push(st(new Ye(.085,.13,.38,8).rotateX(.42).translate(0,.25,.34),15919835)),s.push(st(new ht(.105,8,6).scale(.88,.92,1.35).rotateX(.32).translate(0,.41,.47),15919835)),s.push(st(new Cn(.026,.09,5).rotateX(-.15).translate(-.045,.51,.41),15919835)),s.push(st(new Cn(.026,.09,5).rotateX(-.15).translate(.045,.51,.41),15919835)),s.push(st(new Gt(.048,.32,.14).rotateX(.48).translate(0,.3,.26),13212760)),s.push(st(new Ye(.032,.068,.42,6).rotateX(-.55).translate(0,-.08,-.49),13212760)),s.push(st(new ht(1,10,6).scale(.185,.13,.22).translate(0,.09,0),9516347)),s.push(st(new Ft(.16,.018,5,12).rotateX(Math.PI/2).translate(0,.05,0),14464092));for(const r of[-1,1]){const o=r*.085;s.push(st(new Ye(.042,.032,.28,6).rotateX(-.55).translate(o,-.14,.32),15919835)),s.push(st(new Ye(.03,.024,.22,6).rotateX(.45).translate(o,-.28,.36),6047286)),s.push(st(new Ye(.046,.032,.32,6).rotateX(.42).translate(o,-.17,-.32),15919835)),s.push(st(new Ye(.03,.024,.24,6).rotateX(.12).translate(o,-.38,-.4),6047286))}return Ut(s)}function mb(s,e,t,n,i,a,r,o){const c=Math.max(e(t,n)+.32,3.35),h=c+4.4,u=new He(new Ye(3.08,3.55,h,24),i);u.position.set(t,c-h*.5+.02,n),u.castShadow=!1,u.receiveShadow=!1,s.add(u);const f=[st(new Ye(3.22,3.14,.22,24).translate(0,.02,0),14274234),st(new Ft(3.16,.06,6,28).rotateX(Math.PI/2).translate(0,.13,0),12950354)];for(let N=0;N<14;N++){const B=N/14*Math.PI*2;if(Math.cos(B)<-.55&&Math.abs(Math.sin(B))<.65)continue;const W=Math.cos(B)*2.98,G=Math.sin(B)*2.98;f.push(st(new Ye(.055,.07,.56,6).translate(W,.38,G),13944752)),f.push(st(new ht(.075,6,5).translate(W,.69,G),13608025))}const d=a(new Ot({vertexColors:!0,roughness:.72,metalness:.12}),{wet:!1}),m=new He(Ut(f),d);m.position.set(t,c,n),m.castShadow=!1,m.receiveShadow=!1,s.add(m);const x=new kt;x.position.set(t,c+.12,n),s.add(x);const g=[st(new Ye(2.68,2.74,.14,28).translate(0,.07,0),7292460),st(new Ye(2.5,2.55,.2,28).translate(0,.24,0),10052928),st(new Ft(2.52,.045,6,28).rotateX(Math.PI/2).translate(0,.34,0),13739091),st(new Ye(.84,.96,.26,16).translate(0,.44,0),14273458),st(new Ye(.56,.66,2.48,16).translate(0,1.78,0),15327178),st(new Ye(.76,.58,.28,16).translate(0,2.92,0),13607506),db(2.76,1.92,16,15722195,9252919).translate(0,3.04,0),st(new Ye(2.76,2.78,.28,24,1,!0).translate(0,2.92,0),9121590),st(new Ft(2.76,.055,6,28).rotateX(Math.PI/2).translate(0,3.05,0),14265947),st(new Ft(2.77,.045,6,28).rotateX(Math.PI/2).translate(0,2.78,0),14265947),st(new Ye(.28,.46,.34,12).translate(0,5.02,0),14002260),st(new ht(.22,10,8).translate(0,5.3,0),15122025),st(new Cn(.08,.56,8).translate(0,5.68,0),15122025)];for(let N=0;N<8;N++){const B=N/8*Math.PI*2,W=Math.cos(B),G=Math.sin(B);g.push(st(new Gt(.08,2.25,.08).rotateY(-B).translate(W*.62,1.75,G*.62),9384762)),g.push(st(new Ye(.048,.058,2.66,8).translate(W*2.28,1.66,G*2.28),14068310)),g.push(st(new Ye(.028,.028,2.72,6).translate(W*1.6,1.68,G*1.6),14859374))}const p=a(new Ot({vertexColors:!0,roughness:.62,metalness:.14,side:Ze}),{wet:!1,carousel:{speed:.44,warmLit:!0}}),_=new He(Ut(g),p);_.castShadow=!1,_.receiveShadow=!1,_.frustumCulled=!1,x.add(_);const b=pb(),v=a(new Ot({vertexColors:!0,roughness:.56,metalness:.06}),{wet:!1,carousel:{speed:.44,bob:!0,warmLit:!0}}),M=8,y=new wt(b,v,M);y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1;const R=[16777215,16445148,16180968,15660022];for(let N=0;N<M;N++){const B=N/M*Math.PI*2;y.setMatrixAt(N,Wn(Math.cos(B)*1.6,1.32,Math.sin(B)*1.6,-B,1.08,1.08,1.08)),y.setColorAt(N,new Ne(R[N%R.length]))}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),x.add(y);const E=24,S=new ht(.068,6,5),w=Ke(`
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
    }`),D=new wt(S,w,E);D.castShadow=!1,D.receiveShadow=!1,D.frustumCulled=!1;for(let N=0;N<E;N++){const B=N/E*Math.PI*2;D.setMatrixAt(N,Wn(Math.cos(B)*2.79,2.79,Math.sin(B)*2.79,0,1))}return D.instanceMatrix.needsUpdate=!0,x.add(D),r({x:t,y:c+2.35,z:n,size:6.4,color:[1,.74,.34]}),r({x:t,y:c+5.75,z:n,size:3.4,color:[1,.8,.44]}),o({x:t-2.95,y:c+.08,z:n+1.05,height:1.35}),o({x:t-2.95,y:c+.08,z:n-1.05,height:1.35}),c}function gb(s,e,t,n,i,a){const r=[{ax:-.5,ay:e(-.5,-68.8)+2.55,az:-68.8,bx:6.5,by:e(6.5,-69)+2.55,bz:-69,poleA:!0,poleB:!0},{ax:-1.6,ay:e(-1.6,-71.5)+2.75,az:-71.5,bx:1.4,by:e(1.4,-77.6)+3.05,bz:-77.6,poleA:!0,poleB:!1},{ax:4.6,ay:e(4.6,-77.6)+3.05,az:-77.6,bx:9.2,by:e(9.2,-71.8)+2.95,bz:-71.8,poleA:!1,poleB:!0},{ax:11.4,ay:e(11.4,-71.4)+3.05,az:-71.4,bx:t-2.65,by:n+2.65,bz:i+.35,poleA:!1,poleB:!0},{ax:-4.2,ay:e(-4.2,-82.2)+2.85,az:-82.2,bx:9.8,by:e(9.8,-82.8)+2.85,bz:-82.8,poleA:!0,poleB:!0}],o=[11027003,14796166,4091266,13141628].map(p=>new Ne(p)),l=[],c=[],h=[],u=[],f=(p,_,b)=>{const v=e(p,b),M=Math.max(1.2,_-v+.65);u.push(st(new Ye(.042,.058,M,6).translate(p,_-M*.5,b),6046255)),u.push(st(new ht(.068,6,5).translate(p,_+.04,b),13608025))};let d=0;for(const p of r){p.poleA&&f(p.ax,p.ay,p.az),p.poleB&&f(p.bx,p.by,p.bz);const _=new I(p.ax,p.ay,p.az),b=new I(p.bx,p.by,p.bz),v=_.distanceTo(b),M=Math.min(1.35,v*.105),y=[],R=16;for(let w=0;w<=R;w++){const D=w/R,N=new I().lerpVectors(_,b,D);N.y-=4*M*D*(1-D),y.push(N)}const E=new di(y);u.push(st(new Ii(E,18,.018,5,!1),4929836));const S=Math.max(6,Math.floor(v/.54));for(let w=0;w<S;w++){const D=(w+.16)/S,N=(w+.84)/S,B=(D+N)*.5,W=E.getPoint(D),G=E.getPoint(N),X=E.getPoint(B),A=.44+w%2*.06,U=new I(X.x,X.y-A,X.z),k=o[d++%o.length];l.push(W.x,W.y,W.z,G.x,G.y,G.z,U.x,U.y,U.z),c.push(k.r,k.g,k.b,k.r,k.g,k.b,k.r*.92,k.g*.92,k.b*.92),h.push(0,0,1)}}if(u.length){const p=a(new Ot({vertexColors:!0,roughness:.86,metalness:.05}),{wet:!1}),_=new He(Ut(u),p);_.castShadow=!1,_.receiveShadow=!1,s.add(_)}const m=new ot;m.setAttribute("position",new Ge(l,3)),m.setAttribute("color",new Ge(c,3)),m.setAttribute("aFlutter",new Ge(h,1)),m.computeVertexNormals();const x=a(new Ot({vertexColors:!0,roughness:.82,metalness:0,side:Ze}),{wet:!1,bunting:!0}),g=new He(m,x);g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,s.add(g)}const vb=new mf().setMeshoptDecoder(xf),xb=new ll;function Wt(s,e={}){const{kit:t=!1,masonry:n=!1,spin:i=!1,wave:a=!1,leaf:r=!1,canopy:o=!1,blossomTint:l,wet:c=!0,terrain:h,carousel:u,bunting:f=!1,balloon:d}=e;s.onBeforeCompile=p=>{Object.assign(p.uniforms,Se),h&&Object.assign(p.uniforms,{uMossMap:{value:h.mossMap},uMossNormal:{value:h.mossNormal}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vP, vN, vW;
        uniform vec2 uTravel;
        uniform float uTime, uWind;
        ${f?"attribute float aFlutter;":""}
        ${d?"varying float vBalloonY;":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${i?`float spinA = uTime * (1.05 + 1.35 * uWind) + float(gl_InstanceID) * 1.9;
               float sc = cos(spinA), ss = sin(spinA);
               objectNormal.xy = mat2(sc, -ss, ss, sc) * objectNormal.xy;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${i?"transformed.xy = mat2(sc, -ss, ss, sc) * transformed.xy;":""}
        ${a?`float flutter = smoothstep(0.02, 0.24, abs(transformed.z) + abs(transformed.x));
               float ph = uTime * (4.2 + 3.8 * uWind) + float(gl_InstanceID) * 2.3 + transformed.y * 14.;
               transformed.x += flutter * (0.024 + 0.032 * uWind) * sin(ph);`:""}
        ${f?`float bPh = uTime * (3.4 + 3.2 * uWind) + transformed.x * 1.15 + transformed.z * 0.95;
               float bAmp = aFlutter * (0.065 + 0.085 * uWind);
               transformed.x += bAmp * sin(bPh);
               transformed.z += bAmp * 0.75 * cos(bPh * 0.85 + 0.6);`:""}`).replace("#include <project_vertex>",`vec4 placed = vec4(transformed, 1.);
        vec3 worldNorm = objectNormal;
        #ifdef USE_INSTANCING
          placed = instanceMatrix * placed;
          worldNorm = mat3(instanceMatrix) * worldNorm;
        #endif
        ${u?`${u.bob?"placed.y += 0.22 * sin(uTime * 2.2 + float(gl_InstanceID) * 1.5708);":""}
              float cAng = uTime * ${u.speed.toFixed(4)};
              float cc = cos(cAng), cs = sin(cAng);
              placed.xz = mat2(cc, -cs, cs, cc) * placed.xz;
              worldNorm.xz = mat2(cc, -cs, cs, cc) * worldNorm.xz;`:""}
        ${d?`vBalloonY = position.y;
              float bAng = uTime * ${d.speed.toFixed(4)} + ${d.phase.toFixed(4)};
              float bSway = (0.035 + 0.055 * uWind) * sin(uTime * 0.85 + ${d.phase.toFixed(4)});
              float bc = cos(bSway), bs = sin(bSway);
              placed.xy = mat2(bc, -bs, bs, bc) * placed.xy;
              worldNorm.xy = mat2(bc, -bs, bs, bc) * worldNorm.xy;
              placed.xyz += vec3(
                ${d.cx.toFixed(3)} + cos(bAng) * ${d.rx.toFixed(3)},
                ${d.cy.toFixed(3)} + sin(uTime * 0.52 + ${(d.phase*1.7).toFixed(3)}) * ${d.bob.toFixed(3)},
                ${d.cz.toFixed(3)} + sin(bAng) * ${d.rz.toFixed(3)}
              );`:""}
        placed = modelMatrix * placed;
        vN = normalize(mat3(modelMatrix) * worldNorm);
        vP = vec3(placed.x + uTravel.x, placed.y, placed.z + uTravel.y);
        ${r?`float gust = 0.055 * (0.35 + 1.8 * uWind);
               placed.x += gust * sin(uTime * 1.45 + vP.x * 0.45 + vP.z * 0.37) * smoothstep(0.0, 1.2, transformed.y);
               placed.z += 0.6 * gust * cos(uTime * 1.25 + vP.z * 0.51 + vP.x * 0.29) * smoothstep(0.0, 1.2, transformed.y);`:""}
        vW = placed.xyz;
        vec4 mvPosition = viewMatrix * placed;
        gl_Position = projectionMatrix * mvPosition;`);let _=p.fragmentShader.replace("#include <common>",`#include <common>
        ${Ur}
        uniform vec2 uTravel;
        ${h?`uniform sampler2D uMossMap, uMossNormal;
 float vMossMix, vRockMix;`:""}
        ${d?"varying float vBalloonY;":""}`).replace("#include <map_fragment>",h?`
            vec2 wp = vP.xz * 0.095;
            float n1 = fb(wp * 0.72) - 0.5;
            float n2 = fb(wp * 2.4 + 0.37) - 0.5;
            float nMeadow = fb(wp * 0.42 + 0.19);
            float upY = sat(normalize(vN).y);
            float sandMask = smoothstep(0.55, -0.75, vP.y + 0.38 * n1) * smoothstep(0.68, 0.90, upY);
            // Soft painterly cliff-to-meadow slope blend (no harsh dark-vs-green cut)
            vMossMix = smoothstep(0.46, 0.88, upY + 0.18 * n1) * smoothstep(-0.35, 1.55, vP.y + 0.50 * n1) * (1. - sandMask);
            vRockMix = 1. - max(vMossMix, sandMask);
            vec3 sandCol = texture2D(map, vMapUv).rgb * vec3(1.48, 1.32, 1.04);
            vec3 meadowA = vec3(0.74, 0.88, 0.58);
            vec3 meadowB = vec3(0.88, 0.92, 0.64);
            vec3 mossCol = texture2D(uMossMap, vMapUv * 1.25).rgb * mix(meadowA, meadowB, smoothstep(0.32, 0.72, nMeadow));
            vec3 rockBase = texture2D(uMossMap, vMapUv * 0.85).rgb;
            vec3 cliffCol = mix(vec3(0.24, 0.22, 0.20), vec3(0.44, 0.40, 0.34), sat(0.50 + 0.85 * n1 + 0.45 * n2));
            cliffCol *= 0.78 + 0.45 * rockBase.g;
            cliffCol *= 0.86 + 0.28 * fb(vec2(vP.x + vP.z, vP.y * 1.25) * 0.24);
            // Subtle warm coastal lichen transition belt between sheer cliff & grassy slope
            float lichenBand = smoothstep(0.36, 0.62, upY + 0.14 * n1) * (1.0 - vMossMix) * smoothstep(0.2, 2.5, vP.y);
            cliffCol = mix(cliffCol, vec3(0.42, 0.44, 0.33), lichenBand * 0.38);
            vec3 landCol = mix(cliffCol, mossCol, vMossMix);
            landCol = mix(landCol, sandCol, sandMask);
            diffuseColor.rgb *= landCol;`:n?`
              #include <map_fragment>
              // Procedural medieval ashlar masonry courses & cliffside moss weathering.
              vec2 wallUv = abs(vN.y) > 0.7 ? vP.xz : vec2(vP.x + vP.z, vP.y);
              float row = floor(wallUv.y * 2.2);
              float colB = floor(wallUv.x * 1.15 + mod(row, 2.0) * 0.5);
              float mortarY = smoothstep(0.05, 0.13, fract(wallUv.y * 2.2)) * smoothstep(0.05, 0.13, 1.0 - fract(wallUv.y * 2.2));
              float mortarX = smoothstep(0.04, 0.11, fract(wallUv.x * 1.15 + mod(row, 2.0) * 0.5));
              float blockVar = 0.84 + 0.30 * grain(vec2(colB, row) * 0.073);
              float stoneGrain = 0.86 + 0.28 * fb(wallUv * 0.65);
              float mossPatch = smoothstep(0.58, 0.86, fb(wallUv * 0.28 + 0.2) + 0.15 * sat(vN.y));
              diffuseColor.rgb *= blockVar * stoneGrain * mix(0.66, 1.0, mortarY * mortarX);
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.30, 0.18), mossPatch * 0.35);`:t?`
              #include <map_fragment>
              // Harmonize stylized atlas tones with realistic ocean & Poly Haven rock PBR:
              // gently soften primary roofs & warm limestone stucco for a storybook feel.
              float luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
              diffuseColor.rgb = mix(vec3(luma), diffuseColor.rgb, 0.72) * mix(vec3(1.0), vec3(1.03, 1.00, 0.94), uDay);
              vec2 grainUv = (abs(vN.y) > 0.7 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * 0.38;
              float micro = 0.88 + 0.24 * fb(grainUv) + 0.09 * (grain(grainUv * 0.45) - 0.5);
              diffuseColor.rgb *= micro * mix(0.88, 1.0, smoothstep(-0.5, 4.0, vP.y));`:l?`
              #include <map_fragment>
              // Preserve photogrammetry leaf detail & alpha while shifting hue to fairytale sakura/gold.
              float leafLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
              float leafVar = 0.86 + 0.28 * fb(vP.xz * 0.45 + vP.y * 0.22);
              diffuseColor.rgb = vec3(leafLuma * 1.48) * vec3(${l[0].toFixed(3)}, ${l[1].toFixed(3)}, ${l[2].toFixed(3)}) * leafVar;`:o?`
              #include <map_fragment>
              // Dappled painterly foliage stipple so distant storybook crowns never look like smooth clay.
              float dapple = 0.78 + 0.36 * fb(vP.xz * 1.45 + vP.y * 0.95) + 0.14 * (grain(vP.xz * 0.85 + vP.y * 0.65) - 0.5);
              diffuseColor.rgb *= dapple;`:"#include <map_fragment>").replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${c?`float wetLine = smoothstep(0.15, -1.05, vW.y + 0.22 * (fb(vP.xz * 0.35) - 0.5));
               diffuseColor.rgb *= mix(1.0, 0.52, wetLine);
               roughnessFactor = mix(roughnessFactor, 0.20, wetLine * 0.82);`:""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // Calibrate exposure across sunny noon, golden dusk, deep night and storms.
        float stormDim = 1.0 - 0.34 * rainCover() - 0.18 * tempest();
        float dayTrim = mix(1.0, 0.76, uDay);
        float nightFloor = mix(1.0, 0.52, uNight);
        reflectedLight.directDiffuse *= stormDim * dayTrim * nightFloor;
        reflectedLight.indirectDiffuse *= stormDim * mix(0.95, 0.72, uDay) * mix(1.0, 0.56, uNight);
        reflectedLight.directSpecular *= stormDim * mix(1.0, 0.65, uDay);
        reflectedLight.indirectSpecular *= stormDim * 0.62;
        ${r?`#if NUM_DIR_LIGHTS > 0
                 reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.0, 0.48) * 0.22 *
                   directionalLights[0].color * sat(-dot(normal, directionalLights[0].direction)) * stormDim;
               #endif`:""}
        ${t?`// Warm ambient hearth bounce across lower castle/town walls at dusk & night.
               float townHeight = smoothstep(-0.5, 22.0, vW.y);
               reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.42, 0.21, 0.06) * uLight * (0.28 + 0.18 * (1.0 - townHeight));`:""}
        ${u?.warmLit?`// Warm golden interior fairy-light glow beneath the carousel canopy at dusk & night.
               reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.78, 0.46, 0.16) * uLight * (0.42 + 0.38 * uNight);`:""}
        ${d?.lit?`// Internal propane burner warm orange glow illuminating the balloon silk at dusk & night.
               float burnerMask = smoothstep(3.15, -0.35, vBalloonY);
               float flicker = 0.80 + 0.20 * sin(uTime * 4.4 + ${(d.phase*3.1).toFixed(3)}) * cos(uTime * 2.1 + 0.7);
               float duskGlow = uLight * (1.0 - 0.82 * uDay) * (0.85 + 0.45 * uNight);
               reflectedLight.indirectDiffuse += mix(vec3(1.18, 0.56, 0.16), diffuseColor.rgb * vec3(1.25, 0.72, 0.28), 0.45) * burnerMask * flicker * duskGlow * 1.35;`:""}`).replace("#include <fog_fragment>",`vec3 viewDir = normalize(vW - cameraPosition);
        float dist = length(vW - cameraPosition);
        // Atmospheric perspective silhouette at long range, keeping the citadel readable in twilight & mist.
        float farT = smoothstep(75.0, 240.0, dist);
        vec3 sil = lighting(vec3(0.088, 0.138, 0.205), vec3(0.155, 0.31, 0.42), vec3(0.018, 0.044, 0.082));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, sil, farT * 0.58);
        float fogAmt = 1.0 - exp(-max(0.0, dist - 24.0) * (0.0036 + 0.0068 * rainCover()));
        // Low coastal sea-mist hugs the cliffs while the towering citadel rises clearly above it.
        float seaMist = smoothstep(55.0, 200.0, dist) * (1.0 - smoothstep(-0.8, 9.5, vW.y)) * 0.68;
        fogAmt = max(fogAmt, seaMist);
        fogAmt = mix(fogAmt, 1.0, smoothstep(410.0, 560.0, dist));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, rollOff(horizon(viewDir)), sat(fogAmt));`);h&&(_=_.replace("#include <normal_fragment_maps>",Je.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap, vNormalMapUv).xyz, texture2D(uMossNormal, vNormalMapUv * 1.25).xyz, vMossMix)"))),p.fragmentShader=_};const m=u?`${u.speed}|${!!u.bob}|${!!u.warmLit}`:"",x=d?`${d.cx}|${d.cz}|${d.speed}|${d.phase}|${!!d.lit}`:"",g=l?l.join(","):"";return s.customProgramCacheKey=()=>`offshore|${t}|${n}|${i}|${a}|${r}|${o}|${g}|${c}|${!!h}|${f}|${m}|${x}`,s}async function oa(s,e=!1){const t=await xb.loadAsync(`models/${s}.webp`);return t.wrapS=t.wrapT=gi,t.anisotropy=8,e&&(t.colorSpace=It),t}function cu(s){s.computeBoundingBox();const e=s.boundingBox,t=e.getSize(new I),n=1/Math.max(t.x,t.z);return s.translate(-(e.min.x+e.max.x)/2,-e.min.y,-(e.min.z+e.max.z)/2).scale(n,n,n),s}function jn(s,e,t,n=0,i=1,a=i,r=i,o=0){return new Ie().compose(new I(s,e,t),new on().setFromEuler(new ln(o,n,o*.6,"YXZ")),new I(i,a,r))}function wn(s,e,t){const n=new wt(s,e,t.length);return n.castShadow=!1,n.receiveShadow=!1,n.frustumCulled=!1,t.forEach((i,a)=>n.setMatrixAt(a,i)),n.instanceMatrix.needsUpdate=!0,n}function Qt(s,e){const t=-Kt(s,e);if(t<=0)return-1.025+t*1.65;const n=Math.exp(-(((s-3)/8.8)**2)-((e+67.2)/6.2)**2),i=lt(-122,-133,e)*lt(-6,4,s)*lt(28,17,s),a=Math.min(t*tt(1.05,.42,Math.max(n,i)),4.6),r=5.4*lt(2.5,19.5,t)*(1-.72*n),o=Math.hypot((s-6)/14.5,(e+103)/12.8),l=7.4*Math.exp(-o*o*1.45),c=3.2*Math.exp(-(((s+15.5)/10.5)**2)-((e+91.5)/9.5)**2),h=2.9*Math.exp(-(((s-23.5)/10.5)**2)-((e+93.5)/9.5)**2),u=4.2*Math.exp(-(((s-40.5)/6.5)**2)-((e+91.8)/6.5)**2),f=3.6*Math.exp(-(((s-4)/18)**2)-((e+118)/10)**2),d=Math.exp(-(((s-6)/6.5)**2)-((e+103)/6)**2),m=(.28*Math.sin(s*.42+e*.31)+.19*Math.cos(s*.78-e*.64))*(1-.7*d)*(1-.75*n);let x=-1.025+a+r+l+c+h+u+f+m;return d>.25&&(x=tt(x,14.3,lt(.25,.75,d)*.72)),x}function bb(s){const[e,t,n]=s.color??[1,.72,.34],i=s.pulse?"float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * cos(uTime * 0.72 + 1.1), 5.0);":"float pulse = 0.86 + 0.14 * sin(uTime * 2.1 + vW.x * 0.7);",a=new He(new gt(s.size,s.size),Ke(`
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
        float core = gauss(r * 3.8) + 0.48 * gauss(r * 1.85);
        float vis = (0.14 + 0.92 * uLight) * (1.0 - 0.82 * uDay) * (1.0 - 0.35 * rainCover());
        gl_FragColor = vec4(${e.toFixed(3)}, ${t.toFixed(3)}, ${n.toFixed(3)}, core * pulse * vis * fade);
      }`,{transparent:!0,depthWrite:!1,blending:mi}));return a.position.set(s.x,s.y,s.z),a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,a}function _b(){return Ke(`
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
    }`,{transparent:!0,depthWrite:!1})}function yb(){return Ke(`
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
    }`)}function Mb(s,e,t,n){const[i,a]=ff,r=new xn;for(const y of e)y.geometry.computeBoundingBox(),r.union(y.geometry.boundingBox);const o=r.getSize(new I),l=r.getCenter(new I),c=new Ie().makeTranslation(-l.x,-r.max.y,-r.max.z),h=1.95,u=2.85,f=h/Math.max(o.x,.001),d=u/Math.max(o.z,.001),m=(f+d)*.56,x=new Set;for(const y of e)y.geometry.applyMatrix4(c),x.has(y.material)||(y.material.color.setRGB(1.24,1.04,.86),y.material.metalness=0,y.material.roughness=Math.max(y.material.roughness,.78),Wt(y.material,{wet:!0}),x.add(y.material));const g=-.14;for(let y=0;y<2;y++){const R=a-y*(u*.84),E=g+y*.1;for(const S of e){const w=new He(S.geometry,S.material);w.position.set(i,E,R),w.scale.set(f,m,d),w.castShadow=!1,w.receiveShadow=!1,s.add(w)}}const p=Wt(new Ot({color:6045997,roughness:.92,metalness:0}),{wet:!0}),_=new Gt(.16,.22,5.4),b=[];for(const y of[-1,1])b.push(jn(i+y*.86,g-.14,a-2.75,0,1,1,1));s.add(wn(_,p,b));const v=new Ye(.095,.115,2.5,8),M=[];for(let y=0;y<6;y++){const R=a-.22-y*.96,E=g+(y>=3?.1:0);for(const S of[-1,1])M.push(jn(i+S*.86,E-1.32,R,y*.5,1,1,1))}s.add(wn(v,p,M));for(const y of[-1,1]){const R=i+y*.92;t({x:R,y:g-.02,z:a-.18,height:1.08}),t({x:R,y:g+.12,z:a-3.45,height:1.08}),n({x:R,y:g+1.12,z:a-.18,size:2.35,color:[1,.72,.34]})}}async function wb(s){const[e,t,n,i,a,r,o,l,c,h,u]=await Promise.all([vb.loadAsync("models/fairytale-island/fairytale-kit.glb"),vn("rock_moss_set_01"),vn("rock_moss_set_02"),vn("modular_wooden_pier"),vn("fern_02"),vn("tree"),oa("sand_Diffuse",!0),oa("sand_nor_gl"),oa("sand_arm"),oa("moss_Diffuse",!0),oa("moss_nor_gl")]),f=en(157);let d=null;e.scene.traverse(F=>{!d&&F instanceof He&&F.material instanceof Ot&&(d=F.material)});const m=(d??new Ot({color:16777215})).clone();m.metalness=0,m.roughness=.78,m.map&&(m.map.colorSpace=It,m.map.anisotropy=8),Wt(m,{kit:!0,wet:!1});const x=m.clone();Wt(x,{kit:!0,spin:!0,wet:!1});const g=m.clone();Wt(g,{kit:!0,wave:!0,wet:!1});const p=Wt(new Ot({color:8090213,normalMap:l,normalScale:new de(.55,.55),roughness:.93,metalness:0}),{masonry:!0,wet:!0}),_=_b(),b=[],v=[],M=F=>b.push(F),y=F=>v.push(F),R=new gt(102,92,260,230).rotateX(-Math.PI/2).translate(6,0,-103),E=R.attributes.position,S=R.attributes.uv;for(let F=0;F<E.count;F++){const j=E.getX(F),Z=E.getZ(F),ue=-Kt(j,Z)>0?(f()-.5)*.08:0;E.setY(F,Qt(j,Z)+ue),S.setXY(F,j*.14,Z*.14)}R.computeVertexNormals();const w=fb({parent:s,ground:Qt,kit:e.scene,kitMat:m,fanMat:x,waveMat:g,plinthMat:p,windowMat:_,enhancePbr:Wt,addBeacon:M,addLampPost:y}),D=new Float32Array(E.count*3),N=R.attributes.normal;for(let F=0;F<E.count;F++){const j=E.getX(F),Z=E.getZ(F),ne=E.getY(F);let ue=.88+.14*N.getY(F);if(ne>0)for(const pe of w){const P=(j-pe.x)**2+(Z-pe.z)**2,T=pe.r*pe.r;P<T*2.4&&(ue=Math.min(ue,.44+.56*lt(.45,2.2,P/T)))}D[F*3]=ue,D[F*3+1]=ue,D[F*3+2]=ue}R.setAttribute("color",new mt(D,3));const B=Wt(new Ot({map:o,normalMap:l,roughnessMap:c,normalScale:new de(.85,.85),roughness:.94,metalness:0,vertexColors:!0}),{terrain:{mossMap:h,mossNormal:u},wet:!0}),W=new He(R,B);W.castShadow=!1,W.receiveShadow=!1,s.add(W);const G=[...t,...n].map(F=>({...F,geometry:cu(F.geometry)})),X=new Set;for(const F of G)X.has(F.material)||(F.material.metalness=0,F.material.roughness=Math.max(F.material.roughness,.82),Wt(F.material,{wet:!0}),X.add(F.material));t[0].material.color.setRGB(.88,.92,.96),n[0].material.color.setRGB(.92,.94,.97);const A=G.map(()=>[]),U=(F,j,Z,ne,ue,pe,P=1,T=0)=>{A[F%G.length].push(jn(j,Z,ne,pe,ue,ue*P,ue*(.82+.32*f()),T))},k=(F,j,Z)=>{const ne=Qt(F,j);let ue=ne,pe=ne;for(let P=0;P<8;P++){const T=P*Math.PI/4,V=Qt(F+Math.cos(T)*Z,j+Math.sin(T)*Z);V<ue&&(ue=V),V>pe&&(pe=V)}return{center:ne,minY:ue,maxY:pe,maxDrop:pe-ue}},te=145;for(let F=0;F<te;F++){const j=F/te*Math.PI*2,Z=Math.sin(j),ne=Math.cos(j);let ue=0;for(let me=2;me<56;me+=.25)if(Kt(6+Z*me,-101+ne*me)>-2.1){ue=me;break}if(ue<=2)continue;const pe=6+Z*ue,P=-101+ne*ue;if(Math.abs(pe-3)<2.9&&P>-70.5||Math.abs(pe+14.5)<2.2&&P>-78.5&&P<-71.5||P<-124&&pe>1&&pe<20)continue;const T=3.8+f()*3.8,V=1.25+f()*.75,se=Math.min(Qt(pe,P)-T*.62*V,-2.05);U(F,pe,se,P,T,f()*Math.PI*2,V,(f()-.5)*.16)}for(let F=0;F<160;F++){const j=f()*88-38,Z=-139+f()*75,ne=Kt(j,Z);if(ne>-.8||ne<-4.4||Math.abs(j-3)<2.8&&Z>-70.5||Z<-123&&j>1&&j<21)continue;const ue=1.8+f()*2.8,pe=.95+f()*.6,P=Math.min(Qt(j,Z)-ue*.52*pe,-2.05);U(F+5,j,P,Z,ue,f()*Math.PI*2,pe,(f()-.5)*.14)}for(let F=0;F<36;F++){const j=F/36*Math.PI*2+(f()-.5)*.1,Z=6.8+f()*3.6,ne=6+Math.sin(j)*Z,ue=-103+Math.cos(j)*Z*.92;if(Math.abs(ne-3)<2.2&&ue>-94)continue;const pe=4.6+f()*3.4,P=1.45+f()*.7,T=k(ne,ue,pe*.52),V=Math.min(T.minY-pe*.38,T.center-pe*.78*P);U(F+2,ne,V,ue,pe,f()*Math.PI*2,P,(f()-.5)*.12)}for(let F=0;F<24;F++){const j=F/24*Math.PI*2,Z=2.6+f()*3.6,ne=40.5+Math.sin(j)*Z,ue=-91.8+Math.cos(j)*Z;if(Kt(ne,ue)>-1)continue;const pe=4.2+f()*3,P=1.55+f()*.65;U(F+7,ne,Math.min(Qt(ne,ue)-pe*.68*P,-2.2),ue,pe,f()*Math.PI*2,P,(f()-.5)*.12)}for(let F=0;F<34;F++){const Z=(F%2===0?1:-1)>0?16+f()*22:-26+f()*18,ne=-98+f()*24,ue=-Kt(Z,ne);if(ue<1.8||ue>5.8||w.some(se=>Math.hypot(se.x-Z,se.z-ne)<se.r+1.5))continue;const pe=4.4+f()*3.2,P=-2.25,T=Math.min(Qt(Z,ne)+.45,5.2),V=Math.max(1.35,Math.min(2.6,(T-P)/(pe*.62)));U(F+3,Z,P,ne,pe,f()*Math.PI*2,V,(f()-.5)*.1)}G.forEach((F,j)=>{A[j].length&&s.add(wn(F.geometry,F.material,A[j]))}),Mb(s,i,y,M);const ee=new xn;for(const F of r)F.geometry.computeBoundingBox(),ee.union(F.geometry.boundingBox);const le=ee.getSize(new I),ce=ee.getCenter(new I),ge=1/Math.max(le.y,.001),xe=new Ie().makeScale(ge,ge,ge).multiply(new Ie().makeTranslation(-ce.x,-ee.min.y,-ce.z));let ie=null;const he=new Set;for(const F of r){F.geometry.applyMatrix4(xe);const j=F.material.name.includes("leaves")||F.name.includes("leaves");j&&!ie&&(ie=F.material),he.has(F.material)||(F.material.metalness=0,F.material.roughness=j?.78:.9,j?(Object.assign(F.material,{side:Ze,alphaTest:.44,transparent:!1,depthWrite:!0}),F.material.color.setRGB(.86,.96,.76),Wt(F.material,{leaf:!0,wet:!1})):(F.material.color.setRGB(.92,.88,.82),Wt(F.material,{wet:!1})),he.add(F.material))}const be=ie?ie.clone():null;be&&(be.color.setRGB(1,1,1),Wt(be,{leaf:!0,wet:!1,blossomTint:[.96,.72,.78]}));const ae=ie?ie.clone():null;ae&&(ae.color.setRGB(1,1,1),Wt(ae,{leaf:!0,wet:!1,blossomTint:[.95,.78,.42]}));const z=[[13.4,-73.8,5,1],[8.8,-77,4.8,2],[19.6,-77,5.2,1],[-10.5,-83.5,5.1,1],[-18,-84.5,5.2,0],[15.4,-85.5,5.4,0]],H=[],K=[[],[],[]];for(const[F,j,Z,ne]of z){if(-Kt(F,j)<3.6||w.some(T=>Math.hypot(T.x-F,T.z-j)<T.r+.65))continue;const ue=k(F,j,1.15);if(ue.minY<.85||ue.maxDrop>1.45)continue;const pe=ue.minY-.58,P=jn(F,pe,j,f()*Math.PI*2,Z,Z*(.94+f()*.14),Z);H.push(P),K[ne].push(P),w.push({x:F,z:j,r:1.65})}if(H.length)for(const F of r)if(!(F.material.name.includes("leaves")||F.name.includes("leaves")))s.add(wn(F.geometry,F.material,H));else{const Z=[F.material,be??F.material,ae??F.material];K.forEach((ne,ue)=>{ne.length&&s.add(wn(F.geometry,Z[ue],ne))})}Eb(s,w,k,f);const C=a.map(F=>({...F,geometry:cu(F.geometry)})),O=C[0].material;Object.assign(O,{side:Ze,alphaTest:.4,transparent:!1,depthWrite:!0,metalness:0}),O.color.setRGB(.92,1.08,.72),Wt(O,{leaf:!0,wet:!1});const $=(F,j)=>Math.abs(Qt(F+.9,j)-Qt(F-.9,j))<.52&&Math.abs(Qt(F,j+.9)-Qt(F,j-.9))<.52,Y=C.map(()=>[]);for(let F=0;F<240;F++){const j=-24+f()*58,Z=-115+f()*48;if(-Kt(j,Z)<2.4)continue;const ue=Qt(j,Z);if(ue<.5||ue>11.5||!$(j,Z)||Math.abs(j-3)<2.4&&Z>-72||w.some(P=>Math.hypot(P.x-j,P.z-Z)<P.r+.7))continue;const pe=.72+f()*.78;Y[F%C.length].push(jn(j,ue-.08,Z,f()*Math.PI*2,pe))}if(C.forEach((F,j)=>{Y[j].length&&s.add(wn(F.geometry,O,Y[j]))}),v.length){const F=Wt(new Ot({color:2501166,roughness:.55,metalness:.45}),{wet:!1}),j=new Ye(.036,.052,1,6),Z=new Cn(.16,.16,4),ne=new Gt(.18,.24,.18),ue=[],pe=[],P=[];for(const V of v){const se=V.height??1.25;ue.push(jn(V.x,V.y+se*.5-.08,V.z,0,1,se,1)),P.push(jn(V.x,V.y+se+.04,V.z,0,1,1,1)),pe.push(jn(V.x,V.y+se+.21,V.z,Math.PI*.25,1,1,1)),ue.length%2===1&&M({x:V.x,y:V.y+se+.04,z:V.z,size:1.9,color:[1,.68,.3]})}const T=yb();s.add(wn(j,F,ue)),s.add(wn(Z,F,pe)),s.add(wn(ne,T,P))}for(const F of b)s.add(bb(F));Ab(s,G,f),Pb(s),Lb(s,f)}function Sb(s,e,t,n){const i=s.index?s.toNonIndexed():s.clone();i.attributes.uv&&i.deleteAttribute("uv");const a=i.attributes.position,r=new Ne(e),o=new Ne(t),l=new Ne,c=new Float32Array(a.count*3);let h=1/0,u=-1/0;for(let d=0;d<a.count;d++){const m=a.getX(d),x=a.getY(d),g=a.getZ(d),p=1+.14*Math.sin(m*3.1+n)*Math.cos(g*2.9-n)+.08*Math.sin(x*4.2+m*2.1);a.setXYZ(d,m*p,x*(.94+.08*Math.cos(m*2.5+g*2.5)),g*p),a.getY(d)<h&&(h=a.getY(d)),a.getY(d)>u&&(u=a.getY(d))}const f=Math.max(u-h,.001);for(let d=0;d<a.count;d++){const m=lt(0,1,(a.getY(d)-h)/f);l.copy(o).lerp(r,m),c[d*3]=l.r,c[d*3+1]=l.g,c[d*3+2]=l.b}return i.computeVertexNormals(),i.setAttribute("color",new mt(c,3)),i}function Tb(){const s=[],e=new Ne(7165506),t=new Ne(4666921),n=(i,a,r,o,l,c,h=0,u=0)=>{const d=new Ye(i,a,r,7,1).rotateX(h).rotateZ(u).translate(o,l,c).toNonIndexed();d.attributes.uv&&d.deleteAttribute("uv");const m=d.attributes.position,x=new Float32Array(m.count*3),g=new Ne;for(let p=0;p<m.count;p++){const _=Math.max(0,Math.min(1,m.getY(p)/1.4));g.copy(t).lerp(e,_),x[p*3]=g.r,x[p*3+1]=g.g,x[p*3+2]=g.b}return d.setAttribute("color",new mt(x,3)),d.computeVertexNormals(),d};return s.push(n(.11,.21,1.38,0,.56,0,.04,-.05)),s.push(n(.055,.095,.62,.16,1.24,.06,.18,-.44)),s.push(n(.055,.09,.58,-.17,1.22,-.07,-.22,.42)),Ut(s)}function Bo(s,e,t){const i=[[0,1.62,0,.72,.54,.72],[.44,1.42,.22,.5,.42,.5],[-.42,1.46,-.24,.52,.42,.5],[-.18,1.38,.44,.44,.36,.44],[.24,1.36,-.42,.44,.36,.44],[.04,1.94,-.04,.46,.36,.46]].map(([a,r,o,l,c,h],u)=>{const f=new Ua(1,2).scale(l,c,h).translate(a,r,o);return Sb(f,s,e,t+u*1.7)});return Ut(i)}function Eb(s,e,t,n){const i=Tb(),a=Wt(new Ot({vertexColors:!0,roughness:.92,metalness:0}),{wet:!1}),r=Wt(new Ot({vertexColors:!0,roughness:.85,metalness:0}),{leaf:!0,canopy:!0,wet:!1}),o=[Bo(8627810,4547384,1.1),Bo(14925682,10647098,3.7),Bo(15648716,11694976,6.3)],l=[],c=[[],[],[]];for(let h=0;h<420;h++){const u=-34+n()*78,f=-136+n()*68;if(-Kt(u,f)<5.2)continue;const m=Qt(u,f);if(m<1.2||m>13.6||Math.abs(u-3)<3.6&&f>-92||f>-76.5&&u>-8&&u<18||e.some(R=>Math.hypot(R.x-u,R.z-f)<R.r+1.55))continue;const x=1.05+n()*.65,g=Math.max(.85,.48*x),p=t(u,f,g);if(p.minY<.9||p.maxDrop>1.05)continue;const _=x*(.94+n()*.24),b=p.minY-.5,v=jn(u,b,f,n()*Math.PI*2,x,_,x);l.push(v);const M=n(),y=M<.54?0:M<.78?1:2;c[y].push(v)}l.length&&s.add(wn(i,a,l)),o.forEach((h,u)=>{c[u].length&&s.add(wn(h,r,c[u]))})}function Ab(s,e,t){const n=new di([new I(-14.1,5.75,-83.4),new I(-14.2,4.45,-80.9),new I(-14.35,2.85,-78.2),new I(-14.5,1.15,-75.9),new I(-14.62,-1.28,-74.55)]),i=28,a=10,r=[],o=[],l=[];for(let x=0;x<=i;x++){const g=x/i,p=n.getPoint(g),_=tt(.62,1.28,lt(0,1,g));for(let b=0;b<=a;b++){const v=b/a,M=(v-.5)*2,y=(1-M*M)*.24*Math.sin(g*Math.PI);r.push(p.x+M*_,p.y,p.z+y),o.push(v,g)}}for(let x=0;x<i;x++)for(let g=0;g<a;g++){const p=x*(a+1)+g,_=p+1,b=(x+1)*(a+1)+g,v=b+1;l.push(p,b,_,_,b,v)}const c=new ot;c.setAttribute("position",new Ge(r,3)),c.setAttribute("uv",new Ge(o,2)),c.setIndex(l),c.computeVertexNormals();const h=Ke(`
    varying vec2 vUv;
    void main(){
      vUv = uv;
      vec3 p = position;
      // Subtle tumbling ripple displacement as water pours down the cliff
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
      // Scrolling multi-octave falling water silk filaments
      float flow1 = fb(vec2(vUv.x * 4.5, vUv.y * 3.2 - uTime * 1.15));
      float flow2 = fb(vec2(vUv.x * 11.0 + 0.3, vUv.y * 6.5 - uTime * 1.85));
      float streak = smoothstep(0.32, 0.82, flow1 * 0.62 + flow2 * 0.58);
      float edgeMask = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
      float topFade = smoothstep(0.0, 0.09, vUv.y);
      float splashBoost = smoothstep(0.76, 1.0, vUv.y);
      float foam = sat(streak * 0.85 + splashBoost * 0.55);

      vec3 waterTint = lighting(vec3(0.42, 0.58, 0.68), vec3(0.54, 0.80, 0.86), vec3(0.14, 0.24, 0.34));
      vec3 silkWhite = lighting(vec3(0.95, 0.84, 0.74), vec3(0.96, 0.98, 1.0), vec3(0.42, 0.54, 0.68));
      vec3 col = mix(waterTint, silkWhite, foam);
      col *= 1.0 - 0.28 * rainCover();
      float alpha = edgeMask * topFade * (0.48 + 0.44 * foam);
      float fog = 1.0 - exp(-max(0.0, dist - 24.0) * (0.0036 + 0.0068 * rainCover()));
      fog = mix(fog, 1.0, smoothstep(410.0, 560.0, dist));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), sat(alpha * (1.0 - smoothstep(320.0, 480.0, dist))));
    }`,{transparent:!0,depthWrite:!1,side:Ze}),u=new He(c,h);u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.renderOrder=3,s.add(u);const f=Ke(`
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
      float churn = fb(vec2(ang * 0.8 + uTime * 0.14, r * 2.6 - uTime * 0.65));
      float ring = gauss((r - 0.56 + 0.14 * (churn - 0.5)) * 4.2) * smoothstep(0.28, 0.80, churn);
      float core = smoothstep(0.62, 0.05, r) * (0.55 + 0.45 * churn);
      float alpha = sat((core + ring * 0.9) * smoothstep(1.0, 0.42, r) * 0.78);
      if (alpha < 0.01) discard;
      vec3 col = lighting(vec3(0.92, 0.84, 0.78), vec3(0.96, 0.98, 1.0), vec3(0.42, 0.54, 0.68));
      float fog = 1.0 - exp(-max(0.0, dist - 24.0) * (0.0036 + 0.0068 * rainCover()));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), alpha * (1.0 - smoothstep(260.0, 420.0, dist)));
    }`,{transparent:!0,depthWrite:!1,side:Ze}),d=new He(new gt(7.2,6.4).rotateX(-Math.PI/2),f);d.position.set(-14.62,-.92,-74.2),d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=3,s.add(d);const m=Ke(`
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
      float mask = smoothstep(1.0, 0.12, r) * smoothstep(0.28, 0.85, n);
      float alpha = mask * 0.34 * (1.0 - smoothstep(220.0, 380.0, dist));
      if (alpha < 0.01) discard;
      vec3 col = lighting(vec3(0.92, 0.85, 0.78), vec3(0.95, 0.98, 1.0), vec3(0.40, 0.52, 0.66));
      float fog = 1.0 - exp(-max(0.0, dist - 24.0) * (0.0036 + 0.0068 * rainCover()));
      gl_FragColor = vec4(rollOff(mix(col, horizon(d), sat(fog))), alpha);
    }`,{transparent:!0,depthWrite:!1});for(const[x,g,p,_]of[[-14.6,-.05,-74.4,4.6],[-15.3,.25,-74.9,3.6],[-13.9,.18,-74.8,3.6]]){const b=new He(new gt(_,_*.72),m);b.position.set(x,g,p),b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,b.renderOrder=3,s.add(b)}if(e.length){const x=[[-16.1,-83,2.8,1.35,.4],[-12.4,-83,2.6,1.25,1.8],[-16.3,-79.2,3.2,1.45,2.5],[-12.6,-79,3,1.35,3.9],[-16.6,-75.6,3.4,1.4,1.1],[-12.8,-75.4,3.2,1.35,4.6]],g=[];for(const[p,_,b,v,M]of x){const y=Math.min(Qt(p,_)-b*.62*v,-1.9);g.push(jn(p,y,_,M,b,b*v,b*(.85+.2*t())))}s.add(wn(e[0].geometry,e[0].material,g))}}function Rb(s){const e=[[.52,0],[.68,.42],[1.06,1.05],[1.56,1.85],[1.96,2.75],[2.12,3.55],[1.96,4.3],[1.46,4.92],[.72,5.28],[.02,5.42]],t=16,n=[],i=[],a=s.map(o=>new Ne(o));for(let o=0;o<e.length-1;o++){const[l,c]=e[o],[h,u]=e[o+1];for(let f=0;f<t;f++){const d=f/t*Math.PI*2,m=(f+1)/t*Math.PI*2,x=1+.035*Math.sin(Math.PI*.5),g=(f+(o>=3&&o<=6?1:0))%a.length,p=o===4||o===5?1:.95,_=a[g],b=_.r*p,v=_.g*p,M=_.b*p,y=Math.cos(d)*l*x,R=Math.sin(d)*l*x,E=Math.cos(m)*l*x,S=Math.sin(m)*l*x,w=Math.cos(d)*h*x,D=Math.sin(d)*h*x,N=Math.cos(m)*h*x,B=Math.sin(m)*h*x;n.push(y,c,R,w,u,D,E,c,S,E,c,S,w,u,D,N,u,B);for(let W=0;W<6;W++)i.push(b,v,M)}}const r=new ot;return r.setAttribute("position",new Ge(n,3)),r.setAttribute("color",new Ge(i,3)),r.computeVertexNormals(),r}function Cb(){const s=[],e=(t,n)=>{const i=t.index?t.toNonIndexed():t.clone();i.attributes.uv&&i.deleteAttribute("uv");const a=new Ne(n),r=i.attributes.position.count,o=new Float32Array(r*3);for(let l=0;l<r;l++)o[l*3]=a.r,o[l*3+1]=a.g,o[l*3+2]=a.b;i.setAttribute("color",new mt(o,3)),i.computeVertexNormals(),s.push(i)};e(new Ye(.5,.4,.72,10).translate(0,-1.48,0),9397825),e(new Ft(.5,.055,6,14).rotateX(Math.PI/2).translate(0,-1.12,0),6045222),e(new Ft(.53,.04,6,14).rotateX(Math.PI/2).translate(0,.02,0),7360822);for(let t=0;t<4;t++){const n=t*Math.PI*.5+Math.PI*.25;e(new Ye(.018,.018,1.18,5).translate(Math.cos(n)*.48,-.55,Math.sin(n)*.48),5127213)}return Ut(s)}function Pb(s){const e=[{anim:{cx:18.5,cy:13.8,cz:-84,rx:7.2,rz:4.8,speed:.072,phase:.35,bob:1.1,lit:!0},palette:[15721936,13068384,14592342,5142412],scale:.96},{anim:{cx:-8.5,cy:13.2,cz:-81.5,rx:6.4,rz:4.4,speed:-.064,phase:2.45,bob:1,lit:!0},palette:[15853775,6459269,14193512,9978442],scale:.88}],t=Cb();for(const n of e){const i=Rb(n.palette);n.scale!==1&&i.scale(n.scale,n.scale,n.scale);const a=Wt(new Ot({vertexColors:!0,roughness:.78,metalness:0,side:Ze}),{wet:!1,balloon:n.anim}),r=new He(i,a);r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,s.add(r);const o=t.clone();n.scale!==1&&o.scale(n.scale,n.scale,n.scale);const l=Wt(new Ot({vertexColors:!0,roughness:.88,metalness:.05}),{wet:!1,balloon:{...n.anim,lit:!1}}),c=new He(o,l);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,s.add(c);const{cx:h,cy:u,cz:f,rx:d,rz:m,speed:x,phase:g,bob:p}=n.anim,_=4.6*n.scale,b=Ke(`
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
      }`,{transparent:!0,depthWrite:!1,blending:mi}),v=new He(new gt(_,_),b);v.castShadow=!1,v.receiveShadow=!1,v.frustumCulled=!1,s.add(v)}}function Lb(s,e){const n=new Ye(.24,.14,.38,6,1,!1),i=new Float32Array(112);for(let u=0;u<28;u++){const f=e()*Math.PI*2,d=3.5+e()*21;i[u*4]=5.5+Math.cos(f)*d,i[u*4+1]=-86.5+Math.sin(f)*d*.85,i[u*4+2]=e(),i[u*4+3]=.016+e()*.012}n.setAttribute("aSeed",new vi(i,4));const a=Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze}),r=new wt(n,a,28);r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1;const o=new Ie;for(let u=0;u<28;u++)r.setMatrixAt(u,o);r.instanceMatrix.needsUpdate=!0,s.add(r);const l=[],c=[];let h=0;for(;l.length/3<140&&h<1400;){h++;const u=-24+e()*54,f=-114+e()*48;if(-Kt(u,f)<2.2)continue;const d=Qt(u,f);d<.4||d>15||(l.push(u,d+.75+e()*3.6,f),c.push(e()*6.2831,1.4+e()*2.2,.75+e()*.85))}if(l.length){const u=new ot;u.setAttribute("position",new Ge(l,3)),u.setAttribute("aSeed",new Ge(c,3));const f=Ke(`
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
      }`,{transparent:!0,depthWrite:!1,blending:mi}),d=new Fs(u,f);d.frustumCulled=!1,s.add(d)}}function Bt(s,e,t,n,i=0){const a=s.index?s.toNonIndexed():s;a.attributes.uv&&a.deleteAttribute("uv"),a.attributes.normal||a.computeVertexNormals();const r=a.attributes.position.count,o=new Float32Array(r*4);for(let l=0;l<r;l++)o[l*4]=e,o[l*4+1]=t,o[l*4+2]=n,o[l*4+3]=i;return a.setAttribute("aTint",new mt(o,4)),a}function Pi(s,e){return((s+e*.5)%e+e)%e-e*.5}function On(s,e,t,n,i,a){return uf(s+t*Bs,e+n*Bs,i,a)}function Cs(s,e,t){for(const[n,i,a]of gl)if(Math.hypot(s-n,e-i)<a+t)return!0;return!1}function Db(){const s=new ht(1,12,8).scale(.23,.062,.056),e=new ht(.056,10,6).translate(.195,.036,0),t=new Cn(.024,.12,6).rotateZ(-Math.PI/2).translate(.285,.032,0),n=new gt(.19,.15,2,2).rotateX(-Math.PI/2),i=n.attributes.position;for(let r=0;r<i.count;r++){const o=i.getX(r),l=i.getZ(r),c=(.095-o)/.19;i.setXYZ(r,o-.24,.014-.01*c,l*(.38+.85*c))}const a=[s,e,t,n];for(const r of[-1,1]){const o=new gt(1,1,4,16),l=o.attributes.position;for(let c=0;c<l.count;c++){const h=o.attributes.uv.getY(c),u=l.getX(c),f=.095*Math.sin(4.4*h)-.078-.12*h*h,d=.21*(1-.82*h*h)+.028*(1-h),m=.165*Math.sin(h*3.12)+.032*(1-4*u*u)-.045*Math.max(0,h-.55);l.setXYZ(c,f+u*d,m,r*h*.82)}a.push(o)}return Ut(a.map(r=>{const o=r.index?r.toNonIndexed():r;return o.attributes.uv&&o.deleteAttribute("uv"),o.attributes.normal||o.computeVertexNormals(),o}))}function Ib(){return Ke(`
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
    }`,{side:Ze})}function Nb(s,e){const t=Db(),n=Ib(),i=en(409),a=12,r=Array.from({length:a},(f,d)=>{const m=d>=7,x=d<4?(d-1.5)*5.5:i()*24-12,g=d<4?-15-d*3.2:i()*28-24;return{skimmer:m,cx:x,cz:g,rx:m?10+i()*9:9+i()*14,rz:m?8+i()*8:7+i()*12,alt:m?.65+i()*1.05:2.65+i()*3.4,speed:(m?.28:.15)+i()*.09,phase:i()*Math.PI*2,dir:d%2===0?1:-1,scale:m?.74+i()*.18:.82+i()*.24}}),o=new wt(t,n,a);o.frustumCulled=!1,s.add(o);const l=6,c=Array.from({length:l},(f,d)=>{const m=d<3,x=m?Jn.x+12:(d-4)*26,g=m?Jn.y-135:-95-d*38;return{cx:x,cz:g,rx:16+i()*14,rz:14+i()*12,alt:5.2+i()*5.5,speed:.11+i()*.06,phase:i()*Math.PI*2,scale:.92+i()*.26}}),h=new wt(t,n,l);h.frustumCulled=!1,e.add(h);const u=new pt;return f=>{const d=Se.uWind.value,m=Se.uRain.value,x=Se.uSea.value,g=lt(.21,.82,m)*lt(.19,.47,d),p=Se.uTravel.value,_=Pi(-p.x*.22,36),b=Pi(-p.y*.22,36);for(let v=0;v<a;v++){const M=r[v],y=M.speed*(1+.35*d+.45*g),R=f*y*M.dir+M.phase,E=M.cx+Math.cos(R)*M.rx+Math.sin(R*2)*.18*M.rx,S=M.cz+Math.sin(R)*M.rz,w=(-Math.sin(R)*M.rx+Math.cos(R*2)*.36*M.rx)*M.dir,D=Math.cos(R)*M.rz*M.dir,N=v<4?E:Pi(E+_,56),B=v<4?S:Pi(S+b,56)-6;let W;M.skimmer?W=On(N,B,p.x,p.y,f,x)+M.alt+Math.sin(f*1.45+M.phase)*.36+g*1.9:W=M.alt+Math.sin(f*.82+M.phase)*.68+g*2.4;const G=Math.atan2(-D,w),X=(.26+.28*d)*M.dir*Math.cos(R)+.12*Math.sin(f*1.7+v),A=.08*Math.cos(f*1.1+M.phase)-.04*Math.sin(R*2),U=g>.75&&v>6?lt(.95,.75,g):1;u.position.set(N,W,B),u.rotation.set(A,G,X,"YXZ"),u.scale.setScalar(M.scale*U),u.updateMatrix(),o.setMatrixAt(v,u.matrix)}o.instanceMatrix.needsUpdate=!0;for(let v=0;v<l;v++){const M=c[v],y=f*M.speed*(1+.25*d)+M.phase,R=M.cx+Math.cos(y)*M.rx,E=M.cz+Math.sin(y)*M.rz,S=-Math.sin(y)*M.rx,w=Math.cos(y)*M.rz;u.position.set(R,M.alt+.85*Math.sin(f*.7+M.phase),E),u.rotation.set(.06*Math.cos(f*.9+v),Math.atan2(-w,S),.24,"YXZ"),u.scale.setScalar(M.scale),u.updateMatrix(),h.setMatrixAt(v,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function ca(s=!1){return Ke(`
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
    }`)}function lu(){return Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze})}function Fb(){const s=[Bt(new Ye(.56,.46,.32,16).translate(0,-.04,0),.68,.15,.12),Bt(new Ye(.52,.56,.18,16).translate(0,.2,0),.91,.85,.74),Bt(new Ye(.38,.5,.18,16).translate(0,.37,0),.68,.15,.12),Bt(new Ft(.54,.045,8,18).rotateX(Math.PI/2).translate(0,.02,0),.22,.2,.19),Bt(new Ye(.24,.28,.07,12).translate(0,1.26,0),.26,.28,.3),Bt(new Cn(.14,.22,12).translate(0,.98,0),.78,.6,.25),Bt(new Ye(.11,.12,.22,12).translate(0,1.42,0),1,.66,.22,1.1),Bt(new Cn(.16,.13,12).translate(0,1.59,0),.26,.34,.32)];for(let e=0;e<4;e++){const t=e*Math.PI/2+.35,n=new Ye(.024,.032,.88,6).rotateZ(.14).rotateY(t).translate(Math.cos(t)*.29,.84,Math.sin(t)*.29);s.push(Bt(n,.34,.31,.29))}return Ut(s)}function Ub(){const s=new Ye(.085,.115,2.05,8,5).rotateZ(Math.PI/2),e=s.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),a=e.getY(n),r=e.getZ(n);e.setXYZ(n,i,a+.04*Math.sin(i*1.8),r+.08*Math.sin(i*1.3))}const t=new Ye(.03,.055,.38,6).rotateZ(.92).translate(.36,.09,.07);return Ut([Bt(s,.45,.34,.24),Bt(t,.38,.29,.21)])}function zb(){const s=new za([[0,-.42],[.24,-.42],[.3,-.24],[.33,0],[.3,.24],[.24,.42],[0,.42]].map(([n,i])=>new de(n,i)),12).rotateZ(Math.PI/2),e=new Ft(.3,.02,6,14).rotateY(Math.PI/2).translate(-.21,0,0),t=new Ft(.3,.02,6,14).rotateY(Math.PI/2).translate(.21,0,0);return Ut([Bt(s,.48,.32,.19),Bt(e,.18,.19,.21),Bt(t,.18,.19,.21)])}function Ob(){const s=new ht(.22,12,10),e=new Ft(.225,.018,6,14),t=new Ft(.225,.018,6,14).rotateY(Math.PI/2),n=new Ye(.095,.095,.16,8).rotateZ(Math.PI/2).translate(.36,-.03,.14);return Ut([Bt(s,.24,.64,.58,.12),Bt(e,.64,.54,.36),Bt(t,.64,.54,.36),Bt(n,.72,.56,.36)])}function kb(){return Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze})}function Bb(){const s=(e,t,n,i,a,r)=>{const o=new Cn(e,t,7,4),l=o.attributes.position;for(let c=0;c<l.count;c++){const h=l.getX(c),u=l.getY(c),f=l.getZ(c),d=.78+.3*Math.sin(h*2.1+u*1.4)+.22*Math.cos(f*2.4-u);l.setXYZ(c,h*d,u,f*d)}return o.rotateZ(r).translate(n,i,a)};return Ut([Bt(s(2.1,5.2,0,1.7,0,.12),.26,.28,.31),Bt(s(1.4,3.1,1.9,.95,.7,-.22),.23,.25,.28),Bt(s(1.6,1.9,-1.7,.45,-.6,.18),.21,.24,.26)])}function Hb(s,e){const n=en(733),i=(y,R,E,S)=>{const w=[];for(;w.length<y;){const D=(n()-.5)*160,N=(n()-.5)*160;Math.hypot(D,N)<R||w.push({bx:D,bz:N,yaw:n()*Math.PI*2,scale:tt(E,S,n()),bob:n()*6.283})}return w},a=[{bx:-3.4,bz:-24.5,yaw:.4,scale:1.05,bob:.3},{bx:22,bz:-17.5,yaw:2.1,scale:.96,bob:2.1},{bx:-54,bz:-56,yaw:1.1,scale:1.02,bob:3.6},{bx:56,bz:-62,yaw:2.9,scale:1.04,bob:5.1},{bx:-60,bz:34,yaw:.7,scale:.98,bob:1.4},{bx:48,bz:42,yaw:3.8,scale:1,bob:4.4},{bx:-6,bz:64,yaw:1.9,scale:1.04,bob:2.7}],r=[{bx:15.2,bz:-23.5,yaw:.55,scale:.98,bob:.8},{bx:-13.2,bz:-13,yaw:2.2,scale:.94,bob:2.5},...i(14,15,.75,1.18)],o=[{bx:1.8,bz:5.8,yaw:.8,scale:.85,bob:1.4},...i(9,16,.8,1.12)],l=[{bx:-9.4,bz:-8.2,yaw:.4,scale:.95,bob:.9},{bx:10.5,bz:-13.4,yaw:1.7,scale:1,bob:3.1},...i(20,13,.75,1.15)],c=i(34,10,1.6,3.4),h=new wt(Fb(),ca(!0),a.length),u=new gt(3.2,3.2).rotateX(-Math.PI/2),f=new wt(u,lu(),a.length),d=new wt(Ub(),ca(),r.length),m=new wt(zb(),ca(),o.length),x=new wt(Ob(),ca(!1),l.length),g=new wt(new gt(2.2,2.2).rotateX(-Math.PI/2),kb(),c.length);for(const y of[h,f,d,m,x,g])y.frustumCulled=!1,s.add(y);f.renderOrder=2,g.renderOrder=2;const p=[[-86,-74,1.15,.4],[106,-116,1.25,1.9],[-104,-218,1.45,2.7],[122,-204,1.3,.9],[-74,82,1.15,3.5],[86,68,1.2,5.1]],_=new wt(Bb(),ca(),p.length),b=new wt(new gt(14,14).rotateX(-Math.PI/2),lu(),p.length);_.frustumCulled=!1,b.frustumCulled=!1,b.renderOrder=2;const v=new pt;p.forEach(([y,R,E,S],w)=>{v.position.set(y,-.4,R),v.rotation.set(0,S,0),v.scale.setScalar(E),v.updateMatrix(),_.setMatrixAt(w,v.matrix),v.position.set(y,-.96,R),v.scale.setScalar(E),v.updateMatrix(),b.setMatrixAt(w,v.matrix)}),_.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,e.add(_,b);const M=(y,R,E,S,w,D,N,B,W)=>{for(let X=0;X<R.length;X++){const A=R[X];let U=Pi(A.bx-w,160),k=Pi(A.bz-D,160);const te=Math.hypot(U,k);if(te<7.8&&te>.001){const H=7.8/te;U*=H,k*=H}const ee=Math.hypot(U,k),le=1-lt(58,76,ee),ce=w+U,ge=D+k;if(le<.01||Cs(ce,ge,11)){v.position.set(0,-50,0),v.scale.setScalar(0),v.updateMatrix(),y.setMatrixAt(X,v.matrix),W?.setMatrixAt(X,v.matrix);continue}const xe=On(U,k,w,D,E,S),ie=On(U+.75,k,w,D,E,S),he=On(U,k+.75,w,D,E,S),be=(ie-xe)/.75,ae=(he-xe)/.75,z=.04*Math.sin(E*1.9+A.bob);v.position.set(U,xe+N+z,k),v.rotation.set(Math.atan(ae)*B+.05*Math.sin(E*1.6+A.bob),A.yaw+.08*Math.sin(E*.5+A.bob),-Math.atan(be)*B+.05*Math.cos(E*1.4+A.bob),"YXZ"),v.scale.setScalar(A.scale*le),v.updateMatrix(),y.setMatrixAt(X,v.matrix),W&&(v.position.set(U,xe+.04,k),v.rotation.set(Math.atan(ae)*.7,A.yaw,-Math.atan(be)*.7,"YXZ"),v.scale.setScalar(A.scale*le),v.updateMatrix(),W.setMatrixAt(X,v.matrix))}y.instanceMatrix.needsUpdate=!0,W&&(W.instanceMatrix.needsUpdate=!0)};return y=>{const R=Se.uSea.value,E=Se.uTravel.value.x,S=Se.uTravel.value.y;M(h,a,y,R,E,S,.02,.72,f),M(d,r,y,R,E,S,-.05,.92),M(m,o,y,R,E,S,-.09,.85),M(x,l,y,R,E,S,-.03,.9),M(g,c,y,R,E,S,.03,.95)}}const Ho=new Ie,Go=new I,la=new I;function xl(){Ho.copy(Se.uInv.value).invert(),Go.set(-4.91,0,0).applyMatrix4(Ho),la.set(-1,0,0).transformDirection(Ho);const s=Math.hypot(la.x,la.z)||1,e=la.x/s,t=la.z/s;return{bowX:Go.x,bowZ:Go.z,fx:e,fz:t,rx:-t,rz:e}}function Gb(s,e,t,n,i,a,r=5.8,o=3.1){const l=s*t+e*n,c=s*i+e*a,h=l-.35,u=Math.hypot(h/r,c/o);if(u<1&&u>1e-4){const f=1.06/u,d=.35+h*f,m=c*f;return[d*t+m*i,d*n+m*a]}return[s,e]}function Vb(){const s=new gt(1,1,12,16),e=s.attributes.position;for(let a=0;a<e.count;a++){const r=s.attributes.uv.getY(a),o=s.attributes.uv.getX(a)*Math.PI*2,l=Math.sqrt(Math.max(0,1-(2*r-1)**2))*(.35+.85*r)+.1*(1-r);e.setXYZ(a,r*.68-.32,Math.cos(o)*l*.12,Math.sin(o)*l*.078)}const t=[s],n=a=>{const r=new ot;r.setAttribute("position",new Ge(a.flat(),3));const o=[];for(let l=2;l<a.length;l++)o.push(0,l-1,l);t.push(r.setIndex(o))};n([[-.28,0,0],[-.47,.14,0],[-.54,.12,0],[-.43,0,0],[-.54,-.12,0],[-.47,-.14,0]]),n([[.16,.075,0],[.02,.17,0],[-.17,.12,0],[-.22,.04,0]]);for(const a of[-1,1])n([[.14,-.02,a*.055],[.02,-.06,a*.14],[-.08,-.045,a*.135],[-.04,-.015,a*.05]]);const i=Ut(t.map(a=>{const r=a.index?a.toNonIndexed():a;return r.attributes.uv&&r.deleteAttribute("uv"),r.attributes.normal||r.computeVertexNormals(),r}));return i.computeVertexNormals(),i}function Wb(s){const t=en(619),n=[{cx:-3.6,cz:5.1,rx:2.1,rz:.78,speed:.44,dir:1,palette:0,count:20,phase:.6},{cx:11.6,cz:-1.8,rx:2.4,rz:1.35,speed:.38,dir:-1,palette:1,count:18,phase:2.4},{cx:-10.8,cz:-5.6,rx:2.7,rz:1.45,speed:.34,dir:1,palette:2,count:16,phase:4.2}],i=[];n.forEach((h,u)=>{for(let f=0;f<h.count;f++)i.push({school:u,lag:f*.145+(t()-.5)*.07,lat:(t()-.5)*1.05,depthOff:(t()-.5)*.022,scale:.44+t()*.22,phase:t(),bio:t()})});const a=Vb(),r=new Float32Array(i.length*4);i.forEach((h,u)=>{r[u*4]=n[h.school].palette,r[u*4+1]=h.phase,r[u*4+2]=h.scale,r[u*4+3]=h.bio}),a.setAttribute("aFish",new vi(r,4));const o=Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze}),l=new wt(a,o,i.length);l.frustumCulled=!1,l.renderOrder=2,s.add(l);const c=new pt;return h=>{const u=Se.uSea.value,f=Se.uTravel.value.x,d=Se.uTravel.value.y,{fx:m,fz:x,rx:g,rz:p}=xl(),_=.6;for(let b=0;b<i.length;b++){const v=i[b],M=n[v.school],y=h*M.speed*M.dir+M.phase-v.lag,R=M.cx+Math.cos(y)*M.rx+Math.sin(y*2)*.22*M.rx,E=M.cz+Math.sin(y)*M.rz,S=(-Math.sin(y)*M.rx+Math.cos(y*2)*.44*M.rx)*M.dir,w=Math.cos(y)*M.rz*M.dir,D=Math.hypot(S,w)||1,N=-w/D,B=S/D,W=v.lat+.16*Math.sin(h*1.3+v.phase*6.283);let G=Pi(R+N*W-f,76),X=Pi(E+B*W-d,76);[G,X]=Gb(G,X,m,x,g,p,5.8,3);const A=Math.hypot(G,X),U=1-lt(30,44,A);if(U<.01||Cs(f+G,d+X,12)){c.position.set(0,-50,0),c.scale.setScalar(0),c.updateMatrix(),l.setMatrixAt(b,c.matrix);continue}const k=On(G,X,f,d,h,u),te=On(G+_,X,f,d,h,u),ee=On(G,X+_,f,d,h,u),le=(te-k)/_,ce=(ee-k)/_,ge=Math.atan2(-w,S),xe=v.scale*U;c.position.set(G,k+.062+v.depthOff+.014*Math.sin(h*2.2+v.phase*6.28),X),c.rotation.set(Math.atan(ce)*.7,ge,-Math.atan(le)*.7,"YXZ"),c.scale.set(xe,xe*.72,xe),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}l.instanceMatrix.needsUpdate=!0}}function Xb(){const s=new gt(1,1,20,28),e=s.attributes.position;for(let a=0;a<e.count;a++){const r=s.attributes.uv.getY(a),o=s.attributes.uv.getX(a)*Math.PI*2,l=-1.12+r*2.2;let c,h,u;if(r<.87){const f=r/.87,d=Math.pow(Math.sin(Math.max(0,Math.min(1,f))*Math.PI),.76),m=Math.exp(-(((r-.78)/.075)**2))*.055;c=.042+.245*d+m,h=.038+.215*d,u=.05*Math.sin(f*Math.PI)-.03*(1-f)}else{const f=(r-.87)/.13;c=.058*(1-.78*f*f),h=.054*(1-.8*f*f),u=-.045-.02*f}e.setXYZ(a,l,u+Math.cos(o)*c,Math.sin(o)*h)}const t=[],n=(a,r)=>{const o=a.index?a.toNonIndexed():a;o.attributes.uv&&o.deleteAttribute("uv"),o.computeVertexNormals();const l=o.attributes.position.count;o.setAttribute("aPart",new Ge(new Float32Array(l).fill(r),1)),t.push(o)};n(s,0),((a,r,o)=>{const l=new Gr;l.moveTo(a[0][0],a[0][1]);for(let h=1;h<a.length;h++)l.lineTo(a[h][0],a[h][1]);l.closePath();const c=new Fa(l,{depth:r,bevelEnabled:!0,bevelThickness:r*.45,bevelSize:r*.35,bevelSegments:2});return c.translate(0,0,-r*.5),n(c,o),c})([[.16,.18,0],[-.04,.34,0],[-.24,.47,0],[-.2,.31,0],[-.28,.16,0]],.026,1);for(const a of[-1,1]){const r=new gt(1,1,6,8),o=r.attributes.position;for(let l=0;l<o.count;l++){const c=r.attributes.uv.getY(l),h=r.attributes.uv.getX(l)-.5,u=.21*(1-.74*c*c)+.03*(1-c),f=-.22*c-.07*c*c;o.setXYZ(l,.3+f+h*u,-.12-.17*c,a*(.13+.24*c))}n(r,1)}for(const a of[-1,1]){const r=new gt(1,1,6,10),o=r.attributes.position;for(let l=0;l<o.count;l++){const c=r.attributes.uv.getY(l),h=r.attributes.uv.getX(l)-.5,u=.27*(1-.74*c*c)+.04*(1-c),f=-.15*c-.11*c*c,d=.03*c*c;o.setXYZ(l,-1.06+f+h*u,-.015+d,a*(.015+.4*c))}n(r,1)}return Ut(t)}function bf(s="vec3(.96,.98,1.)"){return Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze})}function jb(s){const n=Xb(),i=new Float32Array([0,2.1,4.2]);n.setAttribute("aPhase",new vi(i,1));const a=Ke(`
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
    }`,ka+`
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
    }`,{side:Ze}),r=new wt(n,a,3);r.frustumCulled=!1,s.add(r);const o=new gt(6.8,6.8).rotateX(-Math.PI/2),l=new Float32Array(24),c=new vi(l,4);o.setAttribute("aRing",c);const h=new wt(o,bf(),6);h.frustumCulled=!1,h.renderOrder=2,s.add(h);const u=Array.from({length:6},()=>new ft(0,-50,0,-1)),f=52,d=6*f,m=en(821),x=new Float32Array(d*3),g=new Float32Array(d*4);for(let ce=0;ce<6;ce++)for(let ge=0;ge<f;ge++){const xe=ce*f+ge;x[xe*3]=ce,x[xe*3+1]=m(),x[xe*3+2]=m(),g[xe*4]=m(),g[xe*4+1]=m(),g[xe*4+2]=m(),g[xe*4+3]=ce%2}const p=new ot;p.setAttribute("position",new mt(x,3)),p.setAttribute("aMeta",new mt(g,4));const _=Ke(`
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
    }`,{uniforms:{...Se,uDolphinSplash:{value:u}},transparent:!0,depthWrite:!1}),b=new Fs(p,_);b.frustumCulled=!1,b.renderOrder=3,s.add(b);const v=[{delay:0,lat:0,along:0,scale:1.06,bank:.12},{delay:.34,lat:-1.75,along:-1.25,scale:.95,bank:-.1},{delay:.66,lat:1.65,along:-2.15,scale:.88,bank:.15}],M=9.5,y=1.95,R=9.4,E=3.45,S=-1.15,w=.092,D=.908,N=new pt;let B=-1,W=!1,G=0,X=0,A=1,U=0,k=0,te=1,ee=0,le=0;return ce=>{const ge=Se.uSea.value,xe=Se.uTravel.value.x,ie=Se.uTravel.value.y,he=ce+7.7,be=Math.floor(he/M),ae=he-be*M;if(be!==B){B=be;const{fx:C,fz:O,rx:$,rz:Y}=xl(),F=lt(1.5,5.5,Math.abs(Se.uSpeed.value)),j=be%2===1,Z=tt(j?-7.6:13.4,j?16.5:14.2,F),ne=tt(j?-13.8:-10.8,j?9.2:-9,F);G=C*Z+$*ne,X=O*Z+Y*ne;const ue=j?1:-1,pe=C*.92+$*(.38*ue),P=O*.92+Y*(.38*ue),T=Math.hypot(pe,P)||1;A=pe/T,U=P/T,k=-U,te=A,ee=xe,le=ie;const V=xe+G,se=ie+X;W=Cs(V,se,19)||Cs(V+A*5,se+U*5,16)||Cs(V-A*5,se-U*5,16)}const z=ae<y+2.7&&!W;if(r.visible=z,h.visible=z,b.visible=z,!z)return;const H=xe-ee,K=ie-le;for(let C=0;C<3;C++){const O=v[C],$=ae-O.delay,Y=$/y,F=G+A*O.along+k*O.lat-H*.65,j=X+U*O.along+te*O.lat-K*.65;if(Y>=0&&Y<=1){const ne=(Y-.5)*R,ue=F+A*ne,pe=j+U*ne,P=On(ue,pe,xe,ie,ce,ge),T=S+4*Y*(1-Y)*E,V=4*(1-2*Y)*E,se=Math.atan2(V,R),me=Math.atan2(-U,A);N.position.set(ue,P+T,pe),N.rotation.set(0,me,se,"YXZ"),N.rotateX(O.bank*Math.sin(Y*Math.PI)),N.scale.setScalar(O.scale)}else N.position.set(0,-50,0),N.scale.setScalar(0);N.updateMatrix(),r.setMatrixAt(C,N.matrix);const Z=[[C*2,w],[C*2+1,D]];for(const[ne,ue]of Z){const pe=$-ue*y,P=(ue-.5)*R,T=G+A*(O.along+P)+k*O.lat-H,V=X+U*(O.along+P)+te*O.lat-K,se=On(T,V,xe,ie,ce,ge);if(pe>=0&&pe<1.85){const me=pe/1.85;l[ne*4]=me,N.position.set(T,se+.05,V),N.rotation.set(0,C*1.7+ne,0),N.scale.setScalar(.82+me*.42),N.updateMatrix(),h.setMatrixAt(ne,N.matrix),u[ne].set(T,V,se,pe)}else l[ne*4]=-1,N.position.set(0,-50,0),N.scale.setScalar(0),N.updateMatrix(),h.setMatrixAt(ne,N.matrix),u[ne].set(0,-50,0,-1)}}r.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0}}function qb(){const s=new gt(1,1,10,14),e=s.attributes.position;for(let r=0;r<e.count;r++){const o=s.attributes.uv.getY(r),l=s.attributes.uv.getX(r)*Math.PI*2,c=Math.sqrt(Math.max(0,1-(2*o-1)**2))*(.34+.84*o)+.1*(1-o);e.setXYZ(r,o*.76-.38,Math.cos(l)*c*.1,Math.sin(l)*c*.078)}const t=[],n=(r,o)=>{const l=r.index?r.toNonIndexed():r;l.attributes.uv&&l.deleteAttribute("uv"),l.computeVertexNormals();const c=l.attributes.position.count;l.setAttribute("aPart",new Ge(new Float32Array(c).fill(o),1)),t.push(l)};n(s,0);const i=new ot,a=[-.34,0,0,-.56,.14,0,-.62,.11,0,-.48,0,0,-.65,-.18,0,-.58,-.21,0];i.setAttribute("position",new Ge(a,3)),i.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]),n(i,0);for(const r of[-1,1]){const o=new gt(1,1,5,10),l=o.attributes.position;for(let u=0;u<l.count;u++){const f=o.attributes.uv.getY(u),d=o.attributes.uv.getX(u)-.5,m=.23*(1-.66*f*f)+.042*(1-f),x=-.22*f-.07*f*f,g=.065*f+.028*Math.sin(f*Math.PI);l.setXYZ(u,.18+x+d*m,.018+g,r*(.05+.56*f))}n(o,1);const c=new gt(1,1,3,5),h=c.attributes.position;for(let u=0;u<h.count;u++){const f=c.attributes.uv.getY(u),d=c.attributes.uv.getX(u)-.5,m=.105*(1-.7*f*f);h.setXYZ(u,-.15-.09*f+d*m,-.018+.02*f,r*(.035+.2*f))}n(c,1)}return Ut(t)}function Yb(s){const t=qb(),n=Ke(`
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
    }`,{transparent:!0,depthWrite:!1,side:Ze}),i=new wt(t,n,5);i.frustumCulled=!1,i.renderOrder=3,s.add(i);const a=new gt(3.4,3.4).rotateX(-Math.PI/2),r=new Float32Array(20),o=new vi(r,4);a.setAttribute("aRing",o);const l=new wt(a,bf("vec3(.95,.98,1.)"),5);l.frustumCulled=!1,l.renderOrder=2,s.add(l);const c=Array.from({length:5},()=>({active:!1,age:0,delay:0,dur:1.5,startWX:0,startWZ:0,vx:0,vz:0,peak:1,side:1,scale:1,splashAge:-1,splashWX:0,splashWZ:0})),h=en(947),u=new pt;let f=-1,d=.65;return m=>{const x=f<0?0:Ct(m-f,0,.1);f=m;const g=Se.uSpeed.value,p=Math.abs(g),_=Se.uSea.value,b=Se.uTravel.value.x,v=Se.uTravel.value.y;if(p>2.8){if(d-=x,d<=0){const{bowX:R,bowZ:E,fx:S,fz:w,rx:D,rz:N}=xl(),B=g>=0?1:-1,W=S*B,G=w*B,X=D*B,A=N*B,U=B>0?R:-R*.85,k=B>0?E:-E*.85,te=4+Math.floor(h()*2),ee=p*1.04+1.6;let le=0;for(let ce=0;ce<5;ce++){const ge=c[ce];if(ce>=te||ge.active)continue;const xe=ce%2===0?-1:1,ie=2.35+h()*.85,he=-1.6+ce*.52+h()*.45,be=b+U+W*he+X*xe*ie,ae=v+k+G*he+A*xe*ie;if(Cs(be,ae,11))continue;const z=(2.8+h()*2.1)*xe,H=W*(ee+h()*1.4)+X*z,K=G*(ee+h()*1.4)+A*z;ge.active=!0,ge.age=0,ge.delay=ce*.08+h()*.05,ge.dur=1.45+h()*.42,ge.startWX=be,ge.startWZ=ae,ge.vx=H,ge.vz=K,ge.peak=1.05+h()*.55,ge.side=xe,ge.scale=1.18+h()*.28,ge.splashAge=-1,le++}d=le>0?2.6+h()*1.8:1.2}}else d=Math.min(d,.65);let M=!1,y=!1;for(let R=0;R<5;R++){const E=c[R];if(E.active){E.age+=x;const S=E.age-E.delay;if(S>=0&&S<=E.dur){M=!0;const w=S/E.dur,D=E.startWX+E.vx*S-b,N=E.startWZ+E.vz*S-v,B=On(D,N,b,v,m,_),W=Math.pow(Math.sin(w*Math.PI),.68),G=.08*Math.sin(w*Math.PI*3),X=B+.16+W*E.peak+G*Math.sin(w*Math.PI),A=.68*Math.pow(Math.max(.01,Math.sin(w*Math.PI)),-.32)*Math.cos(w*Math.PI)*Math.PI*E.peak/E.dur,U=Math.hypot(E.vx,E.vz)||1,k=Ct(Math.atan2(A,U),-.45,.48),te=Math.atan2(-E.vz,E.vx);u.position.set(D,X,N),u.rotation.set(0,te,k,"YXZ"),u.rotateX(E.side*.24*Math.sin(w*Math.PI)),u.scale.setScalar(E.scale),u.updateMatrix(),i.setMatrixAt(R,u.matrix)}else S>E.dur?(E.active=!1,E.splashWX=E.startWX+E.vx*E.dur,E.splashWZ=E.startWZ+E.vz*E.dur,E.splashAge=0,u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(R,u.matrix)):(u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(R,u.matrix))}else u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),i.setMatrixAt(R,u.matrix);if(E.splashAge>=0)if(E.splashAge+=x,E.splashAge<1.15){y=!0;const S=E.splashAge/1.15,w=E.splashWX-b,D=E.splashWZ-v,N=On(w,D,b,v,m,_);r[R*4]=S,u.position.set(w,N+.05,D),u.rotation.set(0,R*1.3,0),u.scale.setScalar(.75+S*.55),u.updateMatrix(),l.setMatrixAt(R,u.matrix)}else E.splashAge=-1,r[R*4]=-1,u.position.set(0,-50,0),u.scale.setScalar(0),u.updateMatrix(),l.setMatrixAt(R,u.matrix);else r[R*4]=-1}i.visible=M,l.visible=y,M&&(i.instanceMatrix.needsUpdate=!0),y&&(l.instanceMatrix.needsUpdate=!0,o.needsUpdate=!0)}}function Kb(s){const i=new ot,a=[],r=[],o=[],l=.435,c=.29,h=.093,u=.023;for(let ee=0;ee<=64;ee++){const le=ee/64,ce=le*Math.PI,ge=l-Math.cos(ce)*c,xe=Math.sin(ce)*h-.006;for(let ie=0;ie<=10;ie++){const he=ie/10,be=(he-.35)*u,ae=-Math.cos(ce)*be*1.45,z=Math.sin(ce)*be,H=ge+ae,K=xe+z,C=Math.cos(K);a.push(420*C*Math.sin(H),420*Math.sin(K),-420*C*Math.cos(H)),r.push(le,he)}}for(let ee=0;ee<64;ee++)for(let le=0;le<10;le++){const ce=ee*11+le,ge=ce+10+1;o.push(ce,ge,ce+1,ge,ge+1,ce+1)}i.setAttribute("position",new Ge(a,3)),i.setAttribute("uv",new Ge(r,2)),i.setIndex(o);const f={value:0},d=Ke(`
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
    }`,{uniforms:{...Se,uRainbow:f},transparent:!0,depthWrite:!1,side:Ze}),m=new He(i,d);m.frustumCulled=!1,m.renderOrder=3,s.add(m);const x=2,g=new gt(1,1,12,2),p=new Float32Array(x*4),_=new vi(p,4);g.setAttribute("aMeteor",_);const b=Ke(`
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
    }`,{transparent:!0,depthWrite:!1,blending:mi,side:Ze}),v=new wt(g,b,x);v.frustumCulled=!1,v.renderOrder=3,s.add(v);const M=Array.from({length:x},()=>({active:!1,age:0,dur:1.3,az0:.3,el0:.095,dAz:.22,dEl:-.05,len:56,wid:1.35,seed:0})),y=en(1031),R=new pt,E=new I,S=new I,w=new I,D=new I,N=new I,B=new I,W=new Ie,G=(ee,le,ce,ge)=>{const xe=Math.cos(le);return ge.set(ce*xe*Math.sin(ee),ce*Math.sin(le),-ce*xe*Math.cos(ee))};let X=-1,A=0,U=0,k=1.2,te=0;return ee=>{const le=X<0?0:Ct(ee-X,0,.1);X=ee;const ce=Se.uRain.value,ge=Se.uNight.value,xe=Se.uClear.value;ce>.35?A=Math.min(1,A+le*.55):A>0&&(A=Math.max(0,A-le*.032));const ie=A>.18&&ce<.44&&ge<.48?lt(.44,.12,ce)*lt(.18,.42,A)*lt(.48,.12,ge):0;U=tt(U,ie,1-Math.exp(-le*(ie>U?1.35:.65)));const he=xe>.68&&ce<.08&&ge<.25?.24*lt(.68,.95,xe)*lt(.25,.05,ge)*(.45+.55*Math.sin(ee*.12+.6)):0,be=Math.max(U,he);f.value=be,m.visible=be>.005;const ae=lt(.35,.65,ge)*(1-.68*lt(.21,.82,ce));if(ge>.35){if(k-=le,k<=0){const K=M.find(C=>!C.active);if(K){te++;const C=te%5!==0,O=C?-.12+y()*.58:y()*Math.PI*2,$=C?.084+y()*.032:.085+y()*.09,Y=O>.2?-1:1;K.active=!0,K.age=0,K.dur=1.25+y()*.45,K.az0=O,K.el0=$,K.dAz=Y*(.22+y()*.16),K.dEl=-(.046+y()*.032),K.len=72+y()*34,K.wid=3.6+y()*1.2,K.seed=y()}k=2.8+y()*3}}else k=Math.min(k,1.2);let z=!1;const H=440;for(let K=0;K<x;K++){const C=M[K];if(C.active){C.age+=le;const O=C.age/C.dur;if(O>=1||ae<.01){C.active=!1,p[K*4]=0,R.position.set(0,-500,0),R.scale.setScalar(0),R.updateMatrix(),v.setMatrixAt(K,R.matrix);continue}z=!0;const $=Math.pow(O,.88),Y=C.az0+C.dAz*$,F=C.el0+C.dEl*$;G(Y,F,H,E),G(Y+C.dAz*.05,F+C.dEl*.05,H,S).sub(E).normalize(),w.copy(E).negate().normalize(),D.crossVectors(w,S).normalize(),w.crossVectors(S,D).normalize();const j=C.len*(.45+.55*lt(0,.28,O))*(1-.25*lt(.72,1,O));E.addScaledVector(S,-j*.42),N.copy(S).multiplyScalar(j),B.copy(D).multiplyScalar(C.wid),W.makeBasis(N,B,w),W.setPosition(E),v.setMatrixAt(K,W);const Z=lt(0,.16,O)*(1-lt(.62,1,O));p[K*4]=Z*ae,p[K*4+1]=1.15,p[K*4+2]=C.seed}else p[K*4]=0,R.position.set(0,-500,0),R.scale.setScalar(0),R.updateMatrix(),v.setMatrixAt(K,R.matrix)}v.visible=z,z&&(v.instanceMatrix.needsUpdate=!0,_.needsUpdate=!0)}}async function $b(s){const e=new kt;s.add(e);const t=new kt;t.position.set(Jn.x,1.025*(Kn-1),Jn.y),t.scale.setScalar(Kn),e.add(t),await wb(t);const n=Nb(s,e),i=Hb(s,e),a=Zb(),r=Wb(s),o=jb(s),l=Yb(s),c=Kb(s);e.add(a);const h=new di([[-16,-5],[-2,1.5],[10,4],[19,-6],[32,-27]].map(([d,m])=>new I(d,0,m))),u=new I,f=new I;return d=>{e.position.set(-Se.uTravel.value.x,0,-Se.uTravel.value.y),n(d),i(d),r(d),o(d),l(d),c(d);const m=d%79;if(Se.uWhaleTime.value=m,a.visible=m>18&&m<24.6,m>28)return;const x=Math.min(m/21,1);h.getPointAt(x,u),h.getTangentAt(x,f),Se.uWhale.value.set(u.x,u.z,f.x,f.z);const g=lt(18,21.7,m);a.rotation.set(-1.37*g-.57*lt(21.7,24.4,m),Math.atan2(-f.x,-f.z),.19*Math.sin(m*1.6),"YXZ"),a.position.set(u.x,-3.66-3.8*lt(21.7,24.6,m),u.z)}}function Zb(){const s=[[0,.97],[.9,.91],[2,.6],[3.4,.29],[4.2,.2],[4.53,.094]],t=[new za(s.map(([o,l])=>new de(l,o)),32).rotateX(Math.PI/2)];for(const o of[-1,1]){const l=new gt(1,1,42,24),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=l.attributes.uv.getX(h),f=2*Math.PI*l.attributes.uv.getY(h),d=3.46+1.13*(1-Math.exp(-u*6))+1.11*u**4,m=4.55+.55*(1-Math.exp(-u*22))+.76*u**2-.16*u+.019*Math.sin(68*u),x=.5-.5*Math.cos(f);c.setXYZ(h,o*2.52*u,.28*u*u+.118*(1-u)*Math.sin(f),tt(d,m,x))}l.computeVertexNormals(),t.push(l)}const n=new He(Ut(t),Ke(fn,`
    void main(){
      vec3 d=normalize(vW-cameraPosition);
      vec3 n=faceforward(normalize(vN),d,normalize(vN));
      float mottle=fb(vP.xz*1.16)+.32*grain(vP.xz*.29);
      float scallop=smoothstep(4.72,4.92,vP.z-.78*sq(vP.x/2.52)+.18*(mottle-.5));
      vec3 skin=mix(vec3(.026,.065,.096),vec3(.385,.528,.56),scallop*(.28+.72*mottle));
      skin+=vec3(.24,.47,.54)*(.22*abs(n.y)+.14*mottle);
      skin+=sunColor()*(.56*pow(1.-sat(abs(dot(d,n))),4.)+.26*sat(dot(n,sun)));
      float fog=.18+.42*rainCover()+.25*(1.-smoothstep(-1.3,-.35,vW.y));
      gl_FragColor=vec4(mix(skin*(1.-.76*uNight),horizon(d),fog),1.);
    }`,{side:Ze})),i=en(591),a=new ot;a.setAttribute("position",new Ge(Array.from({length:960*3},i),3));const r=new Fs(a,Ke(`
    varying float opacity;
    uniform float uWhaleTime;
    void main(){
      float t=uWhaleTime;
      float f=fract(position.y+uTime*1.65),s=abs(position.x*2.-1.);
      float h=3.46+1.13*(1.-exp(-s*6.))+1.11*pow(s,4.);
      vec3 w=(modelMatrix*vec4((position.x-.5)*5.,.28*s*s,h,1.)).xyz;
      opacity=.52*(1.-f)*smoothstep(-1.,-.4,w.y);
      w.y-=2.32*f*f;
      w.x+=f*(position.z-.41)*.44;
      if(position.z<.57){
        float angle=position.x*6.283;
        vec3 center=(modelMatrix*vec4(0.,0.,3.,1.)).xyz;
        float kick=gauss((t-20.2)*1.7)+gauss((t-23.1)*2.1);
        w.xz=center.xz+vec2(cos(angle),sin(angle))*(.28+f*(1.62+kick));
        w.y=-1.13+4.*f*(1.-f)*(.36+kick*1.38)*position.z*1.75;
        opacity=.64*(1.-f)*smoothstep(19.2,20.,t)*(1.-smoothstep(23.3,24.5,t));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      gl_PointSize=(1.1+position.z*1.6)*uSize.y/900.;
    }`,`
    varying float opacity;
    void main(){
      gl_FragColor=vec4(mix(vec3(1.,.92,.77),vec3(.49,.7,.94),uNight),opacity*(1.-smoothstep(.16,.5,length(gl_PointCoord-.5))));
    }`,{transparent:!0,depthWrite:!1}));return r.frustumCulled=!1,n.add(r),n}function zr(s,e=192){return new za(s.map(([t,n])=>new de(n,t)),e).rotateZ(-Math.PI/2)}const Jb=ka+`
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
}`;function Qb(s,e){const t=[En[0],[-4.926,.451],[-4.92,.487],[-4.891,.516],[-4.844,.525],[-4.77,.514],[-4.69,.502],[-4.59,.497],...En.slice(2,-1).map(([r,o])=>[r+.116*_t.smoothstep(r,3.28,4.11),o+.072]),[4.221,.666],[4.205,.581],[4.171,.464],[4.158,.326],[4.155,0]],n=new He(zr(En),Ke(fn,`
    void main(){
      float f=abs(dot(normalize(vN),normalize(cameraPosition-vW)));
      float wall=smoothstep(.82,1.59,length(vP.yz));
      float base=smoothstep(3.75,4.11,vP.x);
      float alpha=.021+.31*pow(1.-f,2.);
      gl_FragColor=vec4(.34,.76,.76,mix(alpha,.018+.11*wall,base));
    }`,{transparent:!0,depthWrite:!1,side:Ze}));n.renderOrder=4;const i=new cl(t.map(([r,o])=>new de(r,o))),a=new He(zr(i.getPoints((t.length-1)*4).map(r=>r.toArray())),Ke(fn,Jb,{transparent:!0,depthWrite:!1}));return a.renderOrder=10,a.onBeforeRender=()=>e.copyFramebufferToTexture(Se.uScreen.value),s.add(n,a),a}const e2=`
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
}`;function t2(s){const e=new He(new gt(8.72,Bc,244,108).rotateX(-Math.PI/2).translate(-.21,0,0),Ke(fn.replace("vP=position;","vP=position;vP.y=water(vP.xz);").replace("vec4(position,","vec4(vP,"),e2,{side:Ze,transparent:!0,depthWrite:!1,forceSinglePass:!0}));e.renderOrder=2;const t=zr(En),n=new He(t,Ke(fn,ka+`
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
    }`,{side:Yt})),i=new He(t,Ke(fn,`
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
    }`,{transparent:!0,depthWrite:!1}));i.renderOrder=3;const a=new He(t,Ke(fn,`
    void main(){
      float h=vP.y-water(vP.xz);
      float a=smoothstep(0.,.08,h)*(1.-smoothstep(.78,1.65,vP.y));
      vec3 c=lighting(vec3(.056,.229,.272),vec3(.21,.52,.59),vec3(.018,.084,.135));
      gl_FragColor=vec4(c,a*.57);
    }`,{side:Yt,transparent:!0,depthWrite:!1}));a.renderOrder=1,s.add(n,i,e,a)}function hu(s,e){const t=new gt(1,1,16,24),n=t.attributes.position;for(let h=0;h<n.count;h++){const u=t.attributes.uv.getY(h),f=t.attributes.uv.getX(h)*Math.PI*2,d=Math.sqrt(1-(2*u-1)**2)*(.33+.91*u)+.135*(1-u);n.setXYZ(h,u*.78-.31,Math.cos(f)*d*(e?.254:.179),Math.sin(f)*d*.102)}const i=[t];function a(h){const u=new ot;u.setAttribute("position",new Ge(h.flat(),3));const f=[];for(let d=2;d<h.length;d++)f.push(0,d-1,d);i.push(u.setIndex(f))}a([[-.255,0,0],[-.48,.176,0],[-.54,.157,0],[-.47,0,0],[-.54,-.157,0],[-.48,-.176,0]]),a([[.25,.09,0],[.11,e?.27:.21,0],[-.18,.152,0],[-.25,.052,0],[-.13,.033,0]]),a([[.03,-.09,0],[-.17,-.19,0],[-.21,-.065,0]]);for(const h of[-1,1])a([[.19,0,h*.07],[.11,-.073,h*.09],[-.065,-.105,h*.156],[-.02,-.03,h*.135]]);const r=new ht(.033,12,8);for(const h of[-1,1])i.push(r.clone().translate(.315,.035,h*.079));for(const[h,u]of i.entries()){u.deleteAttribute("uv"),u.deleteAttribute("normal");const f=u.attributes.position.count;u.setAttribute("part",new Ge(new Float32Array(f).fill(h===0?0:h<6?1:2),1))}const o=Ut(i);o.computeVertexNormals();const l=Ke(`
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
    }`,{side:Ze}),c=new wt(o,l,s);return c.frustumCulled=!1,c}function n2(){const s=new Ni,e=new kt,t=16077604,n=16773058;for(let i=0;i<7;i++){const a=.021-.0018*i;s.add(new ht(a,12,8).scale(1.25,1,.84).translate(.026-i*.015,.043-.001*Math.pow(i-2,2),0),i%2?n:t)}for(const i of[-1,1]){s.add(new ht(.005,10,7).translate(.043,.051,i*.012),1251096),s.add(new ht(.013,10,6).scale(1.5,.28,.63).rotateY(i*.46).translate(-.077,.026,i*.009),t);for(let a=0;a<5;a++){const r=.037-.014*a;s.line([[r,.039,0],[r+.013,.026,i*.016],[r+.005,0,i*.029]],.0018,n)}s.line([[.042,.043,0],[.071,.074,i*.013],[.118,.091,i*.047],[.153,.069,i*.069]],.0014,n)}return s.build(e),e}function i2(){const s=new Ni,e=new kt,t=en(237);for(const[n,i,a]of[[-1.43,1.05,.126],[-1.55,1.14,.081],[-.665,1.043,.086],[1.22,1.048,.118],[1.44,1.11,.088]])for(let r=0;r<45;r++){const o=r*2.4,l=a*Math.sin(o),c=a*Math.cos(o),h=Math.sqrt(r/45),u=n+l*h,f=i+c*h,d=Rt(u,f),m=a*(1.8-.79*h+t()*.33),x=[u,d+m,f];s.line([[u-l*.22,d-.035,f-c*.22],[u-l*.18,d+m*.55,f-c*.21],[u+l*.09,d+m*.83,f+c*.08],x],a*.079,r%3?14766665:15959138),s.add(new ht(a*.103,7,5).translate(...x),16760182)}return s.build(e),e.traverse(n=>{n instanceof He&&Nn(n.material,{sway:.006,leaf:!0})}),e}function uu(s=0,e="vec3(.29,.45,.94)",t="vec3(.45,1.,1.)"){const n=[],i=new ht(.094,48,16,0,Math.PI*2,0,1.79).scale(1,.76,1);n.push(i);for(let r=0;r<14;r++){const o=r*2.4,l=r<4?.023:.08,c=Array.from({length:10},(h,u)=>{const f=u/9,d=l*(1-.36*f)+.008*Math.sin(u+o);return new I(d*Math.sin(o),-.012-f*(.116+.041*Math.sin(o)),d*Math.cos(o))});n.push(new Ii(new di(c),18,r<4?.006:.0015,5))}const a=new He(Ut(n),Ke(`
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
    }`,{transparent:!0,depthWrite:!1,blending:mi,side:Ze}));return a.renderOrder=1,a}function s2(s){const e=new ht(1,8,6),t=Ke(`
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
    }`,{transparent:!0,depthWrite:!1}),n=new wt(e,t,s);return n.frustumCulled=!1,n.renderOrder=1,n}function a2(s){const e=hu(6,!1),t=hu(2,!0),n=n2(),i=uu(0),a=uu(2.1,"vec3(.44,.34,.92)","vec3(.62,.92,1.)");a.scale.setScalar(.72);const r=[[-1.44,1.03],[-.65,1.04],[.62,1.01],[1.24,1.03],[1.56,.96]],o=18,l=s2(o),c=Array.from({length:o},(f,d)=>({vent:r[d%r.length],phase:d/o+.13*(d%3),speed:.12+.055*(d%4),size:.009+.0065*(d*7%5)/4,drift:(d%2?1:-1)*(.012+.008*(d%3))}));s.add(e,t,n,i,a,l,i2());const h=new pt,u=new I;return f=>{const d=f.time;for(const v of[e,t]){const M=v===t;for(let y=0;y<v.count;y++){const R=M?.204-y*.048:.152+.037*Math.sin(12*y+2),E=(S,w)=>{const D=M?S*.86+y*2.5:S*.42-.059*y+1.21,N=M?-1.21+.36*Math.sin(D):.12+1.16*Math.cos(D)+.215*(y-2.5),B=lt(.85,.09,Math.abs(N-f.pos.x))*lt(.03,.23,f.drift.length()),W=M?1.09+.106*Math.cos(D):1.255+.085*Math.sin(D)+.038*Math.sin(y*3.71)+.023*B,G=Math.max(Rt(N,W),-Math.sqrt(hi(N)**2-W*W)),X=f.height(N,W),A=.56+.105*Math.sin(S*1.65+y*4.5)+(y%2?1:-1)*(.095+.114*B);w.set(N,Ct(tt(G,X,A),G+.065,X-.066),W)};E(d,h.position),E(d+.04,u),u.sub(h.position),h.rotation.set(0,Math.atan2(-u.z,u.x),Ct(u.y/(u.length()+.001),-.27,.27),"YXZ"),h.scale.setScalar(R),h.updateMatrix(),v.setMatrixAt(y,h.matrix)}v.instanceMatrix.needsUpdate=!0}const m=1.64+.21*Math.sin(d*.48),x=1.128+.05*Math.cos(d*.48);i.position.set(m,Math.min(f.height(m,x)-.115,-.675+.043*Math.sin(d*3.1)),x),i.rotation.z=.19*Math.cos(d*.73);const g=-1.18+.19*Math.cos(d*.41),p=1.06+.055*Math.sin(d*.41),_=Math.max(Rt(g,p),-Math.sqrt(Math.max(.01,hi(g)**2-p*p)));a.position.set(g,Ct(-.72+.038*Math.sin(d*3.1+2.1),_+.16,f.height(g,p)-.12),p),a.rotation.z=-.16*Math.sin(d*.66);const b=-.922+.051*Math.sin(d*.82);n.position.set(b,Rt(b,1.138)+.024+.008*Math.sin(d*4),1.138),n.rotation.y=.31*Math.sin(d*.92);for(let v=0;v<o;v++){const M=c[v],y=(d*M.speed+M.phase)%1,R=M.vent[0]+Math.sin(d*2.1+v*1.9)*M.drift+.025*y*Math.cos(v),E=M.vent[1]+Math.cos(d*1.8+v*2.3)*M.drift*.7,S=Rt(R,E)+.02,w=f.height(R,E)-.015,D=tt(S,Math.max(S+.05,w),y),N=M.size*(.75+.45*y)*(1-.35*Math.max(0,(y-.82)/.18));h.position.set(R,D,E),h.rotation.set(0,0,0),h.scale.set(N,N*(.9+.18*Math.sin(d*5+v)),N),h.updateMatrix(),l.setMatrixAt(v,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function r2(){const s=document.createElement("canvas");s.width=256,s.height=384;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,384);t.addColorStop(0,"#ead7b1"),t.addColorStop(.5,"#e2c99c"),t.addColorStop(1,"#cfa977"),e.fillStyle=t,e.fillRect(0,0,256,384),e.strokeStyle="#7a4f2d",e.lineWidth=4,e.strokeRect(18,22,220,340),e.strokeStyle="#a8794d",e.lineWidth=1.5,e.strokeRect(26,30,204,324),e.beginPath(),e.arc(128,54,14,0,Math.PI*2),e.fillStyle="#5c3a21",e.fill(),e.beginPath(),e.arc(128,54,9,0,Math.PI*2),e.fillStyle="#2a1a10",e.fill(),e.save(),e.translate(128,154),e.strokeStyle="#5a3620",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,42,0,Math.PI*2),e.stroke();for(let i=0;i<8;i++){const a=i%2?32:52;e.beginPath(),e.moveTo(0,-a),e.lineTo(7,-10),e.lineTo(0,0),e.lineTo(-7,-10),e.closePath(),e.fillStyle=i%2?"#8c5a34":"#472b19",e.fill(),e.rotate(Math.PI/4)}e.restore(),e.strokeStyle="#583823",e.lineWidth=3.2,e.lineCap="round";for(const[i,a,r]of[[242,136,3.5],[270,118,2.8],[298,142,3.2],[326,88,2.5]]){e.beginPath();for(let o=0;o<=a;o+=8){const l=128-a/2+o,c=i+Math.sin(o*.17+i)*r;o===0?e.moveTo(l,c):e.lineTo(l,c)}e.stroke()}const n=new al(s);return n.colorSpace=It,n.anisotropy=8,n}function o2(){const s=new kt,e=zr([[-5.45,0],[-5.45,.433],[-5.447,.456],[-5.438,.474],[-5.422,.485],[-5.4,.49],[-5.37,.491],[-5.04,.491],[-5.012,.489],[-4.99,.483],[-4.976,.47],[-4.965,.436],[-4.953,.423],[-4.91,.422],[-4.76,.415],[-4.03,.409],[-3.997,.382],[-3.997,0]]);s.add(new He(e,Ke(fn,`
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
    }`)));const t=Ke(fn,`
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
    }`,{side:Ze}),n=Ke(fn,`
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
    }`,{side:Ze}),i=[new Ye(.12,.142,.026,28).rotateZ(Math.PI/2).translate(-5.463,0,0),new Ye(.044,.058,.058,20).rotateZ(Math.PI/2).translate(-5.494,0,0),new Ft(.038,.015,10,24).translate(-5.53,0,0),new Ft(.145,.018,12,36).rotateX(.46).rotateY(Math.PI/2-.22).translate(-5.545,-.128,.062)],a=new I(-4.57,-.312,.412),r=new I(-4.68,-.555,.342),o=new ln(.08,.32,-.14),l=new I(0,-.032,.005).applyEuler(o).add(r);i.push(new Ft(.014,.0042,8,18).rotateX(o.x).rotateY(o.y).rotateZ(o.z).translate(l.x,l.y,l.z));for(const N of i)N.deleteAttribute("uv");s.add(new He(Ut(i),t));const c=N=>N<-4.59?_t.lerp(.502,.497,(N+4.69)/.1):_t.lerp(.497,.501,(N+4.59)/.11),h=[],u=5,f=180,d=[],m=Math.atan2(a.y,a.z);for(let N=0;N<=f;N++){const B=N/f,W=-4.67+B*.195+.003*Math.sin(B*Math.PI*14),G=m+B*u*Math.PI*2,X=c(W)+.0155+.0022*Math.sin(G*3+B*9);d.push(new I(W,Math.sin(G)*X,Math.cos(G)*X))}d[0].lerp(a,.45),d[f].lerp(a,.45),h.push(new Ii(new di(d),180,.0145,7,!1));for(const[N,B,W,G,X]of[[-.012,-.005,.006,.3,.5],[.014,-.008,.008,-.4,.2]])h.push(new Ft(.025,.0125,8,16).rotateX(G).rotateY(X).translate(a.x+N,a.y+B,a.z+W));const x=new I(-4.49,-.57,.395);h.push(new Ii(new di([a,new I(-4.525,-.445,.418),x.clone().add(new I(0,.055,0))]),14,.0085,6,!1)),h.push(new Ii(new di([a,new I(-4.63,-.438,.386),l]),14,.0075,6,!1));for(const N of h)N.deleteAttribute("uv");s.add(new He(Ut(h),n));const g=new Ye(.088,.094,.026,36,2),p=g.attributes.position;for(let N=0;N<p.count;N++){const B=p.getX(N),W=p.getY(N),G=p.getZ(N),X=Math.hypot(B,G),A=Math.atan2(G,B),U=1+.085*Math.sin(A*5+1.1)+.05*Math.cos(A*3-.7)+.03*Math.sin(A*9),k=Math.exp(-(((X-.072)/.018)**2))*.008,te=X<.058?-.0045*(1-(X/.058)**2):0;p.setXYZ(N,B*U,W+(W>0?k+te:-k*.4),G*U)}g.computeVertexNormals(),g.rotateX(Math.PI/2).rotateY(.18).translate(x.x,x.y,x.z);const _=Ke(fn,`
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
    }`,{side:Ze});s.add(new He(g,_));const b=new Gr,v=.082,M=.225;b.moveTo(-v*.55,0),b.lineTo(v*.55,0),b.lineTo(v,-.045),b.lineTo(v,-M),b.lineTo(-v,-M),b.lineTo(-v,-.045),b.closePath();const y=new Fa(b,{depth:.009,bevelEnabled:!0,bevelSize:.0025,bevelThickness:.002,bevelSegments:2}),R=y.attributes.uv,E=y.attributes.position;for(let N=0;N<E.count;N++)R.setXY(N,(E.getX(N)+v)/(2*v),1+E.getY(N)/M);const S=r2(),w=Ke(`varying vec2 vUv;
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
     }`,{side:Ze});w.uniforms={...w.uniforms,uTag:{value:S}};const D=new He(y,w);return D.position.copy(r),D.rotation.copy(o),s.add(D),s}function c2(){const s=new kt,e=new Ni,t=[[-.76,.124,.285],[-.65,.18,.245],[-.45,.22,.196],[-.2,.236,.175],[.1,.237,.17],[.36,.203,.186],[.57,.132,.215],[.71,.057,.26],[.78,.005,.31]],n=(c,h,u)=>{const[f,d,m]=t[c];return[f*(.81+.19*h),-.146+(m+.146)*h,u*d*(.15+.9*Math.sin(h*1.92))]};function i(c,h){const u=new gt(1,1,c.length-1,1);c.forEach((f,d)=>f.forEach((m,x)=>u.attributes.position.setXYZ(d+x*c.length,...m))),u.computeVertexNormals(),e.add(u,h,"wood")}for(const c of[-1,1]){for(let h=0;h<12;h++)i(t.map((u,f)=>[n(f,h/12,c),n(f,(h+1)/12,c)]),h<4?5253144:h>8?In:[7750440,9787954,8669225][h%3]);for(const h of[.34,.43,.51,.59,.67,.75,.94,1])e.line(t.map((u,f)=>n(f,h,c)),h===1?.014:.005,h===1||h===.75?it:5319451);for(let h=0;h<t.length-1;h++){const[u,f,d]=n(h,1,c);if(e.rod([u,f,d],[u,f+.068,d],.008,Et),h>=2&&h<=4){const m=n(h,.845,c);m[2]+=c*.007,e.box(m,[.047,.044,.013],3941915),e.box([m[0],m[1],m[2]+c*.008],[.033,.032,.006],16759122,0,"lamp"),e.box([m[0],m[1]+.025,m[2]],[.055,.006,.018],it)}}e.line(t.map((h,u)=>{const[f,d,m]=n(u,1,c);return[f,d+.067,m]}),.009,Et)}for(const c of[0,8])i(Array.from({length:13},(h,u)=>[n(c,u/12,-1),n(c,u/12,1)]),Et);for(let c=-6;c<6;c++)i(t.map((h,u)=>[n(u,1,c/6),n(u,1,(c+1)/6)]),c%2?11826499:13538390);e.box([-.545,.286,0],[.295,.143,.276],Et);for(const c of[-1,1]){for(let h=0;h<5;h++)e.rod([-.684+h*.067,.253,.145*c],[-.684+h*.067,.354,.145*c],.007,it);e.rod([-.727,.346,.151*c],[-.386,.346,.151*c],.007,it),e.rod([-.733,.372,.153*c],[-.39,.372,.153*c],.008,it);for(let h=0;h<3;h++)e.ring([.474,.222+h*.009,.055*c],.041,.006,12423261)}e.box([-.545,.361,0],[.34,.025,.32],In);for(const c of[-1,1]){for(let g=0;g<4;g++)e.box([-.645+g*.067,.305,.14*c],[.048,.062,.009],6699292,0,"wood");for(const g of[-.58,-.49])e.add(new Ra(.019,16).translate(g,.301,c*.15),16759636,"lamp"),e.ring([g,.301,c*.15],.02,.004,it,!0);for(const g of[-.32,.244,.385])e.rod([g,.098,.231*c],[g,.226,.231*c],.009,4269334),e.line([[g-.025,.208,.219*c],[g,.126,.251*c],[g+.025,.208,.218*c]],.005,13015901);e.line([[.995,.423,0],[.846,.266,.024*c],[.641,.138,.081*c]],.004,un),e.rod([-.71,.3,c*.128],[-.71,.46,c*.128],.009,it),e.box([-.71,.44,c*.128],[.043,.068,.043],16764018,0,"lamp"),e.rod([-.71,.474,c*.128],[-.71,.505,c*.128],.041,Pt,.008);const h=-.655,u=.304,f=c*.159;for(let g=0;g<4;g++){const p=new Ft(.032,.0085,7,10,Math.PI/2).rotateZ(g*Math.PI/2).translate(h,u,f);e.add(p,g%2?16773590:vl)}const d=.585,m=.172,x=c*.142;e.rod([d+.02,m+.078,x-.014*c],[d,m+.082,x+.016*c],.008,Et),e.rod([d,m+.078,x+.008*c],[d,m-.048,x+.008*c],.0055,Pt),e.rod([d,m+.065,x-.028*c],[d,m+.065,x+.044*c],.0045,Et),e.line([[d-.042,m-.022,x+.008*c],[d,m-.054,x+.008*c],[d+.042,m-.022,x+.008*c]],.0055,Pt),e.ring([d,m+.084,x+.008*c],.012,.003,it,!0),e.line([[d,m+.088,x+.008*c],[d-.018,m+.112,x-.006*c],[d-.038,m+.092,x-.018*c]],.0032,Pt)}e.rod([-.472,.373,0],[-.472,.448,0],.012,Et,.01),e.ring([-.472,.412,0],.013,.003,it),e.add(new Ft(.048,.0065,8,28).rotateY(Math.PI/2).translate(-.456,.448,0),Et,"wood"),e.add(new Ft(.048,.0025,6,24).rotateY(Math.PI/2).translate(-.451,.448,0),it,"metal");for(let c=0;c<8;c++){const h=c*Math.PI/4;e.rod([-.456,.448,0],[-.456,.448+Math.sin(h)*.064,Math.cos(h)*.064],.0032,c%2?Et:it)}e.rod([-.398,.373,0],[-.398,.432,0],.014,Et,.011),e.add(new ht(.016,14,10,0,Math.PI*2,0,Math.PI/2).translate(-.398,.432,0),it,"metal"),e.box([-.408,.427,0],[.012,.012,.014],16761946,0,"lamp"),e.box([.08,.188,0],[.184,.045,.17],Et);for(let c=0;c<7;c++)e.box([.012+c*.023,.216,0],[.012,.012,.16],it);e.rod([.47,.205,0],[1.007,.431,0],.027,Et,.012),e.add(new ht(.018,12,8).translate(1.014,.434,0),it,"metal"),e.rod([.82,.352,0],[.78,.225,0],.006,Et,.004),e.line([[1.005,.43,0],[.78,.225,0],[.64,.16,0]],.0032,un);const a=[];for(const[c,h,u]of[[-.228,1.482,.598],[.319,1.315,.444]]){const f=[c-.038,h,0];e.rod([c,.166,0],f,.027,Et,.012,16);for(const b of[.245,.443,h-.23,h])e.rod([c-.025*b,b,0],[c-.025*b,b+.026,0],.033,it);const d=h-.215,m=c-.025*d;e.box([m,d,0],[.078,.014,.118],Et),e.ring([m,d+.032,0],.048,.004,it);for(const b of[-1,1])e.rod([m,d,b*.046],[m,d+.034,b*.046],.004,Pt);c<0&&(e.rod([f[0],h+.022,0],[f[0],h+.056,0],.014,it,.014),e.box([f[0],h+.062,0],[.028,.042,.028],16765562,0,"lamp"),e.rod([f[0],h+.083,0],[f[0],h+.108,0],.028,Pt,.005));const x=[c-.013,.449,.023],g=[c-u,.512,.098],p=[c-u*.76,h-.096,.071],_=[c-.034,h-.299,.023];e.rod(x,g,.015,Et,.01),e.rod(_,p,.014,Et,.009),e.rod(p,f,.004,un),e.rod([c-.034,h-.19,0],[c-u*.86,.269,-.12],.0027,un),e.rod([c-.038,h-.04,0],[c+.198,.21,-.162],.0028,un),e.rod([(p[0]+_[0])/2,(p[1]+_[1])/2,.047],f,.0035,un);for(let b=1;b<8;b++){const v=b/8;e.ring([c-.013-.021*v,.449+(h-.748)*v,0],.028,.003,it)}e.rod(g,[c-u*.84,.255,0],.004,un),a.push(ko(s,x,g,p,_,c<0?"main":"fore"));for(const b of[-1,1]){const v=[c,.229,b*.215];for(const M of[-.092,0,.092])e.rod([c+M,v[1],v[2]],[c-.032,h-.22,0],.004,un);for(let M=1;M<=11;M++){const y=M/14,R=.229+(h-.449)*y,E=v[2]*(1-y),S=c-.032*y;e.rod([S-.092*(1-y),R,E],[S+.092*(1-y),R,E],.0026,un)}}c<0&&a.push(ko(s,[f[0],h-.075,0],[c-.35,h-.1,0],[c-.35,h-.016,0],f,"flag"))}e.rod([-.266,1.482,0],[.281,1.315,0],.004,un);for(const[c,h,u]of[[1.007,1.315,.712],[.685,1.036,.37]]){const f=[.285,h,0],d=[c,.43,0];e.rod(f,d,.004,un),a.push(ko(s,d,[u,.391,.082],[.29,h-.038,.009],f))}s.scale.set(1.19,1.03,1.05),e.build(s);const r=Ri(.54);r.position.set(-.71,.44,.142);const o=Ri(.42);o.position.set(-.71,.44,-.142);const l=Ri(.36,"255,176,78");return l.position.set(-.266,1.544,0),s.add(r,o,l),{group:s,animate(c){for(const u of a)u(c,Se.uWind.value);const h=.74+.22*Se.uNight.value;r.material.opacity=h,o.material.opacity=h*.85,l.material.opacity=(.18+.88*Se.uLight.value)*(1-.68*Se.uDay.value)*(.92+.08*Math.sin(c*3.3))}}}function Ri(s,e="255,143,38"){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);for(const[o,l]of[[0,1],[.1,.65],[.25,.25],[.5,.078],[1,0]])i.addColorStop(o,`rgba(${e},${l})`);n.fillStyle=i,n.fillRect(0,0,128,128);const a=new al(t);a.colorSpace=It;const r=new sp(new ku({map:a,blending:mi,depthWrite:!1}));return r.scale.setScalar(s),r.renderOrder=5,r}function l2(){const s=new kt,e=new Ni,t=15567414,n=16772040,i=9979172,a=(r,o,l)=>e.add(new ht(1,20,14).scale(...o).translate(...r),l);a([0,.041,-.05],[.059,.046,.091],t),a([0,.037,.014],[.046,.034,.042],n),a([0,.074,.023],[.054,.046,.044],t);for(const r of[-1,1]){e.rod([r*.031,.099,.019],[r*.042,.137,.019],.023,t,.002,4),e.rod([r*.032,.105,.033],[r*.041,.127,.024],.012,13793636,.001,4),a([r*.021,.012,.045],[.016,.014,.027],n),a([r*.011,.06,.062],[.016,.013,.008],n),e.line([[r*.012,.079,.065],[r*.022,.076,.064],[r*.034,.08,.057]],.0024,3482140);for(const o of[.057,.062])e.rod([r*.017,o,.069],[r*.061,o-.003,.069],8e-4,n);for(let o=0;o<3;o++){const l=-.036-o*.025;e.line([[0,.086,l],[r*.038,.077,l-.006],[r*.054,.056,l]],.004,i)}}for(let r=-1;r<=1;r++)e.rod([.014*r,.111,.048],[.011*r,.093,.063],.004,i,.001);return a([0,.067,.07],[.006,.004,.003],7418917),e.line([[0,.035,-.125],[.06,.04,-.108],[.063,.019,-.011],[.048,.014,.028]],.013,t),e.build(s),s.position.set(1.788,.012,-.112),s}function h2(){const s=new kt,e=new kt,t=en(678),n=.895;e.scale.y=n,s.add(e);let i=new Ni;const a=9602162,r=16772553,o=[];function l(A,U,k,te=s){const ee=new Ot({color:5913891,emissive:16745252}),le=new He(new Gt(...U),ee),ce=Ri(k);le.position.set(...A),ce.position.copy(le.position),ce.position.z+=U[2]*.54,te.add(le,ce),te===e&&(A[1]*=n),o.push({p:A,halo:ce,bulb:ee})}const c=3.08,h=-.205,u=(A,U,k,te,ee,le=48)=>i.add(new Ye(te,k,U,le).translate(c,A+U*.5,h),ee,ee===it||ee===Pt?"metal":"masonry");for(let A=0;A<5;A++){const U=.416-A*.018;u(-.303+A*.084,.083,U,U-.01,a);for(let k=0;k<22;k++){const te=(k+A*.5)*Math.PI/11;i.add(new Ye(U,U+.01,.079,4,1,!0,te,.275).translate(c,-.262+A*.084,h),[11773075,9996918,7825496,11114110][k%4])}}u(.112,.045,.356,.35,r),u(.155,.054,.288,.268,8730149);for(let A=0;A<18;A++){const U=.254-.005*A;u(.208+.044*A,.044,U,U-.005,A<2||A>=7&&A<12?11220771:14931126),i.ring([c,.208+.044*A,h],U-.001,.002,A>=7&&A<=12?9515811:14206116)}for(let A=0;A<4;A++){const U=A*Math.PI/2,k=Math.sin(U),te=Math.cos(U),ee=(le,ce)=>[c+le*k,ce,h+le*te];for(const le of[.42,.837]){const ce=.255-(le-.21)*.114;i.add(new Gt(.095,.155,.023).rotateY(U).translate(...ee(ce,le)),In),l(ee(ce+.016,le),A%2?[.014,.11,.055]:[.055,.11,.014],.19,e),i.add(new Gt(.104,.016,.047).rotateY(U).translate(...ee(ce,le-.081)),a),i.add(new Gt(.086,.009,.01).rotateY(U).translate(...ee(ce+.025,le)),it)}}i.box([c,.301,h+.247],[.139,.263,.061],4335898);for(let A=-2;A<=2;A++)i.box([c+A*.021,.301,h+.281],[.018,.221,.011],In);i.ring([c,.35,h+.29],.028,.005,it,!0),i.add(new Ra(.024,16).translate(c,.35,h+.29),r,"lamp");for(const A of[-1,1])i.box([c+.047*A,.455,h+.281],[.121,.022,.063],Et,-A*.52);const f=[];for(let A=0;A<=29;A++){const U=.29+A*.156,k=.163+A*.029,te=(le,ce)=>[c+le*Math.sin(U),k+ce,h+le*Math.cos(U)],ee=.317-.0036*A;i.add(new Gt(.072,.018,.143).rotateY(U).translate(...te(ee,0)),Pt),A%2===0&&i.rod(te(ee+.06,0),te(ee+.06,.105),.005,Pt),f.push(te(ee+.06,.105))}i.line(f,.007,6637106),u(.951,.056,.181,.256,Pt),u(1.007,.026,.274,.274,it),u(1.033,.026,.27,.27,In),u(1.059,.052,.181,.171,10368290);for(let A=0;A<20;A++){const U=A*Math.PI/10,k=(te,ee)=>[c+Math.cos(U)*te,ee,h+Math.sin(U)*te];i.rod(k(.25,1.053),k(.25,1.173),.006,Pt),A%2===0&&(i.rod(k(.149,1.104),k(.149,1.339),.009,Pt),i.rod(k(.245,1.011),k(.167,.919),.009,Pt))}for(const A of[1.108,1.173])i.ring([c,A,h],.25,.007,it);for(const A of[1.112,1.295,1.331])i.ring([c,A,h],.149,.009,it);u(1.119,.207,.123,.123,16760913);for(let A=0;A<10;A++)i.ring([c,1.131+A*.02,h],.124,.008,r);i.add(new Ye(.127,.127,.195,40).translate(c,1.22,h),16770951,"lamp"),u(1.329,.027,.206,.205,Pt);const d=(A,U)=>[c+.195*Math.cos(U)*Math.cos(A),1.355+.138*Math.sin(U),h+.195*Math.cos(U)*Math.sin(A)];i.add(new ht(1,48,12,0,Math.PI*2,0,Math.PI/2).scale(.195,.138,.195).translate(c,1.355,h),5475449,"metal");for(let A=0;A<12;A++)i.line(Array.from({length:8},(U,k)=>d(A*Math.PI/6,k*Math.PI/14)),.006,10581315);i.ring([c,1.357,h],.195,.011,it),u(1.488,.062,.027,.007,it),i.add(new ht(.023,16,10).translate(c,1.521,h),5078376,"metal"),i.rod([c-.075,1.518,h],[c+.075,1.518,h],.0035,it),i.rod([c,1.518,h-.075],[c,1.518,h+.075],.0035,it);const m=new kt,x=new Ni;x.rod([-.095,0,0],[.105,0,0],.004,it),x.rod([.078,0,0],[.124,0,0],.014,it,.001,6),x.box([-.088,.012,0],[.046,.024,.005],it,.28,"metal"),x.box([-.088,-.012,0],[.046,.024,.005],it,-.28,"metal"),x.build(m),m.position.set(c,1.552,h),e.add(m);const g=Ri(.95,"255,128,29");g.position.set(c,1.22,h+.163),e.add(g);const p=new He(new Cn(.49,5.6,48,1,!0).rotateZ(-Math.PI/2).translate(-2.8,0,0),new Zn({transparent:!0,depthWrite:!1,blending:mi,side:Ze,uniforms:{...Se},vertexShader:`
      varying vec3 p; varying float t,axial; uniform mat4 uInv;
      void main(){vec4 w=modelMatrix*vec4(position,1.);p=(uInv*w).xyz;t=-position.x;
        vec3 axis=normalize(mat3(modelMatrix)*vec3(1.,0.,0.));
        axial=abs(dot(normalize(cameraPosition-w.xyz),axis));
      gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 p; varying float t,axial; uniform float uDay,uNight,uLight; uniform mat4 uInv;
      void main(){float f=(1.-smoothstep(3.74,4.06,p.x))*smoothstep(0.,.24,t)*(1.-smoothstep(0.,5.6,t))*(1.-smoothstep(1.36,1.59,length(p.yz)));
      vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
      vec3 sight=normalize((uInv*vec4(cameraPosition,1.)).xyz-p);
      float edge=smoothstep(.015,.65,abs(dot(norm,sight)));
      gl_FragColor=vec4(1.,.52,.14,f*edge*(1.-axial*.82)*(.22+.078*uNight+.054*uLight)*(1.-.84*uDay));}`}));p.position.set(c,1.22,h),p.renderOrder=5,e.add(p),i.build(e),i=new Ni;const _=4401948,b=15388581,v=[2505029,3426647,3031631,3755866,3163218],M=2.236,y=-.348,R=en(481);function E(A,U,k){const te=new Gr;return te.moveTo(-A/2,0),te.lineTo(0,U),te.lineTo(A/2,0),te.closePath(),new Fa(te,{depth:k,bevelEnabled:!1}).translate(0,0,-k/2)}i.box([M,-.142,y],[.758,.359,.566],7562063);for(const A of[-1,1])for(let U=0;U<4;U++)for(let k=0;k<7;k++){const te=M+(k-3)*.108;i.box([te,-.181+.065*U,y+A*.285],[.104,.059,.017+t()*.019],t()<.5?9271652:11310203)}i.box([M,.241,y],[.74,.4,.54],b),i.add(E(.54,.272,.74).rotateY(Math.PI/2).translate(M,.44,y),b);for(const A of[.059,.135,.408])i.box([M,A,y],[.769,.025,.574],_);for(const A of[-1,1]){const U=M+A*.373;for(const ee of[-.257,0,.257])i.box([U,.242,y+ee],[.024,.394,.025],_);for(const ee of[-1,1])i.rod([U,.421,y+ee*.259],[U,.666,y],.015,_,.015,4),i.rod([U,.147,y],[U,.404,y+ee*.25],.014,_,.014,4);i.box([U,.558,y],[.024,.27,.024],_);const k=y+A*.277;for(const ee of[-.36,-.097,.097,.36])i.box([M+ee,.245,k],[.026,.408,.023],_);for(const ee of[-1,1])i.rod([M+ee*.112,.136,k+A*.012],[M+ee*.35,.399,k+A*.012],.013,_,.013,4);for(const ee of[-.229,.229]){const le=M+ee;i.box([le,.252,k],[.163,.207,.036],_),l([le,.251,k+A*.021],[.124,.161,.009],.36),i.box([le,.252,k+A*.03],[.011,.164,.011],_);for(const ce of[.22,.282])i.box([le,ce,k+A*.03],[.135,.009,.01],_);i.box([le,.15,k+A*.014],[.192,.023,.069],Et);for(const ce of[-1,1]){const ge=le+ce*.106;i.box([ge,.253,k+A*.025],[.044,.194,.018],In);for(let xe=-3;xe<=3;xe++)i.box([ge,.253+xe*.024,k+A*.036],[.04,.015,.01],3764337)}i.box([le,.136,k+A*.062],[.204,.05,.061],In),i.box([le,.156,k+A*.062],[.216,.01,.069],12092493);for(let ce=0;ce<22;ce++){const ge=le+(R()-.5)*.195,xe=k+A*(.049+R()*.05),ie=.164+R()*.026;i.add(new Ua(.017).scale(1.2,.66,1).rotateZ(R()*2).translate(ge,ie,xe),[3756834,7569460,5334828][ce%3]),ce%2===0&&i.add(new Hr(.011).translate(ge,ie+.015,xe+A*.009),ce%4?15683619:r)}}i.box([M,.19,k],[.16,.297,.054],_);for(let ee=-2;ee<=2;ee++)i.box([M+.027*ee,.184,k+A*.028],[.023,.26,.008],In);i.ring([M,.251,k+A*.037],.038,.006,it,!0),i.add(new Ra(.033,20).translate(M,.251,k+A*.037),r,"lamp");for(const ee of[0,Math.PI/2])i.box([M,.251,k+A*.04],[.071,.006,.008],_,ee);i.add(new ht(.011,10,8).translate(M-.045,.187,k+A*.043),it,"metal"),i.add(new Gt(.228,.02,.131).rotateX(A*.31).translate(M,.345,k+A*.053),_);for(let ee=0;ee<10;ee++)for(let le=0;le<15;le++){const ce=.309-ee*.032,ge=(le-7)*.056+(ee%2-.5)*.019;A>0&&Math.abs(Math.abs(ge)-.19)<.066&&ce>.139&&ce<.284||i.add(new Gt(.054,.015,.064).rotateX(A*.65).translate(M+ge,.728-ce+t()*.002,y+A*ce),v[Math.floor(t()*v.length)])}i.rod([M-.433,.391,y+A*.33],[M+.433,.391,y+A*.33],.015,In),i.rod([M-.433,.402,y+A*.34],[M+.433,.402,y+A*.34],.005,it);for(const ee of[M-.422,M+.422])i.rod([ee,.39,y+A*.33],[ee,.729,y],.014,_);const te=M+.19*A;i.box([te,.52,-.167],[.15,.153,.169],Et),i.add(E(.15,.083,.169).translate(te,.593,-.167),b),i.box([te,.543,-.079],[.113,.112,.016],_),i.box([te,.543,-.068],[.078,.09,.008],16761181,0,"lamp"),i.box([te,.543,-.062],[.008,.095,.007],_),i.box([te,.543,-.062],[.085,.008,.007],_),i.box([te,.479,-.075],[.151,.017,.055],In);for(const ee of[-1,1]){for(let le=0;le<4;le++)i.box([te+ee*(.081-le*.023),.601+le*.022,-.161],[.046,.014,.228],v[le],-ee*.78);i.rod([te+ee*.098,.578,-.048],[te,.677,-.048],.009,_)}}i.rod([M-.436,.734,y],[M+.436,.734,y],.017,v[0]);for(let A=0;A<10;A++)i.box([2.104,.583+A*.031,-.431],[.106,.03,.108],A%3?9261888:10842709);i.box([2.104,.896,-.431],[.134,.032,.138],a),i.box([2.104,.914,-.431],[.073,.008,.073],Pt);for(const A of[-.578,-.113])i.rod([1.72,-.14,A],[1.72,.31,A],.016,_);i.box([1.788,.334,y],[.205,.028,.542],In,.31);for(let A=-3;A<=3;A++)i.box([1.788,.349,y+.082*A],[.205,.01,.009],5539706,.31);i.rod([1.684,.305,y-.275],[1.684,.305,y+.275],.007,it),i.box([1.79,-.006,y],[.2,.036,.515],Et);for(let A=0;A<3;A++)for(let U=0;U<5-A;U++){const k=2.453+U*.037+A*.017;i.rod([k,.021+.033*A,-.069],[k,.021+.033*A,.031+t()*.029],.019,8803377)}for(let A=0;A<6;A++)i.box([M,.027-.041*A,-.008+A*.059],[.238,.063,.073],a);for(let A=0;A<8;A++)i.box([2.43+A*.076,-.114+A*.035,.165],[.079,.127,.174],a);for(let A=0;A<4;A++){const U=2.426+A*.134,k=.049+.069*A;i.rod([U,k-.147,.253],[U,k,.253],.012,Pt),A<3&&i.rod([U,k,.253],[U+.134,k+.069,.253],.012,Et)}for(let A=0;A<16;A++){const U=1.416+A*.054;i.box([U,-.147+.004*Math.sin(A*4),.27],[.052,.032,.318],A%3===0?10184251:11566673,0)}for(const A of[.14,.395])i.box([1.824,-.186,A],[.884,.047,.047],_);for(const A of[-1,1]){const U=.27+A*.163;for(let k=0;k<4;k++){const te=1.45+k*.242;i.rod([te,-.69,U],[te,-.061,U],.026,Et),i.ring([te,-.108,U],.026,.005,it),k<3&&i.line([[te,-.064,U],[te+.121,-.105,U],[te+.242,-.064,U]],.005,un),k||(l([te,-.012,U],[.052,.083,.052],.42),i.rod([te,.029,U],[te,.065,U],.049,Pt,.014))}}for(const[A,U,k]of[[2.05,-.198,.19],[1.925,-.207,.242],[2.607,.04,.12]]){i.rod([A,U,k],[A,U+.13,k],.053,Et,.053,14);for(const te of[.012,.101])i.ring([A,U+te,k],.053,.006,Pt)}i.rod([1.729,-.276,.363],[1.729,.172,.363],.016,Et),i.line([[1.729,.166,.363],[1.708,.204,.363],[1.643,.208,.363],[1.633,.158,.363]],.007,Pt),i.box([1.633,.112,.363],[.043,.074,.043],16755778,0,"lamp"),i.rod([1.633,.147,.363],[1.633,.17,.363],.042,Pt,.012);for(const A of[.16,.294])for(let U=0;U<3;U++)i.ring([1.619,-.124+U*.009,A],.047,.007,9990211);i.add(new Ye(.042,.03,.009,18).translate(1.792,.016,-.248),16117216),i.add(new Ye(.032,.032,.003,16).translate(1.792,.021,-.248),16775142),i.add(new ht(.016,10,8).scale(1.5,.38,.55).rotateY(.45).translate(1.792,.024,-.248),10271177,"metal"),i.line([[1.72,.268,-.113],[1.72,.284,-.152],[1.72,.252,-.164]],.005,Pt),i.box([1.72,.226,-.164],[.028,.042,.028],16760412,0,"lamp"),i.rod([1.72,.247,-.164],[1.72,.266,-.164],.028,Pt,.006);const S=1.815,w=-.103,D=.182;i.box([S,w,D],[.112,.054,.086],9198388,0,"wood");for(const A of[-.014,.014])i.box([S,w+A,D],[.118,.01,.092],Et);i.add(new ht(.024,14,10).translate(S-.022,w+.034,D-.01),3120012,"metal"),i.add(new ht(.021,14,10).translate(S+.022,w+.031,D+.012),14255666,"metal"),i.ring([S-.022,w+.034,D-.01],.0245,.0025,un,!0),i.ring([S+.022,w+.031,D+.012],.0215,.0025,un);for(let A=0;A<4;A++)i.add(new Ft(.038,.01,7,10,Math.PI/2).rotateZ(A*Math.PI/2).translate(1.934,-.095,.463),A%2?16773590:vl);const N=[],B=(A,U,k,te)=>{const ee=[];for(let le=0;le<=8;le++){const ce=le/8;ee.push([_t.lerp(A[0],U[0],ce),_t.lerp(A[1],U[1],ce)-k*Math.sin(ce*Math.PI),_t.lerp(A[2],U[2],ce)])}i.line(ee,.003,Pt);for(let le=1;le<=te;le++){const ce=le/(te+1),ge=_t.lerp(A[0],U[0],ce),xe=_t.lerp(A[1],U[1],ce)-k*Math.sin(ce*Math.PI)-.013,ie=_t.lerp(A[2],U[2],ce);i.add(new ht(.012,10,8).translate(ge,xe,ie),16762980,"lamp");const he=Ri(.15,"255,170,68");he.position.set(ge,xe,ie),s.add(he),N.push(he)}};B([1.729,.17,.363],[1.825,.388,-.02],.105,4),B([1.729,.168,.363],[2.176,-.061,.433],.065,3);const W=Ri(.25,"255,165,64");W.position.set(1.72,.226,-.164),s.add(W),N.push(W),i.build(s);const G=l2();s.add(G);const X=Array.from({length:9},()=>{const A=Ri(.2,"238,235,225");return A.material.color.set(13100287),A.material.blending=Ki,s.add(A),A});return{group:s,animate(A){G.scale.y=1+.032*Math.sin(A*2.6),X.forEach((k,te)=>{const ee=(A*.255+te/9)%1;k.position.set(2.104-ee*(.18+.52*Se.uWind.value)+ee*.051*Math.sin(3*A-12*ee),.914+.535*ee,-.431+.06*ee),k.scale.setScalar(.155+.419*ee),k.material.opacity=.59*(1-ee)**2}),p.rotation.set(0,A*.57-1.44,.125,"YXZ"),m.rotation.y=.35+.24*Math.sin(A*.72)+.18*Se.uWind.value*Math.sin(A*2.1),Se.uBeam.value.set(-1,0,0).applyQuaternion(p.quaternion).multiply(e.scale).normalize();const U=1.12+.38*Se.uLight.value+.15*Math.cos(A*1.14);g.material.opacity=U*.48*(1-.55*Se.uDay.value),Se.uLamps.value[0].set(c,1.22*n,h,U*2),o.forEach(({p:k,halo:te,bulb:ee},le)=>{const ce=Se.uLight.value;ee.emissiveIntensity=.038+3.1*ce,te.material.opacity=ce*1.15*(1-.62*Se.uDay.value),Se.uLamps.value[le+1].set(...k,ce*.52)}),N.forEach((k,te)=>{k.material.opacity=Se.uLight.value*(1-.72*Se.uDay.value)*(.84+.16*Math.sin(A*2.4+te*1.7))})}}}function u2(s,e,t){const n=new Uc(16777215,3);n.castShadow=!0,n.shadow.mapSize.set(4096,2048),Object.assign(n.shadow.camera,{left:-3.4,right:3.4,top:1.9,bottom:-1.9,near:1,far:13}),n.shadow.bias=-6e-4,n.shadow.normalBias=.008,n.shadow.radius=2.2;const i=new Uc(16777215,1),a=new a0(16777215,5592405,1);n.target.position.set(0,0,0),e.add(n,n.target),i.target=e,s.add(i,a),t.shadowMap.autoUpdate=!1;const r=new Ie,o=new Ie,l=new Ie;let c=0;const h=new zu;h.add(new He(new ht(30,40,24),Ke(fn,pf,{side:Yt})));const u=new Oc(t);let f,d=[],m=0;const x=(b,v,M,y)=>(y.set(b).lerp(g.set(v),Se.uDay.value),y.lerp(g.set(M),Se.uNight.value)),g=new Ne,p=new Ne(13165567),_=(b,v,M)=>tt(tt(b,v,Se.uDay.value),M,Se.uNight.value);return b=>{const v=_t.smoothstep(Se.uRain.value,.21,.82),M=v*_t.smoothstep(Se.uWind.value,.22,.62),y=Se.uFlash.value,R=(1-.64*v)*(1-.22*M);if(x(16761217,16773336,8829695,n.color),y>.01&&n.color.lerp(p,Math.min(1,y*.55)),n.intensity=_(3.6,4.1,.88)*R+y*1.15,n.position.set(-4.6,4.7,_(1.85,2.1,1.6)),c++%4===0?(t.shadowMap.needsUpdate=!0,r.copy(e.matrixWorld)):(c%4===2&&o.copy(n.shadow.matrix),n.shadow.matrix.copy(o).multiply(r).multiply(l.copy(e.matrixWorld).invert())),x(16747068,14676735,8825087,i.color),y>.01){i.color.lerp(p,Math.min(1,y*.88));const S=Se.uFlashDir.value;i.position.copy(e.position).add(fu.set(Math.sin(S)*6.5,3.2,-Math.cos(S)*6.5))}else i.position.copy(e.position).add(fu.set(-1.4,1.9,-5));i.intensity=_(3.2,.9,1.2)*R+y*5.2,x(11124694,12574975,6127540,a.color),y>.01&&a.color.lerp(p,Math.min(1,y*.72)),x(8018496,10127978,2240575,a.groundColor),a.intensity=_(.75,1.5,.45)*(1-.24*M)+y*1.45,s.environmentIntensity=_(.52,.55,.42)*(1-.18*M)+y*.28,m-=b;const E=[Se.uDay.value,Se.uNight.value,Se.uRain.value,Se.uClear.value,Se.uWind.value];if(!f||m<=0&&E.some((S,w)=>Math.abs(S-d[w])>.04)){const S=u.fromScene(h,.02,.1,60);f?.dispose(),f=S,s.environment=f.texture,d=E,m=.35}}}const fu=new I,kn=new ax({canvas:document.querySelector("canvas"),antialias:!0,powerPreference:"high-performance"});kn.shadowMap.enabled=!0;kn.shadowMap.type=pu;kn.toneMapping=gu;const js=new zu,ct=new px,An=new kt;An.scale.x=-1;js.add(An);Tx(js);Qb(An,kn);t2(An);const[f2,d2]=await Promise.all([hb(),$b(js)]),_f=h2(),Gn=c2();An.add(o2(),f2,_f.group,Gn.group);const p2=a2(An);Da.forEach((s,e)=>Se.uRocks.value[e].copy(s));const bl=new gx(kn.domElement),da=bl.camera,yf=new mx,m2=_x(ct,bl,yf),g2=Mx(js,An),v2=u2(js,An,kn);let Es=1,Or=1;function Vc(s){Es=s,kn.setPixelRatio(Es),kn.setSize(innerWidth,innerHeight),kn.getDrawingBufferSize(Se.uSize.value),Se.uScreen.value.dispose();const e=new Wu(Se.uSize.value.x,Se.uSize.value.y);e.minFilter=e.magFilter=rn,Se.uScreen.value=e}function Mf(){da.aspect=innerWidth/innerHeight,da.fov=2*Math.atan(.492/Math.min(2.16,da.aspect))*180/Math.PI,da.updateProjectionMatrix(),Or=Math.min(devicePixelRatio,2,Math.sqrt(8294400/(innerWidth*innerHeight))),Vc(Or)}Mf();window.addEventListener("resize",Mf);let yr=0,Vo=0,Wo=0,Mr=0;function x2(s){const e=Math.min(.05,(s-yr)*.001);if(s-yr<100&&!document.hidden&&(Wo+=s-yr,++Vo===120)){const c=Wo/Vo;Mr=c<17.2?Mr+1:0,c>18.6&&Es>1&&Vc(Math.max(1,Es-.2)),Mr>=6&&Es<Or&&(Vc(Math.min(Or,Es+.1)),Mr=0),Vo=Wo=0}yr=s;const t=Math.max(1,Math.ceil(e*60));for(let c=0;c<t;c++)ct.step(e/t);Se.uTime.value=ct.time,Se.uCloud.value=ct.cloud,Se.uSea.value=ct.sea,Se.uTide.value=ct.level,Se.uWind.value=ct.wind,Se.uRain.value=ct.rain,Se.uClear.value=ct.clear,Se.uDay.value=ct.day,Se.uNight.value=ct.night,Se.uLight.value=ct.lights,Se.uSlope.value.copy(ct.slope),An.position.y=ct.heave,An.rotation.set(ct.roll,ct.voyage.yaw,-ct.tilt,"YXZ"),Se.uTravel.value.copy(ct.voyage.position);const n=ct.voyage.position,i=740+n.length(),a=.047+.028*Math.tanh(n.y/55);Se.sun.value.set(.874-n.x/i,a,-1-n.y/i).normalize(),Se.uSpeed.value=ct.voyage.speed,An.updateMatrixWorld(),Se.uInv.value.copy(An.matrixWorld).invert();const{x:r,y:o}=ct.pos;Gn.group.position.set(r,ct.boatY,o),Se.uBoat.value.copy(Gn.group.position),Se.uDrift.value.copy(ct.drift);const l=1-Math.exp(-e*5.8);Gn.group.rotation.z=_t.lerp(Gn.group.rotation.z,(ct.height(r+.59,o)-ct.height(r-.59,o))/1.18,l),Gn.group.rotation.x=_t.lerp(Gn.group.rotation.x,(ct.height(r,o-.194)-ct.height(r,o+.194))/.388,l),Gn.group.rotation.y=_t.lerp(Gn.group.rotation.y,_t.clamp(-ct.drift.y*.62,-.14,.14),l),_f.animate(ct.time),Gn.animate(ct.time),p2(ct),d2(ct.time),v2(e),g2(ct,e),m2(),yf.update(ct),bl.update(e,ct),kn.render(js,da)}document.body.classList.add("ready");kn.setAnimationLoop(x2);

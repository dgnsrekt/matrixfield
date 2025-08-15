(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ts="165",wl=0,Xs=1,El=2,To=1,Tl=2,ei=3,fi=0,Ct=1,zt=2,Xt=0,sn=1,In=2,qs=3,$s=4,Pl=5,Ti=100,Al=101,Rl=102,Ll=103,Dl=104,Fl=200,Il=201,Ul=202,Nl=203,gs=204,vs=205,Ol=206,zl=207,Bl=208,kl=209,Hl=210,Gl=211,Vl=212,Wl=213,Xl=214,ql=0,$l=1,Yl=2,vr=3,jl=4,Kl=5,Ql=6,Zl=7,Po=0,Jl=1,ec=2,ui=0,Ao=1,Ro=2,Lo=3,Ps=4,tc=5,Do=6,Fo=7,Io=300,cn=301,hn=302,xs=303,ys=304,Cr=306,Ss=1e3,Ai=1001,_s=1002,pt=1003,ic=1004,Gn=1005,dt=1006,Ur=1007,Ri=1008,mi=1009,nc=1010,rc=1011,xr=1012,Uo=1013,un=1014,Bt=1015,ii=1016,No=1017,Oo=1018,dn=1020,sc=35902,ac=1021,oc=1022,Pt=1023,lc=1024,cc=1025,an=1026,fn=1027,zo=1028,Bo=1029,hc=1030,ko=1031,Ho=1033,Nr=33776,Or=33777,zr=33778,Br=33779,Ys=35840,js=35841,Ks=35842,Qs=35843,Zs=36196,Js=37492,ea=37496,ta=37808,ia=37809,na=37810,ra=37811,sa=37812,aa=37813,oa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,ma=37821,kr=36492,pa=36494,ga=36495,uc=36283,va=36284,xa=36285,ya=36286,dc=3200,Go=3201,Vo=0,fc=1,hi="",Lt="srgb",pi="srgb-linear",As="display-p3",wr="display-p3-linear",yr="linear",Qe="srgb",Sr="rec709",_r="p3",Ui=7680,Sa=519,mc=512,pc=513,gc=514,Wo=515,vc=516,xc=517,yc=518,Sc=519,_a=35044,Ma="300 es",ti=2e3,Mr=2001;class vn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ba=1234567;const An=Math.PI/180,Un=180/Math.PI;function Di(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ft[s&255]+ft[s>>8&255]+ft[s>>16&255]+ft[s>>24&255]+"-"+ft[e&255]+ft[e>>8&255]+"-"+ft[e>>16&15|64]+ft[e>>24&255]+"-"+ft[t&63|128]+ft[t>>8&255]+"-"+ft[t>>16&255]+ft[t>>24&255]+ft[i&255]+ft[i>>8&255]+ft[i>>16&255]+ft[i>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Rs(s,e){return(s%e+e)%e}function _c(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Mc(s,e,t){return s!==e?(t-s)/(e-s):0}function Rn(s,e,t){return(1-t)*s+t*e}function bc(s,e,t,i){return Rn(s,e,1-Math.exp(-t*i))}function Cc(s,e=1){return e-Math.abs(Rs(s,e*2)-e)}function wc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ec(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tc(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Pc(s,e){return s+Math.random()*(e-s)}function Ac(s){return s*(.5-Math.random())}function Rc(s){s!==void 0&&(ba=s);let e=ba+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lc(s){return s*An}function Dc(s){return s*Un}function Fc(s){return(s&s-1)===0&&s!==0}function Ic(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Uc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nc(s,e,t,i,n){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":s.set(o*c,l*u,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*g,l*m,o*h);break;case"YXY":s.set(l*m,o*c,l*g,o*h);break;case"ZYZ":s.set(l*g,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function en(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:An,RAD2DEG:Un,generateUUID:Di,clamp:ut,euclideanModulo:Rs,mapLinear:_c,inverseLerp:Mc,lerp:Rn,damp:bc,pingpong:Cc,smoothstep:wc,smootherstep:Ec,randInt:Tc,randFloat:Pc,randFloatSpread:Ac,seededRandom:Rc,degToRad:Lc,radToDeg:Dc,isPowerOfTwo:Fc,ceilPowerOfTwo:Ic,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:Nc,normalize:yt,denormalize:en};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,i,n,r,a,o,l,h){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h)}set(e,t,i,n,r,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],m=i[5],g=i[8],v=n[0],p=n[3],f=n[6],C=n[1],y=n[4],b=n[7],U=n[2],T=n[5],E=n[8];return r[0]=a*v+o*C+l*U,r[3]=a*p+o*y+l*T,r[6]=a*f+o*b+l*E,r[1]=h*v+c*C+u*U,r[4]=h*p+c*y+u*T,r[7]=h*f+c*b+u*E,r[2]=d*v+m*C+g*U,r[5]=d*p+m*y+g*T,r[8]=d*f+m*b+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,m=h*r-a*l,g=t*u+i*d+n*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*h-c*i)*v,e[2]=(o*i-n*a)*v,e[3]=d*v,e[4]=(c*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=m*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new ze;function Xo(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Oc(){const s=br("canvas");return s.style.display="block",s}const Ca={};function qo(s){s in Ca||(Ca[s]=!0,console.warn(s))}function zc(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const wa=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ea=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vn={[pi]:{transfer:yr,primaries:Sr,toReference:s=>s,fromReference:s=>s},[Lt]:{transfer:Qe,primaries:Sr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[wr]:{transfer:yr,primaries:_r,toReference:s=>s.applyMatrix3(Ea),fromReference:s=>s.applyMatrix3(wa)},[As]:{transfer:Qe,primaries:_r,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ea),fromReference:s=>s.applyMatrix3(wa).convertLinearToSRGB()}},Bc=new Set([pi,wr]),qe={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Bc.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const i=Vn[e].toReference,n=Vn[t].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Vn[s].primaries},getTransfer:function(s){return s===hi?yr:Vn[s].transfer}};function on(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Oi;class kc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=br("canvas")),Oi.width=e.width,Oi.height=e.height;const i=Oi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(on(t[i]/255)*255):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hc=0;class $o{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Vr(n[a].image)):r.push(Vr(n[a]))}else r=Vr(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function Vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gc=0;class Mt extends vn{constructor(e=Mt.DEFAULT_IMAGE,t=Mt.DEFAULT_MAPPING,i=Ai,n=Ai,r=dt,a=Ri,o=Pt,l=mi,h=Mt.DEFAULT_ANISOTROPY,c=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Di(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Io)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=Io;Mt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,i=0,n=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(h+1)/2,b=(m+1)/2,U=(f+1)/2,T=(c+d)/4,E=(u+v)/4,F=(g+p)/4;return y>b&&y>U?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=T/i,r=E/i):b>U?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=T/n,r=F/n):U<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(U),i=E/r,n=F/r),this.set(i,n,r,t),this}let C=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(C)<.001&&(C=1),this.x=(p-g)/C,this.y=(u-v)/C,this.z=(d-c)/C,this.w=Math.acos((h+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vc extends vn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Mt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new $o(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bt extends Vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yo extends Mt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pt,this.minFilter=pt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wc extends Mt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pt,this.minFilter=pt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3];const d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||h!==m||c!==g){let p=1-o;const f=l*d+h*m+c*g+u*v,C=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const U=Math.sqrt(y),T=Math.atan2(U,f*C);p=Math.sin(p*T)/U,o=Math.sin(o*T)/U}const b=o*C;if(l=l*p+d*b,h=h*p+m*b,c=c*p+g*b,u=u*p+v*b,p===1-o){const U=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=U,h*=U,c*=U,u*=U}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+c*u+l*m-h*d,e[t+1]=l*g+c*d+h*u-o*m,e[t+2]=h*g+c*m+o*d-l*u,e[t+3]=c*g-o*u-l*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),m=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u-d*m*g;break;case"YXZ":this._x=d*c*u+h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u+d*m*g;break;case"ZXY":this._x=d*c*u-h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u-d*m*g;break;case"ZYX":this._x=d*c*u-h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u+d*m*g;break;case"YZX":this._x=d*c*u+h*m*g,this._y=h*m*u+d*c*g,this._z=h*c*g-d*m*u,this._w=h*c*u-d*m*g;break;case"XZY":this._x=d*c*u-h*m*g,this._y=h*m*u-d*c*g,this._z=h*c*g+d*m*u,this._w=h*c*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(a-n)*m}else if(i>o&&i>u){const m=2*Math.sqrt(1+i-o-u);this._w=(c-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+h)/m}else if(o>u){const m=2*Math.sqrt(1+o-i-u);this._w=(r-h)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+u-i-o);this._w=(a-n)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*n+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ta.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ta.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),c=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wr.copy(this).projectOnVector(e),this.sub(Wr)}reflect(e){return this.sub(Wr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new L,Ta=new xn;class gi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ut.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ut.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ut.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ut):Ut.fromBufferAttribute(r,a),Ut.applyMatrix4(e.matrixWorld),this.expandByPoint(Ut);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wn.copy(i.boundingBox)),Wn.applyMatrix4(e.matrixWorld),this.union(Wn)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ut),Ut.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mn),Xn.subVectors(this.max,Mn),zi.subVectors(e.a,Mn),Bi.subVectors(e.b,Mn),ki.subVectors(e.c,Mn),ri.subVectors(Bi,zi),si.subVectors(ki,Bi),yi.subVectors(zi,ki);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-yi.z,yi.y,ri.z,0,-ri.x,si.z,0,-si.x,yi.z,0,-yi.x,-ri.y,ri.x,0,-si.y,si.x,0,-yi.y,yi.x,0];return!Xr(t,zi,Bi,ki,Xn)||(t=[1,0,0,0,1,0,0,0,1],!Xr(t,zi,Bi,ki,Xn))?!1:(qn.crossVectors(ri,si),t=[qn.x,qn.y,qn.z],Xr(t,zi,Bi,ki,Xn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ut).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ut).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yt=[new L,new L,new L,new L,new L,new L,new L,new L],Ut=new L,Wn=new gi,zi=new L,Bi=new L,ki=new L,ri=new L,si=new L,yi=new L,Mn=new L,Xn=new L,qn=new L,Si=new L;function Xr(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=n.x*Math.abs(Si.x)+n.y*Math.abs(Si.y)+n.z*Math.abs(Si.z),l=e.dot(Si),h=t.dot(Si),c=i.dot(Si);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Xc=new gi,bn=new L,qr=new L;class di{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xc.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bn.subVectors(e,this.center);const t=bn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(bn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bn.copy(e.center).add(qr)),this.expandByPoint(bn.copy(e.center).sub(qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jt=new L,$r=new L,$n=new L,ai=new L,Yr=new L,Yn=new L,jr=new L;class qc{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jt.copy(this.origin).addScaledVector(this.direction,t),jt.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){$r.copy(e).add(t).multiplyScalar(.5),$n.copy(t).sub(e).normalize(),ai.copy(this.origin).sub($r);const r=e.distanceTo(t)*.5,a=-this.direction.dot($n),o=ai.dot(this.direction),l=-ai.dot($n),h=ai.lengthSq(),c=Math.abs(1-a*a);let u,d,m,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){const v=1/c;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy($r).addScaledVector($n,d),m}intersectSphere(e,t){jt.subVectors(e.center,this.origin);const i=jt.dot(this.direction),n=jt.dot(jt)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,jt)!==null}intersectTriangle(e,t,i,n,r){Yr.subVectors(t,e),Yn.subVectors(i,e),jr.crossVectors(Yr,Yn);let a=this.direction.dot(jr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);const l=o*this.direction.dot(Yn.crossVectors(ai,Yn));if(l<0)return null;const h=o*this.direction.dot(Yr.cross(ai));if(h<0||l+h>a)return null;const c=-o*ai.dot(jr);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,i,n,r,a,o,l,h,c,u,d,m,g,v,p){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h,c,u,d,m,g,v,p)}set(e,t,i,n,r,a,o,l,h,c,u,d,m,g,v,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*c,m=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=m+g*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=g+m*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*c,m=l*u,g=h*c,v=h*u;t[0]=d+v*o,t[4]=g*o-m,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=m*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*c,m=l*u,g=h*c,v=h*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*c,m=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=g*h-m,t[8]=d*h+v,t[1]=l*u,t[5]=v*h+d,t[9]=m*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=v-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=m*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,m=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+v,t[5]=a*c,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*c,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($c,e,Yc)}lookAt(e,t,i){const n=this.elements;return Et.subVectors(e,t),Et.lengthSq()===0&&(Et.z=1),Et.normalize(),oi.crossVectors(i,Et),oi.lengthSq()===0&&(Math.abs(i.z)===1?Et.x+=1e-4:Et.z+=1e-4,Et.normalize(),oi.crossVectors(i,Et)),oi.normalize(),jn.crossVectors(Et,oi),n[0]=oi.x,n[4]=jn.x,n[8]=Et.x,n[1]=oi.y,n[5]=jn.y,n[9]=Et.y,n[2]=oi.z,n[6]=jn.z,n[10]=Et.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],C=i[3],y=i[7],b=i[11],U=i[15],T=n[0],E=n[4],F=n[8],M=n[12],S=n[1],A=n[5],W=n[9],B=n[13],X=n[2],q=n[6],k=n[10],K=n[14],H=n[3],me=n[7],Se=n[11],xe=n[15];return r[0]=a*T+o*S+l*X+h*H,r[4]=a*E+o*A+l*q+h*me,r[8]=a*F+o*W+l*k+h*Se,r[12]=a*M+o*B+l*K+h*xe,r[1]=c*T+u*S+d*X+m*H,r[5]=c*E+u*A+d*q+m*me,r[9]=c*F+u*W+d*k+m*Se,r[13]=c*M+u*B+d*K+m*xe,r[2]=g*T+v*S+p*X+f*H,r[6]=g*E+v*A+p*q+f*me,r[10]=g*F+v*W+p*k+f*Se,r[14]=g*M+v*B+p*K+f*xe,r[3]=C*T+y*S+b*X+U*H,r[7]=C*E+y*A+b*q+U*me,r[11]=C*F+y*W+b*k+U*Se,r[15]=C*M+y*B+b*K+U*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+r*l*u-n*h*u-r*o*d+i*h*d+n*o*m-i*l*m)+v*(+t*l*m-t*h*d+r*a*d-n*a*m+n*h*c-r*l*c)+p*(+t*h*u-t*o*m-r*a*u+i*a*m+r*o*c-i*h*c)+f*(-n*o*c-t*l*u+t*o*d+n*a*u-i*a*d+i*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],f=e[15],C=u*p*h-v*d*h+v*l*m-o*p*m-u*l*f+o*d*f,y=g*d*h-c*p*h-g*l*m+a*p*m+c*l*f-a*d*f,b=c*v*h-g*u*h+g*o*m-a*v*m-c*o*f+a*u*f,U=g*u*l-c*v*l-g*o*d+a*v*d+c*o*p-a*u*p,T=t*C+i*y+n*b+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=C*E,e[1]=(v*d*r-u*p*r-v*n*m+i*p*m+u*n*f-i*d*f)*E,e[2]=(o*p*r-v*l*r+v*n*h-i*p*h-o*n*f+i*l*f)*E,e[3]=(u*l*r-o*d*r-u*n*h+i*d*h+o*n*m-i*l*m)*E,e[4]=y*E,e[5]=(c*p*r-g*d*r+g*n*m-t*p*m-c*n*f+t*d*f)*E,e[6]=(g*l*r-a*p*r-g*n*h+t*p*h+a*n*f-t*l*f)*E,e[7]=(a*d*r-c*l*r+c*n*h-t*d*h-a*n*m+t*l*m)*E,e[8]=b*E,e[9]=(g*u*r-c*v*r-g*i*m+t*v*m+c*i*f-t*u*f)*E,e[10]=(a*v*r-g*o*r+g*i*h-t*v*h-a*i*f+t*o*f)*E,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*m-t*o*m)*E,e[12]=U*E,e[13]=(c*v*n-g*u*n+g*i*d-t*v*d-c*i*p+t*u*p)*E,e[14]=(g*o*n-a*v*n-g*i*l+t*v*l+a*i*p-t*o*p)*E,e[15]=(a*u*n-c*o*n+c*i*l-t*u*l-a*i*d+t*o*d)*E,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,m=r*c,g=r*u,v=a*c,p=a*u,f=o*u,C=l*h,y=l*c,b=l*u,U=i.x,T=i.y,E=i.z;return n[0]=(1-(v+f))*U,n[1]=(m+b)*U,n[2]=(g-y)*U,n[3]=0,n[4]=(m-b)*T,n[5]=(1-(d+f))*T,n[6]=(p+C)*T,n[7]=0,n[8]=(g+y)*E,n[9]=(p-C)*E,n[10]=(1-(d+v))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let r=Hi.set(n[0],n[1],n[2]).length();const a=Hi.set(n[4],n[5],n[6]).length(),o=Hi.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Nt.copy(this);const h=1/r,c=1/a,u=1/o;return Nt.elements[0]*=h,Nt.elements[1]*=h,Nt.elements[2]*=h,Nt.elements[4]*=c,Nt.elements[5]*=c,Nt.elements[6]*=c,Nt.elements[8]*=u,Nt.elements[9]*=u,Nt.elements[10]*=u,t.setFromRotationMatrix(Nt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=ti){const l=this.elements,h=2*r/(t-e),c=2*r/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let m,g;if(o===ti)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Mr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=ti){const l=this.elements,h=1/(t-e),c=1/(i-n),u=1/(a-r),d=(t+e)*h,m=(i+n)*c;let g,v;if(o===ti)g=(a+r)*u,v=-2*u;else if(o===Mr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hi=new L,Nt=new $e,$c=new L(0,0,0),Yc=new L(1,1,1),oi=new L,jn=new L,Et=new L,Pa=new $e,Aa=new xn;class _t{constructor(e=0,t=0,i=0,n=_t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],m=n[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pa,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_t.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jc=0;const Ra=new L,Gi=new xn,Kt=new $e,Kn=new L,Cn=new L,Kc=new L,Qc=new xn,La=new L(1,0,0),Da=new L(0,1,0),Fa=new L(0,0,1),Ia={type:"added"},Zc={type:"removed"},Vi={type:"childadded",child:null},Kr={type:"childremoved",child:null};class vt extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new L,t=new _t,i=new xn,n=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $e},normalMatrix:{value:new ze}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(La,e)}rotateY(e){return this.rotateOnAxis(Da,e)}rotateZ(e){return this.rotateOnAxis(Fa,e)}translateOnAxis(e,t){return Ra.copy(e).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(La,e)}translateY(e){return this.translateOnAxis(Da,e)}translateZ(e){return this.translateOnAxis(Fa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kn.copy(e):Kn.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Cn,Kn,this.up):Kt.lookAt(Kn,Cn,this.up),this.quaternion.setFromRotationMatrix(Kt),n&&(Kt.extractRotation(n.matrixWorld),Gi.setFromRotationMatrix(Kt),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ia),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zc),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ia),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,e,Kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,Qc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++){const r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++){const o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}vt.DEFAULT_UP=new L(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ot=new L,Qt=new L,Qr=new L,Zt=new L,Wi=new L,Xi=new L,Ua=new L,Zr=new L,Jr=new L,es=new L;class Wt{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ot.subVectors(e,t),n.cross(Ot);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ot.subVectors(n,t),Qt.subVectors(i,t),Qr.subVectors(e,t);const a=Ot.dot(Ot),o=Ot.dot(Qt),l=Ot.dot(Qr),h=Qt.dot(Qt),c=Qt.dot(Qr),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Zt)===null?!1:Zt.x>=0&&Zt.y>=0&&Zt.x+Zt.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Zt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zt.x),l.addScaledVector(a,Zt.y),l.addScaledVector(o,Zt.z),l)}static isFrontFacing(e,t,i,n){return Ot.subVectors(i,t),Qt.subVectors(e,t),Ot.cross(Qt).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ot.subVectors(this.c,this.b),Qt.subVectors(this.a,this.b),Ot.cross(Qt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return Wt.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;Wi.subVectors(n,i),Xi.subVectors(r,i),Zr.subVectors(e,i);const l=Wi.dot(Zr),h=Xi.dot(Zr);if(l<=0&&h<=0)return t.copy(i);Jr.subVectors(e,n);const c=Wi.dot(Jr),u=Xi.dot(Jr);if(c>=0&&u<=c)return t.copy(n);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Wi,a);es.subVectors(e,r);const m=Wi.dot(es),g=Xi.dot(es);if(g>=0&&m<=g)return t.copy(r);const v=m*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Xi,o);const p=c*g-m*u;if(p<=0&&u-c>=0&&m-g>=0)return Ua.subVectors(r,n),o=(u-c)/(u-c+(m-g)),t.copy(n).addScaledVector(Ua,o);const f=1/(p+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function ts(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=qe.workingColorSpace){if(e=Rs(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ts(a,r,e+1/3),this.g=ts(a,r,e),this.b=ts(a,r,e-1/3)}return qe.toWorkingColorSpace(this,n),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const i=Ko[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return qe.fromWorkingColorSpace(mt.copy(this),e),Math.round(ut(mt.r*255,0,255))*65536+Math.round(ut(mt.g*255,0,255))*256+Math.round(ut(mt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(mt.copy(this),t);const i=mt.r,n=mt.g,r=mt.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(mt.copy(this),t),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=Lt){qe.fromWorkingColorSpace(mt.copy(this),e);const t=mt.r,i=mt.g,n=mt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Qn);const i=Rn(li.h,Qn.h,t),n=Rn(li.s,Qn.s,t),r=Rn(li.l,Qn.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mt=new Te;Te.NAMES=Ko;let Jc=0;class yn extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=sn,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gs,this.blendDst=vs,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sn&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gs&&(i.blendSrc=this.blendSrc),this.blendDst!==vs&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Sn extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _t,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nt=new L,Zn=new te;class Ft{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_a,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return qo("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix3(e),this.setXY(t,Zn.x,Zn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix3(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix4(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyNormalMatrix(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.transformDirection(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=en(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=en(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=en(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=en(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=en(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),n=yt(n,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_a&&(e.usage=this.usage),e}}class Qo extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zo extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}let eh=0;const Rt=new $e,is=new vt,qi=new L,Tt=new gi,wn=new gi,ct=new L;class It extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xo(e)?Zo:Qo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rt.makeRotationFromQuaternion(e),this.applyMatrix4(Rt),this}rotateX(e){return Rt.makeRotationX(e),this.applyMatrix4(Rt),this}rotateY(e){return Rt.makeRotationY(e),this.applyMatrix4(Rt),this}rotateZ(e){return Rt.makeRotationZ(e),this.applyMatrix4(Rt),this}translate(e,t,i){return Rt.makeTranslation(e,t,i),this.applyMatrix4(Rt),this}scale(e,t,i){return Rt.makeScale(e,t,i),this.applyMatrix4(Rt),this}lookAt(e){return is.lookAt(e),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=[];for(let i=0,n=e.length;i<n;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new kt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Tt.setFromBufferAttribute(r),this.morphTargetsRelative?(ct.addVectors(this.boundingBox.min,Tt.min),this.boundingBox.expandByPoint(ct),ct.addVectors(this.boundingBox.max,Tt.max),this.boundingBox.expandByPoint(ct)):(this.boundingBox.expandByPoint(Tt.min),this.boundingBox.expandByPoint(Tt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Tt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(ct.addVectors(Tt.min,wn.min),Tt.expandByPoint(ct),ct.addVectors(Tt.max,wn.max),Tt.expandByPoint(ct)):(Tt.expandByPoint(wn.min),Tt.expandByPoint(wn.max))}Tt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ct.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ct.fromBufferAttribute(o,h),l&&(qi.fromBufferAttribute(e,h),ct.add(qi)),n=Math.max(n,i.distanceToSquared(ct))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new L,l[F]=new L;const h=new L,c=new L,u=new L,d=new te,m=new te,g=new te,v=new L,p=new L;function f(F,M,S){h.fromBufferAttribute(i,F),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),c.sub(h),u.sub(h),m.sub(d),g.sub(d);const A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(A),p.copy(u).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(A),o[F].add(v),o[M].add(v),o[S].add(v),l[F].add(p),l[M].add(p),l[S].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,M=C.length;F<M;++F){const S=C[F],A=S.start,W=S.count;for(let B=A,X=A+W;B<X;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new L,b=new L,U=new L,T=new L;function E(F){U.fromBufferAttribute(n,F),T.copy(U);const M=o[F];y.copy(M),y.sub(U.multiplyScalar(U.dot(M))).normalize(),b.crossVectors(T,M);const A=b.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,A)}for(let F=0,M=C.length;F<M;++F){const S=C[F],A=S.start,W=S.count;for(let B=A,X=A+W;B<X;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const n=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L,u=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,m=t.count;d<m;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ct.fromBufferAttribute(e,t),ct.normalize(),e.setXYZ(t,ct.x,ct.y,ct.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*c;for(let f=0;f<c;f++)d[g++]=h[m++]}return new Ft(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=e(l,i);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const m=h[u];c.push(m.toJSON(e.data))}c.length>0&&(n[l]=c,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Na=new $e,_i=new qc,Jn=new di,Oa=new L,$i=new L,Yi=new L,ji=new L,ns=new L,er=new L,tr=new te,ir=new te,nr=new te,za=new L,Ba=new L,ka=new L,rr=new L,sr=new L;class gt extends vt{constructor(e=new It,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){er.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(ns.fromBufferAttribute(u,e),a?er.addScaledVector(ns,c):er.addScaledVector(ns.sub(t),c))}t.add(er)}return t}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jn.copy(i.boundingSphere),Jn.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Jn.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Jn,Oa)===null||_i.origin.distanceToSquared(Oa)>(e.far-e.near)**2))&&(Na.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Na),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],C=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=C,U=y;b<U;b+=3){const T=o.getX(b),E=o.getX(b+1),F=o.getX(b+2);n=ar(this,f,e,i,h,c,u,T,E,F),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const C=o.getX(p),y=o.getX(p+1),b=o.getX(p+2);n=ar(this,a,e,i,h,c,u,C,y,b),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],C=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=C,U=y;b<U;b+=3){const T=b,E=b+1,F=b+2;n=ar(this,f,e,i,h,c,u,T,E,F),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const C=p,y=p+1,b=p+2;n=ar(this,a,e,i,h,c,u,C,y,b),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function th(s,e,t,i,n,r,a,o){let l;if(e.side===Ct?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===fi,o),l===null)return null;sr.copy(o),sr.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(sr);return h<t.near||h>t.far?null:{distance:h,point:sr.clone(),object:s}}function ar(s,e,t,i,n,r,a,o,l,h){s.getVertexPosition(o,$i),s.getVertexPosition(l,Yi),s.getVertexPosition(h,ji);const c=th(s,e,t,i,$i,Yi,ji,rr);if(c){n&&(tr.fromBufferAttribute(n,o),ir.fromBufferAttribute(n,l),nr.fromBufferAttribute(n,h),c.uv=Wt.getInterpolation(rr,$i,Yi,ji,tr,ir,nr,new te)),r&&(tr.fromBufferAttribute(r,o),ir.fromBufferAttribute(r,l),nr.fromBufferAttribute(r,h),c.uv1=Wt.getInterpolation(rr,$i,Yi,ji,tr,ir,nr,new te)),a&&(za.fromBufferAttribute(a,o),Ba.fromBufferAttribute(a,l),ka.fromBufferAttribute(a,h),c.normal=Wt.getInterpolation(rr,$i,Yi,ji,za,Ba,ka,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new L,materialIndex:0};Wt.getNormal($i,Yi,ji,u.normal),c.face=u}return c}class Fi extends It{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2));function g(v,p,f,C,y,b,U,T,E,F,M){const S=b/E,A=U/F,W=b/2,B=U/2,X=T/2,q=E+1,k=F+1;let K=0,H=0;const me=new L;for(let Se=0;Se<k;Se++){const xe=Se*A-B;for(let Be=0;Be<q;Be++){const Ve=Be*S-W;me[v]=Ve*C,me[p]=xe*y,me[f]=X,h.push(me.x,me.y,me.z),me[v]=0,me[p]=0,me[f]=T>0?1:-1,c.push(me.x,me.y,me.z),u.push(Be/E),u.push(1-Se/F),K+=1}}for(let Se=0;Se<F;Se++)for(let xe=0;xe<E;xe++){const Be=d+xe+q*Se,Ve=d+xe+q*(Se+1),G=d+(xe+1)+q*(Se+1),ne=d+(xe+1)+q*Se;l.push(Be,Ve,ne),l.push(Ve,G,ne),H+=6}o.addGroup(m,H,M),m+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mn(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const i=mn(s[t]);for(const n in i)e[n]=i[n]}return e}function ih(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jo(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const pn={clone:mn,merge:St};var nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rt extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mn(e.uniforms),this.uniformsGroups=ih(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class el extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new L,Ha=new te,Ga=new te;class Dt extends el{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(An*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Un*2*Math.atan(Math.tan(An*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Ha,Ga),t.subVectors(Ga,Ha)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(An*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,Qi=1;class sh extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Dt(Ki,Qi,e,t);n.layers=this.layers,this.add(n);const r=new Dt(Ki,Qi,e,t);r.layers=this.layers,this.add(r);const a=new Dt(Ki,Qi,e,t);a.layers=this.layers,this.add(a);const o=new Dt(Ki,Qi,e,t);o.layers=this.layers,this.add(o);const l=new Dt(Ki,Qi,e,t);l.layers=this.layers,this.add(l);const h=new Dt(Ki,Qi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,c),e.setRenderTarget(u,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class tl extends Mt{constructor(e,t,i,n,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:cn,super(e,t,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ah extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new tl(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Fi(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:mn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:Xt});r.uniforms.tEquirect.value=t;const a=new gt(n,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=dt),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}const rs=new L,oh=new L,lh=new ze;class wi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=rs.subVectors(i,t).cross(oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(rs),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lh.getNormalMatrix(e),n=this.coplanarPoint(rs).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new di,or=new L;class Er{constructor(e=new wi,t=new wi,i=new wi,n=new wi,r=new wi,a=new wi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){const i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],h=n[4],c=n[5],u=n[6],d=n[7],m=n[8],g=n[9],v=n[10],p=n[11],f=n[12],C=n[13],y=n[14],b=n[15];if(i[0].setComponents(l-r,d-h,p-m,b-f).normalize(),i[1].setComponents(l+r,d+h,p+m,b+f).normalize(),i[2].setComponents(l+a,d+c,p+g,b+C).normalize(),i[3].setComponents(l-a,d-c,p-g,b-C).normalize(),i[4].setComponents(l-o,d-u,p-v,b-y).normalize(),t===ti)i[5].setComponents(l+o,d+u,p+v,b+y).normalize();else if(t===Mr)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(or.x=n.normal.x>0?e.max.x:e.min.x,or.y=n.normal.y>0?e.max.y:e.min.y,or.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function il(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ch(s){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){const c=l.array,u=l._updateRange,d=l.updateRanges;if(s.bindBuffer(h,o),u.count===-1&&d.length===0&&s.bufferSubData(h,0,c),d.length!==0){for(let m=0,g=d.length;m<g;m++){const v=d[m];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(h,u.offset*c.BYTES_PER_ELEMENT,c,u.offset,u.count),u.count=-1),l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:r,update:a}}class Tr extends It{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=e/o,d=t/l,m=[],g=[],v=[],p=[];for(let f=0;f<c;f++){const C=f*d-a;for(let y=0;y<h;y++){const b=y*u-r;g.push(b,-C,0),v.push(0,0,1),p.push(y/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let C=0;C<o;C++){const y=C+h*f,b=C+h*(f+1),U=C+1+h*(f+1),T=C+1+h*f;m.push(y,b,T),m.push(b,U,T)}this.setIndex(m),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.width,e.height,e.widthSegments,e.heightSegments)}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ph=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_h=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ch=`#ifdef USE_BUMPMAP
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fh=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ih=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uh=`vec3 transformedNormal = objectNormal;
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
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Gh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qh=`#ifdef USE_GRADIENTMAP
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
}`,Zh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ou=`PhysicalMaterial material;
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
#endif`,lu=`struct PhysicalMaterial {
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
}`,cu=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,du=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_u=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wu=`#ifdef USE_MORPHTARGETS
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
#endif`,Eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ku=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ku=`#ifdef USE_SKINNING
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
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zu=`#ifdef USE_SKINNING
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
#endif`,Ju=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nd=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pd=`#include <common>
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
}`,gd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,vd=`#define DISTANCE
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
}`,xd=`#define DISTANCE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`uniform float scale;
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
}`,Md=`uniform vec3 diffuse;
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
}`,bd=`#include <common>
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
}`,Cd=`uniform vec3 diffuse;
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
}`,wd=`#define LAMBERT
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
}`,Ed=`#define LAMBERT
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
}`,Td=`#define MATCAP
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
}`,Pd=`#define MATCAP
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
}`,Ad=`#define NORMAL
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
}`,Rd=`#define NORMAL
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
}`,Ld=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Fd=`#define STANDARD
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
}`,Id=`#define STANDARD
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
}`,Ud=`#define TOON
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
}`,Nd=`#define TOON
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
}`,Od=`uniform float size;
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
}`,zd=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,kd=`uniform vec3 color;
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
}`,Hd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Gd=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:hh,alphahash_pars_fragment:uh,alphamap_fragment:dh,alphamap_pars_fragment:fh,alphatest_fragment:mh,alphatest_pars_fragment:ph,aomap_fragment:gh,aomap_pars_fragment:vh,batching_pars_vertex:xh,batching_vertex:yh,begin_vertex:Sh,beginnormal_vertex:_h,bsdfs:Mh,iridescence_fragment:bh,bumpmap_pars_fragment:Ch,clipping_planes_fragment:wh,clipping_planes_pars_fragment:Eh,clipping_planes_pars_vertex:Th,clipping_planes_vertex:Ph,color_fragment:Ah,color_pars_fragment:Rh,color_pars_vertex:Lh,color_vertex:Dh,common:Fh,cube_uv_reflection_fragment:Ih,defaultnormal_vertex:Uh,displacementmap_pars_vertex:Nh,displacementmap_vertex:Oh,emissivemap_fragment:zh,emissivemap_pars_fragment:Bh,colorspace_fragment:kh,colorspace_pars_fragment:Hh,envmap_fragment:Gh,envmap_common_pars_fragment:Vh,envmap_pars_fragment:Wh,envmap_pars_vertex:Xh,envmap_physical_pars_fragment:iu,envmap_vertex:qh,fog_vertex:$h,fog_pars_vertex:Yh,fog_fragment:jh,fog_pars_fragment:Kh,gradientmap_pars_fragment:Qh,lightmap_pars_fragment:Zh,lights_lambert_fragment:Jh,lights_lambert_pars_fragment:eu,lights_pars_begin:tu,lights_toon_fragment:nu,lights_toon_pars_fragment:ru,lights_phong_fragment:su,lights_phong_pars_fragment:au,lights_physical_fragment:ou,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:hu,lights_fragment_end:uu,logdepthbuf_fragment:du,logdepthbuf_pars_fragment:fu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:pu,map_fragment:gu,map_pars_fragment:vu,map_particle_fragment:xu,map_particle_pars_fragment:yu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:_u,morphinstance_vertex:Mu,morphcolor_vertex:bu,morphnormal_vertex:Cu,morphtarget_pars_vertex:wu,morphtarget_vertex:Eu,normal_fragment_begin:Tu,normal_fragment_maps:Pu,normal_pars_fragment:Au,normal_pars_vertex:Ru,normal_vertex:Lu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Fu,clearcoat_normal_fragment_maps:Iu,clearcoat_pars_fragment:Uu,iridescence_pars_fragment:Nu,opaque_fragment:Ou,packing:zu,premultiplied_alpha_fragment:Bu,project_vertex:ku,dithering_fragment:Hu,dithering_pars_fragment:Gu,roughnessmap_fragment:Vu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:Xu,shadowmap_pars_vertex:qu,shadowmap_vertex:$u,shadowmask_pars_fragment:Yu,skinbase_vertex:ju,skinning_pars_vertex:Ku,skinning_vertex:Qu,skinnormal_vertex:Zu,specularmap_fragment:Ju,specularmap_pars_fragment:ed,tonemapping_fragment:td,tonemapping_pars_fragment:id,transmission_fragment:nd,transmission_pars_fragment:rd,uv_pars_fragment:sd,uv_pars_vertex:ad,uv_vertex:od,worldpos_vertex:ld,background_vert:cd,background_frag:hd,backgroundCube_vert:ud,backgroundCube_frag:dd,cube_vert:fd,cube_frag:md,depth_vert:pd,depth_frag:gd,distanceRGBA_vert:vd,distanceRGBA_frag:xd,equirect_vert:yd,equirect_frag:Sd,linedashed_vert:_d,linedashed_frag:Md,meshbasic_vert:bd,meshbasic_frag:Cd,meshlambert_vert:wd,meshlambert_frag:Ed,meshmatcap_vert:Td,meshmatcap_frag:Pd,meshnormal_vert:Ad,meshnormal_frag:Rd,meshphong_vert:Ld,meshphong_frag:Dd,meshphysical_vert:Fd,meshphysical_frag:Id,meshtoon_vert:Ud,meshtoon_frag:Nd,points_vert:Od,points_frag:zd,shadow_vert:Bd,shadow_frag:kd,sprite_vert:Hd,sprite_frag:Gd},he={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Vt={basic:{uniforms:St([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:St([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Te(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:St([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:St([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:St([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Te(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:St([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:St([he.points,he.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:St([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:St([he.common,he.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:St([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:St([he.sprite,he.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:St([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:St([he.lights,he.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Vt.physical={uniforms:St([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const lr={r:0,b:0,g:0},bi=new _t,Vd=new $e;function Wd(s,e,t,i,n,r,a){const o=new Te(0);let l=r===!0?0:1,h,c,u=null,d=0,m=null;function g(C){let y=C.isScene===!0?C.background:null;return y&&y.isTexture&&(y=(C.backgroundBlurriness>0?t:e).get(y)),y}function v(C){let y=!1;const b=g(C);b===null?f(o,l):b&&b.isColor&&(f(b,1),y=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(C,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Cr)?(c===void 0&&(c=new gt(new Fi(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:mn(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),bi.copy(y.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(bi)),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==Qe,(u!==b||d!==b.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,m=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new gt(new Tr(2,2),new rt({name:"BackgroundMaterial",uniforms:mn(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=qe.getTransfer(b.colorSpace)!==Qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,m=s.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function f(C,y){C.getRGB(lr,Jo(s)),i.buffers.color.setClear(lr.r,lr.g,lr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(C,y=1){o.set(C),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,f(o,l)},render:v,addToRenderList:p}}function Xd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,a=!1;function o(S,A,W,B,X){let q=!1;const k=u(B,W,A);r!==k&&(r=k,h(r.object)),q=m(S,B,W,X),q&&g(S,B,W,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(S,A,W,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function h(S){return s.bindVertexArray(S)}function c(S){return s.deleteVertexArray(S)}function u(S,A,W){const B=W.wireframe===!0;let X=i[S.id];X===void 0&&(X={},i[S.id]=X);let q=X[A.id];q===void 0&&(q={},X[A.id]=q);let k=q[B];return k===void 0&&(k=d(l()),q[B]=k),k}function d(S){const A=[],W=[],B=[];for(let X=0;X<t;X++)A[X]=0,W[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:W,attributeDivisors:B,object:S,attributes:{},index:null}}function m(S,A,W,B){const X=r.attributes,q=A.attributes;let k=0;const K=W.getAttributes();for(const H in K)if(K[H].location>=0){const Se=X[H];let xe=q[H];if(xe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),Se===void 0||Se.attribute!==xe||xe&&Se.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(S,A,W,B){const X={},q=A.attributes;let k=0;const K=W.getAttributes();for(const H in K)if(K[H].location>=0){let Se=q[H];Se===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor));const xe={};xe.attribute=Se,Se&&Se.data&&(xe.data=Se.data),X[H]=xe,k++}r.attributes=X,r.attributesNum=k,r.index=B}function v(){const S=r.newAttributes;for(let A=0,W=S.length;A<W;A++)S[A]=0}function p(S){f(S,0)}function f(S,A){const W=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;W[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),X[S]!==A&&(s.vertexAttribDivisor(S,A),X[S]=A)}function C(){const S=r.newAttributes,A=r.enabledAttributes;for(let W=0,B=A.length;W<B;W++)A[W]!==S[W]&&(s.disableVertexAttribArray(W),A[W]=0)}function y(S,A,W,B,X,q,k){k===!0?s.vertexAttribIPointer(S,A,W,X,q):s.vertexAttribPointer(S,A,W,B,X,q)}function b(S,A,W,B){v();const X=B.attributes,q=W.getAttributes(),k=A.defaultAttributeValues;for(const K in q){const H=q[K];if(H.location>=0){let me=X[K];if(me===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){const Se=me.normalized,xe=me.itemSize,Be=e.get(me);if(Be===void 0)continue;const Ve=Be.buffer,G=Be.type,ne=Be.bytesPerElement,ye=G===s.INT||G===s.UNSIGNED_INT||me.gpuType===Uo;if(me.isInterleavedBufferAttribute){const le=me.data,Ie=le.stride,Ue=me.offset;if(le.isInstancedInterleavedBuffer){for(let De=0;De<H.locationSize;De++)f(H.location+De,le.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<H.locationSize;De++)p(H.location+De);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let De=0;De<H.locationSize;De++)y(H.location+De,xe/H.locationSize,G,Se,Ie*ne,(Ue+xe/H.locationSize*De)*ne,ye)}else{if(me.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)f(H.location+le,me.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let le=0;le<H.locationSize;le++)p(H.location+le);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let le=0;le<H.locationSize;le++)y(H.location+le,xe/H.locationSize,G,Se,xe*ne,xe/H.locationSize*le*ne,ye)}}else if(k!==void 0){const Se=k[K];if(Se!==void 0)switch(Se.length){case 2:s.vertexAttrib2fv(H.location,Se);break;case 3:s.vertexAttrib3fv(H.location,Se);break;case 4:s.vertexAttrib4fv(H.location,Se);break;default:s.vertexAttrib1fv(H.location,Se)}}}}C()}function U(){F();for(const S in i){const A=i[S];for(const W in A){const B=A[W];for(const X in B)c(B[X].object),delete B[X];delete A[W]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const W in A){const B=A[W];for(const X in B)c(B[X].object),delete B[X];delete A[W]}delete i[S.id]}function E(S){for(const A in i){const W=i[A];if(W[S.id]===void 0)continue;const B=W[S.id];for(const X in B)c(B[X].object),delete B[X];delete W[S.id]}}function F(){M(),a=!0,r!==n&&(r=n,h(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:F,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:C}}function qd(s,e,t){let i;function n(h){i=h}function r(h,c){s.drawArrays(i,h,c),t.update(c,i,1)}function a(h,c,u){u!==0&&(s.drawArraysInstanced(i,h,c,u),t.update(c,i,u))}function o(h,c,u){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u;m++)this.render(h[m],c[m]);else{d.multiDrawArraysWEBGL(i,h,0,c,0,u);let m=0;for(let g=0;g<u;g++)m+=c[g];t.update(m,i,1)}}function l(h,c,u,d){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v];for(let v=0;v<d.length;v++)t.update(g,i,d[v])}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $d(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==Pt&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const E=T===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==mi&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bt&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),f=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:f,maxVaryings:C,maxFragmentUniforms:y,vertexTextures:b,maxSamples:U}}function Yd(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new wi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||n;return n=d,i=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?c(null):h();else{const C=r?0:i,y=C*4;let b=f.clippingState||null;l.value=b,b=c(g,d,y,m);for(let U=0;U!==y;++U)b[U]=t[U];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,b=m;y!==v;++y,b+=4)a.copy(u[y]).applyMatrix4(C,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function jd(s){let e=new WeakMap;function t(a,o){return o===xs?a.mapping=cn:o===ys&&(a.mapping=hn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xs||o===ys)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new ah(l.height);return h.fromEquirectangularTexture(s,a),e.set(a,h),a.addEventListener("dispose",n),t(h.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ls extends el{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const tn=4,Va=[.125,.215,.35,.446,.526,.582],Pi=20,ss=new Ls,Wa=new Te;let as=null,os=0,ls=0,cs=!1;const Ei=(1+Math.sqrt(5))/2,Zi=1/Ei,Xa=[new L(-Ei,Zi,0),new L(Ei,Zi,0),new L(-Zi,0,Ei),new L(Zi,0,Ei),new L(0,Ei,-Zi),new L(0,Ei,Zi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){as=this._renderer.getRenderTarget(),os=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ya(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(as,os,ls),this._renderer.xr.enabled=cs,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cn||e.mapping===hn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),as=this._renderer.getRenderTarget(),os=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:ii,format:Pt,colorSpace:pi,depthBuffer:!1},n=$a(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$a(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kd(r)),this._blurMaterial=Qd(r,e,t)}return n}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,ss)}_sceneToCubeUV(e,t,i,n){const o=new Dt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Wa),c.toneMapping=ui,c.autoClear=!1;const m=new Sn({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),g=new gt(new Fi,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Wa),v=!0);for(let f=0;f<6;f++){const C=f%3;C===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):C===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));const y=this._cubeSize;cr(n,C*y,f>2?y:0,y,y),c.setRenderTarget(n),v&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===cn||e.mapping===hn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ya());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;cr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ss)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xa[(n-r-1)%Xa.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new gt(this._lodPlanes[n],h),d=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Pi-1),v=r/g,p=isFinite(r)?1+Math.floor(c*v):Pi;p>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const f=[];let C=0;for(let E=0;E<Pi;++E){const F=E/v,M=Math.exp(-F*F/2);f.push(M),E===0?C+=M:E<p&&(C+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/C;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const b=this._sizeLods[n],U=3*b*(n>y-tn?n-y+tn:0),T=4*(this._cubeSize-b);cr(t,U,T,3*b,2*b),l.setRenderTarget(t),l.render(u,ss)}}function Kd(s){const e=[],t=[],i=[];let n=s;const r=s-tn+1+Va.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>s-tn?l=Va[a-s+tn-1]:a===0&&(l=0),i.push(l);const h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,v=3,p=2,f=1,C=new Float32Array(v*g*m),y=new Float32Array(p*g*m),b=new Float32Array(f*g*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,F=T>2?0:-1,M=[E,F,0,E+2/3,F,0,E+2/3,F+1,0,E,F,0,E+2/3,F+1,0,E,F+1,0];C.set(M,v*g*T),y.set(d,p*g*T);const S=[T,T,T,T,T,T];b.set(S,f*g*T)}const U=new It;U.setAttribute("position",new Ft(C,v)),U.setAttribute("uv",new Ft(y,p)),U.setAttribute("faceIndex",new Ft(b,f)),e.push(U),n>tn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $a(s,e,t){const i=new bt(s,e,t);return i.texture.mapping=Cr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Qd(s,e,t){const i=new Float32Array(Pi),n=new L(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ds(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function Ya(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ds(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function ja(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ds(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function Ds(){return`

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
	`}function Zd(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===xs||l===ys,c=l===cn||l===hn;if(h||c){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new qa(s)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return h&&m&&m.height>0||c&&m&&n(m)?(t===null&&(t=new qa(s)),u=h?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Jd(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ef(s,e,t,i){const n={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)e.remove(v[p])}d.removeEventListener("dispose",a),delete n[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)e.update(v[p],s.ARRAY_BUFFER)}}function h(u){const d=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const C=m.array;v=m.version;for(let y=0,b=C.length;y<b;y+=3){const U=C[y+0],T=C[y+1],E=C[y+2];d.push(U,T,T,E,E,U)}}else if(g!==void 0){const C=g.array;v=g.version;for(let y=0,b=C.length/3-1;y<b;y+=3){const U=y+0,T=y+1,E=y+2;d.push(U,T,T,E,E,U)}}else return;const p=new(Xo(d)?Zo:Qo)(d,1);p.version=v;const f=r.get(u);f&&e.remove(f),r.set(u,p)}function c(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function tf(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){s.drawElements(i,m,r,d*a),t.update(m,i,1)}function h(d,m,g){g!==0&&(s.drawElementsInstanced(i,m,r,d*a,g),t.update(m,i,g))}function c(d,m,g){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<g;p++)this.render(d[p]/a,m[p]);else{v.multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,i,1)}}function u(d,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)h(d[f]/a,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,g);let f=0;for(let C=0;C<g;C++)f+=m[C];for(let C=0;C<v.length;C++)t.update(f,i,v[C])}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function nf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function rf(s,e,t){const i=new WeakMap,n=new ht;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],C=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let U=o.attributes.position.count*b,T=1;U>e.maxTextureSize&&(T=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const E=new Float32Array(U*T*4*u),F=new Yo(E,U,T,u);F.type=Bt,F.needsUpdate=!0;const M=b*4;for(let A=0;A<u;A++){const W=f[A],B=C[A],X=y[A],q=U*T*4*A;for(let k=0;k<W.count;k++){const K=k*M;g===!0&&(n.fromBufferAttribute(W,k),E[q+K+0]=n.x,E[q+K+1]=n.y,E[q+K+2]=n.z,E[q+K+3]=0),v===!0&&(n.fromBufferAttribute(B,k),E[q+K+4]=n.x,E[q+K+5]=n.y,E[q+K+6]=n.z,E[q+K+7]=0),p===!0&&(n.fromBufferAttribute(X,k),E[q+K+8]=n.x,E[q+K+9]=n.y,E[q+K+10]=n.z,E[q+K+11]=X.itemSize===4?n.w:1)}}d={count:u,texture:F,size:new te(U,T)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function sf(s,e,t,i){let n=new WeakMap;function r(l){const h=i.render.frame,c=l.geometry,u=e.get(l,c);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function a(){n=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}class nl extends Mt{constructor(e,t,i,n,r,a,o,l,h,c=an){if(c!==an&&c!==fn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===an&&(i=un),i===void 0&&c===fn&&(i=dn),super(null,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pt,this.minFilter=l!==void 0?l:pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const rl=new Mt,sl=new nl(1,1);sl.compareFunction=Wo;const al=new Yo,ol=new Wc,ll=new tl,Ka=[],Qa=[],Za=new Float32Array(16),Ja=new Float32Array(9),eo=new Float32Array(4);function _n(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=Ka[n];if(r===void 0&&(r=new Float32Array(n),Ka[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function st(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function at(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Pr(s,e){let t=Qa[e];t===void 0&&(t=new Int32Array(e),Qa[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function af(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function of(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;s.uniform2fv(this.addr,e),at(t,e)}}function lf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(st(t,e))return;s.uniform3fv(this.addr,e),at(t,e)}}function cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;s.uniform4fv(this.addr,e),at(t,e)}}function hf(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),at(t,e)}else{if(st(t,i))return;eo.set(i),s.uniformMatrix2fv(this.addr,!1,eo),at(t,i)}}function uf(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),at(t,e)}else{if(st(t,i))return;Ja.set(i),s.uniformMatrix3fv(this.addr,!1,Ja),at(t,i)}}function df(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),at(t,e)}else{if(st(t,i))return;Za.set(i),s.uniformMatrix4fv(this.addr,!1,Za),at(t,i)}}function ff(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;s.uniform2iv(this.addr,e),at(t,e)}}function pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(st(t,e))return;s.uniform3iv(this.addr,e),at(t,e)}}function gf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;s.uniform4iv(this.addr,e),at(t,e)}}function vf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function xf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;s.uniform2uiv(this.addr,e),at(t,e)}}function yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(st(t,e))return;s.uniform3uiv(this.addr,e),at(t,e)}}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;s.uniform4uiv(this.addr,e),at(t,e)}}function _f(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);const r=this.type===s.SAMPLER_2D_SHADOW?sl:rl;t.setTexture2D(e||r,n)}function Mf(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ol,n)}function bf(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ll,n)}function Cf(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||al,n)}function wf(s){switch(s){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return ff;case 35667:case 35671:return mf;case 35668:case 35672:return pf;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return xf;case 36295:return yf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return _f;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Cf}}function Ef(s,e){s.uniform1fv(this.addr,e)}function Tf(s,e){const t=_n(e,this.size,2);s.uniform2fv(this.addr,t)}function Pf(s,e){const t=_n(e,this.size,3);s.uniform3fv(this.addr,t)}function Af(s,e){const t=_n(e,this.size,4);s.uniform4fv(this.addr,t)}function Rf(s,e){const t=_n(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lf(s,e){const t=_n(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Df(s,e){const t=_n(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ff(s,e){s.uniform1iv(this.addr,e)}function If(s,e){s.uniform2iv(this.addr,e)}function Uf(s,e){s.uniform3iv(this.addr,e)}function Nf(s,e){s.uniform4iv(this.addr,e)}function Of(s,e){s.uniform1uiv(this.addr,e)}function zf(s,e){s.uniform2uiv(this.addr,e)}function Bf(s,e){s.uniform3uiv(this.addr,e)}function kf(s,e){s.uniform4uiv(this.addr,e)}function Hf(s,e,t){const i=this.cache,n=e.length,r=Pr(t,n);st(i,r)||(s.uniform1iv(this.addr,r),at(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||rl,r[a])}function Gf(s,e,t){const i=this.cache,n=e.length,r=Pr(t,n);st(i,r)||(s.uniform1iv(this.addr,r),at(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||ol,r[a])}function Vf(s,e,t){const i=this.cache,n=e.length,r=Pr(t,n);st(i,r)||(s.uniform1iv(this.addr,r),at(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||ll,r[a])}function Wf(s,e,t){const i=this.cache,n=e.length,r=Pr(t,n);st(i,r)||(s.uniform1iv(this.addr,r),at(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||al,r[a])}function Xf(s){switch(s){case 5126:return Ef;case 35664:return Tf;case 35665:return Pf;case 35666:return Af;case 35674:return Rf;case 35675:return Lf;case 35676:return Df;case 5124:case 35670:return Ff;case 35667:case 35671:return If;case 35668:case 35672:return Uf;case 35669:case 35673:return Nf;case 5125:return Of;case 36294:return zf;case 36295:return Bf;case 36296:return kf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Gf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return Wf}}class qf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wf(t.type)}}class $f{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xf(t.type)}}class Yf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const hs=/(\w+)(\])?(\[|\.)?/g;function to(s,e){s.seq.push(e),s.map[e.id]=e}function jf(s,e,t){const i=s.name,n=i.length;for(hs.lastIndex=0;;){const r=hs.exec(i),a=hs.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){to(t,h===void 0?new qf(o,s,e):new $f(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Yf(o),to(t,u)),t=u}}}class pr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);jf(r,a,this)}}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function io(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Kf=37297;let Qf=0;function Zf(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Jf(s){const e=qe.getPrimaries(qe.workingColorSpace),t=qe.getPrimaries(s);let i;switch(e===t?i="":e===_r&&t===Sr?i="LinearDisplayP3ToLinearSRGB":e===Sr&&t===_r&&(i="LinearSRGBToLinearDisplayP3"),s){case pi:case wr:return[i,"LinearTransferOETF"];case Lt:case As:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function no(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Zf(s.getShaderSource(e),a)}else return n}function em(s,e){const t=Jf(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function tm(s,e){let t;switch(e){case Ao:t="Linear";break;case Ro:t="Reinhard";break;case Lo:t="OptimizedCineon";break;case Ps:t="ACESFilmic";break;case Do:t="AgX";break;case Fo:t="Neutral";break;case tc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function im(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function nm(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Pn(s){return s!==""}function ro(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function so(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ms(s){return s.replace(sm,om)}const am=new Map;function om(s,e){let t=Oe[e];if(t===void 0){const i=am.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ms(t)}const lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ao(s){return s.replace(lm,cm)}function cm(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function oo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function hm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===To?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function um(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cn:case hn:e="ENVMAP_TYPE_CUBE";break;case Cr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hn:e="ENVMAP_MODE_REFRACTION";break}return e}function fm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Po:e="ENVMAP_BLENDING_MULTIPLY";break;case Jl:e="ENVMAP_BLENDING_MIX";break;case ec:e="ENVMAP_BLENDING_ADD";break}return e}function mm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function pm(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=hm(t),h=um(t),c=dm(t),u=fm(t),d=mm(t),m=im(t),g=nm(r),v=n.createProgram();let p,f,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pn).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pn).join(`
`),f.length>0&&(f+=`
`)):(p=[oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),f=[oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Oe.tonemapping_pars_fragment:"",t.toneMapping!==ui?tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,em("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),a=Ms(a),a=ro(a,t),a=so(a,t),o=Ms(o),o=ro(o,t),o=so(o,t),a=ao(a),o=ao(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=C+p+a,b=C+f+o,U=io(n,n.VERTEX_SHADER,y),T=io(n,n.FRAGMENT_SHADER,b);n.attachShader(v,U),n.attachShader(v,T),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function E(A){if(s.debug.checkShaderErrors){const W=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(U).trim(),X=n.getShaderInfoLog(T).trim();let q=!0,k=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,U,T);else{const K=no(n,U,"vertex"),H=no(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+K+`
`+H)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||X==="")&&(k=!1);k&&(A.diagnostics={runnable:q,programLog:W,vertexShader:{log:B,prefix:p},fragmentShader:{log:X,prefix:f}})}n.deleteShader(U),n.deleteShader(T),F=new pr(n,v),M=rm(n,v)}let F;this.getUniforms=function(){return F===void 0&&E(this),F};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,Kf)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=T,this}let gm=0;class vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xm(e),t.set(e,i)),i}}class xm{constructor(e){this.id=gm++,this.code=e,this.usedTimes=0}}function ym(s,e,t,i,n,r,a){const o=new jo,l=new vm,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let m=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return h.add(M),M===0?"uv":`uv${M}`}function p(M,S,A,W,B){const X=W.fog,q=B.geometry,k=M.isMeshStandardMaterial?W.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),H=K&&K.mapping===Cr?K.image.height:null,me=g[M.type];M.precision!==null&&(m=n.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=Se!==void 0?Se.length:0;let Be=0;q.morphAttributes.position!==void 0&&(Be=1),q.morphAttributes.normal!==void 0&&(Be=2),q.morphAttributes.color!==void 0&&(Be=3);let Ve,G,ne,ye;if(me){const je=Vt[me];Ve=je.vertexShader,G=je.fragmentShader}else Ve=M.vertexShader,G=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);const le=s.getRenderTarget(),Ie=B.isInstancedMesh===!0,Ue=B.isBatchedMesh===!0,De=!!M.map,P=!!M.matcap,$=!!K,Z=!!M.aoMap,re=!!M.lightMap,ee=!!M.bumpMap,ie=!!M.normalMap,pe=!!M.displacementMap,de=!!M.emissiveMap,Fe=!!M.metalnessMap,w=!!M.roughnessMap,x=M.anisotropy>0,z=M.clearcoat>0,Q=M.dispersion>0,j=M.iridescence>0,J=M.sheen>0,Ce=M.transmission>0,ce=x&&!!M.anisotropyMap,ue=z&&!!M.clearcoatMap,Ne=z&&!!M.clearcoatNormalMap,se=z&&!!M.clearcoatRoughnessMap,Me=j&&!!M.iridescenceMap,He=j&&!!M.iridescenceThicknessMap,Re=J&&!!M.sheenColorMap,fe=J&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Ge=!!M.specularColorMap,tt=!!M.specularIntensityMap,R=Ce&&!!M.transmissionMap,ge=Ce&&!!M.thicknessMap,V=!!M.gradientMap,Y=!!M.alphaMap,oe=M.alphaTest>0,Le=!!M.alphaHash,We=!!M.extensions;let it=ui;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(it=s.toneMapping);const ot={shaderID:me,shaderType:M.type,shaderName:M.name,vertexShader:Ve,fragmentShader:G,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ue,batchingColor:Ue&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:pi,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:P,envMap:$,envMapMode:$&&K.mapping,envMapCubeUVHeight:H,aoMap:Z,lightMap:re,bumpMap:ee,normalMap:ie,displacementMap:d&&pe,emissiveMap:de,normalMapObjectSpace:ie&&M.normalMapType===fc,normalMapTangentSpace:ie&&M.normalMapType===Vo,metalnessMap:Fe,roughnessMap:w,anisotropy:x,anisotropyMap:ce,clearcoat:z,clearcoatMap:ue,clearcoatNormalMap:Ne,clearcoatRoughnessMap:se,dispersion:Q,iridescence:j,iridescenceMap:Me,iridescenceThicknessMap:He,sheen:J,sheenColorMap:Re,sheenRoughnessMap:fe,specularMap:ke,specularColorMap:Ge,specularIntensityMap:tt,transmission:Ce,transmissionMap:R,thicknessMap:ge,gradientMap:V,opaque:M.transparent===!1&&M.blending===sn&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:oe,alphaHash:Le,combine:M.combine,mapUv:De&&v(M.map.channel),aoMapUv:Z&&v(M.aoMap.channel),lightMapUv:re&&v(M.lightMap.channel),bumpMapUv:ee&&v(M.bumpMap.channel),normalMapUv:ie&&v(M.normalMap.channel),displacementMapUv:pe&&v(M.displacementMap.channel),emissiveMapUv:de&&v(M.emissiveMap.channel),metalnessMapUv:Fe&&v(M.metalnessMap.channel),roughnessMapUv:w&&v(M.roughnessMap.channel),anisotropyMapUv:ce&&v(M.anisotropyMap.channel),clearcoatMapUv:ue&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(M.sheenRoughnessMap.channel),specularMapUv:ke&&v(M.specularMap.channel),specularColorMapUv:Ge&&v(M.specularColorMap.channel),specularIntensityMapUv:tt&&v(M.specularIntensityMap.channel),transmissionMapUv:R&&v(M.transmissionMap.channel),thicknessMapUv:ge&&v(M.thicknessMap.channel),alphaMapUv:Y&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ie||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(De||Y),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&qe.getTransfer(M.map.colorSpace)===Qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===Ct,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:We&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=h.has(1),ot.vertexUv2s=h.has(2),ot.vertexUv3s=h.has(3),h.clear(),ot}function f(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(C(S,M),y(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function C(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.doubleSided&&o.enable(10),S.flipSided&&o.enable(11),S.useDepthPacking&&o.enable(12),S.dithering&&o.enable(13),S.transmission&&o.enable(14),S.sheen&&o.enable(15),S.opaque&&o.enable(16),S.pointsUvs&&o.enable(17),S.decodeVideoTexture&&o.enable(18),S.alphaToCoverage&&o.enable(19),M.push(o.mask)}function b(M){const S=g[M.type];let A;if(S){const W=Vt[S];A=pn.clone(W.uniforms)}else A=M.uniforms;return A}function U(M,S){let A;for(let W=0,B=c.length;W<B;W++){const X=c[W];if(X.cacheKey===S){A=X,++A.usedTimes;break}}return A===void 0&&(A=new pm(s,S,M,r),c.push(A)),A}function T(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function E(M){l.remove(M)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:U,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:F}}function Sm(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function i(r,a,o){s.get(r)[a]=o}function n(){s=new WeakMap}return{get:e,remove:t,update:i,dispose:n}}function _m(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function lo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function co(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,m,g,v,p){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),e++,f}function o(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):t.push(f)}function l(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):t.unshift(f)}function h(u,d){t.length>1&&t.sort(u||_m),i.length>1&&i.sort(d||lo),n.length>1&&n.sort(d||lo)}function c(){for(let u=e,d=s.length;u<d;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:c,sort:h}}function Mm(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new co,s.set(i,[a])):n>=r.length?(a=new co,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function bm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Te};break;case"SpotLight":t={position:new L,direction:new L,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Cm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let wm=0;function Em(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tm(s){const e=new bm,t=Cm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);const n=new L,r=new $e,a=new $e;function o(h){let c=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,C=0,y=0,b=0,U=0,T=0,E=0;h.sort(Em);for(let M=0,S=h.length;M<S;M++){const A=h[M],W=A.color,B=A.intensity,X=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=W.r*B,u+=W.g*B,d+=W.b*B;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],B);E++}else if(A.isDirectionalLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const K=A.shadow,H=t.get(A);H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=A.shadow.matrix,C++}i.directional[m]=k,m++}else if(A.isSpotLight){const k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(W).multiplyScalar(B),k.distance=X,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[v]=k;const K=A.shadow;if(A.map&&(i.spotLightMap[U]=A.map,U++,K.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[v]=K.matrix,A.castShadow){const H=t.get(A);H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=q,b++}v++}else if(A.isRectAreaLight){const k=e.get(A);k.color.copy(W).multiplyScalar(B),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=k,p++}else if(A.isPointLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const K=A.shadow,H=t.get(A);H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=k,g++}else if(A.isHemisphereLight){const k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(B),k.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[f]=k,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const F=i.hash;(F.directionalLength!==m||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==p||F.hemiLength!==f||F.numDirectionalShadows!==C||F.numPointShadows!==y||F.numSpotShadows!==b||F.numSpotMaps!==U||F.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+U-T,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,F.directionalLength=m,F.pointLength=g,F.spotLength=v,F.rectAreaLength=p,F.hemiLength=f,F.numDirectionalShadows=C,F.numPointShadows=y,F.numSpotShadows=b,F.numSpotMaps=U,F.numLightProbes=E,i.version=wm++)}function l(h,c){let u=0,d=0,m=0,g=0,v=0;const p=c.matrixWorldInverse;for(let f=0,C=h.length;f<C;f++){const y=h[f];if(y.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),u++}else if(y.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function ho(s){const e=new Tm(s),t=[],i=[];function n(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Pm(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new ho(s),e.set(n,[o])):r>=a.length?(o=new ho(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class cl extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Am extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lm=`uniform sampler2D shadow_pass;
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
}`;function Dm(s,e,t){let i=new Er;const n=new te,r=new te,a=new ht,o=new cl({depthPacking:Go}),l=new Am,h={},c=t.maxTextureSize,u={[fi]:Ct,[Ct]:fi,[zt]:zt},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Rm,fragmentShader:Lm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let f=this.type;this.render=function(T,E,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Xt),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const B=f!==ei&&this.type===ei,X=f===ei&&this.type!==ei;for(let q=0,k=T.length;q<k;q++){const K=T[q],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const me=H.getFrameExtents();if(n.multiply(me),r.copy(H.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/me.x),n.x=r.x*me.x,H.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/me.y),n.y=r.y*me.y,H.mapSize.y=r.y)),H.map===null||B===!0||X===!0){const xe=this.type!==ei?{minFilter:pt,magFilter:pt}:{};H.map!==null&&H.map.dispose(),H.map=new bt(n.x,n.y,xe),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const Se=H.getViewportCount();for(let xe=0;xe<Se;xe++){const Be=H.getViewport(xe);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),W.viewport(a),H.updateMatrices(K,xe),i=H.getFrustum(),b(E,F,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===ei&&C(H,F),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(M,S,A)};function C(T,E){const F=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bt(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,F,d,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,F,m,v,null)}function y(T,E,F,M){let S=null;const A=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=F.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const W=S.uuid,B=E.uuid;let X=h[W];X===void 0&&(X={},h[W]=X);let q=X[B];q===void 0&&(q=S.clone(),X[B]=q,E.addEventListener("dispose",U)),S=q}if(S.visible=E.visible,S.wireframe=E.wireframe,M===ei?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,F.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const W=s.properties.get(S);W.light=F}return S}function b(T,E,F,M,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ei)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);const B=e.update(T),X=T.material;if(Array.isArray(X)){const q=B.groups;for(let k=0,K=q.length;k<K;k++){const H=q[k],me=X[H.materialIndex];if(me&&me.visible){const Se=y(T,me,M,S);T.onBeforeShadow(s,T,E,F,B,Se,H),s.renderBufferDirect(F,null,B,Se,T,H),T.onAfterShadow(s,T,E,F,B,Se,H)}}}else if(X.visible){const q=y(T,X,M,S);T.onBeforeShadow(s,T,E,F,B,q,null),s.renderBufferDirect(F,null,B,q,T,null),T.onAfterShadow(s,T,E,F,B,q,null)}}const W=T.children;for(let B=0,X=W.length;B<X;B++)b(W[B],E,F,M,S)}function U(T){T.target.removeEventListener("dispose",U);for(const F in h){const M=h[F],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Fm(s){function e(){let R=!1;const ge=new ht;let V=null;const Y=new ht(0,0,0,0);return{setMask:function(oe){V!==oe&&!R&&(s.colorMask(oe,oe,oe,oe),V=oe)},setLocked:function(oe){R=oe},setClear:function(oe,Le,We,it,ot){ot===!0&&(oe*=it,Le*=it,We*=it),ge.set(oe,Le,We,it),Y.equals(ge)===!1&&(s.clearColor(oe,Le,We,it),Y.copy(ge))},reset:function(){R=!1,V=null,Y.set(-1,0,0,0)}}}function t(){let R=!1,ge=null,V=null,Y=null;return{setTest:function(oe){oe?ye(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(oe){ge!==oe&&!R&&(s.depthMask(oe),ge=oe)},setFunc:function(oe){if(V!==oe){switch(oe){case ql:s.depthFunc(s.NEVER);break;case $l:s.depthFunc(s.ALWAYS);break;case Yl:s.depthFunc(s.LESS);break;case vr:s.depthFunc(s.LEQUAL);break;case jl:s.depthFunc(s.EQUAL);break;case Kl:s.depthFunc(s.GEQUAL);break;case Ql:s.depthFunc(s.GREATER);break;case Zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}V=oe}},setLocked:function(oe){R=oe},setClear:function(oe){Y!==oe&&(s.clearDepth(oe),Y=oe)},reset:function(){R=!1,ge=null,V=null,Y=null}}}function i(){let R=!1,ge=null,V=null,Y=null,oe=null,Le=null,We=null,it=null,ot=null;return{setTest:function(je){R||(je?ye(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(je){ge!==je&&!R&&(s.stencilMask(je),ge=je)},setFunc:function(je,Ht,Gt){(V!==je||Y!==Ht||oe!==Gt)&&(s.stencilFunc(je,Ht,Gt),V=je,Y=Ht,oe=Gt)},setOp:function(je,Ht,Gt){(Le!==je||We!==Ht||it!==Gt)&&(s.stencilOp(je,Ht,Gt),Le=je,We=Ht,it=Gt)},setLocked:function(je){R=je},setClear:function(je){ot!==je&&(s.clearStencil(je),ot=je)},reset:function(){R=!1,ge=null,V=null,Y=null,oe=null,Le=null,We=null,it=null,ot=null}}}const n=new e,r=new t,a=new i,o=new WeakMap,l=new WeakMap;let h={},c={},u=new WeakMap,d=[],m=null,g=!1,v=null,p=null,f=null,C=null,y=null,b=null,U=null,T=new Te(0,0,0),E=0,F=!1,M=null,S=null,A=null,W=null,B=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,k=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=k>=1):K.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=k>=2);let H=null,me={};const Se=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Be=new ht().fromArray(Se),Ve=new ht().fromArray(xe);function G(R,ge,V,Y){const oe=new Uint8Array(4),Le=s.createTexture();s.bindTexture(R,Le),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<V;We++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,oe):s.texImage2D(ge+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,oe);return Le}const ne={};ne[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),ne[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ne[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ye(s.DEPTH_TEST),r.setFunc(vr),ee(!1),ie(Xs),ye(s.CULL_FACE),Z(Xt);function ye(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function le(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function Ie(R,ge){return c[R]!==ge?(s.bindFramebuffer(R,ge),c[R]=ge,R===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=ge),R===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ue(R,ge){let V=d,Y=!1;if(R){V=u.get(ge),V===void 0&&(V=[],u.set(ge,V));const oe=R.textures;if(V.length!==oe.length||V[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,We=oe.length;Le<We;Le++)V[Le]=s.COLOR_ATTACHMENT0+Le;V.length=oe.length,Y=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,Y=!0);Y&&s.drawBuffers(V)}function De(R){return m!==R?(s.useProgram(R),m=R,!0):!1}const P={[Ti]:s.FUNC_ADD,[Al]:s.FUNC_SUBTRACT,[Rl]:s.FUNC_REVERSE_SUBTRACT};P[Ll]=s.MIN,P[Dl]=s.MAX;const $={[Fl]:s.ZERO,[Il]:s.ONE,[Ul]:s.SRC_COLOR,[gs]:s.SRC_ALPHA,[Hl]:s.SRC_ALPHA_SATURATE,[Bl]:s.DST_COLOR,[Ol]:s.DST_ALPHA,[Nl]:s.ONE_MINUS_SRC_COLOR,[vs]:s.ONE_MINUS_SRC_ALPHA,[kl]:s.ONE_MINUS_DST_COLOR,[zl]:s.ONE_MINUS_DST_ALPHA,[Gl]:s.CONSTANT_COLOR,[Vl]:s.ONE_MINUS_CONSTANT_COLOR,[Wl]:s.CONSTANT_ALPHA,[Xl]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(R,ge,V,Y,oe,Le,We,it,ot,je){if(R===Xt){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(ye(s.BLEND),g=!0),R!==Pl){if(R!==v||je!==F){if((p!==Ti||y!==Ti)&&(s.blendEquation(s.FUNC_ADD),p=Ti,y=Ti),je)switch(R){case sn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case qs:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $s:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case sn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qs:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $s:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}f=null,C=null,b=null,U=null,T.set(0,0,0),E=0,v=R,F=je}return}oe=oe||ge,Le=Le||V,We=We||Y,(ge!==p||oe!==y)&&(s.blendEquationSeparate(P[ge],P[oe]),p=ge,y=oe),(V!==f||Y!==C||Le!==b||We!==U)&&(s.blendFuncSeparate($[V],$[Y],$[Le],$[We]),f=V,C=Y,b=Le,U=We),(it.equals(T)===!1||ot!==E)&&(s.blendColor(it.r,it.g,it.b,ot),T.copy(it),E=ot),v=R,F=!1}function re(R,ge){R.side===zt?le(s.CULL_FACE):ye(s.CULL_FACE);let V=R.side===Ct;ge&&(V=!V),ee(V),R.blending===sn&&R.transparent===!1?Z(Xt):Z(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),n.setMask(R.colorWrite);const Y=R.stencilWrite;a.setTest(Y),Y&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),de(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(R){M!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),M=R)}function ie(R){R!==wl?(ye(s.CULL_FACE),R!==S&&(R===Xs?s.cullFace(s.BACK):R===El?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),S=R}function pe(R){R!==A&&(q&&s.lineWidth(R),A=R)}function de(R,ge,V){R?(ye(s.POLYGON_OFFSET_FILL),(W!==ge||B!==V)&&(s.polygonOffset(ge,V),W=ge,B=V)):le(s.POLYGON_OFFSET_FILL)}function Fe(R){R?ye(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function w(R){R===void 0&&(R=s.TEXTURE0+X-1),H!==R&&(s.activeTexture(R),H=R)}function x(R,ge,V){V===void 0&&(H===null?V=s.TEXTURE0+X-1:V=H);let Y=me[V];Y===void 0&&(Y={type:void 0,texture:void 0},me[V]=Y),(Y.type!==R||Y.texture!==ge)&&(H!==V&&(s.activeTexture(V),H=V),s.bindTexture(R,ge||ne[R]),Y.type=R,Y.texture=ge)}function z(){const R=me[H];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(){try{s.texSubImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ne(){try{s.texStorage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Re(R){Be.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),Be.copy(R))}function fe(R){Ve.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),Ve.copy(R))}function ke(R,ge){let V=l.get(ge);V===void 0&&(V=new WeakMap,l.set(ge,V));let Y=V.get(R);Y===void 0&&(Y=s.getUniformBlockIndex(ge,R.name),V.set(R,Y))}function Ge(R,ge){const Y=l.get(ge).get(R);o.get(ge)!==Y&&(s.uniformBlockBinding(ge,Y,R.__bindingPointIndex),o.set(ge,Y))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},H=null,me={},c={},u=new WeakMap,d=[],m=null,g=!1,v=null,p=null,f=null,C=null,y=null,b=null,U=null,T=new Te(0,0,0),E=0,F=!1,M=null,S=null,A=null,W=null,B=null,Be.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}return{buffers:{color:n,depth:r,stencil:a},enable:ye,disable:le,bindFramebuffer:Ie,drawBuffers:Ue,useProgram:De,setBlending:Z,setMaterial:re,setFlipSided:ee,setCullFace:ie,setLineWidth:pe,setPolygonOffset:de,setScissorTest:Fe,activeTexture:w,bindTexture:x,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:j,texImage2D:Me,texImage3D:He,updateUBOMapping:ke,uniformBlockBinding:Ge,texStorage2D:Ne,texStorage3D:se,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:ce,compressedTexSubImage3D:ue,scissor:Re,viewport:fe,reset:tt}}function Im(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,c=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):br("canvas")}function v(w,x,z){let Q=1;const j=Fe(w);if((j.width>z||j.height>z)&&(Q=z/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const J=Math.floor(Q*j.width),Ce=Math.floor(Q*j.height);u===void 0&&(u=g(J,Ce));const ce=x?g(J,Ce):u;return ce.width=J,ce.height=Ce,ce.getContext("2d").drawImage(w,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+Ce+")."),ce}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function p(w){return w.generateMipmaps&&w.minFilter!==pt&&w.minFilter!==dt}function f(w){s.generateMipmap(w)}function C(w,x,z,Q,j=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=x;if(x===s.RED&&(z===s.FLOAT&&(J=s.R32F),z===s.HALF_FLOAT&&(J=s.R16F),z===s.UNSIGNED_BYTE&&(J=s.R8)),x===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.R8UI),z===s.UNSIGNED_SHORT&&(J=s.R16UI),z===s.UNSIGNED_INT&&(J=s.R32UI),z===s.BYTE&&(J=s.R8I),z===s.SHORT&&(J=s.R16I),z===s.INT&&(J=s.R32I)),x===s.RG&&(z===s.FLOAT&&(J=s.RG32F),z===s.HALF_FLOAT&&(J=s.RG16F),z===s.UNSIGNED_BYTE&&(J=s.RG8)),x===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RG8UI),z===s.UNSIGNED_SHORT&&(J=s.RG16UI),z===s.UNSIGNED_INT&&(J=s.RG32UI),z===s.BYTE&&(J=s.RG8I),z===s.SHORT&&(J=s.RG16I),z===s.INT&&(J=s.RG32I)),x===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),x===s.RGBA){const Ce=j?yr:qe.getTransfer(Q);z===s.FLOAT&&(J=s.RGBA32F),z===s.HALF_FLOAT&&(J=s.RGBA16F),z===s.UNSIGNED_BYTE&&(J=Ce===Qe?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(w,x){let z;return w?x===null||x===un||x===dn?z=s.DEPTH24_STENCIL8:x===Bt?z=s.DEPTH32F_STENCIL8:x===xr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===un||x===dn?z=s.DEPTH_COMPONENT24:x===Bt?z=s.DEPTH_COMPONENT32F:x===xr&&(z=s.DEPTH_COMPONENT16),z}function b(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==pt&&w.minFilter!==dt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){const x=w.target;x.removeEventListener("dispose",U),E(x),x.isVideoTexture&&c.delete(x)}function T(w){const x=w.target;x.removeEventListener("dispose",T),M(x)}function E(w){const x=i.get(w);if(x.__webglInit===void 0)return;const z=w.source,Q=d.get(z);if(Q){const j=Q[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(w),Object.keys(Q).length===0&&d.delete(z)}i.remove(w)}function F(w){const x=i.get(w);s.deleteTexture(x.__webglTexture);const z=w.source,Q=d.get(z);delete Q[x.__cacheKey],a.memory.textures--}function M(w){const x=i.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let j=0;j<x.__webglFramebuffer[Q].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[Q][j]);else s.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)s.deleteFramebuffer(x.__webglFramebuffer[Q]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=w.textures;for(let Q=0,j=z.length;Q<j;Q++){const J=i.get(z[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(z[Q])}i.remove(w)}let S=0;function A(){S=0}function W(){const w=S;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),S+=1,w}function B(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function X(w,x){const z=i.get(w);if(w.isVideoTexture&&pe(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,w,x);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+x)}function q(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Ve(z,w,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+x)}function k(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Ve(z,w,x);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+x)}function K(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){G(z,w,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+x)}const H={[Ss]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[_s]:s.MIRRORED_REPEAT},me={[pt]:s.NEAREST,[ic]:s.NEAREST_MIPMAP_NEAREST,[Gn]:s.NEAREST_MIPMAP_LINEAR,[dt]:s.LINEAR,[Ur]:s.LINEAR_MIPMAP_NEAREST,[Ri]:s.LINEAR_MIPMAP_LINEAR},Se={[mc]:s.NEVER,[Sc]:s.ALWAYS,[pc]:s.LESS,[Wo]:s.LEQUAL,[gc]:s.EQUAL,[yc]:s.GEQUAL,[vc]:s.GREATER,[xc]:s.NOTEQUAL};function xe(w,x){if(x.type===Bt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===dt||x.magFilter===Ur||x.magFilter===Gn||x.magFilter===Ri||x.minFilter===dt||x.minFilter===Ur||x.minFilter===Gn||x.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,H[x.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,H[x.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,H[x.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,me[x.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pt||x.minFilter!==Gn&&x.minFilter!==Ri||x.type===Bt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Be(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",U));const Q=x.source;let j=d.get(Q);j===void 0&&(j={},d.set(Q,j));const J=B(x);if(J!==w.__cacheKey){j[J]===void 0&&(j[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[J].usedTimes++;const Ce=j[w.__cacheKey];Ce!==void 0&&(j[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&F(x)),w.__cacheKey=J,w.__webglTexture=j[J].texture}return z}function Ve(w,x,z){let Q=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=s.TEXTURE_3D);const j=Be(w,x),J=x.source;t.bindTexture(Q,w.__webglTexture,s.TEXTURE0+z);const Ce=i.get(J);if(J.version!==Ce.__version||j===!0){t.activeTexture(s.TEXTURE0+z);const ce=qe.getPrimaries(qe.workingColorSpace),ue=x.colorSpace===hi?null:qe.getPrimaries(x.colorSpace),Ne=x.colorSpace===hi||ce===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let se=v(x.image,!1,n.maxTextureSize);se=de(x,se);const Me=r.convert(x.format,x.colorSpace),He=r.convert(x.type);let Re=C(x.internalFormat,Me,He,x.colorSpace,x.isVideoTexture);xe(Q,x);let fe;const ke=x.mipmaps,Ge=x.isVideoTexture!==!0,tt=Ce.__version===void 0||j===!0,R=J.dataReady,ge=b(x,se);if(x.isDepthTexture)Re=y(x.format===fn,x.type),tt&&(Ge?t.texStorage2D(s.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,Me,He,null));else if(x.isDataTexture)if(ke.length>0){Ge&&tt&&t.texStorage2D(s.TEXTURE_2D,ge,Re,ke[0].width,ke[0].height);for(let V=0,Y=ke.length;V<Y;V++)fe=ke[V],Ge?R&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,Me,He,fe.data):t.texImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,Me,He,fe.data);x.generateMipmaps=!1}else Ge?(tt&&t.texStorage2D(s.TEXTURE_2D,ge,Re,se.width,se.height),R&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,Me,He,se.data)):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,Me,He,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ge&&tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Re,ke[0].width,ke[0].height,se.depth);for(let V=0,Y=ke.length;V<Y;V++)if(fe=ke[V],x.format!==Pt)if(Me!==null)if(Ge){if(R)if(x.layerUpdates.size>0){for(const oe of x.layerUpdates){const Le=fe.width*fe.height;t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,oe,fe.width,fe.height,1,Me,fe.data.slice(Le*oe,Le*(oe+1)),0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,se.depth,Me,fe.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Re,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?R&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,se.depth,Me,He,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,V,Re,fe.width,fe.height,se.depth,0,Me,He,fe.data)}else{Ge&&tt&&t.texStorage2D(s.TEXTURE_2D,ge,Re,ke[0].width,ke[0].height);for(let V=0,Y=ke.length;V<Y;V++)fe=ke[V],x.format!==Pt?Me!==null?Ge?R&&t.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,Me,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?R&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,Me,He,fe.data):t.texImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,Me,He,fe.data)}else if(x.isDataArrayTexture)if(Ge){if(tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Re,se.width,se.height,se.depth),R)if(x.layerUpdates.size>0){let V;switch(He){case s.UNSIGNED_BYTE:switch(Me){case s.ALPHA:V=1;break;case s.LUMINANCE:V=1;break;case s.LUMINANCE_ALPHA:V=2;break;case s.RGB:V=3;break;case s.RGBA:V=4;break;default:throw new Error(`Unknown texel size for format ${Me}.`)}break;case s.UNSIGNED_SHORT_4_4_4_4:case s.UNSIGNED_SHORT_5_5_5_1:case s.UNSIGNED_SHORT_5_6_5:V=1;break;default:throw new Error(`Unknown texel size for type ${He}.`)}const Y=se.width*se.height*V;for(const oe of x.layerUpdates)t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,se.width,se.height,1,Me,He,se.data.slice(Y*oe,Y*(oe+1)));x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,He,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,Me,He,se.data);else if(x.isData3DTexture)Ge?(tt&&t.texStorage3D(s.TEXTURE_3D,ge,Re,se.width,se.height,se.depth),R&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,He,se.data)):t.texImage3D(s.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,Me,He,se.data);else if(x.isFramebufferTexture){if(tt)if(Ge)t.texStorage2D(s.TEXTURE_2D,ge,Re,se.width,se.height);else{let V=se.width,Y=se.height;for(let oe=0;oe<ge;oe++)t.texImage2D(s.TEXTURE_2D,oe,Re,V,Y,0,Me,He,null),V>>=1,Y>>=1}}else if(ke.length>0){if(Ge&&tt){const V=Fe(ke[0]);t.texStorage2D(s.TEXTURE_2D,ge,Re,V.width,V.height)}for(let V=0,Y=ke.length;V<Y;V++)fe=ke[V],Ge?R&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,Me,He,fe):t.texImage2D(s.TEXTURE_2D,V,Re,Me,He,fe);x.generateMipmaps=!1}else if(Ge){if(tt){const V=Fe(se);t.texStorage2D(s.TEXTURE_2D,ge,Re,V.width,V.height)}R&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,He,se)}else t.texImage2D(s.TEXTURE_2D,0,Re,Me,He,se);p(x)&&f(Q),Ce.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function G(w,x,z){if(x.image.length!==6)return;const Q=Be(w,x),j=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+z);const J=i.get(j);if(j.version!==J.__version||Q===!0){t.activeTexture(s.TEXTURE0+z);const Ce=qe.getPrimaries(qe.workingColorSpace),ce=x.colorSpace===hi?null:qe.getPrimaries(x.colorSpace),ue=x.colorSpace===hi||Ce===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ne=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,Me=[];for(let Y=0;Y<6;Y++)!Ne&&!se?Me[Y]=v(x.image[Y],!0,n.maxCubemapSize):Me[Y]=se?x.image[Y].image:x.image[Y],Me[Y]=de(x,Me[Y]);const He=Me[0],Re=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),ke=C(x.internalFormat,Re,fe,x.colorSpace),Ge=x.isVideoTexture!==!0,tt=J.__version===void 0||Q===!0,R=j.dataReady;let ge=b(x,He);xe(s.TEXTURE_CUBE_MAP,x);let V;if(Ne){Ge&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,ke,He.width,He.height);for(let Y=0;Y<6;Y++){V=Me[Y].mipmaps;for(let oe=0;oe<V.length;oe++){const Le=V[oe];x.format!==Pt?Re!==null?Ge?R&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe,ke,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?R&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe,0,0,Le.width,Le.height,Re,fe,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe,ke,Le.width,Le.height,0,Re,fe,Le.data)}}}else{if(V=x.mipmaps,Ge&&tt){V.length>0&&ge++;const Y=Fe(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,ke,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(se){Ge?R&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Me[Y].width,Me[Y].height,Re,fe,Me[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ke,Me[Y].width,Me[Y].height,0,Re,fe,Me[Y].data);for(let oe=0;oe<V.length;oe++){const We=V[oe].image[Y].image;Ge?R&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe+1,0,0,We.width,We.height,Re,fe,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe+1,ke,We.width,We.height,0,Re,fe,We.data)}}else{Ge?R&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Re,fe,Me[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ke,Re,fe,Me[Y]);for(let oe=0;oe<V.length;oe++){const Le=V[oe];Ge?R&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe+1,0,0,Re,fe,Le.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe+1,ke,Re,fe,Le.image[Y])}}}p(x)&&f(s.TEXTURE_CUBE_MAP),J.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ne(w,x,z,Q,j,J){const Ce=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),ue=C(z.internalFormat,Ce,ce,z.colorSpace);if(!i.get(x).__hasExternalTextures){const se=Math.max(1,x.width>>J),Me=Math.max(1,x.height>>J);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,J,ue,se,Me,x.depth,0,Ce,ce,null):t.texImage2D(j,J,ue,se,Me,0,Ce,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ie(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,j,i.get(z).__webglTexture,0,ee(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,j,i.get(z).__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(w,x,z){if(s.bindRenderbuffer(s.RENDERBUFFER,w),x.depthBuffer){const Q=x.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,J=y(x.stencilBuffer,j),Ce=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=ee(x);ie(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,J,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,J,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,J,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,w)}else{const Q=x.textures;for(let j=0;j<Q.length;j++){const J=Q[j],Ce=r.convert(J.format,J.colorSpace),ce=r.convert(J.type),ue=C(J.internalFormat,Ce,ce,J.colorSpace),Ne=ee(x);z&&ie(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,ue,x.width,x.height):ie(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,ue,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ue,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const Q=i.get(x.depthTexture).__webglTexture,j=ee(x);if(x.depthTexture.format===an)ie(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(x.depthTexture.format===fn)ie(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ie(w){const x=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");le(x.__webglFramebuffer,w)}else if(z){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]=s.createRenderbuffer(),ye(x.__webglDepthbuffer[Q],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=s.createRenderbuffer(),ye(x.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(w,x,z){const Q=i.get(w);x!==void 0&&ne(Q.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ie(w)}function De(w){const x=w.texture,z=i.get(w),Q=i.get(x);w.addEventListener("dispose",T);const j=w.textures,J=w.isWebGLCubeRenderTarget===!0,Ce=j.length>1;if(Ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=x.version,a.memory.textures++),J){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let ue=0;ue<x.mipmaps.length;ue++)z.__webglFramebuffer[ce][ue]=s.createFramebuffer()}else z.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)z.__webglFramebuffer[ce]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let ce=0,ue=j.length;ce<ue;ce++){const Ne=i.get(j[ce]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&ie(w)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){const ue=j[ce];z.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);const Ne=r.convert(ue.format,ue.colorSpace),se=r.convert(ue.type),Me=C(ue.internalFormat,Ne,se,ue.colorSpace,w.isXRRenderTarget===!0),He=ee(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Me,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),xe(s.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)ne(z.__webglFramebuffer[ce][ue],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else ne(z.__webglFramebuffer[ce],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(x)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ce=0,ue=j.length;ce<ue;ce++){const Ne=j[ce],se=i.get(Ne);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),xe(s.TEXTURE_2D,Ne),ne(z.__webglFramebuffer,w,Ne,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),p(Ne)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),xe(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)ne(z.__webglFramebuffer[ue],w,x,s.COLOR_ATTACHMENT0,ce,ue);else ne(z.__webglFramebuffer,w,x,s.COLOR_ATTACHMENT0,ce,0);p(x)&&f(ce),t.unbindTexture()}w.depthBuffer&&Ie(w)}function P(w){const x=w.textures;for(let z=0,Q=x.length;z<Q;z++){const j=x[z];if(p(j)){const J=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ce=i.get(j).__webglTexture;t.bindTexture(J,Ce),f(J),t.unbindTexture()}}}const $=[],Z=[];function re(w){if(w.samples>0){if(ie(w)===!1){const x=w.textures,z=w.width,Q=w.height;let j=s.COLOR_BUFFER_BIT;const J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=i.get(w),ce=x.length>1;if(ce)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ue]);const Ne=i.get(x[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ne,0)}s.blitFramebuffer(0,0,z,Q,0,0,z,Q,j,s.NEAREST),l===!0&&($.length=0,Z.length=0,$.push(s.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(J),Z.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ue]);const Ne=i.get(x[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,Ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ee(w){return Math.min(n.maxSamples,w.samples)}function ie(w){const x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(w){const x=a.render.frame;c.get(w)!==x&&(c.set(w,x),w.update())}function de(w,x){const z=w.colorSpace,Q=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==pi&&z!==hi&&(qe.getTransfer(z)===Qe?(Q!==Pt||j!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Fe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=A,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=k,this.setTextureCube=K,this.rebindTextures=Ue,this.setupRenderTarget=De,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ie}function Um(s,e){function t(i,n=hi){let r;const a=qe.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===No)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===nc)return s.BYTE;if(i===rc)return s.SHORT;if(i===xr)return s.UNSIGNED_SHORT;if(i===Uo)return s.INT;if(i===un)return s.UNSIGNED_INT;if(i===Bt)return s.FLOAT;if(i===ii)return s.HALF_FLOAT;if(i===ac)return s.ALPHA;if(i===oc)return s.RGB;if(i===Pt)return s.RGBA;if(i===lc)return s.LUMINANCE;if(i===cc)return s.LUMINANCE_ALPHA;if(i===an)return s.DEPTH_COMPONENT;if(i===fn)return s.DEPTH_STENCIL;if(i===zo)return s.RED;if(i===Bo)return s.RED_INTEGER;if(i===hc)return s.RG;if(i===ko)return s.RG_INTEGER;if(i===Ho)return s.RGBA_INTEGER;if(i===Nr||i===Or||i===zr||i===Br)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ys||i===js||i===Ks||i===Qs)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ys)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===js)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ks)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zs||i===Js||i===ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zs||i===Js)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ea)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ta||i===ia||i===na||i===ra||i===sa||i===aa||i===oa||i===la||i===ca||i===ha||i===ua||i===da||i===fa||i===ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ta)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ia)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===na)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===la)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ca)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ha)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ua)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===da)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ma)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kr||i===pa||i===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kr)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===va||i===xa||i===ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}class Nm extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hr extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class us{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),f=this._getHandJoint(h,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),m=.02,g=.005;h.inputState.pinching&&d>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bm=`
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

}`;class km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Mt,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new rt({vertexShader:zm,fragmentShader:Bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}}class Hm extends vn{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,m=null,g=null;const v=new km,p=t.getContextAttributes();let f=null,C=null;const y=[],b=[],U=new te;let T=null;const E=new Dt;E.layers.enable(1),E.viewport=new ht;const F=new Dt;F.layers.enable(2),F.viewport=new ht;const M=[E,F],S=new Nm;S.layers.enable(1),S.layers.enable(2);let A=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=y[G];return ne===void 0&&(ne=new us,y[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=y[G];return ne===void 0&&(ne=new us,y[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=y[G];return ne===void 0&&(ne=new us,y[G]=ne),ne.getHandSpace()};function B(G){const ne=b.indexOf(G.inputSource);if(ne===-1)return;const ye=y[ne];ye!==void 0&&(ye.update(G.inputSource,G.frame,h||a),ye.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",q);for(let G=0;G<y.length;G++){const ne=b[G];ne!==null&&(b[G]=null,y[G].disconnect(ne))}A=null,W=null,v.reset(),e.setRenderTarget(f),m=null,d=null,u=null,n=null,C=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),n.renderState.layers===void 0){const ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,t,ne),n.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new bt(m.framebufferWidth,m.framebufferHeight,{format:Pt,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,ye=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?fn:an,ye=p.stencil?dn:un);const Ie={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(Ie),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new bt(d.textureWidth,d.textureHeight,{format:Pt,type:mi,depthTexture:new nl(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Ve.setContext(n),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function q(G){for(let ne=0;ne<G.removed.length;ne++){const ye=G.removed[ne],le=b.indexOf(ye);le>=0&&(b[le]=null,y[le].disconnect(ye))}for(let ne=0;ne<G.added.length;ne++){const ye=G.added[ne];let le=b.indexOf(ye);if(le===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=b.length){b.push(ye),le=Ue;break}else if(b[Ue]===null){b[Ue]=ye,le=Ue;break}if(le===-1)break}const Ie=y[le];Ie&&Ie.connect(ye)}}const k=new L,K=new L;function H(G,ne,ye){k.setFromMatrixPosition(ne.matrixWorld),K.setFromMatrixPosition(ye.matrixWorld);const le=k.distanceTo(K),Ie=ne.projectionMatrix.elements,Ue=ye.projectionMatrix.elements,De=Ie[14]/(Ie[10]-1),P=Ie[14]/(Ie[10]+1),$=(Ie[9]+1)/Ie[5],Z=(Ie[9]-1)/Ie[5],re=(Ie[8]-1)/Ie[0],ee=(Ue[8]+1)/Ue[0],ie=De*re,pe=De*ee,de=le/(-re+ee),Fe=de*-re;ne.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Fe),G.translateZ(de),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();const w=De+de,x=P+de,z=ie-Fe,Q=pe+(le-Fe),j=$*P/x*w,J=Z*P/x*w;G.projectionMatrix.makePerspective(z,Q,j,J,w,x),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function me(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;v.texture!==null&&(G.near=v.depthNear,G.far=v.depthFar),S.near=F.near=E.near=G.near,S.far=F.far=E.far=G.far,(A!==S.near||W!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,W=S.far,E.near=A,E.far=W,F.near=A,F.far=W,E.updateProjectionMatrix(),F.updateProjectionMatrix(),G.updateProjectionMatrix());const ne=G.parent,ye=S.cameras;me(S,ne);for(let le=0;le<ye.length;le++)me(ye[le],ne);ye.length===2?H(S,E,F):S.projectionMatrix.copy(E.projectionMatrix),Se(G,S,ne)};function Se(G,ne,ye){ye===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(ye.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Un*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let xe=null;function Be(G,ne){if(c=ne.getViewerPose(h||a),g=ne,c!==null){const ye=c.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let le=!1;ye.length!==S.cameras.length&&(S.cameras.length=0,le=!0);for(let Ue=0;Ue<ye.length;Ue++){const De=ye[Ue];let P=null;if(m!==null)P=m.getViewport(De);else{const Z=u.getViewSubImage(d,De);P=Z.viewport,Ue===0&&(e.setRenderTargetTextures(C,Z.colorTexture,d.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(C))}let $=M[Ue];$===void 0&&($=new Dt,$.layers.enable(Ue),$.viewport=new ht,M[Ue]=$),$.matrix.fromArray(De.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(De.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(P.x,P.y,P.width,P.height),Ue===0&&(S.matrix.copy($.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),le===!0&&S.cameras.push($)}const Ie=n.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const Ue=u.getDepthInformation(ye[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(e,Ue,n.renderState)}}for(let ye=0;ye<y.length;ye++){const le=b[ye],Ie=y[ye];le!==null&&Ie!==void 0&&Ie.update(le,ne,h||a)}xe&&xe(G,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ve=new il;Ve.setAnimationLoop(Be),this.setAnimationLoop=function(G){xe=G},this.dispose=function(){}}}const Ci=new _t,Gm=new $e;function Vm(s,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Jo(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function n(p,f,C,y,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),c(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,C,y):f.isSpriteMaterial?h(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ct&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ct&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const C=e.get(f),y=C.envMap,b=C.envMapRotation;y&&(p.envMap.value=y,Ci.copy(b),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),p.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Ci)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,C,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*C,p.scale.value=y*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,C){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const C=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wm(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,y){const b=y.program;i.uniformBlockBinding(C,b)}function h(C,y){let b=n[C.id];b===void 0&&(g(C),b=c(C),n[C.id]=b,C.addEventListener("dispose",p));const U=y.program;i.updateUBOMapping(C,U);const T=e.render.frame;r[C.id]!==T&&(d(C),r[C.id]=T)}function c(C){const y=u();C.__bindingPointIndex=y;const b=s.createBuffer(),U=C.__size,T=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,U,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function u(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){const y=n[C.id],b=C.uniforms,U=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,E=b.length;T<E;T++){const F=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,S=F.length;M<S;M++){const A=F[M];if(m(A,T,M,U)===!0){const W=A.__offset,B=Array.isArray(A.value)?A.value:[A.value];let X=0;for(let q=0;q<B.length;q++){const k=B[q],K=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,W+X,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,W,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(C,y,b,U){const T=C.value,E=y+"_"+b;if(U[E]===void 0)return typeof T=="number"||typeof T=="boolean"?U[E]=T:U[E]=T.clone(),!0;{const F=U[E];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return U[E]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function g(C){const y=C.uniforms;let b=0;const U=16;for(let E=0,F=y.length;E<F;E++){const M=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,A=M.length;S<A;S++){const W=M[S],B=Array.isArray(W.value)?W.value:[W.value];for(let X=0,q=B.length;X<q;X++){const k=B[X],K=v(k),H=b%U;H!==0&&U-H<K.boundary&&(b+=U-H),W.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=K.storage}}}const T=b%U;return T>0&&(b+=U-T),C.__size=b,C.__cache={},this}function v(C){const y={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(y.boundary=4,y.storage=4):C.isVector2?(y.boundary=8,y.storage=8):C.isVector3||C.isColor?(y.boundary=16,y.storage=12):C.isVector4?(y.boundary=16,y.storage=16):C.isMatrix3?(y.boundary=48,y.storage=48):C.isMatrix4?(y.boundary=64,y.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),y}function p(C){const y=C.target;y.removeEventListener("dispose",p);const b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function f(){for(const C in n)s.deleteBuffer(n[C]);a=[],n={},r={}}return{bind:l,update:h,dispose:f}}let uo=class{constructor(e={}){const{canvas:t=Oc(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const f=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=ui,this.toneMappingExposure=1;const y=this;let b=!1,U=0,T=0,E=null,F=-1,M=null;const S=new ht,A=new ht;let W=null;const B=new Te(0);let X=0,q=t.width,k=t.height,K=1,H=null,me=null;const Se=new ht(0,0,q,k),xe=new ht(0,0,q,k);let Be=!1;const Ve=new Er;let G=!1,ne=!1;const ye=new $e,le=new L,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function De(){return E===null?K:1}let P=i;function $(_,D){return t.getContext(_,D)}try{const _={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ts}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",Y,!1),P===null){const D="webgl2";if(P=$(D,_),P===null)throw $(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Z,re,ee,ie,pe,de,Fe,w,x,z,Q,j,J,Ce,ce,ue,Ne,se,Me,He,Re,fe,ke,Ge;function tt(){Z=new Jd(P),Z.init(),fe=new Um(P,Z),re=new $d(P,Z,e,fe),ee=new Fm(P),ie=new nf(P),pe=new Sm,de=new Im(P,Z,ee,pe,re,fe,ie),Fe=new jd(y),w=new Zd(y),x=new ch(P),ke=new Xd(P,x),z=new ef(P,x,ie,ke),Q=new sf(P,z,x,ie),Me=new rf(P,re,de),ue=new Yd(pe),j=new ym(y,Fe,w,Z,re,ke,ue),J=new Vm(y,pe),Ce=new Mm,ce=new Pm(Z),se=new Wd(y,Fe,w,ee,Q,d,l),Ne=new Dm(y,Q,re),Ge=new Wm(P,ie,re,ee),He=new qd(P,Z,ie),Re=new tf(P,Z,ie),ie.programs=j.programs,y.capabilities=re,y.extensions=Z,y.properties=pe,y.renderLists=Ce,y.shadowMap=Ne,y.state=ee,y.info=ie}tt();const R=new Hm(y,P);this.xr=R,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const _=Z.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Z.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(_){_!==void 0&&(K=_,this.setSize(q,k,!1))},this.getSize=function(_){return _.set(q,k)},this.setSize=function(_,D,N=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=_,k=D,t.width=Math.floor(_*K),t.height=Math.floor(D*K),N===!0&&(t.style.width=_+"px",t.style.height=D+"px"),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(q*K,k*K).floor()},this.setDrawingBufferSize=function(_,D,N){q=_,k=D,K=N,t.width=Math.floor(_*N),t.height=Math.floor(D*N),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(S)},this.getViewport=function(_){return _.copy(Se)},this.setViewport=function(_,D,N,O){_.isVector4?Se.set(_.x,_.y,_.z,_.w):Se.set(_,D,N,O),ee.viewport(S.copy(Se).multiplyScalar(K).round())},this.getScissor=function(_){return _.copy(xe)},this.setScissor=function(_,D,N,O){_.isVector4?xe.set(_.x,_.y,_.z,_.w):xe.set(_,D,N,O),ee.scissor(A.copy(xe).multiplyScalar(K).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(_){ee.setScissorTest(Be=_)},this.setOpaqueSort=function(_){H=_},this.setTransparentSort=function(_){me=_},this.getClearColor=function(_){return _.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(_=!0,D=!0,N=!0){let O=0;if(_){let I=!1;if(E!==null){const ae=E.texture.format;I=ae===Ho||ae===ko||ae===Bo}if(I){const ae=E.texture.type,ve=ae===mi||ae===un||ae===xr||ae===dn||ae===No||ae===Oo,_e=se.getClearColor(),be=se.getClearAlpha(),Pe=_e.r,Ae=_e.g,Ee=_e.b;ve?(m[0]=Pe,m[1]=Ae,m[2]=Ee,m[3]=be,P.clearBufferuiv(P.COLOR,0,m)):(g[0]=Pe,g[1]=Ae,g[2]=Ee,g[3]=be,P.clearBufferiv(P.COLOR,0,g))}else O|=P.COLOR_BUFFER_BIT}D&&(O|=P.DEPTH_BUFFER_BIT),N&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),Ce.dispose(),ce.dispose(),pe.dispose(),Fe.dispose(),w.dispose(),Q.dispose(),ke.dispose(),Ge.dispose(),j.dispose(),R.dispose(),R.removeEventListener("sessionstart",Ht),R.removeEventListener("sessionend",Gt),vi.stop()};function ge(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const _=ie.autoReset,D=Ne.enabled,N=Ne.autoUpdate,O=Ne.needsUpdate,I=Ne.type;tt(),ie.autoReset=_,Ne.enabled=D,Ne.autoUpdate=N,Ne.needsUpdate=O,Ne.type=I}function Y(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function oe(_){const D=_.target;D.removeEventListener("dispose",oe),Le(D)}function Le(_){We(_),pe.remove(_)}function We(_){const D=pe.get(_).programs;D!==void 0&&(D.forEach(function(N){j.releaseProgram(N)}),_.isShaderMaterial&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,N,O,I,ae){D===null&&(D=Ie);const ve=I.isMesh&&I.matrixWorld.determinant()<0,_e=_l(_,D,N,O,I);ee.setMaterial(O,ve);let be=N.index,Pe=1;if(O.wireframe===!0){if(be=z.getWireframeAttribute(N),be===void 0)return;Pe=2}const Ae=N.drawRange,Ee=N.attributes.position;let Xe=Ae.start*Pe,Je=(Ae.start+Ae.count)*Pe;ae!==null&&(Xe=Math.max(Xe,ae.start*Pe),Je=Math.min(Je,(ae.start+ae.count)*Pe)),be!==null?(Xe=Math.max(Xe,0),Je=Math.min(Je,be.count)):Ee!=null&&(Xe=Math.max(Xe,0),Je=Math.min(Je,Ee.count));const et=Je-Xe;if(et<0||et===1/0)return;ke.setup(I,O,_e,N,be);let wt,Ye=He;if(be!==null&&(wt=x.get(be),Ye=Re,Ye.setIndex(wt)),I.isMesh)O.wireframe===!0?(ee.setLineWidth(O.wireframeLinewidth*De()),Ye.setMode(P.LINES)):Ye.setMode(P.TRIANGLES);else if(I.isLine){let we=O.linewidth;we===void 0&&(we=1),ee.setLineWidth(we*De()),I.isLineSegments?Ye.setMode(P.LINES):I.isLineLoop?Ye.setMode(P.LINE_LOOP):Ye.setMode(P.LINE_STRIP)}else I.isPoints?Ye.setMode(P.POINTS):I.isSprite&&Ye.setMode(P.TRIANGLES);if(I.isBatchedMesh)I._multiDrawInstances!==null?Ye.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances):Ye.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else if(I.isInstancedMesh)Ye.renderInstances(Xe,et,I.count);else if(N.isInstancedBufferGeometry){const we=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,xt=Math.min(N.instanceCount,we);Ye.renderInstances(Xe,et,xt)}else Ye.render(Xe,et)};function it(_,D,N){_.transparent===!0&&_.side===zt&&_.forceSinglePass===!1?(_.side=Ct,_.needsUpdate=!0,kn(_,D,N),_.side=fi,_.needsUpdate=!0,kn(_,D,N),_.side=zt):kn(_,D,N)}this.compile=function(_,D,N=null){N===null&&(N=_),p=ce.get(N),p.init(D),C.push(p),N.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),_!==N&&_.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();const O=new Set;return _.traverse(function(I){const ae=I.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){const _e=ae[ve];it(_e,N,I),O.add(_e)}else it(ae,N,I),O.add(ae)}),C.pop(),p=null,O},this.compileAsync=function(_,D,N=null){const O=this.compile(_,D,N);return new Promise(I=>{function ae(){if(O.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&O.delete(ve)}),O.size===0){I(_);return}setTimeout(ae,10)}Z.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ot=null;function je(_){ot&&ot(_)}function Ht(){vi.stop()}function Gt(){vi.start()}const vi=new il;vi.setAnimationLoop(je),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(_){ot=_,R.setAnimationLoop(_),_===null?vi.stop():vi.start()},R.addEventListener("sessionstart",Ht),R.addEventListener("sessionend",Gt),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(D),D=R.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,D,E),p=ce.get(_,C.length),p.init(D),C.push(p),ye.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ve.setFromProjectionMatrix(ye),ne=this.localClippingEnabled,G=ue.init(this.clippingPlanes,ne),v=Ce.get(_,f.length),v.init(),f.push(v),R.enabled===!0&&R.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&Lr(ae,D,-1/0,y.sortObjects)}Lr(_,D,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(H,me),Ue=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,Ue&&se.addToRenderList(v,_),this.info.render.frame++,G===!0&&ue.beginShadows();const N=p.state.shadowsArray;Ne.render(N,_,D),G===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=v.opaque,I=v.transmissive;if(p.setupLights(),D.isArrayCamera){const ae=D.cameras;if(I.length>0)for(let ve=0,_e=ae.length;ve<_e;ve++){const be=ae[ve];ks(O,I,_,be)}Ue&&se.render(_);for(let ve=0,_e=ae.length;ve<_e;ve++){const be=ae[ve];Bs(v,_,be,be.viewport)}}else I.length>0&&ks(O,I,_,D),Ue&&se.render(_),Bs(v,_,D);E!==null&&(de.updateMultisampleRenderTarget(E),de.updateRenderTargetMipmap(E)),_.isScene===!0&&_.onAfterRender(y,_,D),ke.resetDefaultState(),F=-1,M=null,C.pop(),C.length>0?(p=C[C.length-1],G===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Lr(_,D,N,O){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Ve.intersectsSprite(_)){O&&le.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ye);const ve=Q.update(_),_e=_.material;_e.visible&&v.push(_,ve,_e,N,le.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Ve.intersectsObject(_))){const ve=Q.update(_),_e=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),le.copy(_.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),le.copy(ve.boundingSphere.center)),le.applyMatrix4(_.matrixWorld).applyMatrix4(ye)),Array.isArray(_e)){const be=ve.groups;for(let Pe=0,Ae=be.length;Pe<Ae;Pe++){const Ee=be[Pe],Xe=_e[Ee.materialIndex];Xe&&Xe.visible&&v.push(_,ve,Xe,N,le.z,Ee)}}else _e.visible&&v.push(_,ve,_e,N,le.z,null)}}const ae=_.children;for(let ve=0,_e=ae.length;ve<_e;ve++)Lr(ae[ve],D,N,O)}function Bs(_,D,N,O){const I=_.opaque,ae=_.transmissive,ve=_.transparent;p.setupLightsView(N),G===!0&&ue.setGlobalState(y.clippingPlanes,N),O&&ee.viewport(S.copy(O)),I.length>0&&Bn(I,D,N),ae.length>0&&Bn(ae,D,N),ve.length>0&&Bn(ve,D,N),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ks(_,D,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new bt(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?ii:mi,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ae=p.state.transmissionRenderTarget[O.id],ve=O.viewport||S;ae.setSize(ve.z,ve.w);const _e=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),Ue?se.render(N):y.clear();const be=y.toneMapping;y.toneMapping=ui;const Pe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),G===!0&&ue.setGlobalState(y.clippingPlanes,O),Bn(_,N,O),de.updateMultisampleRenderTarget(ae),de.updateRenderTargetMipmap(ae),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ee=0,Xe=D.length;Ee<Xe;Ee++){const Je=D[Ee],et=Je.object,wt=Je.geometry,Ye=Je.material,we=Je.group;if(Ye.side===zt&&et.layers.test(O.layers)){const xt=Ye.side;Ye.side=Ct,Ye.needsUpdate=!0,Hs(et,N,O,wt,Ye,we),Ye.side=xt,Ye.needsUpdate=!0,Ae=!0}}Ae===!0&&(de.updateMultisampleRenderTarget(ae),de.updateRenderTargetMipmap(ae))}y.setRenderTarget(_e),y.setClearColor(B,X),Pe!==void 0&&(O.viewport=Pe),y.toneMapping=be}function Bn(_,D,N){const O=D.isScene===!0?D.overrideMaterial:null;for(let I=0,ae=_.length;I<ae;I++){const ve=_[I],_e=ve.object,be=ve.geometry,Pe=O===null?ve.material:O,Ae=ve.group;_e.layers.test(N.layers)&&Hs(_e,D,N,be,Pe,Ae)}}function Hs(_,D,N,O,I,ae){_.onBeforeRender(y,D,N,O,I,ae),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(y,D,N,O,_,ae),I.transparent===!0&&I.side===zt&&I.forceSinglePass===!1?(I.side=Ct,I.needsUpdate=!0,y.renderBufferDirect(N,D,O,I,_,ae),I.side=fi,I.needsUpdate=!0,y.renderBufferDirect(N,D,O,I,_,ae),I.side=zt):y.renderBufferDirect(N,D,O,I,_,ae),_.onAfterRender(y,D,N,O,I,ae)}function kn(_,D,N){D.isScene!==!0&&(D=Ie);const O=pe.get(_),I=p.state.lights,ae=p.state.shadowsArray,ve=I.state.version,_e=j.getParameters(_,I.state,ae,D,N),be=j.getProgramCacheKey(_e);let Pe=O.programs;O.environment=_.isMeshStandardMaterial?D.environment:null,O.fog=D.fog,O.envMap=(_.isMeshStandardMaterial?w:Fe).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Pe===void 0&&(_.addEventListener("dispose",oe),Pe=new Map,O.programs=Pe);let Ae=Pe.get(be);if(Ae!==void 0){if(O.currentProgram===Ae&&O.lightsStateVersion===ve)return Vs(_,_e),Ae}else _e.uniforms=j.getUniforms(_),_.onBuild(N,_e,y),_.onBeforeCompile(_e,y),Ae=j.acquireProgram(_e,be),Pe.set(be,Ae),O.uniforms=_e.uniforms;const Ee=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=ue.uniform),Vs(_,_e),O.needsLights=bl(_),O.lightsStateVersion=ve,O.needsLights&&(Ee.ambientLightColor.value=I.state.ambient,Ee.lightProbe.value=I.state.probe,Ee.directionalLights.value=I.state.directional,Ee.directionalLightShadows.value=I.state.directionalShadow,Ee.spotLights.value=I.state.spot,Ee.spotLightShadows.value=I.state.spotShadow,Ee.rectAreaLights.value=I.state.rectArea,Ee.ltc_1.value=I.state.rectAreaLTC1,Ee.ltc_2.value=I.state.rectAreaLTC2,Ee.pointLights.value=I.state.point,Ee.pointLightShadows.value=I.state.pointShadow,Ee.hemisphereLights.value=I.state.hemi,Ee.directionalShadowMap.value=I.state.directionalShadowMap,Ee.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Ee.spotShadowMap.value=I.state.spotShadowMap,Ee.spotLightMatrix.value=I.state.spotLightMatrix,Ee.spotLightMap.value=I.state.spotLightMap,Ee.pointShadowMap.value=I.state.pointShadowMap,Ee.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=Ae,O.uniformsList=null,Ae}function Gs(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=pr.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Vs(_,D){const N=pe.get(_);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.batchingColor=D.batchingColor,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.instancingMorph=D.instancingMorph,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function _l(_,D,N,O,I){D.isScene!==!0&&(D=Ie),de.resetTextureUnits();const ae=D.fog,ve=O.isMeshStandardMaterial?D.environment:null,_e=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:pi,be=(O.isMeshStandardMaterial?w:Fe).get(O.envMap||ve),Pe=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ae=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!N.morphAttributes.position,Xe=!!N.morphAttributes.normal,Je=!!N.morphAttributes.color;let et=ui;O.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(et=y.toneMapping);const wt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ye=wt!==void 0?wt.length:0,we=pe.get(O),xt=p.state.lights;if(G===!0&&(ne===!0||_!==M)){const At=_===M&&O.id===F;ue.setState(O,_,At)}let Ke=!1;O.version===we.__version?(we.needsLights&&we.lightsStateVersion!==xt.state.version||we.outputColorSpace!==_e||I.isBatchedMesh&&we.batching===!1||!I.isBatchedMesh&&we.batching===!0||I.isBatchedMesh&&we.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&we.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&we.instancing===!1||!I.isInstancedMesh&&we.instancing===!0||I.isSkinnedMesh&&we.skinning===!1||!I.isSkinnedMesh&&we.skinning===!0||I.isInstancedMesh&&we.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&we.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&we.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&we.instancingMorph===!1&&I.morphTexture!==null||we.envMap!==be||O.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ue.numPlanes||we.numIntersection!==ue.numIntersection)||we.vertexAlphas!==Pe||we.vertexTangents!==Ae||we.morphTargets!==Ee||we.morphNormals!==Xe||we.morphColors!==Je||we.toneMapping!==et||we.morphTargetsCount!==Ye)&&(Ke=!0):(Ke=!0,we.__version=O.version);let $t=we.currentProgram;Ke===!0&&($t=kn(O,D,I));let Hn=!1,xi=!1,Dr=!1;const lt=$t.getUniforms(),ni=we.uniforms;if(ee.useProgram($t.program)&&(Hn=!0,xi=!0,Dr=!0),O.id!==F&&(F=O.id,xi=!0),Hn||M!==_){lt.setValue(P,"projectionMatrix",_.projectionMatrix),lt.setValue(P,"viewMatrix",_.matrixWorldInverse);const At=lt.map.cameraPosition;At!==void 0&&At.setValue(P,le.setFromMatrixPosition(_.matrixWorld)),re.logarithmicDepthBuffer&&lt.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&lt.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),M!==_&&(M=_,xi=!0,Dr=!0)}if(I.isSkinnedMesh){lt.setOptional(P,I,"bindMatrix"),lt.setOptional(P,I,"bindMatrixInverse");const At=I.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),lt.setValue(P,"boneTexture",At.boneTexture,de))}I.isBatchedMesh&&(lt.setOptional(P,I,"batchingTexture"),lt.setValue(P,"batchingTexture",I._matricesTexture,de),lt.setOptional(P,I,"batchingColorTexture"),I._colorsTexture!==null&&lt.setValue(P,"batchingColorTexture",I._colorsTexture,de));const Fr=N.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&Me.update(I,N,$t),(xi||we.receiveShadow!==I.receiveShadow)&&(we.receiveShadow=I.receiveShadow,lt.setValue(P,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(ni.envMap.value=be,ni.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&D.environment!==null&&(ni.envMapIntensity.value=D.environmentIntensity),xi&&(lt.setValue(P,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&Ml(ni,Dr),ae&&O.fog===!0&&J.refreshFogUniforms(ni,ae),J.refreshMaterialUniforms(ni,O,K,k,p.state.transmissionRenderTarget[_.id]),pr.upload(P,Gs(we),ni,de)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(pr.upload(P,Gs(we),ni,de),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&lt.setValue(P,"center",I.center),lt.setValue(P,"modelViewMatrix",I.modelViewMatrix),lt.setValue(P,"normalMatrix",I.normalMatrix),lt.setValue(P,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const At=O.uniformsGroups;for(let Ir=0,Cl=At.length;Ir<Cl;Ir++){const Ws=At[Ir];Ge.update(Ws,$t),Ge.bind(Ws,$t)}}return $t}function Ml(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function bl(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(_,D,N){pe.get(_.texture).__webglTexture=D,pe.get(_.depthTexture).__webglTexture=N;const O=pe.get(_);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=N===void 0,O.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,D){const N=pe.get(_);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,N=0){E=_,U=D,T=N;let O=!0,I=null,ae=!1,ve=!1;if(_){const be=pe.get(_);be.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(P.FRAMEBUFFER,null),O=!1):be.__webglFramebuffer===void 0?de.setupRenderTarget(_):be.__hasExternalTextures&&de.rebindTextures(_,pe.get(_.texture).__webglTexture,pe.get(_.depthTexture).__webglTexture);const Pe=_.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ve=!0);const Ae=pe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?I=Ae[D][N]:I=Ae[D],ae=!0):_.samples>0&&de.useMultisampledRTT(_)===!1?I=pe.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?I=Ae[N]:I=Ae,S.copy(_.viewport),A.copy(_.scissor),W=_.scissorTest}else S.copy(Se).multiplyScalar(K).floor(),A.copy(xe).multiplyScalar(K).floor(),W=Be;if(ee.bindFramebuffer(P.FRAMEBUFFER,I)&&O&&ee.drawBuffers(_,I),ee.viewport(S),ee.scissor(A),ee.setScissorTest(W),ae){const be=pe.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,be.__webglTexture,N)}else if(ve){const be=pe.get(_.texture),Pe=D||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.__webglTexture,N||0,Pe)}F=-1},this.readRenderTargetPixels=function(_,D,N,O,I,ae,ve){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){ee.bindFramebuffer(P.FRAMEBUFFER,_e);try{const be=_.texture,Pe=be.format,Ae=be.type;if(!re.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-O&&N>=0&&N<=_.height-I&&P.readPixels(D,N,O,I,fe.convert(Pe),fe.convert(Ae),ae)}finally{const be=E!==null?pe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(_,D,N,O,I,ae,ve){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){ee.bindFramebuffer(P.FRAMEBUFFER,_e);try{const be=_.texture,Pe=be.format,Ae=be.type;if(!re.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=_.width-O&&N>=0&&N<=_.height-I){const Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),P.readPixels(D,N,O,I,fe.convert(Pe),fe.convert(Ae),0),P.flush();const Xe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);await zc(P,Xe,4);try{P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae)}finally{P.deleteBuffer(Ee),P.deleteSync(Xe)}return ae}}finally{const be=E!==null?pe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(_,D=null,N=0){_.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,_=arguments[1]);const O=Math.pow(2,-N),I=Math.floor(_.image.width*O),ae=Math.floor(_.image.height*O),ve=D!==null?D.x:0,_e=D!==null?D.y:0;de.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,N,0,0,ve,_e,I,ae),ee.unbindTexture()},this.copyTextureToTexture=function(_,D,N=null,O=null,I=0){_.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,_=arguments[1],D=arguments[2],I=arguments[3]||0,N=null);let ae,ve,_e,be,Pe,Ae;N!==null?(ae=N.max.x-N.min.x,ve=N.max.y-N.min.y,_e=N.min.x,be=N.min.y):(ae=_.image.width,ve=_.image.height,_e=0,be=0),O!==null?(Pe=O.x,Ae=O.y):(Pe=0,Ae=0);const Ee=fe.convert(D.format),Xe=fe.convert(D.type);de.setTexture2D(D,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);const Je=P.getParameter(P.UNPACK_ROW_LENGTH),et=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wt=P.getParameter(P.UNPACK_SKIP_PIXELS),Ye=P.getParameter(P.UNPACK_SKIP_ROWS),we=P.getParameter(P.UNPACK_SKIP_IMAGES),xt=_.isCompressedTexture?_.mipmaps[I]:_.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_e),P.pixelStorei(P.UNPACK_SKIP_ROWS,be),_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,I,Pe,Ae,ae,ve,Ee,Xe,xt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,I,Pe,Ae,xt.width,xt.height,Ee,xt.data):P.texSubImage2D(P.TEXTURE_2D,I,Pe,Ae,Ee,Xe,xt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,et),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,we),I===0&&D.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(_,D,N=null,O=null,I=0){_.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,O=arguments[1]||null,_=arguments[2],D=arguments[3],I=arguments[4]||0);let ae,ve,_e,be,Pe,Ae,Ee,Xe,Je;const et=_.isCompressedTexture?_.mipmaps[I]:_.image;N!==null?(ae=N.max.x-N.min.x,ve=N.max.y-N.min.y,_e=N.max.z-N.min.z,be=N.min.x,Pe=N.min.y,Ae=N.min.z):(ae=et.width,ve=et.height,_e=et.depth,be=0,Pe=0,Ae=0),O!==null?(Ee=O.x,Xe=O.y,Je=O.z):(Ee=0,Xe=0,Je=0);const wt=fe.convert(D.format),Ye=fe.convert(D.type);let we;if(D.isData3DTexture)de.setTexture3D(D,0),we=P.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)de.setTexture2DArray(D,0),we=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);const xt=P.getParameter(P.UNPACK_ROW_LENGTH),Ke=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$t=P.getParameter(P.UNPACK_SKIP_PIXELS),Hn=P.getParameter(P.UNPACK_SKIP_ROWS),xi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,be),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ae),_.isDataTexture||_.isData3DTexture?P.texSubImage3D(we,I,Ee,Xe,Je,ae,ve,_e,wt,Ye,et.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(we,I,Ee,Xe,Je,ae,ve,_e,wt,et.data):P.texSubImage3D(we,I,Ee,Xe,Je,ae,ve,_e,wt,Ye,et),P.pixelStorei(P.UNPACK_ROW_LENGTH,xt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ke),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),P.pixelStorei(P.UNPACK_SKIP_ROWS,Hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,xi),I===0&&D.generateMipmaps&&P.generateMipmap(we),ee.unbindTexture()},this.initRenderTarget=function(_){pe.get(_).__webglFramebuffer===void 0&&de.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?de.setTextureCube(_,0):_.isData3DTexture?de.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?de.setTexture2DArray(_,0):de.setTexture2D(_,0),ee.unbindTexture()},this.resetState=function(){U=0,T=0,E=null,ee.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===As?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===wr?"display-p3":"srgb"}};class Fs{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new Fs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xm extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _t,this.environmentIntensity=1,this.environmentRotation=new _t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qm extends Mt{constructor(e=null,t=1,i=1,n,r,a,o,l,h=pt,c=pt,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nn extends Ft{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ji=new $e,fo=new $e,ur=[],mo=new gi,$m=new $e,En=new gt,Tn=new di;class Ym extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$m)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ji),mo.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(mo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ji),Tn.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Tn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(En.geometry=this.geometry,En.material=this.material,En.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tn.copy(this.boundingSphere),Tn.applyMatrix4(i),e.ray.intersectsSphere(Tn)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ji),fo.multiplyMatrices(i,Ji),En.matrixWorld=fo,En.raycast(e,ur);for(let a=0,o=ur.length;a<o;a++){const l=ur[a];l.instanceId=r,l.object=this,t.push(l)}ur.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new qm(new Float32Array(n*this.count),n,this.count,zo,Bt));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const c=i[n],d=i[n+1]-c,m=(a-c)/d;return(n+m)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new te:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new L,n=[],r=[],a=[],o=new L,l=new $e;for(let m=0;m<=e;m++){const g=m/e;n[m]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE;const c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(n[m-1],n[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ut(n[m-1].dot(n[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(n[m],r[m])}if(t===!0){let m=Math.acos(ut(r[0].dot(r[e]),-1,1));m/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],m*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Is extends qt{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){const i=t,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=h-this.aY;l=d*c-m*u+this.aX,h=d*u+m*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jm extends Is{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Us(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,m*=c,n(a,o,d,m)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+i*o}}}const dr=new L,ds=new Us,fs=new Us,ms=new Us;class Km extends qt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new L){const i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%r]:(dr.subVectors(n[0],n[1]).add(n[0]),h=dr);const u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?c=n[(o+2)%r]:(dr.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(c),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),ds.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,v,p),fs.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,v,p),ms.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,v,p)}else this.curveType==="catmullrom"&&(ds.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),fs.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),ms.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(ds.calc(l),fs.calc(l),ms.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function po(s,e,t,i,n){const r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function Qm(s,e){const t=1-s;return t*t*e}function Zm(s,e){return 2*(1-s)*s*e}function Jm(s,e){return s*s*e}function Ln(s,e,t,i){return Qm(s,e)+Zm(s,t)+Jm(s,i)}function ep(s,e){const t=1-s;return t*t*t*e}function tp(s,e){const t=1-s;return 3*t*t*s*e}function ip(s,e){return 3*(1-s)*s*s*e}function np(s,e){return s*s*s*e}function Dn(s,e,t,i,n){return ep(s,e)+tp(s,t)+ip(s,i)+np(s,n)}class hl extends qt{constructor(e=new te,t=new te,i=new te,n=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new te){const i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Dn(e,n.x,r.x,a.x,o.x),Dn(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rp extends qt{constructor(e=new L,t=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new L){const i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Dn(e,n.x,r.x,a.x,o.x),Dn(e,n.y,r.y,a.y,o.y),Dn(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ul extends qt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends qt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dl extends qt{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){const i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ln(e,n.x,r.x,a.x),Ln(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends qt{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ln(e,n.x,r.x,a.x),Ln(e,n.y,r.y,a.y),Ln(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fl extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(po(o,l.x,h.x,c.x,u.x),po(o,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new te().fromArray(n))}return this}}var bs=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:Km,CubicBezierCurve:hl,CubicBezierCurve3:rp,EllipseCurve:Is,LineCurve:ul,LineCurve3:sp,QuadraticBezierCurve:dl,QuadraticBezierCurve3:ap,SplineCurve:fl});class op extends qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bs[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new bs[n.type]().fromJSON(n))}return this}}class Cs extends op{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ul(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const r=new dl(this.currentPoint.clone(),new te(e,t),new te(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){const o=new hl(this.currentPoint.clone(),new te(e,t),new te(i,n),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new fl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){const h=new Is(e,t,i,n,r,a,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gr extends Cs{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const n=e.holes[t];this.holes.push(new Cs().fromJSON(n))}return this}}const lp={triangulate:function(s,e,t=2){const i=e&&e.length,n=i?e[0]*t:s.length;let r=ml(s,0,n,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,u,d,m;if(i&&(r=fp(s,e,r,t)),s.length>80*t){o=h=s[0],l=c=s[1];for(let g=t;g<n;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);m=Math.max(h-o,c-l),m=m!==0?32767/m:0}return Nn(r,a,t,o,l,m,0),a}};function ml(s,e,t,i,n){let r,a;if(n===Cp(s,e,t,i)>0)for(r=e;r<t;r+=i)a=go(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=go(r,s[r],s[r+1],a);return a&&Ar(a,a.next)&&(zn(a),a=a.next),a}function Li(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(Ar(t,t.next)||Ze(t.prev,t,t.next)===0)){if(zn(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Nn(s,e,t,i,n,r,a){if(!s)return;!a&&r&&xp(s,i,n,r);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?hp(s,i,n,r):cp(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),zn(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=up(Li(s),e,t),Nn(s,e,t,i,n,r,2)):a===2&&dp(s,e,t,i,n,r):Nn(Li(s),e,t,i,n,r,1);break}}}function cp(s){const e=s.prev,t=s,i=s.next;if(Ze(e,t,i)>=0)return!1;const n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=n<r?n<a?n:a:r<a?r:a,u=o<l?o<h?o:h:l<h?l:h,d=n>r?n>a?n:a:r>a?r:a,m=o>l?o>h?o:h:l>h?l:h;let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=m&&rn(n,o,r,l,a,h,g.x,g.y)&&Ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hp(s,e,t,i){const n=s.prev,r=s,a=s.next;if(Ze(n,r,a)>=0)return!1;const o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,m=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,p=c>u?c>d?c:d:u>d?u:d,f=ws(m,g,e,t,i),C=ws(v,p,e,t,i);let y=s.prevZ,b=s.nextZ;for(;y&&y.z>=f&&b&&b.z<=C;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==n&&y!==a&&rn(o,c,l,u,h,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=m&&b.x<=v&&b.y>=g&&b.y<=p&&b!==n&&b!==a&&rn(o,c,l,u,h,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==n&&y!==a&&rn(o,c,l,u,h,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=C;){if(b.x>=m&&b.x<=v&&b.y>=g&&b.y<=p&&b!==n&&b!==a&&rn(o,c,l,u,h,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function up(s,e,t){let i=s;do{const n=i.prev,r=i.next.next;!Ar(n,r)&&pl(n,i,i.next,r)&&On(n,r)&&On(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),zn(i),zn(i.next),i=s=r),i=i.next}while(i!==s);return Li(i)}function dp(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_p(a,o)){let l=gl(a,o);a=Li(a,a.next),l=Li(l,l.next),Nn(a,e,t,i,n,r,0),Nn(l,e,t,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function fp(s,e,t,i){const n=[];let r,a,o,l,h;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:s.length,h=ml(s,o,l,i,!1),h===h.next&&(h.steiner=!0),n.push(Sp(h));for(n.sort(mp),r=0;r<n.length;r++)t=pp(n[r],t);return t}function mp(s,e){return s.x-e.x}function pp(s,e){const t=gp(s,e);if(!t)return e;const i=gl(t,s);return Li(i,i.next),Li(t,t.next)}function gp(s,e){let t=e,i=-1/0,n;const r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,n=t.x<t.next.x?t:t.next,d===r))return n}t=t.next}while(t!==e);if(!n)return null;const o=n,l=n.x,h=n.y;let c=1/0,u;t=n;do r>=t.x&&t.x>=l&&r!==t.x&&rn(a<h?r:i,a,l,h,a<h?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),On(t,s)&&(u<c||u===c&&(t.x>n.x||t.x===n.x&&vp(n,t)))&&(n=t,c=u)),t=t.next;while(t!==o);return n}function vp(s,e){return Ze(s.prev,s,e.prev)<0&&Ze(e.next,s,s.next)<0}function xp(s,e,t,i){let n=s;do n.z===0&&(n.z=ws(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,yp(n)}function yp(s){let e,t,i,n,r,a,o,l,h=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(n=t,t=t.nextZ,o--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;t=i}r.nextZ=null,h*=2}while(a>1);return s}function ws(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Sp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function rn(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function _p(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Mp(s,e)&&(On(s,e)&&On(e,s)&&bp(s,e)&&(Ze(s.prev,s,e.prev)||Ze(s,e.prev,e))||Ar(s,e)&&Ze(s.prev,s,s.next)>0&&Ze(e.prev,e,e.next)>0)}function Ze(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ar(s,e){return s.x===e.x&&s.y===e.y}function pl(s,e,t,i){const n=mr(Ze(s,e,t)),r=mr(Ze(s,e,i)),a=mr(Ze(t,i,s)),o=mr(Ze(t,i,e));return!!(n!==r&&a!==o||n===0&&fr(s,t,e)||r===0&&fr(s,i,e)||a===0&&fr(t,s,i)||o===0&&fr(t,e,i))}function fr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function mr(s){return s>0?1:s<0?-1:0}function Mp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&pl(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function On(s,e){return Ze(s.prev,s,s.next)<0?Ze(s,e,s.next)>=0&&Ze(s,s.prev,e)>=0:Ze(s,e,s.prev)<0||Ze(s,s.next,e)<0}function bp(s,e){let t=s,i=!1;const n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function gl(s,e){const t=new Es(s.i,s.x,s.y),i=new Es(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function go(s,e,t,i){const n=new Es(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function zn(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Es(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cp(s,e,t,i){let n=0;for(let r=e,a=t-i;r<t;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class ln{static area(e){const t=e.length;let i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return ln.area(e)<0}static triangulateShape(e,t){const i=[],n=[],r=[];vo(e),xo(i,e);let a=e.length;t.forEach(vo);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,xo(i,t[l]);const o=lp.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function vo(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function xo(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ns extends It{constructor(e=new gr([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++){const h=e[o];a(h)}this.setAttribute("position",new kt(n,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){const l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:wp;let y,b=!1,U,T,E,F;f&&(y=f.getSpacedPoints(c),b=!0,d=!1,U=f.computeFrenetFrames(c,!1),T=new L,E=new L,F=new L),d||(p=0,m=0,g=0,v=0);const M=o.extractPoints(h);let S=M.shape;const A=M.holes;if(!ln.isClockWise(S)){S=S.reverse();for(let $=0,Z=A.length;$<Z;$++){const re=A[$];ln.isClockWise(re)&&(A[$]=re.reverse())}}const B=ln.triangulateShape(S,A),X=S;for(let $=0,Z=A.length;$<Z;$++){const re=A[$];S=S.concat(re)}function q($,Z,re){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Z,re)}const k=S.length,K=B.length;function H($,Z,re){let ee,ie,pe;const de=$.x-Z.x,Fe=$.y-Z.y,w=re.x-$.x,x=re.y-$.y,z=de*de+Fe*Fe,Q=de*x-Fe*w;if(Math.abs(Q)>Number.EPSILON){const j=Math.sqrt(z),J=Math.sqrt(w*w+x*x),Ce=Z.x-Fe/j,ce=Z.y+de/j,ue=re.x-x/J,Ne=re.y+w/J,se=((ue-Ce)*x-(Ne-ce)*w)/(de*x-Fe*w);ee=Ce+de*se-$.x,ie=ce+Fe*se-$.y;const Me=ee*ee+ie*ie;if(Me<=2)return new te(ee,ie);pe=Math.sqrt(Me/2)}else{let j=!1;de>Number.EPSILON?w>Number.EPSILON&&(j=!0):de<-Number.EPSILON?w<-Number.EPSILON&&(j=!0):Math.sign(Fe)===Math.sign(x)&&(j=!0),j?(ee=-Fe,ie=de,pe=Math.sqrt(z)):(ee=de,ie=Fe,pe=Math.sqrt(z/2))}return new te(ee/pe,ie/pe)}const me=[];for(let $=0,Z=X.length,re=Z-1,ee=$+1;$<Z;$++,re++,ee++)re===Z&&(re=0),ee===Z&&(ee=0),me[$]=H(X[$],X[re],X[ee]);const Se=[];let xe,Be=me.concat();for(let $=0,Z=A.length;$<Z;$++){const re=A[$];xe=[];for(let ee=0,ie=re.length,pe=ie-1,de=ee+1;ee<ie;ee++,pe++,de++)pe===ie&&(pe=0),de===ie&&(de=0),xe[ee]=H(re[ee],re[pe],re[de]);Se.push(xe),Be=Be.concat(xe)}for(let $=0;$<p;$++){const Z=$/p,re=m*Math.cos(Z*Math.PI/2),ee=g*Math.sin(Z*Math.PI/2)+v;for(let ie=0,pe=X.length;ie<pe;ie++){const de=q(X[ie],me[ie],ee);le(de.x,de.y,-re)}for(let ie=0,pe=A.length;ie<pe;ie++){const de=A[ie];xe=Se[ie];for(let Fe=0,w=de.length;Fe<w;Fe++){const x=q(de[Fe],xe[Fe],ee);le(x.x,x.y,-re)}}}const Ve=g+v;for(let $=0;$<k;$++){const Z=d?q(S[$],Be[$],Ve):S[$];b?(E.copy(U.normals[0]).multiplyScalar(Z.x),T.copy(U.binormals[0]).multiplyScalar(Z.y),F.copy(y[0]).add(E).add(T),le(F.x,F.y,F.z)):le(Z.x,Z.y,0)}for(let $=1;$<=c;$++)for(let Z=0;Z<k;Z++){const re=d?q(S[Z],Be[Z],Ve):S[Z];b?(E.copy(U.normals[$]).multiplyScalar(re.x),T.copy(U.binormals[$]).multiplyScalar(re.y),F.copy(y[$]).add(E).add(T),le(F.x,F.y,F.z)):le(re.x,re.y,u/c*$)}for(let $=p-1;$>=0;$--){const Z=$/p,re=m*Math.cos(Z*Math.PI/2),ee=g*Math.sin(Z*Math.PI/2)+v;for(let ie=0,pe=X.length;ie<pe;ie++){const de=q(X[ie],me[ie],ee);le(de.x,de.y,u+re)}for(let ie=0,pe=A.length;ie<pe;ie++){const de=A[ie];xe=Se[ie];for(let Fe=0,w=de.length;Fe<w;Fe++){const x=q(de[Fe],xe[Fe],ee);b?le(x.x,x.y+y[c-1].y,y[c-1].x+re):le(x.x,x.y,u+re)}}}G(),ne();function G(){const $=n.length/3;if(d){let Z=0,re=k*Z;for(let ee=0;ee<K;ee++){const ie=B[ee];Ie(ie[2]+re,ie[1]+re,ie[0]+re)}Z=c+p*2,re=k*Z;for(let ee=0;ee<K;ee++){const ie=B[ee];Ie(ie[0]+re,ie[1]+re,ie[2]+re)}}else{for(let Z=0;Z<K;Z++){const re=B[Z];Ie(re[2],re[1],re[0])}for(let Z=0;Z<K;Z++){const re=B[Z];Ie(re[0]+k*c,re[1]+k*c,re[2]+k*c)}}i.addGroup($,n.length/3-$,0)}function ne(){const $=n.length/3;let Z=0;ye(X,Z),Z+=X.length;for(let re=0,ee=A.length;re<ee;re++){const ie=A[re];ye(ie,Z),Z+=ie.length}i.addGroup($,n.length/3-$,1)}function ye($,Z){let re=$.length;for(;--re>=0;){const ee=re;let ie=re-1;ie<0&&(ie=$.length-1);for(let pe=0,de=c+p*2;pe<de;pe++){const Fe=k*pe,w=k*(pe+1),x=Z+ee+Fe,z=Z+ie+Fe,Q=Z+ie+w,j=Z+ee+w;Ue(x,z,Q,j)}}}function le($,Z,re){l.push($),l.push(Z),l.push(re)}function Ie($,Z,re){De($),De(Z),De(re);const ee=n.length/3,ie=C.generateTopUV(i,n,ee-3,ee-2,ee-1);P(ie[0]),P(ie[1]),P(ie[2])}function Ue($,Z,re,ee){De($),De(Z),De(ee),De(Z),De(re),De(ee);const ie=n.length/3,pe=C.generateSideWallUV(i,n,ie-6,ie-3,ie-2,ie-1);P(pe[0]),P(pe[1]),P(pe[3]),P(pe[1]),P(pe[2]),P(pe[3])}function De($){n.push(l[$*3+0]),n.push(l[$*3+1]),n.push(l[$*3+2])}function P($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ep(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new bs[n.type]().fromJSON(n)),new Ns(i,e.options)}}const wp={generateTopUV:function(s,e,t,i,n){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[n*3],c=e[n*3+1];return[new te(r,a),new te(o,l),new te(h,c)]},generateSideWallUV:function(s,e,t,i,n,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],u=e[i*3+2],d=e[n*3],m=e[n*3+1],g=e[n*3+2],v=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new te(a,1-l),new te(h,1-u),new te(d,1-g),new te(v,1-f)]:[new te(o,1-l),new te(c,1-u),new te(m,1-g),new te(p,1-f)]}};function Ep(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Tp extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vl extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const yo={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Pp{constructor(e,t,i){const n=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const m=h[u],g=h[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return g}return null}}}const Ap=new Pp;class Os{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jt={};class Rp extends Error{constructor(e,t){super(e),this.response=t}}class Lp extends Os{constructor(e){super(e)}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=yo.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Jt[e]!==void 0){Jt[e].push({onLoad:t,onProgress:i,onError:n});return}Jt[e]=[],Jt[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=Jt[e],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0;let v=0;const p=new ReadableStream({start(f){C();function C(){u.read().then(({done:y,value:b})=>{if(y)f.close();else{v+=b.byteLength;const U=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:m});for(let T=0,E=c.length;T<E;T++){const F=c[T];F.onProgress&&F.onProgress(U)}f.enqueue(b),C()}},y=>{f.error(y)})}}});return new Response(p)}else throw new Rp(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return h.arrayBuffer().then(g=>m.decode(g))}}}).then(h=>{yo.add(e,h);const c=Jt[e];delete Jt[e];for(let u=0,d=c.length;u<d;u++){const m=c[u];m.onLoad&&m.onLoad(h)}}).catch(h=>{const c=Jt[e];if(c===void 0)throw this.manager.itemError(e),h;delete Jt[e];for(let u=0,d=c.length;u<d;u++){const m=c[u];m.onError&&m.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class xl extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const ps=new $e,So=new L,_o=new L;class Dp{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;So.setFromMatrixPosition(e.matrixWorld),t.position.copy(So),_o.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_o),t.updateMatrixWorld(),ps.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ps),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ps)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fp extends Dp{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ip extends xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Fp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Up extends xl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Np extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Op{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Mo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Mo(){return(typeof performance>"u"?Date:performance).now()}class zp{constructor(){this.type="ShapePath",this.color=new Te,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Cs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,n){return this.currentPath.quadraticCurveTo(e,t,i,n),this}bezierCurveTo(e,t,i,n,r,a){return this.currentPath.bezierCurveTo(e,t,i,n,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(f){const C=[];for(let y=0,b=f.length;y<b;y++){const U=f[y],T=new gr;T.curves=U.curves,C.push(T)}return C}function i(f,C){const y=C.length;let b=!1;for(let U=y-1,T=0;T<y;U=T++){let E=C[U],F=C[T],M=F.x-E.x,S=F.y-E.y;if(Math.abs(S)>Number.EPSILON){if(S<0&&(E=C[T],M=-M,F=C[U],S=-S),f.y<E.y||f.y>F.y)continue;if(f.y===E.y){if(f.x===E.x)return!0}else{const A=S*(f.x-E.x)-M*(f.y-E.y);if(A===0)return!0;if(A<0)continue;b=!b}}else{if(f.y!==E.y)continue;if(F.x<=f.x&&f.x<=E.x||E.x<=f.x&&f.x<=F.x)return!0}}return b}const n=ln.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l;const h=[];if(r.length===1)return o=r[0],l=new gr,l.curves=o.curves,h.push(l),h;let c=!n(r[0].getPoints());c=e?!c:c;const u=[],d=[];let m=[],g=0,v;d[g]=void 0,m[g]=[];for(let f=0,C=r.length;f<C;f++)o=r[f],v=o.getPoints(),a=n(v),a=e?!a:a,a?(!c&&d[g]&&g++,d[g]={s:new gr,p:v},d[g].s.curves=o.curves,c&&g++,m[g]=[]):m[g].push({h:o,p:v[0]});if(!d[0])return t(r);if(d.length>1){let f=!1,C=0;for(let y=0,b=d.length;y<b;y++)u[y]=[];for(let y=0,b=d.length;y<b;y++){const U=m[y];for(let T=0;T<U.length;T++){const E=U[T];let F=!0;for(let M=0;M<d.length;M++)i(E.p,d[M].p)&&(y!==M&&C++,F?(F=!1,u[M].push(E)):f=!0);F&&u[y].push(E)}}C>0&&f===!1&&(m=u)}let p;for(let f=0,C=d.length;f<C;f++){l=d[f].s,h.push(l),p=m[f];for(let y=0,b=p.length;y<b;y++)l.holes.push(p[y].h)}return h}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ts}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ts);class Bp{constructor(){this.renderer=null,this.webgl2Supported=!1,this.canvas=null}initialize(){try{return this.detectWebGLSupport(),this.createRenderer(),this.configureRenderer(),!0}catch(e){return console.error("Failed to initialize WebGL renderer:",e),!1}}detectWebGLSupport(){const e=document.createElement("canvas");let t=null;try{if(t=e.getContext("webgl2"),t)this.webgl2Supported=!0,console.log("WebGL 2.0 supported");else if(t=e.getContext("webgl")||e.getContext("experimental-webgl"),t)console.log("WebGL 1.0 supported, WebGL 2.0 not available");else throw new Error("WebGL not supported")}catch(i){throw new Error("WebGL context creation failed: "+i.message)}finally{if(t){const i=t.getExtension("WEBGL_lose_context");i&&i.loseContext()}}}createRenderer(){const e=document.querySelector("canvas");e&&e.parentNode&&(console.warn("Removing existing canvas to prevent context conflicts"),e.parentNode.removeChild(e));const t={antialias:!0,alpha:!0,powerPreference:"high-performance",stencil:!1,depth:!0,logarithmicDepthBuffer:!1,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1};try{this.renderer=new uo(t)}catch(i){console.warn("WebGL renderer creation failed, trying with reduced settings:",i);const n={antialias:!1,alpha:!1,powerPreference:"default",stencil:!1,depth:!0,logarithmicDepthBuffer:!1,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1};this.renderer=new uo(n)}if(!this.renderer)throw new Error("Failed to create Three.js WebGL renderer");this.canvas=this.renderer.domElement,this.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("WebGL context lost"),window.dispatchEvent(new CustomEvent("webgl-context-lost"))}),this.canvas.addEventListener("webglcontextrestored",()=>{console.log("WebGL context restored"),window.dispatchEvent(new CustomEvent("webgl-context-restored"))})}configureRenderer(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Lt,this.renderer.toneMapping=Ps,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!1,document.body.appendChild(this.canvas),console.log("WebGL renderer configured successfully"),console.log("WebGL Version:",this.webgl2Supported?"2.0":"1.0"),console.log("Pixel Ratio:",this.renderer.getPixelRatio())}getRenderer(){return this.renderer}getCanvas(){return this.canvas}isWebGL2Supported(){return this.webgl2Supported}resize(e,t){this.renderer&&this.renderer.setSize(e,t)}dispose(){this.renderer&&(this.renderer.dispose(),this.canvas&&this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas))}}class kp{constructor(){this.scene=null,this.camera=null,this.initialized=!1}initialize(){try{return this.createScene(),this.createCamera(),this.setupSceneHierarchy(),this.initialized=!0,console.log("Scene and camera setup completed successfully"),!0}catch(e){return console.error("Failed to initialize scene:",e),!1}}createScene(){this.scene=new Xm,this.scene.background=new Te(0),this.scene.fog=new Fs(0,50,200),console.log("Three.js scene created")}createCamera(){const t=window.innerWidth/window.innerHeight,i=.1,n=1e3;this.camera=new Dt(75,t,i,n),this.camera.position.set(0,0,50),this.camera.lookAt(0,0,0),console.log("PerspectiveCamera created with settings:"),console.log("  FOV: 75°"),console.log(`  Aspect Ratio: ${t.toFixed(2)}`),console.log(`  Near Plane: ${i}`),console.log(`  Far Plane: ${n}`),console.log(`  Position: (${this.camera.position.x}, ${this.camera.position.y}, ${this.camera.position.z})`)}setupSceneHierarchy(){const e=new Up(4210752,.4);this.scene.add(e);const t=new Ip(65280,.6);t.position.set(0,10,10),t.target.position.set(0,0,0),this.scene.add(t),this.scene.add(t.target),console.log("Matrix-style scene lighting established")}getScene(){return this.scene}getCamera(){return this.camera}isInitialized(){return this.initialized}updateCameraAspect(e,t){this.camera&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),console.log(`Camera aspect ratio updated to: ${this.camera.aspect.toFixed(2)}`))}setCameraPosition(e,t,i){this.camera&&this.camera.position.set(e,t,i)}setCameraLookAt(e,t,i){this.camera&&this.camera.lookAt(e,t,i)}dispose(){this.scene&&(this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.scene.clear()),this.initialized=!1}}class Hp{constructor(e,t,i){this.renderer=e,this.scene=t,this.camera=i,this.isRunning=!1,this.animationId=null,this.frameCount=0,this.startTime=performance.now(),this.previousTime=this.startTime,this.deltaTime=0,this.fps=0,this.fpsCounter=0,this.fpsLastTime=this.startTime,this.updateCallbacks=[],this.renderCallbacks=[],this.targetFPS=60,this.targetFrameTime=1e3/this.targetFPS,this.bind()}bind(){this.animate=this.animate.bind(this)}addUpdateCallback(e){this.updateCallbacks.push(e)}removeUpdateCallback(e){const t=this.updateCallbacks.indexOf(e);t>-1&&this.updateCallbacks.splice(t,1)}addRenderCallback(e){this.renderCallbacks.push(e)}removeRenderCallback(e){const t=this.renderCallbacks.indexOf(e);t>-1&&this.renderCallbacks.splice(t,1)}start(){this.isRunning||(this.isRunning=!0,this.startTime=performance.now(),this.previousTime=this.startTime,this.animate(),console.log("Animation loop started"))}stop(){this.isRunning&&(this.isRunning=!1,this.animationId&&(cancelAnimationFrame(this.animationId),this.animationId=null),console.log("Animation loop stopped"))}restart(){this.stop(),this.start()}animate(){if(!this.isRunning)return;const e=performance.now();this.deltaTime=e-this.previousTime,this.previousTime=e,this.updateFPS(e),this.update(this.deltaTime),this.render(),this.frameCount++,this.animationId=requestAnimationFrame(this.animate)}update(e){for(const t of this.updateCallbacks)try{t(e)}catch(i){console.error("Error in update callback:",i)}}render(){try{this.renderer.render(this.scene,this.camera);for(const e of this.renderCallbacks)try{e()}catch(t){console.error("Error in render callback:",t)}}catch(e){console.error("Error during rendering:",e)}}updateFPS(e){this.fpsCounter++,e-this.fpsLastTime>=1e3&&(this.fps=this.fpsCounter,this.fpsCounter=0,this.fpsLastTime=e)}getFPS(){return this.fps}getDeltaTime(){return this.deltaTime}getFrameCount(){return this.frameCount}getElapsedTime(){return performance.now()-this.startTime}isAnimating(){return this.isRunning}dispose(){this.stop(),this.updateCallbacks.length=0,this.renderCallbacks.length=0,this.renderer=null,this.scene=null,this.camera=null,console.log("Animation loop disposed")}}const yl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ii{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gp=new Ls(-1,1,1,-1,0,1);class Vp extends It{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const Wp=new Vp;class Rr{constructor(e){this._mesh=new gt(Wp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gp)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Xp extends Ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pn.clone(e.uniforms),this.material=new rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Rr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bo extends Ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class qp extends Ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class $p{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new te);this._width=i.width,this._height=i.height,t=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xp(yl),this.copyPass.material.blending=Xt,this.clock=new Op}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(a instanceof bo?i=!0:a instanceof qp&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yp extends Ii{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const jp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class gn extends Ii{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new Te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,a,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new bt(r,a,{type:ii});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new bt(r,a,{type:ii});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=jp;this.highPassUniforms=pn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=yl;this.copyUniforms=pn.clone(c.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:In,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Te,this.oldClearAlpha=1,this.basic=new Sn,this.fsQuad=new Rr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new te(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=gn.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=gn.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}gn.BlurDirectionX=new te(1,0);gn.BlurDirectionY=new te(0,1);const Kp={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class Qp extends Ii{constructor(e,t,i){super(),this.scene=e,this.camera=t;const n=i.focus!==void 0?i.focus:1,r=i.aperture!==void 0?i.aperture:.025,a=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new bt(1,1,{minFilter:pt,magFilter:pt,type:ii}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new cl,this.materialDepth.depthPacking=Go,this.materialDepth.blending=Xt;const o=Kp,l=pn.clone(o.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=n,l.aspect.value=t.aspect,l.aperture.value=r,l.maxblur.value=a,l.nearClip.value=t.near,l.farClip.value=t.far,this.materialBokeh=new rt({defines:Object.assign({},o.defines),uniforms:l,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.uniforms=l,this.fsQuad=new Rr(this.materialBokeh),this._oldClearColor=new Te}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(n),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}const Zp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Jp extends Ii{constructor(){super();const e=Zp;this.uniforms=pn.clone(e.uniforms),this.material=new Tp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Rr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===Qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ao?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class eg{constructor(e,t,i){this.renderer=e,this.scene=t,this.camera=i,this.composer=null,this.renderPass=null,this.bloomPass=null,this.bokehPass=null,this.outputPass=null,this.isEnabled=!0,this.renderTargetParameters={minFilter:dt,magFilter:dt,format:Pt,colorSpace:Lt},this.config={bloom:{enabled:!0,resolution:new te(256,256),strength:1.5,radius:.4,threshold:.85},depthOfField:{enabled:!0,focus:50,aperture:.025,maxblur:.01},performance:{adaptiveQuality:!0,lowPerformanceThreshold:30,qualityLevel:"high",renderScale:1}},this.stats={renderTime:0,passes:0,framesSinceQualityCheck:0,qualityCheckInterval:60,averageFPS:60},this.qualityPresets={low:{bloomResolution:new te(128,128),bloomStrength:.8,renderScale:.8,bokehMaxBlur:.005},medium:{bloomResolution:new te(256,256),bloomStrength:1.2,renderScale:.9,bokehMaxBlur:.008},high:{bloomResolution:new te(512,512),bloomStrength:1.5,renderScale:1,bokehMaxBlur:.01},ultra:{bloomResolution:new te(1024,1024),bloomStrength:2,renderScale:1,bokehMaxBlur:.015}},console.log("PostProcessingManager initialized"),this.initialize()}initialize(){try{return this.createComposer(),this.setupRenderPass(),this.setupBloomPass(),this.setupDepthOfFieldPass(),this.setupOutputPass(),this.handleResize(),console.log("Post-processing pipeline initialized successfully"),console.log("Passes enabled:",{render:!!this.renderPass,bloom:this.config.bloom.enabled&&!!this.bloomPass,depthOfField:this.config.depthOfField.enabled&&!!this.bokehPass,output:!!this.outputPass}),!0}catch(e){return console.error("Failed to initialize post-processing pipeline:",e),this.isEnabled=!1,!1}}createComposer(){const e=this.renderer.getSize(new te),t=this.renderer.getPixelRatio(),i=new bt(e.width*t*this.config.performance.renderScale,e.height*t*this.config.performance.renderScale,this.renderTargetParameters);this.composer=new $p(this.renderer,i),this.composer.setSize(e.width,e.height),this.composer.setPixelRatio(t)}setupRenderPass(){this.renderPass=new Yp(this.scene,this.camera),this.composer.addPass(this.renderPass),this.stats.passes++,console.log("RenderPass added to post-processing pipeline")}setupBloomPass(){if(!this.config.bloom.enabled){console.log("Bloom pass disabled in configuration");return}try{this.bloomPass=new gn(this.config.bloom.resolution,this.config.bloom.strength,this.config.bloom.radius,this.config.bloom.threshold),this.composer.addPass(this.bloomPass),this.stats.passes++,console.log("UnrealBloomPass added to post-processing pipeline")}catch(e){console.error("Failed to create bloom pass:",e),this.config.bloom.enabled=!1}}setupDepthOfFieldPass(){if(!this.config.depthOfField.enabled){console.log("Depth of field pass disabled in configuration");return}try{this.bokehPass=new Qp(this.scene,this.camera,{focus:this.config.depthOfField.focus,aperture:this.config.depthOfField.aperture,maxblur:this.config.depthOfField.maxblur}),this.composer.addPass(this.bokehPass),this.stats.passes++,console.log("BokehPass (Depth of Field) added to post-processing pipeline")}catch(e){console.error("Failed to create depth of field pass:",e),this.config.depthOfField.enabled=!1}}setupOutputPass(){try{this.outputPass=new Jp,this.composer.addPass(this.outputPass),this.stats.passes++,console.log("OutputPass added to post-processing pipeline")}catch(e){console.error("Failed to create output pass:",e),this.isEnabled=!1}}render(e){if(!this.isEnabled||!this.composer){this.renderer.render(this.scene,this.camera);return}const t=performance.now();try{this.composer.render(e/1e3)}catch(i){console.error("Post-processing render error:",i),this.renderer.render(this.scene,this.camera)}this.stats.renderTime=performance.now()-t,this.updatePerformanceStats(e)}updatePerformanceStats(e){this.stats.framesSinceQualityCheck++,this.stats.framesSinceQualityCheck>=this.stats.qualityCheckInterval&&(this.stats.averageFPS=1e3/e,this.config.performance.adaptiveQuality&&this.adjustQualityBasedOnPerformance(),this.stats.framesSinceQualityCheck=0)}adjustQualityBasedOnPerformance(){const e=this.stats.averageFPS,t=this.config.performance.lowPerformanceThreshold;e<t&&this.config.performance.qualityLevel!=="low"?(console.log(`Low performance detected (${e.toFixed(1)} FPS), reducing quality`),this.setQualityLevel("low")):e>t*1.5&&this.config.performance.qualityLevel==="low"&&(console.log(`Performance improved (${e.toFixed(1)} FPS), increasing quality`),this.setQualityLevel("medium"))}setQualityLevel(e){if(!this.qualityPresets[e]){console.warn(`Unknown quality level: ${e}`);return}const t=this.qualityPresets[e];this.config.performance.qualityLevel=e,this.bloomPass&&this.config.bloom.enabled&&(this.bloomPass.resolution=t.bloomResolution,this.bloomPass.strength=t.bloomStrength),this.bokehPass&&this.config.depthOfField.enabled&&(this.bokehPass.uniforms.maxblur.value=t.bokehMaxBlur),this.config.performance.renderScale=t.renderScale,this.handleResize(),console.log(`Post-processing quality set to: ${e}`)}setBloomEnabled(e){this.config.bloom.enabled=e,this.bloomPass&&(this.bloomPass.enabled=e),console.log(`Bloom effect ${e?"enabled":"disabled"}`)}setBloomStrength(e){this.config.bloom.strength=Math.max(0,e),this.bloomPass&&(this.bloomPass.strength=this.config.bloom.strength)}setBloomRadius(e){this.config.bloom.radius=Math.max(0,e),this.bloomPass&&(this.bloomPass.radius=this.config.bloom.radius)}setBloomThreshold(e){this.config.bloom.threshold=Math.max(0,Math.min(1,e)),this.bloomPass&&(this.bloomPass.threshold=this.config.bloom.threshold)}setDepthOfFieldEnabled(e){this.config.depthOfField.enabled=e,this.bokehPass&&(this.bokehPass.enabled=e),console.log(`Depth of field effect ${e?"enabled":"disabled"}`)}setDepthOfFieldFocus(e){this.config.depthOfField.focus=Math.max(.1,e),this.bokehPass&&(this.bokehPass.uniforms.focus.value=this.config.depthOfField.focus)}setDepthOfFieldAperture(e){this.config.depthOfField.aperture=Math.max(1e-4,Math.min(1,e)),this.bokehPass&&(this.bokehPass.uniforms.aperture.value=this.config.depthOfField.aperture)}setDepthOfFieldMaxBlur(e){this.config.depthOfField.maxblur=Math.max(0,Math.min(.1,e)),this.bokehPass&&(this.bokehPass.uniforms.maxblur.value=this.config.depthOfField.maxblur)}setEnabled(e){this.isEnabled=e,console.log(`Post-processing ${e?"enabled":"disabled"}`)}isPostProcessingEnabled(){return this.isEnabled&&this.composer}handleResize(){if(!this.composer)return;const e=this.renderer.getSize(new te),t=this.renderer.getPixelRatio();if(this.composer.setSize(e.width,e.height),this.composer.setPixelRatio(t),this.composer.renderTarget1){const i=e.width*t*this.config.performance.renderScale,n=e.height*t*this.config.performance.renderScale;this.composer.renderTarget1.setSize(i,n),this.composer.renderTarget2.setSize(i,n)}}getConfig(){return{...this.config}}updateConfig(e){this.config={...this.config,...e},e.bloom&&(e.bloom.enabled!==void 0&&this.setBloomEnabled(e.bloom.enabled),e.bloom.strength!==void 0&&this.setBloomStrength(e.bloom.strength),e.bloom.radius!==void 0&&this.setBloomRadius(e.bloom.radius),e.bloom.threshold!==void 0&&this.setBloomThreshold(e.bloom.threshold)),e.depthOfField&&(e.depthOfField.enabled!==void 0&&this.setDepthOfFieldEnabled(e.depthOfField.enabled),e.depthOfField.focus!==void 0&&this.setDepthOfFieldFocus(e.depthOfField.focus),e.depthOfField.aperture!==void 0&&this.setDepthOfFieldAperture(e.depthOfField.aperture),e.depthOfField.maxblur!==void 0&&this.setDepthOfFieldMaxBlur(e.depthOfField.maxblur))}getStats(){return{...this.stats,isEnabled:this.isEnabled,qualityLevel:this.config.performance.qualityLevel,bloomEnabled:this.config.bloom.enabled,depthOfFieldEnabled:this.config.depthOfField.enabled,renderScale:this.config.performance.renderScale}}getPerformanceReport(){return{renderTime:this.stats.renderTime,averageFPS:this.stats.averageFPS,passCount:this.stats.passes,qualityLevel:this.config.performance.qualityLevel,adaptiveQuality:this.config.performance.adaptiveQuality,renderScale:this.config.performance.renderScale,effects:{bloom:{enabled:this.config.bloom.enabled,strength:this.config.bloom.strength,threshold:this.config.bloom.threshold},depthOfField:{enabled:this.config.depthOfField.enabled,focus:this.config.depthOfField.focus,aperture:this.config.depthOfField.aperture}}}}dispose(){console.log("Disposing PostProcessingManager...");try{this.composer&&(this.composer.dispose(),this.composer=null),this.renderPass&&(this.renderPass.dispose&&this.renderPass.dispose(),this.renderPass=null),this.bloomPass&&(this.bloomPass.dispose&&this.bloomPass.dispose(),this.bloomPass=null),this.bokehPass&&(this.bokehPass.dispose&&this.bokehPass.dispose(),this.bokehPass=null),this.outputPass&&(this.outputPass.dispose&&this.outputPass.dispose(),this.outputPass=null),this.renderer=null,this.scene=null,this.camera=null,console.log("PostProcessingManager disposed")}catch(e){console.error("Error during PostProcessingManager disposal:",e)}}}class Co{constructor(){this.webglRenderer=null,this.sceneSetup=null,this.animationLoop=null,this.postProcessingManager=null,this.renderer=null,this.scene=null,this.camera=null,this.isInitialized=!1,this.isStarted=!1,this.resizeHandler=null,this.orientationChangeHandler=null,this.viewportConfig={minWidth:320,minHeight:240,maxPixelRatio:2},this.postProcessingConfig={enabled:!0,fallbackOnError:!0,enableBloom:!0,enableDepthOfField:!0,qualityLevel:"high"},this.bind()}bind(){this.handleResize=this.handleResize.bind(this),this.handleOrientationChange=this.handleOrientationChange.bind(this)}async initialize(){try{return await this.initializeRenderer(),await this.initializeScene(),await this.initializePostProcessing(),await this.initializeAnimation(),this.setupEventListeners(),this.isInitialized=!0,console.log("SceneManager initialized successfully"),!0}catch(e){return console.error("Failed to initialize SceneManager:",e),this.cleanup(),!1}}async initializeRenderer(){if(this.webglRenderer=new Bp,!this.webglRenderer.initialize())throw new Error("Failed to initialize WebGL renderer");this.renderer=this.webglRenderer.getRenderer()}async initializeScene(){if(this.sceneSetup=new kp,!this.sceneSetup.initialize())throw new Error("Failed to initialize scene");this.scene=this.sceneSetup.getScene(),this.camera=this.sceneSetup.getCamera()}async initializePostProcessing(){if(!this.postProcessingConfig.enabled){console.log("Post-processing disabled in configuration");return}try{this.postProcessingManager=new eg(this.renderer,this.scene,this.camera),this.postProcessingManager.updateConfig({bloom:{enabled:this.postProcessingConfig.enableBloom},depthOfField:{enabled:this.postProcessingConfig.enableDepthOfField},performance:{qualityLevel:this.postProcessingConfig.qualityLevel}}),console.log("Post-processing initialized successfully")}catch(e){if(console.error("Failed to initialize post-processing:",e),this.postProcessingConfig.fallbackOnError)console.log("Continuing without post-processing"),this.postProcessingManager=null;else throw e}}async initializeAnimation(){if(this.animationLoop=new Hp(this.postProcessingManager||this.renderer,this.scene,this.camera),this.postProcessingManager){const e=this.animationLoop.render.bind(this.animationLoop);this.animationLoop.render=()=>{try{this.postProcessingManager.render(this.animationLoop.getDeltaTime());for(const t of this.animationLoop.renderCallbacks)try{t()}catch(i){console.error("Error in render callback:",i)}}catch(t){console.error("Post-processing render error, falling back:",t),e()}}}console.log("Animation loop initialized")}setupEventListeners(){window.addEventListener("resize",this.handleResize,{passive:!0}),window.addEventListener("orientationchange",this.handleOrientationChange,{passive:!0}),this.handleResize(),console.log("Viewport event listeners configured")}handleResize(){const e=Math.max(window.innerWidth,this.viewportConfig.minWidth),t=Math.max(window.innerHeight,this.viewportConfig.minHeight);this.updateViewport(e,t)}handleOrientationChange(){setTimeout(()=>{this.handleResize()},100)}updateViewport(e,t){if(!this.isInitialized)return;this.sceneSetup.updateCameraAspect(e,t),this.webglRenderer.resize(e,t);const i=Math.min(window.devicePixelRatio,this.viewportConfig.maxPixelRatio);this.renderer.setPixelRatio(i),this.postProcessingManager&&this.postProcessingManager.handleResize(),console.log(`Viewport updated: ${e}x${t}, pixel ratio: ${i}`)}setViewportConfig(e){this.viewportConfig={...this.viewportConfig,...e},this.handleResize()}start(){return this.isInitialized?(this.isStarted||(this.animationLoop.start(),this.isStarted=!0,console.log("SceneManager started")),!0):(console.error("SceneManager not initialized"),!1)}stop(){this.isStarted&&(this.animationLoop.stop(),this.isStarted=!1,console.log("SceneManager stopped"))}restart(){this.stop(),this.start()}addUpdateCallback(e){this.animationLoop&&this.animationLoop.addUpdateCallback(e)}removeUpdateCallback(e){this.animationLoop&&this.animationLoop.removeUpdateCallback(e)}addRenderCallback(e){this.animationLoop&&this.animationLoop.addRenderCallback(e)}removeRenderCallback(e){this.animationLoop&&this.animationLoop.removeRenderCallback(e)}getRenderer(){return this.renderer}getScene(){return this.scene}getCamera(){return this.camera}getAnimationLoop(){return this.animationLoop}getPostProcessingManager(){return this.postProcessingManager}isWebGL2Supported(){return this.webglRenderer?this.webglRenderer.isWebGL2Supported():!1}getPerformanceInfo(){if(!this.animationLoop)return null;const e={fps:this.animationLoop.getFPS(),frameCount:this.animationLoop.getFrameCount(),elapsedTime:this.animationLoop.getElapsedTime(),deltaTime:this.animationLoop.getDeltaTime(),isRunning:this.isStarted,webgl2:this.isWebGL2Supported()};if(this.postProcessingManager){const t=this.postProcessingManager.getStats();e.postProcessing={enabled:t.isEnabled,qualityLevel:t.qualityLevel,renderTime:t.renderTime,bloomEnabled:t.bloomEnabled,depthOfFieldEnabled:t.depthOfFieldEnabled,renderScale:t.renderScale,averageFPS:t.averageFPS}}return e}cleanup(){this.removeEventListeners(),this.animationLoop&&(this.animationLoop.dispose(),this.animationLoop=null),this.postProcessingManager&&(this.postProcessingManager.dispose(),this.postProcessingManager=null),this.sceneSetup&&(this.sceneSetup.dispose(),this.sceneSetup=null),this.webglRenderer&&(this.webglRenderer.dispose(),this.webglRenderer=null),this.renderer=null,this.scene=null,this.camera=null,this.isInitialized=!1,this.isStarted=!1,console.log("SceneManager cleaned up")}setPostProcessingEnabled(e){this.postProcessingConfig.enabled=e,this.postProcessingManager&&this.postProcessingManager.setEnabled(e)}setBloomEnabled(e){this.postProcessingConfig.enableBloom=e,this.postProcessingManager&&this.postProcessingManager.setBloomEnabled(e)}setDepthOfFieldEnabled(e){this.postProcessingConfig.enableDepthOfField=e,this.postProcessingManager&&this.postProcessingManager.setDepthOfFieldEnabled(e)}setPostProcessingQuality(e){this.postProcessingConfig.qualityLevel=e,this.postProcessingManager&&this.postProcessingManager.setQualityLevel(e)}updatePostProcessingConfig(e){this.postProcessingConfig={...this.postProcessingConfig,...e},this.postProcessingManager&&this.postProcessingManager.updateConfig(e)}getPostProcessingConfig(){return{...this.postProcessingConfig}}removeEventListeners(){window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleOrientationChange)}dispose(){this.cleanup()}}class tg extends Os{constructor(e){super(e)}load(e,t,i,n){const r=this,a=new Lp(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){const l=r.parse(JSON.parse(o));t&&t(l)},i,n)}parse(e){return new ig(e)}}class ig{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const i=[],n=ng(e,t,this.data);for(let r=0,a=n.length;r<a;r++)i.push(...n[r].toShapes());return i}}function ng(s,e,t){const i=Array.from(s),n=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*n,a=[];let o=0,l=0;for(let h=0;h<i.length;h++){const c=i[h];if(c===`
`)o=0,l-=r;else{const u=rg(c,n,o,l,t);o+=u.offsetX,a.push(u.path)}}return a}function rg(s,e,t,i,n){const r=n.glyphs[s]||n.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+n.familyName+".");return}const a=new zp;let o,l,h,c,u,d,m,g;if(r.o){const v=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,f=v.length;p<f;)switch(v[p++]){case"m":o=v[p++]*e+t,l=v[p++]*e+i,a.moveTo(o,l);break;case"l":o=v[p++]*e+t,l=v[p++]*e+i,a.lineTo(o,l);break;case"q":h=v[p++]*e+t,c=v[p++]*e+i,u=v[p++]*e+t,d=v[p++]*e+i,a.quadraticCurveTo(u,d,h,c);break;case"b":h=v[p++]*e+t,c=v[p++]*e+i,u=v[p++]*e+t,d=v[p++]*e+i,m=v[p++]*e+t,g=v[p++]*e+i,a.bezierCurveTo(u,d,m,g,h,c);break}}return{offsetX:r.ha*e,path:a}}class sg{constructor(){this.loader=new tg,this.loadedFonts=new Map,this.loadingPromises=new Map,this.fontPaths={default:"https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",roboto:"https://threejs.org/examples/fonts/droid/droid_sans_regular.typeface.json",matrix:null},this.defaultFont=null,this.initialized=!1,this.characterSets={katakana:["ア","イ","ウ","エ","オ","カ","キ","ク","ケ","コ","サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト","ナ","ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ","マ","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ","ル","レ","ロ","ワ","ヲ","ン"],latin:["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],numbers:["0","1","2","3","4","5","6","7","8","9"],symbols:["!","@","#","$","%","^","&","*","(",")","-","+","=","[","]","{","}","|","\\",":",";",'"',"'","<",">",",",".","?","/"]}}async initialize(){try{if(console.log("Initializing font loading system..."),this.defaultFont=await this.loadFont("default"),!this.defaultFont)throw new Error("Failed to load default font");return this.validateFont(this.defaultFont),this.initialized=!0,console.log("Font loading system initialized successfully"),console.log("Supported character sets:",Object.keys(this.characterSets)),!0}catch(e){return console.error("Failed to initialize font loading system:",e),!1}}async loadFont(e){if(this.loadedFonts.has(e))return this.loadedFonts.get(e);if(this.loadingPromises.has(e))return this.loadingPromises.get(e);const t=this.fontPaths[e];if(!t)throw new Error(`Font path not found for key: ${e}`);const i=this.loadFontFromPath(t).then(n=>(this.loadedFonts.set(e,n),this.loadingPromises.delete(e),console.log(`Font loaded successfully: ${e}`),n)).catch(n=>{throw this.loadingPromises.delete(e),console.error(`Failed to load font ${e}:`,n),n});return this.loadingPromises.set(e,i),i}loadFontFromPath(e){return new Promise((t,i)=>{this.loader.load(e,n=>t(n),n=>{console.log(`Font loading progress: ${(n.loaded/n.total*100).toFixed(1)}%`)},n=>i(n))})}validateFont(e){if(!e||!e.data)throw new Error("Invalid font object");const t=["A","0","!"];for(const i of t)e.data.glyphs[i]||console.warn(`Font missing basic character: ${i}`);console.log("Font validation completed")}getFont(e="default"){return this.loadedFonts.get(e)||this.defaultFont}getDefaultFont(){return this.defaultFont}hasFont(e){return this.loadedFonts.has(e)}getCharacterSets(){return this.characterSets}getCharacterSet(e){return this.characterSets[e]||[]}getAllCharacters(){return Object.values(this.characterSets).flat()}validateCharacter(e,t=null){const i=t||this.defaultFont;return!i||!i.data||!i.data.glyphs?!1:!!i.data.glyphs[e]}getRandomCharacter(e=null){let t;return e&&this.characterSets[e]?t=this.characterSets[e]:t=this.getAllCharacters(),t.length===0?"A":t[Math.floor(Math.random()*t.length)]}getRandomMatrixCharacter(){const e=["katakana","numbers","symbols"],t=e[Math.floor(Math.random()*e.length)];return this.getRandomCharacter(t)}addCustomCharacterSet(e,t){Array.isArray(t)&&(this.characterSets[e]=[...t],console.log(`Added custom character set: ${e} (${t.length} characters)`))}getFontInfo(e="default"){const t=this.getFont(e);return!t||!t.data?null:{familyName:t.data.familyName||"Unknown",glyphCount:Object.keys(t.data.glyphs||{}).length,boundingBox:t.data.boundingBox,underlineThickness:t.data.underlineThickness}}isInitialized(){return this.initialized}dispose(){this.loadedFonts.clear(),this.loadingPromises.clear(),this.defaultFont=null,this.initialized=!1,console.log("Font loading system disposed")}}class ag extends Ns{constructor(e,t={}){const i=t.font;if(i===void 0)super();else{const n=i.generateShapes(e,t.size);t.depth===void 0&&t.height!==void 0&&console.warn("THREE.TextGeometry: .height is now depreciated. Please use .depth instead"),t.depth=t.depth!==void 0?t.depth:t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(n,t)}this.type="TextGeometry"}}class og{constructor(e){this.fontSystem=e,this.geometryCache=new Map,this.defaultConfig={size:1,height:.2,curveSegments:4,bevelEnabled:!1,bevelThickness:.02,bevelSize:.01,bevelOffset:0,bevelSegments:1},this.stats={geometriesCreated:0,cacheHits:0,cacheMisses:0}}createGeometry(e,t={}){try{const i={...this.defaultConfig,...t},n=this.generateCacheKey(e,i);if(this.geometryCache.has(n))return this.stats.cacheHits++,this.geometryCache.get(n).clone();this.stats.cacheMisses++;const r=this.generateTextGeometry(e,i);return r?(this.geometryCache.set(n,r),this.stats.geometriesCreated++,r.clone()):null}catch(i){return console.error(`Failed to create geometry for character "${e}":`,i),this.createFallbackGeometry(finalConfig)}}generateTextGeometry(e,t){const i=this.fontSystem.getDefaultFont();if(!i)throw new Error("No font available for text geometry generation");this.fontSystem.validateCharacter(e,i)||(console.warn(`Character "${e}" not supported by font, using fallback`),e=this.getFallbackCharacter(e));const n=new ag(e,{font:i,size:t.size,height:t.height,curveSegments:t.curveSegments,bevelEnabled:t.bevelEnabled,bevelThickness:t.bevelThickness,bevelSize:t.bevelSize,bevelOffset:t.bevelOffset,bevelSegments:t.bevelSegments});n.computeBoundingBox();const r=n.boundingBox,a=-(r.max.x+r.min.x)/2,o=-(r.max.y+r.min.y)/2,l=-(r.max.z+r.min.z)/2;return n.translate(a,o,l),n}createFallbackGeometry(e){try{const t=e.size||1,i=e.height||.2,n=new Fi(t*.6,t,i);return console.log("Using fallback box geometry"),n}catch(t){return console.error("Failed to create fallback geometry:",t),null}}getFallbackCharacter(e){return{ア:"A",イ:"I",ウ:"U",エ:"E",オ:"O",カ:"K",サ:"S",タ:"T",ナ:"N",ハ:"H",マ:"M",ヤ:"Y",ラ:"R",ワ:"W"}[e]||"A"}generateCacheKey(e,t){const i=JSON.stringify(t);return`${e}_${this.hashCode(i)}`}hashCode(e){let t=0;for(let i=0;i<e.length;i++){const n=e.charCodeAt(i);t=(t<<5)-t+n,t=t&t}return t.toString(36)}createMultipleGeometries(e,t={}){const i=[];for(const n of e){const r=this.createGeometry(n,t);r&&i.push({character:n,geometry:r})}return i}createRandomGeometry(e=null,t={}){const i=this.fontSystem.getRandomCharacter(e);return{character:i,geometry:this.createGeometry(i,t)}}createMatrixGeometry(e={}){const t=this.fontSystem.getRandomMatrixCharacter();return{character:t,geometry:this.createGeometry(t,e)}}validateGeometry(e){if(!e)return!1;try{e.computeBoundingBox();const t=e.boundingBox;return t&&isFinite(t.min.x)&&isFinite(t.max.x)&&e.attributes.position&&e.attributes.position.count>0}catch(t){return console.error("Geometry validation failed:",t),!1}}getGeometryInfo(e){if(!e)return null;e.computeBoundingBox();const t=e.boundingBox;return{vertexCount:e.attributes.position?e.attributes.position.count:0,triangleCount:e.index?e.index.count/3:0,boundingBox:{min:t.min.clone(),max:t.max.clone(),size:t.getSize(new L)}}}getStats(){return{...this.stats,cacheSize:this.geometryCache.size,cacheEfficiency:this.stats.cacheHits/(this.stats.cacheHits+this.stats.cacheMisses)||0}}clearCache(){for(const e of this.geometryCache.values())e.dispose();this.geometryCache.clear(),console.log("Character geometry cache cleared")}optimizeCache(e=100){if(this.geometryCache.size<=e)return;const t=Array.from(this.geometryCache.entries()),i=t.slice(0,t.length-e);for(const[n,r]of i)r.dispose(),this.geometryCache.delete(n);console.log(`Cache optimized: removed ${i.length} entries`)}dispose(){this.clearCache(),this.stats={geometriesCreated:0,cacheHits:0,cacheMisses:0},console.log("CharacterGeometry disposed")}}class lg{constructor(e){this.fontSystem=e,this.characterSets=new Map,this.activeSet="matrix",this.usageStats=new Map,this.customSets=new Map,this.initializeDefaultSets(),this.initializeUsageTracking()}initializeDefaultSets(){this.characterSets.set("katakana",["ア","イ","ウ","エ","オ","カ","キ","ク","ケ","コ","サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト","ナ","ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ","マ","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ","ル","レ","ロ","ワ","ヲ","ン","ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ","ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ","パ","ピ","プ","ペ","ポ"]),this.characterSets.set("latin_upper",["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]),this.characterSets.set("latin_lower",["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]),this.characterSets.set("numbers",["0","1","2","3","4","5","6","7","8","9"]),this.characterSets.set("symbols",["!","@","#","$","%","^","&","*","(",")","-","+","=","[","]","{","}","|","\\",":",";",'"',"'","<",">",",",".","?","/","~","`"]),this.characterSets.set("matrix_symbols",[":","|","ﾟ","°","･","¨","´","`","˜","¯","‾","￣","¦","‖","⌐","¬","½","¼","¡","«","»","░","▒","▓"]),this.characterSets.set("matrix",[...this.characterSets.get("katakana"),...this.characterSets.get("numbers"),...this.characterSets.get("matrix_symbols")]),this.characterSets.set("alphanumeric",[...this.characterSets.get("latin_upper"),...this.characterSets.get("latin_lower"),...this.characterSets.get("numbers")]),this.characterSets.set("all",[...this.characterSets.get("matrix"),...this.characterSets.get("latin_upper"),...this.characterSets.get("latin_lower"),...this.characterSets.get("symbols")]),console.log("Character sets initialized:");for(const[e,t]of this.characterSets)console.log(`  ${e}: ${t.length} characters`)}initializeUsageTracking(){for(const e of this.characterSets.keys())this.usageStats.set(e,{totalUsage:0,characterFrequency:new Map,lastUsed:null})}getCharacterSet(e){return this.characterSets.has(e)?[...this.characterSets.get(e)]:this.customSets.has(e)?[...this.customSets.get(e)]:(console.warn(`Character set "${e}" not found, returning default`),[...this.characterSets.get("matrix")])}getRandomCharacter(e=null){const t=e||this.activeSet,i=this.getCharacterSet(t);if(i.length===0)return console.warn(`Empty character set: ${t}`),"A";const n=i[Math.floor(Math.random()*i.length)];return this.trackCharacterUsage(t,n),n}getWeightedRandomCharacter(e=null){const t=e||this.activeSet,i=this.getCharacterSet(t),n=this.usageStats.get(t);if(!n||i.length===0)return this.getRandomCharacter(t);const r=i.map(l=>{const h=n.characterFrequency.get(l)||0;return Math.max(1,100-h)}),a=r.reduce((l,h)=>l+h,0);let o=Math.random()*a;for(let l=0;l<i.length;l++)if(o-=r[l],o<=0){const h=i[l];return this.trackCharacterUsage(t,h),h}return this.getRandomCharacter(t)}trackCharacterUsage(e,t){this.usageStats.has(e)||this.usageStats.set(e,{totalUsage:0,characterFrequency:new Map,lastUsed:null});const i=this.usageStats.get(e);i.totalUsage++,i.lastUsed=Date.now();const n=i.characterFrequency.get(t)||0;i.characterFrequency.set(t,n+1)}validateCharacterSet(e){const t=this.getCharacterSet(e),i=this.fontSystem.getDefaultFont();if(!i)return console.warn("No font available for character validation"),{valid:[],invalid:t};const n=[],r=[];for(const a of t)this.fontSystem.validateCharacter(a,i)?n.push(a):r.push(a);return console.log(`Character set "${e}" validation:`,{total:t.length,valid:n.length,invalid:r.length}),{valid:n,invalid:r}}filterCharacterSet(e){const t=this.validateCharacterSet(e);return t.invalid.length>0&&(console.log(`Filtering ${t.invalid.length} unsupported characters from "${e}"`),this.characterSets.set(e,t.valid)),t.valid}validateCharacterSetAgainstGeometry(e,t){const i=this.getCharacterSet(e);if(!t||!t.validateCharacters)return console.warn("GeometryPool not available for character validation"),{valid:i,invalid:[],total:i.length};const n=t.validateCharacters(i);return console.log(`GeometryPool validation for "${e}":`,{total:n.total,valid:n.valid.length,invalid:n.invalid.length,validPercentage:(n.valid.length/n.total*100).toFixed(1)+"%"}),n.invalid.length>0&&console.log(`Invalid characters in "${e}":`,n.invalid),n}filterCharacterSetAgainstGeometry(e,t){const i=this.validateCharacterSetAgainstGeometry(e,t);if(i.invalid.length>0){console.log(`Filtering ${i.invalid.length} geometry-invalid characters from "${e}"`),this.characterSets.set(e,i.valid);const n=this.usageStats.get(e);if(n&&n.characterFrequency)for(const r of i.invalid)n.characterFrequency.delete(r)}return i.valid}createCustomSet(e,t,i=!1){if(this.characterSets.has(e)&&!i)return console.warn(`Character set "${e}" already exists. Use replace=true to overwrite.`),!1;if(!Array.isArray(t)||t.length===0)return console.error("Invalid characters array provided"),!1;const n=[...new Set(t)];return this.customSets.set(e,n),this.usageStats.set(e,{totalUsage:0,characterFrequency:new Map,lastUsed:null}),console.log(`Custom character set "${e}" created with ${n.length} characters`),!0}combineCharacterSets(e,t,i=!0){const n=[];for(const a of t){const o=this.getCharacterSet(a);n.push(...o)}const r=i?[...new Set(n)]:n;return this.createCustomSet(e,r,!0)}setActiveCharacterSet(e){return this.characterSets.has(e)||this.customSets.has(e)?(this.activeSet=e,console.log(`Active character set changed to: ${e}`),!0):(console.error(`Character set "${e}" not found`),!1)}getActiveCharacterSet(){return this.activeSet}getCharacterSetNames(){return[...Array.from(this.characterSets.keys()),...Array.from(this.customSets.keys())]}getCharacterSetInfo(e){const t=this.getCharacterSet(e),i=this.usageStats.get(e);return{name:e,size:t.length,characters:t,isCustom:this.customSets.has(e),usage:i?{totalUsage:i.totalUsage,lastUsed:i.lastUsed,mostUsedCharacters:this.getMostUsedCharacters(e,5)}:null}}getMostUsedCharacters(e,t=5){const i=this.usageStats.get(e);return!i||i.characterFrequency.size===0?[]:Array.from(i.characterFrequency.entries()).sort((n,r)=>r[1]-n[1]).slice(0,t).map(([n,r])=>({character:n,frequency:r}))}getUsageStats(){const e={};for(const[t,i]of this.usageStats)e[t]={totalUsage:i.totalUsage,uniqueCharactersUsed:i.characterFrequency.size,lastUsed:i.lastUsed,averageFrequency:i.totalUsage/Math.max(1,i.characterFrequency.size)};return e}resetUsageStats(e=null){e?this.usageStats.has(e)&&(this.usageStats.set(e,{totalUsage:0,characterFrequency:new Map,lastUsed:null}),console.log(`Usage stats reset for character set: ${e}`)):(this.initializeUsageTracking(),console.log("All usage stats reset"))}removeCustomSet(e){return this.customSets.has(e)?(this.customSets.delete(e),this.usageStats.delete(e),this.activeSet===e&&(this.activeSet="matrix"),console.log(`Custom character set "${e}" removed`),!0):!1}dispose(){this.characterSets.clear(),this.customSets.clear(),this.usageStats.clear(),this.activeSet="matrix",console.log("CharacterSetManager disposed")}}class cg{constructor(){this.optimizedCache=new Map,this.batchCache=new Map,this.compressionSettings={positionPrecision:3,normalPrecision:2,uvPrecision:2,removeUnusedVertices:!0,mergeVertices:!0},this.stats={optimizationsPerformed:0,verticesReduced:0,memorySaved:0,batchesCreated:0}}optimizeGeometry(e,t={}){try{const i={...this.compressionSettings,...t},n=this.getVertexCount(e),r=this.estimateMemoryUsage(e);let a=e.clone();a instanceof It||(a=new It().fromGeometry(a)),a=this.mergeVertices(a,i),a=this.removeUnusedVertices(a,i),a=this.compressAttributes(a,i),a=this.simplifyGeometry(a,i),a.attributes.normal||a.computeVertexNormals();const o=this.getVertexCount(a),l=this.estimateMemoryUsage(a);return this.stats.optimizationsPerformed++,this.stats.verticesReduced+=n-o,this.stats.memorySaved+=r-l,console.log(`Geometry optimized: ${n} → ${o} vertices (${((n-o)/n*100).toFixed(1)}% reduction)`),a}catch(i){return console.error("Geometry optimization failed:",i),e}}mergeVertices(e,t){if(!t.mergeVertices)return e;try{return e.computeBoundingBox(),e}catch(i){return console.warn("Vertex merging failed:",i),e}}removeUnusedVertices(e,t){if(!t.removeUnusedVertices)return e;try{return e.computeBoundingBox(),e.computeBoundingSphere(),e}catch(i){return console.warn("Unused vertex removal failed:",i),e}}compressAttributes(e,t){try{const i=e.attributes;return i.position&&(i.position=this.compressFloatAttribute(i.position,t.positionPrecision)),i.normal&&(i.normal=this.compressFloatAttribute(i.normal,t.normalPrecision)),i.uv&&(i.uv=this.compressFloatAttribute(i.uv,t.uvPrecision)),e}catch(i){return console.warn("Attribute compression failed:",i),e}}compressFloatAttribute(e,t){try{const i=e.array,n=new Float32Array(i.length),r=Math.pow(10,t);for(let a=0;a<i.length;a++)n[a]=Math.round(i[a]*r)/r;return new Ft(n,e.itemSize)}catch(i){return console.warn("Float attribute compression failed:",i),e}}simplifyGeometry(e,t){try{if(e.index){const i=e.attributes.position.array,n=e.index.array,r=[];for(let a=0;a<n.length;a+=3){const o=n[a]*3,l=n[a+1]*3,h=n[a+2]*3,c=new L(i[o],i[o+1],i[o+2]),u=new L(i[l],i[l+1],i[l+2]),d=new L(i[h],i[h+1],i[h+2]);this.triangleArea(c,u,d)>1e-4&&r.push(n[a],n[a+1],n[a+2])}e.setIndex(r)}return e}catch(i){return console.warn("Geometry simplification failed:",i),e}}triangleArea(e,t,i){const n=e.distanceTo(t),r=t.distanceTo(i),a=i.distanceTo(e),o=(n+r+a)/2;return Math.sqrt(o*(o-n)*(o-r)*(o-a))}createInstancedGeometry(e,t,i={}){try{const n=this.optimizeGeometry(e,i),r=new Np;for(const c in n.attributes)r.attributes[c]=n.attributes[c];n.index&&(r.index=n.index);const a=new Float32Array(t*3),o=new Float32Array(t*4),l=new Float32Array(t*3),h=new Float32Array(t*3);return r.setAttribute("instancePosition",new nn(a,3)),r.setAttribute("instanceRotation",new nn(o,4)),r.setAttribute("instanceScale",new nn(l,3)),r.setAttribute("instanceColor",new nn(h,3)),console.log(`Created instanced geometry for ${t} instances`),r}catch(n){return console.error("Instanced geometry creation failed:",n),e}}batchGeometries(e,t=500){try{const i=[];let n=[],r=0;for(const a of e){const o=this.getVertexCount(a);if(r+o>t&&n.length>0){const l=this.mergeGeometries(n);l&&(i.push(l),this.stats.batchesCreated++),n=[],r=0}n.push(a),r+=o}if(n.length>0){const a=this.mergeGeometries(n);a&&(i.push(a),this.stats.batchesCreated++)}return console.log(`Created ${i.length} batches from ${e.length} geometries`),i}catch(i){return console.error("Geometry batching failed:",i),e}}mergeGeometries(e){try{return e.length===0?null:(e.length===1||console.log(`Geometry batching: combining ${e.length} geometries (simplified)`),e[0])}catch(t){return console.error("Geometry merging failed:",t),e[0]}}getVertexCount(e){return e.attributes&&e.attributes.position?e.attributes.position.count:0}estimateMemoryUsage(e){let t=0;if(e.attributes)for(const i in e.attributes){const n=e.attributes[i];t+=n.array.byteLength}return e.index&&(t+=e.index.array.byteLength),t}createLODGeometry(e,t=[1,.75,.5,.25]){try{const i=[];for(const n of t){let r=e.clone();n<1&&(r=this.decimateGeometry(r,n)),r=this.optimizeGeometry(r),i.push(r)}return console.log(`Created ${i.length} LOD levels`),i}catch(i){return console.error("LOD geometry creation failed:",i),[e]}}decimateGeometry(e,t){try{if(!e.index)return e;const i=e.index.array,n=[],r=Math.max(1,Math.floor(1/t));for(let a=0;a<i.length;a+=r*3)a+2<i.length&&n.push(i[a],i[a+1],i[a+2]);return e.setIndex(n),e}catch(i){return console.warn("Geometry decimation failed:",i),e}}getOptimizationStats(){return{...this.stats,cacheSize:this.optimizedCache.size,batchCacheSize:this.batchCache.size,averageVertexReduction:this.stats.optimizationsPerformed>0?this.stats.verticesReduced/this.stats.optimizationsPerformed:0,totalMemorySaved:`${(this.stats.memorySaved/1024).toFixed(2)} KB`}}clearCache(){for(const e of this.optimizedCache.values())e.dispose();for(const e of this.batchCache.values())Array.isArray(e)?e.forEach(t=>t.dispose()):e.dispose();this.optimizedCache.clear(),this.batchCache.clear(),console.log("Geometry optimizer cache cleared")}dispose(){this.clearCache(),this.stats={optimizationsPerformed:0,verticesReduced:0,memorySaved:0,batchesCreated:0},console.log("GeometryOptimizer disposed")}}class hg{constructor(e,t){this.characterGeometry=e,this.geometryOptimizer=t,this.poolConfig={maxPoolSize:200,preloadCharacters:50,cleanupInterval:3e4,memoryThreshold:50*1024*1024},this.templatePools=new Map,this.activeGeometries=new Set,this.poolStats=new Map,this.memoryUsage=0,this.cleanupTimer=null,this.isInitialized=!1,this.poolCategories=["katakana","latin_upper","latin_lower","numbers","symbols","matrix_symbols"],this.initializePools(),this.startCleanupTimer()}initializePools(){try{for(const e of this.poolCategories)this.templatePools.set(e,{available:[],inUse:new Set,templates:new Map,totalCreated:0,totalReused:0,memoryUsage:0}),this.poolStats.set(e,{hits:0,misses:0,created:0,disposed:0,memoryPeak:0});this.isInitialized=!0,console.log("Geometry pools initialized for categories:",this.poolCategories)}catch(e){console.error("Failed to initialize geometry pools:",e)}}async preloadGeometries(e){try{console.log("Preloading common geometries...");let t=0;for(const i of this.poolCategories){const n=e.getCharacterSet(i),r=Math.min(this.poolConfig.preloadCharacters,n.length);for(let a=0;a<r;a++){const o=n[a];await this.createTemplate(o,i),t++}}console.log(`Preloaded ${t} geometry templates`),this.updateMemoryUsage()}catch(t){console.error("Geometry preloading failed:",t)}}async createTemplate(e,t="matrix"){try{const i=this.templatePools.get(t);if(!i)return console.warn(`Pool category "${t}" not found`),null;if(i.templates.has(e))return i.templates.get(e);const n=this.characterGeometry.createGeometry(e);if(!n)return null;const r=this.geometryOptimizer.optimizeGeometry(n),a={character:e,geometry:r,createdAt:Date.now(),useCount:0,lastUsed:null,memoryUsage:this.estimateGeometryMemory(r)};i.templates.set(e,a),i.totalCreated++,i.memoryUsage+=a.memoryUsage;const o=this.poolStats.get(t);return o.created++,o.memoryPeak=Math.max(o.memoryPeak,i.memoryUsage),a}catch(i){return console.error(`Failed to create template for character "${e}":`,i),null}}getGeometry(e,t=null,i={}){try{t||(t=this.determineCategory(e));const n=this.templatePools.get(t);if(!n)return this.createFallbackGeometry(e,i);const r=this.poolStats.get(t),a=n.available.find(l=>l.character===e&&this.configMatches(l.config,i));if(a){const l=n.available.indexOf(a);return n.available.splice(l,1),n.inUse.add(a),a.lastUsed=Date.now(),a.useCount++,r.hits++,n.totalReused++,a.geometry.clone()}if(n.templates.has(e)){const l=n.templates.get(e),h=l.geometry.clone(),c={character:e,geometry:h,config:{...i},createdAt:Date.now(),lastUsed:Date.now(),useCount:1,fromTemplate:!0};return n.inUse.add(c),l.useCount++,l.lastUsed=Date.now(),r.hits++,h}r.misses++;const o=this.createTemplate(e,t);return o?o.geometry.clone():this.createFallbackGeometry(e,i)}catch(n){return console.error(`Failed to get geometry for character "${e}":`,n),this.createFallbackGeometry(e,i)}}returnGeometry(e,t,i=null){try{i||(i=this.determineCategory(t));const n=this.templatePools.get(i);if(!n){e.dispose();return}const r=Array.from(n.inUse).find(a=>a.character===t&&a.geometry===e);if(r)if(n.inUse.delete(r),n.available.length<this.poolConfig.maxPoolSize)n.available.push(r);else{e.dispose();const a=this.poolStats.get(i);a.disposed++}else e.dispose()}catch(n){console.error("Failed to return geometry to pool:",n),e.dispose()}}determineCategory(e){return/[\u30A0-\u30FF]/.test(e)?"katakana":/[A-Z]/.test(e)?"latin_upper":/[a-z]/.test(e)?"latin_lower":/[0-9]/.test(e)?"numbers":/[!@#$%^&*()_+\-=[\]{}|;':",./<>?]/.test(e)?"symbols":"matrix_symbols"}configMatches(e,t){const i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(const r of i)if(e[r]!==t[r])return!1;return!0}createFallbackGeometry(e,t){try{return this.characterGeometry.createGeometry(e,t)}catch(i){return console.error("Fallback geometry creation failed:",i),null}}estimateGeometryMemory(e){if(!e||!e.attributes)return 0;let t=0;for(const i in e.attributes){const n=e.attributes[i];t+=n.array.byteLength}return e.index&&(t+=e.index.array.byteLength),t}updateMemoryUsage(){this.memoryUsage=0;for(const e of this.templatePools.values())this.memoryUsage+=e.memoryUsage}cleanup(){try{const e=Date.now(),t=3e5;let i=0;for(const[n,r]of this.templatePools){r.available=r.available.filter(a=>e-a.lastUsed>t?(a.geometry.dispose(),i++,!1):!0);for(const[a,o]of r.templates)o.useCount===0&&e-o.createdAt>t&&(o.geometry.dispose(),r.templates.delete(a),r.memoryUsage-=o.memoryUsage,i++)}this.updateMemoryUsage(),i>0&&console.log(`Cleaned up ${i} unused geometries`),this.memoryUsage>this.poolConfig.memoryThreshold&&this.forceCleanup()}catch(e){console.error("Pool cleanup failed:",e)}}forceCleanup(){try{console.log("Force cleanup triggered - memory usage:",this.getMemoryUsageString());let e=0;for(const[t,i]of this.templatePools){const n=Array.from(i.templates.entries()).sort((r,a)=>(a[1].lastUsed||0)-(r[1].lastUsed||0)).slice(10);for(const[r,a]of n)a.geometry.dispose(),i.templates.delete(r),i.memoryUsage-=a.memoryUsage,e++;for(const r of i.available)r.geometry.dispose(),e++;i.available.length=0}this.updateMemoryUsage(),console.log(`Force cleanup disposed ${e} geometries, new memory usage:`,this.getMemoryUsageString())}catch(e){console.error("Force cleanup failed:",e)}}startCleanupTimer(){this.cleanupTimer&&clearInterval(this.cleanupTimer),this.cleanupTimer=setInterval(()=>{this.cleanup()},this.poolConfig.cleanupInterval)}getPoolStats(){const e={};for(const[t,i]of this.poolStats){const n=this.templatePools.get(t);e[t]={...i,templates:n.templates.size,available:n.available.length,inUse:n.inUse.size,memoryUsage:this.formatBytes(n.memoryUsage),hitRate:i.hits/Math.max(1,i.hits+i.misses)}}return{categories:e,totalMemory:this.getMemoryUsageString(),totalTemplates:Array.from(this.templatePools.values()).reduce((t,i)=>t+i.templates.size,0)}}getMemoryUsageString(){return this.formatBytes(this.memoryUsage)}formatBytes(e){if(e===0)return"0 Bytes";const t=1024,i=["Bytes","KB","MB","GB"],n=Math.floor(Math.log(e)/Math.log(t));return parseFloat((e/Math.pow(t,n)).toFixed(2))+" "+i[n]}dispose(){try{this.cleanupTimer&&(clearInterval(this.cleanupTimer),this.cleanupTimer=null);for(const e of this.templatePools.values()){for(const t of e.templates.values())t.geometry.dispose();for(const t of e.available)t.geometry.dispose();for(const t of e.inUse)t.geometry.dispose()}this.templatePools.clear(),this.poolStats.clear(),this.activeGeometries.clear(),this.memoryUsage=0,this.isInitialized=!1,console.log("GeometryPool disposed")}catch(e){console.error("GeometryPool disposal failed:",e)}}validateCharacter(e){try{const t=this.characterGeometry.createGeometry(e);return t?(t.dispose(),!0):!1}catch{return!1}}validateCharacters(e){const t={valid:[],invalid:[],total:e.length};for(const i of e)this.validateCharacter(i)?t.valid.push(i):t.invalid.push(i);return t}}class wo{constructor(){this.fontSystem=null,this.characterGeometry=null,this.characterSetManager=null,this.geometryOptimizer=null,this.geometryPool=null,this.isInitialized=!1,this.isPreloaded=!1,this.config={autoPreload:!0,optimizeGeometries:!0,enablePooling:!0,defaultCharacterSet:"matrix"}}async initialize(e={}){try{if(this.config={...this.config,...e},console.log("Initializing Character System..."),this.fontSystem=new sg,!await this.fontSystem.initialize())throw new Error("Failed to initialize font system");return this.characterGeometry=new og(this.fontSystem),this.characterSetManager=new lg(this.fontSystem),this.config.optimizeGeometries&&(this.geometryOptimizer=new cg),this.config.enablePooling&&(this.geometryPool=new hg(this.characterGeometry,this.geometryOptimizer)),this.geometryPool&&this.validateAndFilterCharacterSets(),this.characterSetManager.setActiveCharacterSet(this.config.defaultCharacterSet),this.isInitialized=!0,console.log("Character System initialized successfully"),this.config.autoPreload&&await this.preloadCommonCharacters(),!0}catch(t){return console.error("Failed to initialize Character System:",t),!1}}async preloadCommonCharacters(){try{if(!this.isInitialized)return console.warn("Character System not initialized"),!1;if(console.log("Preloading common characters..."),this.geometryPool)await this.geometryPool.preloadGeometries(this.characterSetManager);else{const e=this.characterSetManager.getCharacterSet("matrix").slice(0,20);for(const t of e)this.characterGeometry.createGeometry(t)}return this.isPreloaded=!0,console.log("Character preloading completed"),!0}catch(e){return console.error("Character preloading failed:",e),!1}}getCharacterGeometry(e,t={}){try{return this.isInitialized?this.geometryPool?this.geometryPool.getGeometry(e,t.category,t.config):this.characterGeometry.createGeometry(e,t.config):(console.error("Character System not initialized"),null)}catch(i){return console.error(`Failed to get geometry for character "${e}":`,i),null}}getRandomCharacterGeometry(e=null,t={}){try{const i=this.characterSetManager.getRandomCharacter(e);return{character:i,geometry:this.getCharacterGeometry(i,t)}}catch(i){return console.error("Failed to get random character geometry:",i),null}}getMatrixCharacterGeometry(e={}){try{const t=this.characterSetManager.getRandomCharacter("matrix");return{character:t,geometry:this.getCharacterGeometry(t,e)}}catch(t){return console.error("Failed to get Matrix character geometry:",t),null}}returnGeometry(e,t,i=null){this.geometryPool?this.geometryPool.returnGeometry(e,t,i):e.dispose()}setActiveCharacterSet(e){return this.characterSetManager?this.characterSetManager.setActiveCharacterSet(e):!1}getActiveCharacterSet(){return this.characterSetManager?this.characterSetManager.getActiveCharacterSet():null}getCharacterSets(){return this.characterSetManager?this.characterSetManager.getCharacterSetNames():[]}getCharacterSetInfo(e){return this.characterSetManager?this.characterSetManager.getCharacterSetInfo(e):null}createCustomCharacterSet(e,t){return this.characterSetManager?this.characterSetManager.createCustomSet(e,t):!1}validateCharacterSet(e){return this.characterSetManager?this.characterSetManager.validateCharacterSet(e):null}getSystemStats(){const e={initialized:this.isInitialized,preloaded:this.isPreloaded,activeCharacterSet:this.getActiveCharacterSet()};return this.fontSystem&&(e.font=this.fontSystem.getFontInfo()),this.characterGeometry&&(e.geometry=this.characterGeometry.getStats()),this.characterSetManager&&(e.characterSets=this.characterSetManager.getUsageStats()),this.geometryOptimizer&&(e.optimization=this.geometryOptimizer.getOptimizationStats()),this.geometryPool&&(e.pool=this.geometryPool.getPoolStats()),e}getMemoryUsage(){let e=0;const t={};if(this.characterGeometry){const i=this.characterGeometry.getStats();t.geometryCache=`${i.cacheSize} items`}if(this.geometryPool){const i=this.geometryPool.getPoolStats();t.pool=i.totalMemory,e+=this.geometryPool.memoryUsage}return{total:this.formatBytes(e),breakdown:t}}formatBytes(e){if(e===0)return"0 Bytes";const t=1024,i=["Bytes","KB","MB","GB"],n=Math.floor(Math.log(e)/Math.log(t));return parseFloat((e/Math.pow(t,n)).toFixed(2))+" "+i[n]}cleanup(){console.log("Performing Character System cleanup..."),this.geometryPool&&this.geometryPool.cleanup(),this.characterGeometry&&this.characterGeometry.optimizeCache(50),this.geometryOptimizer&&this.geometryOptimizer.clearCache()}dispose(){try{console.log("Disposing Character System..."),this.geometryPool&&(this.geometryPool.dispose(),this.geometryPool=null),this.geometryOptimizer&&(this.geometryOptimizer.dispose(),this.geometryOptimizer=null),this.characterSetManager&&(this.characterSetManager.dispose(),this.characterSetManager=null),this.characterGeometry&&(this.characterGeometry.dispose(),this.characterGeometry=null),this.fontSystem&&(this.fontSystem.dispose(),this.fontSystem=null),this.isInitialized=!1,this.isPreloaded=!1,console.log("Character System disposed")}catch(e){console.error("Character System disposal failed:",e)}}isReady(){return this.isInitialized&&this.fontSystem&&this.fontSystem.isInitialized()}validateAndFilterCharacterSets(){var t;if(!this.geometryPool||!this.characterSetManager){console.warn("Cannot validate character sets: GeometryPool or CharacterSetManager not available");return}console.log("Validating character sets against available geometry...");const e=this.characterSetManager.getCharacterSetNames();for(const i of e)if(!((t=this.characterSetManager.customSets)!=null&&t.has(i)))try{this.characterSetManager.filterCharacterSetAgainstGeometry(i,this.geometryPool)}catch(n){console.error(`Failed to validate character set "${i}":`,n)}console.log("Character set validation completed")}getRandomMatrixCharacter(){var e;return((e=this.characterSetManager)==null?void 0:e.getRandomCharacter("matrix"))||"A"}getRandomKatakanaCharacter(){var e;return((e=this.characterSetManager)==null?void 0:e.getRandomCharacter("katakana"))||"ア"}getRandomNumberCharacter(){var e;return((e=this.characterSetManager)==null?void 0:e.getRandomCharacter("numbers"))||"0"}}class Fn{constructor(e={}){this.material=null,this.config={color:65280,emissive:13056,emissiveIntensity:.3,transparent:!0,opacity:1,wireframe:!1,side:zt,depthWrite:!0,depthTest:!0,alphaTest:.01,matrixIntensity:1,fadeDistance:100,nearDistance:10,...e},this.createMaterial(),this.originalValues=this.storeOriginalValues()}createMaterial(){try{this.material=new vl({color:this.config.color,emissive:this.config.emissive,emissiveIntensity:this.config.emissiveIntensity,transparent:this.config.transparent,opacity:this.config.opacity,wireframe:this.config.wireframe,side:this.config.side,depthWrite:this.config.depthWrite,depthTest:this.config.depthTest,alphaTest:this.config.alphaTest,metalness:0,roughness:1}),this.material.userData.isMatrixMaterial=!0,this.material.userData.matrixIntensity=this.config.matrixIntensity,console.log("CharacterMaterial created with Matrix green emissive")}catch(e){console.error("Failed to create character material:",e),this.createFallbackMaterial()}}createFallbackMaterial(){this.material=new Sn({color:this.config.color,transparent:!0,opacity:this.config.opacity}),console.log("Using fallback material")}storeOriginalValues(){return{color:this.material.color.clone(),emissive:this.material.emissive.clone(),emissiveIntensity:this.material.emissiveIntensity,opacity:this.material.opacity}}setColor(e){this.material&&(this.material.color.setHex(e),this.config.color=e)}setEmissive(e){this.material&&(this.material.emissive.setHex(e),this.config.emissive=e)}setEmissiveIntensity(e){this.material&&(this.material.emissiveIntensity=Math.max(0,Math.min(1,e)),this.config.emissiveIntensity=e)}setMatrixBrightness(e=1){const i=this.config.emissiveIntensity*e;this.setEmissiveIntensity(i);const n=new Te(this.config.color);n.multiplyScalar(e),this.material.color.copy(n)}setOpacity(e){this.material&&(this.material.opacity=Math.max(0,Math.min(1,e)),this.config.opacity=e,e<1&&!this.material.transparent&&(this.material.transparent=!0,this.material.needsUpdate=!0))}fadeOut(e=1e3){return this.animateOpacity(this.material.opacity,0,e)}fadeIn(e=1e3){return this.animateOpacity(this.material.opacity,1,e)}animateOpacity(e,t,i){return new Promise(n=>{const r=Date.now(),a=e,o=t-a,l=()=>{const h=Date.now()-r,c=Math.min(h/i,1),u=1-Math.pow(1-c,3),d=a+o*u;this.setOpacity(d),c<1?requestAnimationFrame(l):n()};l()})}setWireframe(e){this.material&&(this.material.wireframe=e,this.config.wireframe=e,this.material.needsUpdate=!0)}toggleWireframe(){this.setWireframe(!this.material.wireframe)}updateDistanceEffect(e){const{nearDistance:t,fadeDistance:i}=this.config;if(e<=t)this.setMatrixBrightness(1),this.setOpacity(1);else if(e>=i)this.setMatrixBrightness(.3),this.setOpacity(.3);else{const n=(e-t)/(i-t),r=1-n*.7,a=1-n*.7;this.setMatrixBrightness(r),this.setOpacity(a)}}reset(){this.material&&this.originalValues&&(this.material.color.copy(this.originalValues.color),this.material.emissive.copy(this.originalValues.emissive),this.material.emissiveIntensity=this.originalValues.emissiveIntensity,this.material.opacity=this.originalValues.opacity,this.material.needsUpdate=!0)}clone(){return new Fn(this.config)}getInfo(){return this.material?{color:`#${this.material.color.getHexString()}`,emissive:`#${this.material.emissive.getHexString()}`,emissiveIntensity:this.material.emissiveIntensity,opacity:this.material.opacity,transparent:this.material.transparent,wireframe:this.material.wireframe,isMatrixMaterial:!0}:null}isValid(){return this.material!==null&&this.material instanceof yn}getMaterial(){return this.material}needsUpdate(){this.material&&(this.material.needsUpdate=!0)}dispose(){this.material&&(this.material.dispose(),this.material=null),this.originalValues=null,console.log("CharacterMaterial disposed")}}class zs{constructor(e={}){this.material=null,this.uniforms={},this.config={color:65280,emissive:13056,emissiveIntensity:.3,transparent:!0,opacity:1,side:zt,depthWrite:!0,depthTest:!0,alphaTest:.01,enableDistanceEffects:!0,brightnessRange:{min:.3,max:2},glowRange:{min:.1,max:1.5},maxDistance:100,nearDistance:5,enableColorVariation:!0,hueVariation:.1,saturationVariation:.2,enablePulse:!1,pulseSpeed:2,pulseIntensity:.3,enableLOD:!0,lodDistance:50,...e},this.initializeUniforms(),this.createShaderMaterial(),this.originalValues=this.storeOriginalValues(),this.animationTime=0,this.lastUpdateTime=performance.now()}initializeUniforms(){this.uniforms={time:{value:0},matrixCameraPosition:{value:new L(0,0,0)},baseColor:{value:new Te(this.config.color)},emissiveColor:{value:new Te(this.config.emissive)},emissiveIntensity:{value:this.config.emissiveIntensity},opacity:{value:this.config.opacity},enableDistanceEffects:{value:this.config.enableDistanceEffects?1:0},brightnessMin:{value:this.config.brightnessRange.min},brightnessMax:{value:this.config.brightnessRange.max},glowMin:{value:this.config.glowRange.min},glowMax:{value:this.config.glowRange.max},maxDistance:{value:this.config.maxDistance},nearDistance:{value:this.config.nearDistance},enableColorVariation:{value:this.config.enableColorVariation?1:0},hueVariation:{value:this.config.hueVariation},saturationVariation:{value:this.config.saturationVariation},colorSeed:{value:Math.random()*1e3},enablePulse:{value:this.config.enablePulse?1:0},pulseSpeed:{value:this.config.pulseSpeed},pulseIntensity:{value:this.config.pulseIntensity},enableLOD:{value:this.config.enableLOD?1:0},lodDistance:{value:this.config.lodDistance}}}createShaderMaterial(){try{this.material=new rt({uniforms:this.uniforms,vertexShader:this.getVertexShader(),fragmentShader:this.getFragmentShader(),transparent:this.config.transparent,side:this.config.side,depthWrite:this.config.depthWrite,depthTest:this.config.depthTest,alphaTest:this.config.alphaTest}),this.material.userData.isMatrixShaderMaterial=!0,this.material.userData.matrixIntensity=this.config.emissiveIntensity,console.log("CharacterShaderMaterial created with distance-based effects")}catch(e){console.error("Failed to create character shader material:",e),this.createFallbackMaterial()}}getVertexShader(){return`
            varying vec3 vWorldPosition;
            varying float vDistance;
            
            uniform vec3 matrixCameraPosition;
            
            void main() {
                // Transform position to world space
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                
                // Calculate distance from camera
                vDistance = length(matrixCameraPosition - worldPosition.xyz);
                
                // Final position transformation
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `}getFragmentShader(){return`
            varying vec3 vWorldPosition;
            varying float vDistance;
            
            uniform float time;
            uniform vec3 baseColor;
            uniform vec3 emissiveColor;
            uniform float emissiveIntensity;
            uniform float opacity;
            
            // Distance effect uniforms
            uniform float enableDistanceEffects;
            uniform float brightnessMin;
            uniform float brightnessMax;
            uniform float glowMin;
            uniform float glowMax;
            uniform float maxDistance;
            uniform float nearDistance;
            
            // Color variation uniforms
            uniform float enableColorVariation;
            uniform float hueVariation;
            uniform float saturationVariation;
            uniform float colorSeed;
            
            // Animation uniforms
            uniform float enablePulse;
            uniform float pulseSpeed;
            uniform float pulseIntensity;
            
            // Pseudo-random function
            float random(vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
            }
            
            void main() {
                // Base color
                vec3 finalColor = baseColor;
                vec3 finalEmissive = emissiveColor;
                float finalEmissiveIntensity = emissiveIntensity;
                float finalOpacity = opacity;
                
                // Distance-based effects
                if (enableDistanceEffects > 0.5) {
                    // Normalize distance (0.0 at nearDistance, 1.0 at maxDistance)
                    float normalizedDistance = clamp((vDistance - nearDistance) / (maxDistance - nearDistance), 0.0, 1.0);
                    
                    // Brightness increases as character gets closer (inverse distance)
                    float brightnessMultiplier = mix(brightnessMax, brightnessMin, normalizedDistance);
                    finalColor = finalColor * brightnessMultiplier;
                    
                    // Glow effect increases as character gets closer
                    float glowMultiplier = mix(glowMax, glowMin, normalizedDistance);
                    finalEmissiveIntensity = finalEmissiveIntensity * glowMultiplier;
                }
                
                // Color variation within green spectrum
                if (enableColorVariation > 0.5) {
                    // Use position-based seed for consistent variation per character
                    vec2 seed = vWorldPosition.xy + vec2(colorSeed);
                    float hueOffset = (random(seed) - 0.5) * 2.0 * hueVariation;
                    
                    // Simple green tint variation
                    finalColor = finalColor + vec3(0.0, hueOffset * 0.1, 0.0);
                    finalEmissive = finalEmissive + vec3(0.0, hueOffset * 0.05, 0.0);
                }
                
                // Pulse animation
                if (enablePulse > 0.5) {
                    float pulse = sin(time * pulseSpeed) * 0.5 + 0.5;
                    float pulseFactor = 1.0 + pulse * pulseIntensity;
                    finalEmissiveIntensity = finalEmissiveIntensity * pulseFactor;
                }
                
                // Combine base color and emissive
                vec3 combinedColor = finalColor + (finalEmissive * finalEmissiveIntensity);
                
                gl_FragColor = vec4(combinedColor, finalOpacity);
            }
        `}createFallbackMaterial(){this.material=new vl({color:this.config.color,emissive:this.config.emissive,emissiveIntensity:this.config.emissiveIntensity,transparent:this.config.transparent,opacity:this.config.opacity,metalness:0,roughness:1}),console.log("Using fallback standard material")}storeOriginalValues(){return this.uniforms.baseColor?{color:this.uniforms.baseColor.value.clone(),emissive:this.uniforms.emissiveColor.value.clone(),emissiveIntensity:this.uniforms.emissiveIntensity.value,opacity:this.uniforms.opacity.value}:{}}update(e,t){this.animationTime+=e/1e3,this.uniforms.time&&(this.uniforms.time.value=this.animationTime),this.uniforms.matrixCameraPosition&&t&&this.uniforms.matrixCameraPosition.value.copy(t)}setColor(e){this.uniforms.baseColor&&(this.uniforms.baseColor.value.setHex(e),this.config.color=e)}setEmissive(e){this.uniforms.emissiveColor&&(this.uniforms.emissiveColor.value.setHex(e),this.config.emissive=e)}setEmissiveIntensity(e){this.uniforms.emissiveIntensity&&(this.uniforms.emissiveIntensity.value=Math.max(0,e),this.config.emissiveIntensity=e)}setOpacity(e){this.uniforms.opacity&&(this.uniforms.opacity.value=Math.max(0,Math.min(1,e)),this.config.opacity=e)}setBrightnessRange(e,t){this.uniforms.brightnessMin&&this.uniforms.brightnessMax&&(this.uniforms.brightnessMin.value=e,this.uniforms.brightnessMax.value=t,this.config.brightnessRange.min=e,this.config.brightnessRange.max=t)}setGlowRange(e,t){this.uniforms.glowMin&&this.uniforms.glowMax&&(this.uniforms.glowMin.value=e,this.uniforms.glowMax.value=t,this.config.glowRange.min=e,this.config.glowRange.max=t)}setDistanceRange(e,t){this.uniforms.nearDistance&&this.uniforms.maxDistance&&(this.uniforms.nearDistance.value=e,this.uniforms.maxDistance.value=t,this.config.nearDistance=e,this.config.maxDistance=t)}enableDistanceEffects(e){this.uniforms.enableDistanceEffects&&(this.uniforms.enableDistanceEffects.value=e?1:0,this.config.enableDistanceEffects=e)}enableColorVariation(e){this.uniforms.enableColorVariation&&(this.uniforms.enableColorVariation.value=e?1:0,this.config.enableColorVariation=e)}enablePulse(e){this.uniforms.enablePulse&&(this.uniforms.enablePulse.value=e?1:0,this.config.enablePulse=e)}setLODDistance(e){this.uniforms.lodDistance&&(this.uniforms.lodDistance.value=e,this.config.lodDistance=e)}getMaterial(){return this.material}isValid(){return this.material&&!this.material.disposed}clone(){return new zs(this.config)}reset(){this.originalValues.color&&this.uniforms.baseColor&&this.uniforms.baseColor.value.copy(this.originalValues.color),this.originalValues.emissive&&this.uniforms.emissiveColor&&this.uniforms.emissiveColor.value.copy(this.originalValues.emissive),this.originalValues.emissiveIntensity&&this.uniforms.emissiveIntensity&&(this.uniforms.emissiveIntensity.value=this.originalValues.emissiveIntensity),this.originalValues.opacity&&this.uniforms.opacity&&(this.uniforms.opacity.value=this.originalValues.opacity)}getConfig(){return{...this.config}}updateConfig(e){this.config={...this.config,...e},Object.keys(e).forEach(t=>{this.uniforms[t]&&(this.uniforms[t].value=e[t])})}dispose(){this.material&&(this.material.dispose(),this.material=null),this.uniforms={}}}class ug{constructor(){this.presets=new Map,this.useShaderMaterials=!0,this.initializePresets()}initializePresets(){this.presets.set("foreground",{color:65280,emissive:65280,emissiveIntensity:1,opacity:1,transparent:!0,wireframe:!1,matrixIntensity:1,fadeDistance:150,nearDistance:5}),this.presets.set("background",{color:26112,emissive:4352,emissiveIntensity:.2,opacity:.7,transparent:!0,wireframe:!1,matrixIntensity:.5,fadeDistance:80,nearDistance:15}),this.presets.set("rain",{color:52224,emissive:52224,emissiveIntensity:.8,opacity:.9,transparent:!0,wireframe:!1,matrixIntensity:.8,fadeDistance:100,nearDistance:10}),this.presets.set("highlight",{color:65450,emissive:65450,emissiveIntensity:1.2,opacity:1,transparent:!0,wireframe:!1,matrixIntensity:1.2,fadeDistance:200,nearDistance:3}),this.presets.set("wireframe",{color:65280,emissive:65280,emissiveIntensity:.6,opacity:.8,transparent:!0,wireframe:!0,matrixIntensity:.6,fadeDistance:120,nearDistance:8}),this.presets.set("fading",{color:17408,emissive:4352,emissiveIntensity:.1,opacity:.3,transparent:!0,wireframe:!1,matrixIntensity:.3,fadeDistance:60,nearDistance:20}),this.presets.set("lead",{color:11206570,emissive:5601109,emissiveIntensity:.8,opacity:1,transparent:!0,wireframe:!1,matrixIntensity:1.5,fadeDistance:250,nearDistance:2}),this.presets.set("deep",{color:8704,emissive:2048,emissiveIntensity:.05,opacity:.4,transparent:!0,wireframe:!1,matrixIntensity:.2,fadeDistance:50,nearDistance:25}),console.log(`Material presets initialized: ${Array.from(this.presets.keys()).join(", ")}`)}createMaterial(e="foreground",t={}){try{const i=this.presets.get(e);if(!i)return console.warn(`Material variant "${e}" not found, using foreground`),this.createMaterial("foreground",t);const n={...i,...t};let r;if(this.useShaderMaterials)try{r=new zs(n),console.log(`Created shader material for variant: ${e}`)}catch(o){console.warn("Shader material failed, falling back to basic material:",o),r=new Fn(n)}else r=new Fn(n);const a=r.getMaterial?r.getMaterial():r.material;return a&&(a.userData.variant=e,a.userData.preset=i,a.userData.isShaderMaterial=this.useShaderMaterials),r}catch(i){return console.error(`Failed to create material variant "${e}":`,i),new Fn}}createRainDropMaterial(e=0,t=10){const i=Math.min(e/t,1);return e===0?this.createMaterial("lead"):e<3?this.createMaterial("highlight",{opacity:1-i*.3,emissiveIntensity:.6-i*.2}):e<6?this.createMaterial("rain",{opacity:.9-i*.4,emissiveIntensity:.4-i*.2}):this.createMaterial("fading",{opacity:.6-i*.4,emissiveIntensity:.2-i*.15})}createLayeredMaterial(e=0){const t=["foreground","rain","background","deep"],i=Math.min(e,t.length-1);return this.createMaterial(t[i])}createRandomVariant(){const e=Array.from(this.presets.keys()),t=e[Math.floor(Math.random()*e.length)];return this.createMaterial(t)}adjustMaterialForDistance(e,t){e&&e.updateDistanceEffect&&e.updateDistanceEffect(t)}adjustMaterialForSpeed(e,t){if(!e||!e.getMaterial())return;const i=Math.min(t/10,2),n=e.getMaterial();if(n.userData.preset){const a=n.userData.preset.emissiveIntensity*i;e.setEmissiveIntensity(a)}}enableShaderMaterials(e=!0){this.useShaderMaterials=e,console.log(`Shader materials ${e?"enabled":"disabled"}`)}isUsingShaderMaterials(){return this.useShaderMaterials}addPreset(e,t){this.presets.set(e,{...t}),console.log(`Added material preset: ${e}`)}getPreset(e){return this.presets.get(e)}getPresetNames(){return Array.from(this.presets.keys())}removePreset(e){return this.presets.has(e)?(this.presets.delete(e),console.log(`Removed material preset: ${e}`),!0):!1}createMaterialSet(e){const t=new Map;for(const[i,n]of Object.entries(e))t.set(i,this.createMaterial(n));return t}validateVariant(e){return this.presets.has(e)}getVariantInfo(e){const t=this.presets.get(e);return t?{name:e,config:{...t},suitable_for:this.getSuitableUseCase(e)}:null}getSuitableUseCase(e){return{foreground:"Main characters, user focus elements",background:"Ambient characters, depth elements",rain:"Matrix rain effect, falling characters",highlight:"Special emphasis, important characters",wireframe:"Structural elements, debug visualization",fading:"Transitioning characters, disappearing elements",lead:"Rain head characters, bright focal points",deep:"Far background, subtle atmosphere"}[e]||"General purpose"}getPresetStats(){const e={totalPresets:this.presets.size,variants:{},performance:{transparent:0,wireframe:0,emissive:0}};for(const[t,i]of this.presets)e.variants[t]={transparent:i.transparent,wireframe:i.wireframe,hasEmissive:i.emissiveIntensity>0,opacity:i.opacity},i.transparent&&e.performance.transparent++,i.wireframe&&e.performance.wireframe++,i.emissiveIntensity>0&&e.performance.emissive++;return e}dispose(){this.presets.clear(),console.log("MaterialVariantFactory disposed")}}class dg{constructor(){this.variantFactory=new ug,this.materialPool=new Map,this.activeMaterials=new Set,this.referenceCount=new Map,this.materialCache=new Map,this.config={maxPoolSize:100,maxCacheSize:50,cleanupInterval:3e4,enableReferenceTracking:!0},this.stats={materialsCreated:0,materialsReused:0,materialsDisposed:0,cacheHits:0,cacheMisses:0,poolHits:0,poolMisses:0},this.startCleanupTimer(),console.log("MaterialManager initialized")}getMaterial(e="foreground",t={}){try{const i=this.generateCacheKey(e,t);if(this.materialCache.has(i)){const a=this.materialCache.get(i);if(a.isValid())return this.stats.cacheHits++,this.referenceMaterial(a);this.materialCache.delete(i)}this.stats.cacheMisses++;const n=e;if(this.materialPool.has(n)){const a=this.materialPool.get(n);if(a.length>0){const o=a.pop();return this.stats.poolHits++,this.stats.materialsReused++,this.applyCustomOptions(o,t),this.referenceMaterial(o)}}this.stats.poolMisses++;const r=this.variantFactory.createMaterial(e,t);return this.stats.materialsCreated++,this.materialCache.size<this.config.maxCacheSize&&this.materialCache.set(i,r),this.referenceMaterial(r)}catch(i){return console.error("Failed to get material:",i),this.variantFactory.createMaterial("foreground")}}getRainMaterial(e=0,t=10){const i=this.variantFactory.createRainDropMaterial(e,t);return this.referenceMaterial(i)}getLayeredMaterial(e=0){const t=this.variantFactory.createLayeredMaterial(e);return this.referenceMaterial(t)}getRandomMaterial(){const e=this.variantFactory.createRandomVariant();return this.referenceMaterial(e)}referenceMaterial(e){if(!this.config.enableReferenceTracking)return e;this.activeMaterials.add(e);const t=this.referenceCount.get(e)||0;return this.referenceCount.set(e,t+1),e}returnMaterial(e,t=null){try{if(!e||!e.isValid())return;if(this.config.enableReferenceTracking){const n=this.referenceCount.get(e)||0;if(n>1){this.referenceCount.set(e,n-1);return}else this.referenceCount.delete(e),this.activeMaterials.delete(e)}!t&&e.getMaterial()&&e.getMaterial().userData.variant&&(t=e.getMaterial().userData.variant),t||(t="foreground"),e.reset(),this.materialPool.has(t)||this.materialPool.set(t,[]);const i=this.materialPool.get(t);i.length<this.config.maxPoolSize?i.push(e):this.disposeMaterial(e)}catch(i){console.error("Failed to return material to pool:",i),this.disposeMaterial(e)}}applyCustomOptions(e,t){if(!(!e||!t||Object.keys(t).length===0))try{t.color!==void 0&&e.setColor(t.color),t.emissive!==void 0&&e.setEmissive(t.emissive),t.emissiveIntensity!==void 0&&e.setEmissiveIntensity(t.emissiveIntensity),t.opacity!==void 0&&e.setOpacity(t.opacity),t.wireframe!==void 0&&e.setWireframe(t.wireframe)}catch(i){console.error("Failed to apply custom options to material:",i)}}generateCacheKey(e,t){const i=JSON.stringify(t,Object.keys(t).sort());return`${e}_${this.hashCode(i)}`}hashCode(e){let t=0;for(let i=0;i<e.length;i++){const n=e.charCodeAt(i);t=(t<<5)-t+n,t=t&t}return t.toString(36)}disposeMaterial(e){try{e&&e.dispose&&(e.dispose(),this.stats.materialsDisposed++),this.activeMaterials.delete(e),this.referenceCount.delete(e);for(const[t,i]of this.materialCache.entries())if(i===e){this.materialCache.delete(t);break}}catch(t){console.error("Failed to dispose material:",t)}}createMaterialBatch(e){const t=[];for(const i of e){const{variantName:n="foreground",customOptions:r={},count:a=1}=i;for(let o=0;o<a;o++){const l=this.getMaterial(n,r);t.push(l)}}return t}returnMaterialBatch(e){for(const t of e)this.returnMaterial(t)}cleanup(){try{console.log("Running material cleanup...");for(const[e,t]of this.materialCache.entries())t.isValid()||(this.materialCache.delete(e),this.disposeMaterial(t));for(const[e,t]of this.materialPool.entries()){const i=Math.floor(this.config.maxPoolSize/2);t.length>i&&t.splice(i).forEach(r=>this.disposeMaterial(r))}console.log("Material cleanup completed")}catch(e){console.error("Material cleanup failed:",e)}}startCleanupTimer(){this.cleanupTimer&&clearInterval(this.cleanupTimer),this.cleanupTimer=setInterval(()=>{this.cleanup()},this.config.cleanupInterval)}getStats(){return{...this.stats,activeMaterials:this.activeMaterials.size,poolSizes:this.getPoolSizes(),cacheSize:this.materialCache.size,totalReferences:Array.from(this.referenceCount.values()).reduce((e,t)=>e+t,0),efficiency:{cacheHitRate:this.stats.cacheHits/Math.max(1,this.stats.cacheHits+this.stats.cacheMisses),poolHitRate:this.stats.poolHits/Math.max(1,this.stats.poolHits+this.stats.poolMisses),reuseRate:this.stats.materialsReused/Math.max(1,this.stats.materialsCreated+this.stats.materialsReused)}}}updateThemeColors(e){try{this.variantFactory&&this.variantFactory.updateThemeColors&&this.variantFactory.updateThemeColors(e),this.materialCache.clear();for(const t of this.activeMaterials)t&&t.updateColors?t.updateColors(e):t.material&&t.material.color&&e.primary&&t.material.color.setStyle(e.primary);console.log("Theme colors updated:",e)}catch(t){console.error("Failed to update theme colors:",t)}}getPoolSizes(){const e={};for(const[t,i]of this.materialPool.entries())e[t]=i.length;return e}getMemoryUsage(){return{activeMaterials:this.activeMaterials.size,cachedMaterials:this.materialCache.size,pooledMaterials:Array.from(this.materialPool.values()).reduce((e,t)=>e+t.length,0),totalReferences:this.referenceCount.size}}updateConfig(e){this.config={...this.config,...e},e.cleanupInterval&&this.startCleanupTimer()}getVariantNames(){return this.variantFactory.getPresetNames()}addVariant(e,t){return this.variantFactory.addPreset(e,t)}removeVariant(e){return this.materialPool.has(e)&&(this.materialPool.get(e).forEach(i=>this.disposeMaterial(i)),this.materialPool.delete(e)),this.variantFactory.removePreset(e)}dispose(){try{console.log("Disposing MaterialManager..."),this.cleanupTimer&&(clearInterval(this.cleanupTimer),this.cleanupTimer=null);for(const e of this.activeMaterials)this.disposeMaterial(e);for(const e of this.materialPool.values())e.forEach(t=>this.disposeMaterial(t));for(const e of this.materialCache.values())this.disposeMaterial(e);this.variantFactory.dispose(),this.materialPool.clear(),this.activeMaterials.clear(),this.referenceCount.clear(),this.materialCache.clear(),console.log("MaterialManager disposed")}catch(e){console.error("MaterialManager disposal failed:",e)}}}class fg{constructor(e,t,i={}){this.characterSystem=e,this.materialManager=t,this.config={initialPoolSize:200,maxPoolSize:1e3,growthRate:50,maxActiveCharacters:500,enableAutoGrowth:!0,enableShrinking:!0,shrinkThreshold:.3,shrinkInterval:1e4,...i},this.activePool=[],this.inactivePool=[],this.allCharacters=[],this.stats={totalCreated:0,currentActive:0,currentInactive:0,totalCapacity:0,expansionEvents:0,shrinkEvents:0,spawnRequests:0,spawnFailures:0,despawnCount:0,reuseCount:0,memoryPeak:0},this.lastShrinkCheck=Date.now(),this.isInitialized=!1,this.initialize()}initialize(){try{return console.log(`Initializing CharacterPool with ${this.config.initialPoolSize} characters...`),this.expandPool(this.config.initialPoolSize),this.isInitialized=!0,this.updateStats(),console.log("CharacterPool initialized successfully"),console.log("Pool stats:",this.getPoolStats()),!0}catch(e){return console.error("Failed to initialize CharacterPool:",e),!1}}expandPool(e){try{const t=performance.now();for(let n=0;n<e;n++){const r=this.createCharacterObject();if(r)this.inactivePool.push(r),this.allCharacters.push(r),this.stats.totalCreated++;else{console.warn(`Failed to create character object ${n+1}/${e}`);break}if(this.allCharacters.length>=this.config.maxPoolSize){console.log(`Reached maximum pool size: ${this.config.maxPoolSize}`);break}}this.stats.expansionEvents++,this.updateStats();const i=performance.now()-t;return console.log(`Pool expanded by ${e} characters in ${i.toFixed(2)}ms`),!0}catch(t){return console.error("Pool expansion failed:",t),!1}}createCharacterObject(){try{return{mesh:null,geometry:null,material:null,isActive:!1,character:"",variant:"rain",position:new L,velocity:new L,age:0,maxAge:1e4,poolIndex:-1,lastUsed:Date.now(),reuseCount:0,reset:function(){this.isActive=!1,this.character="",this.variant="rain",this.position.set(0,0,0),this.velocity.set(0,0,0),this.age=0,this.maxAge=1e4,this.poolIndex=-1,this.lastUsed=Date.now(),this.reuseCount++}}}catch(e){return console.error("Failed to create character object:",e),null}}checkAndGrow(){if(!this.config.enableAutoGrowth)return;const e=this.getUtilization();if(e>.8&&this.inactivePool.length<10&&this.allCharacters.length<this.config.maxPoolSize){const i=Math.min(this.config.growthRate,this.config.maxPoolSize-this.allCharacters.length);console.log(`Auto-growing pool by ${i} characters (utilization: ${(e*100).toFixed(1)}%)`),this.expandPool(i)}}checkAndShrink(){if(!this.config.enableShrinking)return;const e=Date.now();if(e-this.lastShrinkCheck<this.config.shrinkInterval)return;if(this.lastShrinkCheck=e,this.getUtilization()<this.config.shrinkThreshold&&this.inactivePool.length>this.config.growthRate*2&&this.allCharacters.length>this.config.initialPoolSize){const n=Math.min(this.config.growthRate,this.inactivePool.length-this.config.growthRate,this.allCharacters.length-this.config.initialPoolSize);this.shrinkPool(n)}}shrinkPool(e){try{let t=0;for(let i=this.inactivePool.length-1;i>=0&&t<e;i--){const n=this.inactivePool[i];this.disposeCharacterObjects(n),this.inactivePool.splice(i,1);const r=this.allCharacters.indexOf(n);r!==-1&&this.allCharacters.splice(r,1),t++}this.stats.shrinkEvents++,this.updateStats(),console.log(`Pool shrunk by ${t} characters`)}catch(t){console.error("Pool shrinking failed:",t)}}updateStats(){this.stats.currentActive=this.activePool.length,this.stats.currentInactive=this.inactivePool.length,this.stats.totalCapacity=this.allCharacters.length,this.stats.memoryPeak=Math.max(this.stats.memoryPeak,this.stats.totalCapacity)}getUtilization(){return this.allCharacters.length===0?0:this.activePool.length/this.allCharacters.length}getPoolStats(){return this.updateStats(),{...this.stats,utilization:this.getUtilization(),efficiency:this.stats.reuseCount/Math.max(1,this.stats.totalCreated),avgReusePerCharacter:this.stats.reuseCount/Math.max(1,this.stats.totalCreated),poolHealth:this.getPoolHealth()}}getPoolHealth(){const e=this.getUtilization(),t=this.inactivePool.length>0,i=this.allCharacters.length<this.config.maxPoolSize;return e>.9&&!t?"critical":e>.8?"warning":e>.5&&i?"good":e<.3&&this.allCharacters.length>this.config.initialPoolSize?"oversized":"optimal"}validatePool(){const e=[],t=this.allCharacters.map((a,o)=>o),i=new Set(t);t.length!==i.size&&e.push("Duplicate character objects detected");const n=this.activePool.length+this.inactivePool.length;n!==this.allCharacters.length&&e.push(`Pool accounting mismatch: ${n} vs ${this.allCharacters.length}`);const r=this.inactivePool.filter(a=>a.mesh!==null).length;return r>0&&e.push(`${r} inactive characters still have mesh objects`),{isValid:e.length===0,issues:e,stats:this.getPoolStats()}}disposeCharacterObjects(e){try{e.geometry&&(e.geometry.dispose(),e.geometry=null),e.material&&this.materialManager&&(this.materialManager.returnMaterial(e.material,e.variant),e.material=null),e.mesh&&(e.mesh=null)}catch(t){console.error("Failed to dispose character objects:",t)}}spawn(e,t={}){try{if(this.stats.spawnRequests++,this.activePool.length>=this.config.maxActiveCharacters)return this.stats.spawnFailures++,null;let i=this.getInactiveCharacter();return i?this.initializeCharacterForSpawn(i,t)?this.createCharacterMesh(i)?(e.add(i.mesh),this.activePool.push(i),i.isActive=!0,this.updateStats(),this.checkAndGrow(),i):(this.returnToInactivePool(i),this.stats.spawnFailures++,null):(this.returnToInactivePool(i),this.stats.spawnFailures++,null):(this.stats.spawnFailures++,null)}catch(i){return console.error("Character spawn failed:",i),this.stats.spawnFailures++,null}}getInactiveCharacter(){return this.inactivePool.length>0?this.inactivePool.pop():this.config.enableAutoGrowth&&this.allCharacters.length<this.config.maxPoolSize?(this.expandPool(Math.min(this.config.growthRate,this.config.maxPoolSize-this.allCharacters.length)),this.inactivePool.length>0?this.inactivePool.pop():null):null}initializeCharacterForSpawn(e,t){try{return e.reset(),e.character=t.character||this.characterSystem.getRandomMatrixCharacter(),e.variant=t.variant||"rain",e.maxAge=t.maxAge||5e3+Math.random()*1e4,e.position.copy(t.position||new L(0,20,-50)),e.velocity.copy(t.velocity||new L(0,-5,10)),!0}catch(i){return console.error("Character initialization failed:",i),!1}}createCharacterMesh(e){try{return e.geometry=this.characterSystem.getCharacterGeometry(e.character),e.geometry?(e.material=this.materialManager.getMaterial(e.variant),e.material?(e.mesh=new gt(e.geometry,e.material.getMaterial()),e.mesh.position.copy(e.position),e.mesh.userData.characterData=e,!0):(console.warn(`Failed to get material for variant: ${e.variant}`),!1)):(console.warn(`Failed to get geometry for character: ${e.character}`),!1)}catch(t){return console.error("Character mesh creation failed:",t),!1}}update(e,t){try{const i=[];for(let n=0;n<this.activePool.length;n++){const r=this.activePool[n];r.age+=e,r.position.add(r.velocity.clone().multiplyScalar(e/1e3)),r.mesh&&r.mesh.position.copy(r.position),this.shouldDespawn(r)&&i.push(n)}for(let n=i.length-1;n>=0;n--){const r=i[n],a=this.activePool[r];this.despawn(a,t)}this.updateStats(),this.checkAndShrink()}catch(i){console.error("Character pool update failed:",i)}}shouldDespawn(e){return e.age>=e.maxAge||e.position.z>60||e.position.z<-100||e.position.y<-30||e.position.y>30}despawn(e,t){try{e.mesh&&t&&t.remove(e.mesh);const i=this.activePool.indexOf(e);i!==-1&&this.activePool.splice(i,1),this.cleanupCharacterMesh(e),e.reset(),this.returnToInactivePool(e),this.stats.despawnCount++,this.updateStats()}catch(i){console.error("Character despawn failed:",i)}}cleanupCharacterMesh(e){try{e.material&&this.materialManager&&(this.materialManager.returnMaterial(e.material,e.variant),e.material=null),e.geometry&&this.characterSystem&&(this.characterSystem.returnGeometry(e.geometry,e.character),e.geometry=null),e.mesh&&(e.mesh.userData.characterData=null,e.mesh=null)}catch(t){console.error("Character mesh cleanup failed:",t)}}returnToInactivePool(e){e.isActive=!1,this.inactivePool.push(e),this.stats.reuseCount++}spawnBatch(e,t,i={}){const n=[];for(let r=0;r<t;r++){const a=this.spawn(e,i);if(a)n.push(a);else break}return n}despawnAll(e){try{const t=[...this.activePool];for(const i of t)this.despawn(i,e);console.log(`Despawned ${t.length} characters`)}catch(t){console.error("Despawn all failed:",t)}}getActiveCharacters(){return[...this.activePool]}getActiveCharacterCount(){return this.activePool.length}getCharacterByMesh(e){return e.userData.characterData||null}updateConfig(e){const t={...this.config};if(this.config={...this.config,...e},console.log("Pool configuration updated:",{old:t,new:this.config}),e.maxPoolSize&&e.maxPoolSize<this.allCharacters.length){const i=this.allCharacters.length-e.maxPoolSize;this.shrinkPool(i)}}getConfig(){return{...this.config}}dispose(){try{console.log("Disposing CharacterPool...");for(const e of this.allCharacters)this.disposeCharacterObjects(e);this.activePool.length=0,this.inactivePool.length=0,this.allCharacters.length=0,this.stats={totalCreated:0,currentActive:0,currentInactive:0,totalCapacity:0,expansionEvents:0,shrinkEvents:0,spawnRequests:0,spawnFailures:0,despawnCount:0,reuseCount:0,memoryPeak:0},this.isInitialized=!1,console.log("CharacterPool disposed")}catch(e){console.error("CharacterPool disposal failed:",e)}}}class mg{constructor(e,t={}){this.characterPool=e,this.config={baseSpawnRate:5,maxSpawnRate:20,minSpawnRate:1,targetDensity:100,maxDensity:200,densityThreshold:.8,spawnArea:{xMin:-20,xMax:20,yMin:-15,yMax:15,zPosition:-60},velocity:{zMin:8,zMax:15,yMin:-2,yMax:1,xMin:-1,xMax:1},spawnJitter:.3,burstMode:!1,burstSize:10,burstInterval:2e3,enablePerformanceThrottling:!0,targetFPS:55,minFPS:30,...t},this.lastSpawnTime=0,this.spawnAccumulator=0,this.nextSpawnDelay=this.calculateSpawnDelay(),this.currentSpawnRate=this.config.baseSpawnRate,this.lastBurstTime=0,this.burstCharactersSpawned=0,this.inBurstMode=!1,this.performanceHistory=[],this.lastPerformanceCheck=Date.now(),this.stats={totalSpawned:0,spawnRequests:0,spawnFailures:0,densityAdjustments:0,performanceThrottles:0,averageSpawnRate:0,burstCount:0},console.log("SpawnController initialized")}update(e,t,i=null){try{const n=Date.now();i&&this.updatePerformanceTracking(i),this.adjustSpawnRate(),this.config.burstMode?this.updateBurstMode(n,t):this.updateContinuousSpawning(e,t),this.updateStats()}catch(n){console.error("SpawnController update failed:",n)}}updateContinuousSpawning(e,t){this.spawnAccumulator+=e,this.spawnAccumulator>=this.nextSpawnDelay&&(this.attemptSpawn(t)?(this.stats.totalSpawned++,this.stats.spawnRequests++,this.nextSpawnDelay=this.calculateSpawnDelay(),this.spawnAccumulator=0):(this.stats.spawnFailures++,this.spawnAccumulator=Math.max(0,this.spawnAccumulator-e*.5)))}updateBurstMode(e,t){!this.inBurstMode&&e-this.lastBurstTime>=this.config.burstInterval&&this.startBurst(),this.inBurstMode&&this.continueBurst(t)}startBurst(){this.inBurstMode=!0,this.burstCharactersSpawned=0,this.stats.burstCount++,console.log(`Starting spawn burst (${this.config.burstSize} characters)`)}continueBurst(e){this.burstCharactersSpawned<this.config.burstSize?this.attemptSpawn(e)?(this.burstCharactersSpawned++,this.stats.totalSpawned++,this.stats.spawnRequests++):this.stats.spawnFailures++:(this.inBurstMode=!1,this.lastBurstTime=Date.now())}attemptSpawn(e){try{if(this.characterPool.getActiveCharacterCount()>=this.config.maxDensity)return!1;const i=this.generateSpawnConfig();return this.characterPool.spawn(e,i)!==null}catch(t){return console.error("Spawn attempt failed:",t),!1}}generateSpawnConfig(){return{position:this.generateSpawnPosition(),velocity:this.generateSpawnVelocity(),character:this.selectCharacter(),variant:this.selectVariant(),maxAge:this.generateLifespan()}}generateSpawnPosition(){const{xMin:e,xMax:t,yMin:i,yMax:n,zPosition:r}=this.config.spawnArea;return new L(e+Math.random()*(t-e),i+Math.random()*(n-i),r+(Math.random()-.5)*10)}generateSpawnVelocity(){const e=this.config.velocity;return new L(e.xMin+Math.random()*(e.xMax-e.xMin),e.yMin+Math.random()*(e.yMax-e.yMin),e.zMin+Math.random()*(e.zMax-e.zMin))}selectCharacter(){return null}selectVariant(){const e=[{name:"rain",weight:70},{name:"foreground",weight:15},{name:"background",weight:10},{name:"highlight",weight:5}],t=e.reduce((n,r)=>n+r.weight,0);let i=Math.random()*t;for(const n of e)if(i-=n.weight,i<=0)return n.name;return"rain"}generateLifespan(){return 8e3+(Math.random()-.5)*4e3}adjustSpawnRate(){const t=this.characterPool.getActiveCharacterCount()/this.config.targetDensity;if(t>this.config.densityThreshold){const i=Math.max(.1,1-(t-this.config.densityThreshold)*2);this.currentSpawnRate=this.config.baseSpawnRate*i,this.stats.densityAdjustments++}else t<.5?this.currentSpawnRate=Math.min(this.config.maxSpawnRate,this.config.baseSpawnRate*1.5):this.currentSpawnRate=this.config.baseSpawnRate;this.config.enablePerformanceThrottling&&this.applyPerformanceThrottling(),this.currentSpawnRate=Math.max(this.config.minSpawnRate,Math.min(this.config.maxSpawnRate,this.currentSpawnRate))}applyPerformanceThrottling(){const e=this.getAveragePerformance();if(e<this.config.minFPS)this.currentSpawnRate*=.3,this.stats.performanceThrottles++;else if(e<this.config.targetFPS){const t=e/this.config.targetFPS;this.currentSpawnRate*=t,this.stats.performanceThrottles++}}calculateSpawnDelay(){if(this.currentSpawnRate<=0)return 1e3;const e=1e3/this.currentSpawnRate,t=e*this.config.spawnJitter,i=(Math.random()-.5)*t;return Math.max(50,e+i)}updatePerformanceTracking(e){const t=Date.now();this.performanceHistory.push({fps:e.fps||60,timestamp:t});const i=t-5e3;this.performanceHistory=this.performanceHistory.filter(n=>n.timestamp>i)}getAveragePerformance(){return this.performanceHistory.length===0?60:this.performanceHistory.reduce((t,i)=>t+i.fps,0)/this.performanceHistory.length}updateStats(){this.stats.spawnRequests>0&&(this.stats.averageSpawnRate=this.stats.totalSpawned/(Date.now()-this.lastSpawnTime)*1e3)}getStats(){return{...this.stats,currentSpawnRate:this.currentSpawnRate,currentDensity:this.characterPool.getActiveCharacterCount(),targetDensity:this.config.targetDensity,densityRatio:this.characterPool.getActiveCharacterCount()/this.config.targetDensity,performanceData:{averageFPS:this.getAveragePerformance(),performanceHistory:this.performanceHistory.length},nextSpawnIn:Math.max(0,this.nextSpawnDelay-this.spawnAccumulator),burstMode:{enabled:this.config.burstMode,active:this.inBurstMode,progress:this.config.burstMode?this.burstCharactersSpawned/this.config.burstSize:0}}}updateConfig(e){this.config={...this.config,...e},console.log("SpawnController configuration updated")}getConfig(){return{...this.config}}pause(){this.currentSpawnRate=0}resume(){this.currentSpawnRate=this.config.baseSpawnRate}enableBurstMode(e=10,t=2e3){this.config.burstMode=!0,this.config.burstSize=e,this.config.burstInterval=t,this.inBurstMode=!1}disableBurstMode(){this.config.burstMode=!1,this.inBurstMode=!1}triggerBurst(e,t=null){const i=t||this.config.burstSize;for(let n=0;n<i;n++)this.attemptSpawn(e);console.log(`Manual burst triggered: ${i} characters`)}dispose(){this.performanceHistory.length=0,console.log("SpawnController disposed")}}class Eo{constructor(e,t,i={}){this.characterSystem=e,this.materialManager=t,this.config={poolSize:300,maxActiveCharacters:200,spawnRate:8,targetDensity:150,velocity:{zMin:12,zMax:20,yMin:-3,yMax:0,xMin:-.5,xMax:.5},spawnArea:{xMin:-25,xMax:25,yMin:-20,yMax:20,zPosition:-80},enablePerformanceMonitoring:!0,targetFPS:55,...i},this.characterPool=null,this.spawnController=null,this.isInitialized=!1,this.isActive=!1,this.performanceTracker={frameCount:0,lastFPSCheck:Date.now(),currentFPS:60,averageFPS:60,fpsHistory:[]},this.stats={totalCharactersSpawned:0,totalCharactersDespawned:0,currentActiveCharacters:0,peakActiveCharacters:0,systemUptime:0,startTime:Date.now()},console.log("MatrixRainSystem created")}async initialize(){try{return console.log("Initializing MatrixRainSystem..."),this.characterSystem.isReady()||(console.log("Waiting for character system to initialize..."),await this.waitForCharacterSystem()),this.characterPool=new fg(this.characterSystem,this.materialManager,{initialPoolSize:this.config.poolSize,maxActiveCharacters:this.config.maxActiveCharacters,enableAutoGrowth:!0,enableShrinking:!0}),this.spawnController=new mg(this.characterPool,{baseSpawnRate:this.config.spawnRate,targetDensity:this.config.targetDensity,velocity:this.config.velocity,spawnArea:this.config.spawnArea,enablePerformanceThrottling:this.config.enablePerformanceMonitoring,targetFPS:this.config.targetFPS}),this.isInitialized=!0,this.stats.startTime=Date.now(),console.log("MatrixRainSystem initialized successfully"),console.log("System stats:",this.getSystemStats()),!0}catch(e){return console.error("Failed to initialize MatrixRainSystem:",e),!1}}async waitForCharacterSystem(){return new Promise(e=>{const t=setInterval(()=>{this.characterSystem.isReady()&&(clearInterval(t),e())},100)})}start(){return this.isInitialized?(this.isActive=!0,console.log("Matrix rain effect started"),!0):(console.warn("MatrixRainSystem not initialized"),!1)}stop(){this.isActive=!1,console.log("Matrix rain effect stopped")}pause(){this.spawnController&&this.spawnController.pause(),console.log("Matrix rain effect paused")}resume(){this.spawnController&&this.spawnController.resume(),console.log("Matrix rain effect resumed")}update(e,t){if(!(!this.isInitialized||!this.isActive))try{if(this.updatePerformanceTracking(),this.characterPool&&this.characterPool.update(e,t),this.spawnController){const i={fps:this.performanceTracker.currentFPS};this.spawnController.update(e,t,i)}this.updateSystemStats()}catch(i){console.error("MatrixRainSystem update failed:",i)}}updatePerformanceTracking(){if(!this.config.enablePerformanceMonitoring)return;this.performanceTracker.frameCount++;const e=Date.now(),t=e-this.performanceTracker.lastFPSCheck;if(t>=1e3){this.performanceTracker.currentFPS=this.performanceTracker.frameCount*1e3/t,this.performanceTracker.fpsHistory.push(this.performanceTracker.currentFPS),this.performanceTracker.fpsHistory.length>10&&this.performanceTracker.fpsHistory.shift();const i=this.performanceTracker.fpsHistory.reduce((n,r)=>n+r,0);this.performanceTracker.averageFPS=i/this.performanceTracker.fpsHistory.length,this.performanceTracker.frameCount=0,this.performanceTracker.lastFPSCheck=e}}updateSystemStats(){this.characterPool&&(this.stats.currentActiveCharacters=this.characterPool.getActiveCharacterCount(),this.stats.peakActiveCharacters=Math.max(this.stats.peakActiveCharacters,this.stats.currentActiveCharacters)),this.stats.systemUptime=Date.now()-this.stats.startTime}updateConfig(e){this.config={...this.config,...e},this.spawnController&&e.spawnRate&&this.spawnController.updateConfig({baseSpawnRate:e.spawnRate}),this.characterPool&&e.maxActiveCharacters&&this.characterPool.updateConfig({maxActiveCharacters:e.maxActiveCharacters}),console.log("MatrixRainSystem configuration updated")}setSpawnRate(e){this.updateConfig({spawnRate:e})}setTargetDensity(e){this.updateConfig({targetDensity:e})}setBurstMode(e,t=15,i=3e3){this.spawnController&&(e?this.spawnController.enableBurstMode(t,i):this.spawnController.disableBurstMode())}triggerManualBurst(e=20){if(this.spawnController&&this.isActive){const t=this.characterPool.getActiveCharacters();if(t.length>0&&t[0].mesh&&t[0].mesh.parent){const i=t[0].mesh.parent;this.spawnController.triggerBurst(i,e)}}}getSystemStats(){const e=this.characterPool?this.characterPool.getPoolStats():null,t=this.spawnController?this.spawnController.getStats():null;return{system:{...this.stats,isInitialized:this.isInitialized,isActive:this.isActive,configuredSpawnRate:this.config.spawnRate,configuredTargetDensity:this.config.targetDensity},performance:{currentFPS:this.performanceTracker.currentFPS,averageFPS:this.performanceTracker.averageFPS,fpsHistory:[...this.performanceTracker.fpsHistory]},pool:e,spawn:t}}getActiveCharacters(){return this.characterPool?this.characterPool.getActiveCharacters():[]}getPerformanceInfo(){return{fps:this.performanceTracker.currentFPS,averageFPS:this.performanceTracker.averageFPS,systemHealth:this.getSystemHealth()}}getSystemHealth(){const e=this.performanceTracker.currentFPS,t=this.characterPool?this.characterPool.getPoolHealth():"unknown";return e<30?"critical":e<45||t==="critical"?"warning":e>=55&&t==="optimal"?"excellent":"good"}logStatus(){console.log("=== MatrixRainSystem Status ==="),console.log("System:",{initialized:this.isInitialized,active:this.isActive,health:this.getSystemHealth()}),this.characterPool&&console.log("Pool:",this.characterPool.getPoolStats()),this.spawnController&&console.log("Spawn:",this.spawnController.getStats()),console.log("Performance:",this.getPerformanceInfo())}despawnAllCharacters(){if(this.characterPool){const e=this.characterPool.getActiveCharacters(),t=e.length>0&&e[0].mesh?e[0].mesh.parent:null;t&&(this.characterPool.despawnAll(t),console.log("All Matrix characters despawned"))}}dispose(){try{console.log("Disposing MatrixRainSystem..."),this.stop(),this.characterPool&&(this.characterPool.dispose(),this.characterPool=null),this.spawnController&&(this.spawnController.dispose(),this.spawnController=null),this.performanceTracker.fpsHistory.length=0,this.isInitialized=!1,console.log("MatrixRainSystem disposed")}catch(e){console.error("MatrixRainSystem disposal failed:",e)}}}class pg{constructor(e,t,i={}){this.characterSystem=e,this.materialManager=t,this.frustumCuller=null,this.lodManager=null,this.inputManager=null,this.config={maxStreams:40,targetStreams:15,charactersPerStream:{min:8,max:12},characterSpacing:2.5,spawnArea:{xMin:-25,xMax:25,yMin:-20,yMax:20,zSpawn:-100},acceleration:{baseVelocity:.1,maxVelocity:15,exponentBase:2,scaleFactor:20,x:0,y:0},despawnZ:10,characterWeights:{katakana:.6,alphanumeric:.3,symbols:.1},characterCycling:{enabled:!0,minInterval:500,maxInterval:1500,cycleChance:.1},...i},this.streams=new Map,this.nextStreamId=1,this.scene=null,this.streamPool={active:new Map,inactive:[],maxPoolSize:50,maxActiveStreams:40,totalCreated:0,reuseCount:0},this.totalCharacters=0,this.isInitialized=!1,this.lastSortFrame=0,this.sortingEnabled=!0}async initialize(){try{return!this.characterSystem||!this.characterSystem.isReady()?(console.warn("Character system not ready for StreamManager"),!1):(this.isInitialized=!0,console.log("StreamManager initialized"),!0)}catch(e){return console.error("StreamManager initialization failed:",e),!1}}createStream(){if(!this.isInitialized)return console.warn("StreamManager not initialized"),null;if(this.streamPool.active.size>=this.streamPool.maxActiveStreams)return null;let e=this.getPooledStream();return e?(this.resetPooledStream(e),this.streamPool.reuseCount++):e=this.createNewStream(),e&&(this.streams.set(e.id,e),this.streamPool.active.set(e.id,e)),e}createNewStream(){const e=this.nextStreamId++,t=this.getRandomInRange(this.config.spawnArea.xMin,this.config.spawnArea.xMax),i=this.getRandomInRange(this.config.spawnArea.yMin,this.config.spawnArea.yMax),n=Math.floor(this.getRandomInRange(this.config.charactersPerStream.min,this.config.charactersPerStream.max+1)),r={id:e,position:{x:t,y:i,z:this.config.spawnArea.zSpawn},velocity:{x:this.config.acceleration.x,y:this.config.acceleration.y,z:this.config.acceleration.baseVelocity},characters:[],meshes:[],isActive:!0,createdAt:Date.now()};for(let a=0;a<n;a++){const o={index:a,position:{x:t,y:i+a*this.config.characterSpacing,z:this.config.spawnArea.zSpawn},character:this.getRandomMatrixCharacter(),mesh:null,lastCycleTime:Date.now(),nextCycleTime:Date.now()+this.getRandomCycleInterval()};r.characters.push(o)}return this.totalCharacters+=n,this.streamPool.totalCreated++,console.log(`Created new stream ${e} with ${n} characters at (${t.toFixed(1)}, ${i.toFixed(1)}, ${this.config.spawnArea.zSpawn})`),r}getPooledStream(){return this.streamPool.inactive.length===0?null:this.streamPool.inactive.pop()}resetPooledStream(e){const t=this.getRandomInRange(this.config.spawnArea.xMin,this.config.spawnArea.xMax),i=this.getRandomInRange(this.config.spawnArea.yMin,this.config.spawnArea.yMax);e.position.x=t,e.position.y=i,e.position.z=this.config.spawnArea.zSpawn,e.velocity.x=this.config.acceleration.x,e.velocity.y=this.config.acceleration.y,e.velocity.z=this.config.acceleration.baseVelocity,e.isActive=!0,e.createdAt=Date.now(),e.characters.forEach((n,r)=>{n.position.x=t,n.position.y=i+r*this.config.characterSpacing,n.position.z=this.config.spawnArea.zSpawn,n.lastCycleTime=Date.now(),n.nextCycleTime=Date.now()+this.getRandomCycleInterval()}),console.log(`Reused pooled stream ${e.id} at (${t.toFixed(1)}, ${i.toFixed(1)}, ${this.config.spawnArea.zSpawn})`)}destroyStream(e){const t=this.streams.get(e);return t?(this.streams.delete(e),this.streamPool.active.delete(e),t.meshes.forEach(i=>{i.parent&&i.parent.remove(i)}),t.isActive=!1,this.streamPool.inactive.length<this.streamPool.maxPoolSize?(this.streamPool.inactive.push(t),console.log(`Pooled stream ${e} for reuse (pool size: ${this.streamPool.inactive.length})`)):(this.actuallyDestroyStream(t),console.log(`Destroyed stream ${e} (pool full)`)),!0):!1}actuallyDestroyStream(e){e.meshes.forEach(t=>{t.parent&&t.parent.remove(t),t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(i=>i.dispose()):t.material.dispose())}),this.totalCharacters-=e.characters.length}setFrustumCuller(e){this.frustumCuller=e,console.log("StreamManager: Frustum culler set for stream-level culling")}setLODManager(e){this.lodManager=e,console.log("StreamManager: LOD manager set for detail optimization")}setInputManager(e){this.inputManager=e,console.log("StreamManager: Input manager set for mouse parallax integration")}calculateParallaxOffsets(e,t,i){if(!this.inputManager)return{x:0,y:0};const n=this.inputManager.getStreamOffsetMultipliers(),r=Math.max(Math.abs(this.config.spawnArea.xMax-this.config.spawnArea.xMin),Math.abs(this.config.spawnArea.yMax-this.config.spawnArea.yMin)),a=Math.max(.1,Math.min(1,(i+100)/110)),o=n.x*r*a,l=n.y*r*a;return{x:o,y:l,distanceFactor:a,debug:{multiplierX:n.x,multiplierY:n.y,viewportScale:r,maxOffset:n.maxOffset}}}calculateStreamBounds(e){if(!e||!e.characters||e.characters.length===0)return null;let t=1/0,i=1/0,n=1/0,r=-1/0,a=-1/0,o=-1/0;for(const h of e.characters){const c=h.position;t=Math.min(t,c.x),i=Math.min(i,c.y),n=Math.min(n,c.z),r=Math.max(r,c.x),a=Math.max(a,c.y),o=Math.max(o,c.z)}const l=2;return{min:{x:t-l,y:i-l,z:n-l},max:{x:r+l,y:a+l,z:o+l},center:{x:(t+r)/2,y:(i+a)/2,z:(n+o)/2}}}cullStreams(){if(!this.frustumCuller||!this.frustumCuller.config.enabled){for(const i of this.streams.values()){i.isVisibleInFrustum=!0;for(const n of i.characters)n.mesh&&(n.mesh.visible=!0)}return{visible:this.streams.size,culled:0}}let e=0,t=0;for(const i of this.streams.values()){const n=this.calculateStreamBounds(i);if(!n){i.isVisibleInFrustum=!0,e++;continue}const r=new L(n.center.x,n.center.y,n.center.z),a=this.frustumCuller.isPointInFrustum(r,5);if(i.isVisibleInFrustum=a,a){e++;for(const o of i.characters)o.mesh&&(o.mesh.visible=!0)}else{t++;for(const o of i.characters)o.mesh&&(o.mesh.visible=!1)}}return{visible:e,culled:t}}update(e,t){if(!this.isInitialized)return;t&&!this.scene&&(this.scene=t);const i=this.cullStreams();i.culled>0&&this.frameCounter%180===0&&console.log(`Frustum Culling: ${i.visible} visible, ${i.culled} culled streams`),this.frameCounter=(this.frameCounter||0)+1;const n=[];for(const[r,a]of this.streams){if(!a.isActive)continue;if(a.isVisibleInFrustum===!1){a.position.z>this.config.despawnZ&&n.push(r);continue}const o=this.calculateVelocity(a.position.z);a.position.z+=o*e,a.position.x+=a.velocity.x*e,a.position.y+=a.velocity.y*e,a.velocity.z=o,a.characters.forEach((l,h)=>{const c=a.position.x,u=a.position.y+h*this.config.characterSpacing,d=a.position.z,m=this.calculateParallaxOffsets(c,u,d);l.position.x=c+m.x,l.position.y=u+m.y,l.position.z=d;const g=this.calculateCharacterScale(l.position.z),v=this.calculateAlpha(l.position.z),p=this.calculateGlowIntensity(l.position.z),f=this.calculateColorTransition(l.position.z),C=this.calculateLODLevel(l.position.z),y=g*C.scaleFactor;l.lodLevel=C,this.updateCharacterCycling(l),l.mesh&&(l.mesh.position.set(l.position.x,l.position.y,l.position.z),l.mesh.scale.setScalar(y),l.mesh.material&&(l.mesh.material.opacity=v,l.mesh.material.transparent=!0,l.mesh.material.color=l.mesh.material.color||new Te,l.mesh.material.color.setHex(f.color),C.name==="low"?l.mesh.material.emissiveIntensity=Math.min(l.mesh.material.emissiveIntensity||0,.1*C.detailLevel):p>0?(l.mesh.material.emissive=l.mesh.material.emissive||new Te,l.mesh.material.emissive.setHex(f.color),l.mesh.material.emissiveIntensity=p*.3*C.detailLevel):l.mesh.material.emissiveIntensity&&(l.mesh.material.emissiveIntensity=0))),l.scale=y,l.alpha=v,l.glow=p,l.colorIntensity=f.intensity,l.lodName=C.name,l.lodDetail=C.detailLevel}),a.position.z>this.config.despawnZ&&n.push(r)}n.forEach(r=>{this.destroyStream(r)}),this.maintainStreamDensity(),this.applyDepthSorting()}addStreamToScene(e,t){return!e||!t?!1:(e.characters.forEach(i=>{try{const n=this.characterSystem.getCharacterGeometry(i.character);if(!n)return;const o=this.materialManager.getMaterial("rain").getMaterial().clone(),l=new gt(n,o);l.position.set(i.position.x,i.position.y,i.position.z);const h=this.calculateCharacterScale(i.position.z),c=this.calculateLODLevel(i.position.z),u=h*c.scaleFactor;l.scale.setScalar(u),i.scale=u,i.lodLevel=c;const d=this.calculateAlpha(i.position.z);l.material.opacity=d,l.material.transparent=!0,i.alpha=d;const m=this.calculateGlowIntensity(i.position.z),g=this.calculateColorTransition(i.position.z);l.material.color=new Te(g.color),m>0&&(l.material.emissive=new Te(g.color),l.material.emissiveIntensity=m*.3),i.glow=m,i.colorIntensity=g.intensity,t.add(l),i.mesh=l,e.meshes.push(l)}catch(n){console.error("Failed to create character mesh:",n)}}),!0)}getRandomMatrixCharacter(){if(this.characterSystem&&this.characterSystem.characterSetManager)try{return this.getWeightedMatrixCharacter()}catch(t){console.warn("Weighted character selection failed, using fallback:",t)}const e=["ア","カ","サ","タ","ナ","ハ","マ","ヤ","ラ","ワ","A","B","C","D","E","F","0","1","2","3","4","5","6","7","8","9"];return e[Math.floor(Math.random()*e.length)]}getRandomCycleInterval(){const{minInterval:e,maxInterval:t}=this.config.characterCycling;return e+Math.random()*(t-e)}updateCharacterCycling(e){if(!this.config.characterCycling.enabled)return;const t=Date.now();if(t>=e.nextCycleTime){const i=this.getRandomMatrixCharacter();i!==e.character&&(e.character=i,e.needsMeshUpdate=!0),e.lastCycleTime=t,e.nextCycleTime=t+this.getRandomCycleInterval()}}getWeightedMatrixCharacter(){const e=this.characterSystem.characterSetManager,t=Math.random(),i=this.config.characterWeights||{katakana:.6,alphanumeric:.3};let n=null;return t<i.katakana?n=this.tryGetCharacterFromSet(e,"katakana"):t<i.katakana+i.alphanumeric?n=this.tryGetCharacterFromSet(e,"alphanumeric"):n=this.tryGetCharacterFromSet(e,"symbols"),n||(n=this.tryGetCharacterFromSet(e,"katakana")||this.tryGetCharacterFromSet(e,"alphanumeric")||this.tryGetCharacterFromSet(e,"symbols")||"ア"),n}tryGetCharacterFromSet(e,t){try{const i=e.getCharacterSet(t);if(i&&i.length>0)return e.getRandomCharacter(t)}catch(i){console.warn(`Failed to get character from set "${t}":`,i)}return null}calculateCharacterScale(e,t=1){var l;const r=.1+(Math.max(-100,Math.min(10,e))+100)/110*1.9,a=((l=this.config.characterScaling)==null?void 0:l.multiplier)||1,o=t*r*a;return Math.max(.05,o)}calculateVelocity(e){const t=Math.max(-100,Math.min(10,e)),i=this.config.acceleration.baseVelocity*Math.pow(this.config.acceleration.exponentBase,(t+100)/this.config.acceleration.scaleFactor);return Math.min(i,this.config.acceleration.maxVelocity)}calculateLODLevel(e){const t=Math.max(-200,Math.min(10,e));let i;if(t>-80)i={name:"full",scaleFactor:1,detailLevel:1,renderComplexity:1,vertexReduction:0};else if(t>=-120){const n=(t+120)/40;i={name:"medium",scaleFactor:.7+n*.3,detailLevel:.6+n*.4,renderComplexity:.5+n*.5,vertexReduction:.3-n*.3}}else{const n=Math.max(0,Math.min(1,(t+200)/80));i={name:"low",scaleFactor:.4+n*.3,detailLevel:.2+n*.4,renderComplexity:.1+n*.4,vertexReduction:.8-n*.5}}return i}calculateAlpha(e){const t=Math.max(-100,Math.min(10,e)),i=Math.min(1,(t+100)/60);return Math.max(0,i)}calculateGlowIntensity(e){if(e<=-20)return 0;const i=(Math.max(-20,Math.min(10,e))+20)/30;return Math.max(0,Math.min(1,i))}calculateColorTransition(e){const i=(Math.max(-100,Math.min(10,e))+100)/110,n=.3+i*.7,r=i*.1,a=65280,o=Math.floor((a>>16)*n*(1-r)),l=Math.floor((a>>8&255)*n),h=Math.floor((a&255)*n*(1+r*.2));return{color:o<<16|l<<8|h,intensity:n,normalizedPosition:i}}applyDepthSorting(){if(!this.sortingEnabled||!this.scene||(this.lastSortFrame++,this.lastSortFrame<3))return;this.lastSortFrame=0;const e=[];for(const t of this.streams.values())for(const i of t.characters)i.mesh&&i.alpha!==void 0&&i.alpha>0&&e.push({mesh:i.mesh,zPosition:i.position.z,alpha:i.alpha});e.sort((t,i)=>t.zPosition-i.zPosition),e.forEach((t,i)=>{t.mesh.renderOrder=i})}getRandomInRange(e,t){return Math.random()*(t-e)+e}getActiveStreams(){return Array.from(this.streams.values()).filter(e=>e.isActive)}getActiveCharacterCount(){return this.totalCharacters}maintainStreamDensity(){const e=this.streams.size,t=Math.min(this.config.targetStreams,this.config.maxStreams);if(e<t){const i=t-e;for(let n=0;n<i;n++){const r=this.createStream();if(r&&this.scene)this.addStreamToScene(r,this.scene),console.log(`Auto-spawned stream ${r.id} to maintain density (${e+n+1}/${t})`);else break}}}createAndAddStreamToScene(e){const t=this.createStream();return t&&e&&this.addStreamToScene(t,e),t}getStats(){let e=1/0,t=-1/0,i=0,n=0,r=1/0,a=-1/0,o=0,l=0,h=1/0,c=-1/0,u=0,d=0,m={full:0,medium:0,low:0},g=0,v=0;for(const f of this.streams.values()){f.velocity&&f.velocity.z!==void 0&&(r=Math.min(r,f.velocity.z),a=Math.max(a,f.velocity.z),o+=f.velocity.z,l++);for(const C of f.characters)C.scale!==void 0&&(e=Math.min(e,C.scale),t=Math.max(t,C.scale),i+=C.scale,n++),C.alpha!==void 0&&(h=Math.min(h,C.alpha),c=Math.max(c,C.alpha),u+=C.alpha,d++),C.lodName!==void 0&&(m[C.lodName]=(m[C.lodName]||0)+1,v++),C.lodDetail!==void 0&&(g+=C.lodDetail)}i=n>0?i/n:0,o=l>0?o/l:0,u=d>0?u/d:0;const p=v>0?g/v:0;return{streamCount:this.streams.size,targetStreams:this.config.targetStreams,totalCharacters:this.totalCharacters,maxStreams:this.config.maxStreams,isInitialized:this.isInitialized,frustumCulling:{enabled:this.frustumCuller?this.frustumCuller.config.enabled:!1,visibleStreams:Array.from(this.streams.values()).filter(f=>f.isVisibleInFrustum!==!1).length,culledStreams:Array.from(this.streams.values()).filter(f=>f.isVisibleInFrustum===!1).length,cullingRatio:this.streams.size>0?(Array.from(this.streams.values()).filter(f=>f.isVisibleInFrustum===!1).length/this.streams.size*100).toFixed(1):0},scaling:{minScale:e===1/0?0:e,maxScale:t===-1/0?0:t,avgScale:i},velocity:{minVelocity:r===1/0?0:r,maxVelocity:a===-1/0?0:a,avgVelocity:o,accelerationEnabled:!0},alpha:{minAlpha:h===1/0?0:h,maxAlpha:c===-1/0?0:c,avgAlpha:u,alphaBlendingEnabled:!0},pool:{activeStreams:this.streamPool.active.size,inactiveStreams:this.streamPool.inactive.length,totalCreated:this.streamPool.totalCreated,reuseCount:this.streamPool.reuseCount,poolEfficiency:this.streamPool.totalCreated>0?(this.streamPool.reuseCount/this.streamPool.totalCreated*100).toFixed(1):0,maxPoolSize:this.streamPool.maxPoolSize,maxActiveStreams:this.streamPool.maxActiveStreams},lod:{enabled:this.lodManager?this.lodManager.config.enabled:!0,lodCounts:m,totalCharacters:v,avgDetailLevel:p.toFixed(2),distribution:{full:v>0?((m.full||0)/v*100).toFixed(1)+"%":"0%",medium:v>0?((m.medium||0)/v*100).toFixed(1)+"%":"0%",low:v>0?((m.low||0)/v*100).toFixed(1)+"%":"0%"},performanceGain:v>0?((1-p)*100).toFixed(1)+"%":"0%"}}}removeStream(e){return this.streams.has(e)?this.destroyStream(e):!1}reduceStreams(e){if(e<=0)return 0;const i=Array.from(this.streams.values()).filter(r=>r.isActive).slice(-e);let n=0;for(const r of i)this.removeStream(r.id)&&n++;return console.log(`StreamManager: Reduced ${n} streams for performance`),n}limitCharacters(e){if(this.totalCharacters<=e)return;const t=this.totalCharacters-e;let i=0;const n=Array.from(this.streams.values());for(const r of n){if(i>=t)break;const a=r.characters.length;i+a<=t&&this.removeStream(r.id)&&(i+=a)}if(i<t){const r=t-i,a=Array.from(this.streams.values());for(const o of a){if(i>=t)break;const l=Math.min(r-i,Math.max(0,o.characters.length-this.config.charactersPerStream.min));if(l>0){const h=o.characters.splice(-l,l);for(const c of h)c.mesh&&this.scene&&this.scene.remove(c.mesh);i+=h.length}}}return this.updateTotalCharacterCount(),console.log(`StreamManager: Limited characters to ${e} (removed ${i})`),i}setTargetStreams(e){const t=this.config.targetStreams;if(this.config.targetStreams=Math.max(1,Math.min(e,this.config.maxStreams)),console.log(`StreamManager: Target streams updated from ${t} to ${this.config.targetStreams}`),this.streams.size>this.config.targetStreams){const i=this.streams.size-this.config.targetStreams;this.reduceStreams(i)}}updateTotalCharacterCount(){let e=0;for(const t of this.streams.values())e+=t.characters.length;return this.totalCharacters=e,e}}class gg{constructor(e){this.matrixField=e,this.sceneManager=e.sceneManager,this.matrixRainSystem=e.matrixRainSystem,this.materialManager=e.materialManager,this.isVisible=!1,this.isDragging=!1,this.dragOffset={x:0,y:0},this.panel=null,this.toggleButton=null,this.header=null,this.config={performance:{targetFPS:60,adaptiveQuality:!0,showStats:!0},rain:{speed:1,density:120,spawnRate:10,characterSet:"matrix"},streams:{density:25,intensity:1,accelerationStrength:1,characterScaling:1},effects:{postProcessing:!0,bloom:!0,depthOfField:!0,bloomStrength:1.5,bloomRadius:.4,bloomThreshold:.85,depthFocus:50,depthAperture:.025,depthMaxBlur:.01},theme:{name:"classic",primaryColor:"#00ff00",secondaryColor:"#0a8a0a",backgroundColor:"#000000",glowIntensity:1},animation:{rotationSpeed:1,movementSpeed:1,characterRotation:!0},input:{mouseEnabled:!0,mouseSensitivity:.5,mouseInvertX:!1,mouseInvertY:!1,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.3}},this.presets={gentleRain:{name:"Gentle Rain",streams:{density:20,intensity:.7,accelerationStrength:.8,characterScaling:1},rain:{speed:1,density:120,spawnRate:10},effects:{bloomStrength:1.5,bloomRadius:.4},theme:{primaryColor:"#00ff00",secondaryColor:"#0a8a0a"},animation:{rotationSpeed:1,movementSpeed:1},input:{mouseEnabled:!0,mouseSensitivity:.5,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.3}},matrixStorm:{name:"Matrix Storm",streams:{density:40,intensity:2.5,accelerationStrength:1,characterScaling:1.2},rain:{speed:2,density:80,spawnRate:15},effects:{bloomStrength:2,bloomRadius:.3},theme:{primaryColor:"#00ff00",secondaryColor:"#0a8a0a"},animation:{rotationSpeed:1.5,movementSpeed:1.5},input:{mouseEnabled:!0,mouseSensitivity:.7,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.4}},starfieldWarp:{name:"Starfield Warp",streams:{density:25,intensity:1,accelerationStrength:2,characterScaling:.8},rain:{speed:.5,density:60,spawnRate:5},effects:{bloomStrength:.8,bloomRadius:.6},theme:{primaryColor:"#00cc88",secondaryColor:"#088855"},animation:{rotationSpeed:.5,movementSpeed:.5},input:{mouseEnabled:!0,mouseSensitivity:.3,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.2}},intense:{name:"Intense Mode",streams:{density:35,intensity:1.8,accelerationStrength:1.5,characterScaling:1.3},rain:{speed:1.5,density:200,spawnRate:20},effects:{bloomStrength:2.5,bloomRadius:.2},theme:{primaryColor:"#00ff44",secondaryColor:"#00aa22"},animation:{rotationSpeed:2,movementSpeed:1.8},input:{mouseEnabled:!0,mouseSensitivity:.8,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.5}},blue:{name:"Blue Matrix",streams:{density:25,intensity:1,accelerationStrength:1,characterScaling:1},rain:{speed:1,density:120,spawnRate:10},effects:{bloomStrength:1.8,bloomRadius:.4},theme:{primaryColor:"#0088ff",secondaryColor:"#004488"},animation:{rotationSpeed:1,movementSpeed:1},input:{mouseEnabled:!0,mouseSensitivity:.5,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.3}},red:{name:"Red Alert",streams:{density:30,intensity:1.2,accelerationStrength:1.2,characterScaling:1.1},rain:{speed:1.2,density:150,spawnRate:12},effects:{bloomStrength:2,bloomRadius:.3},theme:{primaryColor:"#ff0044",secondaryColor:"#aa0022"},animation:{rotationSpeed:1.3,movementSpeed:1.2},input:{mouseEnabled:!0,mouseSensitivity:.6,keyboardEnabled:!0,touchEnabled:!0,touchSensitivity:.4}}},this.transitions={active:new Map,duration:300},this.initialize()}initialize(){this.createPanelStructure(),this.createStyles(),this.setupEventListeners(),this.loadSavedConfig(),this.refreshAllControls(),console.log("ConfigurationPanel initialized"),console.log("Available presets:",Object.keys(this.presets))}smoothTransition(e,t,i,n,r=this.transitions.duration){this.transitions.active.has(e)&&cancelAnimationFrame(this.transitions.active.get(e).animationId);const a=performance.now(),o=h=>{const c=h-a,u=Math.min(c/r,1),d=1-Math.pow(1-u,3),m=t+(i-t)*d;if(n(m),u<1){const g=requestAnimationFrame(o);this.transitions.active.set(e,{animationId:g,progress:u})}else this.transitions.active.delete(e),n(i)},l=requestAnimationFrame(o);this.transitions.active.set(e,{animationId:l,progress:0})}updateStreamSystemSmooth(e,t){var r;const i=(r=this.sceneManager)==null?void 0:r.getStreamManager();if(!i)return;const n=`streams.${e}`;switch(e){case"density":if(i.config){const o=i.config.maxStreams||25;this.smoothTransition(n,o,t,l=>{i.config.maxStreams=Math.round(l)})}break;case"intensity":if(i.config){const o=i.config.targetStreams||15,h=Math.round(15*t);this.smoothTransition(n,o,h,c=>{i.config.targetStreams=Math.round(c)})}break;case"accelerationStrength":if(i.config&&i.config.acceleration){const h=i.config.acceleration.baseVelocity||.1,c=i.config.acceleration.maxVelocity||15,u=.1*t,d=15*t;this.smoothTransition(`${n}.base`,h,u,m=>{i.config.acceleration.baseVelocity=m}),this.smoothTransition(`${n}.max`,c,d,m=>{i.config.acceleration.maxVelocity=m})}break;case"characterScaling":i.config.characterScaling||(i.config.characterScaling={});const a=i.config.characterScaling.multiplier||1;this.smoothTransition(n,a,t,o=>{i.config.characterScaling.multiplier=o});break;default:console.warn(`Unknown stream system property: ${e}`)}}createStyles(){const e=document.createElement("style");e.textContent=`
            /* Configuration Panel Styles */
            .matrix-config-panel {
                position: fixed;
                top: 20px;
                right: -380px;
                width: 360px;
                max-height: calc(100vh - 40px);
                background: linear-gradient(145deg, rgba(0, 20, 0, 0.95), rgba(0, 40, 0, 0.92));
                border: 1px solid #00ff00;
                border-radius: 10px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 255, 0, 0.2), inset 0 1px 0 rgba(0, 255, 0, 0.3);
                font-family: 'Courier New', monospace;
                color: #00ff00;
                font-size: 12px;
                z-index: 1000;
                transition: right 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
                overflow: hidden;
                user-select: none;
            }
            
            .matrix-config-panel.visible {
                right: 20px;
            }
            
            .matrix-config-header {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 150, 0, 0.1));
                border-bottom: 1px solid #00aa00;
                padding: 12px 16px;
                cursor: move;
                display: flex;
                justify-content: space-between;
                align-items: center;
                user-select: none;
            }
            
            .matrix-config-title {
                font-weight: bold;
                font-size: 14px;
                text-shadow: 0 0 5px #00ff00;
            }
            
            .matrix-config-close {
                background: none;
                border: 1px solid #00aa00;
                color: #00ff00;
                width: 24px;
                height: 24px;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                font-size: 16px;
                line-height: 1;
                transition: all 0.2s;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .matrix-config-close:hover {
                background: rgba(0, 255, 0, 0.1);
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-config-content {
                padding: 16px;
                max-height: calc(100vh - 120px);
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: #00aa00 transparent;
            }
            
            .matrix-config-content::-webkit-scrollbar {
                width: 6px;
            }
            
            .matrix-config-content::-webkit-scrollbar-track {
                background: rgba(0, 0, 0, 0.3);
                border-radius: 3px;
            }
            
            .matrix-config-content::-webkit-scrollbar-thumb {
                background: #00aa00;
                border-radius: 3px;
            }
            
            .matrix-config-content::-webkit-scrollbar-thumb:hover {
                background: #00ff00;
            }
            
            .matrix-config-section {
                margin-bottom: 20px;
                border: 1px solid rgba(0, 170, 0, 0.3);
                border-radius: 6px;
                padding: 12px;
                background: rgba(0, 0, 0, 0.2);
            }
            
            .matrix-config-section-title {
                font-size: 13px;
                font-weight: bold;
                margin-bottom: 10px;
                color: #44ff44;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                border-bottom: 1px solid rgba(0, 170, 0, 0.3);
                padding-bottom: 4px;
            }
            
            .matrix-control-group {
                margin-bottom: 12px;
            }
            
            .matrix-control-label {
                display: block;
                margin-bottom: 4px;
                font-size: 11px;
                color: #88ff88;
            }
            
            .matrix-control-input {
                width: 100%;
                background: rgba(0, 0, 0, 0.5);
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                transition: all 0.2s;
            }
            
            .matrix-control-input:focus {
                outline: none;
                border-color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.3);
                background: rgba(0, 20, 0, 0.5);
            }
            
            .matrix-control-range {
                -webkit-appearance: none;
                width: 100%;
                height: 4px;
                border-radius: 2px;
                background: rgba(0, 0, 0, 0.5);
                outline: none;
                border: 1px solid #00aa00;
            }
            
            .matrix-control-range::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #00ff00;
                cursor: pointer;
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
                transition: all 0.2s;
            }
            
            .matrix-control-range::-webkit-slider-thumb:hover {
                transform: scale(1.2);
                box-shadow: 0 0 15px rgba(0, 255, 0, 0.8);
            }
            
            .matrix-control-range::-moz-range-thumb {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #00ff00;
                cursor: pointer;
                border: none;
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
            }
            
            .matrix-control-select {
                width: 100%;
                background: rgba(0, 0, 0, 0.5);
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                cursor: pointer;
            }
            
            .matrix-control-select:focus {
                outline: none;
                border-color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-control-select option {
                background: #001100;
                color: #00ff00;
                padding: 4px;
            }
            
            .matrix-control-button {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 170, 0, 0.1));
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 8px 12px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                cursor: pointer;
                transition: all 0.2s;
                width: 100%;
                margin-bottom: 6px;
            }
            
            .matrix-control-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.2), rgba(0, 170, 0, 0.2));
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-control-button:active {
                transform: scale(0.98);
            }
            
            .matrix-control-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.3), rgba(0, 170, 0, 0.3));
                border-color: #00ff00;
                box-shadow: 0 0 15px rgba(0, 255, 0, 0.4);
            }
            
            .matrix-preset-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 6px;
            }
            
            .matrix-preset-button {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.05), rgba(0, 170, 0, 0.05));
                border: 1px solid #006600;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00cc00;
                font-family: inherit;
                font-size: 10px;
                cursor: pointer;
                transition: all 0.2s;
                text-align: center;
            }
            
            .matrix-preset-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.15), rgba(0, 170, 0, 0.15));
                border-color: #00aa00;
                color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.2);
            }
            
            .matrix-preset-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.25), rgba(0, 170, 0, 0.25));
                border-color: #00ff00;
                color: #00ff00;
                box-shadow: 0 0 12px rgba(0, 255, 0, 0.4);
            }
            
            .matrix-value-display {
                display: inline-block;
                float: right;
                color: #66ff66;
                font-size: 10px;
                font-weight: bold;
            }
            
            .matrix-control-checkbox {
                width: 16px;
                height: 16px;
                margin-right: 8px;
                vertical-align: middle;
            }
            
            .matrix-control-row {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 8px;
            }
            
            .matrix-control-row label {
                flex: 1;
                margin: 0;
            }
            
            .matrix-toggle-button {
                position: fixed;
                top: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 170, 0, 0.1));
                border: 2px solid #00aa00;
                border-radius: 50%;
                color: #00ff00;
                font-family: inherit;
                font-size: 20px;
                cursor: pointer;
                z-index: 1001;
                transition: all 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                backdrop-filter: blur(5px);
                box-shadow: 0 4px 15px rgba(0, 255, 0, 0.2);
            }
            
            .matrix-toggle-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.2), rgba(0, 170, 0, 0.2));
                border-color: #00ff00;
                box-shadow: 0 6px 25px rgba(0, 255, 0, 0.4);
                transform: scale(1.05);
            }
            
            .matrix-toggle-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.3), rgba(0, 170, 0, 0.3));
                border-color: #44ff44;
                box-shadow: 0 8px 30px rgba(0, 255, 0, 0.6);
            }
            
            /* Responsive Design */
            @media (max-width: 768px) {
                .matrix-config-panel {
                    right: -100vw;
                    width: calc(100vw - 40px);
                    max-width: 380px;
                }
                
                .matrix-config-panel.visible {
                    right: 20px;
                }
                
                .matrix-preset-grid {
                    grid-template-columns: 1fr;
                }
                
                .matrix-toggle-button {
                    width: 45px;
                    height: 45px;
                    font-size: 18px;
                }
            }
            
            @media (max-height: 600px) {
                .matrix-config-panel {
                    top: 10px;
                    max-height: calc(100vh - 20px);
                }
                
                .matrix-config-content {
                    max-height: calc(100vh - 80px);
                }
                
                .matrix-toggle-button {
                    top: 10px;
                }
            }
            
            /* Performance indicators */
            .matrix-perf-indicator {
                display: inline-block;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                margin-left: 6px;
                animation: pulse 1s infinite;
            }
            
            .matrix-perf-indicator.good {
                background: #00ff00;
            }
            
            .matrix-perf-indicator.warning {
                background: #ffaa00;
            }
            
            .matrix-perf-indicator.critical {
                background: #ff0000;
            }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            /* Input Control Groups */
            .matrix-config-group {
                margin-bottom: 15px;
                padding: 10px;
                background: rgba(0, 255, 0, 0.05);
                border: 1px solid rgba(0, 255, 0, 0.2);
                border-radius: 4px;
            }
            
            .matrix-config-group-title {
                font-size: 12px;
                font-weight: bold;
                color: #00ff88;
                margin-bottom: 8px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .matrix-config-info {
                font-size: 10px;
                color: #88ff88;
                margin-top: 8px;
                padding: 8px;
                background: rgba(0, 255, 0, 0.1);
                border-radius: 3px;
                line-height: 1.4;
            }
            
            .matrix-config-info div {
                margin: 2px 0;
            }
        `,document.head.appendChild(e)}createPanelStructure(){this.toggleButton=document.createElement("button"),this.toggleButton.className="matrix-toggle-button",this.toggleButton.innerHTML="⚙",this.toggleButton.title="Configuration Panel (C)",this.panel=document.createElement("div"),this.panel.className="matrix-config-panel",this.header=document.createElement("div"),this.header.className="matrix-config-header";const e=document.createElement("div");e.className="matrix-config-title",e.textContent="Matrix Configuration";const t=document.createElement("button");t.className="matrix-config-close",t.innerHTML="×",t.title="Close Panel",this.header.appendChild(e),this.header.appendChild(t);const i=document.createElement("div");i.className="matrix-config-content",i.appendChild(this.createPerformanceSection()),i.appendChild(this.createRainSection()),i.appendChild(this.createStreamSection()),i.appendChild(this.createEffectsSection()),i.appendChild(this.createThemeSection()),i.appendChild(this.createAnimationSection()),i.appendChild(this.createInputSection()),i.appendChild(this.createPresetSection()),this.panel.appendChild(this.header),this.panel.appendChild(i),document.body.appendChild(this.toggleButton),document.body.appendChild(this.panel),t.addEventListener("click",()=>this.hide())}createPerformanceSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");return t.className="matrix-config-section-title",t.innerHTML='Performance <span class="matrix-perf-indicator good" id="perf-indicator"></span>',e.appendChild(t),e.appendChild(this.createCheckbox("Show Statistics","performance.showStats")),e.appendChild(this.createCheckbox("Adaptive Quality","performance.adaptiveQuality")),e.appendChild(this.createSlider("Target FPS","performance.targetFPS",30,120,1)),e}createRainSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");return t.className="matrix-config-section-title",t.textContent="Matrix Rain",e.appendChild(t),e.appendChild(this.createSlider("Speed","rain.speed",.1,3,.1)),e.appendChild(this.createSlider("Density","rain.density",20,300,10)),e.appendChild(this.createSlider("Spawn Rate","rain.spawnRate",1,30,1)),e.appendChild(this.createSelect("Character Set","rain.characterSet",{matrix:"Matrix Mix",katakana:"Katakana Only",numbers:"Numbers Only",latin:"Latin Only",symbols:"Symbols Only",all:"All Characters"})),e}createStreamSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");t.className="matrix-config-section-title",t.textContent="Stream & Starfield (Task 8)",e.appendChild(t),e.appendChild(this.createSlider("Stream Density","streams.density",10,50,1)),e.appendChild(this.createSlider("Rain Intensity","streams.intensity",.5,3,.1)),e.appendChild(this.createSlider("Acceleration Strength","streams.accelerationStrength",.5,2,.1)),e.appendChild(this.createSlider("Character Scaling","streams.characterScaling",.5,1.5,.1));const i=document.createElement("div");return i.className="matrix-config-info",i.innerHTML=`
            <div><strong>Stream Controls:</strong></div>
            <div>• Stream Density: Number of active streams (10-50)</div>
            <div>• Rain Intensity: Spawn rate multiplier (0.5x-3x)</div>
            <div>• Acceleration: Starfield speed effect (0.5x-2x)</div>
            <div>• Character Scaling: Size multiplier (0.5x-1.5x)</div>
        `,e.appendChild(i),e}createEffectsSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");return t.className="matrix-config-section-title",t.textContent="Visual Effects",e.appendChild(t),e.appendChild(this.createCheckbox("Post-Processing","effects.postProcessing")),e.appendChild(this.createCheckbox("Bloom Glow","effects.bloom")),e.appendChild(this.createCheckbox("Depth of Field","effects.depthOfField")),e.appendChild(this.createSlider("Bloom Strength","effects.bloomStrength",0,3,.1)),e.appendChild(this.createSlider("Bloom Radius","effects.bloomRadius",0,1,.05)),e.appendChild(this.createSlider("Bloom Threshold","effects.bloomThreshold",0,1,.05)),e.appendChild(this.createSlider("Focus Distance","effects.depthFocus",1,100,1)),e.appendChild(this.createSlider("Aperture","effects.depthAperture",.001,.1,.001)),e.appendChild(this.createSlider("Max Blur","effects.depthMaxBlur",.001,.05,.001)),e}createThemeSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");return t.className="matrix-config-section-title",t.textContent="Color Theme",e.appendChild(t),e.appendChild(this.createColorPicker("Primary Color","theme.primaryColor")),e.appendChild(this.createColorPicker("Secondary Color","theme.secondaryColor")),e.appendChild(this.createSlider("Glow Intensity","theme.glowIntensity",0,2,.1)),e}createAnimationSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");return t.className="matrix-config-section-title",t.textContent="Animation",e.appendChild(t),e.appendChild(this.createSlider("Rotation Speed","animation.rotationSpeed",0,3,.1)),e.appendChild(this.createSlider("Movement Speed","animation.movementSpeed",0,3,.1)),e.appendChild(this.createCheckbox("Character Rotation","animation.characterRotation")),e}createInputSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");t.className="matrix-config-section-title",t.textContent="Input Controls",e.appendChild(t);const i=document.createElement("div");i.className="matrix-config-group";const n=document.createElement("div");n.className="matrix-config-group-title",n.textContent="Mouse Parallax",i.appendChild(n),i.appendChild(this.createCheckbox("Enable Mouse Control","input.mouseEnabled")),i.appendChild(this.createSlider("Mouse Sensitivity","input.mouseSensitivity",.1,2,.1)),i.appendChild(this.createCheckbox("Invert X-Axis","input.mouseInvertX")),i.appendChild(this.createCheckbox("Invert Y-Axis","input.mouseInvertY")),e.appendChild(i);const r=document.createElement("div");r.className="matrix-config-group";const a=document.createElement("div");a.className="matrix-config-group-title",a.textContent="Keyboard Shortcuts",r.appendChild(a),r.appendChild(this.createCheckbox("Enable Keyboard Control","input.keyboardEnabled"));const o=document.createElement("div");o.className="matrix-config-info",o.innerHTML=`
            <div>• Space: Pause/Resume</div>
            <div>• R: Reset Camera</div>
            <div>• F: Toggle Fullscreen</div>
        `,r.appendChild(o),e.appendChild(r);const l=document.createElement("div");l.className="matrix-config-group";const h=document.createElement("div");return h.className="matrix-config-group-title",h.textContent="Touch Controls",l.appendChild(h),l.appendChild(this.createCheckbox("Enable Touch Control","input.touchEnabled")),l.appendChild(this.createSlider("Touch Sensitivity","input.touchSensitivity",.1,1,.1)),e.appendChild(l),e}createPresetSection(){const e=document.createElement("div");e.className="matrix-config-section";const t=document.createElement("div");t.className="matrix-config-section-title",t.innerHTML='Performance Presets <span class="matrix-preset-current" id="current-preset">Auto</span>',e.appendChild(t);const i=document.createElement("div");i.className="matrix-preset-info",i.style.cssText=`
            margin-bottom: 12px;
            padding: 8px;
            background: rgba(0, 255, 0, 0.05);
            border: 1px solid rgba(0, 255, 0, 0.2);
            border-radius: 4px;
            font-size: 12px;
            color: #00aa00;
        `,i.id="preset-info",i.textContent="Auto-detected preset based on hardware",e.appendChild(i);const n=document.createElement("div");n.className="matrix-preset-grid",n.style.cssText=`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 8px;
            margin-bottom: 12px;
        `,this.matrixField&&this.matrixField.performancePresets&&this.matrixField.performancePresets.getAvailablePresets().forEach(h=>{const c=document.createElement("button");c.className="matrix-preset-button",c.style.cssText=`
                    padding: 8px 12px;
                    background: rgba(0, 0, 0, 0.7);
                    border: 1px solid #00aa00;
                    border-radius: 4px;
                    color: #00ff00;
                    font-family: 'Courier New', monospace;
                    font-size: 11px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    text-align: center;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                `,c.innerHTML=`${h.icon} ${h.name}`,c.title=`${h.description} (Target: ${h.targetFPS} FPS)`;const u=this.matrixField.performancePresets.getCurrentPreset();h.key===u.name&&(c.style.background="rgba(0, 255, 0, 0.2)",c.style.borderColor="#00ff00",c.style.boxShadow="0 0 8px rgba(0, 255, 0, 0.3)"),c.addEventListener("click",()=>this.applyPerformancePreset(h.key)),c.addEventListener("mouseenter",()=>{h.key!==u.name&&(c.style.background="rgba(0, 255, 0, 0.1)",c.style.boxShadow="0 0 5px rgba(0, 255, 0, 0.2)")}),c.addEventListener("mouseleave",()=>{h.key!==u.name&&(c.style.background="rgba(0, 0, 0, 0.7)",c.style.boxShadow="none")}),n.appendChild(c)}),e.appendChild(n);const r=document.createElement("div");r.style.marginTop="12px";const a=document.createElement("button");a.className="matrix-control-button",a.textContent="📊 Run Benchmark",a.style.cssText=`
            padding: 6px 12px;
            margin-right: 8px;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid #00aa00;
            border-radius: 4px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 11px;
            cursor: pointer;
        `,a.addEventListener("click",()=>this.runPresetBenchmark());const o=document.createElement("button");return o.className="matrix-control-button",o.textContent="🎯 Auto-Optimize",o.style.cssText=`
            padding: 6px 12px;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid #00aa00;
            border-radius: 4px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 11px;
            cursor: pointer;
        `,o.addEventListener("click",()=>this.autoOptimizePreset()),r.appendChild(a),r.appendChild(o),e.appendChild(r),e}createSlider(e,t,i,n,r){const a=document.createElement("div");a.className="matrix-control-group";const o=document.createElement("label");o.className="matrix-control-label";const l=document.createElement("span");l.className="matrix-value-display";const h=this.getConfigValue(t);l.textContent=h,o.innerHTML=`${e} <span class="matrix-value-display">${h}</span>`;const c=document.createElement("input");return c.type="range",c.className="matrix-control-range",c.min=i,c.max=n,c.step=r,c.value=h,c.dataset.configPath=t,c.addEventListener("input",u=>{const d=parseFloat(u.target.value);l.textContent=d,o.innerHTML=`${e} <span class="matrix-value-display">${d}</span>`,this.setConfigValue(t,d),this.updateSystem(t,d)}),a.appendChild(o),a.appendChild(c),a}createCheckbox(e,t){const i=document.createElement("div");i.className="matrix-control-row";const n=document.createElement("input");n.type="checkbox",n.className="matrix-control-checkbox",n.checked=this.getConfigValue(t),n.dataset.configPath=t,n.addEventListener("change",a=>{const o=a.target.checked;this.setConfigValue(t,o),this.updateSystem(t,o)});const r=document.createElement("label");return r.className="matrix-control-label",r.textContent=e,i.appendChild(n),i.appendChild(r),i}createSelect(e,t,i){const n=document.createElement("div");n.className="matrix-control-group";const r=document.createElement("label");r.className="matrix-control-label",r.textContent=e;const a=document.createElement("select");return a.className="matrix-control-select",Object.entries(i).forEach(([o,l])=>{const h=document.createElement("option");h.value=o,h.textContent=l,o===this.getConfigValue(t)&&(h.selected=!0),a.appendChild(h)}),a.addEventListener("change",o=>{const l=o.target.value;this.setConfigValue(t,l),this.updateSystem(t,l)}),n.appendChild(r),n.appendChild(a),n}createColorPicker(e,t){const i=document.createElement("div");i.className="matrix-control-group";const n=document.createElement("label");n.className="matrix-control-label",n.textContent=e;const r=document.createElement("input");return r.type="color",r.className="matrix-control-input",r.value=this.getConfigValue(t),r.addEventListener("change",a=>{const o=a.target.value;this.setConfigValue(t,o),this.updateSystem(t,o)}),i.appendChild(n),i.appendChild(r),i}getConfigValue(e){const t=e.split(".");let i=this.config;for(const n of t)i=i[n];return i}setConfigValue(e,t){const i=e.split(".");let n=this.config;for(let r=0;r<i.length-1;r++)n=n[i[r]];n[i[i.length-1]]=t,this.saveConfig()}updateSystem(e,t){const i=e.split("."),n=i[0],r=i[1];try{switch(n){case"rain":this.updateRainSystem(r,t);break;case"streams":this.updateStreamSystemSmooth(r,t);break;case"effects":this.updateEffectsSystem(r,t);break;case"theme":this.updateThemeSystem(r,t);break;case"animation":this.updateAnimationSystem(r,t);break;case"input":this.updateInputSystem(r,t);break;case"performance":this.updatePerformanceSystem(r,t);break}}catch(a){console.error("Error updating system:",a)}}updateRainSystem(e,t){if(this.matrixRainSystem)switch(e){case"speed":this.matrixRainSystem.movementSystem&&(this.matrixRainSystem.movementSystem.speedMultiplier=t);break;case"density":this.matrixRainSystem.config.targetDensity=t;break;case"spawnRate":this.matrixRainSystem.config.spawnRate=t,this.matrixRainSystem.spawnController&&(this.matrixRainSystem.spawnController.baseSpawnRate=t);break;case"characterSet":this.matrixRainSystem.characterSystem&&this.matrixRainSystem.characterSystem.characterSetManager&&this.matrixRainSystem.characterSystem.characterSetManager.setActiveCharacterSet(t);break}}updateStreamSystem(e,t){var n;const i=(n=this.matrixField)==null?void 0:n.streamManager;if(!i){console.warn("StreamManager not available for configuration update");return}switch(e){case"density":i.setTargetStreams(t),console.log(`Stream density updated to ${t} streams`);break;case"intensity":if(i.config){const r=i.config.targetStreams||25;i.config.targetStreams=Math.round(r*t),console.log(`Rain intensity updated to ${t}x (${i.config.targetStreams} target streams)`)}break;case"accelerationStrength":if(i.config&&i.config.acceleration){i.config.acceleration.baseVelocity=.1*t;const a=15;i.config.acceleration.maxVelocity=a*t,console.log(`Acceleration strength updated to ${t}x`)}break;case"characterScaling":i.config.characterScaling||(i.config.characterScaling={}),i.config.characterScaling.multiplier=t,console.log(`Character scaling updated to ${t}x`);break;default:console.warn(`Unknown stream system property: ${e}`)}}updateEffectsSystem(e,t){var n;const i=(n=this.sceneManager)==null?void 0:n.getPostProcessingManager();if(i)switch(e){case"postProcessing":i.setEnabled(t);break;case"bloom":i.setBloomEnabled(t);break;case"depthOfField":i.setDepthOfFieldEnabled(t);break;case"bloomStrength":i.setBloomStrength(t);break;case"bloomRadius":i.setBloomRadius(t);break;case"bloomThreshold":i.setBloomThreshold(t);break;case"depthFocus":i.setDepthOfFieldFocus(t);break;case"depthAperture":i.setDepthOfFieldAperture(t);break;case"depthMaxBlur":i.setDepthOfFieldMaxBlur(t);break}}updateThemeSystem(e,t){if(this.materialManager)switch(e){case"primaryColor":case"secondaryColor":case"glowIntensity":this.materialManager.updateThemeColors({primary:this.config.theme.primaryColor,secondary:this.config.theme.secondaryColor,glowIntensity:this.config.theme.glowIntensity});break}}updateAnimationSystem(e,t){switch(e){case"rotationSpeed":window.matrixField&&window.matrixField.animationConfig&&(window.matrixField.animationConfig.rotationSpeed=t);break;case"movementSpeed":this.matrixRainSystem&&this.matrixRainSystem.movementSystem&&(this.matrixRainSystem.movementSystem.speedMultiplier=t);break;case"characterRotation":window.matrixField&&window.matrixField.animationConfig&&(window.matrixField.animationConfig.characterRotation=t);break}}updateInputSystem(e,t){const i=this.matrixField.inputManager;if(i)switch(e){case"mouseEnabled":i.setMouseEnabled(t),console.log(`Mouse control ${t?"enabled":"disabled"}`);break;case"mouseSensitivity":i.setMouseSensitivity(t),console.log(`Mouse sensitivity set to ${t}`);break;case"mouseInvertX":i.updateConfig({mouse:{invertX:t}}),console.log(`Mouse X-axis ${t?"inverted":"normal"}`);break;case"mouseInvertY":i.updateConfig({mouse:{invertY:t}}),console.log(`Mouse Y-axis ${t?"inverted":"normal"}`);break;case"keyboardEnabled":i.setKeyboardEnabled(t),console.log(`Keyboard control ${t?"enabled":"disabled"}`);break;case"touchEnabled":i.setTouchEnabled(t),console.log(`Touch control ${t?"enabled":"disabled"}`);break;case"touchSensitivity":i.setTouchSensitivity(t),console.log(`Touch sensitivity set to ${t}`);break}}updatePerformanceSystem(e,t){var i;switch(e){case"targetFPS":break;case"adaptiveQuality":const n=(i=this.sceneManager)==null?void 0:i.getPostProcessingManager();n&&n.updateConfig({performance:{adaptiveQuality:t}});break;case"showStats":this.updateStatsDisplay(t);break}}updateStatsDisplay(e){const t=document.getElementById("perf-indicator");t&&(t.style.display=e?"inline-block":"none")}applyPreset(e){const t=this.presets[e];if(!t)return;Object.entries(t).forEach(([n,r])=>{n!=="name"&&Object.entries(r).forEach(([a,o])=>{const l=`${n}.${a}`;this.setConfigValue(l,o),this.updateSystem(l,o)})}),this.refreshAllControls(),document.querySelectorAll(".matrix-preset-button").forEach(n=>{n.classList.remove("active")});const i=Array.from(document.querySelectorAll(".matrix-preset-button")).find(n=>n.textContent===t.name);i&&i.classList.add("active"),console.log("Applied preset:",t.name)}saveCustomPreset(){const e=prompt("Enter preset name:","Custom");if(!e)return;const t={name:e,rain:{...this.config.rain},effects:{...this.config.effects},theme:{...this.config.theme},animation:{...this.config.animation}};this.presets[`custom_${Date.now()}`]=t;const i=document.querySelector(".matrix-preset-grid");i&&(i.innerHTML="",Object.entries(this.presets).forEach(([n,r])=>{const a=document.createElement("button");a.className="matrix-preset-button",a.textContent=r.name,a.addEventListener("click",()=>this.applyPreset(n)),i.appendChild(a)})),this.saveConfig(),console.log("Custom preset saved:",e)}resetToDefaults(){confirm("Reset all settings to defaults?")&&(this.applyPreset("classic"),console.log("Settings reset to defaults"))}refreshAllControls(){this.panel.querySelectorAll(".matrix-control-range").forEach(i=>{const n=i.dataset.configPath;if(n){const r=this.getConfigValue(n);if(r!==void 0){i.value=r;const a=i.parentElement.querySelector(".matrix-control-value");a&&(n.includes("characterScaling")?a.textContent=`${r.toFixed(1)}x`:n.includes("intensity")?a.textContent=`${r.toFixed(1)}x`:n.includes("accelerationStrength")?a.textContent=`${r.toFixed(1)}x`:a.textContent=r)}}}),this.panel.querySelectorAll('input[type="checkbox"]').forEach(i=>{const n=i.dataset.configPath;if(n){const r=this.getConfigValue(n);r!==void 0&&(i.checked=r)}}),console.log("UI controls refreshed to match current configuration")}setupEventListeners(){this.toggleButton.addEventListener("click",()=>this.toggle()),document.addEventListener("keydown",n=>{if((n.key==="c"||n.key==="C")&&!n.ctrlKey&&!n.altKey&&!n.shiftKey){const r=document.activeElement;(!r||r===document.body)&&(this.toggle(),n.preventDefault())}n.key==="Escape"&&this.isVisible&&(this.hide(),n.preventDefault())});let e=!1,t={x:0,y:0},i={x:0,y:0};this.header.addEventListener("mousedown",n=>{if(n.target===this.header||n.target.className==="matrix-config-title"){e=!0,t={x:n.clientX,y:n.clientY};const r=this.panel.getBoundingClientRect();i={x:r.left,y:r.top},n.preventDefault()}}),document.addEventListener("mousemove",n=>{if(e){const r=n.clientX-t.x,a=n.clientY-t.y;this.panel.style.left=`${i.x+r}px`,this.panel.style.top=`${i.y+a}px`,this.panel.style.right="auto"}}),document.addEventListener("mouseup",()=>{e=!1}),this.startPerformanceMonitoring()}startPerformanceMonitoring(){setInterval(()=>{var r;if(!this.isVisible)return;const e=(r=this.sceneManager)==null?void 0:r.getPerformanceInfo();if(!e)return;const t=document.getElementById("perf-indicator");if(!t)return;const i=e.fps;let n="good";i<30?n="critical":i<45&&(n="warning"),t.className=`matrix-perf-indicator ${n}`},1e3)}show(){this.isVisible=!0,this.panel.classList.add("visible"),this.toggleButton.classList.add("active"),this.refreshAllControls()}hide(){this.isVisible=!1,this.panel.classList.remove("visible"),this.toggleButton.classList.remove("active")}toggle(){this.isVisible?this.hide():this.show()}saveConfig(){try{localStorage.setItem("matrix-config",JSON.stringify(this.config)),localStorage.setItem("matrix-presets",JSON.stringify(this.presets))}catch(e){console.warn("Could not save configuration:",e)}}loadSavedConfig(){try{const e=localStorage.getItem("matrix-config");if(e){const i=JSON.parse(e);this.config={...this.config,...i}}const t=localStorage.getItem("matrix-presets");if(t){const i=JSON.parse(t);this.presets={...this.presets,...i}}}catch(e){console.warn("Could not load saved configuration:",e)}}applyPerformancePreset(e){if(!this.matrixField||!this.matrixField.performancePresets){console.warn("Performance presets not available");return}this.matrixField.performancePresets.applyPreset(e,{renderer:this.matrixField.sceneManager.getRenderer(),sceneManager:this.matrixField.sceneManager,matrixRainSystem:this.matrixField.matrixRainSystem,lodManager:this.matrixField.lodManager,frustumCuller:this.matrixField.frustumCuller,instancedRenderer:this.matrixField.instancedRenderer,qualityManager:this.matrixField.qualityManager,motionBlurManager:this.matrixField.motionBlurManager,postProcessingManager:this.matrixField.sceneManager.getPostProcessingManager()})?(this.updatePresetUI(e),console.log("Applied performance preset:",e)):console.warn("Failed to apply preset:",e)}updatePresetUI(e){const t=document.getElementById("current-preset");if(t){const a=this.matrixField.performancePresets.getAvailablePresets().find(o=>o.key===e);a&&(t.textContent=`${a.icon} ${a.name}`)}const i=document.getElementById("preset-info");if(i&&this.matrixField.performancePresets){const r=this.matrixField.performancePresets.getCurrentPreset();r.preset&&(i.textContent=r.preset.description)}document.querySelectorAll(".matrix-preset-button").forEach(r=>{r.style.background="rgba(0, 0, 0, 0.7)",r.style.borderColor="#00aa00",r.style.boxShadow="none"}),document.querySelectorAll(".matrix-preset-button").forEach(r=>{(r.textContent.includes(e)||r.textContent.toLowerCase().includes(e.toLowerCase()))&&(r.style.background="rgba(0, 255, 0, 0.2)",r.style.borderColor="#00ff00",r.style.boxShadow="0 0 8px rgba(0, 255, 0, 0.3)")})}async runPresetBenchmark(){if(!this.matrixField||!this.matrixField.performancePresets){console.warn("Performance presets not available");return}const e=document.getElementById("preset-info");e&&(e.textContent="🔄 Running benchmark... Please wait",e.style.color="#ffaa00");try{const t={renderer:this.matrixField.sceneManager.getRenderer(),sceneManager:this.matrixField.sceneManager,matrixRainSystem:this.matrixField.matrixRainSystem,lodManager:this.matrixField.lodManager,frustumCuller:this.matrixField.frustumCuller,instancedRenderer:this.matrixField.instancedRenderer,qualityManager:this.matrixField.qualityManager,motionBlurManager:this.matrixField.motionBlurManager,postProcessingManager:this.matrixField.sceneManager.getPostProcessingManager()},i=await this.matrixField.performancePresets.benchmarkPresets(t,3e3);let n=`📊 Benchmark Results:
`;Object.entries(i).forEach(([r,a])=>{n+=`${r}: ${a.averageFPS.toFixed(1)} FPS (min: ${a.minFPS.toFixed(1)})
`}),alert(n),e&&(e.textContent="Benchmark completed",e.style.color="#00aa00")}catch(t){console.error("Benchmark failed:",t),e&&(e.textContent="Benchmark failed",e.style.color="#ff4444")}}autoOptimizePreset(){if(!this.matrixField||!this.matrixField.performancePresets){console.warn("Performance presets not available");return}const e=this.matrixField.performancePresets.getRecommendedPreset();if(e.preset){const t=document.getElementById("preset-info");t&&(t.textContent=`💡 ${e.reason}`,t.style.color="#ffaa00"),e.preset!==this.matrixField.performancePresets.getCurrentPreset().name?confirm(`Recommended preset: ${e.preset}

Reason: ${e.reason}

Apply this preset?`)&&this.applyPerformancePreset(e.preset):alert(`Current preset (${e.preset}) is already optimal for your system.`)}}dispose(){this.toggleButton&&this.toggleButton.parentNode&&this.toggleButton.parentNode.removeChild(this.toggleButton),this.panel&&this.panel.parentNode&&this.panel.parentNode.removeChild(this.panel),document.removeEventListener("keydown",this.handleKeydown),console.log("ConfigurationPanel disposed")}}class vg{constructor(e,t){this.camera=e,this.sceneManager=t,this.mouse={x:0,y:0,normalizedX:0,normalizedY:0,prevX:0,prevY:0},this.cameraOriginalPosition=new L(0,0,50),this.cameraOriginalRotation=new _t(0,0,0),this.targetRotation=new _t(0,0,0),this.currentRotation=new _t(0,0,0),this.config={mouse:{enabled:!0,sensitivity:.5,maxRotationX:Math.PI/36,maxRotationY:Math.PI/36,smoothingFactor:.08,invertX:!1,invertY:!1},keyboard:{enabled:!0,pauseKey:"Space",resetKey:"KeyR",fullscreenKey:"KeyF"},touch:{enabled:!0,sensitivity:.3,preventScrolling:!0}},this.isPaused=!1,this.isFullscreen=!1,this.isDisposed=!1,this.boundHandlers={onMouseMove:this.onMouseMove.bind(this),onKeyDown:this.onKeyDown.bind(this),onTouchStart:this.onTouchStart.bind(this),onTouchMove:this.onTouchMove.bind(this),onTouchEnd:this.onTouchEnd.bind(this),onFullscreenChange:this.onFullscreenChange.bind(this),onVisibilityChange:this.onVisibilityChange.bind(this)},this.touch={startX:0,startY:0,currentX:0,currentY:0,isActive:!1,startRotation:new _t(0,0,0)},this.init()}init(){this.storeCameraDefaults(),this.setupEventListeners(),console.log("InputManager initialized with mouse parallax and keyboard controls")}storeCameraDefaults(){this.cameraOriginalPosition.copy(this.camera.position),this.cameraOriginalRotation.copy(this.camera.rotation),this.currentRotation.copy(this.camera.rotation)}setupEventListeners(){this.config.mouse.enabled&&document.addEventListener("mousemove",this.boundHandlers.onMouseMove,{passive:!0}),this.config.keyboard.enabled&&document.addEventListener("keydown",this.boundHandlers.onKeyDown),this.config.touch.enabled&&(document.addEventListener("touchstart",this.boundHandlers.onTouchStart,{passive:!this.config.touch.preventScrolling}),document.addEventListener("touchmove",this.boundHandlers.onTouchMove,{passive:!this.config.touch.preventScrolling}),document.addEventListener("touchend",this.boundHandlers.onTouchEnd,{passive:!0})),document.addEventListener("fullscreenchange",this.boundHandlers.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.boundHandlers.onFullscreenChange),document.addEventListener("mozfullscreenchange",this.boundHandlers.onFullscreenChange),document.addEventListener("MSFullscreenChange",this.boundHandlers.onFullscreenChange),document.addEventListener("visibilitychange",this.boundHandlers.onVisibilityChange)}removeEventListeners(){document.removeEventListener("mousemove",this.boundHandlers.onMouseMove),document.removeEventListener("keydown",this.boundHandlers.onKeyDown),document.removeEventListener("touchstart",this.boundHandlers.onTouchStart),document.removeEventListener("touchmove",this.boundHandlers.onTouchMove),document.removeEventListener("touchend",this.boundHandlers.onTouchEnd),document.removeEventListener("fullscreenchange",this.boundHandlers.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.boundHandlers.onFullscreenChange),document.removeEventListener("mozfullscreenchange",this.boundHandlers.onFullscreenChange),document.removeEventListener("MSFullscreenChange",this.boundHandlers.onFullscreenChange),document.removeEventListener("visibilitychange",this.boundHandlers.onVisibilityChange)}onMouseMove(e){if(!this.config.mouse.enabled||this.isDisposed)return;this.mouse.prevX=this.mouse.x,this.mouse.prevY=this.mouse.y,this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.normalizedX=this.mouse.x/window.innerWidth*2-1,this.mouse.normalizedY=-(this.mouse.y/window.innerHeight*2-1);const t=this.config.mouse.invertX?-1:1,i=this.config.mouse.invertY?-1:1;this.targetRotation.y=this.mouse.normalizedX*this.config.mouse.maxRotationY*this.config.mouse.sensitivity*t,this.targetRotation.x=this.mouse.normalizedY*this.config.mouse.maxRotationX*this.config.mouse.sensitivity*i}onKeyDown(e){if(!this.config.keyboard.enabled||this.isDisposed)return;switch([this.config.keyboard.pauseKey,this.config.keyboard.resetKey,this.config.keyboard.fullscreenKey].includes(e.code)&&e.preventDefault(),e.code){case this.config.keyboard.pauseKey:this.togglePause();break;case this.config.keyboard.resetKey:this.resetCamera();break;case this.config.keyboard.fullscreenKey:this.toggleFullscreen();break}}onTouchStart(e){if(!this.config.touch.enabled||this.isDisposed||e.touches.length!==1)return;this.config.touch.preventScrolling&&e.preventDefault();const t=e.touches[0];this.touch.startX=t.clientX,this.touch.startY=t.clientY,this.touch.currentX=t.clientX,this.touch.currentY=t.clientY,this.touch.isActive=!0,this.touch.startRotation.copy(this.currentRotation)}onTouchMove(e){if(!this.config.touch.enabled||this.isDisposed||!this.touch.isActive||e.touches.length!==1)return;this.config.touch.preventScrolling&&e.preventDefault();const t=e.touches[0];this.touch.currentX=t.clientX,this.touch.currentY=t.clientY;const i=(this.touch.currentX-this.touch.startX)/window.innerWidth,n=(this.touch.currentY-this.touch.startY)/window.innerHeight;this.targetRotation.y=this.touch.startRotation.y+i*this.config.mouse.maxRotationY*this.config.touch.sensitivity,this.targetRotation.x=this.touch.startRotation.x-n*this.config.mouse.maxRotationX*this.config.touch.sensitivity,this.targetRotation.y=Ni.clamp(this.targetRotation.y,-this.config.mouse.maxRotationY,this.config.mouse.maxRotationY),this.targetRotation.x=Ni.clamp(this.targetRotation.x,-this.config.mouse.maxRotationX,this.config.mouse.maxRotationX)}onTouchEnd(e){!this.config.touch.enabled||this.isDisposed||(this.touch.isActive=!1)}togglePause(){this.isPaused=!this.isPaused,this.isPaused?(this.sceneManager.stop(),console.log("Animation paused")):(this.sceneManager.start(),console.log("Animation resumed"))}resetCamera(){this.targetRotation.copy(this.cameraOriginalRotation),this.camera.position.copy(this.cameraOriginalPosition),console.log("Camera reset to original position")}toggleFullscreen(){document.fullscreenElement?this.exitFullscreen():this.enterFullscreen()}enterFullscreen(){const e=document.documentElement;e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen?e.webkitRequestFullscreen():e.mozRequestFullScreen?e.mozRequestFullScreen():e.msRequestFullscreen&&e.msRequestFullscreen()}exitFullscreen(){document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.msExitFullscreen&&document.msExitFullscreen()}onFullscreenChange(){this.isFullscreen=!!document.fullscreenElement,console.log(`Fullscreen ${this.isFullscreen?"entered":"exited"}`)}onVisibilityChange(){document.hidden&&!this.isPaused?(this.sceneManager.stop(),console.log("Page hidden - animation paused")):!document.hidden&&!this.isPaused&&(this.sceneManager.start(),console.log("Page visible - animation resumed"))}update(){this.isDisposed||(this.config.mouse.enabled||this.config.touch.enabled)&&(this.currentRotation.x=Ni.lerp(this.currentRotation.x,this.targetRotation.x,this.config.mouse.smoothingFactor),this.currentRotation.y=Ni.lerp(this.currentRotation.y,this.targetRotation.y,this.config.mouse.smoothingFactor),this.camera.rotation.copy(this.currentRotation))}updateConfig(e){this.config={...this.config,...e,mouse:{...this.config.mouse,...e.mouse||{}},keyboard:{...this.config.keyboard,...e.keyboard||{}},touch:{...this.config.touch,...e.touch||{}}},console.log("InputManager configuration updated")}getConfig(){return{...this.config}}setMouseSensitivity(e){this.config.mouse.sensitivity=Ni.clamp(e,.1,2)}setTouchSensitivity(e){this.config.touch.sensitivity=Ni.clamp(e,.1,2)}setMouseEnabled(e){this.config.mouse.enabled=e,e||this.targetRotation.copy(this.cameraOriginalRotation)}setKeyboardEnabled(e){this.config.keyboard.enabled=e}setTouchEnabled(e){this.config.touch.enabled=e,!e&&this.touch.isActive&&(this.touch.isActive=!1)}isPauseActive(){return this.isPaused}isFullscreenActive(){return this.isFullscreen}getMousePosition(){return{x:this.mouse.x,y:this.mouse.y,normalizedX:this.mouse.normalizedX,normalizedY:this.mouse.normalizedY}}getCameraRotation(){return{current:this.currentRotation.clone(),target:this.targetRotation.clone(),original:this.cameraOriginalRotation.clone()}}getParallaxAngles(){return{x:this.currentRotation.x,y:this.currentRotation.y,normalizedX:this.currentRotation.x/this.config.mouse.maxRotationX,normalizedY:this.currentRotation.y/this.config.mouse.maxRotationY}}getStreamOffsetMultipliers(){const t=this.getParallaxAngles();return{x:t.normalizedY*.1,y:t.normalizedX*.1,maxOffset:.1}}getCameraMatrixInfo(){return this.camera?(this.camera.updateMatrix(),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix(),{position:{x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},rotation:{x:this.camera.rotation.x,y:this.camera.rotation.y,z:this.camera.rotation.z},quaternion:{x:this.camera.quaternion.x,y:this.camera.quaternion.y,z:this.camera.quaternion.z,w:this.camera.quaternion.w},fov:this.camera.fov,aspect:this.camera.aspect,near:this.camera.near,far:this.camera.far,matrixWorldNeedsUpdate:this.camera.matrixWorldNeedsUpdate,parallaxIntegration:{enabled:this.config.mouse.enabled,maxRotationX:this.config.mouse.maxRotationX,maxRotationY:this.config.mouse.maxRotationY,currentRotationX:this.currentRotation.x,currentRotationY:this.currentRotation.y,smoothingFactor:this.config.mouse.smoothingFactor}}):{error:"Camera not available"}}dispose(){this.isDisposed=!0,this.removeEventListeners(),this.camera.position.copy(this.cameraOriginalPosition),this.camera.rotation.copy(this.cameraOriginalRotation),console.log("InputManager disposed")}}class xg{constructor(e){this.camera=e,this.config={enabled:!0,levels:[{name:"ultra",distance:15,size:1,curveSegments:8,bevelEnabled:!0,detail:1},{name:"high",distance:30,size:1,curveSegments:4,bevelEnabled:!1,detail:.8},{name:"medium",distance:50,size:.9,curveSegments:2,bevelEnabled:!1,detail:.6},{name:"low",distance:75,size:.8,curveSegments:1,bevelEnabled:!1,detail:.4},{name:"minimal",distance:1/0,size:.6,curveSegments:1,bevelEnabled:!1,detail:.2}],transitionZone:3,updateFrequency:60},this.frameCounter=0,this.lodCache=new Map,this.distanceCache=new Map,this.transitionCache=new Map,this.stats={totalCharacters:0,lodCounts:{ultra:0,high:0,medium:0,low:0,minimal:0},transitionsThisFrame:0,cullCount:0,avgDistance:0,performanceGain:0},this.geometryCache=new Map,console.log("LODManager initialized with",this.config.levels.length,"LOD levels")}calculateLODLevel(e,t){if(!this.config.enabled)return this.config.levels[0];const i=this.camera.position.distanceTo(t);for(let r=0;r<this.config.levels.length;r++){const a=this.config.levels[r];if(i<=a.distance)return{...a,levelIndex:r,distance:i}}return{...this.config.levels[this.config.levels.length-1],levelIndex:this.config.levels.length-1,distance:i}}getLODGeometry(e,t,i){const n=`${e}_${t.name}`;if(this.geometryCache.has(n))return this.geometryCache.get(n).clone();const r={size:t.size,curveSegments:t.curveSegments,bevelEnabled:t.bevelEnabled,height:.2*t.detail,bevelThickness:t.bevelEnabled?.02*t.detail:0,bevelSize:t.bevelEnabled?.01*t.detail:0},a=i(e,r);return a?(this.geometryCache.set(n,a),a.clone()):null}updateLOD(e,t){if(!this.config.enabled||(this.frameCounter++,this.frameCounter%this.config.updateFrequency!==0))return;this.resetStats();let i=0,n=0;for(const r of e){if(!r.mesh||!r.mesh.visible)continue;const a=r.mesh.position,o=r.id||r.mesh.uuid,l=this.calculateLODLevel(r.character,a),h=this.lodCache.get(o);i+=l.distance,n++,this.stats.lodCounts[l.name]++,this.distanceCache.set(o,l.distance),(!h||h.levelIndex!==l.levelIndex)&&(this.transitionLOD(r,h,l,t),this.lodCache.set(o,l),this.stats.transitionsThisFrame++)}this.stats.totalCharacters=n,this.stats.avgDistance=n>0?i/n:0,this.calculatePerformanceGain()}transitionLOD(e,t,i,n){if(!e.mesh)return;const r=this.getLODGeometry(e.character,i,n);if(r){e.mesh.geometry&&e.mesh.geometry.dispose(),e.mesh.geometry=r;const a=i.size;if(e.mesh.scale.setScalar(a),e.mesh.material&&i.detail<1){const o=e.mesh.material;o.opacity!==void 0&&(o.opacity=Math.max(.3,i.detail),o.transparent=o.opacity<1)}}}shouldCullCharacter(e,t=null){t||(t=this.config.levels[this.config.levels.length-1].distance);const n=this.camera.position.distanceTo(e)>t*1.2;return n&&this.stats.cullCount++,n}calculatePerformanceGain(){let e=0,t=0;for(const[i,n]of Object.entries(this.stats.lodCounts)){const r=this.config.levels.find(a=>a.name===i);if(r){const a=n*1,o=n*r.detail;e+=a,t+=o}}this.stats.performanceGain=e>0?(e-t)/e*100:0}resetStats(){this.stats.totalCharacters=0,this.stats.transitionsThisFrame=0,this.stats.cullCount=0,this.stats.lodCounts={ultra:0,high:0,medium:0,low:0,minimal:0}}updateConfig(e){this.config={...this.config,...e},this.clearCaches(),console.log("LOD configuration updated:",this.config)}setEnabled(e){this.config.enabled=e,e||this.clearCaches(),console.log(`LOD system ${e?"enabled":"disabled"}`)}clearCaches(){for(const e of this.geometryCache.values())e&&e.dispose&&e.dispose();this.geometryCache.clear(),this.lodCache.clear(),this.distanceCache.clear(),this.transitionCache.clear(),console.log("LOD caches cleared")}getStats(){return{...this.stats,cacheSize:this.geometryCache.size,enabled:this.config.enabled,levels:this.config.levels.length}}getLODDistribution(){const e=this.stats.totalCharacters;if(e===0)return{};const t={};for(const[i,n]of Object.entries(this.stats.lodCounts))t[i]={count:n,percentage:(n/e*100).toFixed(1)};return t}dispose(){this.clearCaches(),console.log("LODManager disposed")}}class yg{constructor(e){this.camera=e,this.frustum=new Er,this.cameraMatrix=new $e,this.config={enabled:!0,margin:2,sphereCulling:!0,boxCulling:!1,updateFrequency:30,debugMode:!1},this.frameCounter=0,this.lastFrustumUpdate=0,this.culledObjects=new Set,this.visibleObjects=new Set,this.boundingSpheres=new Map,this.boundingBoxes=new Map,this.stats={totalObjects:0,visibleObjects:0,culledObjects:0,cullingRatio:0,frustumUpdates:0,performanceGain:0,lastUpdateTime:0},console.log("FrustumCuller initialized")}updateFrustum(){this.cameraMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.cameraMatrix),this.stats.frustumUpdates++}isPointInFrustum(e,t=0){if(!this.config.enabled)return!0;if(t>0){const i=new di(e,t);return this.frustum.intersectsSphere(i)}return this.frustum.containsPoint(e)}isSphereInFrustum(e,t){if(!this.config.enabled)return!0;const i=new di(e,t+this.config.margin);return this.frustum.intersectsSphere(i)}isBoxInFrustum(e){if(!this.config.enabled)return!0;const t=e.clone();return t.expandByScalar(this.config.margin),this.frustum.intersectsBox(t)}getBoundingSphere(e,t){if(this.boundingSpheres.has(t))return this.boundingSpheres.get(t);let i;return e.geometry?(e.geometry.computeBoundingSphere(),i=e.geometry.boundingSphere.clone(),i.applyMatrix4(e.matrixWorld)):i=new di(e.position.clone(),1),this.boundingSpheres.set(t,i),i}getBoundingBox(e,t){if(this.boundingBoxes.has(t)){const n=this.boundingBoxes.get(t);if(e.geometry){e.geometry.computeBoundingBox();const r=e.geometry.boundingBox.clone();return r.applyMatrix4(e.matrixWorld),this.boundingBoxes.set(t,r),r}return n}let i;if(e.geometry)e.geometry.computeBoundingBox(),i=e.geometry.boundingBox.clone(),i.applyMatrix4(e.matrixWorld);else{const n=e.position;i=new gi(new L(n.x-.5,n.y-.5,n.z-.5),new L(n.x+.5,n.y+.5,n.z+.5))}return this.boundingBoxes.set(t,i),i}cullObjects(e){if(!this.config.enabled){for(const r of e)r.mesh&&(r.mesh.visible=!0);return{visible:e,culled:[]}}this.frameCounter++,this.frameCounter%this.config.updateFrequency===0&&(this.updateFrustum(),this.lastFrustumUpdate=this.frameCounter);const t=performance.now(),i=[],n=[];this.culledObjects.clear(),this.visibleObjects.clear();for(const r of e){const a=r.mesh;if(!a)continue;const o=r.id||a.uuid;let l=!0;if(this.config.sphereCulling){const h=this.getBoundingSphere(a,o);h.center.copy(a.position),l=this.isSphereInFrustum(h.center,h.radius)}else if(this.config.boxCulling){const h=this.getBoundingBox(a,o);l=this.isBoxInFrustum(h)}else l=this.isPointInFrustum(a.position,this.config.margin);a.visible=l,l?(i.push(r),this.visibleObjects.add(o)):(n.push(r),this.culledObjects.add(o))}return this.updateStats(i.length,n.length,performance.now()-t),{visible:i,culled:n}}cullObject(e){if(!this.config.enabled)return e.mesh&&(e.mesh.visible=!0),!0;const t=e.mesh;if(!t)return!0;const i=e.id||t.uuid;let n=!0;if(this.config.sphereCulling){const r=this.getBoundingSphere(t,i);r.center.copy(t.position),n=this.isSphereInFrustum(r.center,r.radius)}else n=this.isPointInFrustum(t.position,this.config.margin);return t.visible=n,n}updateStats(e,t,i){this.stats.totalObjects=e+t,this.stats.visibleObjects=e,this.stats.culledObjects=t,this.stats.lastUpdateTime=i,this.stats.totalObjects>0?(this.stats.cullingRatio=t/this.stats.totalObjects*100,this.stats.performanceGain=Math.min(this.stats.cullingRatio*.8,80)):(this.stats.cullingRatio=0,this.stats.performanceGain=0)}getNewlyCulled(){return Array.from(this.culledObjects)}getNewlyVisible(){return Array.from(this.visibleObjects)}isObjectVisible(e){return this.visibleObjects.has(e)}updateConfig(e){const t=this.config.enabled;this.config={...this.config,...e},(t!==this.config.enabled||e.sphereCulling!==void 0||e.boxCulling!==void 0)&&this.clearCaches(),console.log("Frustum culling configuration updated:",this.config)}setEnabled(e){this.config.enabled=e,e||this.clearCaches(),console.log(`Frustum culling ${e?"enabled":"disabled"}`)}setMargin(e){this.config.margin=Math.max(0,e),console.log(`Frustum culling margin set to ${this.config.margin}`)}clearCaches(){this.boundingSpheres.clear(),this.boundingBoxes.clear(),this.culledObjects.clear(),this.visibleObjects.clear(),console.log("Frustum culling caches cleared")}getStats(){return{...this.stats,cacheSize:this.boundingSpheres.size+this.boundingBoxes.size,enabled:this.config.enabled,method:this.config.sphereCulling?"sphere":this.config.boxCulling?"box":"point",margin:this.config.margin}}getDebugInfo(){return this.config.debugMode?{frustumPlanes:this.frustum.planes.map(e=>({normal:e.normal.toArray(),constant:e.constant})),cameraMatrix:this.cameraMatrix.toArray(),culledCount:this.culledObjects.size,visibleCount:this.visibleObjects.size}:null}setDebugMode(e){this.config.debugMode=e,console.log(`Frustum culling debug mode ${e?"enabled":"disabled"}`)}dispose(){this.clearCaches(),console.log("FrustumCuller disposed")}}class Sg{constructor(e=1e3){this.maxInstances=e,this.config={enabled:!0,maxInstancesPerBatch:e,autoUpdate:!0,frustumCulling:!0,sortByDepth:!1,updateFrequency:1,enableLOD:!0},this.instanceGroups=new Map,this.activeInstances=new Map,this.freeInstanceIndices=new Map,this.pendingUpdates=new Set,this.stats={totalInstances:0,activeGroups:0,drawCalls:0,instancesRendered:0,batchingEfficiency:0,memoryUsage:0,updateTime:0,renderTime:0},this.frameCounter=0,this.lastUpdateFrame=0,this.tempMatrix=new $e,this.tempVector3=new L,this.tempQuaternion=new xn,console.log("InstancedRenderer initialized with max instances:",e)}getInstanceGroup(e,t,i,n){return this.instanceGroups.has(e)||this.createInstanceGroup(e,t,i,n),this.instanceGroups.get(e)}createInstanceGroup(e,t,i,n){try{const r={geometry:t,material:i,instances:new Map,instancedMesh:null,maxCount:this.config.maxInstancesPerBatch,currentCount:0,needsUpdate:!1,visible:!0,scene:n,matrices:new Float32Array(this.config.maxInstancesPerBatch*16),colors:new Float32Array(this.config.maxInstancesPerBatch*4),visibility:new Float32Array(this.config.maxInstancesPerBatch),lastUpdateFrame:0,updateCount:0,renderCount:0};r.instancedMesh=new Ym(t,i,this.config.maxInstancesPerBatch),r.instancedMesh.userData.instanceGroup=r,r.instancedMesh.userData.geometryKey=e,r.instancedMesh.castShadow=!0,r.instancedMesh.receiveShadow=!1,r.instancedMesh.frustumCulled=this.config.frustumCulling;const a=new $e().makeScale(0,0,0);for(let o=0;o<this.config.maxInstancesPerBatch;o++)r.instancedMesh.setMatrixAt(o,a),r.instancedMesh.setColorAt(o,new Te(0,1,0));return r.instancedMesh.instanceMatrix.needsUpdate=!0,r.instancedMesh.instanceColor&&(r.instancedMesh.instanceColor.needsUpdate=!0),n.add(r.instancedMesh),this.instanceGroups.set(e,r),this.freeInstanceIndices.set(e,Array.from({length:this.config.maxInstancesPerBatch},(o,l)=>l)),console.log(`Created instance group for geometry: ${e} with ${this.config.maxInstancesPerBatch} instances`),r}catch(r){return console.error(`Failed to create instance group for ${e}:`,r),null}}addInstance(e,t,i){var n,r,a,o;try{if(!this.config.enabled)return!1;const l=this.getInstanceGroup(t,e.geometry,((r=(n=e.material)==null?void 0:n.getMaterial)==null?void 0:r.call(n))||e.material,i);if(!l||l.currentCount>=l.maxCount)return console.warn(`Cannot add instance: group full or invalid for ${t}`),!1;const h=this.freeInstanceIndices.get(t);if(!h||h.length===0)return console.warn(`No free instance indices for ${t}`),!1;const c=h.pop(),u=e.id||((a=e.mesh)==null?void 0:a.uuid)||`instance_${Date.now()}_${Math.random()}`,d={id:u,index:c,group:l,geometryKey:t,characterData:e,position:((o=e.position)==null?void 0:o.clone())||new L,rotation:new _t,scale:new L(1,1,1),color:new Te(0,1,0),visible:!0,needsMatrixUpdate:!0,lastUpdateFrame:0};return l.instances.set(u,d),this.activeInstances.set(u,d),l.currentCount++,this.updateInstanceMatrix(d),this.pendingUpdates.add(u),this.stats.totalInstances++,u}catch(l){return console.error("Failed to add instance:",l),!1}}updateInstanceMatrix(e){!e||!e.group||(this.tempMatrix.compose(e.position,this.tempQuaternion.setFromEuler(e.rotation),e.scale),e.group.instancedMesh.setMatrixAt(e.index,this.tempMatrix),e.group.instancedMesh.setColorAt(e.index,e.color),e.needsMatrixUpdate=!1,e.lastUpdateFrame=this.frameCounter,e.group.needsUpdate=!0)}updateInstancePosition(e,t){const i=this.activeInstances.get(e);return i?(i.position.copy(t),i.needsMatrixUpdate=!0,this.pendingUpdates.add(e),!0):!1}updateInstanceColor(e,t){const i=this.activeInstances.get(e);return i?(i.color.copy(t),i.needsMatrixUpdate=!0,this.pendingUpdates.add(e),!0):!1}setInstanceVisibility(e,t){const i=this.activeInstances.get(e);return i?(i.visible=t,t?i.scale.set(1,1,1):i.scale.set(0,0,0),i.needsMatrixUpdate=!0,this.pendingUpdates.add(e),!0):!1}removeInstance(e){try{const t=this.activeInstances.get(e);if(!t)return!1;const i=t.group,n=t.geometryKey;this.tempMatrix.makeScale(0,0,0),i.instancedMesh.setMatrixAt(t.index,this.tempMatrix);const r=this.freeInstanceIndices.get(n);return r&&r.push(t.index),i.instances.delete(e),this.activeInstances.delete(e),this.pendingUpdates.delete(e),i.currentCount--,i.needsUpdate=!0,this.stats.totalInstances--,!0}catch(t){return console.error("Failed to remove instance:",t),!1}}update(e){if(!this.config.enabled||!this.config.autoUpdate)return;this.frameCounter++;const t=performance.now();if(this.frameCounter%this.config.updateFrequency!==0)return;let i=0;for(const n of this.pendingUpdates){const r=this.activeInstances.get(n);r&&r.needsMatrixUpdate&&(this.updateInstanceMatrix(r),i++)}this.pendingUpdates.clear();for(const[n,r]of this.instanceGroups)r.needsUpdate&&(r.instancedMesh.instanceMatrix.needsUpdate=!0,r.instancedMesh.instanceColor&&(r.instancedMesh.instanceColor.needsUpdate=!0),r.needsUpdate=!1,r.lastUpdateFrame=this.frameCounter,r.updateCount++),r.instancedMesh.count=r.currentCount;this.updateStats(i,performance.now()-t),this.lastUpdateFrame=this.frameCounter}batchUpdateInstances(e){const t=performance.now();let i=0;for(const n of e){const r=this.activeInstances.get(n.instanceId);r&&(n.position&&r.position.copy(n.position),n.rotation&&r.rotation.copy(n.rotation),n.scale&&r.scale.copy(n.scale),n.color&&r.color.copy(n.color),n.visible!==void 0&&(r.visible=n.visible,n.visible||r.scale.set(0,0,0)),r.needsMatrixUpdate=!0,this.pendingUpdates.add(n.instanceId),i++)}console.log(`Batch updated ${i} instances in ${(performance.now()-t).toFixed(2)}ms`)}cullInstances(e,t=null){if(!this.config.frustumCulling)return;let i=0;for(const[n,r]of this.activeInstances){let a=!1;t&&(a=e.position.distanceTo(r.position)>t),a!==!r.visible&&(this.setInstanceVisibility(n,!a),a&&i++)}return i}getInstancesByGeometry(e){const t=this.instanceGroups.get(e);return t?Array.from(t.instances.values()):[]}getAllInstances(){return Array.from(this.activeInstances.values())}updateStats(e,t){this.stats.activeGroups=this.instanceGroups.size,this.stats.drawCalls=this.instanceGroups.size,this.stats.instancesRendered=this.stats.totalInstances,this.stats.updateTime=t;const i=this.stats.totalInstances;this.stats.batchingEfficiency=i>0?(i-this.stats.drawCalls)/i*100:0,this.stats.memoryUsage=this.stats.activeGroups*this.config.maxInstancesPerBatch*(16*4+4*4)}setEnabled(e){this.config.enabled=e;for(const[t,i]of this.instanceGroups)i.instancedMesh.visible=e&&i.visible;console.log(`Instanced rendering ${e?"enabled":"disabled"}`)}updateConfig(e){this.config={...this.config,...e},console.log("InstancedRenderer configuration updated:",this.config)}getStats(){return{...this.stats,config:this.config,groupCount:this.instanceGroups.size,averageInstancesPerGroup:this.instanceGroups.size>0?this.stats.totalInstances/this.instanceGroups.size:0}}getDebugInfo(){const e={groups:[],performance:this.getStats(),memoryBreakdown:{}};for(const[t,i]of this.instanceGroups)e.groups.push({geometryKey:t,instanceCount:i.currentCount,maxCount:i.maxCount,utilization:i.currentCount/i.maxCount*100,updateCount:i.updateCount,renderCount:i.renderCount,needsUpdate:i.needsUpdate});return e}clear(){try{console.log("Clearing all instanced renderer data...");for(const e of this.activeInstances.keys())this.removeInstance(e);for(const[e,t]of this.instanceGroups)t.scene&&t.instancedMesh&&t.scene.remove(t.instancedMesh),t.instancedMesh&&(t.instancedMesh.geometry&&t.instancedMesh.geometry.dispose(),t.instancedMesh.material&&(Array.isArray(t.instancedMesh.material)?t.instancedMesh.material.forEach(i=>i.dispose()):t.instancedMesh.material.dispose()));this.instanceGroups.clear(),this.activeInstances.clear(),this.freeInstanceIndices.clear(),this.pendingUpdates.clear(),this.stats={totalInstances:0,activeGroups:0,drawCalls:0,instancesRendered:0,batchingEfficiency:0,memoryUsage:0,updateTime:0,renderTime:0},console.log("InstancedRenderer cleared successfully")}catch(e){console.error("Failed to clear InstancedRenderer:",e)}}dispose(){this.clear(),console.log("InstancedRenderer disposed")}}class _g{constructor(){this.config={enabled:!0,targetFPS:60,minFPS:30,maxFPS:120,adjustmentInterval:2e3,fpsHistorySize:10,aggressiveMode:!1,thresholds:{excellent:80,good:70,acceptable:60,poor:50,critical:30},adjustments:{pixelRatio:{levels:[.5,.75,1,1.25,1.5],current:2,weight:.3},postProcessing:{enabled:!0,bloomQuality:"medium",depthOfFieldEnabled:!0,weight:.25},lod:{enabled:!0,aggressiveness:1,updateFrequency:60,weight:.2},frustumCulling:{enabled:!0,margin:2,updateFrequency:30,weight:.15},rainSystem:{density:120,spawnRate:10,maxActive:200,weight:.1}}},this.performance={fpsHistory:[],averageFPS:60,minFPS:60,maxFPS:60,currentFPS:60,frameTimeHistory:[],averageFrameTime:16.67,renderTime:0,drawCalls:0,triangles:0,qualityScore:1,performanceRating:"good",lastAdjustment:0,adjustmentCount:0},this.systems={renderer:null,sceneManager:null,matrixRainSystem:null,lodManager:null,frustumCuller:null,postProcessingManager:null},this.qualityLevels={minimal:{name:"Minimal",pixelRatio:.5,postProcessing:!1,bloom:!1,depthOfField:!1,lodAggressiveness:2,rainDensity:50,rainSpawnRate:5,maxActiveCharacters:100},low:{name:"Low",pixelRatio:.75,postProcessing:!0,bloom:!1,depthOfField:!1,lodAggressiveness:1.5,rainDensity:80,rainSpawnRate:7,maxActiveCharacters:150},medium:{name:"Medium",pixelRatio:1,postProcessing:!0,bloom:!0,depthOfField:!1,lodAggressiveness:1,rainDensity:120,rainSpawnRate:10,maxActiveCharacters:200},high:{name:"High",pixelRatio:1.25,postProcessing:!0,bloom:!0,depthOfField:!0,lodAggressiveness:.8,rainDensity:150,rainSpawnRate:12,maxActiveCharacters:250},ultra:{name:"Ultra",pixelRatio:1.5,postProcessing:!0,bloom:!0,depthOfField:!0,lodAggressiveness:.6,rainDensity:200,rainSpawnRate:15,maxActiveCharacters:300}},this.currentQuality="medium",this.targetQuality="medium",this.isAdjusting=!1,this.lastCheck=Date.now(),this.frameCount=0,this.lastFrameTime=performance.now(),console.log("QualityManager initialized")}initialize(e){return this.systems={...this.systems,...e},this.performance.currentFPS=this.config.targetFPS,this.performance.averageFPS=this.config.targetFPS,this.applyQualityLevel(this.currentQuality),console.log(`Quality Manager initialized with target FPS: ${this.config.targetFPS}`),console.log(`Current quality level: ${this.currentQuality}`),!0}update(e){if(!this.config.enabled)return;this.frameCount++;const t=performance.now(),i=t-this.lastFrameTime;this.lastFrameTime=t,e>0&&(this.performance.currentFPS=1e3/e),this.performance.fpsHistory.push(this.performance.currentFPS),this.performance.frameTimeHistory.push(i),this.performance.fpsHistory.length>this.config.fpsHistorySize&&(this.performance.fpsHistory.shift(),this.performance.frameTimeHistory.shift()),this.updatePerformanceStatistics(),t-this.lastCheck>=this.config.adjustmentInterval&&(this.checkAndAdjustQuality(),this.lastCheck=t),this.updatePerformanceRating()}updatePerformanceStatistics(){if(this.performance.fpsHistory.length===0)return;const e=this.performance.fpsHistory.reduce((n,r)=>n+r,0);this.performance.averageFPS=e/this.performance.fpsHistory.length;const t=this.performance.frameTimeHistory.reduce((n,r)=>n+r,0);this.performance.averageFrameTime=t/this.performance.frameTimeHistory.length,this.performance.minFPS=Math.min(...this.performance.fpsHistory),this.performance.maxFPS=Math.max(...this.performance.fpsHistory);const i=this.performance.averageFPS/this.config.targetFPS;this.performance.qualityScore=Math.min(1,Math.max(0,i))}updatePerformanceRating(){const t=this.performance.averageFPS/this.config.targetFPS*100;t>=this.config.thresholds.excellent?this.performance.performanceRating="excellent":t>=this.config.thresholds.good?this.performance.performanceRating="good":t>=this.config.thresholds.acceptable?this.performance.performanceRating="acceptable":t>=this.config.thresholds.poor?this.performance.performanceRating="poor":this.performance.performanceRating="critical"}checkAndAdjustQuality(){if(this.isAdjusting||this.performance.fpsHistory.length<3)return;const e=this.performance.averageFPS,t=this.config.targetFPS,i=e/t;let n=this.currentQuality,r=!1;i<.6?(n=this.getLowerQualityLevel(this.currentQuality),r=n!==this.currentQuality,r&&console.log(`Performance poor (${e.toFixed(1)} FPS), reducing quality to ${n}`)):i>.85&&this.performance.minFPS>t*.8&&(n=this.getHigherQualityLevel(this.currentQuality),r=n!==this.currentQuality,r&&console.log(`Performance excellent (${e.toFixed(1)} FPS), increasing quality to ${n}`)),r&&this.adjustQuality(n)}getLowerQualityLevel(e){const t=["minimal","low","medium","high","ultra"],i=t.indexOf(e);return i>0?t[i-1]:e}getHigherQualityLevel(e){const t=["minimal","low","medium","high","ultra"],i=t.indexOf(e);return i<t.length-1?t[i+1]:e}adjustQuality(e){if(!(this.isAdjusting||e===this.currentQuality)){this.isAdjusting=!0,this.targetQuality=e;try{this.applyQualityLevel(e),this.currentQuality=e,this.performance.adjustmentCount++,this.performance.lastAdjustment=Date.now(),console.log(`Quality adjusted to ${e} (adjustment #${this.performance.adjustmentCount})`)}catch(t){console.error("Failed to adjust quality:",t)}finally{this.isAdjusting=!1}this.performance.fpsHistory.length=0,this.performance.frameTimeHistory.length=0}}applyQualityLevel(e){const t=this.qualityLevels[e];if(!t){console.warn(`Unknown quality level: ${e}`);return}try{this.systems.renderer&&this.systems.renderer.setPixelRatio(Math.min(t.pixelRatio,window.devicePixelRatio)),this.systems.postProcessingManager?(this.systems.postProcessingManager.setEnabled(t.postProcessing),this.systems.postProcessingManager.setBloomEnabled(t.bloom),this.systems.postProcessingManager.setDepthOfFieldEnabled(t.depthOfField)):this.systems.sceneManager&&(this.systems.sceneManager.setPostProcessingEnabled(t.postProcessing),this.systems.sceneManager.setBloomEnabled(t.bloom),this.systems.sceneManager.setDepthOfFieldEnabled(t.depthOfField)),this.systems.lodManager&&this.systems.lodManager.updateConfig({enabled:!0,levels:this.systems.lodManager.config.levels.map(i=>({...i,distance:i.distance*t.lodAggressiveness}))}),this.systems.matrixRainSystem&&this.systems.matrixRainSystem.updateConfig({targetDensity:t.rainDensity,spawnRate:t.rainSpawnRate,maxActiveCharacters:t.maxActiveCharacters}),this.systems.instancedRenderer&&this.systems.instancedRenderer.updateConfig({maxInstancesPerBatch:t.maxActiveCharacters})}catch(i){console.error(`Failed to apply quality level ${e}:`,i)}}setQualityLevel(e){return this.qualityLevels[e]?(this.adjustQuality(e),!0):(console.warn(`Invalid quality level: ${e}`),!1)}setEnabled(e){this.config.enabled=e,console.log(`Automatic quality adjustment ${e?"enabled":"disabled"}`)}setTargetFPS(e){this.config.targetFPS=Math.max(30,Math.min(120,e)),console.log(`Target FPS updated to ${this.config.targetFPS}`),this.performance.fpsHistory.length=0}getPerformanceInfo(){return{fps:{current:this.performance.currentFPS,average:this.performance.averageFPS,min:this.performance.minFPS,max:this.performance.maxFPS,target:this.config.targetFPS},quality:{current:this.currentQuality,target:this.targetQuality,score:this.performance.qualityScore,rating:this.performance.performanceRating},system:{enabled:this.config.enabled,adjustmentCount:this.performance.adjustmentCount,lastAdjustment:this.performance.lastAdjustment,isAdjusting:this.isAdjusting}}}getQualityLevels(){return Object.keys(this.qualityLevels)}getDetailedStats(){return{performance:this.performance,config:this.config,qualityLevels:this.qualityLevels,currentQuality:this.currentQuality,systems:Object.keys(this.systems).filter(e=>this.systems[e]!==null)}}runBenchmark(e=5e3){return new Promise(t=>{console.log(`Starting performance benchmark (${e}ms)`);const i=this.currentQuality,n={},r=this.config.enabled;this.config.enabled=!1;const a=(c,u)=>{this.applyQualityLevel(c),this.performance.fpsHistory.length=0;const d=Date.now(),m=setInterval(()=>{Date.now()-d>=1e3&&(clearInterval(m),n[c]={averageFPS:this.performance.averageFPS,minFPS:this.performance.minFPS,maxFPS:this.performance.maxFPS,stability:this.performance.maxFPS-this.performance.minFPS},u())},100)},o=["minimal","low","medium","high","ultra"];let l=0;const h=()=>{if(l>=o.length){this.applyQualityLevel(i),this.currentQuality=i,this.config.enabled=r,console.log("Benchmark completed:",n),t(n);return}a(o[l],()=>{l++,h()})};h()})}updateConfig(e){this.config={...this.config,...e},console.log("QualityManager configuration updated")}dispose(){this.config.enabled=!1,this.performance.fpsHistory.length=0,this.performance.frameTimeHistory.length=0,console.log("QualityManager disposed")}}class Mg{constructor(e,t,i){this.renderer=e,this.scene=t,this.camera=i,this.config={enabled:!0,strength:.8,samples:8,maxVelocity:50,minVelocity:.1,trailLength:.5,fadeRate:.95,characterTrails:{enabled:!0,maxTrailLength:8,trailSpacing:.3,opacityFalloff:.7,scaleFalloff:.9,colorShift:.1}},this.motionBlurTargets={current:new bt(1024,1024,{minFilter:dt,magFilter:dt,format:Pt,type:Bt}),previous:new bt(1024,1024,{minFilter:dt,magFilter:dt,format:Pt,type:Bt})},this.velocityData=new Map,this.previousPositions=new Map,this.frameCount=0,this.characterTrails=new Map,this.trailPool=[],this.motionBlurMaterial=null,this.velocityMaterial=null,this.trailMaterials=new Map,this.stats={trackedObjects:0,activeTrails:0,trailSegments:0,renderTime:0,updateTime:0},this.initializeShaders(),this.initializeTrailSystem(),this.updateRenderTargetSize(),console.log("MotionBlurManager initialized")}initializeShaders(){this.velocityMaterial=new rt({uniforms:{previousMatrix:{value:new $e},currentMatrix:{value:new $e},projectionMatrix:{value:this.camera.projectionMatrix},viewMatrix:{value:this.camera.matrixWorldInverse}},vertexShader:`
                uniform mat4 previousMatrix;
                uniform mat4 currentMatrix;
                uniform mat4 projectionMatrix;
                uniform mat4 viewMatrix;
                
                varying vec4 vCurrentPosition;
                varying vec4 vPreviousPosition;
                
                void main() {
                    vec4 worldPosition = currentMatrix * vec4(position, 1.0);
                    vec4 previousWorldPosition = previousMatrix * vec4(position, 1.0);
                    
                    vCurrentPosition = projectionMatrix * viewMatrix * worldPosition;
                    vPreviousPosition = projectionMatrix * viewMatrix * previousWorldPosition;
                    
                    gl_Position = vCurrentPosition;
                }
            `,fragmentShader:`
                varying vec4 vCurrentPosition;
                varying vec4 vPreviousPosition;
                
                void main() {
                    vec2 currentPos = (vCurrentPosition.xy / vCurrentPosition.w) * 0.5 + 0.5;
                    vec2 previousPos = (vPreviousPosition.xy / vPreviousPosition.w) * 0.5 + 0.5;
                    
                    vec2 velocity = currentPos - previousPos;
                    
                    // Encode velocity in RG channels, depth in B channel
                    gl_FragColor = vec4(velocity, gl_FragCoord.z, 1.0);
                }
            `}),this.motionBlurMaterial=new rt({uniforms:{tCurrent:{value:null},tPrevious:{value:null},tVelocity:{value:null},strength:{value:this.config.strength},maxSamples:{value:this.config.samples}},vertexShader:`
                varying vec2 vUv;
                
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform sampler2D tCurrent;
                uniform sampler2D tPrevious;
                uniform sampler2D tVelocity;
                uniform float strength;
                uniform int maxSamples;
                
                varying vec2 vUv;
                
                void main() {
                    vec4 velocityDepth = texture2D(tVelocity, vUv);
                    vec2 velocity = velocityDepth.xy;
                    
                    float velocityMagnitude = length(velocity);
                    
                    if (velocityMagnitude < 0.001) {
                        gl_FragColor = texture2D(tCurrent, vUv);
                        return;
                    }
                    
                    vec4 currentColor = texture2D(tCurrent, vUv);
                    vec4 blurredColor = currentColor;
                    
                    float samples = min(float(maxSamples), velocityMagnitude * 100.0);
                    
                    for (int i = 1; i <= 16; i++) {
                        if (float(i) > samples) break;
                        
                        float t = float(i) / samples;
                        vec2 sampleUV = vUv - velocity * t * strength;
                        
                        if (sampleUV.x >= 0.0 && sampleUV.x <= 1.0 && 
                            sampleUV.y >= 0.0 && sampleUV.y <= 1.0) {
                            vec4 sampleColor = texture2D(tCurrent, sampleUV);
                            blurredColor += sampleColor;
                        }
                    }
                    
                    blurredColor /= (samples + 1.0);
                    
                    gl_FragColor = mix(currentColor, blurredColor, strength);
                }
            `})}initializeTrailSystem(){for(let e=0;e<100;e++)this.trailPool.push(this.createTrailSegment())}createTrailSegment(){return{mesh:null,position:new L,velocity:new L,age:0,maxAge:1e3,opacity:1,scale:1,active:!1}}updateRenderTargetSize(){const e=this.renderer.getSize(new te),t=this.renderer.getPixelRatio(),i=e.width*t,n=e.height*t;this.motionBlurTargets.current.setSize(i,n),this.motionBlurTargets.previous.setSize(i,n)}trackObject(e,t){if(!this.config.enabled)return;const i=e.position.clone(),n=this.previousPositions.get(t);if(n){const r=new L().subVectors(i,n),a=r.length();this.velocityData.set(t,{velocity:r.clone(),magnitude:a,position:i.clone(),lastUpdate:this.frameCount}),this.config.characterTrails.enabled&&a>this.config.minVelocity&&this.updateCharacterTrail(e,t,r)}this.previousPositions.set(t,i.clone())}updateCharacterTrail(e,t,i){let n=this.characterTrails.get(t);for(n||(n={segments:[],lastSpawnPosition:e.position.clone(),totalLength:0},this.characterTrails.set(t,n)),e.position.distanceTo(n.lastSpawnPosition)>=this.config.characterTrails.trailSpacing&&(this.spawnTrailSegment(e,n,i),n.lastSpawnPosition.copy(e.position)),this.updateTrailSegments(n);n.segments.length>this.config.characterTrails.maxTrailLength;){const a=n.segments.shift();this.returnTrailSegmentToPool(a)}}spawnTrailSegment(e,t,i){const n=this.getTrailSegmentFromPool();if(n){if(n.position.copy(e.position),n.velocity.copy(i),n.age=0,n.maxAge=800+Math.random()*400,n.opacity=1,n.scale=1,n.active=!0,!n.mesh&&e.geometry&&e.material){const r=this.getTrailMaterial(e.material);n.mesh=new gt(e.geometry,r),n.mesh.position.copy(n.position),n.mesh.scale.copy(e.scale),this.scene.add(n.mesh)}t.segments.push(n)}}getTrailMaterial(e){const t=e.uuid;if(this.trailMaterials.has(t))return this.trailMaterials.get(t);let i;return e.isMeshBasicMaterial||e.isShaderMaterial?(i=e.clone(),i.transparent=!0,i.opacity=.6,i.depthWrite=!1,i.blending=In,i.color&&i.color.multiplyScalar(.8)):i=new Sn({color:65280,transparent:!0,opacity:.5,depthWrite:!1,blending:In}),this.trailMaterials.set(t,i),i}updateTrailSegments(e){for(let i=e.segments.length-1;i>=0;i--){const n=e.segments[i];if(!n.active)continue;n.age+=16;const r=n.age/n.maxAge;n.opacity=Math.max(0,1-r),n.scale=1-r*(1-this.config.characterTrails.scaleFalloff),n.mesh&&(n.mesh.material.opacity=n.opacity*.6,n.mesh.scale.setScalar(n.scale),n.mesh.visible=n.opacity>.01),r>=1&&(this.returnTrailSegmentToPool(n),e.segments.splice(i,1))}}getTrailSegmentFromPool(){for(const t of this.trailPool)if(!t.active)return t.active=!0,t;const e=this.createTrailSegment();return this.trailPool.push(e),e.active=!0,e}returnTrailSegmentToPool(e){e.active=!1,e.age=0,e.opacity=1,e.scale=1,e.mesh&&(e.mesh.visible=!1)}update(e,t=[]){if(!this.config.enabled)return;const i=performance.now();this.frameCount++;let n=0;for(const o of t)o.mesh&&o.mesh.visible&&(this.trackObject(o.mesh,o.id||o.mesh.uuid),n++);let r=0,a=0;for(const[o,l]of this.characterTrails)l.segments.length>0?(this.updateTrailSegments(l),r++,a+=l.segments.length):this.characterTrails.delete(o);this.stats.trackedObjects=n,this.stats.activeTrails=r,this.stats.trailSegments=a,this.stats.updateTime=performance.now()-i}render(){if(!this.config.enabled)return null;const e=performance.now();return this.stats.renderTime=performance.now()-e,this.motionBlurTargets.current.texture}clearCharacterTrail(e){const t=this.characterTrails.get(e);if(t){for(const i of t.segments)this.returnTrailSegmentToPool(i);this.characterTrails.delete(e)}}setEnabled(e){if(this.config.enabled=e,!e)for(const[t,i]of this.characterTrails)for(const n of i.segments)n.mesh&&(n.mesh.visible=!1);console.log(`Motion blur ${e?"enabled":"disabled"}`)}setStrength(e){this.config.strength=Math.max(0,Math.min(1,e)),this.motionBlurMaterial&&(this.motionBlurMaterial.uniforms.strength.value=this.config.strength)}updateTrailConfig(e){this.config.characterTrails={...this.config.characterTrails,...e},console.log("Motion blur trail configuration updated")}updateConfig(e){this.config={...this.config,...e},this.motionBlurMaterial&&(this.motionBlurMaterial.uniforms.strength.value=this.config.strength,this.motionBlurMaterial.uniforms.maxSamples.value=this.config.samples),console.log("Motion blur configuration updated")}getStats(){return{...this.stats,config:this.config,trailPoolSize:this.trailPool.length,activeTrailObjects:this.characterTrails.size,velocityDataSize:this.velocityData.size,frameCount:this.frameCount}}getDebugInfo(){const e=[];for(const[t,i]of this.characterTrails)e.push({characterId:t,segmentCount:i.segments.length,totalLength:i.totalLength,activeSegments:i.segments.filter(n=>n.active).length});return{stats:this.getStats(),trails:e.slice(0,10),velocityObjects:Array.from(this.velocityData.keys()).slice(0,10)}}dispose(){this.motionBlurTargets.current.dispose(),this.motionBlurTargets.previous.dispose(),this.motionBlurMaterial&&this.motionBlurMaterial.dispose(),this.velocityMaterial&&this.velocityMaterial.dispose();for(const e of this.trailMaterials.values())e.dispose();for(const e of this.trailPool)e.mesh&&(e.mesh.parent&&e.mesh.parent.remove(e.mesh),e.mesh.geometry&&e.mesh.geometry.dispose(),e.mesh.material&&e.mesh.material.dispose());this.velocityData.clear(),this.previousPositions.clear(),this.characterTrails.clear(),this.trailMaterials.clear(),this.trailPool.length=0,console.log("MotionBlurManager disposed")}}class bg{constructor(){this.presets={potato:{name:"Potato Mode",description:"Minimum quality for very low-end hardware",targetFPS:30,icon:"🥔",settings:{rendering:{pixelRatio:.4,antialias:!1,shadowMap:!1,logarithmicDepthBuffer:!1},postProcessing:{enabled:!1,bloom:!1,depthOfField:!1,fxaa:!1},matrixRain:{density:30,spawnRate:3,maxActiveCharacters:50,poolSize:100},lod:{enabled:!0,aggressiveness:3,levels:[{name:"minimal",distance:10,curveSegments:1,detail:.1},{name:"low",distance:1/0,curveSegments:1,detail:.1}]},frustumCulling:{enabled:!0,margin:.5,updateFrequency:15},instancedRendering:{enabled:!1,maxInstancesPerBatch:50},motionBlur:{enabled:!1,characterTrails:{enabled:!1}},qualityAdjustment:{enabled:!0,targetFPS:30,aggressiveMode:!0}}},low:{name:"Low Quality",description:"Basic quality for entry-level hardware",targetFPS:45,icon:"📱",settings:{rendering:{pixelRatio:.6,antialias:!1,shadowMap:!1,logarithmicDepthBuffer:!1},postProcessing:{enabled:!0,bloom:!1,depthOfField:!1,fxaa:!0},matrixRain:{density:60,spawnRate:5,maxActiveCharacters:100,poolSize:150},lod:{enabled:!0,aggressiveness:2,levels:[{name:"low",distance:15,curveSegments:1,detail:.3},{name:"minimal",distance:40,curveSegments:1,detail:.2},{name:"minimal",distance:1/0,curveSegments:1,detail:.1}]},frustumCulling:{enabled:!0,margin:1,updateFrequency:20},instancedRendering:{enabled:!0,maxInstancesPerBatch:100},motionBlur:{enabled:!1,characterTrails:{enabled:!1}},qualityAdjustment:{enabled:!0,targetFPS:45,aggressiveMode:!0}}},medium:{name:"Medium Quality",description:"Balanced quality and performance",targetFPS:60,icon:"💻",settings:{rendering:{pixelRatio:1,antialias:!0,shadowMap:!0,logarithmicDepthBuffer:!1},postProcessing:{enabled:!0,bloom:!0,depthOfField:!1,fxaa:!0},matrixRain:{density:120,spawnRate:10,maxActiveCharacters:200,poolSize:250},lod:{enabled:!0,aggressiveness:1,levels:[{name:"high",distance:15,curveSegments:4,detail:.8},{name:"medium",distance:30,curveSegments:2,detail:.6},{name:"low",distance:50,curveSegments:1,detail:.4},{name:"minimal",distance:1/0,curveSegments:1,detail:.2}]},frustumCulling:{enabled:!0,margin:2,updateFrequency:30},instancedRendering:{enabled:!0,maxInstancesPerBatch:200},motionBlur:{enabled:!0,strength:.6,characterTrails:{enabled:!0,maxTrailLength:4,opacityFalloff:.8}},qualityAdjustment:{enabled:!0,targetFPS:60,aggressiveMode:!1}}},gtx1060:{name:"GTX 1060 Optimized",description:"Optimized for GTX 1060 - 60fps target with <200MB memory",targetFPS:60,icon:"🎯",settings:{rendering:{pixelRatio:1,antialias:!0,shadowMap:!0,logarithmicDepthBuffer:!1},postProcessing:{enabled:!0,bloom:!0,depthOfField:!1,fxaa:!0},matrixRain:{density:100,spawnRate:8,maxActiveCharacters:275,poolSize:200},lod:{enabled:!0,aggressiveness:1.2,levels:[{name:"high",distance:25,curveSegments:3,detail:.9},{name:"medium",distance:45,curveSegments:2,detail:.6},{name:"low",distance:70,curveSegments:1,detail:.4},{name:"minimal",distance:120,curveSegments:1,detail:.2}]},frustumCulling:{enabled:!0,margin:.5,updateFrequency:3,aggressiveCulling:!0,maxDistance:150},instancedRendering:{enabled:!0,maxInstancesPerBatch:150},motionBlur:{enabled:!0,characterTrails:{enabled:!0,maxTrailLength:3,opacityFalloff:.9}},qualityAdjustment:{enabled:!0,targetFPS:60,adaptiveThreshold:58,criticalThreshold:50,aggressiveMode:!1},streams:{maxStreams:25,targetStreams:20,charactersPerStream:{min:8,max:11}},memory:{target:200*1024*1024,warning:180*1024*1024,optimizeTextures:!0,optimizeGeometry:!0}}},high:{name:"High Quality",description:"Enhanced visuals for modern hardware",targetFPS:60,icon:"🖥️",settings:{rendering:{pixelRatio:1.25,antialias:!0,shadowMap:!0,logarithmicDepthBuffer:!0},postProcessing:{enabled:!0,bloom:!0,depthOfField:!0,fxaa:!0},matrixRain:{density:180,spawnRate:15,maxActiveCharacters:300,poolSize:400},lod:{enabled:!0,aggressiveness:.7,levels:[{name:"ultra",distance:15,curveSegments:8,detail:1},{name:"high",distance:30,curveSegments:4,detail:.8},{name:"medium",distance:50,curveSegments:2,detail:.6},{name:"low",distance:75,curveSegments:1,detail:.4},{name:"minimal",distance:1/0,curveSegments:1,detail:.2}]},frustumCulling:{enabled:!0,margin:2.5,updateFrequency:60},instancedRendering:{enabled:!0,maxInstancesPerBatch:300},motionBlur:{enabled:!0,strength:.8,characterTrails:{enabled:!0,maxTrailLength:8,opacityFalloff:.7,scaleFalloff:.9}},qualityAdjustment:{enabled:!0,targetFPS:60,aggressiveMode:!1}}},ultra:{name:"Ultra Quality",description:"Maximum quality for high-end hardware",targetFPS:60,icon:"🎮",settings:{rendering:{pixelRatio:1.5,antialias:!0,shadowMap:!0,logarithmicDepthBuffer:!0},postProcessing:{enabled:!0,bloom:!0,depthOfField:!0,fxaa:!0},matrixRain:{density:250,spawnRate:20,maxActiveCharacters:400,poolSize:500},lod:{enabled:!0,aggressiveness:.5,levels:[{name:"ultra",distance:20,curveSegments:8,detail:1},{name:"high",distance:40,curveSegments:6,detail:.9},{name:"medium",distance:60,curveSegments:4,detail:.7},{name:"low",distance:80,curveSegments:2,detail:.5},{name:"minimal",distance:1/0,curveSegments:1,detail:.3}]},frustumCulling:{enabled:!0,margin:3,updateFrequency:60},instancedRendering:{enabled:!0,maxInstancesPerBatch:500},motionBlur:{enabled:!0,strength:1,samples:12,characterTrails:{enabled:!0,maxTrailLength:10,opacityFalloff:.6,scaleFalloff:.8}},qualityAdjustment:{enabled:!1,targetFPS:60,aggressiveMode:!1}}},benchmark:{name:"Benchmark Mode",description:"Stress test with maximum features enabled",targetFPS:120,icon:"🔥",settings:{rendering:{pixelRatio:2,antialias:!0,shadowMap:!0,logarithmicDepthBuffer:!0},postProcessing:{enabled:!0,bloom:!0,depthOfField:!0,fxaa:!0},matrixRain:{density:400,spawnRate:30,maxActiveCharacters:600,poolSize:800},lod:{enabled:!0,aggressiveness:.3,levels:[{name:"ultra",distance:25,curveSegments:12,detail:1},{name:"ultra",distance:50,curveSegments:8,detail:1},{name:"high",distance:75,curveSegments:6,detail:.9},{name:"medium",distance:100,curveSegments:4,detail:.7},{name:"low",distance:1/0,curveSegments:2,detail:.5}]},frustumCulling:{enabled:!0,margin:4,updateFrequency:120},instancedRendering:{enabled:!0,maxInstancesPerBatch:1e3},motionBlur:{enabled:!0,strength:1,samples:16,characterTrails:{enabled:!0,maxTrailLength:15,opacityFalloff:.5,scaleFalloff:.7}},qualityAdjustment:{enabled:!1,targetFPS:120,aggressiveMode:!1}}}},this.hardwareProfiles={integrated:["Intel","UHD","Iris","Vega"],"entry-level":["GTX 1050","GTX 1650","RX 550","RX 5500"],"mid-range":["GTX 1060","GTX 1660","RTX 2060","RX 580","RX 6600"],"high-end":["RTX 3070","RTX 4060","RX 6700","RX 7700"],enthusiast:["RTX 3080","RTX 4070","RTX 4080","RTX 4090","RX 6900","RX 7900"]},this.currentPreset="medium",this.customSettings=null,this.autoDetectedPreset=null,this.presetPerformance=new Map,this.performanceHistory=[],console.log("PerformancePresets initialized with",Object.keys(this.presets).length,"presets"),this.detectRecommendedPreset()}detectRecommendedPreset(){try{const e=document.createElement("canvas"),t=e.getContext("webgl")||e.getContext("experimental-webgl");if(t){const i=t.getExtension("WEBGL_debug_renderer_info");if(i){const n=t.getParameter(i.UNMASKED_RENDERER_GL),r=t.getParameter(i.UNMASKED_VENDOR_GL);console.log("Detected GPU:",n,"from",r);const a=`${r} ${n}`.toLowerCase();let o="medium";return this.matchesHardwareProfile(a,"integrated")?o="low":this.matchesHardwareProfile(a,"entry-level")?o="medium":this.matchesHardwareProfile(a,"mid-range")?o="high":(this.matchesHardwareProfile(a,"high-end")||this.matchesHardwareProfile(a,"enthusiast"))&&(o="ultra"),navigator.deviceMemory&&(navigator.deviceMemory<4?o=this.getLowerPreset(o):navigator.deviceMemory>=16&&(o=this.getHigherPreset(o))),this.autoDetectedPreset=o,console.log(`Recommended preset based on hardware: ${o}`),o}}}catch(e){console.warn("Hardware detection failed:",e)}return this.autoDetectedPreset="medium","medium"}matchesHardwareProfile(e,t){return this.hardwareProfiles[t].some(n=>e.includes(n.toLowerCase()))}getLowerPreset(e){const t=["potato","low","medium","high","ultra","benchmark"],i=t.indexOf(e);return i>0?t[i-1]:e}getHigherPreset(e){const t=["potato","low","medium","high","ultra","benchmark"],i=t.indexOf(e);return i<t.length-1?t[i+1]:e}applyPreset(e,t){const i=this.presets[e];if(!i)return console.warn(`Unknown preset: ${e}`),!1;try{console.log(`Applying preset: ${i.name} (${i.description})`);const n=i.settings;if(t.renderer&&n.rendering){const r=n.rendering;t.renderer.setPixelRatio(Math.min(r.pixelRatio,window.devicePixelRatio||1)),t.sceneManager&&t.sceneManager.updateRendererSettings&&t.sceneManager.updateRendererSettings({antialias:r.antialias,shadowMap:r.shadowMap,logarithmicDepthBuffer:r.logarithmicDepthBuffer})}if((t.postProcessingManager||t.sceneManager)&&n.postProcessing){const r=n.postProcessing,a=t.postProcessingManager||t.sceneManager;a.setEnabled&&a.setEnabled(r.enabled),a.setBloomEnabled&&a.setBloomEnabled(r.bloom),a.setDepthOfFieldEnabled&&a.setDepthOfFieldEnabled(r.depthOfField),a.setFXAAEnabled&&a.setFXAAEnabled(r.fxaa)}if(t.matrixRainSystem&&n.matrixRain){const r=n.matrixRain;t.matrixRainSystem.updateConfig({targetDensity:r.density,spawnRate:r.spawnRate,maxActiveCharacters:r.maxActiveCharacters,poolSize:r.poolSize})}if(t.lodManager&&n.lod){const r=n.lod;t.lodManager.updateConfig({enabled:r.enabled,levels:r.levels,aggressiveness:r.aggressiveness})}if(t.frustumCuller&&n.frustumCulling){const r=n.frustumCulling;t.frustumCuller.updateConfig({enabled:r.enabled,margin:r.margin,updateFrequency:r.updateFrequency})}if(t.instancedRenderer&&n.instancedRendering){const r=n.instancedRendering;t.instancedRenderer.setEnabled(r.enabled),t.instancedRenderer.updateConfig({maxInstancesPerBatch:r.maxInstancesPerBatch})}if(t.motionBlurManager&&n.motionBlur){const r=n.motionBlur;t.motionBlurManager.setEnabled(r.enabled),r.strength&&t.motionBlurManager.setStrength(r.strength),r.samples&&t.motionBlurManager.updateConfig({samples:r.samples}),r.characterTrails&&t.motionBlurManager.updateTrailConfig(r.characterTrails)}if(t.qualityManager&&n.qualityAdjustment){const r=n.qualityAdjustment;t.qualityManager.setEnabled(r.enabled),t.qualityManager.setTargetFPS(r.targetFPS),t.qualityManager.updateConfig({aggressiveMode:r.aggressiveMode})}return this.currentPreset=e,this.customSettings=null,console.log(`Successfully applied ${i.name} preset`),!0}catch(n){return console.error(`Failed to apply preset ${e}:`,n),!1}}getCurrentPreset(){return{name:this.currentPreset,preset:this.presets[this.currentPreset],isCustom:this.customSettings!==null,autoDetected:this.autoDetectedPreset}}getAvailablePresets(){return Object.keys(this.presets).map(e=>({key:e,name:this.presets[e].name,description:this.presets[e].description,icon:this.presets[e].icon,targetFPS:this.presets[e].targetFPS}))}getPresetSettings(e){const t=this.presets[e];return t?{...t.settings}:null}createCustomPreset(e,t,i){try{const n={name:e,description:t||"Custom user-defined preset",targetFPS:60,icon:"⚙️",settings:this.extractCurrentSettings(i)};return this.presets[`custom_${Date.now()}`]=n,console.log(`Created custom preset: ${e}`),!0}catch(n){return console.error("Failed to create custom preset:",n),!1}}extractCurrentSettings(e){const t={};try{if(e.renderer&&(t.rendering={pixelRatio:e.renderer.getPixelRatio(),antialias:!0,shadowMap:e.renderer.shadowMap.enabled,logarithmicDepthBuffer:!1}),e.matrixRainSystem){const i=e.matrixRainSystem.getSystemStats();t.matrixRain={density:i.system.configuredTargetDensity||120,spawnRate:i.system.configuredSpawnRate||10,maxActiveCharacters:200,poolSize:250}}return t}catch(i){return console.warn("Failed to extract some system settings:",i),t}}recordPerformance(e,t,i=0){if(!this.currentPreset)return;const n={fps:e,frameTime:t,memoryUsage:i,timestamp:Date.now()};this.presetPerformance.has(this.currentPreset)||this.presetPerformance.set(this.currentPreset,[]);const r=this.presetPerformance.get(this.currentPreset);r.push(n),r.length>100&&r.shift(),this.performanceHistory.push({preset:this.currentPreset,...n}),this.performanceHistory.length>1e3&&this.performanceHistory.shift()}getPerformanceAnalysis(){var t;const e={};for(const[i,n]of this.presetPerformance){if(n.length===0)continue;const r=n.map(o=>o.fps),a=n.map(o=>o.frameTime);e[i]={samples:n.length,averageFPS:r.reduce((o,l)=>o+l,0)/r.length,minFPS:Math.min(...r),maxFPS:Math.max(...r),averageFrameTime:a.reduce((o,l)=>o+l,0)/a.length,stability:Math.max(...r)-Math.min(...r),targetFPS:((t=this.presets[i])==null?void 0:t.targetFPS)||60}}return e}getRecommendedPreset(){const t=this.getPerformanceAnalysis()[this.currentPreset];if(!t)return this.autoDetectedPreset||"medium";const i=this.presets[this.currentPreset].targetFPS,n=t.averageFPS/i;if(n>1.2&&t.minFPS>i*.9){const r=this.getHigherPreset(this.currentPreset);if(r!==this.currentPreset)return{preset:r,reason:`Current preset running at ${Math.round(n*100)}% of target, can handle higher quality`}}if(n<.8||t.minFPS<i*.6){const r=this.getLowerPreset(this.currentPreset);if(r!==this.currentPreset)return{preset:r,reason:`Current preset running at ${Math.round(n*100)}% of target, consider lower quality`}}return{preset:this.currentPreset,reason:"Current preset performs well for your hardware"}}async benchmarkPresets(e,t=3e3){console.log("Starting preset benchmark...");const i={},n=this.currentPreset;for(const r of["potato","low","medium","high","ultra"]){console.log(`Benchmarking ${r}...`),this.applyPreset(r,e),await this.sleep(500);const a=Date.now();for(;Date.now()-a<t;)await this.sleep(100);const o=this.getPerformanceAnalysis()[r];o&&(i[r]=o)}return this.applyPreset(n,e),console.log("Benchmark complete:",i),i}sleep(e){return new Promise(t=>setTimeout(t,e))}getDebugInfo(){return{currentPreset:this.currentPreset,availablePresets:Object.keys(this.presets),autoDetectedPreset:this.autoDetectedPreset,hasCustomSettings:this.customSettings!==null,performanceHistory:this.performanceHistory.slice(-10),performanceAnalysis:this.getPerformanceAnalysis()}}dispose(){this.presetPerformance.clear(),this.performanceHistory.length=0,console.log("PerformancePresets disposed")}}class Cg{constructor(){this.errors=[],this.maxErrors=100,this.errorCounts=new Map,this.suppressedErrors=new Set,this.recoveryCallbacks=new Map,this.lastRecoveryAttempt=new Map,this.recoveryAttempts=new Map,this.maxRecoveryAttempts=3,this.systemHealth={webgl:"unknown",performance:"unknown",memory:"unknown",overall:"unknown"},this.config={enableConsoleLogging:!0,enableRecovery:!0,suppressRepeatedErrors:!0,suppressionThreshold:5,reportingInterval:3e4,memoryThreshold:100*1024*1024,fpsThreshold:15},this.setupGlobalHandlers(),this.startHealthMonitoring(),console.log("ErrorHandler initialized with graceful degradation support")}setupGlobalHandlers(){window.addEventListener("error",t=>{this.handleError("JavaScript Error",t.error||new Error(t.message),{filename:t.filename,lineno:t.lineno,colno:t.colno,source:"global"})}),window.addEventListener("unhandledrejection",t=>{this.handleError("Unhandled Promise Rejection",t.reason,{source:"promise"})});const e=document.querySelector("canvas");e&&(e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.handleWebGLContextLoss()}),e.addEventListener("webglcontextrestored",()=>{this.handleWebGLContextRestored()}))}handleError(e,t,i={}){const n={category:e,message:t.message||String(t),stack:t.stack,timestamp:Date.now(),context:i,id:this.generateErrorId(e,t.message)};if(!this.shouldSuppressError(n))return this.config.enableConsoleLogging&&console.error(`[${e}]`,t,i),this.storeError(n),this.config.enableRecovery&&this.attemptRecovery(e,n),this.updateSystemHealth(e,n),n}generateErrorId(e,t){const i=`${e}:${t}`;return btoa(i).slice(0,8)}shouldSuppressError(e){if(!this.config.suppressRepeatedErrors)return!1;const t=this.errorCounts.get(e.id)||0;return this.errorCounts.set(e.id,t+1),t>=this.config.suppressionThreshold?(this.suppressedErrors.add(e.id),!0):!1}storeError(e){this.errors.push(e),this.errors.length>this.maxErrors&&this.errors.shift()}attemptRecovery(e,t){const i=e.toLowerCase().replace(/\s+/g,"_"),n=this.recoveryCallbacks.get(i);if(!n)return!1;const r=this.recoveryAttempts.get(i)||0;if(r>=this.maxRecoveryAttempts)return console.warn(`Maximum recovery attempts reached for ${e}`),!1;const a=this.lastRecoveryAttempt.get(i)||0;if(Date.now()-a<5e3)return!1;try{if(console.log(`Attempting recovery for ${e} (attempt ${r+1})`),this.lastRecoveryAttempt.set(i,Date.now()),this.recoveryAttempts.set(i,r+1),n(t))return console.log(`Recovery successful for ${e}`),this.recoveryAttempts.set(i,0),!0;console.warn(`Recovery failed for ${e}`)}catch(l){console.error(`Recovery callback failed for ${e}:`,l)}return!1}registerRecovery(e,t){const i=e.toLowerCase().replace(/\s+/g,"_");this.recoveryCallbacks.set(i,t),console.log(`Recovery callback registered for ${e}`)}handleWebGLContextLoss(){console.warn("WebGL context lost - implementing graceful degradation"),this.systemHealth.webgl="critical",window.dispatchEvent(new CustomEvent("webgl-context-lost")),this.showUserNotification("Graphics Context Lost","The graphics context has been lost. The page will attempt to recover automatically.","warning")}handleWebGLContextRestored(){console.log("WebGL context restored"),this.systemHealth.webgl="good",window.dispatchEvent(new CustomEvent("webgl-context-restored")),this.showUserNotification("Graphics Recovered","The graphics context has been restored successfully.","success")}startHealthMonitoring(){setInterval(()=>{this.checkSystemHealth()},this.config.reportingInterval)}checkSystemHealth(){this.checkWebGLHealth(),this.checkPerformanceHealth(),this.checkMemoryHealth(),this.calculateOverallHealth(),this.handleHealthStatus()}updateSystemHealth(e,t){try{switch(e){case"WebGL":case"WebGL Context":this.systemHealth.webgl=t.severity==="critical"?"critical":"warning";break;case"Performance":case"Performance System Update":case"Matrix Rain Update":case"StreamManager Update":this.systemHealth.performance=t.severity==="critical"?"critical":"warning";break;case"Memory":case"Resource Loading":this.systemHealth.memory=t.severity==="critical"?"critical":"warning";break;case"Update Loop Critical":this.systemHealth.overall="critical",this.systemHealth.webgl="critical",this.systemHealth.performance="critical";break;default:t.severity==="critical"&&(this.systemHealth.overall="warning");break}this.calculateOverallHealth()}catch(i){console.error("Error updating system health:",i)}}checkWebGLHealth(){try{const e=document.querySelector("canvas");if(!e){this.systemHealth.webgl="critical";return}const t=e.getContext("webgl")||e.getContext("experimental-webgl");if(!t){this.systemHealth.webgl="critical";return}const i=t.getError();i!==t.NO_ERROR?(i===t.INVALID_FRAMEBUFFER_OPERATION?this.systemHealth.webgl="warning":this.systemHealth.webgl="warning",console.warn("WebGL error detected:",this.getWebGLErrorName(i))):this.systemHealth.webgl="good"}catch(e){this.systemHealth.webgl="critical",this.handleError("WebGL Health Check",e)}}checkPerformanceHealth(){try{if(window.matrixField&&window.matrixField.sceneManager){const e=window.matrixField.sceneManager.getPerformanceInfo();e&&e.fps?e.fps<this.config.fpsThreshold?this.systemHealth.performance="critical":e.fps<30?this.systemHealth.performance="warning":this.systemHealth.performance="good":this.systemHealth.performance="unknown"}else this.systemHealth.performance="unknown"}catch(e){this.systemHealth.performance="critical",this.handleError("Performance Health Check",e)}}checkMemoryHealth(){try{if(performance.memory){const e=performance.memory.usedJSHeapSize,t=performance.memory.totalJSHeapSize;e>this.config.memoryThreshold?(this.systemHealth.memory="warning",e/t>.9&&(this.systemHealth.memory="critical")):this.systemHealth.memory="good"}else this.systemHealth.memory="unknown"}catch(e){this.systemHealth.memory="critical",this.handleError("Memory Health Check",e)}}calculateOverallHealth(){const e=Object.values(this.systemHealth).filter(t=>t!=="unknown");e.includes("critical")?this.systemHealth.overall="critical":e.includes("warning")?this.systemHealth.overall="warning":e.every(t=>t==="good")?this.systemHealth.overall="good":this.systemHealth.overall="unknown"}getWebGLErrorName(e){return{1280:"GL_INVALID_ENUM",1281:"GL_INVALID_VALUE",1282:"GL_INVALID_OPERATION",1283:"GL_STACK_OVERFLOW",1284:"GL_STACK_UNDERFLOW",1285:"GL_OUT_OF_MEMORY",1286:"GL_INVALID_FRAMEBUFFER_OPERATION"}[e]||`GL_ERROR_${e.toString(16)}`}handleHealthStatus(){this.systemHealth.overall==="critical"?(console.warn("System health is critical, attempting emergency fallback"),this.triggerEmergencyFallback()):this.systemHealth.overall==="warning"&&(console.warn("System health degraded, monitoring closely"),this.triggerPerformanceFallback())}triggerEmergencyFallback(){try{window.dispatchEvent(new CustomEvent("emergency-fallback",{detail:{health:this.systemHealth}})),this.showUserNotification("System Emergency","Critical system issues detected. Switching to safe mode for stability.","error")}catch(e){console.error("Emergency fallback failed:",e)}}triggerPerformanceFallback(){try{if(window.matrixField&&window.matrixField.qualityManager){const e=window.matrixField.qualityManager.currentQuality,t=this.getLowerQualityLevel(e);t!==e&&(console.log(`Auto-reducing quality from ${e} to ${t}`),window.matrixField.qualityManager.setQualityLevel(t))}}catch(e){console.error("Performance fallback failed:",e)}}getLowerQualityLevel(e){const t=["minimal","low","medium","high","ultra"],i=t.indexOf(e);return i>0?t[i-1]:e}showUserNotification(e,t,i="info"){const n=document.createElement("div");n.className=`matrix-notification matrix-notification-${i}`,n.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            border: 1px solid #00aa00;
            border-radius: 4px;
            padding: 16px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 12px;
            max-width: 300px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;const r={info:"#00aa00",warning:"#ffaa00",error:"#ff4444",success:"#00ff44"};r[i]&&(n.style.borderColor=r[i],n.style.color=r[i]),n.innerHTML=`
            <div style="font-weight: bold; margin-bottom: 8px;">${e}</div>
            <div style="font-size: 11px; line-height: 1.4;">${t}</div>
            <div style="text-align: right; margin-top: 8px;">
                <button style="background: none; border: 1px solid; border-radius: 2px; color: inherit; font-family: inherit; font-size: 10px; cursor: pointer; padding: 2px 8px;" onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `,document.body.appendChild(n),setTimeout(()=>{n.parentElement&&n.remove()},1e4)}getErrorStats(){const e=Date.now(),t=this.errors.filter(n=>e-n.timestamp<3e5),i={};return this.errors.forEach(n=>{i[n.category]=(i[n.category]||0)+1}),{total:this.errors.length,recent:t.length,categories:i,suppressed:this.suppressedErrors.size,health:this.systemHealth}}getHealthReport(){return{systemHealth:{...this.systemHealth},errorCount:this.errors.length,recentErrors:this.errors.slice(-10),suppressedErrorCount:this.suppressedErrors.size,recoveryAttempts:Object.fromEntries(this.recoveryAttempts),timestamp:Date.now()}}clearErrors(){this.errors.length=0,this.errorCounts.clear(),this.suppressedErrors.clear(),this.recoveryAttempts.clear(),console.log("Error history cleared")}configure(e){this.config={...this.config,...e},console.log("ErrorHandler configuration updated:",this.config)}dispose(){window.removeEventListener("error",this.handleError),window.removeEventListener("unhandledrejection",this.handleError),this.errors.length=0,this.errorCounts.clear(),this.suppressedErrors.clear(),this.recoveryCallbacks.clear(),console.log("ErrorHandler disposed")}}class wg{constructor(e={}){this.config={targetFPS:60,minAcceptableFPS:45,criticalFPS:30,maxStreams:40,maxCharacters:400,fpsRollingAverageWindow:60,performanceCheckInterval:1e3,memoryCheckInterval:2e3,qualityAdjustmentThreshold:5,memoryWarningThreshold:200*1024*1024,memoryCriticalThreshold:400*1024*1024,enableWarnings:!0,warningCooldown:5e3,...e},this.fpsHistory=[],this.frameTimeHistory=[],this.lastFrameTime=performance.now(),this.frameCount=0,this.stats={fps:{current:60,average:60,min:60,max:60,rolling:[]},frameTime:{current:16.67,average:16.67,min:16.67,max:16.67,rolling:[]},memory:{used:0,textures:0,geometries:0,programs:0,total:0,lastCheck:0},performance:{level:"optimal",adjustmentCount:0,lastAdjustment:0,framesBelow:0,streamsLimited:0,charactersLimited:0},warnings:{totalIssued:0,lastWarning:0,recentWarnings:new Map}},this.limits={streamsEnforced:!1,charactersEnforced:!1,qualityReduced:!1,emergencyMode:!1},this.renderer=null,this.streamManager=null,this.qualityManager=null,this.lodManager=null,this.sceneManager=null,this.performanceTimer=null,this.memoryTimer=null,this.debugDisplay={enabled:!1,element:null,updateInterval:500},this.isRunning=!1,console.log("PerformanceMonitor initialized with targets:",{targetFPS:this.config.targetFPS,maxStreams:this.config.maxStreams,maxCharacters:this.config.maxCharacters})}start(){this.isRunning||(this.isRunning=!0,this.lastFrameTime=performance.now(),this.performanceTimer=setInterval(()=>{this.checkPerformance()},this.config.performanceCheckInterval),this.memoryTimer=setInterval(()=>{this.checkMemoryUsage()},this.config.memoryCheckInterval),console.log("PerformanceMonitor started"))}stop(){this.isRunning&&(this.isRunning=!1,this.performanceTimer&&(clearInterval(this.performanceTimer),this.performanceTimer=null),this.memoryTimer&&(clearInterval(this.memoryTimer),this.memoryTimer=null),console.log("PerformanceMonitor stopped"))}updateFPS(){if(!this.isRunning)return;const e=performance.now(),t=e-this.lastFrameTime;this.lastFrameTime=e,this.frameCount++;const i=Math.min(1e3/t,240);this.fpsHistory.push(i),this.frameTimeHistory.push(t),this.fpsHistory.length>this.config.fpsRollingAverageWindow&&(this.fpsHistory.shift(),this.frameTimeHistory.shift()),this.updateFPSStats(),this.checkFramePerformance(i)}updateFPSStats(){if(this.fpsHistory.length===0)return;this.stats.fps.current=this.fpsHistory[this.fpsHistory.length-1],this.stats.frameTime.current=this.frameTimeHistory[this.frameTimeHistory.length-1];const e=this.fpsHistory.reduce((i,n)=>i+n,0),t=this.frameTimeHistory.reduce((i,n)=>i+n,0);this.stats.fps.average=e/this.fpsHistory.length,this.stats.frameTime.average=t/this.frameTimeHistory.length,this.stats.fps.min=Math.min(...this.fpsHistory),this.stats.fps.max=Math.max(...this.fpsHistory),this.stats.frameTime.min=Math.min(...this.frameTimeHistory),this.stats.frameTime.max=Math.max(...this.frameTimeHistory),this.stats.fps.rolling=[...this.fpsHistory],this.stats.frameTime.rolling=[...this.frameTimeHistory]}checkFramePerformance(e){e<this.config.targetFPS?this.stats.performance.framesBelow++:this.stats.performance.framesBelow=0,this.stats.performance.framesBelow>=this.config.qualityAdjustmentThreshold&&(this.triggerPerformanceAdjustment("fps_below_target"),this.stats.performance.framesBelow=0)}checkPerformance(){if(!this.isRunning)return;const e=this.stats.fps.average;let t="optimal";e>=this.config.targetFPS*.95?t="optimal":e>=this.config.minAcceptableFPS?t="good":e>=this.config.criticalFPS?t="fair":e>=this.config.criticalFPS*.8?t="poor":t="critical";const i=this.stats.performance.level;this.stats.performance.level=t,this.enforceStreamLimits(),this.enforceCharacterLimits(),this.getPerformanceScore(t)<this.getPerformanceScore(i)&&this.triggerPerformanceAdjustment("performance_degradation"),(t==="poor"||t==="critical")&&this.issueWarning("performance",`Performance level: ${t} (${e.toFixed(1)} fps average)`)}checkMemoryUsage(){var i;if(!this.renderer||!this.isRunning)return;const e=this.renderer.info,t=e.memory;this.stats.memory={used:this.getMemoryUsage(),textures:t.textures,geometries:t.geometries,programs:((i=e.programs)==null?void 0:i.length)||0,total:t.textures+t.geometries,lastCheck:Date.now()},this.stats.memory.used>this.config.memoryCriticalThreshold?(this.issueWarning("memory_critical",`Critical memory usage: ${(this.stats.memory.used/1024/1024).toFixed(1)}MB`),this.triggerPerformanceAdjustment("memory_critical")):this.stats.memory.used>this.config.memoryWarningThreshold&&this.issueWarning("memory_warning",`High memory usage: ${(this.stats.memory.used/1024/1024).toFixed(1)}MB`)}enforceStreamLimits(){if(!this.streamManager)return;const t=this.streamManager.getStats().streamCount;if(t>this.config.maxStreams){if(this.limits.streamsEnforced=!0,this.stats.performance.streamsLimited++,this.streamManager.reduceStreams){const i=t-this.config.maxStreams;this.streamManager.reduceStreams(i),this.issueWarning("streams_limited",`Reduced streams by ${i} (${t} -> ${this.config.maxStreams})`)}}else this.limits.streamsEnforced=!1}enforceCharacterLimits(){if(!this.streamManager)return;const t=this.streamManager.getStats().totalCharacters;t>this.config.maxCharacters?(this.limits.charactersEnforced=!0,this.stats.performance.charactersLimited++,this.streamManager.limitCharacters&&(this.streamManager.limitCharacters(this.config.maxCharacters),this.issueWarning("characters_limited",`Limited characters to ${this.config.maxCharacters} (was ${t})`))):this.limits.charactersEnforced=!1}triggerPerformanceAdjustment(e){const t=Date.now();t-this.stats.performance.lastAdjustment<2e3||(this.stats.performance.adjustmentCount++,this.stats.performance.lastAdjustment=t,console.log(`Performance adjustment triggered: ${e}`),this.applyQualityReduction(),this.applyLODReduction(),this.applyStreamReduction(),this.stats.performance.level==="critical"&&this.enterEmergencyMode())}applyQualityReduction(){this.qualityManager&&!this.limits.qualityReduced&&(this.limits.qualityReduced=!0,this.sceneManager&&(this.sceneManager.setPostProcessingQuality("medium"),console.log("Performance adjustment: Reduced post-processing quality")),this.qualityManager.setQualityLevel("medium"),console.log("Performance adjustment: Reduced overall quality level"))}applyLODReduction(){this.lodManager&&(this.lodManager.updateConfig({levels:this.lodManager.config.levels.map(e=>({...e,distance:e.distance*.8,detail:e.detail*.9}))}),console.log("Performance adjustment: Made LOD system more aggressive"))}applyStreamReduction(){if(this.streamManager){const e=this.streamManager.config.targetStreams,t=Math.max(5,Math.floor(e*.8));this.streamManager.config.targetStreams=t,console.log(`Performance adjustment: Reduced target streams from ${e} to ${t}`)}}enterEmergencyMode(){this.limits.emergencyMode||(this.limits.emergencyMode=!0,console.warn("Entering emergency performance mode"),this.sceneManager&&(this.sceneManager.setPostProcessingEnabled(!1),this.sceneManager.setBloomEnabled(!1),this.sceneManager.setDepthOfFieldEnabled(!1)),this.streamManager&&(this.streamManager.config.targetStreams=3,this.streamManager.config.maxStreams=5),this.lodManager&&this.lodManager.setEnabled(!1),this.issueWarning("emergency_mode","Entered emergency performance mode - features disabled"))}getMemoryUsage(){if(!this.renderer)return 0;const e=this.renderer.info.memory,t=e.textures*1024*1024,i=e.geometries*100*1024;return t+i}getPerformanceScore(e){return{optimal:5,good:4,fair:3,poor:2,critical:1}[e]||0}issueWarning(e,t){if(!this.config.enableWarnings)return;const i=Date.now(),n=this.stats.warnings.recentWarnings.get(e)||0;i-n<this.config.warningCooldown||(this.stats.warnings.recentWarnings.set(e,i),this.stats.warnings.totalIssued++,this.stats.warnings.lastWarning=i,console.warn(`Performance Warning [${e}]: ${t}`),typeof window<"u"&&window.dispatchEvent(new CustomEvent("performance-warning",{detail:{type:e,message:t,timestamp:i}})))}setRenderer(e){this.renderer=e}setStreamManager(e){this.streamManager=e}setQualityManager(e){this.qualityManager=e}setLODManager(e){this.lodManager=e}setSceneManager(e){this.sceneManager=e}getStats(){return{...this.stats,config:{...this.config},limits:{...this.limits},isRunning:this.isRunning,frameCount:this.frameCount}}getPerformanceSummary(){const e=this.stats;return{fps:`${e.fps.current.toFixed(1)} (avg: ${e.fps.average.toFixed(1)}, range: ${e.fps.min.toFixed(1)}-${e.fps.max.toFixed(1)})`,frameTime:`${e.frameTime.current.toFixed(2)}ms (avg: ${e.frameTime.average.toFixed(2)}ms)`,performance:e.performance.level,memory:`${(e.memory.used/1024/1024).toFixed(1)}MB (textures: ${e.memory.textures}, geometries: ${e.memory.geometries})`,limits:`streams: ${this.limits.streamsEnforced?"ENFORCED":"ok"}, characters: ${this.limits.charactersEnforced?"ENFORCED":"ok"}`,warnings:e.warnings.totalIssued,adjustments:e.performance.adjustmentCount}}setDebugDisplay(e){this.debugDisplay.enabled=e,e&&!this.debugDisplay.element?this.createDebugDisplay():!e&&this.debugDisplay.element&&this.removeDebugDisplay()}createDebugDisplay(){typeof document>"u"||(this.debugDisplay.element=document.createElement("div"),this.debugDisplay.element.id="performance-monitor-debug",this.debugDisplay.element.style.cssText=`
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.8);
            color: #00ff00;
            font-family: monospace;
            font-size: 12px;
            padding: 10px;
            border-radius: 5px;
            z-index: 10000;
            min-width: 300px;
            max-width: 400px;
        `,document.body.appendChild(this.debugDisplay.element),this.debugDisplay.timer=setInterval(()=>{this.updateDebugDisplay()},this.debugDisplay.updateInterval))}updateDebugDisplay(){var n;if(!this.debugDisplay.element)return;const e=this.getPerformanceSummary(),t=this.config,i=(n=this.streamManager)==null?void 0:n.getStats();this.debugDisplay.element.innerHTML=`
            <div style="color: #00ff00; font-weight: bold; margin-bottom: 8px;">Performance Monitor</div>
            <div>FPS: ${e.fps}</div>
            <div>Frame Time: ${e.frameTime}</div>
            <div>Performance: <span style="color: ${this.getPerformanceColor()}">${e.performance}</span></div>
            <div>Memory: ${e.memory}</div>
            <div style="margin-top: 8px; color: #ffff00;">Limits (Task 6.4):</div>
            <div>Streams: ${(i==null?void 0:i.streamCount)||0}/${t.maxStreams} ${this.limits.streamsEnforced?"⚠️":"✓"}</div>
            <div>Characters: ${(i==null?void 0:i.totalCharacters)||0}/${t.maxCharacters} ${this.limits.charactersEnforced?"⚠️":"✓"}</div>
            <div style="margin-top: 8px;">Warnings: ${e.warnings}</div>
            <div>Adjustments: ${e.adjustments}</div>
            <div style="margin-top: 8px; font-size: 10px; color: #888;">
                Target: ${t.targetFPS}fps | Min: ${t.minAcceptableFPS}fps | Critical: ${t.criticalFPS}fps
            </div>
        `}getPerformanceColor(){switch(this.stats.performance.level){case"optimal":return"#00ff00";case"good":return"#80ff00";case"fair":return"#ffff00";case"poor":return"#ff8000";case"critical":return"#ff0000";default:return"#ffffff"}}removeDebugDisplay(){this.debugDisplay.element&&(this.debugDisplay.element.remove(),this.debugDisplay.element=null),this.debugDisplay.timer&&(clearInterval(this.debugDisplay.timer),this.debugDisplay.timer=null)}reset(){this.fpsHistory=[],this.frameTimeHistory=[],this.frameCount=0,this.lastFrameTime=performance.now(),this.stats.performance.adjustmentCount=0,this.stats.performance.framesBelow=0,this.stats.performance.streamsLimited=0,this.stats.performance.charactersLimited=0,this.stats.warnings.totalIssued=0,this.stats.warnings.recentWarnings.clear(),this.limits.streamsEnforced=!1,this.limits.charactersEnforced=!1,this.limits.qualityReduced=!1,this.limits.emergencyMode=!1,console.log("PerformanceMonitor statistics reset")}dispose(){this.stop(),this.removeDebugDisplay(),this.renderer=null,this.streamManager=null,this.qualityManager=null,this.lodManager=null,this.sceneManager=null,console.log("PerformanceMonitor disposed")}}class Eg{constructor(e){this.systems=e,this.hardwareProfile={name:"GTX 1060",memoryTarget:200*1024*1024,memoryWarning:180*1024*1024,targetFPS:60,adaptiveThreshold:58,criticalThreshold:50,maxVertices:1e5,maxDrawCalls:500,maxTextures:16,optimalStreamCount:25,optimalCharacters:275,maxLODDistance:120,aggressiveCullingDist:150},this.state={isOptimized:!1,currentProfile:"unoptimized",memoryPressure:"normal",performanceLevel:"optimal",adaptationsApplied:[],lastOptimization:0,framesSinceLastCheck:0},this.strategies=[{name:"lod_distance_reduction",priority:1,memoryImpact:.15,performanceGain:.1},{name:"culling_aggression",priority:2,memoryImpact:.05,performanceGain:.15},{name:"stream_count_reduction",priority:3,memoryImpact:.25,performanceGain:.2},{name:"character_limit_reduction",priority:4,memoryImpact:.2,performanceGain:.18},{name:"post_processing_reduction",priority:5,memoryImpact:.1,performanceGain:.25},{name:"texture_quality_reduction",priority:6,memoryImpact:.3,performanceGain:.12},{name:"geometry_simplification",priority:7,memoryImpact:.35,performanceGain:.15}],this.performanceHistory={fps:[],memory:[],frameTime:[],windowSize:120},console.log("GTX 1060 Optimizer initialized with targets:",this.hardwareProfile)}applyGTX1060Configuration(){console.log("Applying GTX 1060 optimized configuration...");try{return this.optimizeStreamManager(),this.optimizeLODSystem(),this.optimizeFrustumCulling(),this.configurePerformanceMonitor(),this.optimizePostProcessing(),this.state.isOptimized=!0,this.state.currentProfile="gtx1060_optimized",this.state.lastOptimization=Date.now(),console.log("✓ GTX 1060 configuration applied successfully"),!0}catch(e){return console.error("Failed to apply GTX 1060 configuration:",e),!1}}optimizeStreamManager(){if(!this.systems.streamManager)return;const e=this.systems.streamManager;e.config.maxStreams=this.hardwareProfile.optimalStreamCount,e.config.targetStreams=Math.floor(this.hardwareProfile.optimalStreamCount*.8),e.config.charactersPerStream.min=8,e.config.charactersPerStream.max=11,e.config.spawnArea.xMin=-20,e.config.spawnArea.xMax=20,e.config.spawnArea.yMin=-15,e.config.spawnArea.yMax=15,e.config.acceleration.maxVelocity=12,e.config.acceleration.scaleFactor=18,e.limitCharacters&&e.limitCharacters(this.hardwareProfile.optimalCharacters),console.log("✓ StreamManager optimized for GTX 1060")}optimizeLODSystem(){if(!this.systems.lodManager)return;const e=this.systems.lodManager,t=[{name:"high",distance:25,size:1,curveSegments:3,bevelEnabled:!1,detail:.9},{name:"medium",distance:45,size:.85,curveSegments:2,bevelEnabled:!1,detail:.6},{name:"low",distance:70,size:.7,curveSegments:1,bevelEnabled:!1,detail:.4},{name:"minimal",distance:this.hardwareProfile.maxLODDistance,size:.5,curveSegments:1,bevelEnabled:!1,detail:.2}];e.updateConfig({levels:t,transitionZone:2,updateFrequency:30}),console.log("✓ LOD system optimized for GTX 1060")}optimizeFrustumCulling(){if(!this.systems.frustumCuller)return;this.systems.frustumCuller.updateConfig({enabled:!0,margin:.5,updateFrequency:3,sphereCulling:!0,aggressiveCulling:!0,maxDistance:this.hardwareProfile.aggressiveCullingDist}),console.log("✓ Frustum culling optimized for GTX 1060")}configurePerformanceMonitor(){if(!this.systems.performanceMonitor)return;const e=this.systems.performanceMonitor;e.config.targetFPS=this.hardwareProfile.targetFPS,e.config.minAcceptableFPS=this.hardwareProfile.adaptiveThreshold,e.config.criticalFPS=this.hardwareProfile.criticalThreshold,e.config.maxStreams=this.hardwareProfile.optimalStreamCount,e.config.maxCharacters=this.hardwareProfile.optimalCharacters,e.config.memoryWarningThreshold=this.hardwareProfile.memoryWarning,e.config.memoryCriticalThreshold=this.hardwareProfile.memoryTarget,console.log("✓ Performance monitor configured for GTX 1060")}optimizePostProcessing(){if(!this.systems.sceneManager)return;const e=this.systems.sceneManager;if(e.setPostProcessingQuality&&e.setPostProcessingQuality("medium"),e.getPostProcessingManager){const t=e.getPostProcessingManager();t&&t.updateConfig&&t.updateConfig({bloomStrength:.8,bloomRadius:.6,bloomThreshold:.9,depthOfFieldEnabled:!1,samples:8})}console.log("✓ Post-processing optimized for GTX 1060")}update(){this.state.isOptimized&&(this.state.framesSinceLastCheck++,this.state.framesSinceLastCheck>=30&&(this.checkPerformance(),this.checkMemoryPressure(),this.state.framesSinceLastCheck=0))}checkPerformance(){if(!this.systems.performanceMonitor)return;const e=this.systems.performanceMonitor.getStats(),t=e.fps.average;e.fps.current,this.performanceHistory.fps.push(t),this.performanceHistory.frameTime.push(e.frameTime.average),this.performanceHistory.fps.length>this.performanceHistory.windowSize&&(this.performanceHistory.fps.shift(),this.performanceHistory.frameTime.shift());let i="optimal";t<this.hardwareProfile.criticalThreshold?i="critical":t<this.hardwareProfile.adaptiveThreshold?i="poor":t<this.hardwareProfile.targetFPS*.95?i="fair":i="optimal",i!==this.state.performanceLevel&&(console.log(`Performance level changed: ${this.state.performanceLevel} -> ${i} (${t.toFixed(1)}fps)`),this.state.performanceLevel=i,i==="poor"||i==="critical"?this.applyAdaptiveQuality(i):i==="optimal"&&this.state.adaptationsApplied.length>0&&this.restoreQuality())}checkMemoryPressure(){if(!this.systems.performanceMonitor)return;const t=this.systems.performanceMonitor.getStats().memory.used;this.performanceHistory.memory.push(t),this.performanceHistory.memory.length>this.performanceHistory.windowSize&&this.performanceHistory.memory.shift();let i="normal";t>this.hardwareProfile.memoryTarget?i="critical":t>this.hardwareProfile.memoryWarning&&(i="warning"),i!==this.state.memoryPressure&&(console.log(`Memory pressure changed: ${this.state.memoryPressure} -> ${i} (${(t/1024/1024).toFixed(1)}MB)`),this.state.memoryPressure=i,(i==="warning"||i==="critical")&&this.applyMemoryOptimizations(i))}applyAdaptiveQuality(e){const t=e==="critical"?"high":"medium",i=this.selectOptimizationStrategies(t);for(const n of i)this.state.adaptationsApplied.includes(n.name)||(this.applyOptimizationStrategy(n),this.state.adaptationsApplied.push(n.name));console.log(`Applied adaptive quality: ${this.state.adaptationsApplied.join(", ")}`)}applyMemoryOptimizations(e){const t=this.strategies.filter(n=>n.memoryImpact>.1).sort((n,r)=>r.memoryImpact-n.memoryImpact),i=e==="critical"?3:1;for(let n=0;n<i&&n<t.length;n++){const r=t[n];this.state.adaptationsApplied.includes(r.name)||(this.applyOptimizationStrategy(r),this.state.adaptationsApplied.push(r.name))}console.log(`Applied memory optimizations: ${this.state.adaptationsApplied.join(", ")}`)}selectOptimizationStrategies(e){const t=[...this.strategies].sort((i,n)=>i.priority-n.priority);return e==="high"?t.slice(0,4):t.slice(0,2)}applyOptimizationStrategy(e){switch(console.log(`Applying optimization strategy: ${e.name}`),e.name){case"lod_distance_reduction":this.reduceLODDistances(.8);break;case"culling_aggression":this.increaseCullingAggression();break;case"stream_count_reduction":this.reduceStreamCount(.8);break;case"character_limit_reduction":this.reduceCharacterLimit(.85);break;case"post_processing_reduction":this.reducePostProcessing();break;case"texture_quality_reduction":this.reduceTextureQuality();break;case"geometry_simplification":this.simplifyGeometry();break}}reduceLODDistances(e){if(!this.systems.lodManager)return;const t=this.systems.lodManager,i=t.config.levels.map(n=>({...n,distance:n.distance*e}));t.updateConfig({levels:i}),console.log(`LOD distances reduced by ${((1-e)*100).toFixed(0)}%`)}increaseCullingAggression(){if(!this.systems.frustumCuller)return;this.systems.frustumCuller.updateConfig({margin:.2,updateFrequency:2,maxDistance:100}),console.log("Frustum culling aggression increased")}reduceStreamCount(e){if(!this.systems.streamManager)return;const t=this.systems.streamManager,i=Math.floor(t.config.targetStreams*e);t.setTargetStreams(i),console.log(`Stream target reduced to ${i}`)}reduceCharacterLimit(e){if(!this.systems.streamManager)return;const t=this.systems.streamManager,i=this.hardwareProfile.optimalCharacters,n=Math.floor(i*e);t.limitCharacters&&t.limitCharacters(n),console.log(`Character limit reduced to ${n}`)}reducePostProcessing(){if(!this.systems.sceneManager)return;const e=this.systems.sceneManager;e.setPostProcessingQuality&&e.setPostProcessingQuality("low"),e.setBloomEnabled&&e.setBloomEnabled(!1),console.log("Post-processing quality reduced")}reduceTextureQuality(){console.log("Texture quality reduction applied (placeholder)")}simplifyGeometry(){if(!this.systems.lodManager)return;const e=this.systems.lodManager,t=e.config.levels.map(i=>({...i,detail:i.detail*.7,curveSegments:Math.max(1,i.curveSegments-1)}));e.updateConfig({levels:t}),console.log("Geometry complexity reduced")}restoreQuality(){console.log("Performance improved, restoring quality..."),this.applyGTX1060Configuration(),this.state.adaptationsApplied=[],console.log("Quality restored to GTX 1060 baseline")}getStats(){return{hardwareProfile:this.hardwareProfile,state:this.state,performanceHistory:{fps:{current:this.performanceHistory.fps[this.performanceHistory.fps.length-1]||0,average:this.performanceHistory.fps.length>0?this.performanceHistory.fps.reduce((e,t)=>e+t)/this.performanceHistory.fps.length:0,samples:this.performanceHistory.fps.length},memory:{current:this.performanceHistory.memory[this.performanceHistory.memory.length-1]||0,average:this.performanceHistory.memory.length>0?this.performanceHistory.memory.reduce((e,t)=>e+t)/this.performanceHistory.memory.length:0,samples:this.performanceHistory.memory.length}},adaptations:this.state.adaptationsApplied,lastOptimization:this.state.lastOptimization}}getPerformanceSummary(){const e=this.getStats(),t=(e.performanceHistory.memory.current/1024/1024).toFixed(1);return{profile:this.state.currentProfile,fps:`${e.performanceHistory.fps.current.toFixed(1)} fps (target: ${this.hardwareProfile.targetFPS})`,memory:`${t}MB (target: <${(this.hardwareProfile.memoryTarget/1024/1024).toFixed(0)}MB)`,performance:this.state.performanceLevel,memoryPressure:this.state.memoryPressure,adaptations:this.state.adaptationsApplied.length,optimized:this.state.isOptimized}}reset(){this.state={isOptimized:!1,currentProfile:"unoptimized",memoryPressure:"normal",performanceLevel:"optimal",adaptationsApplied:[],lastOptimization:0,framesSinceLastCheck:0},this.performanceHistory={fps:[],memory:[],frameTime:[],windowSize:120},console.log("GTX 1060 Optimizer reset to unoptimized state")}dispose(){this.reset(),this.systems=null,console.log("GTX 1060 Optimizer disposed")}}class Tg{constructor(){this.sceneManager=null,this.characterSystem=null,this.materialManager=null,this.matrixRainSystem=null,this.streamManager=null,this.configurationPanel=null,this.inputManager=null,this.lodManager=null,this.frustumCuller=null,this.instancedRenderer=null,this.qualityManager=null,this.motionBlurManager=null,this.performancePresets=null,this.errorHandler=null,this.performanceMonitor=null,this.gtx1060Optimizer=null,this.testCube=null,this.animationConfig={rotationSpeed:1,movementSpeed:1,characterRotation:!0}}async init(){try{if(this.errorHandler=new Cg,this.setupErrorRecovery(),this.sceneManager=new Co,!await this.sceneManager.initialize())throw new Error("Failed to initialize scene manager");this.characterSystem=new wo,await this.characterSystem.initialize({autoPreload:!0,defaultCharacterSet:"matrix"})||console.warn("Character system failed to initialize, using fallback"),this.materialManager=new dg,this.matrixRainSystem=new Eo(this.characterSystem,this.materialManager,{spawnRate:10,targetDensity:120,poolSize:250});const i=await this.matrixRainSystem.initialize();i||console.warn("Matrix rain system failed to initialize"),this.streamManager=new pg(this.characterSystem,this.materialManager,{maxStreams:25,charactersPerStream:{min:8,max:12}}),await this.streamManager.initialize()||console.warn("StreamManager failed to initialize"),this.createTestContent(),this.setupPerformanceMonitoring(),this.sceneManager.start(),this.matrixRainSystem&&i&&(this.matrixRainSystem.start(),console.log("Matrix rain effect started")),this.configurationPanel=new gg(this),console.log("Configuration panel initialized"),this.inputManager=new vg(this.sceneManager.getCamera(),this.sceneManager),console.log("Input manager initialized"),this.lodManager=new xg(this.sceneManager.getCamera()),console.log("LOD Manager initialized"),this.frustumCuller=new yg(this.sceneManager.getCamera()),console.log("Frustum Culler initialized"),this.streamManager&&(this.streamManager.setFrustumCuller(this.frustumCuller),this.streamManager.setLODManager(this.lodManager),this.streamManager.setInputManager(this.inputManager)),this.frustumCuller.updateConfig({enabled:!0,margin:1,updateFrequency:5,sphereCulling:!0}),this.instancedRenderer=new Sg(500),console.log("Instanced Renderer initialized"),this.qualityManager=new _g,this.qualityManager.initialize({renderer:this.sceneManager.getRenderer(),sceneManager:this.sceneManager,matrixRainSystem:this.matrixRainSystem,lodManager:this.lodManager,frustumCuller:this.frustumCuller,instancedRenderer:this.instancedRenderer,postProcessingManager:this.sceneManager.getPostProcessingManager()})?console.log("Quality Manager initialized"):console.warn("Quality Manager failed to initialize"),this.motionBlurManager=new Mg(this.sceneManager.getRenderer(),this.sceneManager.getScene(),this.sceneManager.getCamera()),console.log("Motion Blur Manager initialized"),this.performancePresets=new bg;const a=this.performancePresets.detectRecommendedPreset();console.log(`Applying recommended preset: ${a}`),this.performancePresets.applyPreset(a,{renderer:this.sceneManager.getRenderer(),sceneManager:this.sceneManager,matrixRainSystem:this.matrixRainSystem,lodManager:this.lodManager,frustumCuller:this.frustumCuller,instancedRenderer:this.instancedRenderer,qualityManager:this.qualityManager,motionBlurManager:this.motionBlurManager,postProcessingManager:this.sceneManager.getPostProcessingManager()})?console.log("Performance preset applied successfully"):console.warn("Failed to apply recommended preset, using defaults"),this.performanceMonitor=new wg({targetFPS:60,minAcceptableFPS:45,criticalFPS:30,maxStreams:40,maxCharacters:400,enableWarnings:!0}),this.performanceMonitor.setRenderer(this.sceneManager.getRenderer()),this.performanceMonitor.setStreamManager(this.streamManager),this.performanceMonitor.setQualityManager(this.qualityManager),this.performanceMonitor.setLODManager(this.lodManager),this.performanceMonitor.setSceneManager(this.sceneManager),this.performanceMonitor.start(),console.log("Performance Monitor initialized and started"),this.gtx1060Optimizer=new Eg({performanceMonitor:this.performanceMonitor,streamManager:this.streamManager,lodManager:this.lodManager,frustumCuller:this.frustumCuller,sceneManager:this.sceneManager,qualityManager:this.qualityManager,instancedRenderer:this.instancedRenderer,motionBlurManager:this.motionBlurManager}),this.gtx1060Optimizer.applyGTX1060Configuration()?console.log("GTX 1060 optimizations applied successfully"):console.warn("GTX 1060 optimizations failed to apply"),window.matrixField=this,console.log("Matrix Field initialized successfully");const h=this.sceneManager.getPerformanceInfo();console.log("Performance info:",h),h&&h.postProcessing&&console.log("Post-processing stats:",h.postProcessing),this.characterSystem&&console.log("Character system stats:",this.characterSystem.getSystemStats()),this.materialManager&&console.log("Material manager stats:",this.materialManager.getStats()),this.matrixRainSystem&&console.log("Matrix rain system stats:",this.matrixRainSystem.getSystemStats()),typeof window<"u"&&(window.matrixField=this,window.postProcessing={setEnabled:c=>this.sceneManager.setPostProcessingEnabled(c),setBloom:c=>this.sceneManager.setBloomEnabled(c),setDepthOfField:c=>this.sceneManager.setDepthOfFieldEnabled(c),setQuality:c=>this.sceneManager.setPostProcessingQuality(c),getStats:()=>{var c;return(c=this.sceneManager.getPostProcessingManager())==null?void 0:c.getStats()},getConfig:()=>this.sceneManager.getPostProcessingConfig()},window.frustumCulling={setEnabled:c=>{var u;return(u=this.frustumCuller)==null?void 0:u.setEnabled(c)},setMargin:c=>{var u;return(u=this.frustumCuller)==null?void 0:u.setMargin(c)},getStats:()=>{var c;return(c=this.frustumCuller)==null?void 0:c.getStats()},getDebugInfo:()=>{var c;return(c=this.frustumCuller)==null?void 0:c.getDebugInfo()},setDebugMode:c=>{var u;return(u=this.frustumCuller)==null?void 0:u.setDebugMode(c)},getStreamStats:()=>{var c;return(c=this.streamManager)==null?void 0:c.getStats().frustumCulling}},window.lodSystem={setEnabled:c=>{var u;return(u=this.lodManager)==null?void 0:u.setEnabled(c)},getStats:()=>{var c;return(c=this.lodManager)==null?void 0:c.getStats()},getLODDistribution:()=>{var c;return(c=this.lodManager)==null?void 0:c.getLODDistribution()},getStreamLODStats:()=>{var c;return(c=this.streamManager)==null?void 0:c.getStats().lod},updateConfig:c=>{var u;return(u=this.lodManager)==null?void 0:u.updateConfig(c)},clearCaches:()=>{var c;return(c=this.lodManager)==null?void 0:c.clearCaches()}},window.performanceMonitor={getStats:()=>{var c;return(c=this.performanceMonitor)==null?void 0:c.getStats()},getSummary:()=>{var c;return(c=this.performanceMonitor)==null?void 0:c.getPerformanceSummary()},setDebugDisplay:c=>{var u;return(u=this.performanceMonitor)==null?void 0:u.setDebugDisplay(c)},reset:()=>{var c;return(c=this.performanceMonitor)==null?void 0:c.reset()},checkLimits:()=>{var c,u,d,m;return{streams:(c=this.streamManager)==null?void 0:c.getStats().streamCount,maxStreams:(u=this.performanceMonitor)==null?void 0:u.config.maxStreams,characters:(d=this.streamManager)==null?void 0:d.getStats().totalCharacters,maxCharacters:(m=this.performanceMonitor)==null?void 0:m.config.maxCharacters}},enforceEmergency:()=>{var c;return(c=this.performanceMonitor)==null?void 0:c.enterEmergencyMode()},triggerAdjustment:()=>{var c;return(c=this.performanceMonitor)==null?void 0:c.triggerPerformanceAdjustment("manual_test")}},window.gtx1060Optimizer={getStats:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.getStats()},getSummary:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.getPerformanceSummary()},applyConfiguration:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.applyGTX1060Configuration()},reset:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.reset()},checkPerformance:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.checkPerformance()},checkMemory:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.checkMemoryPressure()},getHardwareProfile:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.hardwareProfile},forceAdaptiveQuality:c=>{var u;return(u=this.gtx1060Optimizer)==null?void 0:u.applyAdaptiveQuality(c||"poor")},restoreQuality:()=>{var c;return(c=this.gtx1060Optimizer)==null?void 0:c.restoreQuality()}},window.mouseParallax={getParallaxAngles:()=>{var c;return(c=this.inputManager)==null?void 0:c.getParallaxAngles()},getOffsetMultipliers:()=>{var c;return(c=this.inputManager)==null?void 0:c.getStreamOffsetMultipliers()},getCameraMatrix:()=>{var c;return(c=this.inputManager)==null?void 0:c.getCameraMatrixInfo()},getMousePosition:()=>{var c;return(c=this.inputManager)==null?void 0:c.getMousePosition()},setCameraSensitivity:c=>{var u;return(u=this.inputManager)==null?void 0:u.setMouseSensitivity(c)},resetCamera:()=>{var c;return(c=this.inputManager)==null?void 0:c.resetCamera()},setEnabled:c=>{var u;return(u=this.inputManager)==null?void 0:u.setMouseEnabled(c)},getConfig:()=>{var c;return(c=this.inputManager)==null?void 0:c.getConfig()}},console.log("Post-processing controls available at window.postProcessing"),console.log("Frustum culling controls available at window.frustumCulling"),console.log("LOD system controls available at window.lodSystem"),console.log("Performance Monitor controls available at window.performanceMonitor"),console.log("GTX 1060 Optimizer controls available at window.gtx1060Optimizer"),console.log("Mouse Parallax controls available at window.mouseParallax"))}catch(e){console.error("Failed to initialize Matrix Field:",e),this.errorHandler&&this.errorHandler.handleError("Matrix Field Initialization",e)}}setupErrorRecovery(){this.errorHandler.registerRecovery("webgl_error",e=>{try{return console.log("Attempting WebGL recovery..."),this.sceneManager&&this.sceneManager.dispose(),this.sceneManager=new Co,this.sceneManager.initialize()}catch(t){return console.error("WebGL recovery failed:",t),!1}}),this.errorHandler.registerRecovery("character_system_error",e=>{try{return console.log("Attempting character system recovery..."),this.characterSystem&&this.characterSystem.dispose(),this.characterSystem=new wo,this.characterSystem.initialize({autoPreload:!1})}catch(t){return console.error("Character system recovery failed:",t),!1}}),this.errorHandler.registerRecovery("matrix_rain_error",e=>{try{return console.log("Attempting matrix rain system recovery..."),this.matrixRainSystem&&this.matrixRainSystem.dispose(),this.matrixRainSystem=new Eo(this.characterSystem,this.materialManager,{spawnRate:5,targetDensity:60,poolSize:100}),this.matrixRainSystem.initialize()}catch(t){return console.error("Matrix rain recovery failed:",t),!1}}),this.errorHandler.registerRecovery("performance_error",e=>{try{return console.log("Attempting performance recovery..."),this.qualityManager?(this.qualityManager.setQualityLevel("minimal"),!0):!1}catch(t){return console.error("Performance recovery failed:",t),!1}}),window.addEventListener("emergency-fallback",e=>{this.handleEmergencyFallback(e.detail)}),window.addEventListener("webgl-context-lost",()=>{this.handleWebGLContextLost()}),window.addEventListener("webgl-context-restored",()=>{this.handleWebGLContextRestored()})}handleEmergencyFallback(e){var t;try{console.log("Entering emergency fallback mode"),this.matrixRainSystem&&this.matrixRainSystem.stop(),this.motionBlurManager&&this.motionBlurManager.setEnabled(!1),this.sceneManager&&this.sceneManager.setPostProcessingEnabled(!1),this.qualityManager&&this.qualityManager.setQualityLevel("minimal"),this.performancePresets&&this.performancePresets.applyPreset("potato",{renderer:(t=this.sceneManager)==null?void 0:t.getRenderer(),sceneManager:this.sceneManager,matrixRainSystem:this.matrixRainSystem,lodManager:this.lodManager,frustumCuller:this.frustumCuller,instancedRenderer:this.instancedRenderer,qualityManager:this.qualityManager,motionBlurManager:this.motionBlurManager}),console.log("Emergency fallback mode activated")}catch(i){console.error("Emergency fallback failed:",i)}}handleWebGLContextLost(){try{console.warn("WebGL context lost - pausing systems"),this.sceneManager&&this.sceneManager.pause(),this.matrixRainSystem&&this.matrixRainSystem.pause()}catch(e){console.error("WebGL context loss handling failed:",e)}}handleWebGLContextRestored(){try{console.log("WebGL context restored - reinitializing systems"),this.sceneManager&&this.sceneManager.resume(),this.matrixRainSystem&&this.matrixRainSystem.resume()}catch(e){console.error("WebGL context restoration failed:",e),this.errorHandler&&this.errorHandler.handleError("WebGL Context Restoration",e)}}createTestContent(){const e=this.sceneManager.getScene(),t=new Fi(2,2,2),i=new Sn({color:65280,wireframe:!0});this.testCube=new gt(t,i),this.testCube.position.set(0,0,0),e.add(this.testCube),this.createTestStreams(e),this.sceneManager.addUpdateCallback(n=>{try{if(this.performanceMonitor&&this.performanceMonitor.updateFPS(),this.gtx1060Optimizer&&this.gtx1060Optimizer.update(),this.inputManager&&this.inputManager.update(),this.testCube){const r=this.animationConfig.rotationSpeed*.01;this.testCube.rotation.x+=r,this.testCube.rotation.y+=r}if(this.matrixRainSystem)try{this.matrixRainSystem.update(n,e)}catch(r){this.errorHandler&&this.errorHandler.handleError("Matrix Rain Update",r)}if(this.streamManager)try{this.streamManager.update(n,e)}catch(r){this.errorHandler&&this.errorHandler.handleError("StreamManager Update",r)}if(this.matrixRainSystem&&this.lodManager)try{const r=this.matrixRainSystem.getActiveCharacters();if(r.length>0){if(this.lodManager&&this.lodManager.updateLOD(r,(a,o)=>this.characterSystem.getCharacterGeometry(a,o)),this.frustumCuller){const a=this.frustumCuller.cullObjects(r)}this.instancedRenderer&&this.instancedRenderer.update(n)}}catch(r){this.errorHandler&&this.errorHandler.handleError("Performance System Update",r)}if(this.qualityManager)try{this.qualityManager.update(n)}catch(r){this.errorHandler&&this.errorHandler.handleError("Quality Manager Update",r)}if(this.motionBlurManager&&this.matrixRainSystem)try{const r=this.matrixRainSystem.getActiveCharacters();this.motionBlurManager.update(n,r)}catch(r){this.errorHandler&&this.errorHandler.handleError("Motion Blur Update",r)}}catch(r){this.errorHandler?this.errorHandler.handleError("Update Loop Critical",r):console.error("Critical update loop error:",r)}}),console.log("Test content created")}createTestStreams(e){if(!this.streamManager||!this.streamManager.isInitialized){console.log("StreamManager not ready, skipping stream test");return}try{for(let t=0;t<3;t++){const i=this.streamManager.createStream();i&&(this.streamManager.addStreamToScene(i,e),console.log(`Created test stream ${i.id} with ${i.characters.length} characters`))}console.log(`StreamManager test: ${this.streamManager.getActiveStreams().length} active streams`)}catch(t){console.error("Failed to create test streams:",t)}}setupPerformanceMonitoring(){setInterval(()=>{const e=this.sceneManager.getPerformanceInfo();if(e){let t=`FPS: ${e.fps}, Frame: ${e.frameCount}, WebGL2: ${e.webgl2}`;if(e.postProcessing){const i=e.postProcessing;t+=`, Post-Processing: ${i.enabled?"ON":"OFF"}`,i.enabled&&(t+=` (Quality: ${i.qualityLevel}, Render: ${i.renderTime.toFixed(2)}ms)`,t+=` [Bloom: ${i.bloomEnabled?"ON":"OFF"}, DoF: ${i.depthOfFieldEnabled?"ON":"OFF"}]`)}console.log(t),this.performancePresets&&e.fps&&this.performancePresets.recordPerformance(e.fps,1e3/e.fps,0)}if(this.matrixRainSystem){const t=this.matrixRainSystem.getSystemStats();console.log(`Matrix Rain - Active: ${t.system.currentActiveCharacters}, Health: ${this.matrixRainSystem.getSystemHealth()}`)}if(this.streamManager){const t=this.streamManager.getStats();console.log(`StreamManager - Active: ${t.pool.activeStreams}/${t.pool.maxActiveStreams}, Pool: ${t.pool.inactiveStreams}/${t.pool.maxPoolSize}, Efficiency: ${t.pool.poolEfficiency}%, Characters: ${t.totalCharacters}, Alpha: ${t.alpha.minAlpha.toFixed(2)}-${t.alpha.maxAlpha.toFixed(2)} (avg: ${t.alpha.avgAlpha.toFixed(2)}), Frustum: ${t.frustumCulling.visibleStreams}/${t.streamCount} visible (${t.frustumCulling.cullingRatio}% culled), LOD: Full ${t.lod.distribution.full}/Med ${t.lod.distribution.medium}/Low ${t.lod.distribution.low} (${t.lod.performanceGain} gain)`)}if(this.qualityManager){const t=this.qualityManager.getPerformanceInfo();console.log(`Quality - Level: ${t.quality.current}, FPS: ${t.fps.average.toFixed(1)}, Rating: ${t.quality.rating}`)}if(this.motionBlurManager){const t=this.motionBlurManager.getStats();console.log(`Motion Blur - Trails: ${t.activeTrails}, Segments: ${t.trailSegments}, Tracked: ${t.trackedObjects}`)}if(this.performanceMonitor){const t=this.performanceMonitor.getPerformanceSummary();console.log(`Performance Monitor - ${t.fps}, Performance: ${t.performance}, ${t.limits}, Warnings: ${t.warnings}, Adjustments: ${t.adjustments}`)}if(this.gtx1060Optimizer){const t=this.gtx1060Optimizer.getPerformanceSummary();console.log(`GTX 1060 Optimizer - Profile: ${t.profile}, ${t.fps}, Memory: ${t.memory}, Performance: ${t.performance}, Pressure: ${t.memoryPressure}, Adaptations: ${t.adaptations}`)}},5e3)}dispose(){this.motionBlurManager&&this.motionBlurManager.dispose(),this.performancePresets&&this.performancePresets.dispose(),this.errorHandler&&this.errorHandler.dispose(),this.performanceMonitor&&this.performanceMonitor.dispose(),this.gtx1060Optimizer&&this.gtx1060Optimizer.dispose(),this.qualityManager&&this.qualityManager.dispose(),this.instancedRenderer&&this.instancedRenderer.dispose(),this.frustumCuller&&this.frustumCuller.dispose(),this.lodManager&&this.lodManager.dispose(),this.inputManager&&this.inputManager.dispose(),this.configurationPanel&&this.configurationPanel.dispose(),this.matrixRainSystem&&this.matrixRainSystem.dispose(),this.materialManager&&this.materialManager.dispose(),this.characterSystem&&this.characterSystem.dispose(),this.sceneManager&&this.sceneManager.dispose()}}const Sl=new Tg;Sl.init();window.addEventListener("beforeunload",()=>{Sl.dispose()});

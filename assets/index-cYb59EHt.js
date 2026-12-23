(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $c="170",K0=0,Ul=1,J0=2,Eh=1,Ah=2,Gn=3,di=0,Qe=1,he=2,Pn=0,hi=1,Ts=2,Nl=3,Fl=4,j0=5,Li=100,Q0=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Ya=204,Za=205,cf=206,lf=207,uf=208,hf=209,ff=210,df=211,pf=212,mf=213,gf=214,$a=0,Ka=1,Ja=2,Es=3,ja=4,Qa=5,tc=6,ec=7,Ch=0,vf=1,xf=2,fi=0,Rh=1,Ph=2,Lh=3,Kc=4,_f=5,Dh=6,Ih=7,Uh=300,As=301,Cs=302,nc=303,ic=304,Wo=306,gr=1e3,ci=1001,sc=1002,tn=1003,Mf=1004,Dr=1005,Mn=1006,ia=1007,li=1008,$n=1009,Nh=1010,Fh=1011,vr=1012,Jc=1013,Vi=1014,Rn=1015,Sn=1016,jc=1017,Qc=1018,Rs=1020,zh=35902,Oh=1021,Bh=1022,yn=1023,kh=1024,Gh=1025,Ms=1026,Ps=1027,tl=1028,el=1029,Vh=1030,nl=1031,il=1033,wo=33776,So=33777,bo=33778,To=33779,rc=35840,oc=35841,ac=35842,cc=35843,lc=36196,uc=37492,hc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,_c=37815,Mc=37816,yc=37817,wc=37818,Sc=37819,bc=37820,Tc=37821,Eo=36492,Ec=36494,Ac=36495,Hh=36283,Cc=36284,Rc=36285,Pc=36286,yf=3200,Wh=3201,Xh=0,wf=1,Wn="",Je="srgb",zs="srgb-linear",Xo="linear",_e="srgb",Ki=7680,zl=519,Sf=512,bf=513,Tf=514,qh=515,Ef=516,Af=517,Cf=518,Rf=519,Lc=35044,Ol="300 es",Xn=2e3,Lo=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const ur=Math.PI/180,xr=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function sl(i,t){return(i%t+t)%t}function Pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function Df(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function If(i,t=1){return t-Math.abs(sl(i,t*2)-t)}function Uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zf(i,t){return i+Math.random()*(t-i)}function Of(i){return i*(.5-Math.random())}function Bf(i){i!==void 0&&(Bl=i);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kf(i){return i*ur}function Gf(i){return i*xr}function Vf(i){return(i&i-1)===0&&i!==0}function Hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),u=r((t+n)/2),l=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*h,c*f,a*u);break;case"YZY":i.set(c*f,a*l,c*h,a*u);break;case"ZXZ":i.set(c*h,c*f,a*l,a*u);break;case"XZX":i.set(a*l,c*g,c*d,a*u);break;case"YXY":i.set(c*d,a*l,c*g,a*u);break;case"ZYZ":i.set(c*g,c*d,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kl={DEG2RAD:ur,RAD2DEG:xr,generateUUID:Ln,clamp:Fe,euclideanModulo:sl,mapLinear:Pf,inverseLerp:Lf,lerp:hr,damp:Df,pingpong:If,smoothstep:Uf,smootherstep:Nf,randInt:Ff,randFloat:zf,randFloatSpread:Of,seededRandom:Bf,degToRad:kf,radToDeg:Gf,isPowerOfTwo:Vf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:Xf,normalize:Me,denormalize:_n};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,o,a,c,u){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,u)}set(t,e,n,s,r,o,a,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],l=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],M=s[4],x=s[7],C=s[2],T=s[5],b=s[8];return r[0]=o*v+a*_+c*C,r[3]=o*m+a*M+c*T,r[6]=o*p+a*x+c*b,r[1]=u*v+l*_+h*C,r[4]=u*m+l*M+h*T,r[7]=u*p+l*x+h*b,r[2]=f*v+d*_+g*C,r[5]=f*m+d*M+g*T,r[8]=f*p+d*x+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*o*l-e*a*u-n*r*l+n*a*c+s*r*u-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=l*o-a*u,f=a*c-l*r,d=u*r-o*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*u-l*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(l*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-u*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+t,-s*u,s*c,-s*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new se;function Yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qf(){const i=Do("canvas");return i.style.display="block",i}const Gl={};function sr(i){i in Gl||(Gl[i]=!0,console.warn(i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const de={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Vl=[.64,.33,.3,.6,.15,.06],Hl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[zs]:{primaries:Vl,whitePoint:Wl,transfer:Xo,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Hl,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:Vl,whitePoint:Wl,transfer:_e,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Hl,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});let Ji;class Kf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=Do("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Do("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jf=0;class Zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ra(s[o].image)):r.push(ra(s[o]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jf=0;class Ye extends Os{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=ci,s=ci,r=Mn,o=li,a=yn,c=$n,u=Ye.DEFAULT_ANISOTROPY,l=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ln(),this.name="",this.source=new Zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Uh;Ye.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,u=c[0],l=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,x=(d+1)/2,C=(p+1)/2,T=(l+f)/4,b=(h+v)/4,E=(g+m)/4;return M>x&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=b/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=b/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(f-l)/_,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qf extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends Qf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $h extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class td extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ae{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],u=n[s+1],l=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||u!==d||l!==g){let m=1-a;const p=c*f+u*d+l*g+h*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),T=Math.atan2(C,p*_);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const x=a*_;if(c=c*m+f*x,u=u*m+d*x,l=l*m+g*x,h=h*m+v*x,m===1-a){const C=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=C,u*=C,l*=C,h*=C}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],u=n[s+2],l=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+l*h+c*d-u*f,t[e+1]=c*g+l*f+u*h-a*d,t[e+2]=u*g+l*d+a*f-c*h,t[e+3]=l*g-a*h-c*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*l*h+u*d*g,this._y=u*d*h-f*l*g,this._z=u*l*g+f*d*h,this._w=u*l*h-f*d*g;break;case"YXZ":this._x=f*l*h+u*d*g,this._y=u*d*h-f*l*g,this._z=u*l*g-f*d*h,this._w=u*l*h+f*d*g;break;case"ZXY":this._x=f*l*h-u*d*g,this._y=u*d*h+f*l*g,this._z=u*l*g+f*d*h,this._w=u*l*h-f*d*g;break;case"ZYX":this._x=f*l*h-u*d*g,this._y=u*d*h+f*l*g,this._z=u*l*g-f*d*h,this._w=u*l*h+f*d*g;break;case"YZX":this._x=f*l*h+u*d*g,this._y=u*d*h+f*l*g,this._z=u*l*g-f*d*h,this._w=u*l*h-f*d*g;break;case"XZY":this._x=f*l*h-u*d*g,this._y=u*d*h-f*l*g,this._z=u*l*g+f*d*h,this._w=u*l*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],u=e[2],l=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+o*a+s*u-r*c,this._y=s*l+o*c+r*a-n*u,this._z=r*l+o*u+n*c-s*a,this._w=o*l-n*a-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const u=Math.sqrt(c),l=Math.atan2(u,a),h=Math.sin((1-e)*l)/u,f=Math.sin(e*l)/u;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*s-a*n),l=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*u+o*h-a*l,this.y=n+c*l+a*u-r*h,this.z=s+c*h+r*l-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new y,Yl=new Ae;class Xi{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Ur.subVectors(this.max,Xs),ji.subVectors(t.a,Xs),Qi.subVectors(t.b,Xs),ts.subVectors(t.c,Xs),Qn.subVectors(Qi,ji),ti.subVectors(ts,Qi),xi.subVectors(ji,ts);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!aa(e,ji,Qi,ts,Ur)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,ji,Qi,ts,Ur))?!1:(Nr.crossVectors(Qn,ti),e=[Nr.x,Nr.y,Nr.z],aa(e,ji,Qi,ts,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new y,new y,new y,new y,new y,new y,new y,new y],gn=new y,Ir=new Xi,ji=new y,Qi=new y,ts=new y,Qn=new y,ti=new y,xi=new y,Xs=new y,Ur=new y,Nr=new y,_i=new y;function aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);const a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=t.dot(_i),u=e.dot(_i),l=n.dot(_i);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}const ed=new Xi,qs=new y,ca=new y;class qi{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);const e=qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ca)),this.expandByPoint(qs.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new y,la=new y,Fr=new y,ei=new y,ua=new y,zr=new y,ha=new y;class rl{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=ei.dot(this.direction),c=-ei.dot(Fr),u=ei.lengthSq(),l=Math.abs(1-o*o);let h,f,d,g;if(l>0)if(h=o*c-a,f=o*a-c,g=r*l,h>=0)if(f>=-g)if(f<=g){const v=1/l;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+u}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+u;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+u;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(la).addScaledVector(Fr,f),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){ua.subVectors(e,t),zr.subVectors(n,t),ha.crossVectors(ua,zr);let o=this.direction.dot(ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const c=a*this.direction.dot(zr.crossVectors(ei,zr));if(c<0)return null;const u=a*this.direction.dot(ua.cross(ei));if(u<0||c+u>o)return null;const l=-a*ei.dot(ha);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,c,u,l,h,f,d,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,u,l,h,f,d,g,v,m)}set(t,e,n,s,r,o,a,c,u,l,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=l,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*l,d=o*h,g=a*l,v=a*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=d+g*u,e[5]=f-v*u,e[9]=-a*c,e[2]=v-f*u,e[6]=g+d*u,e[10]=o*c}else if(t.order==="YXZ"){const f=c*l,d=c*h,g=u*l,v=u*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*u,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*l,d=c*h,g=u*l,v=u*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*l,e[9]=v-f*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*l,d=o*h,g=a*l,v=a*h;e[0]=c*l,e[4]=g*u-d,e[8]=f*u+v,e[1]=c*h,e[5]=v*u+f,e[9]=d*u-g,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*u,g=a*c,v=a*u;e[0]=c*l,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-u*l,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*u,g=a*c,v=a*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=f*h+v,e[5]=o*l,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*l,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ni.crossVectors(n,rn),ni.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ni.crossVectors(n,rn)),ni.normalize(),Or.crossVectors(rn,ni),s[0]=ni.x,s[4]=Or.x,s[8]=rn.x,s[1]=ni.y,s[5]=Or.y,s[9]=rn.y,s[2]=ni.z,s[6]=Or.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],l=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],x=n[11],C=n[15],T=s[0],b=s[4],E=s[8],w=s[12],S=s[1],P=s[5],U=s[9],D=s[13],I=s[2],F=s[6],B=s[10],X=s[14],k=s[3],tt=s[7],j=s[11],vt=s[15];return r[0]=o*T+a*S+c*I+u*k,r[4]=o*b+a*P+c*F+u*tt,r[8]=o*E+a*U+c*B+u*j,r[12]=o*w+a*D+c*X+u*vt,r[1]=l*T+h*S+f*I+d*k,r[5]=l*b+h*P+f*F+d*tt,r[9]=l*E+h*U+f*B+d*j,r[13]=l*w+h*D+f*X+d*vt,r[2]=g*T+v*S+m*I+p*k,r[6]=g*b+v*P+m*F+p*tt,r[10]=g*E+v*U+m*B+p*j,r[14]=g*w+v*D+m*X+p*vt,r[3]=_*T+M*S+x*I+C*k,r[7]=_*b+M*P+x*F+C*tt,r[11]=_*E+M*U+x*B+C*j,r[15]=_*w+M*D+x*X+C*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],l=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*u*h-r*a*f+n*u*f+s*a*d-n*c*d)+v*(+e*c*d-e*u*f+r*o*f-s*o*d+s*u*l-r*c*l)+m*(+e*u*h-e*a*d-r*o*h+n*o*d+r*a*l-n*u*l)+p*(-s*a*l-e*c*h+e*a*f+s*o*h-n*o*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=h*m*u-v*f*u+v*c*d-a*m*d-h*c*p+a*f*p,M=g*f*u-l*m*u-g*c*d+o*m*d+l*c*p-o*f*p,x=l*v*u-g*h*u+g*a*d-o*v*d-l*a*p+o*h*p,C=g*h*c-l*v*c-g*a*f+o*v*f+l*a*m-o*h*m,T=e*_+n*M+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=_*b,t[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*b,t[2]=(a*m*r-v*c*r+v*s*u-n*m*u-a*s*p+n*c*p)*b,t[3]=(h*c*r-a*f*r-h*s*u+n*f*u+a*s*d-n*c*d)*b,t[4]=M*b,t[5]=(l*m*r-g*f*r+g*s*d-e*m*d-l*s*p+e*f*p)*b,t[6]=(g*c*r-o*m*r-g*s*u+e*m*u+o*s*p-e*c*p)*b,t[7]=(o*f*r-l*c*r+l*s*u-e*f*u-o*s*d+e*c*d)*b,t[8]=x*b,t[9]=(g*h*r-l*v*r-g*n*d+e*v*d+l*n*p-e*h*p)*b,t[10]=(o*v*r-g*a*r+g*n*u-e*v*u-o*n*p+e*a*p)*b,t[11]=(l*a*r-o*h*r-l*n*u+e*h*u+o*n*d-e*a*d)*b,t[12]=C*b,t[13]=(l*v*s-g*h*s+g*n*f-e*v*f-l*n*m+e*h*m)*b,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*b,t[15]=(o*h*s-l*a*s+l*n*c-e*h*c-o*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+n,l*c-s*o,0,u*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,u=r+r,l=o+o,h=a+a,f=r*u,d=r*l,g=r*h,v=o*l,m=o*h,p=a*h,_=c*u,M=c*l,x=c*h,C=n.x,T=n.y,b=n.z;return s[0]=(1-(v+p))*C,s[1]=(d+x)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*b,s[9]=(m-_)*b,s[10]=(1-(f+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const u=1/r,l=1/o,h=1/a;return vn.elements[0]*=u,vn.elements[1]*=u,vn.elements[2]*=u,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn){const c=this.elements,u=2*r/(e-t),l=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Xn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn){const c=this.elements,u=1/(e-t),l=1/(n-s),h=1/(o-r),f=(e+t)*u,d=(n+s)*l;let g,v;if(a===Xn)g=(o+r)*h,v=-2*h;else if(a===Lo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new y,vn=new le,nd=new y(0,0,0),id=new y(1,1,1),ni=new y,Or=new y,rn=new y,Zl=new le,$l=new Ae;class He{constructor(t=0,e=0,n=0,s=He.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],l=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}He.DEFAULT_ORDER="XYZ";class Kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sd=0;const Kl=new y,ns=new Ae,On=new le,Br=new y,Ys=new y,rd=new y,od=new Ae,Jl=new y(1,0,0),jl=new y(0,1,0),Ql=new y(0,0,1),tu={type:"added"},ad={type:"removed"},is={type:"childadded",child:null},fa={type:"childremoved",child:null};class Te extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new y,e=new He,n=new Ae,s=new y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Ql,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ys,Br,this.up):On.lookAt(Br,Ys,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(On),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),u=o(t.textures),l=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const u in a){const l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new y(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new y,Bn=new y,da=new y,kn=new y,ss=new y,rs=new y,eu=new y,pa=new y,ma=new y,ga=new y,va=new ye,xa=new ye,_a=new ye;class pn{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Bn.subVectors(n,e),da.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(Bn),c=xn.dot(da),u=Bn.dot(Bn),l=Bn.dot(da),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(u*c-a*l)*f,g=(o*l-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return va.setScalar(0),xa.setScalar(0),_a.setScalar(0),va.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),_a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(va,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Bn.subVectors(t,e),xn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ss.subVectors(s,n),rs.subVectors(r,n),pa.subVectors(t,n);const c=ss.dot(pa),u=rs.dot(pa);if(c<=0&&u<=0)return e.copy(n);ma.subVectors(t,s);const l=ss.dot(ma),h=rs.dot(ma);if(l>=0&&h<=l)return e.copy(s);const f=c*h-l*u;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(ss,o);ga.subVectors(t,r);const d=ss.dot(ga),g=rs.dot(ga);if(g>=0&&d<=g)return e.copy(r);const v=d*u-c*g;if(v<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(rs,a);const m=l*g-d*h;if(m<=0&&h-l>=0&&d-g>=0)return eu.subVectors(r,s),a=(h-l)/(h-l+(d-g)),e.copy(s).addScaledVector(eu,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class _t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=sl(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ma(o,r,t+1/3),this.g=Ma(o,r,t),this.b=Ma(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return de.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Fe(Xe.r*255,0,255))*65536+Math.round(Fe(Xe.g*255,0,255))*256+Math.round(Fe(Xe.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,u;const l=(a+o)/2;if(a===o)c=0,u=0;else{const h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Je){de.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(kr);const n=hr(ii.h,kr.h,e),s=hr(ii.s,kr.s,e),r=hr(ii.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new _t;_t.NAMES=Jh;let cd=0;class mi extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ln(),this.name="",this.blending=hi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oi extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new y,Gr=new dt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}}class jh extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ld=0;const dn=new le,ya=new Te,os=new y,on=new Xi,Zs=new Xi,Ge=new y;class pe extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?Qh:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(on.min,Zs.min),on.expandByPoint(Ge),Ge.addVectors(on.max,Zs.max),on.expandByPoint(Ge)):(on.expandByPoint(Zs.min),on.expandByPoint(Zs.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Ge.fromBufferAttribute(a,u),c&&(os.fromBufferAttribute(t,u),Ge.add(os)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new y,c[E]=new y;const u=new y,l=new y,h=new y,f=new dt,d=new dt,g=new dt,v=new y,m=new y;function p(E,w,S){u.fromBufferAttribute(n,E),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),l.sub(u),h.sub(u),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(l).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(P),a[E].add(v),a[w].add(v),a[S].add(v),c[E].add(m),c[w].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,w=_.length;E<w;++E){const S=_[E],P=S.start,U=S.count;for(let D=P,I=P+U;D<I;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new y,x=new y,C=new y,T=new y;function b(E){C.fromBufferAttribute(s,E),T.copy(C);const w=a[E];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(T,w);const P=x.dot(c[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,P)}for(let E=0,w=_.length;E<w;++E){const S=_[E],P=S.start,U=S.count;for(let D=P,I=P+U;D<I;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new y,r=new y,o=new y,a=new y,c=new y,u=new y,l=new y,h=new y;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),a.add(l),c.add(l),u.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const u=a.array,l=a.itemSize,h=a.normalized,f=new u.constructor(c.length*l);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*l;for(let p=0;p<l;p++)f[g++]=u[d++]}return new ze(f,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=t(c,n);e.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){const f=u[l],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const r=t.morphAttributes;for(const u in r){const l=[],h=r[u];for(let f=0,d=h.length;f<d;f++)l.push(h[f].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,l=o.length;u<l;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nu=new le,Mi=new rl,Vr=new qi,iu=new y,Hr=new y,Wr=new y,Xr=new y,wa=new y,qr=new y,su=new y,Yr=new y;class rt extends Te{constructor(t=new pe,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=a[c],h=r[c];l!==0&&(wa.fromBufferAttribute(h,t),o?qr.addScaledVector(wa,l):qr.addScaledVector(wa.sub(e),l))}e.add(qr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Vr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Vr,iu)===null||Mi.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,C=M;x<C;x+=3){const T=a.getX(x),b=a.getX(x+1),E=a.getX(x+2);s=Zr(this,p,t,n,u,l,h,T,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Zr(this,o,t,n,u,l,h,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,C=M;x<C;x+=3){const T=x,b=x+1,E=x+2;s=Zr(this,p,t,n,u,l,h,T,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,M=m+1,x=m+2;s=Zr(this,o,t,n,u,l,h,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ud(i,t,e,n,s,r,o,a){let c;if(t.side===Qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Yr);return u<e.near||u>e.far?null:{distance:u,point:Yr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,c,u){i.getVertexPosition(a,Hr),i.getVertexPosition(c,Wr),i.getVertexPosition(u,Xr);const l=ud(i,t,e,n,Hr,Wr,Xr,su);if(l){const h=new y;pn.getBarycoord(su,Hr,Wr,Xr,h),s&&(l.uv=pn.getInterpolatedAttribute(s,a,c,u,h,new dt)),r&&(l.uv1=pn.getInterpolatedAttribute(r,a,c,u,h,new dt)),o&&(l.normal=pn.getInterpolatedAttribute(o,a,c,u,h,new y),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:c,c:u,normal:new y,materialIndex:0};pn.getNormal(Hr,Wr,Xr,f.normal),l.face=f,l.barycoord=h}return l}class Bs extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],l=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2));function g(v,m,p,_,M,x,C,T,b,E,w){const S=x/b,P=C/E,U=x/2,D=C/2,I=T/2,F=b+1,B=E+1;let X=0,k=0;const tt=new y;for(let j=0;j<B;j++){const vt=j*P-D;for(let Ut=0;Ut<F;Ut++){const It=Ut*S-U;tt[v]=It*_,tt[m]=vt*M,tt[p]=I,u.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=T>0?1:-1,l.push(tt.x,tt.y,tt.z),h.push(Ut/b),h.push(1-j/E),X+=1}}for(let j=0;j<E;j++)for(let vt=0;vt<b;vt++){const Ut=f+vt+F*j,It=f+vt+F*(j+1),$=f+(vt+1)+F*(j+1),at=f+(vt+1)+F*j;c.push(Ut,It,at),c.push(It,$,at),k+=6}a.addGroup(d,k,w),d+=k,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function t0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const _r={clone:Ls,merge:Ke};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class e0 extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new y,ru=new dt,ou=new dt;class qe extends e0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,cs=1;class pd extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(as,cs,t,e);s.layers=this.layers,this.add(s);const r=new qe(as,cs,t,e);r.layers=this.layers,this.add(r);const o=new qe(as,cs,t,e);o.layers=this.layers,this.add(o);const a=new qe(as,cs,t,e);a.layers=this.layers,this.add(a);const c=new qe(as,cs,t,e);c.layers=this.layers,this.add(c);const u=new qe(as,cs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const u of e)this.remove(u);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,u,l]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class n0 extends Ye{constructor(t,e,n,s,r,o,a,c,u,l){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,n,s,r,o,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class md extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new n0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Pn});r.uniforms.tEquirect.value=e;const o=new rt(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=Mn),new pd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Sa=new y,gd=new y,vd=new se;class Ai{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sa.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new qi,$r=new y;class ol{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],l=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-r,f-u,m-d,x-p).normalize(),n[1].setComponents(c+r,f+u,m+d,x+p).normalize(),n[2].setComponents(c+o,f+l,m+g,x+_).normalize(),n[3].setComponents(c-o,f-l,m-g,x-_).normalize(),n[4].setComponents(c-a,f-h,m-v,x-M).normalize(),e===Xn)n[5].setComponents(c+a,f+h,m+v,x+M).normalize();else if(e===Lo)n[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function i0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xd(i){const t=new WeakMap;function e(a,c){const u=a.array,l=a.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,l),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,u){const l=c.array,h=c.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,l);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}class gi extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),u=a+1,l=c+1,h=t/a,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<l;p++){const _=p*f-o;for(let M=0;M<u;M++){const x=M*h-r;g.push(x,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const M=_+u*p,x=_+u*(p+1),C=_+1+u*(p+1),T=_+1+u*p;d.push(M,x,T),d.push(x,C,T)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.widthSegments,t.heightSegments)}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Em=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:_d,alphahash_pars_fragment:Md,alphamap_fragment:yd,alphamap_pars_fragment:wd,alphatest_fragment:Sd,alphatest_pars_fragment:bd,aomap_fragment:Td,aomap_pars_fragment:Ed,batching_pars_vertex:Ad,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:zd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:kd,color_vertex:Gd,common:Vd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:$d,colorspace_pars_fragment:Kd,envmap_fragment:Jd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:tp,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:vp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:bp,map_fragment:Tp,map_pars_fragment:Ep,map_particle_fragment:Ap,map_particle_pars_fragment:Cp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:zp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:$p,dithering_fragment:Kp,dithering_pars_fragment:Jp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:um,tonemapping_pars_fragment:hm,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:vm,background_vert:xm,background_frag:_m,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:wm,cube_frag:Sm,depth_vert:bm,depth_frag:Tm,distanceRGBA_vert:Em,distanceRGBA_frag:Am,equirect_vert:Cm,equirect_frag:Rm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Im,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:zm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:$m,sprite_vert:Km,sprite_frag:Jm},Dt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Cn={basic:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new _t(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ke([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ke([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new _t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ke([Dt.points,Dt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ke([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ke([Dt.common,Dt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ke([Dt.sprite,Dt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Ke([Dt.common,Dt.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Ke([Dt.lights,Dt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Cn.physical={uniforms:Ke([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Kr={r:0,b:0,g:0},wi=new He,jm=new le;function Qm(i,t,e,n,s,r,o){const a=new _t(0);let c=r===!0?0:1,u,l,h=null,f=0,d=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function v(_){let M=!1;const x=g(_);x===null?p(a,c):x&&x.isColor&&(p(x,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===Wo)?(l===void 0&&(l=new rt(new Bs(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(wi)),l.material.toneMapped=de.getTransfer(x.colorSpace)!==_e,(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new rt(new gi(2,2),new Oe({name:"BackgroundMaterial",uniforms:Ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=de.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,M){_.getRGB(Kr,t0(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m}}function tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,P,U,D,I){let F=!1;const B=h(D,U,P);r!==B&&(r=B,u(r.object)),F=d(S,D,U,I),F&&g(S,D,U,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,P,U,D),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function u(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function h(S,P,U){const D=U.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let F=I[P.id];F===void 0&&(F={},I[P.id]=F);let B=F[D];return B===void 0&&(B=f(c()),F[D]=B),B}function f(S){const P=[],U=[],D=[];for(let I=0;I<e;I++)P[I]=0,U[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,P,U,D){const I=r.attributes,F=P.attributes;let B=0;const X=U.getAttributes();for(const k in X)if(X[k].location>=0){const j=I[k];let vt=F[k];if(vt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),j===void 0||j.attribute!==vt||vt&&j.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(S,P,U,D){const I={},F=P.attributes;let B=0;const X=U.getAttributes();for(const k in X)if(X[k].location>=0){let j=F[k];j===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const vt={};vt.attribute=j,j&&j.data&&(vt.data=j.data),I[k]=vt,B++}r.attributes=I,r.attributesNum=B,r.index=D}function v(){const S=r.newAttributes;for(let P=0,U=S.length;P<U;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const U=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;U[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),I[S]!==P&&(i.vertexAttribDivisor(S,P),I[S]=P)}function _(){const S=r.newAttributes,P=r.enabledAttributes;for(let U=0,D=P.length;U<D;U++)P[U]!==S[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function M(S,P,U,D,I,F,B){B===!0?i.vertexAttribIPointer(S,P,U,I,F):i.vertexAttribPointer(S,P,U,D,I,F)}function x(S,P,U,D){v();const I=D.attributes,F=U.getAttributes(),B=P.defaultAttributeValues;for(const X in F){const k=F[X];if(k.location>=0){let tt=I[X];if(tt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const j=tt.normalized,vt=tt.itemSize,Ut=t.get(tt);if(Ut===void 0)continue;const It=Ut.buffer,$=Ut.type,at=Ut.bytesPerElement,wt=$===i.INT||$===i.UNSIGNED_INT||tt.gpuType===Jc;if(tt.isInterleavedBufferAttribute){const Z=tt.data,mt=Z.stride,At=tt.offset;if(Z.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)p(k.location+Lt,Z.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Lt=0;Lt<k.locationSize;Lt++)M(k.location+Lt,vt/k.locationSize,$,j,mt*at,(At+vt/k.locationSize*Lt)*at,wt)}else{if(tt.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z,tt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Z=0;Z<k.locationSize;Z++)M(k.location+Z,vt/k.locationSize,$,j,vt*at,vt/k.locationSize*Z*at,wt)}}else if(B!==void 0){const j=B[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}_()}function C(){E();for(const S in n){const P=n[S];for(const U in P){const D=P[U];for(const I in D)l(D[I].object),delete D[I];delete P[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const U in P){const D=P[U];for(const I in D)l(D[I].object),delete D[I];delete P[U]}delete n[S.id]}function b(S){for(const P in n){const U=n[P];if(U[S.id]===void 0)continue;const D=U[S.id];for(const I in D)l(D[I].object),delete D[I];delete U[S.id]}}function E(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function eg(i,t,e){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),e.update(l,n,1)}function o(u,l,h){h!==0&&(i.drawArraysInstanced(n,u,l,h),e.update(l,n,h))}function a(u,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];e.update(d,n,1)}function c(u,l,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u.length;g++)o(u[g],l[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,l,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=l[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const E=b===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==$n&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Rn&&!E)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function ig(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ai,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=l(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?l(null):u();else{const _=r?0:n,M=_*4;let x=p.clippingState||null;c.value=x,x=l(g,f,M,d);for(let C=0;C!==M;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sg(i){let t=new WeakMap;function e(o,a){return a===nc?o.mapping=As:a===ic&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===nc||a===ic)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new md(c.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class al extends e0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vs=4,au=[.125,.215,.35,.446,.526,.582],Di=20,ba=new al,cu=new _t;let Ta=null,Ea=0,Aa=0,Ca=!1;const Ci=(1+Math.sqrt(5))/2,ls=1/Ci,lu=[new y(-Ci,ls,0),new y(Ci,ls,0),new y(-ls,0,Ci),new y(ls,0,Ci),new y(0,Ci,-ls),new y(0,Ci,ls),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)];class Dc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ta,Ea,Aa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Sn,format:yn,colorSpace:zs,depthBuffer:!1},s=uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,f=l.toneMapping;l.getClearColor(cu),l.toneMapping=fi,l.autoClear=!1;const d=new Oi({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new rt(new Bs,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(cu),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(u[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,u[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,u[p]));const M=this._cubeSize;Jr(s,_*M,p>2?M:0,M,M),l.setRenderTarget(s),v&&l.render(g,a),l.render(t,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=f,l.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lu[(s-r-1)%lu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,h=new rt(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Di-1),v=r/g,m=isFinite(r)?1+Math.floor(l*v):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);const p=[];let _=0;for(let b=0;b<Di;++b){const E=b/v,w=Math.exp(-E*E/2);p.push(w),b===0?_+=w:b<m&&(_+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[s],C=3*x*(s>M-vs?s-M+vs:0),T=4*(this._cubeSize-x);Jr(e,C,T,3*x,2*x),c.setRenderTarget(e),c.render(h,ba)}}function rg(i){const t=[],e=[],n=[];let s=i;const r=i-vs+1+au.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vs?c=au[o-i+vs-1]:o===0&&(c=0),n.push(c);const u=1/(a-2),l=-u,h=1+u,f=[l,l,h,l,h,h,l,l,h,h,l,h],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let T=0;T<d;T++){const b=T%3*2/3-1,E=T>2?0:-1,w=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];_.set(w,v*g*T),M.set(f,m*g*T);const S=[T,T,T,T,T,T];x.set(S,p*g*T)}const C=new pe;C.setAttribute("position",new ze(_,v)),C.setAttribute("uv",new ze(M,m)),C.setAttribute("faceIndex",new ze(x,p)),t.push(C),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uu(i,t,e){const n=new ln(i,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function og(i,t,e){const n=new Float32Array(Di),s=new y(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function hu(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function fu(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,u=c===nc||c===ic,l=c===As||c===Cs;if(u||l){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Dc(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return u&&d&&d.height>0||l&&d&&s(d)?(e===null&&(e=new Dc(i)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&c++;return c===u}function r(a){const c=a.target;c.removeEventListener("dispose",r);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function u(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let M=0,x=_.length;M<x;M+=3){const C=_[M+0],T=_[M+1],b=_[M+2];f.push(C,T,T,b,b,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const C=M+0,T=M+1,b=M+2;f.push(C,T,T,b,b,C)}}else return;const m=new(Yh(f)?Qh:jh)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function l(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function ug(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function u(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function l(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)u(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function hg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,c){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const b=new Float32Array(C*T*4*h),E=new $h(b,C,T,h);E.type=Rn,E.needsUpdate=!0;const w=x*4;for(let P=0;P<h;P++){const U=p[P],D=_[P],I=M[P],F=C*T*4*P;for(let B=0;B<U.count;B++){const X=B*w;g===!0&&(s.fromBufferAttribute(U,B),b[F+X+0]=s.x,b[F+X+1]=s.y,b[F+X+2]=s.z,b[F+X+3]=0),v===!0&&(s.fromBufferAttribute(D,B),b[F+X+4]=s.x,b[F+X+5]=s.y,b[F+X+6]=s.z,b[F+X+7]=0),m===!0&&(s.fromBufferAttribute(I,B),b[F+X+8]=s.x,b[F+X+9]=s.y,b[F+X+10]=s.z,b[F+X+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new dt(C,T)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dg(i,t,e,n){let s=new WeakMap;function r(c){const u=n.render.frame,l=c.geometry,h=t.get(c,l);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}class s0 extends Ye{constructor(t,e,n,s,r,o,a,c,u,l=Ms){if(l!==Ms&&l!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ms&&(n=Vi),n===void 0&&l===Ps&&(n=Rs),super(null,s,r,o,a,c,l,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const r0=new Ye,du=new s0(1,1),o0=new $h,a0=new td,c0=new n0,pu=[],mu=[],gu=new Float32Array(16),vu=new Float32Array(9),xu=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),ke(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),ke(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),ke(e,n)}}function yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=qh,r=du):r=r0,e.setTexture2D(t||r,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||a0,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||c0,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||o0,s)}function Ig(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return _g;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return wg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Tg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Fg(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function zg(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bg(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gg(i,t){i.uniform1iv(this.addr,t)}function Vg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function Wg(i,t){i.uniform4iv(this.addr,t)}function Xg(i,t){i.uniform1uiv(this.addr,t)}function qg(i,t){i.uniform2uiv(this.addr,t)}function Yg(i,t){i.uniform3uiv(this.addr,t)}function Zg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){const n=this.cache,s=t.length,r=qo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r0,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=qo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||a0,r[o])}function Jg(i,t,e){const n=this.cache,s=t.length,r=qo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||c0,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=qo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||o0,r[o])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return zg;case 35674:return Og;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return jg}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class nv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),o=Ra.lastIndex;let a=r[1];const c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){_u(e,u===void 0?new tv(a,i,t):new ev(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new nv(a),_u(e,h)),e=h}}}class Ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);iv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Mu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sv=37297;let rv=0;function ov(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const yu=new se;function av(i){de._getMatrix(yu,de.workingColorSpace,i);const t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ov(i.getShaderSource(t),o)}else return s}function cv(i,t){const e=av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,t){let e;switch(t){case Rh:e="Linear";break;case Ph:e="Reinhard";break;case Lh:e="Cineon";break;case Kc:e="ACESFilmic";break;case Dh:e="AgX";break;case Ih:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new y;function uv(){de.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function fv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function rr(i){return i!==""}function Su(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(pv,gv)}const mv=new Map;function gv(i,t){let e=re[t];if(e===void 0){const n=mv.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(i){return i.replace(vv,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case xf:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=_v(e),u=Mv(e),l=yv(e),h=wv(e),f=Sv(e),d=hv(e),g=fv(r),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?re.tonemapping_pars_fragment:"",e.toneMapping!==fi?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=Ic(o),o=Su(o,e),o=bu(o,e),a=Ic(a),a=Su(a,e),a=bu(a,e),o=Tu(o),a=Tu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+o,x=_+p+a,C=Mu(s,s.VERTEX_SHADER,M),T=Mu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(C).trim(),I=s.getShaderInfoLog(T).trim();let F=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const X=wu(s,C,"vertex"),k=wu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+X+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||I==="")&&(B=!1);B&&(P.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(C),s.deleteShader(T),E=new Ao(s,v),w=dv(s,v)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let Tv=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Av(t),e.set(t,n)),n}}class Av{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}}function Cv(i,t,e,n,s,r,o){const a=new Kh,c=new Ev,u=new Set,l=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return u.add(w),w===0?"uv":`uv${w}`}function m(w,S,P,U,D){const I=U.fog,F=D.geometry,B=w.isMeshStandardMaterial?U.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),k=X&&X.mapping===Wo?X.image.height:null,tt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,vt=j!==void 0?j.length:0;let Ut=0;F.morphAttributes.position!==void 0&&(Ut=1),F.morphAttributes.normal!==void 0&&(Ut=2),F.morphAttributes.color!==void 0&&(Ut=3);let It,$,at,wt;if(tt){const Ct=Cn[tt];It=Ct.vertexShader,$=Ct.fragmentShader}else It=w.vertexShader,$=w.fragmentShader,c.update(w),at=c.getVertexShaderID(w),wt=c.getFragmentShaderID(w);const Z=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,Bt=!!w.map,Et=!!w.matcap,Zt=!!X,O=!!w.aoMap,ue=!!w.lightMap,Ft=!!w.bumpMap,Qt=!!w.normalMap,Mt=!!w.displacementMap,oe=!!w.emissiveMap,Ot=!!w.metalnessMap,L=!!w.roughnessMap,A=w.anisotropy>0,Y=w.clearcoat>0,nt=w.dispersion>0,ct=w.iridescence>0,et=w.sheen>0,Rt=w.transmission>0,gt=A&&!!w.anisotropyMap,Pt=Y&&!!w.clearcoatMap,Ht=Y&&!!w.clearcoatNormalMap,lt=Y&&!!w.clearcoatRoughnessMap,St=ct&&!!w.iridescenceMap,q=ct&&!!w.iridescenceThicknessMap,ot=et&&!!w.sheenColorMap,it=et&&!!w.sheenRoughnessMap,pt=!!w.specularMap,ft=!!w.specularColorMap,bt=!!w.specularIntensityMap,N=Rt&&!!w.transmissionMap,ut=Rt&&!!w.thicknessMap,W=!!w.gradientMap,Q=!!w.alphaMap,xt=w.alphaTest>0,ht=!!w.alphaHash,z=!!w.extensions;let st=fi;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(st=i.toneMapping);const yt={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:It,fragmentShader:$,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zs,alphaToCoverage:!!w.alphaToCoverage,map:Bt,matcap:Et,envMap:Zt,envMapMode:Zt&&X.mapping,envMapCubeUVHeight:k,aoMap:O,lightMap:ue,bumpMap:Ft,normalMap:Qt,displacementMap:f&&Mt,emissiveMap:oe,normalMapObjectSpace:Qt&&w.normalMapType===wf,normalMapTangentSpace:Qt&&w.normalMapType===Xh,metalnessMap:Ot,roughnessMap:L,anisotropy:A,anisotropyMap:gt,clearcoat:Y,clearcoatMap:Pt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:lt,dispersion:nt,iridescence:ct,iridescenceMap:St,iridescenceThicknessMap:q,sheen:et,sheenColorMap:ot,sheenRoughnessMap:it,specularMap:pt,specularColorMap:ft,specularIntensityMap:bt,transmission:Rt,transmissionMap:N,thicknessMap:ut,gradientMap:W,opaque:w.transparent===!1&&w.blending===hi&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:xt,alphaHash:ht,combine:w.combine,mapUv:Bt&&v(w.map.channel),aoMapUv:O&&v(w.aoMap.channel),lightMapUv:ue&&v(w.lightMap.channel),bumpMapUv:Ft&&v(w.bumpMap.channel),normalMapUv:Qt&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:oe&&v(w.emissiveMap.channel),metalnessMapUv:Ot&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:gt&&v(w.anisotropyMap.channel),clearcoatMapUv:Pt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:q&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:it&&v(w.sheenRoughnessMap.channel),specularMapUv:pt&&v(w.specularMap.channel),specularColorMapUv:ft&&v(w.specularColorMap.channel),specularIntensityMapUv:bt&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:ut&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Qt||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Bt||Q),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&w.map.isVideoTexture===!0&&de.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&de.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===he,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:z&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yt.vertexUv1s=u.has(1),yt.vertexUv2s=u.has(2),yt.vertexUv3s=u.has(3),u.clear(),yt}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const S=g[w.type];let P;if(S){const U=Cn[S];P=_r.clone(U.uniforms)}else P=w.uniforms;return P}function C(w,S){let P;for(let U=0,D=l.length;U<D;U++){const I=l[U];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new bv(i,S,w,r),l.push(P)),P}function T(w){if(--w.usedTimes===0){const S=l.indexOf(w);l[S]=l[l.length-1],l.pop(),w.destroy()}}function b(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:b,programs:l,dispose:E}}function Rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,f){e.length>1&&e.sort(h||Pv),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function l(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:u}}function Lv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Cu,i.set(n,[o])):s>=r.length?(o=new Cu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new _t};break;case"SpotLight":e={position:new y,direction:new y,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function Iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Uv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fv(i){const t=new Dv,e=Iv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new y);const s=new y,r=new le,o=new le;function a(u){let l=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,C=0,T=0,b=0;u.sort(Nv);for(let w=0,S=u.length;w<S;w++){const P=u[w],U=P.color,D=P.intensity,I=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=U.r*D,h+=U.g*D,f+=U.b*D;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],D);b++}else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,k=e.get(P);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=B,d++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(U).multiplyScalar(D),B.distance=I,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;const X=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,X.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=X.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=F,x++}v++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(U).multiplyScalar(D),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const X=P.shadow,k=e.get(P);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=B,g++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(D),B.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==C||E.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=C,E.numLightProbes=b,n.version=Uv++)}function c(u,l){let h=0,f=0,d=0,g=0,v=0;const m=l.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){const M=u[p];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ru(i){const t=new Fv(i),e=[],n=[];function s(l){u.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ru(i),t.set(s,[a])):r>=o.length?(a=new Ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class l0 extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ov extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`;function Gv(i,t,e){let n=new ol;const s=new dt,r=new dt,o=new ye,a=new l0({depthPacking:Wh}),c=new Ov,u={},l=e.maxTextureSize,h={[di]:Qe,[Qe]:di,[he]:he},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Bv,fragmentShader:kv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new pe;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let p=this.type;this.render=function(T,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Pn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==Gn&&this.type===Gn,I=p===Gn&&this.type!==Gn;for(let F=0,B=T.length;F<B;F++){const X=T[F],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||D===!0||I===!0){const vt=this.type!==Gn?{minFilter:tn,magFilter:tn}:{};k.map!==null&&k.map.dispose(),k.map=new ln(s.x,s.y,vt),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const j=k.getViewportCount();for(let vt=0;vt<j;vt++){const Ut=k.getViewport(vt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),U.viewport(o),k.updateMatrices(X,vt),n=k.getFrustum(),x(b,E,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Gn&&_(k,E),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,P)};function _(T,b){const E=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,E,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,E,d,v,null)}function M(T,b,E,w){let S=null;const P=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=S.uuid,D=b.uuid;let I=u[U];I===void 0&&(I={},u[U]=I);let F=I[D];F===void 0&&(F=S.clone(),I[D]=F,b.addEventListener("dispose",C)),S=F}if(S.visible=b.visible,S.wireframe=b.wireframe,w===Gn?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=E}return S}function x(T,b,E,w,S){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=t.update(T),I=T.material;if(Array.isArray(I)){const F=D.groups;for(let B=0,X=F.length;B<X;B++){const k=F[B],tt=I[k.materialIndex];if(tt&&tt.visible){const j=M(T,tt,w,S);T.onBeforeShadow(i,T,b,E,D,j,k),i.renderBufferDirect(E,null,D,j,T,k),T.onAfterShadow(i,T,b,E,D,j,k)}}}else if(I.visible){const F=M(T,I,w,S);T.onBeforeShadow(i,T,b,E,D,F,null),i.renderBufferDirect(E,null,D,F,T,null),T.onAfterShadow(i,T,b,E,D,F,null)}}const U=T.children;for(let D=0,I=U.length;D<I;D++)x(U[D],b,E,w,S)}function C(T){T.target.removeEventListener("dispose",C);for(const E in u){const w=u[E],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Vv={[$a]:Ka,[Ja]:tc,[ja]:ec,[Es]:Qa,[Ka]:$a,[tc]:Ja,[ec]:ja,[Qa]:Es};function Hv(i,t){function e(){let N=!1;const ut=new ye;let W=null;const Q=new ye(0,0,0,0);return{setMask:function(xt){W!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),W=xt)},setLocked:function(xt){N=xt},setClear:function(xt,ht,z,st,yt){yt===!0&&(xt*=st,ht*=st,z*=st),ut.set(xt,ht,z,st),Q.equals(ut)===!1&&(i.clearColor(xt,ht,z,st),Q.copy(ut))},reset:function(){N=!1,W=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,W=null,Q=null,xt=null;return{setReversed:function(ht){if(ut!==ht){const z=t.get("EXT_clip_control");ut?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT);const st=xt;xt=null,this.setClear(st)}ut=ht},getReversed:function(){return ut},setTest:function(ht){ht?Z(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(ht){W!==ht&&!N&&(i.depthMask(ht),W=ht)},setFunc:function(ht){if(ut&&(ht=Vv[ht]),Q!==ht){switch(ht){case $a:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ht}},setLocked:function(ht){N=ht},setClear:function(ht){xt!==ht&&(ut&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){N=!1,W=null,Q=null,xt=null,ut=!1}}}function s(){let N=!1,ut=null,W=null,Q=null,xt=null,ht=null,z=null,st=null,yt=null;return{setTest:function(Ct){N||(Ct?Z(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Ct){ut!==Ct&&!N&&(i.stencilMask(Ct),ut=Ct)},setFunc:function(Ct,ae,ce){(W!==Ct||Q!==ae||xt!==ce)&&(i.stencilFunc(Ct,ae,ce),W=Ct,Q=ae,xt=ce)},setOp:function(Ct,ae,ce){(ht!==Ct||z!==ae||st!==ce)&&(i.stencilOp(Ct,ae,ce),ht=Ct,z=ae,st=ce)},setLocked:function(Ct){N=Ct},setClear:function(Ct){yt!==Ct&&(i.clearStencil(Ct),yt=Ct)},reset:function(){N=!1,ut=null,W=null,Q=null,xt=null,ht=null,z=null,st=null,yt=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,u=new WeakMap;let l={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,C=null,T=null,b=new _t(0,0,0),E=0,w=!1,S=null,P=null,U=null,D=null,I=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=X>=2);let tt=null,j={};const vt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),It=new ye().fromArray(vt),$=new ye().fromArray(Ut);function at(N,ut,W,Q){const xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(N,ht),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<W;z++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ut+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}const wt={};wt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Es),Ft(!1),Qt(Ul),Z(i.CULL_FACE),O(Pn);function Z(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function mt(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function At(N,ut){return h[N]!==ut?(i.bindFramebuffer(N,ut),h[N]=ut,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ut),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Lt(N,ut){let W=d,Q=!1;if(N){W=f.get(ut),W===void 0&&(W=[],f.set(ut,W));const xt=N.textures;if(W.length!==xt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,z=xt.length;ht<z;ht++)W[ht]=i.COLOR_ATTACHMENT0+ht;W.length=xt.length,Q=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Q=!0);Q&&i.drawBuffers(W)}function Bt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Et={[Li]:i.FUNC_ADD,[Q0]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};Et[ef]=i.MIN,Et[nf]=i.MAX;const Zt={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(N,ut,W,Q,xt,ht,z,st,yt,Ct){if(N===Pn){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),N!==j0){if(N!==m||Ct!==w){if((p!==Li||x!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,x=Li),Ct)switch(N){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,M=null,C=null,T=null,b.set(0,0,0),E=0,m=N,w=Ct}return}xt=xt||ut,ht=ht||W,z=z||Q,(ut!==p||xt!==x)&&(i.blendEquationSeparate(Et[ut],Et[xt]),p=ut,x=xt),(W!==_||Q!==M||ht!==C||z!==T)&&(i.blendFuncSeparate(Zt[W],Zt[Q],Zt[ht],Zt[z]),_=W,M=Q,C=ht,T=z),(st.equals(b)===!1||yt!==E)&&(i.blendColor(st.r,st.g,st.b,yt),b.copy(st),E=yt),m=N,w=!1}function ue(N,ut){N.side===he?mt(i.CULL_FACE):Z(i.CULL_FACE);let W=N.side===Qe;ut&&(W=!W),Ft(W),N.blending===hi&&N.transparent===!1?O(Pn):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Qt(N){N!==K0?(Z(i.CULL_FACE),N!==P&&(N===Ul?i.cullFace(i.BACK):N===J0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),P=N}function Mt(N){N!==U&&(B&&i.lineWidth(N),U=N)}function oe(N,ut,W){N?(Z(i.POLYGON_OFFSET_FILL),(D!==ut||I!==W)&&(i.polygonOffset(ut,W),D=ut,I=W)):mt(i.POLYGON_OFFSET_FILL)}function Ot(N){N?Z(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function L(N){N===void 0&&(N=i.TEXTURE0+F-1),tt!==N&&(i.activeTexture(N),tt=N)}function A(N,ut,W){W===void 0&&(tt===null?W=i.TEXTURE0+F-1:W=tt);let Q=j[W];Q===void 0&&(Q={type:void 0,texture:void 0},j[W]=Q),(Q.type!==N||Q.texture!==ut)&&(tt!==W&&(i.activeTexture(W),tt=W),i.bindTexture(N,ut||wt[N]),Q.type=N,Q.texture=ut)}function Y(){const N=j[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(N){It.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),It.copy(N))}function it(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function pt(N,ut){let W=u.get(ut);W===void 0&&(W=new WeakMap,u.set(ut,W));let Q=W.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(ut,N.name),W.set(N,Q))}function ft(N,ut){const Q=u.get(ut).get(N);c.get(ut)!==Q&&(i.uniformBlockBinding(ut,Q,N.__bindingPointIndex),c.set(ut,Q))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},tt=null,j={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,C=null,T=null,b=new _t(0,0,0),E=0,w=!1,S=null,P=null,U=null,D=null,I=null,It.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:mt,bindFramebuffer:At,drawBuffers:Lt,useProgram:Bt,setBlending:O,setMaterial:ue,setFlipSided:Ft,setCullFace:Qt,setLineWidth:Mt,setPolygonOffset:oe,setScissorTest:Ot,activeTexture:L,bindTexture:A,unbindTexture:Y,compressedTexImage2D:nt,compressedTexImage3D:ct,texImage2D:St,texImage3D:q,updateUBOMapping:pt,uniformBlockBinding:ft,texStorage2D:Ht,texStorage3D:lt,texSubImage2D:et,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Pt,scissor:ot,viewport:it,reset:bt}}function Pu(i,t,e,n){const s=Wv(n);switch(e){case Oh:return i*t;case kh:return i*t;case Gh:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case wo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case lc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(i){switch(i){case $n:case Nh:return{byteLength:1,components:1};case vr:case Fh:case Sn:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Vi:case Jc:case Rn:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new dt,l=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):Do("canvas")}function v(L,A,Y){let nt=1;const ct=Ot(L);if((ct.width>Y||ct.height>Y)&&(nt=Y/Math.max(ct.width,ct.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(nt*ct.width),Rt=Math.floor(nt*ct.height);h===void 0&&(h=g(et,Rt));const gt=A?g(et,Rt):h;return gt.width=et,gt.height=Rt,gt.getContext("2d").drawImage(L,0,0,et,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+et+"x"+Rt+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,A,Y,nt,ct=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=A;if(A===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),A===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),A===i.RGBA){const Rt=ct?Xo:de.getTransfer(nt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=Rt===_e?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(L,A){let Y;return L?A===null||A===Vi||A===Rs?Y=i.DEPTH24_STENCIL8:A===Rn?Y=i.DEPTH32F_STENCIL8:A===vr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Rs?Y=i.DEPTH_COMPONENT24:A===Rn?Y=i.DEPTH_COMPONENT32F:A===vr&&(Y=i.DEPTH_COMPONENT16),Y}function C(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){const A=L.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&l.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),S(A)}function E(L){const A=n.get(L);if(A.__webglInit===void 0)return;const Y=L.source,nt=f.get(Y);if(nt){const ct=nt[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(L),Object.keys(nt).length===0&&f.delete(Y)}n.remove(L)}function w(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const Y=L.source,nt=f.get(Y);delete nt[A.__cacheKey],o.memory.textures--}function S(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let ct=0;ct<A.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[nt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Y=L.textures;for(let nt=0,ct=Y.length;nt<ct;nt++){const et=n.get(Y[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(Y[nt])}n.remove(L)}let P=0;function U(){P=0}function D(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function I(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function F(L,A){const Y=n.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Y,L,A);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function B(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){$(Y,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function X(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){$(Y,L,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function k(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){at(Y,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}const tt={[gr]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},j={[tn]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},vt={[Sf]:i.NEVER,[Rf]:i.ALWAYS,[bf]:i.LESS,[qh]:i.LEQUAL,[Tf]:i.EQUAL,[Cf]:i.GEQUAL,[Ef]:i.GREATER,[Af]:i.NOTEQUAL};function Ut(L,A){if(A.type===Rn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===ia||A.magFilter===Dr||A.magFilter===li||A.minFilter===Mn||A.minFilter===ia||A.minFilter===Dr||A.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,j[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,j[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==Dr&&A.minFilter!==li||A.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function It(L,A){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",T));const nt=A.source;let ct=f.get(nt);ct===void 0&&(ct={},f.set(nt,ct));const et=I(A);if(et!==L.__cacheKey){ct[et]===void 0&&(ct[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[et].usedTimes++;const Rt=ct[L.__cacheKey];Rt!==void 0&&(ct[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(A)),L.__cacheKey=et,L.__webglTexture=ct[et].texture}return Y}function $(L,A,Y){let nt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=i.TEXTURE_3D);const ct=It(L,A),et=A.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+Y);const Rt=n.get(et);if(et.version!==Rt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);const gt=de.getPrimaries(de.workingColorSpace),Pt=A.colorSpace===Wn?null:de.getPrimaries(A.colorSpace),Ht=A.colorSpace===Wn||gt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let lt=v(A.image,!1,s.maxTextureSize);lt=oe(A,lt);const St=r.convert(A.format,A.colorSpace),q=r.convert(A.type);let ot=M(A.internalFormat,St,q,A.colorSpace,A.isVideoTexture);Ut(nt,A);let it;const pt=A.mipmaps,ft=A.isVideoTexture!==!0,bt=Rt.__version===void 0||ct===!0,N=et.dataReady,ut=C(A,lt);if(A.isDepthTexture)ot=x(A.format===Ps,A.type),bt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,ot,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,ot,lt.width,lt.height,0,St,q,null));else if(A.isDataTexture)if(pt.length>0){ft&&bt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,pt[0].width,pt[0].height);for(let W=0,Q=pt.length;W<Q;W++)it=pt[W],ft?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,it.width,it.height,St,q,it.data):e.texImage2D(i.TEXTURE_2D,W,ot,it.width,it.height,0,St,q,it.data);A.generateMipmaps=!1}else ft?(bt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,lt.width,lt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,St,q,lt.data)):e.texImage2D(i.TEXTURE_2D,0,ot,lt.width,lt.height,0,St,q,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,pt[0].width,pt[0].height,lt.depth);for(let W=0,Q=pt.length;W<Q;W++)if(it=pt[W],A.format!==yn)if(St!==null)if(ft){if(N)if(A.layerUpdates.size>0){const xt=Pu(it.width,it.height,A.format,A.type);for(const ht of A.layerUpdates){const z=it.data.subarray(ht*xt/it.data.BYTES_PER_ELEMENT,(ht+1)*xt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ht,it.width,it.height,1,St,z)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,it.width,it.height,lt.depth,St,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,ot,it.width,it.height,lt.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,it.width,it.height,lt.depth,St,q,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,ot,it.width,it.height,lt.depth,0,St,q,it.data)}else{ft&&bt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,pt[0].width,pt[0].height);for(let W=0,Q=pt.length;W<Q;W++)it=pt[W],A.format!==yn?St!==null?ft?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,it.width,it.height,St,it.data):e.compressedTexImage2D(i.TEXTURE_2D,W,ot,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,it.width,it.height,St,q,it.data):e.texImage2D(i.TEXTURE_2D,W,ot,it.width,it.height,0,St,q,it.data)}else if(A.isDataArrayTexture)if(ft){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,lt.width,lt.height,lt.depth),N)if(A.layerUpdates.size>0){const W=Pu(lt.width,lt.height,A.format,A.type);for(const Q of A.layerUpdates){const xt=lt.data.subarray(Q*W/lt.data.BYTES_PER_ELEMENT,(Q+1)*W/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,St,q,xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,q,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,lt.width,lt.height,lt.depth,0,St,q,lt.data);else if(A.isData3DTexture)ft?(bt&&e.texStorage3D(i.TEXTURE_3D,ut,ot,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,q,lt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,lt.width,lt.height,lt.depth,0,St,q,lt.data);else if(A.isFramebufferTexture){if(bt)if(ft)e.texStorage2D(i.TEXTURE_2D,ut,ot,lt.width,lt.height);else{let W=lt.width,Q=lt.height;for(let xt=0;xt<ut;xt++)e.texImage2D(i.TEXTURE_2D,xt,ot,W,Q,0,St,q,null),W>>=1,Q>>=1}}else if(pt.length>0){if(ft&&bt){const W=Ot(pt[0]);e.texStorage2D(i.TEXTURE_2D,ut,ot,W.width,W.height)}for(let W=0,Q=pt.length;W<Q;W++)it=pt[W],ft?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,St,q,it):e.texImage2D(i.TEXTURE_2D,W,ot,St,q,it);A.generateMipmaps=!1}else if(ft){if(bt){const W=Ot(lt);e.texStorage2D(i.TEXTURE_2D,ut,ot,W.width,W.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,q,lt)}else e.texImage2D(i.TEXTURE_2D,0,ot,St,q,lt);m(A)&&p(nt),Rt.__version=et.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function at(L,A,Y){if(A.image.length!==6)return;const nt=It(L,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);const et=n.get(ct);if(ct.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+Y);const Rt=de.getPrimaries(de.workingColorSpace),gt=A.colorSpace===Wn?null:de.getPrimaries(A.colorSpace),Pt=A.colorSpace===Wn||Rt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Ht=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Ht&&!lt?St[Q]=v(A.image[Q],!0,s.maxCubemapSize):St[Q]=lt?A.image[Q].image:A.image[Q],St[Q]=oe(A,St[Q]);const q=St[0],ot=r.convert(A.format,A.colorSpace),it=r.convert(A.type),pt=M(A.internalFormat,ot,it,A.colorSpace),ft=A.isVideoTexture!==!0,bt=et.__version===void 0||nt===!0,N=ct.dataReady;let ut=C(A,q);Ut(i.TEXTURE_CUBE_MAP,A);let W;if(Ht){ft&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,pt,q.width,q.height);for(let Q=0;Q<6;Q++){W=St[Q].mipmaps;for(let xt=0;xt<W.length;xt++){const ht=W[xt];A.format!==yn?ot!==null?ft?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,ht.width,ht.height,ot,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,pt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,ht.width,ht.height,ot,it,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,pt,ht.width,ht.height,0,ot,it,ht.data)}}}else{if(W=A.mipmaps,ft&&bt){W.length>0&&ut++;const Q=Ot(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,pt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){ft?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,ot,it,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,pt,St[Q].width,St[Q].height,0,ot,it,St[Q].data);for(let xt=0;xt<W.length;xt++){const z=W[xt].image[Q].image;ft?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,z.width,z.height,ot,it,z.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,pt,z.width,z.height,0,ot,it,z.data)}}else{ft?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ot,it,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,pt,ot,it,St[Q]);for(let xt=0;xt<W.length;xt++){const ht=W[xt];ft?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,ot,it,ht.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,pt,ot,it,ht.image[Q])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),et.__version=ct.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function wt(L,A,Y,nt,ct,et){const Rt=r.convert(Y.format,Y.colorSpace),gt=r.convert(Y.type),Pt=M(Y.internalFormat,Rt,gt,Y.colorSpace),Ht=n.get(A),lt=n.get(Y);if(lt.__renderTarget=A,!Ht.__hasExternalTextures){const St=Math.max(1,A.width>>et),q=Math.max(1,A.height>>et);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,et,Pt,St,q,A.depth,0,Rt,gt,null):e.texImage2D(ct,et,Pt,St,q,0,Rt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ct,lt.__webglTexture,0,Ft(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ct,lt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(L,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const nt=A.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,et=x(A.stencilBuffer,ct),Rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Ft(A);Qt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,et,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{const nt=A.textures;for(let ct=0;ct<nt.length;ct++){const et=nt[ct],Rt=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),Pt=M(et.internalFormat,Rt,gt,et.colorSpace),Ht=Ft(A);Y&&Qt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Pt,A.width,A.height):Qt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,Pt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(A.depthTexture);nt.__renderTarget=A,(!nt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);const ct=nt.__webglTexture,et=Ft(A);if(A.depthTexture.format===Ms)Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(A.depthTexture.format===Ps)Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function At(L){const A=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){const ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=nt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");mt(A.__webglFramebuffer,L)}else if(Y){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=i.createRenderbuffer(),Z(A.__webglDepthbuffer[nt],L,!1);else{const ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Z(A.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,A,Y){const nt=n.get(L);A!==void 0&&wt(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&At(L)}function Bt(L){const A=L.texture,Y=n.get(L),nt=n.get(A);L.addEventListener("dispose",b);const ct=L.textures,et=L.isWebGLCubeRenderTarget===!0,Rt=ct.length>1;if(Rt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=A.version,o.memory.textures++),et){Y.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)Y.__webglFramebuffer[gt][Pt]=i.createFramebuffer()}else Y.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)Y.__webglFramebuffer[gt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let gt=0,Pt=ct.length;gt<Pt;gt++){const Ht=n.get(ct[gt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Qt(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){const Pt=ct[gt];Y.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[gt]);const Ht=r.convert(Pt.format,Pt.colorSpace),lt=r.convert(Pt.type),St=M(Pt.internalFormat,Ht,lt,Pt.colorSpace,L.isXRRenderTarget===!0),q=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,St,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)wt(Y.__webglFramebuffer[gt][Pt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else wt(Y.__webglFramebuffer[gt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,Pt=ct.length;gt<Pt;gt++){const Ht=ct[gt],lt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Ut(i.TEXTURE_2D,Ht),wt(Y.__webglFramebuffer,L,Ht,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(Ht)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,nt.__webglTexture),Ut(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)wt(Y.__webglFramebuffer[Pt],L,A,i.COLOR_ATTACHMENT0,gt,Pt);else wt(Y.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,gt,0);m(A)&&p(gt),e.unbindTexture()}L.depthBuffer&&At(L)}function Et(L){const A=L.textures;for(let Y=0,nt=A.length;Y<nt;Y++){const ct=A[Y];if(m(ct)){const et=_(L),Rt=n.get(ct).__webglTexture;e.bindTexture(et,Rt),p(et),e.unbindTexture()}}}const Zt=[],O=[];function ue(L){if(L.samples>0){if(Qt(L)===!1){const A=L.textures,Y=L.width,nt=L.height;let ct=i.COLOR_BUFFER_BIT;const et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),gt=A.length>1;if(gt)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);const Ht=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,ct,i.NEAREST),c===!0&&(Zt.length=0,O.length=0,Zt.push(i.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Zt.push(et),O.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);const Ht=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ft(L){return Math.min(s.maxSamples,L.samples)}function Qt(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(L){const A=o.render.frame;l.get(L)!==A&&(l.set(L,A),L.update())}function oe(L,A){const Y=L.colorSpace,nt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==zs&&Y!==Wn&&(de.getTransfer(Y)===_e?(nt!==yn||ct!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Qt}function qv(i,t){function e(n,s=Wn){let r;const o=de.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===yn)return i.RGBA;if(n===kh)return i.LUMINANCE;if(n===Gh)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===wo||n===So||n===bo||n===To)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===uc||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===uc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===_c||n===Mc||n===yc||n===wc||n===Sc||n===bc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Ec||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Cc||n===Rc||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Yv extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ee extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zv={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(u,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=l.position.distanceTo(h.position),d=.02,g=.005;u.inputState.pinching&&f>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`;class Jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:$v,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jv extends Os{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,u=null,l=null,h=null,f=null,d=null,g=null;const v=new Jv,m=e.getContextAttributes();let p=null,_=null;const M=[],x=[],C=new dt;let T=null;const b=new qe;b.viewport=new ye;const E=new qe;E.viewport=new ye;const w=[b,E],S=new Yv;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=M[$];return at===void 0&&(at=new Pa,M[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=M[$];return at===void 0&&(at=new Pa,M[$]=at),at.getGripSpace()},this.getHand=function($){let at=M[$];return at===void 0&&(at=new Pa,M[$]=at),at.getHandSpace()};function D($){const at=x.indexOf($.inputSource);if(at===-1)return;const wt=M[at];wt!==void 0&&(wt.update($.inputSource,$.frame,u||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",F);for(let $=0;$<M.length;$++){const at=x[$];at!==null&&(x[$]=null,M[$].disconnect(at))}P=null,U=null,v.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,_=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",I),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ln(d.framebufferWidth,d.framebufferHeight,{format:yn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,wt=null,Z=null;m.depth&&(Z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?Ps:Ms,wt=m.stencil?Rs:Vi);const mt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ln(f.textureWidth,f.textureHeight,{format:yn,type:$n,depthTexture:new s0(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F($){for(let at=0;at<$.removed.length;at++){const wt=$.removed[at],Z=x.indexOf(wt);Z>=0&&(x[Z]=null,M[Z].disconnect(wt))}for(let at=0;at<$.added.length;at++){const wt=$.added[at];let Z=x.indexOf(wt);if(Z===-1){for(let At=0;At<M.length;At++)if(At>=x.length){x.push(wt),Z=At;break}else if(x[At]===null){x[At]=wt,Z=At;break}if(Z===-1)break}const mt=M[Z];mt&&mt.connect(wt)}}const B=new y,X=new y;function k($,at,wt){B.setFromMatrixPosition(at.matrixWorld),X.setFromMatrixPosition(wt.matrixWorld);const Z=B.distanceTo(X),mt=at.projectionMatrix.elements,At=wt.projectionMatrix.elements,Lt=mt[14]/(mt[10]-1),Bt=mt[14]/(mt[10]+1),Et=(mt[9]+1)/mt[5],Zt=(mt[9]-1)/mt[5],O=(mt[8]-1)/mt[0],ue=(At[8]+1)/At[0],Ft=Lt*O,Qt=Lt*ue,Mt=Z/(-O+ue),oe=Mt*-O;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(oe),$.translateZ(Mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),mt[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Ot=Lt+Mt,L=Bt+Mt,A=Ft-oe,Y=Qt+(Z-oe),nt=Et*Bt/L*Ot,ct=Zt*Bt/L*Ot;$.projectionMatrix.makePerspective(A,Y,nt,ct,Ot,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function tt($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let at=$.near,wt=$.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),S.near=E.near=b.near=at,S.far=E.far=b.far=wt,(P!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,U=S.far),b.layers.mask=$.layers.mask|2,E.layers.mask=$.layers.mask|4,S.layers.mask=b.layers.mask|E.layers.mask;const Z=$.parent,mt=S.cameras;tt(S,Z);for(let At=0;At<mt.length;At++)tt(mt[At],Z);mt.length===2?k(S,b,E):S.projectionMatrix.copy(b.projectionMatrix),j($,S,Z)};function j($,at,wt){wt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let vt=null;function Ut($,at){if(l=at.getViewerPose(u||o),g=at,l!==null){const wt=l.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Z=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,Z=!0);for(let At=0;At<wt.length;At++){const Lt=wt[At];let Bt=null;if(d!==null)Bt=d.getViewport(Lt);else{const Zt=h.getViewSubImage(f,Lt);Bt=Zt.viewport,At===0&&(t.setRenderTargetTextures(_,Zt.colorTexture,f.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(_))}let Et=w[At];Et===void 0&&(Et=new qe,Et.layers.enable(At),Et.viewport=new ye,w[At]=Et),Et.matrix.fromArray(Lt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Lt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),At===0&&(S.matrix.copy(Et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Z===!0&&S.cameras.push(Et)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){const At=h.getDepthInformation(wt[0]);At&&At.isValid&&At.texture&&v.init(t,At,s.renderState)}}for(let wt=0;wt<M.length;wt++){const Z=x[wt],mt=M[wt];Z!==null&&mt!==void 0&&mt.update(Z,at,u||o)}vt&&vt($,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const It=new i0;It.setAnimationLoop(Ut),this.setAnimationLoop=function($){vt=$},this.dispose=function(){}}}const Si=new He,Qv=new le;function tx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,t0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Si)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function u(_,M){let x=s[_.id];x===void 0&&(g(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(_,C);const T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function l(_){const M=h();_.__bindingPointIndex=M;const x=i.createBuffer(),C=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=s[_.id],x=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,b=x.length;T<b;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,S=E.length;w<S;w++){const P=E[w];if(d(P,T,w,C)===!0){const U=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let F=0;F<D.length;F++){const B=D[F],X=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+I,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,I),I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,x,C){const T=_.value,b=M+"_"+x;if(C[b]===void 0)return typeof T=="number"||typeof T=="boolean"?C[b]=T:C[b]=T.clone(),!0;{const E=C[b];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[b]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(_){const M=_.uniforms;let x=0;const C=16;for(let b=0,E=M.length;b<E;b++){const w=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,P=w.length;S<P;S++){const U=w[S],D=Array.isArray(U.value)?U.value:[U.value];for(let I=0,F=D.length;I<F;I++){const B=D[I],X=v(B),k=x%C,tt=k%X.boundary,j=k+tt;x+=tt,j!==0&&C-j<X.storage&&(x+=C-j),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=X.storage}}}const T=x%C;return T>0&&(x+=C-T),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:u,dispose:p}}class nx{constructor(t={}){const{canvas:e=qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=fi,this.toneMappingExposure=1;const x=this;let C=!1,T=0,b=0,E=null,w=-1,S=null;const P=new ye,U=new ye;let D=null;const I=new _t(0);let F=0,B=e.width,X=e.height,k=1,tt=null,j=null;const vt=new ye(0,0,B,X),Ut=new ye(0,0,B,X);let It=!1;const $=new ol;let at=!1,wt=!1;const Z=new le,mt=new le,At=new y,Lt=new ye,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Zt(){return E===null?k:1}let O=n;function ue(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$c}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),O===null){const V="webgl2";if(O=ue(V,R),O===null)throw ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ft,Qt,Mt,oe,Ot,L,A,Y,nt,ct,et,Rt,gt,Pt,Ht,lt,St,q,ot,it,pt,ft,bt,N;function ut(){Ft=new cg(O),Ft.init(),ft=new qv(O,Ft),Qt=new ng(O,Ft,t,ft),Mt=new Hv(O,Ft),Qt.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),oe=new hg(O),Ot=new Rv,L=new Xv(O,Ft,Mt,Ot,Qt,ft,oe),A=new sg(x),Y=new ag(x),nt=new xd(O),bt=new tg(O,nt),ct=new lg(O,nt,oe,bt),et=new dg(O,ct,nt,oe),ot=new fg(O,Qt,L),lt=new ig(Ot),Rt=new Cv(x,A,Y,Ft,Qt,bt,lt),gt=new tx(x,Ot),Pt=new Lv,Ht=new zv(Ft),q=new Qm(x,A,Y,Mt,et,d,c),St=new Gv(x,et,Qt),N=new ex(O,oe,Qt,Mt),it=new eg(O,Ft,oe),pt=new ug(O,Ft,oe),oe.programs=Rt.programs,x.capabilities=Qt,x.extensions=Ft,x.properties=Ot,x.renderLists=Pt,x.shadowMap=St,x.state=Mt,x.info=oe}ut();const W=new jv(x,O);this.xr=W,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=Ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(B,X,!1))},this.getSize=function(R){return R.set(B,X)},this.setSize=function(R,V,K=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,X=V,e.width=Math.floor(R*k),e.height=Math.floor(V*k),K===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(B*k,X*k).floor()},this.setDrawingBufferSize=function(R,V,K){B=R,X=V,k=K,e.width=Math.floor(R*K),e.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,V,K,J){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,V,K,J),Mt.viewport(P.copy(vt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Ut)},this.setScissor=function(R,V,K,J){R.isVector4?Ut.set(R.x,R.y,R.z,R.w):Ut.set(R,V,K,J),Mt.scissor(U.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){Mt.setScissorTest(It=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(R=!0,V=!0,K=!0){let J=0;if(R){let H=!1;if(E!==null){const Tt=E.texture.format;H=Tt===il||Tt===nl||Tt===el}if(H){const Tt=E.texture.type,Nt=Tt===$n||Tt===Vi||Tt===vr||Tt===Rs||Tt===jc||Tt===Qc,kt=q.getClearColor(),Gt=q.getClearAlpha(),te=kt.r,ie=kt.g,Vt=kt.b;Nt?(g[0]=te,g[1]=ie,g[2]=Vt,g[3]=Gt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=te,v[1]=ie,v[2]=Vt,v[3]=Gt,O.clearBufferiv(O.COLOR,0,v))}else J|=O.COLOR_BUFFER_BIT}V&&(J|=O.DEPTH_BUFFER_BIT),K&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Pt.dispose(),Ht.dispose(),Ot.dispose(),A.dispose(),Y.dispose(),et.dispose(),bt.dispose(),N.dispose(),Rt.dispose(),W.dispose(),W.removeEventListener("sessionstart",fe),W.removeEventListener("sessionend",nn),bn.stop()};function Q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const R=oe.autoReset,V=St.enabled,K=St.autoUpdate,J=St.needsUpdate,H=St.type;ut(),oe.autoReset=R,St.enabled=V,St.autoUpdate=K,St.needsUpdate=J,St.type=H}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function z(R){const V=R.target;V.removeEventListener("dispose",z),st(V)}function st(R){yt(R),Ot.remove(R)}function yt(R){const V=Ot.get(R).programs;V!==void 0&&(V.forEach(function(K){Rt.releaseProgram(K)}),R.isShaderMaterial&&Rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,J,H,Tt){V===null&&(V=Bt);const Nt=H.isMesh&&H.matrixWorld.determinant()<0,kt=Y0(R,V,K,J,H);Mt.setMaterial(J,Nt);let Gt=K.index,te=1;if(J.wireframe===!0){if(Gt=ct.getWireframeAttribute(K),Gt===void 0)return;te=2}const ie=K.drawRange,Vt=K.attributes.position;let me=ie.start*te,Ee=(ie.start+ie.count)*te;Tt!==null&&(me=Math.max(me,Tt.start*te),Ee=Math.min(Ee,(Tt.start+Tt.count)*te)),Gt!==null?(me=Math.max(me,0),Ee=Math.min(Ee,Gt.count)):Vt!=null&&(me=Math.max(me,0),Ee=Math.min(Ee,Vt.count));const Ce=Ee-me;if(Ce<0||Ce===1/0)return;bt.setup(H,J,kt,K,Gt);let en,ve=it;if(Gt!==null&&(en=nt.get(Gt),ve=pt,ve.setIndex(en)),H.isMesh)J.wireframe===!0?(Mt.setLineWidth(J.wireframeLinewidth*Zt()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(H.isLine){let Wt=J.linewidth;Wt===void 0&&(Wt=1),Mt.setLineWidth(Wt*Zt()),H.isLineSegments?ve.setMode(O.LINES):H.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else H.isPoints?ve.setMode(O.POINTS):H.isSprite&&ve.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Wt=H._multiDrawStarts,Nn=H._multiDrawCounts,xe=H._multiDrawCount,mn=Gt?nt.get(Gt).bytesPerElement:1,$i=Ot.get(J).currentProgram.getUniforms();for(let sn=0;sn<xe;sn++)$i.setValue(O,"_gl_DrawID",sn),ve.render(Wt[sn]/mn,Nn[sn])}else if(H.isInstancedMesh)ve.renderInstances(me,Ce,H.count);else if(K.isInstancedBufferGeometry){const Wt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nn=Math.min(K.instanceCount,Wt);ve.renderInstances(me,Ce,Nn)}else ve.render(me,Ce)};function Ct(R,V,K){R.transparent===!0&&R.side===he&&R.forceSinglePass===!1?(R.side=Qe,R.needsUpdate=!0,Lr(R,V,K),R.side=di,R.needsUpdate=!0,Lr(R,V,K),R.side=he):Lr(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),p=Ht.get(K),p.init(V),M.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==K&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const J=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const Tt=H.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){const kt=Tt[Nt];Ct(kt,K,H),J.add(kt)}else Ct(Tt,K,H),J.add(Tt)}),M.pop(),p=null,J},this.compileAsync=function(R,V,K=null){const J=this.compile(R,V,K);return new Promise(H=>{function Tt(){if(J.forEach(function(Nt){Ot.get(Nt).currentProgram.isReady()&&J.delete(Nt)}),J.size===0){H(R);return}setTimeout(Tt,10)}Ft.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ae=null;function ce(R){ae&&ae(R)}function fe(){bn.stop()}function nn(){bn.start()}const bn=new i0;bn.setAnimationLoop(ce),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(R){ae=R,W.setAnimationLoop(R),R===null?bn.stop():bn.start()},W.addEventListener("sessionstart",fe),W.addEventListener("sessionend",nn),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(V),V=W.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,V,E),p=Ht.get(R,M.length),p.init(V),M.push(p),mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(mt),wt=this.localClippingEnabled,at=lt.init(this.clippingPlanes,wt),m=Pt.get(R,_.length),m.init(),_.push(m),W.enabled===!0&&W.isPresenting===!0){const Tt=x.xr.getDepthSensingMesh();Tt!==null&&vi(Tt,V,-1/0,x.sortObjects)}vi(R,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(tt,j),Et=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Et&&q.addToRenderList(m,R),this.info.render.frame++,at===!0&&lt.beginShadows();const K=p.state.shadowsArray;St.render(K,R,V),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){const Tt=V.cameras;if(H.length>0)for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){const Gt=Tt[Nt];Pr(J,H,R,Gt)}Et&&q.render(R);for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){const Gt=Tt[Nt];Vs(m,R,Gt,Gt.viewport)}}else H.length>0&&Pr(J,H,R,V),Et&&q.render(R),Vs(m,R,V);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,V),bt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],at===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function vi(R,V,K,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){J&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(mt);const Nt=et.update(R),kt=R.material;kt.visible&&m.push(R,Nt,kt,K,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){const Nt=et.update(R),kt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Lt.copy(Nt.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(mt)),Array.isArray(kt)){const Gt=Nt.groups;for(let te=0,ie=Gt.length;te<ie;te++){const Vt=Gt[te],me=kt[Vt.materialIndex];me&&me.visible&&m.push(R,Nt,me,K,Lt.z,Vt)}}else kt.visible&&m.push(R,Nt,kt,K,Lt.z,null)}}const Tt=R.children;for(let Nt=0,kt=Tt.length;Nt<kt;Nt++)vi(Tt[Nt],V,K,J)}function Vs(R,V,K,J){const H=R.opaque,Tt=R.transmissive,Nt=R.transparent;p.setupLightsView(K),at===!0&&lt.setGlobalState(x.clippingPlanes,K),J&&Mt.viewport(P.copy(J)),H.length>0&&Un(H,V,K),Tt.length>0&&Un(Tt,V,K),Nt.length>0&&Un(Nt,V,K),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Pr(R,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new ln(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Sn:$n,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[J.id],Nt=J.viewport||P;Tt.setSize(Nt.z,Nt.w);const kt=x.getRenderTarget();x.setRenderTarget(Tt),x.getClearColor(I),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Et&&q.render(K);const Gt=x.toneMapping;x.toneMapping=fi;const te=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),at===!0&&lt.setGlobalState(x.clippingPlanes,J),Un(R,K,J),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Vt=0,me=V.length;Vt<me;Vt++){const Ee=V[Vt],Ce=Ee.object,en=Ee.geometry,ve=Ee.material,Wt=Ee.group;if(ve.side===he&&Ce.layers.test(J.layers)){const Nn=ve.side;ve.side=Qe,ve.needsUpdate=!0,Pl(Ce,K,J,en,ve,Wt),ve.side=Nn,ve.needsUpdate=!0,ie=!0}}ie===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}x.setRenderTarget(kt),x.setClearColor(I,F),te!==void 0&&(J.viewport=te),x.toneMapping=Gt}function Un(R,V,K){const J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Tt=R.length;H<Tt;H++){const Nt=R[H],kt=Nt.object,Gt=Nt.geometry,te=J===null?Nt.material:J,ie=Nt.group;kt.layers.test(K.layers)&&Pl(kt,V,K,Gt,te,ie)}}function Pl(R,V,K,J,H,Tt){R.onBeforeRender(x,V,K,J,H,Tt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(x,V,K,J,R,Tt),H.transparent===!0&&H.side===he&&H.forceSinglePass===!1?(H.side=Qe,H.needsUpdate=!0,x.renderBufferDirect(K,V,J,H,R,Tt),H.side=di,H.needsUpdate=!0,x.renderBufferDirect(K,V,J,H,R,Tt),H.side=he):x.renderBufferDirect(K,V,J,H,R,Tt),R.onAfterRender(x,V,K,J,H,Tt)}function Lr(R,V,K){V.isScene!==!0&&(V=Bt);const J=Ot.get(R),H=p.state.lights,Tt=p.state.shadowsArray,Nt=H.state.version,kt=Rt.getParameters(R,H.state,Tt,V,K),Gt=Rt.getProgramCacheKey(kt);let te=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?Y:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",z),te=new Map,J.programs=te);let ie=te.get(Gt);if(ie!==void 0){if(J.currentProgram===ie&&J.lightsStateVersion===Nt)return Dl(R,kt),ie}else kt.uniforms=Rt.getUniforms(R),R.onBeforeCompile(kt,x),ie=Rt.acquireProgram(kt,Gt),te.set(Gt,ie),J.uniforms=kt.uniforms;const Vt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=lt.uniform),Dl(R,kt),J.needsLights=$0(R),J.lightsStateVersion=Nt,J.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMap.value=H.state.directionalShadowMap,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotShadowMap.value=H.state.spotShadowMap,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMap.value=H.state.pointShadowMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=ie,J.uniformsList=null,ie}function Ll(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Ao.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Dl(R,V){const K=Ot.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Y0(R,V,K,J,H){V.isScene!==!0&&(V=Bt),L.resetTextureUnits();const Tt=V.fog,Nt=J.isMeshStandardMaterial?V.environment:null,kt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zs,Gt=(J.isMeshStandardMaterial?Y:A).get(J.envMap||Nt),te=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ie=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Vt=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,Ee=!!K.morphAttributes.color;let Ce=fi;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ce=x.toneMapping);const en=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ve=en!==void 0?en.length:0,Wt=Ot.get(J),Nn=p.state.lights;if(at===!0&&(wt===!0||R!==S)){const fn=R===S&&J.id===w;lt.setState(J,R,fn)}let xe=!1;J.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Nn.state.version||Wt.outputColorSpace!==kt||H.isBatchedMesh&&Wt.batching===!1||!H.isBatchedMesh&&Wt.batching===!0||H.isBatchedMesh&&Wt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Wt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Wt.instancing===!1||!H.isInstancedMesh&&Wt.instancing===!0||H.isSkinnedMesh&&Wt.skinning===!1||!H.isSkinnedMesh&&Wt.skinning===!0||H.isInstancedMesh&&Wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Wt.instancingMorph===!1&&H.morphTexture!==null||Wt.envMap!==Gt||J.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==lt.numPlanes||Wt.numIntersection!==lt.numIntersection)||Wt.vertexAlphas!==te||Wt.vertexTangents!==ie||Wt.morphTargets!==Vt||Wt.morphNormals!==me||Wt.morphColors!==Ee||Wt.toneMapping!==Ce||Wt.morphTargetsCount!==ve)&&(xe=!0):(xe=!0,Wt.__version=J.version);let mn=Wt.currentProgram;xe===!0&&(mn=Lr(J,V,H));let $i=!1,sn=!1,Hs=!1;const Re=mn.getUniforms(),Tn=Wt.uniforms;if(Mt.useProgram(mn.program)&&($i=!0,sn=!0,Hs=!0),J.id!==w&&(w=J.id,sn=!0),$i||S!==R){Mt.buffers.depth.getReversed()?(Z.copy(R.projectionMatrix),Zf(Z),$f(Z),Re.setValue(O,"projectionMatrix",Z)):Re.setValue(O,"projectionMatrix",R.projectionMatrix),Re.setValue(O,"viewMatrix",R.matrixWorldInverse);const Jn=Re.map.cameraPosition;Jn!==void 0&&Jn.setValue(O,At.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Re.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Re.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,sn=!0,Hs=!0)}if(H.isSkinnedMesh){Re.setOptional(O,H,"bindMatrix"),Re.setOptional(O,H,"bindMatrixInverse");const fn=H.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Re.setValue(O,"boneTexture",fn.boneTexture,L))}H.isBatchedMesh&&(Re.setOptional(O,H,"batchingTexture"),Re.setValue(O,"batchingTexture",H._matricesTexture,L),Re.setOptional(O,H,"batchingIdTexture"),Re.setValue(O,"batchingIdTexture",H._indirectTexture,L),Re.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Re.setValue(O,"batchingColorTexture",H._colorsTexture,L));const Ws=K.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&ot.update(H,K,mn),(sn||Wt.receiveShadow!==H.receiveShadow)&&(Wt.receiveShadow=H.receiveShadow,Re.setValue(O,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Tn.envMap.value=Gt,Tn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Tn.envMapIntensity.value=V.environmentIntensity),sn&&(Re.setValue(O,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Z0(Tn,Hs),Tt&&J.fog===!0&&gt.refreshFogUniforms(Tn,Tt),gt.refreshMaterialUniforms(Tn,J,k,X,p.state.transmissionRenderTarget[R.id]),Ao.upload(O,Ll(Wt),Tn,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ao.upload(O,Ll(Wt),Tn,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Re.setValue(O,"center",H.center),Re.setValue(O,"modelViewMatrix",H.modelViewMatrix),Re.setValue(O,"normalMatrix",H.normalMatrix),Re.setValue(O,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const fn=J.uniformsGroups;for(let Jn=0,jn=fn.length;Jn<jn;Jn++){const Il=fn[Jn];N.update(Il,mn),N.bind(Il,mn)}}return mn}function Z0(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function $0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,V,K){Ot.get(R.texture).__webglTexture=V,Ot.get(R.depthTexture).__webglTexture=K;const J=Ot.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const K=Ot.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){E=R,T=V,b=K;let J=!0,H=null,Tt=!1,Nt=!1;if(R){const Gt=Ot.get(R);if(Gt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(O.FRAMEBUFFER,null),J=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Gt.__hasExternalTextures)L.rebindTextures(R,Ot.get(R.texture).__webglTexture,Ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Vt=R.depthTexture;if(Gt.__boundDepthTexture!==Vt){if(Vt!==null&&Ot.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);const ie=Ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?H=ie[V][K]:H=ie[V],Tt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?H=Ot.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?H=ie[K]:H=ie,P.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else P.copy(vt).multiplyScalar(k).floor(),U.copy(Ut).multiplyScalar(k).floor(),D=It;if(Mt.bindFramebuffer(O.FRAMEBUFFER,H)&&J&&Mt.drawBuffers(R,H),Mt.viewport(P),Mt.scissor(U),Mt.setScissorTest(D),Tt){const Gt=Ot.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Gt.__webglTexture,K)}else if(Nt){const Gt=Ot.get(R.texture),te=V||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.__webglTexture,K||0,te)}w=-1},this.readRenderTargetPixels=function(R,V,K,J,H,Tt,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){Mt.bindFramebuffer(O.FRAMEBUFFER,kt);try{const Gt=R.texture,te=Gt.format,ie=Gt.type;if(!Qt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&K>=0&&K<=R.height-H&&O.readPixels(V,K,J,H,ft.convert(te),ft.convert(ie),Tt)}finally{const Gt=E!==null?Ot.get(E).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,J,H,Tt,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){const Gt=R.texture,te=Gt.format,ie=Gt.type;if(!Qt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-J&&K>=0&&K<=R.height-H){Mt.bindFramebuffer(O.FRAMEBUFFER,kt);const Vt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Vt),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),O.readPixels(V,K,J,H,ft.convert(te),ft.convert(ie),0);const me=E!==null?Ot.get(E).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,me);const Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yf(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Vt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(Vt),O.deleteSync(Ee),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,K=0){R.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-K),H=Math.floor(R.image.width*J),Tt=Math.floor(R.image.height*J),Nt=V!==null?V.x:0,kt=V!==null?V.y:0;L.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Nt,kt,H,Tt),Mt.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,J=null,H=0){R.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],V=arguments[2],H=arguments[3]||0,K=null);let Tt,Nt,kt,Gt,te,ie,Vt,me,Ee;const Ce=R.isCompressedTexture?R.mipmaps[H]:R.image;K!==null?(Tt=K.max.x-K.min.x,Nt=K.max.y-K.min.y,kt=K.isBox3?K.max.z-K.min.z:1,Gt=K.min.x,te=K.min.y,ie=K.isBox3?K.min.z:0):(Tt=Ce.width,Nt=Ce.height,kt=Ce.depth||1,Gt=0,te=0,ie=0),J!==null?(Vt=J.x,me=J.y,Ee=J.z):(Vt=0,me=0,Ee=0);const en=ft.convert(V.format),ve=ft.convert(V.type);let Wt;V.isData3DTexture?(L.setTexture3D(V,0),Wt=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Wt=O.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const Nn=O.getParameter(O.UNPACK_ROW_LENGTH),xe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),mn=O.getParameter(O.UNPACK_SKIP_PIXELS),$i=O.getParameter(O.UNPACK_SKIP_ROWS),sn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),O.pixelStorei(O.UNPACK_SKIP_ROWS,te),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);const Hs=R.isDataArrayTexture||R.isData3DTexture,Re=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Tn=Ot.get(R),Ws=Ot.get(V),fn=Ot.get(Tn.__renderTarget),Jn=Ot.get(Ws.__renderTarget);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,fn.__webglFramebuffer),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let jn=0;jn<kt;jn++)Hs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(R).__webglTexture,H,ie+jn),R.isDepthTexture?(Re&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(V).__webglTexture,H,Ee+jn),O.blitFramebuffer(Gt,te,Tt,Nt,Vt,me,Tt,Nt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Re?O.copyTexSubImage3D(Wt,H,Vt,me,Ee+jn,Gt,te,Tt,Nt):O.copyTexSubImage2D(Wt,H,Vt,me,Ee+jn,Gt,te,Tt,Nt);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Re?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Wt,H,Vt,me,Ee,Tt,Nt,kt,en,ve,Ce.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Wt,H,Vt,me,Ee,Tt,Nt,kt,en,Ce.data):O.texSubImage3D(Wt,H,Vt,me,Ee,Tt,Nt,kt,en,ve,Ce):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,Vt,me,Tt,Nt,en,ve,Ce.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,Vt,me,Ce.width,Ce.height,en,Ce.data):O.texSubImage2D(O.TEXTURE_2D,H,Vt,me,Tt,Nt,en,ve,Ce);O.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,mn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$i),O.pixelStorei(O.UNPACK_SKIP_IMAGES,sn),H===0&&V.generateMipmaps&&O.generateMipmap(Wt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,K=null,J=null,H=0){return R.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,R=arguments[2],V=arguments[3],H=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,K,J,H)},this.initRenderTarget=function(R){Ot.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){T=0,b=0,E=null,Mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class ll{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new ll(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Er extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ix{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new y;class Io{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class u0 extends mi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let us;const $s=new y,hs=new y,fs=new y,ds=new dt,Ks=new dt,h0=new le,Qr=new y,Js=new y,to=new y,Lu=new dt,La=new dt,Du=new dt;class sx extends Te{constructor(t=new u0){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ix(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Io(n,3,0,!1)),us.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),h0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-fs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;eo(Qr.set(-.5,-.5,0),fs,o,hs,s,r),eo(Js.set(.5,-.5,0),fs,o,hs,s,r),eo(to.set(.5,.5,0),fs,o,hs,s,r),Lu.set(0,0),La.set(1,0),Du.set(1,1);let a=t.ray.intersectTriangle(Qr,Js,to,!1,$s);if(a===null&&(eo(Js.set(-.5,.5,0),fs,o,hs,s,r),La.set(0,1),a=t.ray.intersectTriangle(Qr,to,Js,!1,$s),a===null))return;const c=t.ray.origin.distanceTo($s);c<t.near||c>t.far||e.push({distance:c,point:$s.clone(),uv:pn.getInterpolation($s,Qr,Js,to,Lu,La,Du,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function eo(i,t,e,n,s,r){ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*ds.x-s*ds.y,Ks.y=s*ds.x+r*ds.y):Ks.copy(ds),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(h0)}class rx extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,u=tn,l=tn,h,f){super(null,o,a,c,u,l,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Iu extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ps=new le,Uu=new le,no=[],Nu=new Xi,ox=new le,js=new rt,Qs=new qi;class Yi extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Iu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ox)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Nu.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Nu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Qs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Uu.multiplyMatrices(n,ps),js.matrixWorld=Uu,js.raycast(t,no);for(let o=0,a=no.length;o<a;o++){const c=no[o];c.instanceId=r,c.object=this,e.push(c)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rx(new Float32Array(s*this.count),s,this.count,tl,Rn));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Yo extends mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Uo=new y,No=new y,Fu=new le,tr=new rl,io=new qi,Da=new y,zu=new y;class ax extends Te{constructor(t=new pe,e=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Uo.fromBufferAttribute(e,s-1),No.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(No);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Fu.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=u){const p=l.getX(v),_=l.getX(v+1),M=so(this,t,tr,c,p,_);M&&e.push(M)}if(this.isLineLoop){const v=l.getX(g-1),m=l.getX(d),p=so(this,t,tr,c,v,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=u){const p=so(this,t,tr,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=so(this,t,tr,c,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function so(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),No.fromBufferAttribute(o,r),e.distanceSqToSegment(Uo,No,Da,zu)>n)return;Da.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Da);if(!(c<t.near||c>t.far))return{distance:c,point:zu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ou=new y,Bu=new y;class Mr extends ax{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ou.fromBufferAttribute(e,s),Bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Bu);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cx extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ku=new le,Uc=new rl,ro=new qi,oo=new y;class lx extends Te{constructor(t=new pe,e=new cx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;ku.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=u.getX(g);oo.fromBufferAttribute(h,m),Gu(oo,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)oo.fromBufferAttribute(h,g),Gu(oo,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gu(i,t,e,n,s,r,o){const a=Uc.distanceSqToPoint(i);if(a<e){const c=new y;Uc.closestPointToPoint(i,c),c.applyMatrix4(n);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class f0 extends Ye{constructor(t,e,n,s,r,o,a,c,u){super(t,e,n,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new y);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new y,s=[],r=[],o=[],a=new y,c=new le;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new y)}r[0]=new y,o[0]=new y;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ul extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=u-this.aY;c=f*l-d*h+this.aX,u=f*h+d*l+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ux extends ul{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){s(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,l,h){let f=(o-r)/u-(a-r)/(u+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+h)+(c-a)/h;f*=l,d*=l,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ao=new y,Ia=new hl,Ua=new hl,Na=new hl;class Ar extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),u=ao);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ao),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(l),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ia.initNonuniformCatmullRom(u.x,h.x,f.x,l.x,g,v,m),Ua.initNonuniformCatmullRom(u.y,h.y,f.y,l.y,g,v,m),Na.initNonuniformCatmullRom(u.z,h.z,f.z,l.z,g,v,m)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(u.x,h.x,f.x,l.x,this.tension),Ua.initCatmullRom(u.y,h.y,f.y,l.y,this.tension),Na.initCatmullRom(u.z,h.z,f.z,l.z,this.tension));return n.set(Ia.calc(c),Ua.calc(c),Na.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function hx(i,t){const e=1-i;return e*e*t}function fx(i,t){return 2*(1-i)*i*t}function dx(i,t){return i*i*t}function fr(i,t,e,n){return hx(i,t)+fx(i,e)+dx(i,n)}function px(i,t){const e=1-i;return e*e*e*t}function mx(i,t){const e=1-i;return 3*e*e*i*t}function gx(i,t){return 3*(1-i)*i*i*t}function vx(i,t){return i*i*i*t}function dr(i,t,e,n,s){return px(i,t)+mx(i,e)+gx(i,n)+vx(i,s)}class d0 extends In{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xx extends In{constructor(t=new y,e=new y,n=new y,s=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new y){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class p0 extends In{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _x extends In{constructor(t=new y,e=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class m0 extends In{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mx extends In{constructor(t=new y,e=new y,n=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new y){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g0 extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Vu(a,c.x,u.x,l.x,h.x),Vu(a,c.y,u.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Hu=Object.freeze({__proto__:null,ArcCurve:ux,CatmullRomCurve3:Ar,CubicBezierCurve:d0,CubicBezierCurve3:xx,EllipseCurve:ul,LineCurve:p0,LineCurve3:_x,QuadraticBezierCurve:m0,QuadraticBezierCurve3:Mx,SplineCurve:g0});class yx extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let u=0;u<c.length;u++){const l=c[u];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Hu[s.type]().fromJSON(s))}return this}}class Wu extends yx{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new p0(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new m0(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new d0(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new g0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+u,e+l,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const u=new ul(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fl extends pe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],u=[],l=1/e,h=new y,f=new dt,d=new y,g=new y,v=new y;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const M=n+_*l*s,x=Math.sin(M),C=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*x,h.y=t[T].y,h.z=t[T].x*C,o.push(h.x,h.y,h.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);const b=c[3*T+0]*x,E=c[3*T+1],w=c[3*T+0]*C;u.push(b,E,w)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const x=M+_*t.length,C=x,T=x+t.length,b=x+t.length+1,E=x+1;r.push(C,T,E),r.push(b,E,T)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class Zo extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],u=new y,l=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;u.x=t*Math.cos(d),u.y=t*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[f]/t+1)/2,l.y=(o[f+1]/t+1)/2,c.push(l.x,l.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dn extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){const x=new y,C=new y;let T=0;const b=(e-t)/n;for(let E=0;E<=r;E++){const w=[],S=E/r,P=S*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,I=D*c+a,F=Math.sin(I),B=Math.cos(I);C.x=P*F,C.y=-S*n+m,C.z=P*B,h.push(C.x,C.y,C.z),x.set(F,b,B).normalize(),f.push(x.x,x.y,x.z),d.push(D,1-S),w.push(g++)}v.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const S=v[w][E],P=v[w+1][E],U=v[w+1][E+1],D=v[w][E+1];(t>0||w!==0)&&(l.push(S,P,D),T+=3),(e>0||w!==r-1)&&(l.push(P,U,D),T+=3)}u.addGroup(p,T,0),p+=T}function M(x){const C=g,T=new dt,b=new y;let E=0;const w=x===!0?t:e,S=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const I=U/s*c+a,F=Math.cos(I),B=Math.sin(I);b.x=w*B,b.y=m*S,b.z=w*F,h.push(b.x,b.y,b.z),f.push(0,S,0),T.x=F*.5+.5,T.y=B*.5*S+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){const D=C+U,I=P+U;x===!0?l.push(I,I+1,D):l.push(I+1,I,D),E+=3}u.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ds extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ds(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new y,x=new y,C=new y;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],x),d(e[T+2],C),c(M,x,C,_)}function c(_,M,x,C){const T=C+1,b=[];for(let E=0;E<=T;E++){b[E]=[];const w=_.clone().lerp(x,E/T),S=M.clone().lerp(x,E/T),P=T-E;for(let U=0;U<=P;U++)U===0&&E===T?b[E][U]=w:b[E][U]=w.clone().lerp(S,U/P)}for(let E=0;E<T;E++)for(let w=0;w<2*(T-E)-1;w++){const S=Math.floor(w/2);w%2===0?(f(b[E][S+1]),f(b[E+1][S]),f(b[E][S])):(f(b[E][S+1]),f(b[E+1][S+1]),f(b[E+1][S]))}}function u(_){const M=new y;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function l(){const _=new y;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const x=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;o.push(x,1-C)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){const M=o[_+0],x=o[_+2],C=o[_+4],T=Math.max(M,x,C),b=Math.min(M,x,C);T>.9&&b<.1&&(M<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),C<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const _=new y,M=new y,x=new y,C=new y,T=new dt,b=new dt,E=new dt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),C.copy(_).add(M).add(x).divideScalar(3);const P=m(C);v(T,S+0,_,P),v(b,S+2,M,P),v(E,S+4,x,P)}}function v(_,M,x,C){C<0&&_.x===1&&(o[M]=_.x-1),x.x===0&&x.z===0&&(o[M]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.vertices,t.indices,t.radius,t.details)}}class Fo extends Wu{constructor(t){super(t),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Wu().fromJSON(s))}return this}}const wx={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=v0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,u,l,h,f,d;if(n&&(r=Ax(i,t,r,e)),i.length>80*e){a=u=i[0],c=l=i[1];for(let g=e;g<s;g+=e)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>u&&(u=h),f>l&&(l=f);d=Math.max(u-a,l-c),d=d!==0?32767/d:0}return yr(r,o,e,a,c,d,0),o}};function v0(i,t,e,n,s){let r,o;if(s===Ox(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Xu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Xu(r,i[r],i[r+1],o);return o&&$o(o,o.next)&&(Sr(o),o=o.next),o}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($o(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Dx(i,n,s,r);let a=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?bx(i,n,s,r):Sx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Sr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=Tx(Hi(i),t,e),yr(i,t,e,n,s,r,2)):o===2&&Ex(i,t,e,n,s,r):yr(Hi(i),t,e,n,s,r,1);break}}}function Sx(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,u=n.y,l=s<r?s<o?s:o:r<o?r:o,h=a<c?a<u?a:u:c<u?c:u,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>u?a:u:c>u?c:u;let g=n.next;for(;g!==t;){if(g.x>=l&&g.x<=f&&g.y>=h&&g.y<=d&&xs(s,a,r,c,o,u,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bx(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,c=r.x,u=o.x,l=s.y,h=r.y,f=o.y,d=a<c?a<u?a:u:c<u?c:u,g=l<h?l<f?l:f:h<f?h:f,v=a>c?a>u?a:u:c>u?c:u,m=l>h?l>f?l:f:h>f?h:f,p=Nc(d,g,t,e,n),_=Nc(v,m,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xs(a,l,c,h,u,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&xs(a,l,c,h,u,f,x.x,x.y)&&Pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xs(a,l,c,h,u,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&xs(a,l,c,h,u,f,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tx(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!$o(s,r)&&x0(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Sr(n),Sr(n.next),n=i=r),n=n.next}while(n!==i);return Hi(n)}function Ex(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nx(o,a)){let c=_0(o,a);o=Hi(o,o.next),c=Hi(c,c.next),yr(o,t,e,n,s,r,0),yr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ax(i,t,e,n){const s=[];let r,o,a,c,u;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,u=v0(i,a,c,n,!1),u===u.next&&(u.steiner=!0),s.push(Ux(u));for(s.sort(Cx),r=0;r<s.length;r++)e=Rx(s[r],e);return e}function Cx(i,t){return i.x-t.x}function Rx(i,t){const e=Px(i,t);if(!e)return t;const n=_0(e,i);return Hi(n,n.next),Hi(e,e.next)}function Px(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,u=s.y;let l=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&xs(o<u?r:n,o,c,u,o<u?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),wr(e,i)&&(h<l||h===l&&(e.x>s.x||e.x===s.x&&Lx(s,e)))&&(s=e,l=h)),e=e.next;while(e!==a);return s}function Lx(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Dx(i,t,e,n){let s=i;do s.z===0&&(s.z=Nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(i){let t,e,n,s,r,o,a,c,u=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(c=u;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(o>1);return i}function Nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ux(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fx(i,t)&&(wr(i,t)&&wr(t,i)&&zx(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||$o(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $o(i,t){return i.x===t.x&&i.y===t.y}function x0(i,t,e,n){const s=lo(Pe(i,t,e)),r=lo(Pe(i,t,n)),o=lo(Pe(e,n,i)),a=lo(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&co(i,e,t)||r===0&&co(i,n,t)||o===0&&co(e,i,n)||a===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lo(i){return i>0?1:i<0?-1:0}function Fx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&x0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function zx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _0(i,t){const e=new Fc(i.i,i.x,i.y),n=new Fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(i,t,e,n){const s=new Fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ox(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class pr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];qu(t),Yu(n,t);let o=t.length;e.forEach(qu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Yu(n,e[c]);const a=wx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function qu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ko extends dl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ko(t.radius,t.detail)}}class Jo extends pe{constructor(t=new Fo([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)u(t);else for(let l=0;l<t.length;l++)u(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function u(l){const h=s.length/3,f=l.extractPoints(e);let d=f.shape;const g=f.holes;pr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];pr.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=pr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){const _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){const _=v[m],M=_[0]+h,x=_[1]+h,C=_[2]+h;n.push(M,x,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Bx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Jo(n,t.curveSegments)}}function Bx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Kt extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let u=0;const l=[],h=new y,f=new y,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-M),_.push(u++)}l.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=l[p][_+1],x=l[p][_],C=l[p+1][_],T=l[p+1][_+1];(p!==0||o>0)&&d.push(M,x,T),(p!==n-1||c<Math.PI)&&d.push(x,C,T)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pl extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],u=[],l=new y,h=new y,f=new y;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),f.subVectors(h,l).normalize(),c.push(f.x,f.y,f.z),u.push(g/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kx extends Oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Xt extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Se extends Xt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ml extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gl extends ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fa=new le,Zu=new y,$u=new y;class M0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ku=new le,er=new y,za=new y;class Gx extends M0{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),s.makeTranslation(-er.x,-er.y,-er.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku)}}class Ju extends ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vx extends M0{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Is extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ju(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ju();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ju(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$c);const y0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wx=new al(-1,1,1,-1,0,1);class Xx extends pe{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const qx=new Xx;class jo{constructor(t){this._mesh=new rt(qx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class w0 extends Zi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_r.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new jo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qu extends Zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Yx extends Zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new w0(y0),this.copyPass.material.blending=Pn,this.clock=new Hx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qu!==void 0&&(o instanceof Qu?n=!0:o instanceof Yx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $x extends Zi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Kx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  }
`,Jx=`
  #include <common>
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform float focus;
  uniform float aperture;
  uniform float maxblur;
  uniform float cameraNear;
  uniform float cameraFar;
  uniform vec2 resolution;

  float getViewZ(float depth) { return perspectiveDepthToViewZ(depth, cameraNear, cameraFar); }
  // viewZ is negative in front of the camera. A positive result means the fragment is
  // closer than the focal plane; zero or negative (farther than focus) is clamped to 0,
  // so the entire background beyond focus is never blurred.
  float foregroundBlurPx(float viewZ) {
    float closerThanFocus = max(focus + viewZ, 0.0);
    return clamp(closerThanFocus * aperture, 0.0, maxblur) * resolution.y;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

  void main() {
    vec4 centerCol = texture2D(tColor, vUv);
    float centerDepth = getViewZ(unpackRGBAToDepth(texture2D(tDepth, vUv)));
    float R = foregroundBlurPx(centerDepth);
    if (R < 0.55) {
      gl_FragColor = centerCol;
      return;
    }
    float noise = ign(gl_FragCoord.xy + vec2(focus * 17.0, 3.0));
    const int N = 40;
    vec3 acc = centerCol.rgb * 1.15;
    float wsum = 1.15;
    for (int i = 0; i < N; i++) {
      float fi = float(i) + 0.5;
      float rr = sqrt(fi / float(N));
      float th = fi * 2.39996323 + noise * 6.2831853;
      vec2 ofs = vec2(cos(th), sin(th)) * rr * R;
      vec2 uv = vUv + ofs / resolution;
      // explicit LOD avoids derivative-in-loop warnings
      vec3 c = texture2DLodEXT(tColor, uv, 0.0).rgb;
      float d = getViewZ(unpackRGBAToDepth(texture2DLodEXT(tDepth, uv, 0.0)));
      float tapR = foregroundBlurPx(d);
      float w = 1.0;
      // If the tap is closer to the camera than the centre, only let it contribute
      // when its own (foreground-only) circle of confusion reaches this pixel.
      if (d > centerDepth + max(0.012, abs(centerDepth) * 0.035)) {
        float distPx = rr * R;
        w = smoothstep(0.5, 0.95, tapR / max(distPx, 0.001));
      }
      // faint bokeh highlight emphasis
      w *= 1.0 + smoothstep(0.9, 2.4, luma(c)) * 0.4;
      acc += c * w;
      wsum += w;
    }
    gl_FragColor = vec4(acc / wsum, 1.0);
  }
`;class jx extends Zi{constructor(t,e,{focus:n=1,aperture:s=.02,maxblur:r=.02}={}){super(),this.scene=t,this.camera=e,this.needsSwap=!0,this.renderTargetDepth=new ln(1,1,{minFilter:tn,magFilter:tn,type:Sn,depthBuffer:!0}),this.renderTargetDepth.texture.name="DofPass.depth",this.materialDepth=new l0,this.materialDepth.depthPacking=Wh,this.materialDepth.blending=Pn,this.uniforms={tColor:{value:null},tDepth:{value:this.renderTargetDepth.texture},focus:{value:n},aperture:{value:s},maxblur:{value:r},cameraNear:{value:e.near},cameraFar:{value:e.far},resolution:{value:new dt(1,1)}},this.material=new Oe({uniforms:this.uniforms,vertexShader:Kx,fragmentShader:Jx,depthTest:!1,depthWrite:!1}),this.fsQuad=new jo(this.material),this._oldClearColor=new _t}render(t,e,n){const s=this.scene,r=this.camera,o=[];s.traverse(u=>{const l=u.isPoints||u.isSprite||u.isMesh&&u.material&&u.material.transparent&&u.material.depthWrite===!1;u.visible&&l&&(u.visible=!1,o.push(u))});const a=t.autoClear;t.autoClear=!1,s.overrideMaterial=this.materialDepth,t.getClearColor(this._oldClearColor);const c=t.getClearAlpha();t.setClearColor(16777215,1),t.setRenderTarget(this.renderTargetDepth),t.clear(),t.render(s,r),s.overrideMaterial=null,t.setClearColor(this._oldClearColor,c),t.autoClear=a;for(const u of o)u.visible=!0;this.uniforms.tColor.value=n.texture,this.uniforms.cameraNear.value=r.near,this.uniforms.cameraFar.value=r.far,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this.fsQuad.render(t))}setSize(t,e){this.renderTargetDepth.setSize(t,e),this.uniforms.resolution.value.set(t,e)}dispose(){this.renderTargetDepth.dispose(),this.material.dispose(),this.materialDepth.dispose(),this.fsQuad.dispose()}}const Qx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Us extends Zi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new _t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new ln(r,o,{type:Sn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ln(r,o,{type:Sn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Qx;this.highPassUniforms=_r.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const l=y0;this.copyUniforms=_r.clone(l.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _t,this.oldClearAlpha=1,this.basic=new Oi,this.fsQuad=new jo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Us.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Us.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Us.BlurDirectionX=new dt(1,0);Us.BlurDirectionY=new dt(0,1);const t1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class e1 extends Zi{constructor(){super();const t=t1;this.uniforms=_r.clone(t.uniforms),this.material=new kx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new jo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ih&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const $t=i=>new _t(i),En=(i,t,e)=>new y(i,t,e).normalize(),Ii={dawn:{key:"dawn",skyTop:$t(3104665),skyHorizon:$t(16763284),skyGround:$t(11898484),cloudLit:$t(16766895),cloudDark:$t(12158594),cloud:.55,stars:0,sunSize:1.25,sunGlow:1.35,sunColor:$t(16765600),sunDir:En(-.36,.24,-.9),sunIntensity:2.3,shadows:!0,hemiSky:$t(11127039),hemiGround:$t(6187070),hemiIntensity:.95,fillColor:$t(16769476),fillIntensity:.32,fillDir:En(.5,.35,.8),fogColor:$t(15321514),fogDensity:.039,envIntensity:.72,envGround:2373146,envFoliage:4745011,envFoliage2:7901770,exposure:1.02,wind:.8,rayStrength:.72,fireflies:!1,bloom:{strength:.24,radius:.58,threshold:.86},dofAperture:.012,dofMaxblur:.022,grade:{tint:[1.02,1,.97],sat:1.04,contrast:1.04,vignette:.42,grain:.03,ca:.0012}},goldenLeaf:{key:"goldenLeaf",skyTop:$t(4025251),skyHorizon:$t(16765600),skyGround:$t(13214854),cloudLit:$t(16769469),cloudDark:$t(13606026),cloud:.6,stars:0,sunSize:1.15,sunGlow:1.3,sunColor:$t(16766106),sunDir:En(-.28,.3,-.91),sunIntensity:2.55,shadows:!0,hemiSky:$t(11915519),hemiGround:$t(6253883),hemiIntensity:.62,fillColor:$t(16773852),fillIntensity:1.38,fillDir:En(-.55,.72,.52),fogColor:$t(15123095),fogDensity:.055,envIntensity:.8,envGround:2636060,envFoliage:5008948,envFoliage2:8823631,exposure:1,wind:.7,rayStrength:.55,fireflies:!1,bloom:{strength:.25,radius:.6,threshold:.88},dofAperture:.014,dofMaxblur:.022,grade:{tint:[1.025,1,.96],sat:1.04,contrast:1.06,vignette:.38,grain:.026,ca:.0011}},meadow:{key:"meadow",skyTop:$t(2316456),skyHorizon:$t(15848618),skyGround:$t(12296316),cloudLit:$t(15523789),cloudDark:$t(10063516),cloud:.52,stars:0,sunSize:.92,sunGlow:.68,sunColor:$t(16765585),sunDir:En(-.34,.44,-.83),sunIntensity:3.1,shadows:!0,hemiSky:$t(11127295),hemiGround:$t(5268524),hemiIntensity:.9,fillColor:$t(14412031),fillIntensity:.45,fillDir:En(-.4,.55,.75),fogColor:$t(14075309),fogDensity:.034,envIntensity:.85,envGround:2899484,envFoliage:5666359,envFoliage2:9743704,exposure:.98,wind:1.2,rayStrength:.85,fireflies:!1,bloom:{strength:.22,radius:.55,threshold:.88},dofAperture:.01,dofMaxblur:.02,grade:{tint:[1.01,1,.975],sat:1.08,contrast:1.06,vignette:.36,grain:.025,ca:.001}},forestGold:{key:"forestGold",skyTop:$t(2838392),skyHorizon:$t(14067823),skyGround:$t(6114618),cloudLit:$t(15253900),cloudDark:$t(8348504),cloud:.3,stars:0,sunSize:.85,sunGlow:.55,sunColor:$t(16765066),sunDir:En(-.28,.46,-.84),sunIntensity:2.35,shadows:!0,hemiSky:$t(11126002),hemiGround:$t(3359263),hemiIntensity:.8,fillColor:$t(14208960),fillIntensity:.65,fillDir:En(-.25,.45,.85),fogColor:$t(8745560),fogDensity:.05,envIntensity:.58,envGround:1977108,envFoliage:4152360,envFoliage2:8165186,exposure:.95,wind:.65,rayStrength:1,fireflies:!1,bloom:{strength:.3,radius:.65,threshold:.86},dofAperture:.015,dofMaxblur:.022,grade:{tint:[1.03,1,.94],sat:1.06,contrast:1.07,vignette:.45,grain:.032,ca:.0011}},forestNight:{key:"forestNight",skyTop:$t(529966),skyHorizon:$t(2310506),skyGround:$t(726306),cloudLit:$t(2770282),cloudDark:$t(793136),cloud:.2,stars:1,sunSize:1,sunGlow:.32,sunColor:$t(12374783),sunDir:En(.45,.62,.64),sunIntensity:2.25,shadows:!0,hemiSky:$t(6325705),hemiGround:$t(2043422),hemiIntensity:.92,fillColor:$t(8166358),fillIntensity:.34,fillDir:En(-.4,.4,.82),fogColor:$t(1254202),fogDensity:.046,envIntensity:.68,envGround:462098,envFoliage:1254172,envFoliage2:2374706,exposure:1.24,wind:.42,rayStrength:0,fireflies:!0,bloom:{strength:.34,radius:.55,threshold:.82},dofAperture:.012,dofMaxblur:.022,grade:{tint:[.96,1,1.07],sat:1.05,contrast:1.06,vignette:.45,grain:.035,ca:.0012}}},Ne=[{id:"dew",num:"01",cn:"晨露",en:"DEW AT DAWN",scene:"field",theme:"dawn",audio:"dawn",duration:21,title:"露水停在三叶草上",desc:"清晨五点四十二分，草甸还没有醒来。一颗露珠折射着整片原野，七星瓢虫沿着叶脉开始它的一天。",tags:["清晨 05:42","草甸","湿度 96%","虫视高度 9–14 cm"],hud:{mag:"2.4×",lens:"24 mm 等效",aperture:"f/2.4",iso:"ISO 100",altOffset:0,altRange:"7–14 cm",lux:"1 800 lx"},keys(i,t){return[{t:0,pos:t("clover",.085,.075,.305),target:t("clover",0,-.006,0),fov:42},{t:.14,pos:t("clover",.045,.05,.24),target:t("clover",-.006,0,0),fov:40},{t:.3,pos:t("dew",.06,.046,.136),target:t("dew",0,-.002,0),fov:34},{t:.44,pos:t("dew",.085,.032,.105),target:t("dew",-.004,0,0),fov:32},{t:.58,pos:t("ladybug",.06,.062,.118),target:t("ladybug",0,0,0),fov:37},{t:.72,pos:{x:.155,y:.175,z:.175},target:{x:-.02,y:.155,z:-.03},fov:42},{t:.86,pos:{x:.105,y:.215,z:.265},target:{x:-.03,y:.16,z:-.04},fov:44},{t:1,pos:{x:.05,y:.235,z:.31},target:{x:-.015,y:.145,z:-.02},fov:44}]},labels:[{anchor:"clover",from:.015,to:.105,title:"白车轴草",text:"三枚小叶，叶面上一道浅色的 V 形水纹是它的辨认记号；叶缘的细齿在逆光里排成柔和的花边。"},{anchor:"moss",from:.11,to:.24,title:"苔藓微丘",text:"一块 3 厘米高的卵石上，苔藓用比头发还细的假根抓住石面，把清晨的湿气锁在叶丛之间。"},{anchor:"dew",from:.25,to:.5,title:"露珠",text:"表面张力把水收成近似的球冠，直径约 5 毫米；它同时是一枚凸透镜，把整片草甸倒映、翻转。"},{anchor:"ladybug",from:.52,to:.74,side:"left",title:"七星瓢虫",text:"鞘翅上的七枚黑斑是它的警戒色。它正沿叶脉巡行，寻找蚜虫；一次俯冲只需不到 0.1 秒。"}]},{id:"leaf",num:"02",cn:"叶面",en:"THE LEAF, MAGNIFIED",scene:"leaf",theme:"goldenLeaf",audio:"leaf",duration:25,title:"一片叶子的全部细节",desc:"把视线降到一只蚂蚁的高度，再靠近一点：主脉、侧脉、网状的细脉、表皮绒毛、虫蚀的旧伤与一颗 6 毫米的露珠，在同一片叶子上同时存在。",tags:["黄金时刻","放大 1.6×–4.5×","叶长 15.2 cm","表皮绒毛 3 100 根"],hud:{mag:"4.2×",lens:"60 mm 微距",aperture:"f/4.0",iso:"ISO 160",altOffset:15,altRange:"相对叶面 2–9 cm",lux:"12 000 lx"},keys(i,t){return[{t:0,pos:t("center",.085,.072,.285),target:t("center",-.016,.004,0),fov:40},{t:.13,pos:t("center",-.078,.062,.215),target:t("center",-.004,.003,0),fov:38},{t:.27,pos:t("dew",.058,.032,.108),target:t("dew",-.006,-.002,0),fov:34},{t:.4,pos:t("midrib",.076,.042,.087),target:t("midrib",-.014,-.001,0),fov:32},{t:.51,pos:t("vein",.053,.043,.09),target:t("vein",-.008,-.001,-.002),fov:32},{t:.64,pos:t("hole",-.036,.055,.102),target:t("hole",-.002,0,0),fov:34},{t:.74,pos:t("trichome",.032,.024,.1),target:t("trichome",-.004,0,0),fov:30,aperture:.011},{t:.84,pos:t("ladybug",.036,.036,.096),target:t("ladybug",-.004,0,0),fov:32},{t:.92,pos:t("ladybug",-.022,.03,.106),target:t("ladybug",-.002,.001,0),fov:34},{t:1,pos:t("center",-.125,.082,.258),target:t("center",-.006,.002,0),fov:40}]},labels:[{anchor:"center",from:.02,to:.14,title:"心形卵圆叶",text:"长约 15.2 cm，宽约 9.4 cm。叶缘的 19 对锯齿一致指向前方，把雨水引向叶尖。"},{anchor:"dew",from:.17,to:.31,title:"露珠",text:"直径约 5–6 mm。水的表面张力与叶面蜡质共同决定了 110° 的接触角，让它凝成饱满的球冠。"},{anchor:"midrib",from:.28,to:.39,title:"主脉",text:"由叶柄贯穿至叶尖，既是支撑叶片的“龙骨”，也是水分与光合产物进出叶片的双向主干道。"},{anchor:"vein",from:.392,to:.49,title:"羽状侧脉",text:"9 对侧脉以约 35° 从主脉分出，向叶缘弯拱；每一根都在把水分送往叶肉、把糖分带回茎。"},{anchor:"net",from:.494,to:.56,title:"六边形细脉网",text:"侧脉之间，三级、四级细脉围成无数个几毫米的小室。叶绿体就密集地排列在这些小室的栅栏组织里。"},{anchor:"hole",from:.564,to:.666,title:"虫蚀孔",text:"旧日的咬痕被木栓质封住，形成一圈褐色的愈伤边缘；伤口之外，叶肉仍在照常输送养分。"},{anchor:"trichome",from:.67,to:.752,title:"表皮绒毛",text:"叶缘与叶面上分布着约 3 100 根单细胞绒毛，基径不足 0.1 mm。它们能滞留空气层减少失水，也为逆光镀上一圈柔边。"},{anchor:"serration",from:.756,to:.8,title:"锯齿叶缘",text:"每一枚细齿都朝叶尖倾斜；齿尖常是水孔所在，清晨会在这里排出多余的根压水。"},{anchor:"ladybug",from:.804,to:.89,side:"left",title:"七星瓢虫",text:"体长不足 8 mm，正在叶脉间巡猎。鞘翅下藏着折叠的后翅，起飞时每秒可振动约 85 次。"},{anchor:"aphid",from:.894,to:.948,title:"蚜虫群",text:"6 只无翅孤雌蚜沿主脉排开，用针状口器刺入韧皮部吸食汁液，排出的蜜露正是瓢虫追踪的线索。"},{anchor:"center",from:.953,to:1,title:"透光的叶肉",text:"逆光时，薄壁组织让一部分阳光穿过叶片；叶绿素吸收蓝紫与红橙光，只把绿色送到我们眼里。"}]},{id:"meadow",num:"03",cn:"草海",en:"SEA OF GRASS",scene:"field",theme:"meadow",audio:"meadow",duration:23,title:"草尖之上的旷野",desc:"穿过齐身高的草叶，蚂蚁在脚下列队，蜜蜂在蒲公英上起落。风一吹，种子撑着冠毛起飞，原野在光的尽头通向森林。",tags:["午后 16:20","草高 24–64 cm","虫视高度 11–35 cm","视野 34°–48°"],hud:{mag:"1.8×",lens:"21 mm 等效",aperture:"f/2.8",iso:"ISO 100",altOffset:0,altRange:"11–35 cm",lux:"48 000 lx"},keys(i,t){return[{t:0,pos:{x:.82,y:.108,z:1.25},target:t("ant",0,.004,0),fov:44,aperture:.014},{t:.12,pos:{x:.67,y:.1,z:1},target:t("ant",0,.004,0),fov:42,aperture:.016},{t:.23,pos:{x:.64,y:.155,z:.955},target:{x:.45,y:.2,z:.48},fov:46},{t:.35,pos:{x:.49,y:.175,z:.65},target:{x:.38,y:.245,z:.25},fov:46},{t:.47,pos:{x:.43,y:.195,z:.39},target:{x:.3,y:.3,z:-.28},fov:42},{t:.59,pos:{x:.37,y:.185,z:.17},target:t("puff",0,.004,0),fov:38},{t:.71,pos:{x:.51,y:.235,z:.095},target:t("puff",0,.01,0),fov:34},{t:.81,pos:{x:.41,y:.33,z:.035},target:t("puff",0,.03,0),fov:36,aperture:.008},{t:.89,pos:{x:.2,y:.22,z:.25},target:{x:.33,y:.86,z:-2.4},fov:46,aperture:.0032},{t:1,pos:{x:.45,y:.25,z:.075},target:t("puff",0,.028,0),fov:36,aperture:.008}]},labels:[{anchor:"ant",from:.025,to:.17,side:"left",title:"蚂蚁商队",text:"5 只工蚁沿着信息素小径列队前行。相遇时触角轻碰，交换的是一整条觅食路线的气味地图。"},{anchor:"daisy1",from:.2,to:.4,title:"滨菊",text:"白色舌状花围着黄色管状花排成一圈；花心按斐波那契螺旋排列，能放下最多的种子。"},{anchor:"bee",from:.42,to:.63,title:"意大利蜜蜂",text:"后足的花粉篮已经装满金粉。它每秒钟扇动翅膀约 230 次，在蒲公英上停留不到两秒就要换一朵。"},{anchor:"poppy2",from:.44,to:.64,title:"虞美人",text:"四枚薄如绢纸的花瓣在逆光里几乎透明；花心暗色的雄蕊围成一圈，为传粉昆虫提供落脚点。"},{anchor:"puff",from:.55,to:.83,side:"left",title:"蒲公英冠毛",text:"每粒种子撑着约 100 根伞状冠毛。冠毛之间形成稳定的涡环，让种子能以极慢的速度飘行数公里。"},{anchor:"dandelion3",from:.45,to:.65,title:"蒲公英",text:"头状花序由上百朵舌状小花组成，是早春最早开放的花蜜食堂之一；花谢后会合拢成“绒球”。"},{anchor:"canopy",from:.84,to:.94,title:"林缘",text:"草甸在森林边缘收拢。逆光里，树冠的缝隙把阳光切成一道道光柱，落在摇动的草尖上。"}]},{id:"forest",num:"04",cn:"林缘",en:"CATHEDRAL OF MOSS",scene:"forest",theme:"forestGold",audio:"forest",duration:26,title:"苔藓、旧木与光的走廊",desc:"一根倒木就是一个王国：蜜色菌盖下藏着 132 片菌褶，露珠沿着蛛丝排成星群，蕨叶在光柱里透出羽状的影子。",tags:["金色时刻","林下湿度 88%","苔藓 2 300 丛","倒木 4.95 m"],hud:{mag:"2.8×",lens:"30 mm 等效",aperture:"f/3.2",iso:"ISO 200",altOffset:0,altRange:"7–28 cm",lux:"3 200 lx"},keys(i,t){return[{t:0,pos:{x:.12,y:.14,z:.78},target:t("mushroom",-.02,-.028,.02),fov:46},{t:.12,pos:{x:-.02,y:.12,z:.6},target:t("mushroom",-.005,-.022,.015),fov:42},{t:.24,pos:{x:-.17,y:.105,z:.44},target:t("mushroom",.02,-.028,0),fov:38,aperture:.011},{t:.36,pos:{x:.1,y:.15,z:.52},target:t("web",.01,-.01,0),fov:36},{t:.47,pos:{x:.2,y:.23,z:.6},target:t("web",0,0,0),fov:34},{t:.54,pos:{x:.66,y:.21,z:.56},target:t("web",.02,-.01,0),fov:36},{t:.64,pos:{x:.52,y:.49,z:-.2},target:t("logMoss",.06,-.05,0),fov:42,aperture:.013},{t:.72,pos:{x:.82,y:.285,z:-.22},target:t("bracket",.01,0,0),fov:36,aperture:.012},{t:.8,pos:{x:.74,y:.27,z:-.15},target:t("bracket",0,.008,0),fov:36,aperture:.012},{t:.87,pos:{x:.2,y:.12,z:-.15},target:{x:.2,y:5.6,z:-4.2},fov:48,aperture:8e-4},{t:.935,pos:{x:-.55,y:.17,z:.25},target:t("fern",.05,.03,-.02),fov:38,aperture:.011},{t:1,pos:{x:-.2,y:.26,z:.58},target:t("mushroom",0,-.024,0),fov:44,aperture:.014}]},labels:[{anchor:"mushroom",from:.035,to:.165,title:"蜜色环柄菇",text:"在这只 7 mm 的甲虫眼里，直径 6 cm 的菌盖像一把撑开的巨伞。菌褶间正释放孢子。"},{anchor:"mushroom",from:.168,to:.3,title:"菌盖与菌褶",text:"每片菌盖下有 132 条放射状菌褶，把产生孢子的表面积放大了数十倍；菌环是菌幕破裂后留下的裙边。"},{anchor:"web",from:.31,to:.466,title:"圆网蛛的清晨",text:"18 根辐射丝与 11 圈螺旋丝织成直径约 25 cm 的圆网。170 颗露珠沿着丝线凝结，每一颗都是一枚小透镜。"},{anchor:"web",from:.47,to:.57,title:"蛛丝上的露珠",text:"蛛丝的直径只有几微米，水珠却能挂住不落；表面张力沿着丝线形成一串串独立的悬挂水滴。"},{anchor:"logMoss",from:.6,to:.705,title:"苔藓与倒木",text:"倒木顶部覆盖着约 2 900 丛苔藓，林地上还立着 130 根孢蒴。孢子成熟后借风飘向新的阴湿角落，倒木则慢慢变成土壤。"},{anchor:"snail",from:.655,to:.71,title:"庭园蜗牛",text:"壳上的褐色螺带随生长一圈圈加深。它用齿舌刮食苔藓与腐叶，经过的地方会留下一条银亮的黏液小径。"},{anchor:"bracket",from:.712,to:.808,title:"层孔菌",text:"木质的层孔菌从倒木侧面伸出，一圈圈菌带记录着它缓慢生长的年份；它分解木质素，是森林的回收者。"},{anchor:"sky",from:.815,to:.905,title:"林冠光柱",text:"高大的栎树与山毛榉把林冠抬到 24 m 以上。光柱穿过叶隙，被雾气与飘尘显形，落在倒木与苔藓上。"},{anchor:"fern",from:.915,to:.988,title:"蕨类",text:"二回羽状复叶从根状茎抽出，每片羽片边缘又裂成细密的小羽片。逆光时，整片叶子像一扇绿色的花窗。"}]},{id:"night",num:"05",cn:"萤夜",en:"FIREFLY NOCTURNE",scene:"forest",theme:"forestNight",audio:"night",duration:23,title:"当月光落下，萤火升起",desc:"夜色把森林还给声音与微光。萤火虫按自己的节奏明灭，蛛网上的露珠接着月光，苔藓与菌盖在冷蓝里泛着微光。",tags:["月夜 21:40","萤火虫 212 只","月光 0.4 lx","虫视高度 9–20 cm"],hud:{mag:"3.0×",lens:"30 mm 等效",aperture:"f/2.8",iso:"ISO 3200",altOffset:0,altRange:"9–20 cm",lux:"0.4 lx"},keys(i,t){return[{t:0,pos:{x:.12,y:.12,z:.72},target:t("logMoss",.06,.03,0),fov:44},{t:.2,pos:{x:-.08,y:.105,z:.58},target:t("mushroom",-.01,-.02,0),fov:40},{t:.4,pos:{x:-.22,y:.095,z:.42},target:t("mushroom",.03,-.018,0),fov:36},{t:.58,pos:{x:.08,y:.2,z:.53},target:t("web",.01,-.01,0),fov:36},{t:.74,pos:{x:.2,y:.22,z:.58},target:t("web",0,0,0),fov:34},{t:.88,pos:{x:.18,y:.13,z:.12},target:t("logMoss",0,.02,0),fov:42},{t:1,pos:{x:.02,y:.19,z:.78},target:{x:.12,y:.3,z:.05},fov:46}]},labels:[{anchor:"firefly1",from:.03,to:.22,title:"萤火虫",text:"腹部末端的荧光素在酶催化下发光，几乎不产生热量。亮—灭的节奏是它们辨认彼此的密码。"},{anchor:"mushroom",from:.224,to:.37,title:"月夜菌盖",text:"菌盖表面凝结的夜露反射着冷蓝月光，也映出远处萤火虫的一点暖绿。"},{anchor:"fireflies",from:.374,to:.52,title:"212 只萤火虫",text:"不是每一只都在同时发光：有的闪烁间隔 0.6 秒，有的要等上 3 秒。雄虫飞行时闪光，停在叶上的雌虫以单次闪光回应。"},{anchor:"web",from:.524,to:.79,title:"夜露蛛网",text:"夜露在丝线上聚成 170 颗水珠，每一颗都把月光折成一枚小小的星。蛛网的主人此时正倒悬在网心等待。"},{anchor:"firefly1",from:.794,to:.9,title:"萤火与苔藓",text:"萤火虫喜欢潮湿、有蜗牛与苔藓的林地——它们的幼虫以蜗牛为食，成虫则只取食露水与花蜜。"},{anchor:"logMoss",from:.905,to:1,title:"月光落在倒木上",text:"月光的冷色与萤火的暖绿在苔藓上相遇。夜里的森林并不安静，只是换了一种方式发光。"}]}],n1={dawn:"清晨露光",goldenLeaf:"黄金叶面",meadow:"午后草海",forestGold:"林间金光",forestNight:"月夜萤火"},i1=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_Position.z = gl_Position.w * 0.99999; // push to far plane
  }
`,s1=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudDark;
  uniform float uTime;
  uniform float uStars;
  uniform float uCloud;
  uniform float uSunSize;
  uniform float uGlow;

  float hash21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbmC(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.07 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float y = dir.y;
    float t = pow(clamp(y, 0.0, 1.0), 0.52);
    vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.92, t));
    // lower haze near horizon
    col = mix(col, uHorizon * 1.06, exp(-max(y, 0.0) * 9.0) * 0.55);
    // below horizon fade into ground mist
    col = mix(uGround, col, smoothstep(-0.16, 0.01, y));

    // sun
    vec3 sd3 = normalize(uSunDir);
    float sdot = max(dot(dir, sd3), 0.0);
    col += uSunColor * uGlow * (pow(sdot, 5.0) * 0.16 + pow(sdot, 22.0) * 0.22 + pow(sdot, 90.0) * 0.5);
    float disk = smoothstep(0.99972 - uSunSize * 0.0002, 0.99988, sdot);
    col += uSunColor * disk * 9.0;

    // wispy clouds on a virtual dome plane
    if (uCloud > 0.001 && y > 0.005) {
      vec2 cp = dir.xz / (y + 0.22);
      cp += vec2(uTime * 0.0035, uTime * 0.0012);
      float n = fbmC(cp * 1.15 + 3.0);
      float n2 = fbmC(cp * 2.5 - 1.7 + n * 0.6);
      float mask = smoothstep(0.50, 0.82, n * 0.72 + n2 * 0.38) * smoothstep(0.0, 0.16, y);
      float lit = smoothstep(0.35, 0.85, n2 + pow(sdot, 3.0) * 0.35);
      vec3 ccol = mix(uCloudDark, uCloudLit, lit);
      ccol += uSunColor * pow(sdot, 6.0) * 0.5;
      col = mix(col, ccol, mask * uCloud * 0.72);
    }

    // stars
    if (uStars > 0.001 && y > -0.02) {
      vec2 sp = dir.xz / (abs(dir.y) + 0.35) * 38.0;
      vec2 cell = floor(sp);
      float h = hash21(cell);
      vec2 off = vec2(hash21(cell + 3.1), hash21(cell + 7.7)) - 0.5;
      float d = length(fract(sp) - 0.5 - off * 0.55);
      float star = smoothstep(0.06, 0.0, d) * step(0.86, h);
      float tw = 0.65 + 0.35 * sin(uTime * (1.0 + h * 3.0) + h * 50.0);
      col += vec3(0.75, 0.86, 1.0) * star * uStars * tw * smoothstep(-0.02, 0.22, y) * 1.8;
      // faint milky dust
      float mw = fbmC(vec2(dir.x * 3.0 + dir.z * 2.0, dir.y * 5.5 + 1.0)) * 0.09;
      col += vec3(0.2, 0.3, 0.5) * mw * uStars;
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function r1(i){return{uTop:{value:i.skyTop.clone()},uHorizon:{value:i.skyHorizon.clone()},uGround:{value:i.skyGround.clone()},uSunColor:{value:i.sunColor.clone()},uSunDir:{value:i.sunDir.clone()},uCloudLit:{value:i.cloudLit.clone()},uCloudDark:{value:i.cloudDark.clone()},uTime:{value:0},uStars:{value:i.stars??0},uCloud:{value:i.cloud??.5},uSunSize:{value:i.sunSize??1},uGlow:{value:i.sunGlow??1}}}function Qo(i,t=150){const e=new Oe({uniforms:r1(i),vertexShader:i1,fragmentShader:s1,side:Qe,depthWrite:!1,depthTest:!0,fog:!1}),n=new rt(new Kt(t,48,24),e);return n.frustumCulled=!1,n.renderOrder=-100,n}function o1(i,t){const e=i.material.uniforms;e.uTop.value.copy(t.skyTop),e.uHorizon.value.copy(t.skyHorizon),e.uGround.value.copy(t.skyGround),e.uSunColor.value.copy(t.sunColor),e.uSunDir.value.copy(t.sunDir),e.uCloudLit.value.copy(t.cloudLit),e.uCloudDark.value.copy(t.cloudDark),e.uStars.value=t.stars??0,e.uCloud.value=t.cloud??.5,e.uSunSize.value=t.sunSize??1,e.uGlow.value=t.sunGlow??1}function zc(i,t,e=1){const n=new Er,s=Qo(t,60);n.add(s);const r=new rt(new Zo(55,48),new Oi({color:t.envGround||1780242}));r.rotation.x=-Math.PI/2,r.position.y=-.4,n.add(r);let o=e*9301+49297;const a=()=>(o=(o*9301+49297)%233280,o/233280),c=new Oi({color:t.envFoliage||4021285}),u=new Oi({color:t.envFoliage2||7178810});for(let f=0;f<26;f++){const d=a()*Math.PI*2,g=9+a()*8,v=.5+a()*7,m=1.2+a()*2.8,p=new rt(new Ko(m,1),a()>.55?u:c);p.position.set(Math.cos(d)*g,v,Math.sin(d)*g),p.scale.y=.6+a()*.8,n.add(p)}const l=new Dc(i);l.compileCubemapShader();const h=l.fromScene(n,.035,.1,100);return l.dispose(),s.geometry.dispose(),s.material.dispose(),h.texture}const qn={uTime:{value:0},uWind:{value:1},uSunDir:{value:new y(-.3,.55,-.78).normalize()},uSunColor:{value:new _t(1,.86,.66)}},a1={blade:`
    float wPh = wOrigin.x * 1.73 + wOrigin.z * 2.11;
    float wSway = sin(uTime * 1.35 + wPh) + 0.45 * sin(uTime * 2.7 + wPh * 1.7 + 1.3);
    float wGust = 0.65 + 0.35 * sin(uTime * 0.37 + wOrigin.x * 0.31 + wOrigin.z * 0.23);
    float wAmt = position.y * position.y * uWind;
    transformed.x += wSway * wGust * wAmt * 0.22;
    transformed.z += cos(uTime * 1.12 + wPh * 0.8) * wGust * wAmt * 0.09;
  `,leaf:`
    float wPh = wOrigin.x * 1.73 + wOrigin.z * 2.11;
    float wSway = sin(uTime * 1.05 + wPh) + 0.4 * sin(uTime * 2.3 + wPh * 1.6);
    float wGust = 0.6 + 0.4 * sin(uTime * 0.31 + wOrigin.x * 0.25);
    float wAmt = clamp(max(position.x, 0.0) / 0.15, 0.0, 1.0);
    transformed.z += wSway * wGust * wAmt * wAmt * 0.014 * uWind;
    transformed.y += sin(uTime * 1.7 + wPh) * wGust * wAmt * 0.004 * uWind;
  `,card:`
    float wPh = wOrigin.x * 1.3 + wOrigin.z * 1.7 + wOrigin.y * 0.9;
    float wSway = sin(uTime * 1.2 + wPh) + 0.5 * sin(uTime * 2.4 + wPh * 1.4);
    float wGust = 0.6 + 0.4 * sin(uTime * 0.33 + wOrigin.x * 0.21);
    float wR = position.x * position.x + position.y * position.y;
    transformed.z += wSway * wGust * (0.025 + wR * 0.1) * uWind;
    transformed.x += wSway * wGust * position.y * 0.05 * uWind;
  `,none:""};function hn(i,{wind:t="none",windKey:e="",translucency:n=0,transColor:s=new _t(.72,.95,.28),key:r=""}={}){const o=a1[t]??"";return i.onBeforeCompile=a=>{a.uniforms.uTime=qn.uTime,a.uniforms.uWind=qn.uWind,a.uniforms.uSunDir=qn.uSunDir,a.uniforms.uSunColor=qn.uSunColor,a.uniforms.uTransStrength={value:n},a.uniforms.uTransColor={value:s},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uWind;
        varying vec3 vWPosF;
      `).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 wOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 wOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        ${o}
        vec4 wPosF4 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wPosF4 = instanceMatrix * wPosF4;
        #endif
        vWPosF = (modelMatrix * wPosF4).xyz;
      `),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTransStrength;
        uniform vec3 uTransColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWPosF;
      `),n>0&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 camToFrag = normalize(vWPosF - cameraPosition);
          float back = pow(clamp(dot(camToFrag, normalize(uSunDir)), 0.0, 1.0), 2.2);
          vec3 nrm = normalize(normal);
          float thin = 0.35 + 0.65 * abs(dot(nrm, normalize(vViewPosition)));
          outgoingLight += diffuseColor.rgb * uTransColor * uSunColor * (back * thin * uTransStrength);
        }
        #include <opaque_fragment>
        `))},i.customProgramCacheKey=()=>`foliage-${t}-${e}-${n>0?"tr":"nt"}-${r}`,i}function vl(i={}){return new Se({color:16777215,roughness:.02,metalness:0,transmission:1,thickness:.006,ior:1.333,clearcoat:1,clearcoatRoughness:.015,attenuationColor:new _t(13625816),attenuationDistance:.08,envMapIntensity:1.35,specularIntensity:1,transparent:!1,depthWrite:!0,...i})}function c1(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,i),s.addColorStop(.25,i.replace(/[\d.]+\)$/,"0.85)")),s.addColorStop(.55,t.replace("0)","0.22)")),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new f0(e);return r.colorSpace=Je,r}function Cr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new pe;let u=0;for(let l=0;l<i.length;++l){const h=i[l];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,d,l),u+=d}}if(e){let l=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+l);l+=i[f].attributes.position.count}c.setIndex(h)}for(const l in r){const h=th(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(const l in o){const h=o[l][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[l].length;++v)d.push(o[l][v][f]);const g=th(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function th(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){const l=i[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const o=new t(r),a=new ze(o,e,n);let c=0;for(let u=0;u<i.length;++u){const l=i[u];if(l.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=l.count;f<d;f++)for(let g=0;g<e;g++){const v=l.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function l1(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ne(i){const t=l1(i),e=()=>t();return e.range=(n,s)=>n+(s-n)*t(),e.int=(n,s)=>Math.floor(n+(s-n+1)*t()),e.sign=()=>t()<.5?-1:1,e.pick=n=>n[Math.floor(t()*n.length)],e.chance=n=>t()<n,e}const zt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Le=(i,t,e)=>i+(t-i)*e,xl=i=>i-Math.floor(i),Yt=(i,t,e)=>{const n=zt((e-i)/(t-i));return n*n*(3-2*n)};function or(i,t,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function _s(i,t,e=0){return or(i,t,e)}function ws(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),u=or(n,s,e),l=or(n+1,s,e),h=or(n,s+1,e),f=or(n+1,s+1,e);return Le(Le(u,l,a),Le(h,f,a),c)}function we(i,t,{octaves:e=4,lacunarity:n=2.03,gain:s=.5,seed:r=0}={}){let o=.5,a=1,c=0,u=0;for(let l=0;l<e;l++)c+=o*ws(i*a+l*17.31,t*a-l*9.17,r+l*101),u+=o,o*=s,a*=n;return c/u}function u1(i,t,e={}){const n=we(i,t,e);return 1-Math.abs(n*2-1)}function Ze(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ve(i,{srgb:t=!0,repeat:e=null,anisotropy:n=8,wrap:s=!0,minFilter:r=null}={}){const o=new f0(i);return t?o.colorSpace=Je:o.colorSpace=Wn,o.anisotropy=n,s?(o.wrapS=gr,o.wrapT=gr):o.wrapS=o.wrapT=ci,e&&o.repeat.set(e[0],e[1]),o.minFilter=r||li,o.magFilter=Mn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function ta(i,t,e,n=2){const s=Ze(t,e),r=s.getContext("2d"),o=r.createImageData(t,e),a=o.data,c=(u,l)=>i[(l+e)%e*t+(u+t)%t];for(let u=0;u<e;u++)for(let l=0;l<t;l++){const h=(c(l+1,u)-c(l-1,u))*n,f=(c(l,u+1)-c(l,u-1))*n;let d=-h,g=f,v=1;const m=Math.hypot(d,g,v);d/=m,g/=m,v/=m;const p=(u*t+l)*4;a[p]=(d*.5+.5)*255,a[p+1]=(g*.5+.5)*255,a[p+2]=(v*.5+.5)*255,a[p+3]=255}return r.putImageData(o,0,0),s}function Jt(i,t,e){return[Le(i[0],t[0],e),Le(i[1],t[1],e),Le(i[2],t[2],e)]}function be(i,t,e,{radial:n=8,segments:s=32,rFn:r=null,closed:o=!1}={}){const a=new Ar(i.map(v=>v.isVector3?v:new y(...v)),o,"catmullrom",.5),c=a.computeFrenetFrames(s,o),u=[],l=[],h=[],f=[];for(let v=0;v<=s;v++){const m=v/s,p=a.getPointAt(o?m%1:m),_=c.normals[v],M=c.binormals[v],x=r?r(m):Le(t,e,m);for(let C=0;C<=n;C++){const T=C/n*Math.PI*2,b=Math.cos(T),E=Math.sin(T),w=_.x*b+M.x*E,S=_.y*b+M.y*E,P=_.z*b+M.z*E;u.push(p.x+w*x,p.y+S*x,p.z+P*x),l.push(x>1e-9?w:0,x>1e-9?S:0,x>1e-9?P:0),h.push(C/n,m)}}const d=n+1;for(let v=0;v<s;v++)for(let m=0;m<n;m++){const p=v*d+m,_=(v+1)*d+m,M=(v+1)*d+m+1,x=v*d+m+1;f.push(p,_,x,_,M,x)}const g=new pe;return g.setAttribute("position",new qt(u,3)),g.setAttribute("normal",new qt(l,3)),g.setAttribute("uv",new qt(h,2)),g.setIndex(f),g}function Kn(i,t,e,{uvFn:n=null,colorFn:s=null}={}){const r=[],o=[],a=[],c=[];for(let h=0;h<=t;h++)for(let f=0;f<=i;f++){const d=f/i,g=h/t,v=e(d,g);r.push(v[0],v[1],v[2]);const m=n?n(d,g):[d,g];if(o.push(m[0],m[1]),s){const p=s(d,g);a.push(p[0],p[1],p[2])}}const u=i+1;for(let h=0;h<t;h++)for(let f=0;f<i;f++){const d=h*u+f,g=d+1,v=d+u,m=v+1;c.push(d,v,g,g,v,m)}const l=new pe;return l.setAttribute("position",new qt(r,3)),l.setAttribute("uv",new qt(o,2)),a.length&&l.setAttribute("color",new qt(a,3)),l.setIndex(c),l.computeVertexNormals(),l}function h1(i=new _t(.62,.95,.22),t=.7){const e=new Xt({vertexColors:!0,color:16777215,roughness:.62,metalness:0,side:he,envMapIntensity:.45});return e.shadowSide=he,hn(e,{wind:"blade",windKey:"grass",translucency:t,transColor:i,key:"grass"}),e}function Oa({bend:i=.22,segs:t=8,keel:e=.07,taper:n=.72,twist:s=0}={}){const r=t+1,o=[-1,0,1],a=[],c=[],u=[];for(let h=0;h<r;h++){const f=h/t,d=.5*Math.pow(1-f*.97,n)+.004;for(let g=0;g<o.length;g++){const v=o[g],m=v*d,p=i*f*f+(1-Math.abs(v))*e*d*(1-f*.5)+Math.sin(f*3.1+s)*.025*f;a.push(m,f,p);const _=Math.pow(f,.8),M=[.055,.085,.035],x=[.155,.255,.075],C=[.33,.44,.14];let T=_<.55?Jt(M,x,_/.55):Jt(x,C,(_-.55)/.45);v===0&&(T=T.map(b=>b*1.12)),c.push(T[0],T[1],T[2])}}for(let h=0;h<t;h++)for(let f=0;f<2;f++){const d=h*3+f,g=d+1,v=d+3,m=v+1;u.push(d,v,g,g,v,m)}const l=new pe;return l.setAttribute("position",new qt(a,3)),l.setAttribute("color",new qt(c,3)),l.setIndex(u),l.computeVertexNormals(),l}function zo({seed:i=101,nearCount:t=7200,farCount:e=5e3,nearRadius:n=3.4,farRadius:s=11,height:r=[.16,.56],width:o=[.003,.0078],exclude:a=null,density:c=null,material:u=null,dryChance:l=.07,castShadow:h=!0,minRadius:f=0}={}){const d=ne(i),g=new ee;g.name="grass-field";const v=u||h1(),m=[Oa({bend:.16,segs:8,twist:.2}),Oa({bend:.3,segs:8,twist:1.6}),Oa({bend:.46,segs:8,twist:3.1})],p=(x,C,T,b)=>{if(x<=0)return null;const E=Math.ceil(x/3)+2,w=m.map(F=>{const B=new Yi(F,v,E);return B.frustumCulled=!1,B.castShadow=h&&!b,B.receiveShadow=!b,B.name="grass-blades-"+(b?"far":"near"),B}),S=[0,0,0],P=new Te,U=new _t;let D=0,I=0;for(;D<x&&I<x*14;){I++;const F=d()*Math.PI*2,B=Math.sqrt(Le(C*C,T*T,d())),X=Math.cos(F)*B,k=Math.sin(F)*B;if(a&&a(X,k)||c&&d()>c(X,k))continue;const tt=d.int(0,2);if(S[tt]>=E)continue;const j=d.range(r[0],r[1])*(b?d.range(1,1.45):1),vt=d.range(o[0],o[1])*(.82+j*.42);P.position.set(X,0,k),P.rotation.set(0,d()*Math.PI*2,d.range(-.09,.09)),P.scale.set(vt,j,j*d.range(.85,1.15)),P.updateMatrix(),w[tt].setMatrixAt(S[tt],P.matrix),d()<l?U.setHSL(d.range(.09,.14),d.range(.26,.44),d.range(.36,.5)):U.setHSL(d.range(.2,.29),d.range(.3,.52),d.range(.34,.56)-(b?.04:0)),w[tt].setColorAt(S[tt],U),S[tt]++,D++}return w.forEach((F,B)=>{F.count=S[B],F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),g.add(F)}),w},_=p(e,n,s,!0),M=p(t,f,n,!1);return{group:g,material:v,near:M,far:_}}let uo=null;function S0(){if(uo)return uo;const i=384,t=Ze(i,i),e=t.getContext("2d"),n=e.createImageData(i,i),s=new Float32Array(i*i),r=[-.58,-.4,-.22,-.07,.07,.22,.4,.58];let o=0;for(let d=0;d<i;d++){const g=1-(d+.5)/i;for(let v=0;v<i;v++,o++){const m=((v+.5)/i-.5)*2,p=we(g*3.2,m*1.7+2.1,{octaves:3,seed:11}),_=we(g*11+3,m*6.3,{octaves:3,seed:29}),M=we(g*38,m*21,{octaves:2,seed:37});let x=Jt([16,44,19],[42,90,31],Yt(.25,.76,p*.6+_*.4));x=Jt(x,[82,128,46],Yt(.56,.9,_*.55+M*.45)*.5),x=Jt(x,[12,34,16],Yt(.48,.2,p*.6+M*.4)*.42);const C=Math.atan2(m*.56,g+.015);let T=0;for(const U of r){const D=.025*Math.sin(g*10+U*7),I=(C-U-D)/.013;T=Math.max(T,Math.exp(-I*I))}T*=Yt(0,.12,g)*(.5+.5*Yt(.02,.35,g))*(1-.35*Yt(.85,1,g));const b=Math.exp(-Math.pow(m/.026,2))*(1-.4*g),E=.5+.16*Math.abs(m)+.035*Math.sin(m*5.2),w=Math.exp(-Math.pow((g-E)/.07,2))*(1-.25*Math.abs(m));let S=Jt(x,[144,170,118],zt(w*.44));S=Jt(S,[146,170,100],zt(T*.5+b*.42)),S=Jt(S,[112,132,56],Yt(.75,1,g)*.2*_);const P=o*4;n.data[P]=S[0],n.data[P+1]=S[1],n.data[P+2]=S[2],n.data[P+3]=255,s[o]=.4+T*.22+b*.3+(M-.5)*.15+w*.02}}e.putImageData(n,0,0);const a=ta(s,i,i,3.6),c=Ve(t,{wrap:!1,anisotropy:8}),u=Ve(a,{srgb:!1,wrap:!1,anisotropy:8}),l=new Se({map:c,normalMap:u,normalScale:new dt(.75,.75),roughness:.58,metalness:0,clearcoat:.04,clearcoatRoughness:.5,sheen:.35,sheenColor:new _t(.62,.78,.42),sheenRoughness:.55,side:he,envMapIntensity:.55});hn(l,{wind:"none",translucency:.6,transColor:new _t(.68,.95,.3),key:"clover"});const h=p1(),f=new Xt({color:5668922,roughness:.58});return uo={map:c,normalMap:u,material:l,geometry:h,stemMat:f,S:i},uo}const f1=.036;function d1(i,t){const e=f1,n=.57*e*Math.pow(Math.max(0,Math.sin(Math.PI*(.07+.86*t))),.5)*Yt(0,.14,t),s=Math.exp(-Math.pow(i*3,2))*Math.pow(t,5)*.13*e;return new y(i*n,t*e-s,.16*e*Math.pow(Math.abs(i),1.6)*(.45+t)-.13*e*t*t+.04*e*Math.sin(i*3.1+t*8.5)*t*t)}function p1(i=.036,t=26,e=14){return Kn(t,e,(n,s)=>{const r=s*2-1,o=.57*i*Math.pow(Math.max(0,Math.sin(Math.PI*(.07+.86*n))),.5)*Yt(0,.14,n),a=Math.exp(-Math.pow(r*3,2))*Math.pow(n,5)*.13*i,c=r*o,u=n*i-a,l=.16*i*Math.pow(Math.abs(r),1.6)*(.45+n)-.13*i*n*n+.04*i*Math.sin(r*3.1+n*8.5)*n*n;return[c,u,l]},{uvFn:(n,s)=>[s,n],colorFn:(n,s)=>{const r=s*2-1,o=.82+.25*n-.18*Math.abs(r)*(1-n);return[o,o,o]}})}function eh({rng:i,leafSize:t=.036,height:e=.14,leanX:n=0,leanZ:s=0,assets:r=null,tilt:o=1.16}={}){const a=r||S0(),c=new ee;c.name="clover";const u=new y(n,e,s),l=[new y(0,0,0),new y(n*.15+i.range(-.01,.01),e*.33,s*.15),new y(n*.55+i.range(-.008,.008),e*.68,s*.55),u.clone()],h=new rt(be(l,.0019,.0013,{radial:7,segments:14}),a.stemMat);h.castShadow=!0,h.receiveShadow=!0,c.add(h);const f=new ee;f.position.copy(u),f.rotation.y=i()*Math.PI*2,c.add(f);const d=i()*Math.PI*2,g=[];for(let m=0;m<3;m++){const p=new ee;p.rotation.y=d+m*Math.PI*2/3+i.range(-.12,.12),p.position.y=.001+m*4e-4;const _=new rt(a.geometry,a.material),M=t/.036*i.range(.92,1.08);_.scale.setScalar(M),_.rotation.x=o+i.range(-.12,.12),_.position.set(0,.0015,.001),_.castShadow=!0,_.receiveShadow=!0,_.name="clover-leaflet",_.userData.leafScale=M,p.add(_),f.add(p),g.push(_)}const v=[];for(let m=0;m<3;m++){const p=d+m*Math.PI*2/3;v.push(be([new y(0,0,0),new y(Math.sin(p)*.006,.003,Math.cos(p)*.006),new y(Math.sin(p)*.011,.004,Math.cos(p)*.011)],.0011,8e-4,{radial:5,segments:5}))}return f.add(new rt(Cr(v,!1),a.stemMat)),c.userData={leaflets:g,hub:f,top:u},{group:c,leaflets:g,hub:f,top:u}}const ho=new Ae,m1=new He,nh=new le;function je(i,t,e,n=[1,1,1]){const s=i.clone();return e&&e.isQuaternion?ho.copy(e):e?ho.setFromEuler(m1.set(e[0],e[1],e[2],"XYZ")):ho.identity(),nh.compose(new y(t[0],t[1],t[2]),ho,new y(n[0],n[1],n[2])),s.applyMatrix4(nh),s}function un(i){const t=Cr(i,!1);if(!t)throw new Error("flower merge failed");return t}function Ns(i,t,e=0,n=0){const s=new Ae().setFromEuler(new He(t,i,0,"YXZ"));return{p:new y(Math.sin(i)*e,n,Math.cos(i)*e),q:s}}function g1({len:i,width:t,curl:e=.2,base:n=[.85,.3,.02],tip:s=[1,.74,.08],teeth:r=3}){return Kn(7,4,(o,a)=>{const c=a*2-1;let u=t*(.35+.65*Yt(0,.25,o))*(1-.06*o);return u*=1+.16*Math.cos(c*Math.PI*r)*Yt(.78,1,o),[c*u,o*i,i*(e*o*o-.04*(1-c*c)*o)+.4*u*c*c]},{colorFn:(o,a)=>{const c=a*2-1,u=.92+.12*(1-Math.abs(c))-.07*Math.abs(c),l=Jt(n,s,Math.pow(o,.72));return[l[0]*u,l[1]*u,l[2]*u]}})}function v1({len:i,width:t,cup:e=.22,base:n=[.72,.78,.55],tip:s=[1,1,.98]}){return Kn(6,4,(r,o)=>{const a=o*2-1,c=t*Math.pow(Math.max(0,Math.sin(Math.PI*(.04+.9*r))),.52)*(1-.06*r);return[a*c,r*i,i*(e*r*r-.16*e*a*a)+t*.22*a*a]},{colorFn:(r,o)=>{const a=o*2-1,c=Jt(n,s,Yt(0,.42,r)),u=.95+.07*(1-Math.abs(a));return[c[0]*u,c[1]*u,c[2]*u]}})}function x1({len:i,halfW:t,seed:e=0,base:n=[.1,.01,.02],mid:s=[.72,.035,.02],tip:r=[1,.19,.035]}){const o=ne(e+11),a=o()*6.28,c=o()*6.28;return Kn(9,9,(u,l)=>{const h=l*2-1,f=.22+.78*Math.pow(u,.58),d=h*t*f*(1-.08*Math.sin(h*3+a)*u),g=Math.pow(u,3)*t*.2*Math.sin(h*7.5+a+u*2.4),v=u*i*(1-.05*Math.pow(Math.abs(h)*u,2))-.09*i*Math.pow(u,4)*Math.pow(Math.abs(h),3)+t*.08*Math.cos(h*4.2+c)*u*u,m=t*(.34*h*h*u-.15*u*u)+g;return[d,v,m]},{colorFn:(u,l)=>{const h=l*2-1;let f=u<.35?Jt(n,s,Yt(.02,.32,u)):Jt(s,r,Yt(.35,.95,u));const d=.86+.18*(.5+.5*Math.sin(h*4.6+a+u*2.2)),g=1-.15*Math.pow(Math.abs(h),3)*Yt(.7,1,u);return[f[0]*d*g,f[1]*d*g,f[2]*d*g]}})}function _l(i,t){return Kn(4,2,(e,n)=>{const s=n*2-1,r=t*Math.sin(Math.PI*(.05+.9*e))*(1-.2*e);return[s*r,e*i,i*.18*e*e]},{colorFn:e=>Jt([.12,.2,.055],[.32,.44,.12],e)})}let fo=null;function Gs(){if(fo)return fo;const i=new Xt({color:5601845,roughness:.55}),t=new Xt({color:4877866,roughness:.6});return fo={stem:i,green:t},fo}function Ml(){const i=new ee,t=new rt(new Kt(.0022,12,8),Gs().green);return t.scale.set(1.25,.8,1.25),t.position.y=-.001,i.add(t),i}function b0({rng:i=ne(1),height:t=.21,scale:e=1,tilt:n=.78,stemBend:s=.038}={}){const r=new ee;r.name="dandelion";const o=Gs(),a=i.range(-s,s),c=i.range(-s,s),u=new rt(be([new y(0,0,0),new y(a*.3,t*.35,c*.3),new y(a*.75,t*.72,c*.7),new y(a,t,c)],.0022,.0019,{radial:8,segments:18}),o.stem);u.castShadow=!0,u.receiveShadow=!0,r.add(u);const l=Ml();l.position.set(a,t,c),l.rotation.x=n,l.rotation.z=i.range(-.12,.12),r.add(l);const h=[.86,.28,.015],f=[1,.76,.07],d=[],g=[{n:24,len:.0128*e,w:78e-5*e,tilt:1.14,r:.0013*e,curl:.16,off:.2},{n:20,len:.0112*e,w:78e-5*e,tilt:.9,r:.001*e,curl:.2,off:1.3},{n:16,len:.009*e,w:72e-5*e,tilt:.66,r:7e-4*e,curl:.24,off:.5},{n:11,len:.0068*e,w:64e-5*e,tilt:.44,r:4e-4*e,curl:.28,off:.9}];for(const E of g){const w=g1({len:E.len,width:E.w,curl:E.curl,base:h,tip:f});for(let S=0;S<E.n;S++){const P=E.off+S/E.n*Math.PI*2+i.range(-.07,.07),U=E.tilt+i.range(-.1,.1),{p:D,q:I}=Ns(P,U,E.r,.0012*e);d.push(je(w,[D.x,D.y,D.z],I))}}const v=new rt(un(d),new Xt({vertexColors:!0,roughness:.58,side:he,envMapIntensity:.5,emissive:new _t(.12,.055,0),emissiveIntensity:.45}));hn(v.material,{wind:"none",translucency:.65,transColor:new _t(1,.8,.25),key:"dandelion-petal"}),v.castShadow=!0,l.add(v);const m=new Xt({color:13601296,roughness:.62,emissive:2363392,emissiveIntensity:.5}),p=new rt(new Kt(.0034*e,18,10),m);p.scale.set(1,.52,1),p.position.y=.0021*e,l.add(p);const _=[],M=new Ds(48e-5*e,.00245*e,6);for(let E=0;E<26;E++){const w=E*2.39996,S=Math.sqrt(E/26)*.0032*e;_.push(je(M,[Math.cos(w)*S,.0035*e,Math.sin(w)*S],[i.range(-.25,.25),w,i.range(-.25,.25)]))}const x=new rt(un(_),new Xt({color:14655764,roughness:.55,emissive:1838080,emissiveIntensity:.4}));l.add(x);const C=[],T=_l(.0115*e,.0015*e);for(let E=0;E<15;E++){const w=E/15*Math.PI*2+i.range(-.1,.1),{p:S,q:P}=Ns(w,2.28+i.range(-.12,.2),.0016*e,-5e-4);C.push(je(T,[S.x,S.y,S.z],P))}const b=new rt(un(C),new Xt({vertexColors:!0,roughness:.56,side:he}));return l.add(b),{group:r,stem:u,head:l}}function Oc({rng:i=ne(2),size:t=1,count:e=7}={}){const n=[],s=.13*t,r=.029*t,o=Kn(34,6,(l,h)=>{const f=h*2-1,d=Math.pow(Math.sin(Math.PI*(.04+.9*l)),.62),g=xl(l*6.3+.12),v=1-.58*Math.pow(1-g,1.6)*(1-.5*Math.abs(f))*(1-Yt(.82,1,l)),m=r*d*(.35+.65*v);return[f*m,l*s,r*(.32*f*f*d-.12*l*l)+(1-Math.abs(f))*.002*l]},{colorFn:(l,h)=>{const f=h*2-1;let d=Jt([.055,.14,.035],[.19,.36,.075],Yt(0,.8,l));return Math.abs(f)<.2&&(d=Jt(d,[.32,.46,.14],.45)),d}});for(let l=0;l<e;l++){const h=l/e*Math.PI*2+i.range(-.25,.25),f=i.range(.72,1.12),d=new Ae().setFromEuler(new He(1.34+i.range(-.12,.14),h,i.range(-.2,.2),"YXZ"));n.push(je(o,[0,.006,0],d,[f,f,f]))}const a=new Se({vertexColors:!0,roughness:.5,side:he,clearcoat:.12,sheen:.5,sheenColor:new _t(.5,.7,.3)});hn(a,{wind:"none",translucency:.5,transColor:new _t(.65,.9,.25),key:"dande-leaf"});const c=new rt(un(n),a);c.castShadow=!0,c.receiveShadow=!0;const u=new ee;return u.add(c),u.name="dandelion-rosette",u}function T0({rng:i=ne(3),height:t=.26,scale:e=1,tilt:n=.72,stemBend:s=.045}={}){const r=new ee;r.name="daisy";const o=Gs(),a=i.range(-s,s),c=i.range(-s,s),u=new rt(be([new y(0,0,0),new y(a*.3,t*.35,c*.3),new y(a*.72,t*.72,c*.7),new y(a,t,c)],.0019,.0015,{radial:7,segments:18}),o.stem);u.castShadow=!0,r.add(u);const l=Ml();l.position.set(a,t,c),l.rotation.x=n,l.rotation.z=i.range(-.1,.1),r.add(l);const h=[],f=[{n:21,len:.0142*e,w:.0019*e,tilt:1.25,r:.0012*e,cup:.14},{n:16,len:.0108*e,w:.0016*e,tilt:1.02,r:8e-4*e,cup:.2},{n:10,len:.0082*e,w:.0013*e,tilt:.78,r:4e-4*e,cup:.25}];for(let T=0;T<f.length;T++){const b=f[T],E=v1({len:b.len,width:b.w,cup:b.cup,base:[.66,.72,.45],tip:[1,.99,.95]});for(let w=0;w<b.n;w++){const S=w/b.n*Math.PI*2+T*.35+i.range(-.06,.06),{p:P,q:U}=Ns(S,b.tilt+i.range(-.09,.09),b.r,.0012*e);h.push(je(E,[P.x,P.y,P.z],U))}}const d=new rt(un(h),new Se({vertexColors:!0,roughness:.48,side:he,sheen:.5,sheenColor:new _t(1,1,1),clearcoat:.1,envMapIntensity:.55}));hn(d.material,{wind:"none",translucency:.45,transColor:new _t(1,1,.9),key:"daisy-petal"}),l.add(d);const g=new Xt({color:13144594,roughness:.7}),v=new rt(new Kt(.005*e,20,12),g);v.scale.set(1,.62,1),v.position.y=.0018*e,l.add(v);const m=[],p=new Kt(66e-5*e,7,5),_=48;for(let T=0;T<_;T++){const b=Math.sqrt((T+.5)/_)*.0047*e,E=T*2.39996,w=.0018*e+Math.sqrt(Math.max(.05,1-Math.pow(b/(.005*e),2)))*.0031*e;m.push(je(p,[Math.cos(E)*b,w,Math.sin(E)*b],null,[1,.72,1]))}const M=new rt(un(m),new Xt({color:14922524,roughness:.55,emissive:1839616,emissiveIntensity:.35}));l.add(M);const x=[],C=_l(.0085*e,.0014*e);for(let T=0;T<13;T++){const b=T/13*Math.PI*2+i.range(-.1,.1),{p:E,q:w}=Ns(b,2.15+i.range(-.15,.2),.0014*e,-4e-4);x.push(je(C,[E.x,E.y,E.z],w))}return l.add(new rt(un(x),new Xt({vertexColors:!0,roughness:.58,side:he}))),{group:r,head:l}}function E0({rng:i=ne(4),height:t=.32,scale:e=1,tilt:n=.64,stemBend:s=.055}={}){const r=new ee;r.name="poppy",Gs();const o=i.range(-s,s),a=i.range(-s,s),c=new Xt({color:5534516,roughness:.62}),u=new rt(be([new y(0,0,0),new y(o*.4,t*.32,a*.3),new y(o*.85,t*.68,a*.75),new y(o,t,a)],.0025,.002,{radial:8,segments:18}),c);u.castShadow=!0,r.add(u);const l=Ml();l.position.set(o,t,a),l.rotation.x=n,l.rotation.z=i.range(-.14,.14),r.add(l);const h=[],f=.028*e,d=.025*e;[{a:.15,t:1.2},{a:Math.PI*.5+.1,t:1.24},{a:Math.PI+.2,t:1.2},{a:Math.PI*1.5+.12,t:1.25},{a:.8,t:1.04,s:.82},{a:.8+Math.PI,t:1.02,s:.8}].forEach((T,b)=>{const E=x1({len:f*(T.s||1),halfW:d*(T.s||1),seed:b*7+3}),{p:w,q:S}=Ns(T.a+i.range(-.1,.1),T.t+i.range(-.06,.06),.0012,.001);h.push(je(E,[w.x,w.y,w.z],S))});const v=new rt(un(h),new Se({vertexColors:!0,roughness:.46,side:he,sheen:.55,sheenColor:new _t(1,.35,.2),clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.55}));hn(v.material,{wind:"none",translucency:1.05,transColor:new _t(1,.16,.08),key:"poppy-petal"}),v.castShadow=!0,l.add(v);const m=new rt(new Kt(.0052*e,16,12),new Xt({color:5073452,roughness:.55}));m.scale.set(1,1.15,1),m.position.y=.0048*e,l.add(m);const p=[],_=new Dn(16e-5*e,2e-4*e,.011*e,5),M=new Kt(42e-5*e,7,5);for(let T=0;T<48;T++){const b=T*2.39996,E=.003*e+T%5*35e-5*e,w=.55+i()*.5,S=new y(Math.cos(b)*Math.sin(w),Math.cos(w),Math.sin(b)*Math.sin(w)),P=new y(Math.cos(b)*E,.0028*e,Math.sin(b)*E),U=new Ae().setFromUnitVectors(new y(0,1,0),S),D=P.clone().addScaledVector(S,.0062*e);p.push(je(_,[D.x,D.y,D.z],U));const I=P.clone().addScaledVector(S,.0118*e);p.push(je(M,[I.x,I.y,I.z],U,[1,.8,1]))}l.add(new rt(un(p),new Xt({color:1708811,roughness:.5})));const x=[],C=_l(.011*e,.002*e);for(let T=0;T<10;T++){const b=T/10*Math.PI*2,{p:E,q:w}=Ns(b,2.1,.0018*e,-8e-4);x.push(je(C,[E.x,E.y,E.z],w))}return l.add(new rt(un(x),new Xt({vertexColors:!0,roughness:.58,side:he}))),{group:r,head:l}}function A0({rng:i=ne(5),height:t=.24,scale:e=1,tilt:n=.38,stemBend:s=.04,hue:r=0}={}){const o=new ee;o.name="clover-flower",Gs();const a=i.range(-s,s),c=i.range(-s,s),u=new Xt({color:6258751,roughness:.58}),l=new rt(be([new y(0,0,0),new y(a*.3,t*.35,c*.3),new y(a*.75,t*.7,c*.75),new y(a,t,c)],.0018,.0014,{radial:7,segments:16}),u);l.castShadow=!0,o.add(l);const h=new ee;h.position.set(a,t,c),h.rotation.x=n,o.add(h);const f=.0118*e,d=[{base:[.42,.1,.28],tip:[.92,.56,.74]},{base:[.5,.14,.26],tip:[1,.7,.72]},{base:[.34,.08,.3],tip:[.8,.46,.8]}],g=d[r%d.length],v=[],m=58,p=Kn(6,4,(C,T)=>{const b=T*2-1,E=f*.19*Math.pow(Math.sin(Math.PI*(.08+.86*C)),.55)*(1-.08*C),w=f*.92;return[b*E,C*w+f*.16,f*.16*C*C+b*b*f*.03]},{colorFn:(C,T)=>{const b=T*2-1,E=Jt(g.base,g.tip,Math.pow(C,.65)),w=.9+.12*(1-Math.abs(b));return[E[0]*w,E[1]*w,E[2]*w]}});for(let C=0;C<m;C++){const T=1-2*((C+.5)/m),b=Math.sqrt(Math.max(0,1-T*T)),E=C*2.39996,w=new y(Math.cos(E)*b,T*.85+.1,Math.sin(E)*b).normalize(),S=new Ae().setFromUnitVectors(new y(0,1,0),w);S.multiply(new Ae().setFromAxisAngle(new y(0,1,0),i()*6.28)),v.push(je(p,[w.x*f*.12,w.y*f*.12,w.z*f*.12],S,[i.range(.85,1.1),i.range(.8,1.1),i.range(.85,1.1)]))}const _=new Se({vertexColors:!0,roughness:.62,side:he,sheen:.7,sheenColor:new _t(1,.75,.85),sheenRoughness:.6});hn(_,{wind:"none",translucency:.5,transColor:new _t(1,.55,.75),key:"cloverflower"});const M=new rt(un(v),_);M.castShadow=!0,h.add(M);const x=new rt(new Kt(f*.62,14,10),new Xt({color:5073452,roughness:.6}));return x.position.y=-f*.32,x.scale.y=.6,h.add(x),{group:o,head:h}}function _1({rng:i=ne(6),height:t=.24,scale:e=1,tilt:n=.34,stemBend:s=.03,missing:r=.1}={}){const o=new ee;o.name="dandelion-puff",Gs();const a=i.range(-s,s),c=i.range(-s,s),u=new rt(be([new y(0,0,0),new y(a*.3,t*.35,c*.3),new y(a*.75,t*.72,c*.7),new y(a,t,c)],.0021,.0015,{radial:8,segments:18}),new Xt({color:9077844,roughness:.62}));u.castShadow=!0,o.add(u);const l=new ee;l.position.set(a,t,c),l.rotation.x=n,o.add(l);const h=new rt(new Kt(.0032*e,12,8),new Xt({color:7169856,roughness:.7}));h.scale.y=.7,l.add(h);const f=.022*e,d=96,g=[],v=[],m=[],p=new Ds(45e-5*e,.0068*e,5),_=new Dn(9e-5*e,13e-5*e,.0085*e,4),M=new Kt(45e-5*e,6,4),x=new y(0,1,0);for(let S=0;S<d;S++){if(i()<r)continue;const P=1-2*((S+.5)/d),U=Math.sqrt(Math.max(0,1-P*P)),D=S*2.39996+i.range(-.1,.1),I=new y(Math.cos(D)*U,P,Math.sin(D)*U).normalize();I.clone().multiplyScalar(f*.18);const F=new Ae().setFromUnitVectors(x,I),B=I.clone().multiplyScalar(f*.34);g.push(je(p,[B.x,B.y,B.z],F));const X=I.clone().multiplyScalar(f*.55);g.push(je(_,[X.x,X.y,X.z],F));const k=I.clone().multiplyScalar(f*.72);v.push(je(M,[k.x,k.y,k.z],F));const tt=11,j=Math.abs(I.y)>.9?new y(1,0,0):new y(0,1,0),vt=new y().crossVectors(I,j).normalize(),Ut=new y().crossVectors(I,vt).normalize();for(let It=0;It<tt;It++){const $=It/tt*Math.PI*2+i()*.2,at=vt.clone().multiplyScalar(Math.cos($)).addScaledVector(Ut,Math.sin($)),wt=k.clone().addScaledVector(I,f*.24).addScaledVector(at,f*.25);m.push(k.x,k.y,k.z,wt.x,wt.y,wt.z)}}const C=new Xt({color:8088120,roughness:.65});l.add(new rt(un(g),C)),l.add(new rt(un(v),new Xt({color:14209712,roughness:.6})));const T=new pe;T.setAttribute("position",new qt(m,3));const b=new Mr(T,new Yo({color:16776690,transparent:!0,opacity:.72,depthWrite:!1}));l.add(b);const E=[];for(let S=0;S<4;S++){const P=new ee,U=new rt(p,C);U.position.y=-.002,P.add(U);const D=new pe;D.setAttribute("position",new qt([0,0,0,.007,.004,.002,0,0,0,-.007,.004,-.001,0,0,0,.001,.005,.007,0,0,0,.001,.005,-.007],3)),P.add(new Mr(D,b.material)),P.userData={a:i()*6.28,ph:i()*6.28,r:.03+i()*.035,sp:.25+i()*.25,baseY:.012+i()*.02},l.add(P),E.push(P)}return{group:o,head:l,update:S=>{for(const P of E){const U=P.userData;P.position.set(Math.cos(S*U.sp+U.a)*U.r+Math.sin(S*.7+U.ph)*.006,U.baseY+Math.sin(S*.9+U.ph)*.008+S*0,Math.sin(S*U.sp*.8+U.a)*U.r*.8),P.rotation.set(Math.sin(S*.8+U.ph)*.25,S*U.sp+U.a,Math.cos(S*.7+U.ph)*.25)}}}}let nr=null;function C0(){if(nr)return nr;const i=.078,t=.036;return nr=Kn(14,6,(e,n)=>{const s=n*2-1,r=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(e,.78))),.8),o=1+.08*Math.sin(e*42)*(1-e*.4),a=t*r*o,c=e*i,u=s*a;let l=.012*(1-s*s)*Math.sin(Math.PI*e)+.34*t*Math.pow(Math.abs(s),1.7)*r*(.4+e)-.1*i*e*e+.0015*Math.sin(s*6+e*9);return[c,l,u]},{uvFn:(e,n)=>[(n+1)/2,e],colorFn:(e,n)=>{const s=n*2-1,r=.8+.22*(1-Math.abs(s));return[r,r,r]}}),nr.translate(-i*.5,0,0),nr}function R0({count:i=220,area:t={x0:-3,x1:3,z0:-3,z1:3},textures:e=[],seed:n=17,exclude:s=null,sizeRange:r=[.72,1.38],tilt:o=.1}={}){const a=ne(n),c=new ee;c.name="fallen-leaves";const u=C0(),l=e.map(_=>new Xt({map:_,roughness:.82,metalness:0,side:he,envMapIntensity:.35,vertexColors:!0})),h=Math.ceil(i/l.length)+2,f=l.map(_=>{const M=new Yi(u,_,h);return M.receiveShadow=!0,M.castShadow=!1,M.frustumCulled=!1,M}),d=l.map(()=>0),g=new Te,v=new _t;let m=0,p=0;for(;m<i&&p++<i*12;){const _=a.range(t.x0,t.x1),M=a.range(t.z0,t.z1);if(s&&s(_,M))continue;const x=a.int(0,l.length-1);if(d[x]>=h)continue;g.position.set(_,.0015+a()*.003,M),g.rotation.set(a.range(-o,o),a()*Math.PI*2,a.range(-o,o)),a()<.12&&(g.rotation.x+=Math.PI);const C=a.range(r[0],r[1]);g.scale.set(C*a.range(.8,1.2),C*a.range(.75,1.1),C),g.updateMatrix(),f[x].setMatrixAt(d[x],g.matrix);const T=a.range(.72,1.05);v.setRGB(T,T*a.range(.88,1),T*a.range(.78,1)),f[x].setColorAt(d[x],v),d[x]++,m++}return f.forEach((_,M)=>{_.count=d[M],_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),c.add(_)}),c}function M1({seed:i=1,fronds:t=7,reach:e=.44,rise:n=.34,pinnaPairs:s=28,scale:r=1}={}){const o=ne(i),a=[],c=[],u=[],l=new y(0,1,0),h=(m,p,_,M,x,C,T,b)=>{const E=a.length/3;for(const[w,S]of[[m,x],[p,C],[_,T],[M,b]])a.push(w.x,w.y,w.z),c.push(S[0],S[1],S[2]);u.push(E,E+1,E+2,E,E+2,E+3)};for(let m=0;m<t;m++){const p=m/t*Math.PI*2+o.range(-.28,.28),_=new y(Math.cos(p),0,Math.sin(p)),M=new y(-Math.sin(p),0,Math.cos(p)),x=e*o.range(.8,1.14),C=n*o.range(.78,1.15),T=o.range(-.06,.06),b=o.range(.8,1.18),E=I=>{const F=x*I,B=C*(Math.sin(I*1.52)+.1*I)-.1*x*I*I*I,X=T*I*I;return new y(_.x*F+M.x*X,B,_.z*F+M.z*X)},w=[.042*b,.125*b,.034*b],S=[.27*b,.52*b,.095*b],P=[.16,.23,.065],U=16;for(let I=0;I<U;I++){const F=I/U,B=(I+1)/U,X=E(F),k=E(B),tt=.0026*(1-.75*F),j=.0026*(1-.75*B);h(X.clone().addScaledVector(M,-tt),X.clone().addScaledVector(M,tt),k.clone().addScaledVector(M,j),k.clone().addScaledVector(M,-j),P,P,P,P)}const D=x*.37;for(let I=0;I<s;I++){const F=.075+.92*(I/(s-1)),B=E(F),X=E(Math.min(1,F+.012)).sub(E(Math.max(0,F-.012))).normalize();for(const k of[-1,1]){const tt=Math.pow(Math.max(0,Math.sin(Math.PI*(.06+.88*F))),.68)*(1-.08*F),j=D*tt*o.range(.86,1.12);if(j<.008)continue;const vt=X.clone().multiplyScalar(.34-.16*F).addScaledVector(M,k).addScaledVector(l,.08-.24*F).normalize(),Ut=new y().crossVectors(vt,l).normalize(),It=new y().crossVectors(Ut,vt).normalize();It.y<0&&It.negate();const $=17,at=2,wt=a.length/3,Z=(I*1.93+k*1.2+m)*.01,mt=8+Math.floor(o.range(0,2.99));for(let Lt=0;Lt<=$;Lt++){const Bt=Lt/$,Et=Math.pow(Math.sin(Math.PI*(.045+.89*Bt)),.58),Zt=xl(Bt*mt+Z),O=Yt(0,.14,Bt)*(1-Yt(.86,1,Bt)),ue=1-.5*Math.pow(1-Zt,1.35)*O,Ft=j*.19*Et*ue,Qt=B.clone().addScaledVector(vt,j*Bt).addScaledVector(l,-.2*j*Bt*Bt-.02*j*Math.sin(Bt*7+Z*30));for(let Mt=0;Mt<=at;Mt++){const oe=Mt/at*2-1,Ot=Qt.clone().addScaledVector(Ut,oe*Ft).addScaledVector(It,oe*oe*Ft*.24+Ft*.06*Math.sin(Bt*26+Z*90));a.push(Ot.x,Ot.y,Ot.z);const L=Jt(w,S,Math.pow(Bt,.82)),A=(k<0?.86:1)*(.86+.2*(1-Math.abs(oe)))*(.86+.22*Zt);c.push(L[0]*A,L[1]*A,L[2]*A)}}const At=at+1;for(let Lt=0;Lt<$;Lt++)for(let Bt=0;Bt<at;Bt++){const Et=wt+Lt*At+Bt,Zt=Et+1,O=Et+At,ue=O+1;u.push(Et,O,Zt,Zt,O,ue)}}}}const f=new pe;f.setAttribute("position",new qt(a,3)),f.setAttribute("color",new qt(c,3)),f.setIndex(u),f.computeVertexNormals();const d=new Xt({vertexColors:!0,roughness:.54,metalness:0,side:he,envMapIntensity:.55});hn(d,{wind:"none",translucency:1.05,transColor:new _t(.62,.95,.22),key:"fern"});const g=new rt(f,d);g.castShadow=!0,g.receiveShadow=!0;const v=new ee;return v.name="fern",g.scale.setScalar(r),v.add(g),v.userData.phase=o()*6.28,{group:v,mesh:g}}let ri=null,Ba=null,ir=null,po=null;function P0(){if(ri)return{sprigGeo:ri,sporoGeo:Ba,mossMat:ir,sporoMat:po};const i=[],t=[],e=[],n=new y(0,1,0);for(let c=0;c<4;c++){const u=.032*(1-c*.2);for(let l=0;l<3;l++){const h=l/3*Math.PI*2+c*.5;i.push(Math.cos(h)*u,c/3,Math.sin(h)*u),t.push(.05,.095,.028)}if(c<3)for(let l=0;l<3;l++){const h=c*3+l,f=c*3+(l+1)%3,d=h+3,g=f+3;e.push(h,d,f,f,d,g)}}const s=[[.26,.3,.09],[.45,.36,.1],[.63,.36,.1],[.79,.3,.085],[.9,.25,.07]];for(let c=0;c<s.length;c++){const[u,l,h]=s[c],f=c===4?5:6,d=c*.7;for(let g=0;g<f;g++){const v=d+g/f*Math.PI*2,m=new y(Math.cos(v),0,Math.sin(v)),p=new y(-Math.sin(v),0,Math.cos(v)),_=new y(0,u,0),M=.1+c*.05,x=_.clone().addScaledVector(m,.025).addScaledVector(p,-h*.5),C=_.clone().addScaledVector(m,.025).addScaledVector(p,h*.5),T=_.clone().addScaledVector(m,l*.58).addScaledVector(p,-h).addScaledVector(n,M),b=_.clone().addScaledVector(m,l*.58).addScaledVector(p,h).addScaledVector(n,M),E=_.clone().addScaledVector(m,l).addScaledVector(n,M*1.9),w=i.length/3,S=[.055,.115,.032],P=[.18*(.85+c*.06),.33,.085],U=[.42,.56,.16],D=[x,C,b,T,E],I=[S,S,P,P,U];for(let F=0;F<5;F++)i.push(D[F].x,D[F].y,D[F].z),t.push(I[F][0],I[F][1],I[F][2]);e.push(w,w+1,w+2,w,w+2,w+3,w+3,w+2,w+4)}}ri=new pe,ri.setAttribute("position",new qt(i,3)),ri.setAttribute("color",new qt(t,3)),ri.setIndex(e),ri.computeVertexNormals(),ir=new Xt({vertexColors:!0,roughness:.58,metalness:0,side:he,envMapIntensity:.4}),hn(ir,{wind:"blade",windKey:"moss",translucency:.6,transColor:new _t(.66,.95,.25),key:"moss"}),ir.shadowSide=he;const r=new Dn(.01,.018,1,5,1,!0);r.translate(0,.5,0);const o=new Kt(1,9,7),a=new le().compose(new y(.035,1.02,0),new Ae().setFromEuler(new He(.2,.4,.55)),new y(.032,.075,.032));return o.applyMatrix4(a),Ba=Cr([r,o],!1),po=new Xt({color:16777215,roughness:.52,metalness:0,envMapIntensity:.5}),hn(po,{wind:"blade",windKey:"sporo",translucency:.35,transColor:new _t(.9,.62,.25),key:"sporo"}),{sprigGeo:ri,sporoGeo:Ba,mossMat:ir,sporoMat:po}}function ih(i,t,e=5,n=.97){const s=ne(e),r=i.reduce((a,c)=>a+c.r*c.r,0),o=[];for(let a=0;a<t;a++){let c=s()*r,u=i[0];for(const p of i)if(c-=p.r*p.r,c<=0){u=p;break}const l=s()*Math.PI*2,h=Math.sqrt(s())*u.r*n,f=u.y0||0,d=u.h*Math.pow(Math.max(0,1-Math.pow(h/u.r,2)),.82),g=new y(u.x+Math.cos(l)*h,f+d,u.z+Math.sin(l)*h),v=2*u.h*h/(u.r*u.r)*.55,m=new y(Math.cos(l)*v,1,Math.sin(l)*v).normalize();o.push({pos:g,normal:m,u:s(),v:s(),w:s()})}return o}function L0(i,{seed:t=3,sizeRange:e=[.011,.023],hues:n=null,tiltAmount:s=.4}={}){ne(t);const r=P0(),o=new Yi(r.sprigGeo,r.mossMat,i.length),a=new Te,c=new _t,u=new y(0,1,0);return i.forEach((l,h)=>{const f=l.s*(e[0]+(e[1]-e[0])*l.w),d=u.clone().lerp(l.normal,s).normalize(),g=new Ae().setFromUnitVectors(u,d);g.multiply(new Ae().setFromAxisAngle(u,l.u*Math.PI*2)),g.multiply(new Ae().setFromEuler(new He((l.v-.5)*.35,0,(l.u-.5)*.35))),a.position.copy(l.pos),a.quaternion.copy(g),a.scale.set(f*1.25,f*(.85+.6*l.u),f*1.25),a.updateMatrix(),o.setMatrixAt(h,a.matrix),n?c.setHSL(n[0]+(n[1]-n[0])*l.v,n[2],n[3]+(n[4]-n[3])*l.w):c.setHSL(.2+.085*l.v,.32+.2*l.w,.28+.16*l.u),o.setColorAt(h,c)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.receiveShadow=!0,o.castShadow=!1,o.frustumCulled=!1,o}function D0({mounds:i=[],count:t=1200,seed:e=3,baseMat:n=null,sporeCount:s=0,sporeSeed:r=9,sporeSize:o=[.018,.032],sizeRange:a=[.011,.023]}={}){const c=new ee;if(c.name="moss-patch",n)for(const h of i){const f=new rt(new Kt(1,28,14,0,Math.PI*2,0,Math.PI/2),n);f.position.set(h.x,(h.y0||0)-.001,h.z),f.scale.set(h.r*1.02,h.h*1.03,h.r*1.02),f.receiveShadow=!0,c.add(f)}const u=ih(i,t,e+11),l=L0(u,{seed:e,sizeRange:a});if(c.add(l),s>0){const h=P0(),f=ne(r),d=ih(i,s,e+91,.86),g=new Yi(h.sporoGeo,h.sporoMat,d.length),v=new Te,m=new _t;d.forEach((p,_)=>{const M=f.range(o[0],o[1]);v.position.copy(p.pos),v.rotation.set(f.range(-.28,.28)+p.normal.z*.2,f()*6.28,f.range(-.28,.28)-p.normal.x*.2),v.scale.set(M*.8,M,M*.8),v.updateMatrix(),g.setMatrixAt(_,v.matrix),f()<.55?m.setHSL(f.range(.07,.12),f.range(.45,.65),f.range(.34,.5)):m.setHSL(f.range(.16,.25),f.range(.3,.45),f.range(.35,.5)),g.setColorAt(_,m)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.frustumCulled=!1,c.add(g)}return c}function yl(i=3,{mossy:t=.25,base:e=[82,61,40],pale:n=[150,126,96],dark:s=[28,20,14],size:r=512}={}){const o=r,a=r*2,c=Ze(o,a),u=Ze(o,a),l=c.getContext("2d"),h=u.getContext("2d"),f=l.createImageData(o,a),d=h.createImageData(o,a),g=new Float32Array(o*a);for(let m=0;m<a;m++)for(let p=0;p<o;p++){const _=p/o,M=m/a,x=we(_*5,M*2.2,{octaves:3,seed:i+5}),C=u1(_*9+x*.55,M*2.4+x*.4,{octaves:4,seed:i}),T=Math.pow(zt(1-Math.abs(C*2-1)*1.7),2.2),b=we(_*42,M*14,{octaves:3,seed:i+9}),E=zt(.52*C+.25*b+.23*T);g[m*o+p]=E;const w=Yt(.22,.8,E);let S=Jt(s,e,zt(w*1.25));S=Jt(S,n,zt((b-.58)*2.2));const P=we(_*4.2+3.1,M*3+7.7,{octaves:3,seed:i+21}),U=t*Yt(.52,.78,P+(1-E)*.25);S=Jt(S,[52,82,32],U*.85);const D=255,I=(m*o+p)*4;f.data[I]=S[0],f.data[I+1]=S[1],f.data[I+2]=S[2],f.data[I+3]=D;const F=Math.floor(E*255);d.data[I]=F,d.data[I+1]=F,d.data[I+2]=F,d.data[I+3]=255}l.putImageData(f,0,0),h.putImageData(d,0,0);const v=ta(g,o,a,5.2);return{map:Ve(c,{repeat:[2,1],anisotropy:8}),normalMap:Ve(v,{srgb:!1,repeat:[2,1],anisotropy:8})}}function wl(i="forest",t=11,e=1024){const n=e,s=e,r=Ze(n,s),o=r.getContext("2d"),a=o.createImageData(n,s),c=new Float32Array(n*s),u=i==="field";for(let d=0;d<s;d++)for(let g=0;g<n;g++){const v=g/n*8,m=d/s*8,p=we(v*.6,m*.6,{octaves:4,seed:t}),_=we(v*2.2+4,m*2.2-2,{octaves:4,seed:t+5}),M=we(v*11,m*11,{octaves:3,seed:t+17}),x=ws(v*55,m*55,t+41);let C,T;if(u){const E=Jt([38,28,19],[86,65,43],zt(_*1.1+(M-.5)*.5)),w=Yt(.42,.7,p+(_-.5)*.45),S=Jt([34,52,20],[96,112,46],zt(_*.8+x*.35));C=Jt(E,S,w*.86);const P=Yt(.74,.82,M)*(1-w*.5);C=Jt(C,[134,107,60],P*.45),C=Jt(C,[16,12,8],Yt(.28,.14,M)*.35),T=zt(.35+E[0]*.001+w*.28+(M-.5)*.5+(x-.5)*.22)}else{const E=Jt([28,21,15],[73,54,35],zt(_*1.1+(M-.5)*.65));T=zt(.3+(M-.5)*.5+(x-.5)*.25),C=E;const w=Yt(.5,.72,p*.6+_*.5+(x-.5)*.25),S=Jt([30,58,24],[104,128,52],zt(_*.9+x*.3));C=Jt(C,S,w*.9),T=zt(T+w*.26);const P=we(v*3.6+_*1.2,m*3.6-p*1,{octaves:2,seed:t+31}),U=Yt(.66,.72,P)*(1-w*.6),D=Jt([96,52,24],[158,104,44],zt(M*1.4));C=Jt(C,D,U*.86),T=zt(T+U*.12);const I=Yt(.46,.3,p+(M-.5)*.3);C=Jt(C,[14,12,10],I*.28)}const b=(d*n+g)*4;a.data[b]=C[0],a.data[b+1]=C[1],a.data[b+2]=C[2],a.data[b+3]=255,c[d*n+g]=T}o.putImageData(a,0,0);const l=Ve(r,{anisotropy:8}),h=ta(c,n,s,3.2),f=Ve(h,{srgb:!1,anisotropy:8});return{map:l,normalMap:f}}function Oo(i=1,t="summer",e=1024){const n=Ze(e,e),s=n.getContext("2d"),r=ne(i),o={summer:[[42,74,24],[66,104,32],[92,132,42],[126,160,58],[30,56,22]],golden:[[74,96,28],[118,132,36],[168,148,44],[204,166,54],[96,80,26]],deep:[[24,48,22],[38,70,30],[56,92,36],[78,116,44],[20,38,22]],dawn:[[46,76,30],[78,108,40],[110,136,54],[146,158,70],[34,56,28]]},a=o[t]||o.summer,c=380;for(let l=0;l<c;l++){const h=r()*Math.PI*2,f=Math.pow(r(),.6)*e*.41,d=e*.5+Math.cos(h)*f*(.95+.15*Math.sin(h*3+l)),g=e*.5+Math.sin(h)*f*.9,v=r(),m=e*r.range(.036,.076)*(.82+.3*v),p=m*r.range(.3,.48),_=r()*Math.PI*2,M=r.pick(a),x=r.pick(a),C=(.55+.56*(1-f/(e*.41)))*(.72+.42*v),T=M.map((S,P)=>zt(S*C*1.06,0,255)|0),b=x.map((S,P)=>zt(S*C*.86,0,255)|0);s.save(),s.translate(d,g),s.rotate(_);const E=s.createLinearGradient(-m*.5,0,m*.5,0);E.addColorStop(0,`rgb(${T.join(",")})`),E.addColorStop(.55,`rgb(${b.join(",")})`),E.addColorStop(1,`rgb(${T.map(S=>Math.min(255,S*1.22+10)).join(",")})`),s.fillStyle=E,s.beginPath(),s.moveTo(-m*.5,0),s.bezierCurveTo(-m*.25,-p,m*.22,-p*.85,m*.5,0),s.bezierCurveTo(m*.22,p*.85,-m*.25,p,-m*.5,0),s.fill();const w=T.map(S=>Math.min(255,S*1.5+22)).join(",");s.strokeStyle=`rgba(${w},0.5)`,s.lineWidth=Math.max(.7,e*.00105),s.beginPath(),s.moveTo(-m*.45,0),s.lineTo(m*.45,0),s.stroke(),s.strokeStyle=`rgba(${w},0.3)`,s.lineWidth=Math.max(.6,e*75e-5);for(let S=-2;S<=2;S++){const P=S*m*.12-m*.04;for(const U of[-1,1])s.beginPath(),s.moveTo(P,0),s.quadraticCurveTo(P+m*.1,U*p*.22,P+m*.2,U*p*.7*(1-Math.abs(S)*.12)),s.stroke()}s.restore()}const u=Ve(n,{wrap:!1,anisotropy:4});return u.generateMipmaps=!0,u}function ui(i=4,t="brown",e=512){const n=Ze(e,e),s=n.getContext("2d"),r=s.createImageData(e,e),o={brown:[[88,50,22],[154,98,40],[196,140,62]],orange:[[108,54,18],[190,102,32],[226,152,52]],red:[[88,38,20],[152,62,28],[192,96,42]],ochre:[[112,80,30],[176,132,50],[212,172,78]]},[a,c,u]=o[t]||o.brown;for(let l=0;l<e;l++)for(let h=0;h<e;h++){const f=h/e,d=l/e,g=we(f*5+i,d*5,{octaves:4,seed:i}),v=we(f*22,d*22,{octaves:3,seed:i+7});let m=Jt(a,c,zt(g*1.4-.15));m=Jt(m,u,zt((v-.45)*1.5));const p=Yt(.68,.76,we(f*8+12,d*8+3,{octaves:3,seed:i+13}));m=Jt(m,[48,28,14],p*.7);const _=Math.exp(-Math.pow((f-.5-Math.sin(d*4)*.012)/.011,2)),M=Math.abs((d*9.5+Math.abs(f-.5)*7.5+.2)%1-.5)*2,x=Yt(.86,1,M)*(1-Math.abs(f-.5)*1.1),C=zt(_+x*.6);m=Jt(m,[72,43,22],C*.65);const T=(l*e+h)*4;r.data[T]=m[0],r.data[T+1]=m[1],r.data[T+2]=m[2],r.data[T+3]=255}return s.putImageData(r,0,0),Ve(n,{wrap:!1,anisotropy:4})}const Bo={honey:{center:[116,60,22],mid:[174,102,42],rim:[226,170,92],stem:14995364,rough:.33,clearcoat:.6,skirt:!0},amanita:{center:[182,36,14],mid:[222,68,20],rim:[242,104,30],stem:15853780,rough:.3,clearcoat:.7,skirt:!0},chestnut:{center:[68,40,24],mid:[106,66,38],rim:[148,102,60],stem:14073750,rough:.36,clearcoat:.5,skirt:!1},cream:{center:[162,136,90],mid:[198,176,128],rim:[230,212,168],stem:15589572,rough:.44,clearcoat:.25,skirt:!0},orange:{center:[198,88,22],mid:[232,124,36],rim:[248,166,58],stem:15125912,rough:.33,clearcoat:.55,skirt:!0}};function y1(i){const t=Bo[i]||Bo.honey,e=384,n=192,s=Ze(e,n),r=s.getContext("2d"),o=r.createImageData(e,n);for(let a=0;a<n;a++){const c=1-(a+.5)/n;for(let u=0;u<e;u++){const l=(u+.5)/e,h=we(l*34,c*2.2+3,{octaves:3,seed:31}),f=we(l*8,c*6,{octaves:3,seed:57}),d=ws(l*160,c*14,9);let g;c<.45?g=t.center.map((p,_)=>Le(p,t.mid[_],Yt(0,.45,c))):g=t.mid.map((p,_)=>Le(p,t.rim[_],Yt(.45,.82,c)));const v=.82+.3*f+.14*(h-.5)+.06*(d-.5);g=g.map(p=>zt(p*v,0,255)),c>.86&&(g=g.map(p=>p*.62)),(i==="amanita"||i==="orange")&&(g[0]=Math.min(255,g[0]+12*Yt(.55,.85,c)));const m=(a*e+u)*4;o.data[m]=g[0],o.data[m+1]=g[1],o.data[m+2]=g[2],o.data[m+3]=255}}return r.putImageData(o,0,0),Ve(s,{wrap:!0,anisotropy:8})}let mo=null;function w1(){if(mo)return mo;const i=128,t=256,e=Ze(i,t),n=e.getContext("2d"),s=n.createImageData(i,t);for(let r=0;r<t;r++)for(let o=0;o<i;o++){const a=(o+.5)/i,c=(r+.5)/t,u=we(a*22,c*3,{octaves:3,seed:13}),l=we(a*54+2,c*5,{octaves:2,seed:29}),h=we(a*5,c*5,{octaves:3,seed:53});let f=.76+.25*u+.1*(l-.5)+.08*(h-.5);c>.93&&(f*=.85),c<.06&&(f*=.7);const d=zt(f,0,1)*255,g=(r*i+o)*4;s.data[g]=d,s.data[g+1]=d,s.data[g+2]=d*.96,s.data[g+3]=255}return n.putImageData(s,0,0),mo=Ve(e,{wrap:!0,anisotropy:8}),mo}const sh={},rh={},oh={},ah={},go={};function S1(i){if(go[i])return go[i];const t=Bo[i];return sh[i]=new Se({map:y1(i),roughness:Math.max(.62,t.rough+.26),clearcoat:t.clearcoat*.2,clearcoatRoughness:.4,envMapIntensity:.45,specularIntensity:.32,side:he,sheen:.35,sheenColor:new _t(1,.72,.42)}),rh[i]=new Xt({map:w1(),color:t.stem,roughness:.68,envMapIntensity:.45}),oh[i]=new Xt({color:15392710,roughness:.72,side:he}),ah[i]=new Xt({color:16183007,roughness:.6,envMapIntensity:.45}),go[i]={cap:sh[i],stem:rh[i],skirt:oh[i],warts:ah[i]},go[i]}const gs=[[0,1],[.16,.985],[.36,.938],[.56,.86],[.74,.76],[.88,.65],[.965,.52],[1,.4],[.986,.34],[.94,.3],[.9,.295]];function ka(i){for(let t=0;t<gs.length-1;t++){const[e,n]=gs[t],[s,r]=gs[t+1];if(i>=e&&i<=s)return Le(n,r,(i-e)/Math.max(1e-5,s-e))}return gs[gs.length-1][1]}function b1(i,t,e,n,s,r=1){const c=[],u=[],l=[],h=[.88,.82,.65],f=[.2,.15,.085];for(let g=0;g<132;g++){const v=g/132*Math.PI*2,m=(g+1)/132*Math.PI*2,p=g%2===0,_=c.length/3;for(let x=0;x<=3;x++){const C=x/3,T=Le(i,t,C),b=Le(e,n,Math.pow(C,1.05))+s;for(const E of[v,m]){c.push(Math.cos(E)*T,b,Math.sin(E)*T);let w=p?f:h;const S=(p?.8:1)*(.85+.2*(1-C)+.08*Math.sin(g*1.7+r));!p&&g%6===1&&(w=[.93,.82,.6]),u.push(w[0]*S,w[1]*S,w[2]*S)}}const M=2;for(let x=0;x<3;x++){const C=_+x*M,T=C+1,b=C+M,E=b+1;l.push(C,b,T,T,b,E)}}const d=new pe;return d.setAttribute("position",new qt(c,3)),d.setAttribute("color",new qt(u,3)),d.setIndex(l),d.computeVertexNormals(),d}const vo={};function T1(){return vo.m||(vo.m=new Xt({vertexColors:!0,roughness:.78,metalness:0,side:he,envMapIntensity:.25,emissive:657411,emissiveIntensity:.15})),vo.m}function E1({rng:i=ne(1),height:t=.15,capR:e=.048,capH:n=null,kind:s="honey",leanX:r=null,leanZ:o=null,seed:a=1,skirt:c=null,warts:u=null,capTiltX:l=null,capTiltZ:h=null}={}){const f=S1(s),d=Bo[s],g=n??e*.66,v=r??i.range(-.22,.22)*t,m=o??i.range(-.18,.18)*t,p=new ee;p.name="mushroom-"+s;const _=e*i.range(.15,.19),M=[new y(0,0,0),new y(v*.2,t*.34,m*.2),new y(v*.62,t*.68,m*.62),new y(v,t,m)],x=be(M,_,_,{radial:16,segments:26,rFn:X=>_*(.9+.62*Math.pow(1-X,2.4)+.09*Math.sin(X*5+a*1.3)-.1*Math.pow(X,6))}),C=new rt(x,f.stem);C.castShadow=!0,C.receiveShadow=!0,p.add(C);const T=new y(v,t,m),b=new ee;b.position.copy(T),b.rotation.x=l??i.range(-.16,.2),b.rotation.z=h??i.range(-.16,.16),p.add(b);const E=new ee,w=-.36*g;E.position.y=0,b.add(E);const S=gs.map(([X,k])=>new dt(X*e,k*g+w)),P=new fl(S,64,0,Math.PI*2),U=new rt(P,f.cap);U.castShadow=!0,U.receiveShadow=!1,E.add(U);const D=b1(_*.86,e*.955,.34*g,.08*g,w,a),I=new rt(D,T1());if(E.add(I),c??d.skirt){const k=new Ar(M).getPointAt(.7),tt=new Dn(_*1.15,_*3.35,_*1.5,22,1,!0),j=new rt(tt,f.skirt);j.position.copy(k),j.rotation.set(i.range(-.12,.12),i()*6.28,i.range(-.12,.12)),j.castShadow=!0,p.add(j)}if(u??s==="amanita"){const X=[],tt=new Kt(1,10,6),j=new le,vt=new Ae,Ut=new He;for(let $=0;$<26;$++){const at=Math.sqrt(($+.4)/26)*.88,wt=$*2.39996+a*.7,Z=e*i.range(.055,.12)*(1-.3*at),mt=ka(at)*g+w,At=Math.cos(wt)*at*e,Lt=Math.sin(wt)*at*e,Bt=(ka(Math.max(0,at-.05))-ka(Math.min(1,at+.05)))*g/(.1*e);Ut.set(Math.sin(wt)*.35,0,Math.cos(wt)*Bt+.25,"XYZ"),vt.setFromEuler(Ut),j.compose(new y(At,mt+Z*.22,Lt),vt,new y(Z,Z*.42,Z*i.range(.8,1.15)));const Et=tt.clone();Et.applyMatrix4(j),X.push(Et)}const It=new rt(Cr(X,!1),f.warts);It.castShadow=!1,E.add(It)}return{group:p,stem:C,capPivot:b,capMesh:U,gills:I,top:T,capR:e,capH:g,yOff:w}}function Sl({x:i=0,z:t=0,baseY:e=0,height:n=10,rBottom:s=.38,rTop:r=.13,seed:o=1,leanX:a=0,leanZ:c=0,branchCount:u=5,branchStart:l=.46,branchEnd:h=.9,branchScale:f=1,branchUp:d=.5,barkMat:g,roots:v=0,rootSpread:m=3.2,branchStartHeightAbs:p=null}={}){const _=ne(o*971+13),M=new ee;M.name="tree";const x=[],C=6;_.range(-1,1),_.range(-1,1);for(let D=0;D<=C;D++){const I=D/C;x.push(new y(i+a*Math.pow(I,1.45)+Math.sin(I*2.6+o)*.06*I,e+n*I-(D===0?.15:0),t+c*Math.pow(I,1.45)+Math.cos(I*2.1+o*1.7)*.05*I))}const T=new Ar(x),b=be(x,s,r,{radial:24,segments:34,rFn:D=>{const I=Le(s,r,Math.pow(zt(D),.9)),F=1+.62*Math.pow(Math.max(0,1-D/.055),2.2),B=1+.035*Math.sin(D*n*2.1+o*2.3)+.02*Math.sin(D*53+o);return I*F*B}}),E=new rt(b,g);E.castShadow=!0,E.receiveShadow=!0,M.add(E);const w=[],S=[],P=(D,I,F,B,X,k=!0)=>{const tt=T.getPointAt(zt(D,.02,.98)),j=Math.cos(I),vt=Math.sin(I),Ut=tt.clone().add(new y(j*F,X*F,vt*F)),It=tt.clone().lerp(Ut,.32).add(new y(0,F*.04,0)).add(new y(-vt*F*.06,0,j*F*.06)),$=tt.clone().lerp(Ut,.68).add(new y(j*F*.05,F*.02,vt*F*.05)),wt=be([tt,It,$,Ut],B,Math.max(.02,B*.22),{radial:10,segments:14,rFn:mt=>B*(1-.82*Math.pow(mt,.85))*(1+.18*Math.pow(1-mt,3))}),Z=new rt(wt,g);if(Z.castShadow=!0,Z.receiveShadow=!1,M.add(Z),w.push(Ut.clone()),S.push($.clone()),k)for(const mt of[-1,1]){const At=I+mt*_.range(.45,.8),Lt=F*_.range(.36,.52),Bt=$.clone(),Et=Bt.clone().add(new y(Math.cos(At)*Lt,X*Lt*1.15+Lt*.1,Math.sin(At)*Lt)),Zt=Bt.clone().lerp(Et,.5).add(new y(0,Lt*.07,0)),O=be([Bt,Zt,Et],B*.42,.018,{radial:8,segments:8}),ue=new rt(O,g);ue.castShadow=!0,M.add(ue),w.push(Et.clone())}};for(let D=0;D<u;D++){const I=l+(h-l)*((D+.4*_())/u),F=D*2.39996+_.range(-.35,.35),B=(n*(.2+.08*_())+s*3.5)*f,X=Math.max(.045,s*Le(.24,.1,(I-l)/Math.max(.01,h-l)));P(I,F,B,X,d+_.range(-.05,.12))}const U=T.getPointAt(.985);S.push(U.clone());for(let D=0;D<v;D++){const I=D/v*Math.PI*2+_.range(-.3,.3),F=Math.cos(I),B=Math.sin(I),X=s*m*_.range(.8,1.2),k=new y(i+F*s*.45,e+s*.5,t+B*s*.45),tt=new y(i+F*s*1.25,e+s*.12,t+B*s*1.25),j=new y(i+F*X*.62+-B*_.range(-.3,.3),e-.02,t+B*X*.62+F*_.range(-.3,.3)),vt=new y(i+F*X+-B*_.range(-.5,.5),e-.1,t+B*X+F*_.range(-.5,.5)),Ut=be([k,tt,j,vt],s*.26,s*.035,{radial:10,segments:22,rFn:$=>s*Le(.26,.035,Math.pow($,.8))*(1+.18*Math.sin($*9+I))}),It=new rt(Ut,g);It.castShadow=!0,It.receiveShadow=!0,M.add(It)}return{group:M,tips:w,mids:S,top:U,curve:T}}function br({tips:i=[],mids:t=[],perTip:e=4,spread:n=[1.5,.8,1.5],size:s=[1.4,2.5],seed:r=1,top:o=null,topClusters:a=4}={}){const c=ne(r),u=[],l=(h,f)=>{for(let d=0;d<f;d++){const g=h.clone().add(new y(c.range(-1,1)*n[0],c.range(-1,1)*n[1]*.6+c.range(-.3,.5),c.range(-1,1)*n[2])),v=c.range(s[0],s[1]);u.push({pos:g,rot:[c.range(-.75,.75),c()*Math.PI*2,c.range(-.45,.45)],scale:[v*c.range(.85,1.25),v*c.range(.8,1.15),v],tint:[c.range(.78,1.05),c.range(.82,1.06),c.range(.72,1)]})}};for(const h of i)l(h,e);for(const h of t)l(h,Math.ceil(e*.5));return o&&l(o,a),u}function ko(i,t,{translucency:e=.95,transColor:n=new _t(.6,.9,.22),alphaTest:s=.3}={}){const r=new gi(1,1,1,1),o=new Xt({map:t,alphaTest:s,side:he,roughness:.74,metalness:0,envMapIntensity:.45});hn(o,{wind:"card",windKey:"canopy",translucency:e,transColor:n,key:"canopy"});const a=new Yi(r,o,i.length),c=new Te,u=new _t;return i.forEach((l,h)=>{c.position.copy(l.pos),c.rotation.set(l.rot[0],l.rot[1],l.rot[2]),c.scale.set(l.scale[0],l.scale[1],l.scale[2]),c.updateMatrix(),a.setMatrixAt(h,c.matrix),u.setRGB(l.tint[0],l.tint[1],l.tint[2]),a.setColorAt(h,u)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,a.name="canopy",a}const A1=`
  varying vec2 vUv;
  varying float vSeed;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,C1=`
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uSeed;
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  void main() {
    float across = abs(vUv.x - 0.5) * 2.0;
    float width = exp(-across * across * 3.6) * smoothstep(1.02, 0.72, across);
    // v=1 at the top (canopy), v=0 at the ground end
    float top = smoothstep(1.0, 0.86, vUv.y);
    float bottom = smoothstep(0.0, 0.42, vUv.y);
    float along = top * bottom * (0.55 + 0.45 * vUv.y);
    float streak = 0.72 + 0.28 * sin(vUv.x * (26.0 + uSeed * 9.0) + uTime * 0.12 + uSeed * 7.0) * sin(vUv.x * 41.0 - uSeed * 3.0);
    float dust = 0.86 + 0.14 * sin(vUv.y * 38.0 + uTime * 0.25 + uSeed * 4.0);
    float a = clamp(width * along * streak * dust * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;let bi=null;function R1(){if(bi)return bi;const i=[],t=[],e=[],n=s=>{const r=i.length/3,o=Math.cos(s),a=Math.sin(s),c=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];for(const[u,l]of c)i.push(u*o,l,u*a),t.push(u+.5,l+.5);e.push(r,r+1,r+2,r,r+2,r+3)};return n(0),n(Math.PI/2),bi=new pe,bi.setAttribute("position",new qt(i,3)),bi.setAttribute("uv",new qt(t,2)),bi.setIndex(e),bi}function I0(i,{color:t=16766346,opacity:e=.2,additive:n=!0}={}){const s=new ee;s.name="god-rays";const r=R1(),o=new y(0,1,0),a=new _t(t);for(const c of i){const u=c.dir.clone().normalize(),l=new Oe({uniforms:{uColor:{value:a.clone()},uTime:qn.uTime,uOpacity:{value:(c.opacity??1)*e},uSeed:{value:c.seed??Math.random()*10}},vertexShader:A1,fragmentShader:C1,transparent:!0,depthWrite:!1,depthTest:!0,blending:n?Ts:hi,side:he,fog:!1}),h=new rt(r,l);h.position.copy(c.start).addScaledVector(u,c.length*.5),h.quaternion.setFromUnitVectors(o,u),h.scale.set(c.width,c.length,c.width),h.renderOrder=6,h.frustumCulled=!1,s.add(h)}return s}const P1=`
  uniform float uTime;
  uniform float uViewH;
  uniform float uWorldSize;
  uniform float uFirefly;
  attribute vec4 aSeed; // x: speed, y: phase, z: drift, w: size mult
  varying float vAlpha;
  varying float vWarm;
  void main() {
    vec3 p = position;
    float ph = aSeed.y * 6.2831;
    float sp = aSeed.x;
    p.x += sin(uTime * 0.24 * sp + ph) * aSeed.z + sin(uTime * 0.11 + ph * 2.0) * aSeed.z * 0.5;
    p.y += sin(uTime * 0.33 * sp + ph * 1.7) * aSeed.z * 0.55 + cos(uTime * 0.17 + ph) * aSeed.z * 0.3;
    p.z += cos(uTime * 0.21 * sp + ph * 1.3) * aSeed.z;
    if (uFirefly > 0.5) {
      p.x += sin(uTime * 0.47 * sp + ph * 2.3) * 0.08;
      p.y += sin(uTime * 0.62 * sp + ph * 1.1) * 0.05;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mv.z, 0.02);
    gl_Position = projectionMatrix * mv;
    float px = uWorldSize * aSeed.w * uViewH * projectionMatrix[1][1] * 0.5 / dist;
    gl_PointSize = clamp(px, 1.0, 130.0);
    if (uFirefly > 0.5) {
      // slow pulse with irregular duty cycle
      float pulse = pow(0.5 + 0.5 * sin(uTime * (0.9 + sp * 0.55) + ph * 5.0), 2.6);
      float pulse2 = pow(0.5 + 0.5 * sin(uTime * (0.23 + sp * 0.2) + ph), 2.0);
      vAlpha = clamp(pulse * 0.9 + pulse2 * 0.22 + 0.06, 0.0, 1.0) * smoothstep(0.03, 0.14, dist);
      vWarm = 0.5 + 0.5 * sin(ph);
    } else {
      float nearFade = smoothstep(0.025, 0.14, dist);
      float farFade = 1.0 - smoothstep(1.6, 5.5, dist);
      vAlpha = nearFade * farFade * (0.55 + 0.45 * sin(uTime * 0.7 * sp + ph * 3.0));
      vWarm = 0.5;
    }
  }
`,L1=`
  precision highp float;
  uniform vec3 uColor;
  uniform vec3 uColor2;
  uniform float uOpacity;
  uniform float uFirefly;
  varying float vAlpha;
  varying float vWarm;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float r = length(q) * 2.0;
    if (r > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - r), 2.4);
    float core = smoothstep(0.42, 0.0, r);
    vec3 col = mix(uColor, uColor2, vWarm);
    float a;
    if (uFirefly > 0.5) {
      a = (core * 1.25 + glow * 0.6) * vAlpha * uOpacity;
      col = col * (1.4 + core * 2.4);
    } else {
      a = glow * vAlpha * uOpacity;
      col = col * (0.9 + core * 0.8);
    }
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function mr({count:i=260,area:t={x0:-1.6,x1:1.6,y0:.03,y1:1.2,z0:-1.4,z1:1.8},color:e=16773320,color2:n=16769696,worldSize:s=.0032,opacity:r=.55,firefly:o=!1,seed:a=1,drift:c=.22,sizeVar:u=[.45,1.35]}={}){const l=ne(a),h=new Float32Array(i*3),f=new Float32Array(i*4);for(let p=0;p<i;p++)h[p*3]=l.range(t.x0,t.x1),h[p*3+1]=l.range(t.y0,t.y1),h[p*3+2]=l.range(t.z0,t.z1),f[p*4]=o?l.range(.7,1.7):l.range(.4,1.5),f[p*4+1]=l(),f[p*4+2]=o?l.range(.1,.35):c*l.range(.3,1),f[p*4+3]=l.range(u[0],u[1]);const d=new pe;d.setAttribute("position",new ze(h,3)),d.setAttribute("aSeed",new ze(f,4));const g=new Oe({uniforms:{uTime:qn.uTime,uViewH:{value:900},uWorldSize:{value:s},uFirefly:{value:o?1:0},uColor:{value:new _t(e)},uColor2:{value:new _t(n)},uOpacity:{value:r}},vertexShader:P1,fragmentShader:L1,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ts,fog:!1}),v=new lx(d,g);v.frustumCulled=!1,v.renderOrder=5,v.name=o?"fireflies":"motes";const m=new dt;return v.onBeforeRender=p=>{p.getDrawingBufferSize(m),g.uniforms.uViewH.value=m.y},v}function D1({radius:i=.115,spokes:t=17,rings:e=10,seed:n=1,dewCount:s=150,hubR:r=.006,lineOpacity:o=.54}={}){const a=ne(n),c=new ee;c.name="spider-web";const u=[],l=[];for(let x=0;x<t;x++)u.push(x/t*Math.PI*2+a.range(-.1,.1)),l.push(i*a.range(.82,1.08));const h=(x,C)=>.014*Math.sin(x/i*Math.PI*1.6+C*2)*(.35+.65*x/i),f=(x,C)=>{const T=Le(r,l[x],C),b=u[x]+C*.07*Math.sin(x*2.3);return new y(Math.cos(b)*T,Math.sin(b)*T,h(T,b)+.004*Math.sin(x*1.7+C*5))},d=[],g=(x,C)=>{d.push(x.x,x.y,x.z,C.x,C.y,C.z)};for(let x=0;x<t;x++)for(let T=0;T<4;T++){const b=f(x,T/4),E=f(x,(T+1)/4),w=b.clone().lerp(E,.5);w.z-=.0025*Math.sin(T/4*Math.PI),g(b,w),g(w,E)}const v=[];for(let x=1;x<=e;x++)v.push(Math.pow(x/e,1.18));for(let x=0;x<e;x++){const C=v[x],T=x+1<e?v[x+1]:null;for(let b=0;b<t;b++){const E=(b+1)%t,w=f(b,C),S=f(E,T!==null?T:C),P=4;let U=w;for(let D=1;D<=P;D++){const I=D/P,F=w.clone().lerp(S,I),B=.09*C*Math.sin(Math.PI*I);F.addScaledVector(F.clone().setZ(0).normalize(),-B),F.z-=.004*Math.sin(Math.PI*I)*(.4+.6*C),g(U,F),U=F}}}const m=[];for(let x=0;x<26;x++){const C=x*.55,T=r*(1-x/30);m.push(new y(Math.cos(C)*T,Math.sin(C)*T,.003*Math.sin(x*.6)))}for(let x=0;x<m.length-1;x++)g(m[x],m[x+1]);for(let x=0;x<t;x+=3){const C=f(x,1),T=new y(C.x,C.y,C.z).normalize();g(C,C.clone().addScaledVector(T,i*a.range(.18,.35)).add(new y(0,-i*.08,0)))}const p=new pe;p.setAttribute("position",new qt(d,3));const _=new Yo({color:14477816,transparent:!0,opacity:o,depthWrite:!1,blending:hi}),M=new Mr(p,_);if(M.renderOrder=4,c.add(M),s>0){const x=new Kt(1,10,7),C=new Se({color:14478591,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.4,transparent:!0,opacity:.82,depthWrite:!1,specularIntensity:1,ior:1.33,sheen:1,sheenColor:new _t(14084351),sheenRoughness:.18,emissive:new _t(1450547),emissiveIntensity:.6}),T=new Yi(x,C,s),b=new Te;for(let E=0;E<s;E++){const w=a.int(0,t-1),S=(w+1)%t,P=a.int(0,e-2),U=v[P],D=v[P+1],I=f(w,U),F=f(S,D),B=a(),X=.09*U*Math.sin(Math.PI*B),k=I.clone().lerp(F,B).addScaledVector(I.clone().lerp(F,B).setZ(0).normalize(),-X);k.z-=.004*Math.sin(Math.PI*B)*(.4+.6*U)+4e-4;const tt=a()<.05,j=tt?a.range(.0016,.0024):a.range(5e-4,.00125);b.position.copy(k);const vt=F.clone().sub(I).normalize();b.rotation.set(0,0,Math.atan2(vt.y,vt.x)),b.scale.set(j*(tt?1.25:1.05),j*.86,j),b.updateMatrix(),T.setMatrixAt(E,b.matrix)}T.instanceMatrix.needsUpdate=!0,T.renderOrder=5,c.add(T)}return{group:c,lines:M}}const ch=new le,lh=new Ae,I1=new He,U1=new y;function Ti(i,t=[0,0,0],e=[0,0,0],n=[1,1,1]){lh.setFromEuler(I1.set(e[0],e[1],e[2],"XYZ")),ch.compose(U1.set(t[0],t[1],t[2]),lh,new y(n[0],n[1],n[2]));const s=i.clone();return s.applyMatrix4(ch),s}function Go(i){const t=Cr(i,!1);if(!t)throw new Error("mergeGeometries failed");return t}function U0(i,t,e=new y(0,1,0)){const n=t.clone().normalize(),s=new y().crossVectors(n,e).normalize(),r=new y().crossVectors(s,n).normalize(),o=new le().makeBasis(s,n,r);i.quaternion.setFromRotationMatrix(o)}function xo(i,t,e=new y(0,1,0)){const n=t.clone().normalize(),s=new y().crossVectors(e,n).normalize(),r=new y().crossVectors(n,s).normalize(),o=new le().makeBasis(s,r,n);i.quaternion.setFromRotationMatrix(o)}function N0(i=1){const t=new ee;t.name="ladybug";const e=new Se({color:12719883,roughness:.24,clearcoat:1,clearcoatRoughness:.12,metalness:0,envMapIntensity:1.15,sheen:.25,sheenColor:new _t(1,.4,.2)}),n=new Se({color:460294,roughness:.3,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:.9}),s=new Xt({color:16052194,roughness:.4}),r=new rt(new Kt(1,32,20,0,Math.PI*2,0,Math.PI*.52),e);r.scale.set(.00305,.00275,.00385),r.position.set(0,25e-5,-55e-5),r.castShadow=!0,t.add(r);const o=new rt(new Bs(17e-5,28e-5,.0056),n);o.position.set(0,.00308,-65e-5),t.add(o);const a=new Kt(1,16,10),c=new y(0,25e-5,-55e-5),u=.00305,l=.00275,h=.00385,f=(M,x)=>{const C=Math.sin(x),T=Math.cos(x);return new y(Math.sin(M)*C*u,c.y+T*l,c.z+Math.cos(M)*C*h)},d=[[0,.46,78e-5,9e-4],[.78,.82,7e-4,84e-5],[-.78,.82,7e-4,84e-5],[1.35,1.08,62e-5,78e-5],[-1.35,1.08,62e-5,78e-5],[2.18,.9,66e-5,8e-4],[-2.18,.9,66e-5,8e-4],[Math.PI,1.18,6e-4,74e-5]];for(const[M,x,C,T]of d){const b=f(M,x),E=new y(b.x/(u*u),(b.y-c.y)/(l*l),(b.z-c.z)/(h*h)).normalize(),w=new rt(a,n);w.position.copy(b).addScaledVector(E,8e-5),w.quaternion.setFromUnitVectors(new y(0,1,0),E),w.scale.set(C,24e-5,T),t.add(w)}const g=new rt(new Kt(1,20,12),n);g.scale.set(.00235,.00135,.00165),g.position.set(0,55e-5,.0026),t.add(g);const v=new Kt(1,10,8);for(const M of[-1,1]){const x=new rt(v,s);x.scale.set(62e-5,28e-5,42e-5),x.position.set(M*.00145,.00128,.00305),x.rotation.y=M*.5,t.add(x)}const m=new rt(new Kt(1,18,12),n);m.scale.set(.00135,.00105,.00105),m.position.set(0,4e-4,.004),t.add(m);const p=[];for(const M of[-1,1]){p.push(be([new y(M*65e-5,85e-5,.0047),new y(M*.00135,.0011,.0056),new y(M*.0019,75e-5,.0063)],8e-5,6e-5,{radial:5,segments:7}));for(let x=0;x<3;x++){const C=.0018-x*.0015;p.push(be([new y(M*.0019,1e-4,C),new y(M*.0033,4e-4,C+5e-4),new y(M*.0037,-2e-4,C+(x-1)*5e-4)],14e-5,6e-5,{radial:5,segments:6}))}}const _=new rt(Go(p),n);return t.add(_),t.scale.setScalar(i),{group:t,dome:r}}function N1(i=3){const t=ne(i),e=new ee;e.name="aphids";const n=new Kt(1,14,10),s=new Kt(1,8,6),r=[11127146,12178044,9417048,13162637,10468962],o=[];for(let a=0;a<6;a++){const c=new ee,u=new Se({color:r[a%r.length],roughness:.28,clearcoat:.7,clearcoatRoughness:.25,transmission:.25,thickness:.002,ior:1.38,transparent:!0,opacity:.94}),l=new rt(n,u),h=t.range(55e-5,82e-5);l.scale.set(h,h*.82,h*1.62),l.position.y=h*.62,c.add(l);const f=new Xt({color:6254389,roughness:.5}),d=new Dn(12e-6,22e-6,h*1.1,4);for(const m of[-1,1])for(let p=0;p<3;p++){const _=new rt(d,f);_.position.set(m*h*.7,h*.1,(p-1)*h*.75),_.rotation.z=m*.9,c.add(_)}for(const m of[-1,1]){const p=new rt(s,new Se({color:1907728,roughness:.1}));p.scale.setScalar(h*.16),p.position.set(m*h*.38,h*.92,h*1.22),c.add(p)}const g=new Dn(8e-6,15e-6,h*1.3,4);for(const m of[-1,1]){const p=new rt(g,f);p.position.set(m*h*.35,h*1.25,h*1.85),p.rotation.set(.8,0,m*-.45),c.add(p)}const v=new Dn(3e-5,45e-6,h*.55,5);for(const m of[-1,1]){const p=new rt(v,f);p.position.set(m*h*.48,h*.82,-h*.95),p.rotation.x=-.8,p.rotation.z=m*-.4,c.add(p)}c.userData={phase:t()*6.28,rot:t.range(-.8,.8)},o.push(c),e.add(c)}return{group:e,aphids:o}}function F1(i=1){const t=new ee;t.name="ant";const e=new Se({color:5907472,roughness:.3,clearcoat:.9,clearcoatRoughness:.2,metalness:0,envMapIntensity:1.1,sheen:.3,sheenColor:new _t(.6,.25,.1)}),n=new Se({color:591365,roughness:.15,clearcoat:1,envMapIntensity:1.2}),s=[];s.push(Ti(new Kt(1,20,14),[0,.00125,-.00175],[.26,0,0],[.00115,.00102,.00195])),s.push(Ti(new Kt(1,10,8),[0,.001,-2e-4],[0,0,0],[28e-5,34e-5,46e-5])),s.push(Ti(new Kt(1,18,12),[0,.00135,.0012],[.1,0,0],[74e-5,82e-5,.00145])),s.push(Ti(new Kt(1,10,8),[0,.0012,.00235],[0,0,0],[38e-5,38e-5,4e-4])),s.push(Ti(new Kt(1,20,14),[0,.00128,.00325],[.22,0,0],[92e-5,86e-5,.001])),s.push(Ti(new Ds(25e-5,65e-5,6),[-36e-5,95e-5,.0042],[Math.PI*.52,0,-.35],[1,1,.75])),s.push(Ti(new Ds(25e-5,65e-5,6),[36e-5,95e-5,.0042],[Math.PI*.52,0,.35],[1,1,.75]));for(const o of[-1,1]){s.push(be([new y(o*48e-5,.00152,.00385),new y(o*.00115,.00235,.00455),new y(o*.00155,.0026,.0054),new y(o*.00195,.0021,.0067)],95e-6,6e-5,{radial:5,segments:12}));const a=[{z:.002,reach:.0026,fwd:.0014,lift:9e-4},{z:.0011,reach:.0029,fwd:1e-4,lift:95e-5},{z:35e-5,reach:.0027,fwd:-.0016,lift:9e-4}];for(const c of a)s.push(be([new y(o*45e-5,.00105,c.z),new y(o*.00135,.00155+c.lift*.2,c.z+c.fwd*.25),new y(o*c.reach,55e-5,c.z+c.fwd*.55),new y(o*(c.reach+7e-4),4e-5,c.z+c.fwd)],145e-6,7e-5,{radial:5,segments:14}))}const r=new rt(Go(s),e);r.castShadow=!0,r.receiveShadow=!0,t.add(r);for(const o of[-1,1]){const a=new rt(new Kt(27e-5,10,8),n);a.position.set(o*66e-5,.00152,.00365),t.add(a)}return t.scale.setScalar(i),{group:t,mesh:r}}function z1(){const i=Ze(64,128),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128),n=["#1b130b","#d89a2a","#f0b53a","#23170c","#e0a02e","#f4c04a","#1f150c","#e8ab33","#1c130b"];n.forEach((r,o)=>{e.addColorStop(o/(n.length-1),r)}),t.fillStyle=e,t.fillRect(0,0,64,128);const s=ne(77);for(let r=0;r<900;r++){const o=s()*64,a=s()*128,c=s()>.5?255:0;t.fillStyle=`rgba(${c===255?255:40},${c===255?205:25},${c===255?110:10},${s()*.25})`,t.fillRect(o,a,1.3,2.6)}return Ve(i,{wrap:!1})}function uh(){const i=new ee;i.name="bee";const t=z1(),e=new Se({map:t,roughness:.62,sheen:1,sheenColor:new _t(1,.78,.38),sheenRoughness:.5,clearcoat:.12}),n=new Se({color:1511434,roughness:.3,clearcoat:.6}),s=new Se({color:12089890,roughness:.55,sheen:.9,sheenColor:new _t(16761946),sheenRoughness:.45}),r=new rt(new Kt(1,28,20),e);r.scale.set(.0037,.0035,.005),r.rotation.x=Math.PI/2,r.position.set(0,0,-.0012),r.castShadow=!0,i.add(r);const o=new rt(new Kt(1,22,16),s);o.scale.set(.0039,.0038,.0037),o.position.set(0,4e-4,.0043),o.castShadow=!0,i.add(o);const a=new rt(new Kt(1,20,14),n);a.scale.set(.003,.0033,.0027),a.position.set(0,2e-4,.0081),i.add(a);const c=new Se({color:788743,roughness:.08,clearcoat:1});for(const b of[-1,1]){const E=new rt(new Kt(1,14,10),c);E.scale.set(85e-5,.00155,.00125),E.position.set(b*.00225,55e-5,.0085),E.rotation.y=b*.35,i.add(E)}const u=[];for(const b of[-1,1])u.push(be([new y(b*.001,.0014,.0098),new y(b*.0017,.0031,.0122),new y(b*.0022,.0028,.0142),new y(b*.0025,.0016,.015)],2e-4,1e-4,{radial:5,segments:10}));i.add(new rt(Go(u),n));const l=[];for(const b of[-1,1]){const E=[{z:.0055,out:.0035,dy:-.005,fz:.0025},{z:.0042,out:.0042,dy:-.0062,fz:5e-4},{z:.0028,out:.004,dy:-.0068,fz:-.003}];for(const w of E)l.push(be([new y(b*.0022,-.0018,w.z),new y(b*w.out,-.0015,w.z+w.fz*.3),new y(b*(w.out+.0012),w.dy,w.z+w.fz*.8),new y(b*(w.out+6e-4),w.dy-3e-4,w.z+w.fz)],24e-5,1e-4,{radial:5,segments:10}))}i.add(new rt(Go(l),n));const h=new Fo;h.moveTo(0,0),h.bezierCurveTo(.0055,.0035,.0145,.0038,.017,8e-4),h.bezierCurveTo(.0178,-.0018,.013,-.0042,.006,-.0032),h.bezierCurveTo(.003,-.0026,8e-4,-.0012,0,0);const f=new Jo(h,10);f.computeBoundingBox();const d=f.boundingBox,g=f.attributes.position,v=f.attributes.uv;for(let b=0;b<g.count;b++)v.setXY(b,(g.getX(b)-d.min.x)/(d.max.x-d.min.x),(g.getY(b)-d.min.y)/(d.max.y-d.min.y));const m=new Se({color:14479359,roughness:.06,metalness:0,transparent:!0,opacity:.34,side:he,depthWrite:!1,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.05,iridescence:.8,iridescenceIOR:1.3,iridescenceThicknessRange:[120,420]}),p=[],_=[[5e-4,0],[.006,.0012],[.013,.0012],[.0162,5e-4]],M=[[.001,-4e-4],[.0055,-.0014],[.011,-.002],[.0145,-.0012]];for(const b of[_,M]){const E=new pe().setFromPoints(b.map(([w,S])=>new y(w,S,3e-5)));p.push(E)}const x=new Yo({color:5652510,transparent:!0,opacity:.55}),C=[];for(const b of[1,-1]){const E=new ee;E.position.set(b*.0022,.0036,.0048);const w=new rt(f,m);w.scale.x=b,w.renderOrder=3,E.add(w);const S=new Mr(p[0].clone(),x),P=new Mr(p[1].clone(),x);S.scale.x=b,P.scale.x=b,E.add(S,P),E.userData.side=b,i.add(E),C.push(E)}return{group:i,wings:C,update:(b,E=70,w=.62,S=.22)=>{for(const P of C){const U=P.userData.side;P.rotation.z=U*(S+Math.sin(b*E)*w),P.rotation.x=-.18+Math.sin(b*E*.5)*.06}}}}function O1(i="monarch"){const e=Ze(256,256),n=e.getContext("2d"),s=10,r=256*.5;if(i==="monarch"){const o=n.createLinearGradient(0,0,256,256);o.addColorStop(0,"#f08c1e"),o.addColorStop(.45,"#ffb43a"),o.addColorStop(1,"#f6c85a"),n.fillStyle=o,n.fillRect(0,0,256,256),n.strokeStyle="rgba(22,15,10,0.92)";for(let c=0;c<14;c++){const u=-1.1+c/13*2.2;n.lineWidth=4.5+c%3*1.1,n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+256*.35,r+Math.sin(u)*256*.3,s+Math.cos(u)*256*.86,r+Math.sin(u)*256*.78),n.stroke()}n.strokeStyle="#120c08",n.lineWidth=26,n.strokeRect(0,0,256,256),n.lineWidth=9,n.beginPath(),n.moveTo(s,r),n.lineTo(256,r),n.stroke(),n.fillStyle="rgba(255,245,224,0.92)";const a=ne(11);for(let c=0;c<34;c++){a()>.5;const u=a()*256;n.beginPath(),n.arc(a()<.5?u:a()>.5?242:14,a()>.5?a()>.5?240:16:u,a.range(2.5,5),0,Math.PI*2),n.fill()}}else{const o=n.createLinearGradient(0,0,256,256);o.addColorStop(0,"#1f5bd0"),o.addColorStop(.4,"#3a8cf0"),o.addColorStop(.75,"#63c2ff"),o.addColorStop(1,"#2a63c8"),n.fillStyle=o,n.fillRect(0,0,256,256),n.strokeStyle="rgba(10,16,34,0.9)";for(let u=0;u<12;u++){const l=-1.1+u/11*2.2;n.lineWidth=3.2,n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+256*.35,r+Math.sin(l)*256*.3,s+Math.cos(l)*256*.86,r+Math.sin(l)*256*.78),n.stroke()}const a=n.createLinearGradient(256,0,0,0);a.addColorStop(0,"rgba(150,220,255,0.4)"),a.addColorStop(.45,"rgba(130,190,255,0.05)"),a.addColorStop(1,"rgba(8,10,20,0.85)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.strokeStyle="#0b0d16",n.lineWidth=28,n.strokeRect(0,0,256,256),n.fillStyle="rgba(225,238,255,0.85)";const c=ne(19);for(let u=0;u<20;u++){const h=16+c()*224,f=c()>.5?16:240;n.beginPath(),n.arc(h,f,c.range(2,4),0,Math.PI*2),n.fill()}}return Ve(e,{wrap:!1})}function Bc(i="monarch",t=1){const e=new ee;e.name="butterfly-"+i;const n=O1(i),s=new Se({map:n,roughness:.52,metalness:0,side:he,transparent:!1,sheen:.6,sheenColor:new _t(1,.75,.4),sheenRoughness:.5,envMapIntensity:.7,iridescence:i==="morpho"?.5:0}),r=new Fo;r.moveTo(.004,.012),r.bezierCurveTo(.02,.026,.048,.042,.064,.034),r.bezierCurveTo(.076,.027,.07,.012,.052,.001),r.bezierCurveTo(.037,-.006,.018,-.004,.006,0),r.lineTo(.004,.012);const o=new Fo;o.moveTo(.005,.002),o.bezierCurveTo(.024,-.003,.048,-.004,.058,-.018),o.bezierCurveTo(.062,-.032,.046,-.043,.03,-.038),o.bezierCurveTo(.017,-.033,.008,-.016,.004,-.004),o.lineTo(.005,.002);const a=m=>{const p=new Jo(m,14);p.computeBoundingBox();const _=p.boundingBox,M=p.attributes.position,x=p.attributes.uv;for(let C=0;C<M.count;C++)x.setXY(C,(M.getX(C)-_.min.x)/(_.max.x-_.min.x),(M.getY(C)-_.min.y)/(_.max.y-_.min.y));return p},c=a(r),u=a(o),l=[];for(const m of[1,-1]){const p=new ee;p.position.set(m*.0035,.008,0);const _=new rt(c,s);_.scale.x=m,_.castShadow=!0;const M=new rt(u,s);M.scale.x=m,M.castShadow=!0,p.add(_,M),p.userData.side=m,e.add(p),l.push(p)}const h=new Se({color:1708557,roughness:.45,sheen:.8,sheenColor:new _t(.6,.45,.3)}),f=new rt(new Kt(1,16,12),h);f.scale.set(.0045,.024,.0048),f.position.set(0,.002,0),e.add(f);const d=new rt(new Kt(.0062,14,10),h);d.position.set(0,.027,0),e.add(d);const g=new Xt({color:1182985,roughness:.5});for(const m of[-1,1]){const p=be([new y(m*.002,.03,.002),new y(m*.008,.045,.008),new y(m*.016,.054,.012),new y(m*.023,.058,.014)],55e-5,4e-4,{radial:5,segments:10});e.add(new rt(p,g));const _=new rt(new Kt(.0011,8,6),g);_.scale.set(1,1.7,.9),_.position.set(m*.0235,.0585,.014),e.add(_)}return e.scale.setScalar(t),{group:e,wings:l,update:(m,p=11,_=.92)=>{const M=Math.sin(m*p)*_+.12;for(const x of l)x.rotation.y=-x.userData.side*M}}}function B1(){const i=Ze(128,256),t=i.getContext("2d"),e=t.createImageData(128,256);for(let n=0;n<256;n++)for(let s=0;s<128;s++){const r=s/128,o=n/256,a=.5+.5*Math.sin(o*86+Math.sin(r*Math.PI*2)*2.2+we(r*3,o*12,{octaves:3,seed:5})*5),c=we(r*8,o*30,{octaves:3,seed:9}),u=[188,142,82],l=[72,42,22],h=[232,204,148];let f=u.map((g,v)=>g+(h[v]-g)*zt(c*.9)+(l[v]-g)*Math.pow(a,3)*.85);const d=(n*128+s)*4;e.data[d]=f[0],e.data[d+1]=f[1],e.data[d+2]=f[2],e.data[d+3]=255}return t.putImageData(e,0,0),Ve(i,{wrap:!0})}function k1(i=1){const t=new ee;t.name="snail";const e=new Se({map:B1(),roughness:.26,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1,color:16777215,sheen:.25,sheenColor:new _t(1,.85,.62)}),n=[],s=4.4,r=64;for(let m=0;m<=r;m++){const p=m/r,_=p*s*Math.PI*2,M=25e-5+.0145*Math.exp(.27*(_-s*Math.PI*2));n.push(new y(Math.cos(_)*M,Math.sin(_)*M,.002*p))}const o=be(n,5e-4,.0085,{radial:14,segments:160,rFn:m=>5e-4+.0092*Math.pow(m,.72)*(1-.22*Math.pow(Math.max(0,m-.9)/.1,2))}),a=new rt(o,e);a.position.set(-.006,.029,0),a.castShadow=!0,t.add(a);const c=n[n.length-1],u=new rt(new pl(.0075,.0018,10,22),e);u.position.copy(a.position).add(c),u.rotation.y=.1,t.add(u);const l=new Se({color:12820588,roughness:.32,clearcoat:.65,clearcoatRoughness:.3,sheen:.35,sheenColor:new _t(1,.9,.7),transmission:.08,thickness:.004}),h=new rt(new Kt(1,28,18),l);h.scale.set(.034,.008,.0135),h.position.set(.004,.008,0),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const f=new rt(new Kt(1,20,14),l);f.scale.set(.012,.012,.0105),f.position.set(.032,.014,0),t.add(f);const d=new rt(new Kt(1,18,12),l);d.scale.set(.019,.012,.011),d.position.set(.022,.016,0),t.add(d);const g=new Se({color:12162659,roughness:.36,clearcoat:.5}),v=new Se({color:2759955,roughness:.1,clearcoat:1});for(const m of[-1,1]){const p=be([new y(.038,.019,m*.0045),new y(.043,.03,m*.007),new y(.047,.04,m*.0095)],.0017,.0011,{radial:7,segments:12});t.add(new rt(p,g));const _=new rt(new Kt(.0019,10,8),v);_.position.set(.047,.0405,m*.0095),t.add(_);const M=be([new y(.039,.012,m*.005),new y(.046,.008,m*.008),new y(.05,.0065,m*.0095)],.0013,8e-4,{radial:6,segments:8});t.add(new rt(M,g))}return t.scale.setScalar(i),{group:t,shell:a}}function bl(i,t,e){if(i.scene.environment=e||null,i.scene.environmentIntensity=t.envIntensity??1,i.scene.fog||(i.scene.fog=new ll(t.fogColor,t.fogDensity??.03)),i.scene.fog.color.set(t.fogColor),i.scene.fog.density=t.fogDensity??.03,i.sky&&(o1(i.sky,t),i.sky.visible=t.showSky!==!1),i.sun){i.sun.color.set(t.sunColor),i.sun.intensity=t.sunIntensity;const n=i.sunDist??8;i.sun.position.copy(t.sunDir).multiplyScalar(n).add(i.sunTarget),i.sun.target.position.copy(i.sunTarget),i.sun.target.updateMatrixWorld(),i.sun.castShadow=t.shadows!==!1&&i.sun.castShadow}i.hemi&&(i.hemi.color.set(t.hemiSky),i.hemi.groundColor.set(t.hemiGround),i.hemi.intensity=t.hemiIntensity),i.fill&&(i.fill.color.set(t.fillColor||16773341),i.fill.intensity=t.fillIntensity??0,t.fillDir&&(i.fill.position.copy(t.fillDir).multiplyScalar(5).add(i.sunTarget),i.fill.target.position.copy(i.sunTarget),i.fill.target.updateMatrixWorld()))}function _o(i,t,e,n=null){const s=o=>o[e];if(t<=i[0].t)return s(i[0]);const r=i[i.length-1];if(t>=r.t)return s(r);for(let o=0;o<i.length-1;o++){const a=i[o],c=i[o+1];if(t>=a.t&&t<=c.t){const u=kl.smoothstep(t,a.t,c.t),l=s(a),h=s(c);return l===void 0||h===void 0?l:typeof l=="number"?kl.lerp(l,h,u):l.clone().lerp(h,u)}}return s(r)}function G1(i,t,e,n){e.copy(_o(i,t,"pos")),n.copy(_o(i,t,"target"));const s=_o(i,t,"fov"),r=_o(i,t,"aperture");return{fov:s,aperture:r}}const V1=[[1.04,1.58],[.82,1.2],[.57,.86],[.42,.42],[.38,.06],[.45,-.19]],oi={x:-.004,z:.07,r:.33},Ga={x:.45,z:-.13,r:.34};function H1(i,t,e){let n=1e9;for(let s=0;s<e.length-1;s++){const[r,o]=e[s],[a,c]=e[s+1],u=a-r,l=c-o,h=zt(((i-r)*u+(t-o)*l)/(u*u+l*l),0,1);n=Math.min(n,Math.hypot(i-(r+u*h),t-(o+l*h)))}return n}function Co(i,t,e=.118){return H1(i,t,V1)<e}function W1(i,t){if(t>-.16||t<-8.6)return!1;const e=zt((-t-.16)/8.44,0,1),n=-.16-.4*e,s=.25+.74*Math.pow(e,.82),r=.055*Math.sin(t*5.3+i*3.1)+.035*Math.sin(t*11.7-i*6.3);return Math.abs(i-n)<s+r}function hh(i,t){return!!(Math.hypot(i-oi.x,t-oi.z)<oi.r||Math.hypot(i-Ga.x,t-Ga.z)<Ga.r||Co(i,t,.125)||W1(i,t))}function X1(i,t){const e=new Er;e.name="field-scene";const n=new qe(52,16/9,.008,220);n.position.set(.04,.2,.26);const s=Qo(t,150);e.add(s);const r=new y(.15,.04,.18),o=new Is(16777215,3.2);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:.5,far:22}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-5e-4,o.shadow.normalBias=.0022,o.shadow.radius=2,o.target.position.copy(r),e.add(o,o.target);const a=new Is(14674687,.5);a.target.position.copy(r),e.add(a,a.target);const c=new gl(12441599,5201708,.95);e.add(c);const u=wl("field",33,1024);u.map.repeat.set(6,6),u.normalMap.repeat.set(6,6);const l=new rt(new gi(60,60),new Xt({map:u.map,normalMap:u.normalMap,normalScale:new dt(1.5,1.5),roughness:.94,color:11056783}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,e.add(l);const h=zo({seed:711,nearCount:7600,farCount:5600,nearRadius:3.8,farRadius:12.5,height:[.24,.62],width:[.003,.0076],exclude:hh,dryChance:.09,castShadow:!0});e.add(h.group);const f=zo({seed:219,nearCount:1350,farCount:0,nearRadius:2.4,height:[.04,.155],width:[.002,.0052],exclude:(q,ot)=>Math.hypot(q+.012,ot)<.085||Co(q,ot,.07),dryChance:.07,castShadow:!1});e.add(f.group);const d=R0({count:90,area:{x0:-2.6,x1:2.6,z0:-2.4,z1:2.2},seed:44,textures:[ui(3,"brown"),ui(5,"orange"),ui(7,"ochre")],exclude:(q,ot)=>Co(q,ot,.055)&&Math.hypot(q-oi.x,ot-oi.z)<.16});e.add(d);const g=new rt(C0(),new Xt({map:ui(12,"ochre"),roughness:.8,metalness:0,side:he,vertexColors:!0,envMapIntensity:.4}));g.position.set(.5,.0015,.86),g.rotation.set(.012,-.72,-.018),g.scale.set(3.1,1.08,2.3),g.receiveShadow=!0,e.add(g);const v=new rt(new Ko(.036,3),new Xt({color:7827551,roughness:.86}));v.scale.set(1.15,.52,.9),v.position.set(.172,.011,-.028),v.rotation.y=.7,v.receiveShadow=!0,v.castShadow=!0,e.add(v);const m=D0({mounds:[{x:.168,z:-.024,r:.04,h:.026}],count:230,seed:61,sporeCount:8,sporeSize:[.011,.017],sizeRange:[.005,.0095]});e.add(m);const p=S0(),_=ne(505),M=[{x:-.012,z:0,h:.142,leaf:.049,hero:!0},{x:-.092,z:.03,h:.108,leaf:.036},{x:.078,z:.045,h:.122,leaf:.039},{x:.024,z:-.098,h:.104,leaf:.035},{x:-.112,z:-.09,h:.086,leaf:.033},{x:.148,z:-.092,h:.096,leaf:.034},{x:.03,z:.108,h:.072,leaf:.03},{x:-.162,z:.11,h:.066,leaf:.028}],x=[];for(const q of M){const ot=eh({rng:_,leafSize:q.leaf,height:q.h,leanX:_.range(-.02,.02),leanZ:_.range(-.02,.02),tilt:q.hero?1.12:1.16+_.range(-.08,.08),assets:p});if(ot.group.position.set(q.x,0,q.z),ot.group.rotation.y=_()*6.28,q.hero){const it=ot.hub.children[0];ot.hub.rotation.y=-.14-it.rotation.y}ot.leaflets.forEach(it=>{it.receiveShadow=!1}),e.add(ot.group),x.push({...ot,spec:q})}let C=0;for(;x.length<22&&C++<400;){const q=_()*6.28,ot=.3+Math.sqrt(_())*2.5,it=Math.cos(q)*ot,pt=Math.sin(q)*ot*.8-.2;if(Co(it,pt,.08)||x.some(bt=>Math.hypot(bt.group.position.x-it,bt.group.position.z-pt)<.19))continue;const ft=eh({rng:_,leafSize:_.range(.027,.042),height:_.range(.065,.135),leanX:_.range(-.025,.025),leanZ:_.range(-.025,.025),assets:p});ft.group.position.set(it,0,pt),ft.group.rotation.y=_()*6.28,ft.leaflets.forEach(bt=>{bt.receiveShadow=!1,bt.castShadow=!1}),e.add(ft.group),x.push({...ft,spec:{x:it,z:pt}})}e.updateMatrixWorld(!0);const T=vl({thickness:.004,ior:1.333,envMapIntensity:1.55}),b=new Kt(1,30,20),E=new Kt(1,14,10),w=new y(0,1,0),S=(q,ot,it)=>{const pt=q.userData.leafScale||1,ft=(Q,xt)=>q.localToWorld(d1(Q,xt).multiplyScalar(pt)),bt=ft(ot,it),N=ft(ot+.1,it).sub(ft(ot-.1,it)),ut=ft(ot,it+.06).sub(ft(ot,it-.06)),W=new y().crossVectors(ut,N).normalize();return W.y<0&&W.negate(),{p:bt,n:W,fwd:ut.clone().normalize()}},P=ne(808),U=x[0].leaflets,D=[[U[0],.22,.46,.0032],[U[0],-.25,.67,.0022],[U[0],.05,.2,.0015],[U[1],-.22,.5,.0024],[U[1],.24,.7,.0016],[U[2],.25,.45,.002],[U[2],-.18,.74,.0013],[x[1].leaflets[0],.2,.5,.0015],[x[2].leaflets[1],-.15,.42,.0017]],I={};D.forEach(([q,ot,it,pt],ft)=>{const bt=S(q,ot,it),N=new Ae().setFromUnitVectors(w,bt.n);N.multiply(new Ae().setFromAxisAngle(w,P()*6.28));const ut=new rt(b,T);ut.matrixAutoUpdate=!1;const W=bt.p.clone().addScaledVector(bt.n,pt*.28);ut.matrix.compose(W,N,new y(pt,pt*.76,pt)),ut.renderOrder=2,e.add(ut),ft===0&&(I.dew=W.clone().addScaledVector(bt.n,pt*.8))});for(let q=0;q<30;q++){const ot=U[q%3],it=P.range(-.42,.42),pt=P.range(.16,.84),ft=S(ot,it,pt),bt=P.range(35e-5,75e-5),N=new rt(E,T);N.matrixAutoUpdate=!1,N.matrix.compose(ft.p.clone().addScaledVector(ft.n,bt*.3),new Ae().setFromUnitVectors(w,ft.n),new y(bt,bt*.75,bt)),N.renderOrder=2,e.add(N)}const F=N0(1),B=S(U[0],-.34,.43);xo(F.group,B.fwd,w),F.group.position.copy(B.p).addScaledVector(B.n,7e-4),F.group.rotateX(0),e.add(F.group);const X=F.group.position.clone().addScaledVector(B.n,.004);e.updateMatrixWorld(!0);const k=ne(912),tt={},j=[["clover-flower",-.255,.03,.265,1.35,.36,0,"cloverFlower"],["dandelion",.055,-.345,.37,1.2,.74,0,"dandelionYellow"],["poppy",-.34,-.48,.44,1.15,.62,0,"poppy1"],["daisy",.34,-.62,.35,1.25,.74,0,"daisy1"],["dandelion",-.47,-1.36,.41,1.28,.8,0,null],["daisy",.03,-.92,.36,1.28,.74,0,null],["poppy",-.56,-2.05,.5,1.3,.64,0,null],["daisy",.14,-1.68,.4,1.3,.74,0,null],["poppy",.72,-.08,.45,1.18,.58,0,"poppy2"],["dandelion",.735,.32,.4,1.25,.76,0,"dandelion3"],["daisy",.645,.6,.34,1.22,.76,0,"daisy2"],["daisy",.155,.19,.285,1.1,.8,0,null],["clover-flower",.24,.34,.24,1.3,.4,1,null],["clover-flower",.69,-.37,.3,1.32,.36,2,null],["poppy",.155,-.46,.47,1.2,.64,0,null],["daisy",.94,.94,.38,1.25,.72,0,null],["dandelion",-1.35,-.35,.43,1.3,.82,0,null],["poppy",1.5,.42,.5,1.25,.62,0,null],["clover-flower",-.72,.42,.28,1.3,.38,2,null],["daisy",-1.9,-1.55,.4,1.3,.74,0,null],["poppy",-1.6,.85,.46,1.2,.6,0,null],["dandelion",2.1,-1.15,.45,1.3,.8,0,null]];for(const[q,ot,it,pt,ft,bt,N,ut]of j){let W;if(q==="dandelion"){W=b0({rng:k,height:pt,scale:ft,tilt:bt});const Q=Oc({rng:k,size:ft*.95,count:7});Q.position.set(ot,.002,it),e.add(Q)}else q==="daisy"?W=T0({rng:k,height:pt,scale:ft,tilt:bt}):q==="poppy"?W=E0({rng:k,height:pt,scale:ft,tilt:bt}):W=A0({rng:k,height:pt,scale:ft,tilt:bt,hue:N});if(W.group.position.set(ot,0,it),W.group.rotation.y=k.range(-.35,.35),e.add(W.group),ut){W.group.updateMatrixWorld(!0);const Q=new y;(W.head||W.group).getWorldPosition(Q),tt[ut]={group:W.group,head:W.head,pos:Q,height:pt}}(q==="poppy"||q==="daisy"||q==="clover-flower")&&W.group.traverse(Q=>{Q.isMesh&&(Q.receiveShadow=!1)})}const vt=_1({rng:ne(7),height:.3,scale:1.18,tilt:.3,missing:.14});vt.group.position.set(.465,0,-.23),vt.group.rotation.y=.15,e.add(vt.group);const Ut=Oc({rng:ne(71),size:1.05,count:7});Ut.position.set(.465,.002,-.23),e.add(Ut),vt.group.updateMatrixWorld(!0);const It=new y;vt.head.getWorldPosition(It),ne(8);const $=new ee;$.name="seed-stalks";const at=new Xt({color:12035162,roughness:.7,vertexColors:!1}),wt=new Xt({color:8294210,roughness:.6}),Z=[[.26,.93,.82],[-.28,-.26,.76],[.5,-.58,.74],[.92,.5,.86],[-.6,.62,.8],[.16,-.93,.72],[1.25,-.2,.9],[-1.05,.14,.78],[.7,1.25,.82],[-.2,1.05,.72]];for(const[q,ot,it]of Z){!hh(q,ot)||Math.hypot(q-oi.x,ot-oi.z)>oi.r+.12;const pt=Z.indexOf(Z.find(ht=>ht[0]===q&&ht[1]===ot)),ft=Math.sin(pt*3.1)*.11,bt=Math.cos(pt*2.3)*.08,N=[new y(q,0,ot),new y(q+ft*.25,it*.36,ot+bt*.25),new y(q+ft*.65,it*.72,ot+bt*.65),new y(q+ft,it,ot+bt)],ut=new rt(be(N,.0022,.0012,{radial:6,segments:14}),wt);ut.castShadow=!0,$.add(ut);const W=[],Q=new Kt(1,8,6);ne($.children.length*7+3);for(let ht=0;ht<20;ht++){const z=ht/19,st=new y(q+ft*(1+z*.55),it+.004+z*.115-z*z*.035,ot+bt*(1+z*.55)),yt=ht*2.4,Ct=.0042+.003*Math.sin(Math.PI*z),ae=new le().compose(st.add(new y(Math.cos(yt)*Ct*.55,0,Math.sin(yt)*Ct*.55)),new Ae().setFromEuler(new He(yt,yt*.7,z*.8)),new y(Ct*.85,Ct*1.5,Ct*.85)),ce=Q.clone();ce.applyMatrix4(ae),W.push(ce)}const xt=new rt(W.reduce((ht,z)=>(ht.push(z),ht),[]).length?Pt(W):Q,at);xt.castShadow=!0,$.add(xt)}e.add($);const mt=yl(14,{mossy:.4,base:[88,70,50],pale:[164,140,112],dark:[30,23,16],size:512});mt.map.repeat.set(2,5),mt.normalMap.repeat.set(2,5);const At=new Xt({map:mt.map,normalMap:mt.normalMap,normalScale:new dt(1.3,1.3),roughness:.94,color:11970968}),Lt=Oo(43,"golden"),Bt=[],Et=[{x:3.75,z:-2.6,h:11.2,r:.46,leanX:-2.7,leanZ:.2,seed:801,bc:5,bs:1.18},{x:-4.3,z:-4,h:10.4,r:.44,leanX:1,leanZ:.1,seed:802,bc:5,bs:1.08},{x:-1.6,z:-7.2,h:11.8,r:.5,leanX:.3,leanZ:0,seed:803,bc:4,bs:1.05},{x:2.2,z:-7.6,h:10.8,r:.44,leanX:-.3,leanZ:0,seed:804,bc:4,bs:1.02},{x:6.4,z:-5.8,h:11.5,r:.52,leanX:-.6,leanZ:0,seed:805,bc:4,bs:1.05},{x:-7.2,z:-7,h:11,r:.48,leanX:.4,leanZ:0,seed:806,bc:4,bs:1},{x:.4,z:-11,h:12.5,r:.55,leanX:0,leanZ:0,seed:807,bc:4,bs:1.06}];for(const q of Et){const ot=Sl({x:q.x,z:q.z,height:q.h,rBottom:q.r,rTop:q.r*.28,seed:q.seed,leanX:q.leanX,leanZ:q.leanZ,branchCount:q.bc,branchStart:.48,branchEnd:.9,branchScale:q.bs,branchUp:.48,barkMat:At,roots:q.z>-5?4:0});ot.group.traverse(it=>{it.isMesh&&(it.castShadow=!1,it.receiveShadow=!1)}),e.add(ot.group),Bt.push(...br({tips:ot.tips,mids:ot.mids.filter((it,pt)=>pt%2===0),perTip:3,spread:[1.45,.65,1.45],size:[2.1,3.2],seed:810+q.seed,top:ot.top,topClusters:4}))}const Zt=ne(7331);for(let q=0;q<58;q++){const ot=Zt.range(-11.5,11.5),it=Zt.range(-7.8,-3.7),pt=zt((-it-3.5)/4.3,0,1),ft=Zt.range(1.05,1.75)+pt*Zt.range(.35,.9),bt=ft*Zt.range(.34,.56)+Zt.range(.05,.45)+pt*.25;Bt.push({pos:new y(ot,bt,it),rot:[Zt.range(-.28,.28),Zt()*6.283,Zt.range(-.22,.22)],scale:[ft*1.32,ft,ft],tint:[Zt.range(.6,.9),Zt.range(.68,.95),Zt.range(.58,.84)]})}for(const[q,ot,it,pt]of[[.5,7.4,-1.8,4],[1.8,8.2,-2.4,3],[-1.4,7.8,-2.6,3],[0,9,-4,3]])Bt.push(...br({tips:[new y(q,ot,it)],perTip:1,spread:[1.5,.6,1.5],size:[2.2,3],seed:Math.floor(q*100+ot*10+500),top:null}).slice(0,pt));const O=ko(Bt,Lt,{translucency:.85});e.add(O);const ue=ne(31),Ft=[];for(let q=0;q<14;q++)Ft.push({start:new y(ue.range(-3.2,2.8),ue.range(3.6,6.8),ue.range(-4.8,-1.6)),dir:new y(.32,-.47,.82).normalize(),length:ue.range(4,7.5),width:ue.range(.35,1),opacity:ue.range(.45,1),seed:ue()*10});const Qt=I0(Ft,{color:16768158,opacity:.16});Qt.traverse(q=>{q.isMesh&&(q.userData.baseOpacity=q.material.uniforms.uOpacity.value)}),e.add(Qt);const Mt=mr({count:340,area:{x0:-1.7,x1:1.7,y0:.02,y1:1.25,z0:-1.6,z1:1.9},worldSize:.0029,opacity:.55,seed:14,drift:.26,sizeVar:[.4,2.3],color:16772800,color2:16775392});e.add(Mt);const oe=[],Ot=new Ar([new y(.415,.004,.795),new y(.46,.004,.83),new y(.505,.004,.87),new y(.55,.004,.905),new y(.59,.004,.933)]);for(let q=0;q<5;q++){const ot=F1(1.72);e.add(ot.group),oe.push({obj:ot.group,offset:q*.068,speed:.024,phase:0})}const L=uh();e.add(L.group);const A=tt.dandelionYellow?tt.dandelionYellow.pos.clone():new y(.24,.33,-.28),Y=uh();e.add(Y.group);const nt=tt.dandelion3?tt.dandelion3.pos.clone():new y(.73,.4,.3),ct=Bc("monarch",.86);e.add(ct.group);const et=Bc("morpho",.8);e.add(et.group);const Rt={p1:new y,p2:new y};function gt(q){for(const pt of oe){const ft=((q*pt.speed+pt.offset)%1+1)%1,bt=Ot.getPointAt(ft),N=Ot.getTangentAt(ft),ut=.0085*Math.sin(Math.PI*zt(ft,0,1));pt.obj.position.set(bt.x,.003+ut+Math.abs(Math.sin(q*16+pt.offset*30))*6e-4,bt.z),xo(pt.obj,N,w),pt.obj.rotateY(Math.sin(q*.5+pt.offset*20)*.1)}const ot=(pt,ft,bt,N,ut=.055)=>{const W=bt*.62+N,Q=new y(ft.x+Math.cos(W)*ut+Math.sin(bt*1.9+N)*.012,ft.y+.024+Math.sin(bt*1.35+N)*.022+Math.sin(bt*.5+N)*.02,ft.z+Math.sin(W)*ut*.85+Math.cos(bt*2.3+N)*.012),xt=new y(-Math.sin(W)*ut*.62,Math.cos(bt*1.35+N)*.022*1.35,Math.cos(W)*ut*.85*.62);pt.group.position.copy(Q),xo(pt.group,xt,w),pt.update(bt,78,.68,.26)};ot(L,A,q,0),ot(Y,nt,q+3.1,2.2,.05);const it=(pt,ft,bt,N,ut,W,Q,xt,ht)=>{const z=ft*xt+ht;pt.group.position.set(bt.x+Math.cos(z)*N+Math.sin(ft*.37+ht)*.12,Q+Math.sin(z*2+ht)*W+Math.sin(ft*.8+ht)*.04,bt.z+Math.sin(z*1.3)*ut+Math.cos(ft*.29+ht)*.1);const st=z+.05,Ct=new y(bt.x+Math.cos(st)*N+Math.sin((ft+.1)*.37+ht)*.12,Q+Math.sin(st*2+ht)*W+Math.sin((ft+.1)*.8+ht)*.04,bt.z+Math.sin(st*1.3)*ut+Math.cos((ft+.1)*.29+ht)*.1).sub(pt.group.position).normalize();U0(pt.group,Ct,w),pt.group.rotateZ(Math.sin(z*1.3+.6)*.25),pt.update(ft,10.5,.95)};it(ct,q,new y(.45,0,-.05),.62,.48,.12,.46,.36,.4),it(et,q,new y(.95,0,.5),.46,.52,.1,.58,.31,2.1),e.updateMatrixWorld(),Rt.p1.copy(ct.group.position),Rt.p2.copy(et.group.position)}function Pt(q){let ot=0,it=0;for(const xt of q)ot+=xt.attributes.position.count,it+=xt.index?xt.index.count:xt.attributes.position.count;const pt=new Float32Array(ot*3),ft=new Float32Array(ot*3),bt=new Float32Array(ot*2),N=new Uint32Array(it);let ut=0,W=0;for(const xt of q){pt.set(xt.attributes.position.array,ut*3),ft.set(xt.attributes.normal.array,ut*3),bt.set(xt.attributes.uv.array,ut*2);const ht=xt.index;for(let z=0;z<ht.count;z++)N[W+z]=ht.array[z]+ut;ut+=xt.attributes.position.count,W+=ht.count}const Q=new pe;return Q.setAttribute("position",new ze(pt,3)),Q.setAttribute("normal",new ze(ft,3)),Q.setAttribute("uv",new ze(bt,2)),Q.setIndex(new ze(N,1)),Q}const Ht={scene:e,camera:n,sky:s,sun:o,sunDist:9,sunTarget:r,fill:a,hemi:c},lt={dew:I.dew||new y(0,.16,0),clover:x[0].hub.getWorldPosition(new y).add(new y(0,.02,0)),ladybug:X,puff:It,moss:new y(.166,.04,-.02)};function St(q){return q==="bee"?L.group.position.clone():q==="bee2"?Y.group.position.clone():q==="butterfly"?Rt.p1.clone():q==="butterfly2"?Rt.p2.clone():q==="ant"?oe[2].obj.position.clone().add(new y(0,.004,0)):q==="canopy"?new y(.58,.8,-2.15):lt[q]?lt[q].clone():tt[q]?tt[q].pos.clone():q==="puff"?It.clone():new y}return Ht.applyPalette=(q,ot)=>{bl(Ht,q,ot),Ht.fill.position.copy(q.fillDir||new y(-.5,.5,.8)).multiplyScalar(6).add(Ht.sunTarget),Ht.fill.target.position.copy(Ht.sunTarget),Ht.fill.target.updateMatrixWorld(),Qt.traverse(it=>{it.isMesh&&(it.material.uniforms.uOpacity.value=it.userData.baseOpacity*(q.rayStrength??1))})},Ht.update=(q,ot)=>{s.material.uniforms.uTime.value=q,gt(q),vt.update(q);const it=x[0].hub;it.rotation.z=Math.sin(q*.9+.5)*.0035,it.rotation.x=Math.sin(q*1.1+1.2)*.003,e.updateMatrixWorld(!0);const pt=S(U[0],-.34+Math.sin(q*.25)*.025,.43+Math.cos(q*.21)*.02);F.group.position.copy(pt.p).addScaledVector(pt.n,8e-4),xo(F.group,pt.fwd,pt.n),lt.ladybug.copy(F.group.position).addScaledVector(pt.n,.004)},Ht.getAnchor=St,Ht}const q1=.152,Y1=.047,Z1=19,Vo=[.072,.152,.232,.312,.392,.472,.552,.632,.712,.785],kc=[{t:.635,u:.48,rt:.04,ru:.155,seed:1.3},{t:.468,u:-.34,rt:.016,ru:.06,seed:4.1},{t:.742,u:-.45,rt:.012,ru:.05,seed:2.2},{t:.305,u:.44,rt:.0085,ru:.034,seed:5.6},{t:.745,u:.93,rt:.05,ru:.115,seed:3.3,edge:!0},{t:.842,u:.24,rt:.011,ru:.04,seed:7.7},{t:.565,u:-.94,rt:.032,ru:.09,seed:6.4,edge:!0}];function F0(i,t,e){const n=(i-e.t)/e.rt,s=(t-e.u)/e.ru,r=Math.atan2(s,n),o=1+.15*Math.sin(r*5+e.seed*3.1)+.08*Math.sin(r*11+e.seed*7.3)+.06*Math.sin(r*17-e.seed*2);return Math.hypot(n,s)/o}function Va(i,t,e=1){for(const n of kc)if(F0(i,t,n)<e)return!0;return!1}function z0(i,t=1){if(i<=0||i>=1)return 0;const e=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(i,.72))),.82),n=xl(i*Z1+(t>0?0:.37)),s=(Math.pow(n,1.5)-.42)*.15,r=Yt(.04,.16,i)*(1-Yt(.93,1,i)*.55),o=1+s*r,a=Math.sin(i*191+t*1.7)*.011*r;return Y1*e*(o+a)*(t>0?1:.955)}function O0(i,t){return i+.17*t+.07*t*t}function $1(i,t){const e=t*z0(i,t>=0?1:-1),n=Math.abs(t);let s=.011*Math.sin(Math.PI*Math.pow(zt(i,0,1),.82))-.024*i*i;s+=.009*Math.pow(n,1.5)-.013*n*n,s+=.015*t*i*(1-i),s+=.001*Math.sin(i*10.5+t*2.3+Math.sin(i*7)*.7)*(.25+n),s+=24e-5*Math.sin(i*71+t*7.3+Math.sin(i*23)*1.8)*t;const r=.012*(1-.7*i)+.002;s+=98e-5*Math.exp(-Math.pow(e/r,2))*(1-.45*i);const a=(t>=0?1:-1)>0?0:.04;for(let c=0;c<Vo.length;c++){const u=O0(Vo[c]+a,n);if(u>1.06)continue;const l=.0052*(1-.58*n)+.0018,h=(i-u)/l;s+=4e-4*Math.exp(-h*h)*(1-.6*n)}return s}function Ui(i,t){const e=t>=0?1:-1,n=z0(i,e);return new y(i*q1,t*n,$1(i,t))}function an(i,t){const n=Ui(i,t),s=Ui(zt(i+.004,.002,.998),t).sub(Ui(zt(i-.004,.002,.998),t)),r=Ui(i,zt(t+.025,-.995,.995)).sub(Ui(i,zt(t-.025,-.995,.995))),o=new y().crossVectors(s,r).normalize();return o.z<0&&o.negate(),{p:n,n:o.clone(),tanT:s.normalize(),tanU:r.normalize()}}function fh(i,t,e){const n=new Float32Array(i*t*2);for(let s=0;s<t;s++)for(let r=0;r<i;r++){const o=(s*i+r)*2;n[o]=.12+.76*_s(r,s,e),n[o+1]=.12+.76*_s(r+97,s+43,e+11)}return(s,r)=>{const o=Math.floor(s),a=Math.floor(r);let c=1e9,u=1e9;for(let l=-1;l<=1;l++){const h=a+l,f=(h%t+t)%t;for(let d=-1;d<=1;d++){const g=o+d,v=(g%i+i)%i,m=(f*i+v)*2,p=s-(g+n[m]),_=r-(h+n[m+1]),M=p*p+_*_;M<c?(u=c,c=M):M<u&&(u=M)}}return Math.sqrt(u)-Math.sqrt(c)}}function K1(){const e=Ze(1536,768),n=Ze(1536,768),s=e.getContext("2d"),r=n.getContext("2d"),o=s.createImageData(1536,768),a=r.createImageData(1536,768),c=new Float32Array(1536*768),u=fh(58,21,123),l=fh(101,37,456),h=ne(991),f=[];for(let b=0;b<15;b++)f.push({t:h.range(.12,.92),u:h.range(-.85,.85),rt:h.range(.006,.022),ru:h.range(.02,.08),kind:h()<.55?0:1,s:h()});const d=[12,38,18],g=[23,62,25],v=[48,100,33],m=[90,138,46],p=[136,152,56],_=[190,206,132],M=[96,66,30],x=[122,108,50];let C=0;for(let b=0;b<768;b++){const w=1-2*(b+.5)/768,S=w>=0?1:-1,P=S>0?0:.04;for(let U=0;U<1536;U++,C++){const D=(U+.5)/1536,I=we(D*6.8+.3,w*2.4+.2,{octaves:3,seed:41}),F=we(D*17.5+2,w*6.1,{octaves:3,seed:73}),B=we(D*66,w*23,{octaves:2,seed:19}),X=ws(D*420,w*150,9),k=ws(D*7.4+1.3,w*2.6,91),tt=ws(D*6.2,w*2.8+4.1,93),j=Math.abs(w),vt=.0132*(1-.62*D)+.0034;let Ut=Math.exp(-Math.pow(w/vt,2));Ut*=1-.55*Yt(.86,1,D);let It=0;for(let Rt=0;Rt<Vo.length;Rt++){const gt=Vo[Rt]+P,Pt=O0(gt,j);if(Pt>1.08)continue;const Ht=.005*(1-.58*j)+.0018,lt=(D-Pt)/Ht,St=Math.exp(-lt*lt)*(1-.5*j)*Yt(0,.08,j);St>It&&(It=St)}const at=(D-.17*j-.07*j*j-(S>0?.072:.112))/.08,wt=Math.floor(at),Z=at-wt;let mt=0;{const Rt=_s(wt,5,301),gt=_s(wt,9,302),Pt=_s(wt,13,303),Ht=_s(wt,17,304);for(let lt=0;lt<2;lt++){const St=lt===0?.2+.17*Rt:.56+.17*Pt,q=Math.min(.985,St+(lt===0?.3+.2*gt:.22+.14*Ht));if(j>St-.02&&j<q+.08){const it=(q-St)*.315,pt=Z*.08,ft=(j-St)*.315,bt=zt((pt*.08+ft*it)/(.08*.08+it*it),0,1),N=Math.hypot(pt-bt*.08,ft-bt*it),ut=(lt===0?.0015:.001)*(1-.4*bt)+4e-4,W=Math.exp(-Math.pow(N/ut,2))*(1-.5*bt)*Yt(0,.1,bt)*Yt(1,.82,bt);W>mt&&(mt=W)}}}const At=u(D*58+(k-.5)*1.5,(w+1)*10.5+(tt-.5)*1.4),Lt=1-Yt(.024,.092,At),Bt=l(D*101+(k-.5)*2+3,(w+1)*18.5+(tt-.5)*1.8),Et=1-Yt(.03,.108,Bt);let Zt=1,O=0;for(let Rt=0;Rt<kc.length;Rt++){const gt=kc[Rt],Pt=(D-gt.t)/gt.rt,Ht=(w-gt.u)/gt.ru;if(Math.abs(Pt)>2.6||Math.abs(Ht)>2.6)continue;const lt=F0(D,w,gt);lt<1&&(Zt=0);const St=Yt(.86,1,lt)*(1-Yt(1,1.42,lt));St>O&&(O=St)}let ue=0,Ft=0;for(let Rt=0;Rt<f.length;Rt++){const gt=f[Rt],Pt=(D-gt.t)/gt.rt,Ht=(w-gt.u)/gt.ru;if(Math.abs(Pt)>2.2||Math.abs(Ht)>2.2)continue;const lt=Math.atan2(Ht,Pt),St=Math.hypot(Pt,Ht)/(1+.18*Math.sin(lt*4+gt.s*20));gt.kind===0?(Ft=Math.max(Ft,(1-Yt(.55,.95,St))*(.6+.4*gt.s)),ue=Math.max(ue,Yt(.75,1,St)*(1-Yt(1,1.85,St))*.7)):ue=Math.max(ue,(1-Yt(.7,1,St))*.8)}const Qt=zt(I*.58+F*.42,0,1);let Mt=Jt(g,v,Yt(.24,.66,Qt));Mt=Jt(Mt,m,Yt(.56,.9,F*.58+B*.42)*.56),Mt=Jt(Mt,d,Yt(.5,.22,I*.6+B*.4)*.56);const oe=Yt(.62,.93,F*.46+B*.38+j*.18+D*.08);Mt=Jt(Mt,p,oe*.26),Mt=Jt(Mt,d,ue*.52*(1-Ft));const Ot=zt(Ut*.7+It*.6+mt*.44+Lt*.52+Et*.3);Mt=Jt(Mt,_,Ot*.86);const L=zt((Ut*.42+It*.4+mt*.3+Lt*.25)*.9);Mt=Jt(Mt,d,L*.36*(1-Ot));const A=Yt(.935,.998,j+(B-.5)*.06);Mt=Jt(Mt,x,A*(.3+.4*B)),Mt=Jt(Mt,[124,110,48],Yt(.93,.995,D)*.32),Mt=Jt(Mt,[72,48,24],Ft*.82),Mt=Jt(Mt,M,O*.86),Mt=Jt(Mt,[42,27,14],O*O*.35);const Y=(X-.5)*26+(B-.5)*16;Mt=[zt(Mt[0]+Y,0,255),zt(Mt[1]+Y*1.12,0,255),zt(Mt[2]+Y*.62,0,255)],X<.3&&(Mt=Mt.map(Rt=>Rt*.9));const nt=C*4;o.data[nt]=Mt[0],o.data[nt+1]=Mt[1],o.data[nt+2]=Mt[2],o.data[nt+3]=255;const ct=Math.round(Zt*255);a.data[nt]=ct,a.data[nt+1]=ct,a.data[nt+2]=ct,a.data[nt+3]=255;let et=.36+(B-.5)*.14+(X-.5)*.06+(F-.5)*.065;et+=Ut*.38+It*.21+mt*.13+Lt*.23+Et*.13,et+=(1-Lt)*.03,et+=Math.sin(D*780+w*97+B*4)*.015*(.45+B),et+=(X-.5)*.035,et-=O*.08,et-=Ft*.06,c[C]=et}}s.putImageData(o,0,0),r.putImageData(a,0,0);const T=ta(c,1536,768,6.4);return{map:Ve(e,{wrap:!1,anisotropy:16}),normalMap:Ve(T,{srgb:!1,wrap:!1,anisotropy:16}),alphaMap:Ve(n,{srgb:!1,wrap:!1,anisotropy:8})}}function J1(i=256,t=120){return Kn(i,t,(e,n)=>{const s=Math.max(5e-4,Math.min(.9995,e)),r=n*2-1,o=Ui(s,r);return[o.x,o.y,o.z]},{uvFn:(e,n)=>[e,n]})}function j1(){const e=[],n=[],s=[];for(let a=0;a<=5;a++){const c=a/5,u=1-.84*c,l=.42*c*c;for(let h=0;h<=4;h++){const f=h/4*Math.PI*2,d=Math.cos(f)*u,g=Math.sin(f)*u;e.push(l+d,c,g),n.push(Math.cos(f),.15,Math.sin(f))}}const r=5;for(let a=0;a<5;a++)for(let c=0;c<4;c++){const u=a*r+c,l=u+1,h=u+r,f=h+1;s.push(u,h,l,l,h,f)}const o=new pe;return o.setAttribute("position",new qt(e,3)),o.setAttribute("normal",new qt(n,3)),o.setIndex(s),o}function Q1(i=7){const t=ne(i),e=K1(),n=J1(256,120),s=new Se({map:e.map,normalMap:e.normalMap,normalScale:new dt(1.55,1.55),alphaMap:e.alphaMap,alphaTest:.5,roughness:.47,metalness:0,clearcoat:.1,clearcoatRoughness:.42,sheen:.38,sheenColor:new _t(.62,.78,.42),sheenRoughness:.6,ior:1.45,envMapIntensity:.58,side:he});hn(s,{wind:"none",windKey:"hero",translucency:.98,transColor:new _t(.78,.98,.26),key:"hero"});const r=new ee;r.name="hero-leaf";const o=new rt(n,s);o.castShadow=!0,o.receiveShadow=!0,o.name="hero-leaf-blade",r.add(o);const a=vl({thickness:.0035,ior:1.333,envMapIntensity:1.5}),c=new Kt(1,32,22),u=new Kt(1,14,10),l=[{t:.585,u:-.42,r:.0031},{t:.36,u:.3,r:.0022},{t:.722,u:.14,r:.0018},{t:.485,u:-.1,r:.00165},{t:.235,u:.52,r:.0016},{t:.67,u:-.7,r:.0014},{t:.872,u:-.14,r:.00125},{t:.145,u:-.25,r:.001},{t:.535,u:.82,r:.00115}],h=new y(0,1,0),f=(I,F,B,X=!0,k=.28,tt=.74)=>{const{p:j,n:vt}=an(I,F),Ut=new Ae().setFromUnitVectors(h,vt),It=new Ae().setFromAxisAngle(h,t()*Math.PI*2);Ut.multiply(It);const $=t.range(.94,1.06),at=new y(B*$,B*tt,B/$),wt=j.clone().addScaledVector(vt,B*k),Z=new rt(X?c:u,a);return Z.matrixAutoUpdate=!1,Z.matrix.compose(wt,Ut,at),Z.renderOrder=2,r.add(Z),{pos:wt,n:vt,r:B,t:I,u:F}},d=l.map(I=>f(I.t,I.u,I.r,!0,.3,.74));let g=0,v=0;for(;g<34&&v++<400;){const I=t.range(.1,.95),F=t.range(-.86,.86);if(Va(I,F,1.45))continue;let B=!1;for(const X of l)if(Math.hypot((I-X.t)*.152,(F-X.u)*.045)<X.r+.0012){B=!0;break}B||(f(I,F,t.range(42e-5,85e-5),!1,.34,t.range(.68,.86)),g++)}const m=j1(),p=new Xt({color:14215356,roughness:.78,metalness:0,transparent:!0,opacity:.74,side:he,depthWrite:!0,envMapIntensity:.45,emissive:new _t(4609064),emissiveIntensity:.18}),_=3100,M=new Yi(m,p,_);M.frustumCulled=!1;const x=new Te;let C=0;const T=(I,F,B,X)=>{C>=_||(x.position.copy(I),x.quaternion.setFromUnitVectors(h,F.clone().normalize()),x.rotateY(t()*Math.PI*2),x.scale.set(X,B,X),x.updateMatrix(),M.setMatrixAt(C++,x.matrix))};for(let I=-1;I<=1;I+=2)for(let F=0;F<640;F++){const B=.045+.94*t(),X=I*(.955+t()*.035),k=an(B,X),j=k.tanU.clone().multiplyScalar(I*1).multiplyScalar(.55+t()*.5).addScaledVector(k.n,.35+t()*.5).addScaledVector(k.tanT,.1+t()*.35).normalize();T(k.p.clone().addScaledVector(k.n,-1e-4),j,t.range(.0011,.0036),t.range(32e-6,62e-6))}for(let I=0;I<1900;I++){const F=t.range(.02,.97),B=t.range(-.95,.95);if(Va(F,B,1.5))continue;const X=an(F,B),k=X.n.clone().multiplyScalar(.85+t()*.5).addScaledVector(X.tanT,t.range(-.45,.45)).addScaledVector(X.tanU,t.range(-.45,.45)).normalize();T(X.p,k,t.range(45e-5,.00135),t.range(24e-6,46e-6))}M.count=C,M.instanceMatrix.needsUpdate=!0,r.add(M),r.userData={rng:t,dropGeoHi:c,dropGeoLo:u};const b=an(.4,0),E=an(.556,.36),w=an(.28,-.62),S=an(.385,-.985),P=an(.2,.99),U=an(.635,.48);an(.585,-.42);const D={midrib:b.p.clone().addScaledVector(b.n,.004),vein:E.p.clone().addScaledVector(E.n,.004),net:w.p.clone().addScaledVector(w.n,.003),serration:S.p.clone().addScaledVector(S.n,.0015),trichome:P.p.clone().addScaledVector(P.n,.004),hole:U.p.clone().addScaledVector(U.n,.002),dew:d[0].pos.clone().addScaledVector(d[0].n,.004),tip:an(.95,0).p.clone().addScaledVector(h,.002),center:an(.5,0).p.clone()};return{leafRoot:r,leafMesh:o,geometry:n,material:s,textures:e,anchors:D,localPoint:Ui,localFrame:an,insideHole:Va,dewDrops:d,hairGeo:m,hairMat:p}}function t_(i=7){const t=Q1(i),{leafRoot:e,geometry:n,material:s}=t;e.position.set(-.076,.018,-.012),e.rotation.set(-.34,-.12,.1);const r=new ee;r.name="sibling-leaves";const o=[{pos:[-.2,-.012,.028],rot:[-.22,.46,.34],scale:.56,tint:11915408},{pos:[-.255,-.06,.06],rot:[-.1,.7,.6],scale:.44,tint:10337142}];for(const _ of o){const M=s.clone();M.color=new _t(_.tint),M.onBeforeCompile=s.onBeforeCompile,M.customProgramCacheKey=s.customProgramCacheKey;const x=new rt(n,M);x.position.set(..._.pos),x.rotation.set(..._.rot),x.scale.setScalar(_.scale),x.castShadow=!0,x.receiveShadow=!0,r.add(x)}const a=new ee;a.name="hero-branch",a.add(e),a.add(r),a.updateMatrixWorld(!0);const c=e.localToWorld(new y(.004,0,0)),u=e.localToWorld(new y(-.03,0,0)),l=[new y(-.48,-.14,.14),new y(-.31,-.055,.075),new y(-.19,-.006,.03),new y(-.11,.014,0),c.clone(),u.clone()],h=new Xt({color:5916210,roughness:.92,metalness:0}),f=new rt(be(l,.009,.0038,{radial:10,segments:48}),h);f.castShadow=!0,f.receiveShadow=!0,a.add(f);const d=new Xt({color:8010794,roughness:.7});for(const[_,M,x]of[[-.2,-.006,.04],[-.13,.016,.006]]){const C=new rt(new Kt(.0045,12,8),d);C.position.set(_,M,x),C.scale.set(1,1.5,1),a.add(C)}const g=[new y(-.11,.014,0),new y(-.094,.02,-.002),c.clone()],v=new Xt({color:8296254,roughness:.55});hn(v,{wind:"none",translucency:.4,transColor:new _t(.9,1,.4),key:"petiole"});const m=new rt(be(g,.0032,.0022,{radial:8,segments:16}),v);return m.castShadow=!0,a.add(m),{group:a,leafRoot:e,leaf:t,worldAnchor:_=>{const M=_.clone();return e.localToWorld(M),M},siblings:r}}function e_(i,t){const e=new Er;e.name="leaf-scene";const n=new qe(38,16/9,.006,140);n.position.set(.08,.18,.3);const s=Qo(t,95);e.add(s);const r=new y(0,.04,0),o=new Is(16777215,3);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-.42,o.shadow.camera.right=.42,o.shadow.camera.top=.42,o.shadow.camera.bottom=-.42,o.shadow.camera.near=.2,o.shadow.camera.far=14,o.shadow.bias=-18e-5,o.shadow.normalBias=7e-4,o.shadow.radius=2.2,o.target.position.copy(r),e.add(o,o.target);const a=new Is(16773597,.85);a.target.position.copy(r),e.add(a,a.target);const c=new gl(12572927,5270058,.85);e.add(c);const u=-.15,l=wl("field",21,768);l.map.repeat.set(6,6),l.normalMap.repeat.set(6,6);const h=new rt(new gi(34,34),new Xt({map:l.map,normalMap:l.normalMap,normalScale:new dt(1.3,1.3),roughness:.9,metalness:0,color:10990228}));h.rotation.x=-Math.PI/2,h.position.y=u,h.receiveShadow=!0,e.add(h);const f=t_(7);e.add(f.group);const d=new Xt({color:4864553,roughness:.92}),g=new rt(be([new y(-.82,u-.03,.34),new y(-.64,-.135,.235),new y(-.47,-.13,.142)],.016,.0095,{radial:9,segments:18}),d);g.receiveShadow=!0,e.add(g),e.updateMatrixWorld(!0);const v=f.leafRoot,m=v.rotation.clone(),p=v.position.clone(),_=f.leaf,M=N1(5);v.add(M.group);const x=[[.532,.075,.6],[.548,.02,-.3],[.562,-.07,.35],[.582,.09,-.55],[.602,-.015,.2],[.614,.05,-.1]],C=new y,T=new y,b=new y,E=new le,w=(Z,mt,At,Lt=0,Bt=15e-5)=>{const Et=_.localFrame(mt,At);T.copy(Et.n),b.copy(Et.tanT).normalize(),C.crossVectors(T,b).normalize(),b.crossVectors(C,T).normalize(),E.makeBasis(C,T,b),Z.quaternion.setFromRotationMatrix(E),Z.rotateY(Lt),Z.position.copy(Et.p).addScaledVector(Et.n,Bt)};x.forEach((Z,mt)=>{const At=M.aphids[mt],Lt=ne(100+mt);w(At,Z[0],Z[1],Lt.range(-.9,.9),12e-5)});const S=N0(1.08);v.add(S.group);const P=new y,U=Z=>{const mt=.735+.055*Math.sin(Z*.21)+.01*Math.sin(Z*.53),At=-.12+.085*Math.sin(Z*.155+.8)-.02*Math.sin(Z*.37),Lt=.735+.055*Math.sin((Z+2.2)*.21)+.01*Math.sin((Z+2.2)*.53),Bt=-.12+.085*Math.sin((Z+2.2)*.155+.8)-.02*Math.sin((Z+2.2)*.37),Et=_.localFrame(mt,At),O=_.localPoint(Lt,Bt).sub(Et.p);O.addScaledVector(Et.n,-O.dot(Et.n)),O.lengthSq()<1e-10&&O.copy(Et.tanT),O.normalize(),T.copy(Et.n),b.copy(O),C.crossVectors(T,b).normalize(),b.crossVectors(C,T).normalize(),E.makeBasis(C,T,b),S.group.quaternion.setFromRotationMatrix(E),S.group.position.copy(Et.p).addScaledVector(Et.n,35e-5),P.copy(S.group.position).addScaledVector(Et.n,.003);const ue=Math.max(0,Math.sin(Z*7.5))*12e-5*(.5+.5*Math.sin(Z*1.7));S.group.position.addScaledVector(Et.n,ue)};U(0);const D=ne(411),I=zo({seed:303,nearCount:1700,farCount:1600,nearRadius:5,farRadius:12,height:[.24,.58],width:[.0045,.011],castShadow:!1,exclude:(Z,mt)=>Z*Z+(mt-.03)*(mt-.03)<.43*.43});I.group.position.y=u,e.add(I.group);const F=[["dandelion",-.62,-.78,.36,.22],["daisy",.55,-.92,.34,.2],["poppy",-.4,-1.55,.44,.05],["poppy",1.05,-.62,.42,-.3],["daisy",-1.15,-.42,.33,-.2],["dandelion",1.5,-1.6,.42,.25],["clover-flower",-.95,-1.75,.32,.05],["clover-flower",.42,-2.35,.38,.1],["daisy",.92,-1.45,.36,.15],["dandelion",-1.75,-1.2,.4,-.1],["clover-flower",.88,-.38,.3,0],["poppy",-.3,-.54,.36,.3],["dandelion",.28,-.58,.34,-.15],["daisy",-.08,-.8,.33,.1],["clover-flower",.19,-.44,.3,0],["poppy",.52,-1.2,.42,-.2]];for(const[Z,mt,At,Lt,Bt]of F){let Et;Z==="dandelion"?(Et=b0({rng:D,height:Lt,scale:1.15,tilt:.85}),e.add(Oc({rng:D,size:1.15,count:6}).translateX(mt).translateY(u).translateZ(At))):Z==="daisy"?Et=T0({rng:D,height:Lt,scale:1.15,tilt:.82}):Z==="poppy"?Et=E0({rng:D,height:Lt,scale:1.12,tilt:.72}):Et=A0({rng:D,height:Lt,scale:1.25,tilt:.45,hue:D.int(0,2)}),Et.group.position.set(mt,u,At),Et.group.rotation.y=Bt+Math.PI,e.add(Et.group)}const B=yl(9,{mossy:.35,base:[74,58,40],pale:[140,122,96],size:256}),X=new Xt({map:B.map,normalMap:B.normalMap,normalScale:new dt(1.1,1.1),roughness:.93,color:12168604}),k=Oo(41,"summer"),tt=[],j=[[-3.9,-5.2,6.4,.28],[-1.4,-6.2,7.5,.34],[1.2,-5.6,6.8,.3],[3.8,-5,7.2,.32],[6.4,-7.8,7.8,.36],[-6.8,-7.4,7,.3]];for(let Z=0;Z<j.length;Z++){const[mt,At,Lt,Bt]=j[Z],Et=Sl({x:mt,z:At,baseY:u,height:Lt,rBottom:Bt,rTop:Bt*.3,seed:400+Z,branchCount:4,branchStart:.5,branchEnd:.9,branchScale:.85,branchUp:.42,barkMat:X});Et.group.traverse(Zt=>{Zt.isMesh&&(Zt.castShadow=!1,Zt.receiveShadow=!1)}),e.add(Et.group),tt.push(...br({tips:Et.tips,mids:Et.mids.slice(0,4),perTip:3,spread:[1.15,.55,1.15],size:[1.7,2.7],seed:500+Z,top:Et.top,topClusters:2}))}for(let Z=0;Z<10;Z++){const mt=-.9+Z/9*1.8,At=Math.sin(mt)*9.5+D.range(-.8,.8),Lt=-4.8-Math.cos(mt)*1.5+D.range(-.7,.7);tt.push({pos:new y(At,u+D.range(1,2.2),Lt),rot:[D.range(-.4,.4),D()*6.28,D.range(-.3,.3)],scale:[D.range(2.2,3.4),D.range(1.8,2.8),1],tint:[D.range(.75,.95),D.range(.82,1),D.range(.7,.9)]})}const vt=ko(tt,k,{translucency:.85});e.add(vt);const Ut=mr({count:190,area:{x0:-.45,x1:.45,y0:-.05,y1:.42,z0:-.55,z1:.6},worldSize:.0018,opacity:.5,seed:21,sizeVar:[.5,2.4],color:16771512,color2:16775134});e.add(Ut);const It={scene:e,camera:n,sky:s,sun:o,sunDist:6,sunTarget:r,fill:a,hemi:c,envMap:null,leafRoot:v,branch:f,motes:Ut},$=new y;function at(Z){if(Z==="ladybug")return v.localToWorld(P.clone());if(Z==="aphid")return v.localToWorld(x[2]?_.localPoint(x[2][0],x[2][1]).addScaledVector(_.localFrame(x[2][0],x[2][1]).n,.0024):$.clone());const mt=_.anchors[Z];return mt?v.localToWorld(mt.clone()):v.localToWorld(new y(0,0,0))}function wt(Z,mt){s.material.uniforms.uTime.value=Z,v.rotation.set(m.x+Math.sin(Z*1.02+.8)*.011,m.y+Math.sin(Z*.62+.3)*.012,m.z+Math.sin(Z*.86)*.016),v.position.copy(p),v.updateMatrixWorld(!0),U(Z);for(let At=0;At<M.aphids.length;At++)M.aphids[At].scale.setScalar(1+Math.sin(Z*1.3+At)*.015)}return It.applyPalette=(Z,mt)=>{bl(It,Z,mt),It.sun.shadow.camera.left=-.42,It.sun.shadow.camera.right=.42,It.sun.shadow.camera.top=.42,It.sun.shadow.camera.bottom=-.42,It.sun.shadow.camera.updateProjectionMatrix(),It.fill.position.copy(Z.fillDir||new y(-.55,.7,.55)).multiplyScalar(5).add(It.sunTarget),It.fill.target.position.copy(It.sunTarget),It.fill.target.updateMatrixWorld()},It.update=wt,It.getAnchor=at,It}function n_(){const e=Ze(256,128),n=e.getContext("2d"),s=n.createImageData(256,128);for(let r=0;r<128;r++)for(let o=0;o<256;o++){const a=o/256,c=r/128,u=.08*Math.sin(a*14+c*9)+.04*Math.sin(a*33+2.1),l=.5+.5*Math.sin((c+u)*34+Math.sin(a*6.28*2)*1.5),h=we(a*12,c*16,{octaves:3,seed:17});let f=l>.55?[168,106,50]:l>.25?[112,62,28]:[198,150,86];f=f.map(g=>g*(.78+.32*h)),c>.88&&(f=[226,210,170].map(g=>g*(.86+.16*h)));const d=(r*256+o)*4;s.data[d]=zt(f[0],0,255),s.data[d+1]=zt(f[1],0,255),s.data[d+2]=zt(f[2],0,255),s.data[d+3]=255}return n.putImageData(s,0,0),Ve(e,{wrap:!0,anisotropy:8})}function i_(){const t=Ze(256,256),e=t.getContext("2d"),n=e.createImageData(256,256);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(r-128)/128,a=(s-256/2)/(256/2),c=Math.hypot(o,a),u=Math.atan2(a,o),l=.5+.5*Math.sin(c*46+Math.sin(u*5)*1.2+we(o*4,a*4,{octaves:2,seed:3})*3),h=we(o*8,a*8,{octaves:3,seed:7});let f=l>.5?[118,82,48]:[182,144,94];f=f.map(g=>g*(.75+.38*h)),c>.88&&(f=[58,40,26]),c>1.02&&(f=[34,26,18]);const d=(s*256+r)*4;n.data[d]=zt(f[0],0,255),n.data[d+1]=zt(f[1],0,255),n.data[d+2]=zt(f[2],0,255),n.data[d+3]=255}return e.putImageData(n,0,0),Ve(t,{wrap:!1,anisotropy:4})}function s_({length:i=4.9,radius:t=.245,radial:e=44,hseg:n=44,seed:s=3}={}){const r=[],o=[],a=[],c=e+1;for(let l=0;l<=n;l++){const h=l/n,f=(h-.5)*i;for(let d=0;d<=e;d++){const g=d/e*Math.PI*2,v=.94+.09*Math.sin(h*2.7+.5)-.03*h,m=1+.055*we(Math.cos(g)*1.8+s,Math.sin(g)*1.8+h*5.2,{octaves:3,seed:s})+.028*Math.sin(g*7+h*9+s),p=t*v*m,_=Math.sin(g)*p*.96+.014*Math.sin(f*1.6+s*.7),M=Math.cos(g)*p+.022*Math.sin(f*1.15+s);r.push(f,_,M),o.push(d/e,h)}}for(let l=0;l<n;l++)for(let h=0;h<e;h++){const f=l*c+h,d=f+1,g=f+c,v=g+1;a.push(f,g,d,d,g,v)}const u=new pe;return u.setAttribute("position",new qt(r,3)),u.setAttribute("uv",new qt(o,2)),u.setIndex(a),u.computeVertexNormals(),u}function r_(i,t){const e=new Er;e.name="forest-scene";const n=new qe(48,16/9,.007,180);n.position.set(.1,.14,.75);const s=Qo(t,130);e.add(s);const r=new y(.1,.6,-.4),o=new Is(16777215,3);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:26}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-5e-4,o.shadow.normalBias=.0022,o.shadow.radius=2.2,o.target.position.copy(r),e.add(o,o.target);const a=new Is(14674687,.55);a.target.position.copy(r),e.add(a,a.target);const c=new gl(12375295,3885604,.85);e.add(c);const u=wl("forest",51,1024);u.map.repeat.set(5,5),u.normalMap.repeat.set(5,5);const l=new rt(new gi(38,38,1,1),new Xt({map:u.map,normalMap:u.normalMap,normalScale:new dt(1.7,1.7),roughness:.92,color:12103840}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,e.add(l);const h=yl(23,{mossy:.52,base:[76,58,40],pale:[140,118,92],dark:[24,18,13],size:512}),f=(z,st,yt)=>{const Ct=z.clone();return Ct.repeat.set(st,yt),Ct.needsUpdate=!0,Ct},d=new Xt({map:f(h.map,5,18),normalMap:f(h.normalMap,5,18),normalScale:new dt(2.1,2.1),roughness:.95,color:11115141}),g=new Xt({map:f(h.map,2.2,3.4),normalMap:f(h.normalMap,2.2,3.4),normalScale:new dt(1.9,1.9),roughness:.94,color:11773070}),v=R0({count:300,area:{x0:-3.2,x1:3.2,z0:-2.4,z1:2.5},seed:70,sizeRange:[.5,1.12],textures:[ui(3,"brown"),ui(5,"orange"),ui(8,"red"),ui(11,"ochre")]});v.traverse(z=>{z.isMesh&&(z.receiveShadow=!1)}),e.add(v);const m=new ee;m.name="fallen-log",m.position.set(.15,.215,-1.08),m.rotation.set(0,.1,-.014);const p=s_({length:4.95,radius:.245,radial:46,hseg:48,seed:3}),_=new rt(p,g);_.castShadow=!0,_.receiveShadow=!0,m.add(_);const M=new Xt({map:i_(),roughness:.86,color:14272946});for(const z of[-1,1]){const st=new rt(new Zo(.248,40),M);st.rotation.y=z*Math.PI/2,st.position.x=z*2.478,st.scale.set(.94,.94,1),m.add(st)}const x=new Se({map:n_(),roughness:.5,clearcoat:.25,side:he,color:14997184}),C=[{x:.42,th:.36,rx:.085,ry:.024,rz:.06,tilt:.1},{x:.55,th:.62,rx:.06,ry:.018,rz:.045,tilt:.22},{x:.92,th:.28,rx:.105,ry:.028,rz:.07,tilt:-.08},{x:1.05,th:.5,rx:.07,ry:.02,rz:.05,tilt:.1},{x:1.2,th:.18,rx:.08,ry:.022,rz:.056,tilt:.02},{x:-.66,th:.4,rx:.09,ry:.026,rz:.062,tilt:.12}];for(const z of C){const st=new Kt(1,24,12,0,Math.PI*2,0,Math.PI*.56),yt=new rt(st,x),Ct=.24;yt.position.set(z.x,Math.sin(z.th)*Ct*.9-.006,Math.cos(z.th)*Ct+z.rz*.35),yt.scale.set(z.rx,z.ry,z.rz),yt.rotation.set(z.tilt,.12*Math.sin(z.x*7),.08*Math.cos(z.x*5)),yt.castShadow=!0,yt.receiveShadow=!0,m.add(yt)}e.add(m),e.updateMatrixWorld(!0);const T=new Xt({color:2833692,roughness:.95}),E=D0({mounds:[{x:-.38,z:.1,r:.165,h:.045},{x:-.64,z:-.03,r:.11,h:.03},{x:-.3,z:0,r:.09,h:.025},{x:.73,z:-.24,r:.13,h:.035},{x:.18,z:-.71,r:.22,h:.038},{x:1.25,z:-.72,r:.16,h:.03},{x:-.85,z:-.73,r:.17,h:.03}],count:2300,seed:37,baseMat:T,sporeCount:130,sporeSeed:19,sporeSize:[.02,.036],sizeRange:[.011,.024]});e.add(E);const w=new Kt(1,18,10),S=[new Xt({color:3823138,roughness:.94}),new Xt({color:4810794,roughness:.94}),new Xt({color:3230239,roughness:.94})],P=ne(733);for(let z=0;z<22;z++){const st=-1.98+z*.188+P.range(-.05,.05),yt=new rt(w,S[z%3]);yt.scale.set(P.range(.1,.15),P.range(.024,.04),P.range(.075,.1)),yt.position.set(st,.243+P.range(-.006,.004),P.range(0,.06)),yt.rotation.y=P()*6.283,yt.receiveShadow=!0,m.add(yt)}const U=ne(83),D=[];for(let z=0;z<2900;z++){const st=Le(-2.15,2.15,o_(U)),yt=Math.PI/2-U.range(.15,.92)+.4,Ct=.247,ae=new y(st,Math.sin(yt)*Ct*.96+.026,Math.cos(yt)*Ct*.98),ce=m.localToWorld(ae.clone()),fe=new y(0,Math.sin(yt),Math.cos(yt)).normalize().applyQuaternion(m.quaternion);Math.abs(st)>1.7&&U()<.5||D.push({pos:ce,normal:fe,u:U(),v:U(),w:U(),s:1})}const I=L0(D,{seed:43,sizeRange:[.0065,.016],tiltAmount:.5});e.add(I);const F=m.localToWorld(new y(-.1,.315,.055)),B=[{x:-1.12,z:-.3,s:1.05,fronds:8,reach:.46,rise:.38,seed:11},{x:1.32,z:-.48,s:.95,fronds:7,reach:.44,rise:.36,seed:12},{x:-1.62,z:.34,s:.86,fronds:7,reach:.42,rise:.33,seed:13},{x:1.72,z:.5,s:.8,fronds:6,reach:.4,rise:.32,seed:14},{x:.96,z:.42,s:.56,fronds:6,reach:.34,rise:.27,seed:15},{x:-.82,z:-1.62,s:1.25,fronds:8,reach:.48,rise:.4,seed:16},{x:1.95,z:-1.42,s:1.18,fronds:8,reach:.46,rise:.4,seed:17},{x:.08,z:-2.05,s:1.3,fronds:8,reach:.5,rise:.42,seed:18}],X=[];for(const z of B){const st=M1({seed:z.seed,fronds:z.fronds,reach:z.reach,rise:z.rise,pinnaPairs:26,scale:z.s});st.group.position.set(z.x,.005,z.z),st.group.rotation.y=z.seed*1.7,e.add(st.group),X.push(st)}const k=new y(-.95,.3,-.08),tt=z=>{const st=E1(z);return e.add(st.group),st},j=ne(1203),vt=tt({rng:j,kind:"honey",height:.168,capR:.062,capH:.041,leanX:.028,leanZ:-.02,seed:1,capTiltX:.16,capTiltZ:-.1});vt.group.position.set(-.38,.034,.1),tt({rng:j,kind:"honey",height:.118,capR:.045,capH:.031,leanX:-.022,leanZ:.012,seed:2,capTiltX:-.12,capTiltZ:.16}).group.position.set(-.46,.02,.04),tt({rng:j,kind:"orange",height:.086,capR:.034,capH:.023,leanX:.02,leanZ:.008,seed:3,capTiltX:.1,capTiltZ:-.12}).group.position.set(-.29,.03,.055),tt({rng:j,kind:"orange",height:.056,capR:.023,capH:.016,leanX:-.008,leanZ:.005,seed:4,capTiltX:-.08,capTiltZ:.2}).group.position.set(-.48,.018,.165),tt({rng:j,kind:"cream",height:.042,capR:.017,capH:.012,seed:5,skirt:!1}).group.position.set(-.305,.028,.18),tt({rng:j,kind:"honey",height:.078,capR:.03,capH:.02,leanX:.014,leanZ:.004,seed:6,capTiltX:.14,capTiltZ:.1}).group.position.set(-.57,.012,.12);const Ut=tt({rng:j,kind:"amanita",height:.152,capR:.07,capH:.05,leanX:-.018,leanZ:-.008,seed:7,capTiltX:.12,capTiltZ:.08});Ut.group.position.set(.74,.028,-.24),tt({rng:j,kind:"amanita",height:.086,capR:.041,capH:.029,leanX:.016,leanZ:.006,seed:8,capTiltX:-.14,capTiltZ:-.1}).group.position.set(.84,.016,-.19),tt({rng:j,kind:"amanita",height:.052,capR:.027,capH:.019,leanX:-.006,leanZ:.008,seed:9,capTiltX:.08,capTiltZ:.14,warts:!0}).group.position.set(.63,.024,-.19),tt({rng:j,kind:"cream",height:.036,capR:.015,capH:.011,seed:10,skirt:!1}).group.position.set(.95,.012,-.29);for(let z=0;z<5;z++){const st=.2+z*.16+z%2*.05,yt=new y(st,.275,.035+z%2*.04),Ct=m.localToWorld(yt.clone()),ae=tt({rng:j,kind:z%2?"cream":"chestnut",height:.034+z%3*.01,capR:.016+z%2*.004,capH:.011,seed:20+z,skirt:z%2===1,leanX:j.range(-.004,.004),leanZ:j.range(-.004,.004)});ae.group.position.copy(Ct),ae.group.rotation.z=j.range(-.12,.12),ae.group.rotation.x=-.18}e.updateMatrixWorld(!0);const It=vl({thickness:.003,envMapIntensity:1.6}),$=new Kt(1,20,14),at=new y(0,1,0),wt=(z,st,yt=1)=>{ne(yt);const Ct=[[0,1],[.16,.985],[.36,.938],[.56,.86],[.74,.76],[.88,.65],[.965,.52],[1,.4]],ae=ce=>{for(let fe=0;fe<Ct.length-1;fe++)if(ce>=Ct[fe][0]&&ce<=Ct[fe+1][0])return Le(Ct[fe][1],Ct[fe+1][1],(ce-Ct[fe][0])/(Ct[fe+1][0]-Ct[fe][0]));return .4};for(const[ce,fe,nn]of st){const bn=new y(Math.cos(fe)*ce*z.capR,ae(ce)*z.capH-.36*z.capH+2e-4,Math.sin(fe)*ce*z.capR),vi=z.capPivot.localToWorld(bn.clone()),Vs=new y(Math.cos(fe)*ce*.5,1,Math.sin(fe)*ce*.5).normalize().applyQuaternion(z.capPivot.getWorldQuaternion(new Ae)),Pr=new Ae().setFromUnitVectors(at,Vs),Un=new rt($,It);Un.matrixAutoUpdate=!1,Un.matrix.compose(vi.addScaledVector(Vs,nn*.26),Pr,new y(nn,nn*.74,nn)),Un.renderOrder=2,e.add(Un)}};wt(vt,[[.36,.8,.0019],[.5,2.7,.0013],[.24,3.9,.001],[.64,1.7,9e-4]],7),wt(Ut,[[.42,1.2,.0018],[.55,3.3,.0012],[.3,4.6,.001]],9);const Z=k1(1.05);e.add(Z.group),m.localToWorld(new y(-1.05,.245,.08));const mt=z=>{const st=.42+Math.sin(z*.055)*.1,yt=m.localToWorld(new y(st,.243,.095));Z.group.position.copy(yt),Z.group.rotation.y=.1+Math.cos(z*.055)*.15,Z.group.rotation.z=-.06};mt(0);const At=D1({radius:.125,spokes:18,rings:11,seed:5,dewCount:170,lineOpacity:.72});At.group.position.set(.38,.26,.4),At.group.rotation.set(-.06,-.28,.035),e.add(At.group),At.group.updateMatrixWorld(!0);const Lt=At.group.localToWorld(new y(.02,.01,.006)),Bt=new Xt({color:5192744,roughness:.9}),Et=new rt(be([new y(.58,0,.5),new y(.56,.16,.48),new y(.515,.36,.44),new y(.49,.44,.42)],.003,.0016,{radial:6,segments:14}),Bt);Et.castShadow=!0,e.add(Et);const Zt=[{x:-1.98,z:-1.72,h:24,r:.66,leanX:.3,leanZ:.15,seed:901,bc:5,bs:1.08,roots:5},{x:2.36,z:-2.3,h:26,r:.74,leanX:-.45,leanZ:.1,seed:902,bc:5,bs:1.1,roots:5},{x:-.6,z:-4.9,h:25,r:.58,leanX:.35,leanZ:0,seed:903,bc:5,bs:1.06,roots:0},{x:1.4,z:-5.5,h:27,r:.64,leanX:-.25,leanZ:0,seed:904,bc:5,bs:1.08,roots:0},{x:-4.25,z:-4.9,h:23,r:.62,leanX:0,seed:905,bc:4,bs:1.04,roots:0},{x:4.3,z:-5.4,h:24,r:.68,leanX:0,seed:906,bc:4,bs:1.04,roots:0},{x:-3.7,z:.1,h:22,r:.55,leanX:.6,seed:907,bc:4,bs:1,roots:0},{x:5.15,z:.1,h:24,r:.6,leanX:-.5,seed:908,bc:4,bs:1,roots:0}],O=[];for(const z of Zt){const st=Sl({x:z.x,z:z.z,height:z.h,rBottom:z.r,rTop:z.r*.26,seed:z.seed,leanX:z.leanX,leanZ:z.leanZ||0,branchCount:z.bc,branchStart:.33,branchEnd:.86,branchScale:z.bs,branchUp:.42,barkMat:d,roots:z.roots||0,rootSpread:3.4});st.group.traverse(yt=>{yt.isMesh&&(yt.castShadow=!!z.roots,yt.receiveShadow=!1)}),e.add(st.group),O.push(...br({tips:st.tips,mids:st.mids.filter((yt,Ct)=>Ct%2===0),perTip:3,spread:[1.75,.8,1.75],size:[2.5,3.8],seed:920+z.seed,top:st.top,topClusters:5}))}const ue=Oo(61,"deep"),Ft=ne(417),Qt=[];for(let z=0;z<96;z++){const st=Ft.range(-9.5,9.5),yt=Ft.range(-9,-3.6),Ct=Math.exp(-((st-.6)*(st-.6))/7)*Math.exp(-((yt+5.2)*(yt+5.2))/4);if(Ft()<Ct*.55)continue;const ae=Ft.range(.6,4.6)+Math.max(0,-yt-3.6)*.42,ce=Ft.range(2.3,4.1);Qt.push({pos:new y(st,ae,yt),rot:[Ft.range(-.55,.55),Ft()*6.283,Ft.range(-.35,.35)],scale:[ce*1.28,ce,ce],tint:[Ft.range(.42,.72),Ft.range(.5,.8),Ft.range(.38,.62)]})}for(let z=0;z<22;z++){const st=Ft.range(3,4.6);Qt.push({pos:new y(Ft.range(-10,10),Ft.range(5.2,11),Ft.range(-10.5,-5.6)),rot:[Ft.range(-.5,.5),Ft()*6.283,Ft.range(-.25,.25)],scale:[st*1.28,st,st],tint:[Ft.range(.42,.7),Ft.range(.5,.8),Ft.range(.38,.62)]})}const Mt=ko(Qt,ue,{translucency:.32,transColor:new _t(.3,.5,.18)});e.add(Mt);for(const[z,st,yt]of[[.3,15,-2],[-1.2,14,-4],[1.6,15.5,-4.5],[-3.2,13,-2.8],[3.4,14,-3.2],[.2,17.5,-6]])O.push(...br({tips:[new y(z,st,yt)],perTip:3,spread:[2.2,.7,2.2],size:[2.8,4],seed:Math.round((z+5)*100+st*10),top:null}));const oe=Oo(57,"summer"),Ot=ko(O,oe,{translucency:.8});e.add(Ot);const L=(z,st)=>Math.hypot((z-.15)*.95+(st+1.08)*.12,(st+1.08)*.95-(z-.15)*.12),A=(z,st)=>B.some(yt=>Math.hypot(z-yt.x,st-yt.z)<.16),Y=zo({seed:921,nearCount:1150,farCount:700,nearRadius:4.2,farRadius:11,minRadius:0,height:[.17,.47],width:[.004,.0092],dryChance:.3,castShadow:!0,exclude:(z,st)=>!!(z>-.72&&z<.68&&st>-.55&&st<1.65||L(z,st)<.3||A(z,st)||Math.hypot(z+.38,st-.1)<.24||Math.hypot(z-.73,st+.24)<.2)});e.add(Y.group);const nt=ne(63),ct=[];for(let z=0;z<14;z++)ct.push({start:new y(nt.range(-2.4,1.6),nt.range(4.8,9),nt.range(-5,-1.6)),dir:new y(.28,-.46,.84).normalize(),length:nt.range(5.5,9.5),width:nt.range(.32,.92),opacity:nt.range(.45,1),seed:nt()*10});const et=I0(ct,{color:16768926,opacity:.062});et.traverse(z=>{z.isMesh&&(z.userData.baseOpacity=z.material.uniforms.uOpacity.value)}),e.add(et);const Rt=mr({count:260,area:{x0:-1.3,x1:1.3,y0:.03,y1:1.2,z0:-1,z1:1.5},worldSize:.0027,opacity:.55,seed:16,drift:.24,sizeVar:[.4,2.2],color:16771248,color2:16774618});e.add(Rt);const gt=mr({count:112,area:{x0:-.85,x1:1,y0:.04,y1:.52,z0:-.8,z1:.95},worldSize:.0095,opacity:1,seed:97,drift:.3,sizeVar:[.42,1.25],color:13959010,color2:15925146,firefly:!0}),Pt=mr({count:95,area:{x0:-2.4,x1:2.4,y0:.1,y1:1.6,z0:-3.6,z1:-.45},worldSize:.014,opacity:.95,seed:98,drift:.35,sizeVar:[.42,1.2],color:13172574,color2:15531926,firefly:!0});e.add(gt,Pt);const Ht=c1("rgba(255,255,255,1)","rgba(255,255,255,0)"),lt=[{c:new y(-.05,.21,.26),a:new y(.12,.05,.08),ph:.2,sp:.52,blink:1.6},{c:new y(.26,.25,.22),a:new y(.15,.1,.18),ph:1.7,sp:.44,blink:1.25},{c:new y(.05,.38,.02),a:new y(.24,.13,.2),ph:3.1,sp:.58,blink:1.85},{c:new y(.44,.31,.42),a:new y(.16,.12,.15),ph:4.4,sp:.48,blink:1.45},{c:new y(-.34,.34,.06),a:new y(.2,.15,.22),ph:5.2,sp:.41,blink:1.7}],St=new ee;St.name="hero-fireflies";const q=new Kt(.0042,12,8),ot=Ht,it=lt.map((z,st)=>{const yt=new ee,Ct=new Oi({color:new _t(1.9,3,.52),transparent:!0,opacity:1,fog:!1,toneMapped:!0}),ae=new rt(q,Ct),ce=new u0({map:ot,color:new _t(.78,1,.32),blending:Ts,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),fe=new sx(ce);return fe.scale.setScalar(.06),yt.add(ae,fe),yt.renderOrder=7,St.add(yt),{...z,g:yt,core:ae,halo:fe,haloMat:ce}});e.add(St);const pt=new Ju(13631346,0,2.4,1.8),ft=new Ju(14221186,0,2.4,1.8);e.add(pt,ft);const bt=it[0].c.clone(),N=it[1].c.clone();function ut(z){it.forEach((st,yt)=>{const Ct=st.c.x+Math.sin(z*st.sp+st.ph*1.7)*st.a.x+Math.sin(z*st.sp*2.1+st.ph)*st.a.x*.2,ae=st.c.y+Math.sin(z*st.sp*1.3+st.ph)*st.a.y+Math.cos(z*st.sp*.7+st.ph*2)*st.a.y*.2,ce=st.c.z+Math.cos(z*st.sp*.9+st.ph*1.3)*st.a.z;st.g.position.set(Ct,ae,ce);const fe=Math.pow(.5+.5*Math.sin(z*st.blink+st.ph*2.3),2.4),nn=.15+.85*fe;st.core.scale.setScalar(.55+fe*.85),st.core.material.opacity=.35+.65*nn,st.halo.scale.setScalar(.02+.024*fe),st.haloMat.opacity=.05+.45*fe,yt===0&&(bt.set(Ct,ae,ce),pt.position.set(Ct,ae,ce)),yt===1&&N.set(Ct,ae,ce),yt===2&&ft.position.set(Ct,ae,ce)})}ut(0);const W=Bc("morpho",.95);e.add(W.group);const Q=z=>{const st=new y(-.35,0,-.1),yt=.6,Ct=.55,ae=.72,fe=z*.3+.7;W.group.position.set(st.x+Math.cos(fe)*yt+Math.sin(z*.4)*.12,ae+Math.sin(fe*2)*.14+Math.sin(z*.8)*.05,st.z+Math.sin(fe*1.25)*Ct+Math.cos(z*.3)*.1);const nn=fe+.06,vi=new y(st.x+Math.cos(nn)*yt+Math.sin((z+.12)*.4)*.12,ae+Math.sin(nn*2)*.14+Math.sin((z+.12)*.8)*.05,st.z+Math.sin(nn*1.25)*Ct+Math.cos((z+.12)*.3)*.1).sub(W.group.position).normalize();U0(W.group,vi,at),W.group.rotateZ(Math.sin(fe*1.2)*.25),W.update(z,9.5,.95)},xt={mushroom:vt.capPivot.getWorldPosition(new y).add(new y(0,.02,0)),amanita:Ut.capPivot.getWorldPosition(new y).add(new y(0,.02,0)),web:Lt.clone(),logMoss:F.clone(),fern:k.clone(),bracket:m.localToWorld(new y(.94,.06,.255)),sky:new y(.3,5.8,-4.35)},ht={scene:e,camera:n,sky:s,sun:o,sunDist:11,sunTarget:r,fill:a,hemi:c};return ht.applyPalette=(z,st)=>{bl(ht,z,st);const yt=!!z.fireflies;et.visible=(z.rayStrength??0)>.02,At.lines.material.opacity=yt?.34:.44,At.lines.material.color.set(yt?13624063:14740471),et.traverse(Ct=>{Ct.isMesh&&(Ct.material.uniforms.uOpacity.value=Ct.userData.baseOpacity*(z.rayStrength??0))}),Rt.visible=!yt,gt.visible=yt,Pt.visible=yt,W.group.visible=!yt,St.visible=yt,pt.intensity=yt?.085:0,ft.intensity=yt?.06:0,Ot.visible=!0,ht.fill.position.copy(z.fillDir||new y(-.4,.45,.8)).multiplyScalar(7).add(ht.sunTarget),ht.fill.target.position.copy(ht.sunTarget),ht.fill.target.updateMatrixWorld()},ht.update=(z,st)=>{s.material.uniforms.uTime.value=z,mt(z),Q(z),ut(z);for(let yt=0;yt<X.length;yt++){const Ct=X[yt],ae=Ct.group.userData.phase||0;Ct.mesh.rotation.z=Math.sin(z*.62+ae)*.017,Ct.mesh.rotation.x=Math.cos(z*.5+ae*1.3)*.01}At.group.rotation.z=.035+Math.sin(z*.7)*.012,xt.web.copy(At.group.localToWorld(new y(.02,.01,.006)))},ht.getAnchor=z=>z==="snail"?Z.group.position.clone().add(new y(0,.05,0)):z==="bf"?W.group.position.clone():z==="firefly1"?bt.clone():z==="firefly2"?N.clone():z==="fireflies"?new y(-.06,.22,.2):xt[z]?xt[z].clone():new y,ht}function o_(i){const t=i(),e=i(),n=i();return zt(.5+(t+e+n-1.5)*.62,0,1)}function B0(){let i=null,t=null,e=null,n=null,s=null,r=[],o=!1,a=null,c="dawn";const u={dawn:{wind:.22,windF:520,pad:.045,padF:[110,164.8,220],birds:.9,crickets:.05,chirpType:"dawn"},leaf:{wind:.18,windF:480,pad:.035,padF:[130.8,196,261.6],birds:.65,crickets:.04,chirpType:"dawn"},meadow:{wind:.3,windF:640,pad:.04,padF:[98,146.8,246.9],birds:.55,crickets:.22,chirpType:"meadow"},forest:{wind:.26,windF:420,pad:.05,padF:[82.4,123.5,196],birds:.45,crickets:.2,chirpType:"forest"},night:{wind:.16,windF:360,pad:.035,padF:[65.4,98,155.6],birds:0,crickets:.95,chirpType:"night"}};function l(v=4){const m=Math.floor(i.sampleRate*v),p=i.createBuffer(1,m,i.sampleRate),_=p.getChannelData(0);let M=0,x=0,C=0;for(let b=0;b<m;b++){const E=Math.random()*2-1;M=.99765*M+E*.099046,x=.963*x+E*.2965164,C=.57*C+E*1.0526913,_[b]=(M+x+C+E*.1848)*.16}const T=Math.floor(i.sampleRate*.1);for(let b=0;b<T;b++){const E=b/T;_[b]=_[b]*E+_[m-T+b]*(1-E)}return p}function h(){if(i)return;const v=window.AudioContext||window.webkitAudioContext;i=new v,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const m=i.createBufferSource();m.buffer=l(5),m.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=520,n.Q.value=.6,e=i.createGain(),e.gain.value=.2,m.connect(n),n.connect(e),e.connect(t),m.start();const p=i.createOscillator();p.frequency.value=.07;const _=i.createGain();_.gain.value=220,p.connect(_),_.connect(n.frequency),p.start();const M=i.createOscillator();M.frequency.value=.11;const x=i.createGain();x.gain.value=.08,M.connect(x),x.connect(e.gain),M.start(),s=i.createGain(),s.gain.value=.04;const C=i.createBiquadFilter();C.type="lowpass",C.frequency.value=520,s.connect(C),C.connect(t),u.dawn.padF.forEach((T,b)=>{const E=i.createOscillator();E.type=b===1?"triangle":"sine",E.frequency.value=T;const w=i.createGain();w.gain.value=b===1?.35:.55;const S=i.createOscillator();S.frequency.value=.08+b*.05;const P=i.createGain();P.gain.value=T*.0035,S.connect(P),P.connect(E.frequency),S.start(),E.connect(w),w.connect(s),E.start(),r.push(E)}),a=setInterval(g,700)}function f({f0:v,f1:m,dur:p,type:_="sine",gain:M=.05,when:x=0}){const C=i.currentTime+x,T=i.createOscillator();T.type=_;const b=i.createGain();T.frequency.setValueAtTime(v,C),T.frequency.exponentialRampToValueAtTime(Math.max(20,m),C+p),b.gain.setValueAtTime(1e-4,C),b.gain.exponentialRampToValueAtTime(M,C+Math.min(.025,p*.25)),b.gain.exponentialRampToValueAtTime(1e-4,C+p),T.connect(b),b.connect(t),T.start(C),T.stop(C+p+.03)}function d(){if(u[c].chirpType==="night"){const _=2+Math.floor(Math.random()*3);for(let M=0;M<_;M++)for(let x=0;x<5;x++)f({f0:4300+Math.random()*220,f1:4050,dur:.018,type:"triangle",gain:.012,when:M*.42+x*.032});return}const m=2600+Math.random()*1800,p=2+Math.floor(Math.random()*4);for(let _=0;_<p;_++){const M=m*(.85+Math.random()*.45),x=M*(.7+Math.random()*.8);f({f0:M,f1:x,dur:.07+Math.random()*.1,type:"sine",gain:.022+Math.random()*.018,when:_*(.1+Math.random()*.06)})}}function g(){if(!o||!i)return;const v=u[c]||u.dawn,m=v.crickets*.55;Math.random()<m&&d(),Math.random()<v.birds*.4&&d()}return{get enabled(){return o},async setEnabled(v){v?(h(),i.state==="suspended"&&await i.resume(),o=!0,t.gain.cancelScheduledValues(i.currentTime),t.gain.linearRampToValueAtTime(.85,i.currentTime+1.2)):i&&(o=!1,t.gain.cancelScheduledValues(i.currentTime),t.gain.linearRampToValueAtTime(0,i.currentTime+.45))},setMode(v){if(c=u[v]?v:"dawn",!i)return;const m=u[c],p=i.currentTime;e.gain.cancelScheduledValues(p),e.gain.linearRampToValueAtTime(m.wind,p+1.2),n.frequency.cancelScheduledValues(p),n.frequency.linearRampToValueAtTime(m.windF,p+1.2),s.gain.cancelScheduledValues(p),s.gain.linearRampToValueAtTime(m.pad,p+1.4),r.forEach((_,M)=>{m.padF[M]&&_.frequency.linearRampToValueAtTime(m.padF[M],p+1.6)})},dispose(){if(a&&clearInterval(a),i)try{i.close()}catch{}i=null}}}const jt=i=>document.getElementById(i),Ue=new URLSearchParams(location.search),k0=Ue.get("freeze")==="1"||Ue.get("still")==="1"||Ue.get("ui")==="0",Wi=Ne.reduce((i,t)=>i+t.duration,0),Tr=[];Ne.reduce((i,t)=>(Tr.push(i),i+t.duration),0);const a_={dawn:"#ffd6a0",goldenLeaf:"#ffd27a",meadow:"#ffe0a3",forestGold:"#ffd18a",forestNight:"#d7ff7e"},dh=new y(0,1,0),c_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.4},uGrain:{value:.03},uCA:{value:.001},uSat:{value:1.06},uContrast:{value:1.05},uTint:{value:new y(1,1,1)},uFade:{value:1},uRes:{value:new dt(1,1)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain, uCA, uSat, uContrast, uFade;
    uniform vec3 uTint;
    uniform vec2 uRes;
    varying vec2 vUv;
    float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * (0.3 + r2) * uCA;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;
      // gentle split-tone: cool shadows, warm highlights
      col += (1.0 - smoothstep(0.0, 0.5, l)) * vec3(-0.010, 0.0, 0.014);
      col += smoothstep(0.5, 1.0, l) * vec3(0.016, 0.006, -0.010);
      float vig = smoothstep(1.03, 0.32, r2 * 1.6);
      col *= mix(1.0, vig, uVignette);
      float n = hash21(gl_FragCoord.xy + vec2(uTime * 37.0, uTime * 17.0)) - 0.5;
      col += n * uGrain * (1.08 - clamp(l, 0.0, 1.0) * 0.55);
      col *= uFade;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},Vn=jt("gl"),Bi=jt("intro"),Ni=jt("veil"),ph=jt("pins"),Mo=jt("toast"),ea=jt("rail"),Tl=jt("trackTicks"),Fi=jt("track"),Ha=jt("caption");function G0(i){const t=jt("fatal");t&&(t.hidden=!1,jt("fatalMsg").textContent=String(i)),Bi?.classList.add("out"),Bi&&(Bi.hidden=!0)}window.addEventListener("error",i=>{console.error("[app-error]",i.message||i.error)});window.addEventListener("unhandledrejection",i=>{console.error("[app-rejection]",i.reason)});let De;try{De=new nx({canvas:Vn,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(i){throw G0("当前浏览器无法创建 WebGL 2 渲染环境。请使用新版 Chrome / Edge，并确认硬件加速已开启。"),i}De.outputColorSpace=Je;De.toneMapping=Kc;De.toneMappingExposure=1;De.shadowMap.enabled=!0;De.shadowMap.type=Ah;De.setClearColor(329734,1);const ge=new qe(44,window.innerWidth/Math.max(1,window.innerHeight),.006,200),El=new Er;El.background=new _t(329734);const Gc=new $x(El,ge),wn=new jx(El,ge,{focus:.2,aperture:.014,maxblur:.028}),Ro=new Us(new dt(64,64),.32,.6,.84),l_=new e1,Hn=new w0(c_),pi=new Zx(De,new ln(1,1,{type:Sn,samples:4}));pi.addPass(Gc);pi.addPass(wn);pi.addPass(Ro);pi.addPass(l_);pi.addPass(Hn);let Al=1.5;Ue.has("dpr")&&(Al=zt(parseFloat(Ue.get("dpr"))||1,.5,2.5));const G={chapter:0,p:0,playing:!1,entered:!1,labels:!0,sound:!1,frozen:!1,transition:!1,scrubbing:!1,worldTime:0,lookYaw:0,lookPitch:0,zoom:1,lastInteract:-1e9,loaded:!1,labelsOn:Ue.get("labels")!=="0"};G.labels=G.labelsOn;let Ss=0,mh=0,ar=null,ai=null,Rr=Ne[0],Fs=null,Ho=Ii.dawn,Vc=[],ki=[],zi=null,cr=!1,Wa=0,Xa=0,Hc=performance.now(),V0=!1,ms=[],gh=!1,vh=0;const Ri={};let Wc="",Xc="",qc="",xh="";const qa=new y,yo=new y,_h=new y,Ei=new y;new dt;function u_(){ea.innerHTML=Ne.map((i,t)=>`
    <button class="rail-item" data-i="${t}" type="button" aria-label="第 ${t+1} 章：${i.cn}">
      <span class="rail-num">${i.num}</span>
      <span class="rail-line"><i class="rail-fill"></i></span>
      <span class="rail-copy"><span class="rail-cn">${i.cn}</span><span class="rail-en">${i.en}</span></span>
    </button>`).join(""),Tl.innerHTML=Ne.map((i,t)=>{const e=(Tr[t]+i.duration*.5)/Wi*100;return`<button class="track-tick" data-i="${t}" type="button" style="left:${e}%" aria-label="跳到 ${i.cn}">
      <i></i><span>${i.num} ${i.cn}</span></button>`}).join(""),jt("capTotal").textContent=String(Ne.length).padStart(2,"0"),jt("timeTotal").textContent=Po(Wi)}function Po(i){const t=Math.max(0,Math.floor(i+1e-4));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function Cl(){const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Al);De.setPixelRatio(e),De.setSize(i,t,!1),pi.setPixelRatio(e),pi.setSize(i,t),ge.aspect=i/t,ge.updateProjectionMatrix(),Hn.uniforms.uRes.value.set(i*e,t*e),requestAnimationFrame(()=>{for(const n of ki)n.h=n.card.offsetHeight||88})}window.addEventListener("resize",Cl);function Mh(i){return i&&i.isVector3?i.clone():new y(i.x,i.y,i.z)}function h_(i,t){const e=(n,s=0,r=0,o=0)=>t.getAnchor(n).add(new y(s,r,o));return i.keys(t,e).map(n=>({t:n.t,pos:Mh(n.pos),target:Mh(n.target),fov:n.fov??42,aperture:n.aperture})).sort((n,s)=>n.t-s.t)}function Gi(i,{p:t=0}={}){const e=(i%Ne.length+Ne.length)%Ne.length,n=Ne[e],s=ar[n.scene],r=Ii[n.theme];G.chapter=e,G.p=zt(t,0,1),Rr=n,Fs=s,Ho=r,ai[n.theme]||(ai[n.theme]=zc(De,r,3+n.theme.length)),s.applyPalette(r,ai[n.theme]),qn.uSunDir.value.copy(r.sunDir),qn.uSunColor.value.copy(r.sunColor),qn.uWind.value=r.wind,De.toneMappingExposure=r.exposure,Ro.strength=r.bloom.strength,Ro.radius=r.bloom.radius,Ro.threshold=r.bloom.threshold,wn.uniforms.aperture.value=r.dofAperture,wn.uniforms.maxblur.value=r.dofMaxblur,Hn.uniforms.uVignette.value=r.grade.vignette,Hn.uniforms.uGrain.value=r.grade.grain,Hn.uniforms.uCA.value=r.grade.ca,Hn.uniforms.uSat.value=r.grade.sat,Hn.uniforms.uContrast.value=r.grade.contrast,Hn.uniforms.uTint.value.set(...r.grade.tint),ge.near=n.scene==="leaf"?.006:n.scene==="field"?.0075:.0065,ge.far=n.scene==="leaf"?140:n.scene==="field"?220:180,ge.updateProjectionMatrix(),Gc.scene=s.scene,Gc.camera=ge,wn.scene=s.scene,wn.camera=ge,Vc=h_(n,s),G.lookYaw=0,G.lookPitch=0,G.zoom=1,G.lastInteract=-1e9,zi&&zi.setMode(n.audio),f_(n,e),p_(n),na(0,!0),Wc="",Xc="",qc=""}function na(i,t=!1){if(!Vc.length)return;const e=zt(G.p,0,1),{fov:n,aperture:s}=G1(Vc,e,qa,yo);if(ge.position.copy(qa),ge.up.set(0,1,0),ge.lookAt(yo),(Math.abs(G.lookYaw)>1e-5||Math.abs(G.lookPitch)>1e-5)&&(ge.rotateOnWorldAxis(dh,G.lookYaw),ge.rotateX(G.lookPitch)),!G.scrubbing&&G.entered){const u=(performance.now()-G.lastInteract)/1e3;if(!cr&&u>2){const l=1-Math.exp(-i*1.5);G.lookYaw=Le(G.lookYaw,0,l),G.lookPitch=Le(G.lookPitch,0,l),Math.abs(G.lookYaw)<1e-4&&(G.lookYaw=0),Math.abs(G.lookPitch)<1e-4&&(G.lookPitch=0),ge.position.copy(qa),ge.up.set(0,1,0),ge.lookAt(yo),(G.lookYaw||G.lookPitch)&&(ge.rotateOnWorldAxis(dh,G.lookYaw),ge.rotateX(G.lookPitch))}}const r=zt(n/G.zoom,16,80);Math.abs(ge.fov-r)>.002&&(ge.fov=r,ge.updateProjectionMatrix());const o=ge.position.distanceTo(yo),a=wn.uniforms.focus.value;wn.uniforms.focus.value=t?o:Le(a,o,1-Math.exp(-i*5.5));const c=typeof s=="number"&&s>0?s:Ho.dofAperture;wn.uniforms.aperture.value=t?c:Le(wn.uniforms.aperture.value,c,1-Math.exp(-i*3.2)),ge.updateMatrixWorld(!0)}function f_(i,t){document.body.dataset.chapter=i.id,document.documentElement.style.setProperty("--accent",a_[i.theme]||"#ffd6a0"),ea.querySelectorAll(".rail-item").forEach((e,n)=>{const s=n===t;e.classList.toggle("is-active",s),e.setAttribute("aria-current",s?"true":"false")}),Tl.querySelectorAll(".track-tick").forEach((e,n)=>e.classList.toggle("is-active",n===t)),jt("capNum").textContent=i.num,jt("capEn").textContent=i.en,jt("capTitle").textContent=i.title,jt("capDesc").textContent=i.desc,jt("capTags").innerHTML=i.tags.map(e=>`<span>${e}</span>`).join(""),jt("themeName").textContent=n1[i.theme]||"",jt("hudMag").textContent=i.hud.mag,jt("hudLens").textContent=i.hud.lens,jt("hudAperture").textContent=i.hud.aperture,jt("hudIso").textContent=i.hud.iso,jt("hudLux").textContent=i.hud.lux,jt("hudRange").textContent=i.hud.altRange,Ha.classList.remove("swap"),Ha.offsetWidth,Ha.classList.add("swap"),cn()}function cn(){const i=jt("playBtn"),t=G.playing&&!G.frozen;i.dataset.playing=t?"true":"false",i.setAttribute("aria-label",t?"暂停巡游":"继续巡游")}function d_(){const i=G.frozen?"静帧":G.playing?"自动巡游中":"已暂停";i!==xh&&(xh=i,jt("playStateLabel").textContent=i),document.body.dataset.playing=G.playing&&!G.frozen?"true":"false"}function Rl(i){G.labels=!!i;const t=jt("labelsBtn");if(t.classList.toggle("is-on",G.labels),t.setAttribute("aria-pressed",G.labels?"true":"false"),!G.labels)for(const e of ki)e.el.style.opacity="0"}function p_(i){ph.innerHTML="",ki=i.labels.map((t,e)=>{const n=document.createElement("div");return n.className="pin",n.style.opacity="0",n.innerHTML=`<span class="pin-dot"></span><span class="pin-stem"></span>
      <div class="pin-card"><span class="pin-index">${String(e+1).padStart(2,"0")}</span>
      <span class="pin-copy"><strong>${t.title}</strong><span>${t.text}</span></span></div>`,ph.appendChild(n),{el:n,card:n.querySelector(".pin-card"),lab:t,h:0}});for(const t of ki)t.h=t.card.offsetHeight||96}function m_(){if(!ki.length)return;const i=window.innerWidth,t=window.innerHeight,e=!document.body.classList.contains("ui-hidden");if(!(G.labels&&G.entered&&e&&!G.transition)){for(const l of ki)l.el.style.opacity!=="0"&&(l.el.style.opacity="0");return}const s=document.querySelector(".dock").getBoundingClientRect(),r=Math.min(t-70,s.top-10),o=Math.max(86,82),a=document.getElementById("hud"),c=a&&getComputedStyle(a).display!=="none"?a.getBoundingClientRect():null,u=c?c.left-12:i-14;for(const l of ki){const h=l.lab;if(G.p<h.from-.004||G.p>h.to+.004){l.el.style.opacity!=="0"&&(l.el.style.opacity="0");continue}const f=Fs.getAnchor(h.anchor);if(_h.copy(f).applyMatrix4(ge.matrixWorldInverse),_h.z>-.015){l.el.style.opacity="0";continue}if(Ei.copy(f).project(ge),Ei.z>1||Ei.z<-1||Math.abs(Ei.x)>.9||Math.abs(Ei.y)>.86){l.el.style.opacity="0";continue}const d=Yt(h.from-.004,h.from+.016,G.p)*(1-Yt(h.to-.016,h.to+.004,G.p));if(d<=.005){l.el.style.opacity="0";continue}const g=(Ei.x*.5+.5)*i,v=(-Ei.y*.5+.5)*t;let m=g>i*.62;h.side==="left"?m=!0:h.side==="right"&&(m=!1);const p=l.card.offsetWidth||260,_=l.h||96;let M=-_*.5;v+M<o&&(M=o-v),v+M+_>r&&(M=r-_-v),v+M<o&&(M=o-v);const x=M+_*.5;let C=0;if(m){const T=g-26;T>u&&(C=u-T);const b=T+C-p;b<14&&(C+=14-b)}else{const T=g+26;T+p>u&&(C=u-(T+p)),T+C<14&&(C+=14-(T+C))}l.el.style.transform=`translate3d(${g.toFixed(1)}px, ${v.toFixed(1)}px, 0)`,l.el.style.setProperty("--card-y",M.toFixed(1)+"px"),l.el.style.setProperty("--stem-y",x.toFixed(1)+"px"),l.el.style.setProperty("--card-shift",C.toFixed(1)+"px"),l.el.classList.toggle("flip",m),l.el.style.opacity=d.toFixed(3)}}function lr(i,{play:t=!0,p:e=0}={}){if(i=(i%Ne.length+Ne.length)%Ne.length,G.transition)return;if(!G.entered){Gi(i,{p:e}),G.playing=t&&!G.frozen,cn();return}G.transition=!0;const n=++Ss;Ni.classList.add("on"),Ni.setAttribute("aria-hidden","false"),setTimeout(()=>{n===Ss&&(Gi(i,{p:e}),G.playing=t&&!G.frozen,cn(),requestAnimationFrame(()=>{Ni.classList.remove("on"),Ni.setAttribute("aria-hidden","true"),setTimeout(()=>{n===Ss&&(G.transition=!1)},420)}))},330)}function yh(){if(!G.entered){bs(!1);return}G.playing&&!G.frozen?G.playing=!1:(G.frozen=!1,G.p>=.9995&&(G.p=0),G.playing=!0),cn(),Zn(G.playing?"巡游继续":"已暂停 · 画面仍可拖动环顾",1500)}function wh(i=!1){Rl(!G.labels),i&&Zn(G.labels?"已开启自然标注":"已关闭自然标注",1500)}async function Sh(){zi||(zi=B0());const i=!G.sound;try{await zi.setEnabled(i),i&&zi.setMode(Rr.audio),G.sound=i,i&&Zn("环境声已开启 · 风声、鸟鸣与虫吟",2e3)}catch(t){console.warn("audio unavailable",t),G.sound=!1,Zn("当前环境无法播放声音",2e3)}jt("soundBtn").classList.toggle("is-on",G.sound),jt("soundBtn").setAttribute("aria-pressed",G.sound?"true":"false")}function bh(){const i=document.documentElement;document.fullscreenElement?document.exitFullscreen?.():i.requestFullscreen?.().catch(()=>Zn("无法进入全屏模式",1600))}document.addEventListener("fullscreenchange",()=>{jt("fullBtn").classList.toggle("is-on",!!document.fullscreenElement)});function Zn(i,t=2400){Mo&&(Mo.textContent=i,Mo.classList.add("show"),clearTimeout(mh),mh=setTimeout(()=>Mo.classList.remove("show"),t))}function Yc(){G.lookYaw=0,G.lookPitch=0,G.zoom=1,G.lastInteract=-1e9}function Pi(i,t){const e=jt("loaderBar"),n=jt("loaderText"),s=jt("loaderPct");e&&(e.style.width=i+"%"),n&&(n.textContent=t),s&&(s.textContent=String(Math.round(i)).padStart(2,"0")+"%")}function g_(){const i=jt("enterBtn");i.disabled=!1,i.classList.add("is-ready"),i.querySelector(".enter-label").textContent="俯身，进入草丛",Bi.classList.add("is-ready"),Pi(100,"五个场景已就绪 · 点击进入"),jt("introFoot").textContent="全程序化生成 · 无外部模型与贴图 · 建议佩戴耳机并全屏"}function bs(i=!1){G.entered||(G.entered=!0,document.body.classList.add("entered"),Bi.classList.add("out"),k0?Bi.hidden=!0:setTimeout(()=>{Bi.hidden=!0},950),i||(G.frozen||(G.p>=.9995&&(G.p=0),G.playing=!0),setTimeout(()=>Zn("拖动画面环顾四周 · 滚轮缩放 · 双击复位",4400),1e3)),cn())}function H0(i){i=zt(i,0,Wi-.001);let t=0;for(let n=0;n<Ne.length;n++){if(i<Tr[n]+Ne[n].duration){t=n;break}t=n}const e=zt((i-Tr[t])/Ne[t].duration,0,.9999);return{idx:t,p:e}}function W0(i,t=!1){const{idx:e,p:n}=H0(i);e!==G.chapter?Gi(e,{p:n}):(G.p=n,na(0,!0)),G.frozen=!1}function v_(i){!G.entered||G.transition||i.target.closest(".track-tick")||(i.preventDefault(),G.scrubbing=!0,V0=G.playing&&!G.frozen,G.playing=!1,Fi.setPointerCapture?.(i.pointerId),W0(X0(i),!0),cn())}function X0(i){const t=jt("trackRail").getBoundingClientRect();return zt((i.clientX-t.left)/t.width,0,1)*Wi}function x_(i){G.scrubbing&&W0(X0(i),!0)}function Th(i){if(G.scrubbing){G.scrubbing=!1;try{Fi.releasePointerCapture?.(i.pointerId)}catch{}G.playing=V0,cn()}}function __(){jt("enterBtn").addEventListener("click",()=>bs(!1)),jt("labelsBtn").addEventListener("click",()=>wh(!0)),jt("soundBtn").addEventListener("click",()=>Sh()),jt("fullBtn").addEventListener("click",()=>bh()),jt("playBtn").addEventListener("click",()=>yh()),ea.addEventListener("click",t=>{const e=t.target.closest(".rail-item");e&&(lr(Number(e.dataset.i),{play:!0,p:0}),G.entered||bs(!1))}),Tl.addEventListener("click",t=>{const e=t.target.closest(".track-tick");e&&(t.stopPropagation(),lr(Number(e.dataset.i),{play:!0,p:0}))}),Fi.addEventListener("pointerdown",v_),Fi.addEventListener("pointermove",x_),Fi.addEventListener("pointerup",Th),Fi.addEventListener("pointercancel",Th),Vn.addEventListener("pointerdown",t=>{!G.entered||G.transition||(cr=!0,Wa=t.clientX,Xa=t.clientY,Vn.setPointerCapture?.(t.pointerId),G.lastInteract=performance.now(),document.body.classList.add("is-dragging"))}),Vn.addEventListener("pointermove",t=>{if(!cr)return;const e=t.clientX-Wa,n=t.clientY-Xa;Wa=t.clientX,Xa=t.clientY,G.lookYaw=zt(G.lookYaw-e*.0042,-.95,.95),G.lookPitch=zt(G.lookPitch-n*.0036,-.55,.55),G.lastInteract=performance.now()});const i=t=>{if(cr){cr=!1,G.lastInteract=performance.now(),document.body.classList.remove("is-dragging");try{Vn.releasePointerCapture?.(t.pointerId)}catch{}}};Vn.addEventListener("pointerup",i),Vn.addEventListener("pointercancel",i),Vn.addEventListener("wheel",t=>{G.entered&&(t.preventDefault(),G.zoom=zt(G.zoom*Math.exp(-t.deltaY*.0011),.78,1.42),G.lastInteract=performance.now())},{passive:!1}),Vn.addEventListener("dblclick",()=>{Yc(),Zn("视角已复位",1400)}),window.addEventListener("keydown",t=>{if(!(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA"))){if(!G.entered){(t.key==="Enter"||t.key===" ")&&G.loaded&&(t.preventDefault(),bs(!1));return}t.code==="Space"?(t.preventDefault(),yh()):t.key==="ArrowRight"?(t.preventDefault(),lr(G.chapter+1,{play:!0,p:0})):t.key==="ArrowLeft"?(t.preventDefault(),lr(G.chapter-1,{play:!0,p:0})):t.key==="l"||t.key==="L"?wh(!0):t.key==="m"||t.key==="M"?Sh():t.key==="f"||t.key==="F"?bh():t.key.toLowerCase()==="r"?(Yc(),Zn("视角已复位",1200)):(t.key==="h"||t.key==="H")&&(document.body.classList.toggle("ui-hidden"),Zn(document.body.classList.contains("ui-hidden")?"界面已隐藏 · 按 H 恢复":"界面已显示",1500))}})}const An=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function M_(){const i=performance.now();u_(),Cl(),Pi(4,"正在校准微距镜头…"),await An(),ai={};for(const o of["dawn","goldenLeaf","forestGold"])ai[o]=zc(De,Ii[o],3+o.length),await An();Ri.env=Math.round(performance.now()-i),Pi(26,"正在铺开草甸、露珠与三叶草…"),await An(),Ri.beforeField=Math.round(performance.now()-i),ar={},ar.field=X1(De,Ii.dawn),Ri.field=Math.round(performance.now()-i),await An(),Pi(54,"正在雕刻叶脉、绒毛与露珠…"),await An(),ar.leaf=e_(De,Ii.goldenLeaf),Ri.leaf=Math.round(performance.now()-i),await An(),Pi(78,"正在种下苔藓、蕨类与菌盖…"),await An(),ar.forest=r_(De,Ii.forestGold),Ri.forest=Math.round(performance.now()-i),await An(),Pi(94,"正在等待第一缕光穿过林冠…"),await An(),zi=B0(),__();const t=Ue.get("chapter")??Ue.get("view")??null;let e=0;if(t!==null){const o=Zc(t);o>=0&&(e=o)}let n=Ue.has("p")?parseFloat(Ue.get("p")):0;isFinite(n)||(n=0),k0&&document.body.classList.add("still"),G.frozen=Ue.get("freeze")==="1",G.playing=!G.frozen,G.worldTime=Ue.has("t")&&parseFloat(Ue.get("t"))||0,Rl(Ue.get("labels")!=="0"),Ue.get("ui")==="0"&&document.body.classList.add("ui-hidden"),Gi(e,{p:n}),Pi(100,"场景已就绪"),G.loaded=!0,g_(),(Ue.get("skipintro")==="1"||Ue.get("ui")==="0"||G.frozen||Ue.get("autoplay")==="1")&&bs(!0),Hc=performance.now(),requestAnimationFrame(q0);const r=y_();window.__app=r,r.ready=!0,document.body.classList.add("loaded"),Ri.ready=Math.round(performance.now()-i),setTimeout(async()=>{for(const o of["meadow","forestNight"])ai[o]||(await An(),ai[o]||(ai[o]=zc(De,Ii[o],3+o.length)))},1400)}function Zc(i){if(i==null)return-1;const t=String(i).toLowerCase();for(let e=0;e<Ne.length;e++)if(Ne[e].id===t||Ne[e].num===t||String(e)===t)return e;return-1}function y_(){return{ready:!1,error:null,chapters:Ne.map(i=>i.id),view(i){return this.go(i)},go(i){const t=typeof i=="number"?i:Zc(i);return t<0?!1:(this.seekFree(t,0,G.worldTime,!0),!0)},seek(i,t=0,e=null){const n=typeof i=="number"?i:Zc(i);return n<0?!1:(Ss++,G.transition=!1,Ni.classList.remove("on"),G.frozen=!0,G.playing=!1,G.scrubbing=!1,e!==null&&(G.worldTime=e),Gi(n,{p:t}),G.frozen=!0,G.playing=!1,cn(),!0)},seekFree(i,t,e,n){Ss++,G.transition=!1,Ni.classList.remove("on"),G.frozen=!1,G.worldTime=e??G.worldTime,Gi(i,{p:t}),G.playing=!!n,cn()},seekFrame(i,t=24){const e=zt(i/t,0,Wi-.001),{idx:n,p:s}=H0(e);return Ss++,G.transition=!1,Ni.classList.remove("on"),G.frozen=!0,G.playing=!1,G.worldTime=e,Gi(n,{p:s}),G.frozen=!0,G.playing=!1,cn(),!0},setTime(i){return G.worldTime=Number(i)||0,G.frozen&&Fs.update(G.worldTime,0),!0},setProgress(i){return G.p=zt(Number(i)||0,0,1),na(0,!0),!0},freeze(i=!0){return G.frozen=!!i,i&&(G.playing=!1),cn(),G.frozen},play(i=!0){return G.frozen=!1,G.playing=!!i,cn(),G.playing},enter(){document.body.classList.remove("ui-hidden"),bs(!0),G.frozen||(G.playing=!0,cn())},setUI(i){document.body.classList.toggle("ui-hidden",!i)},setLabels(i){return Rl(i),G.labels},theme(){return Ho.key},resetView:Yc,state(){return{chapter:Rr.id,index:G.chapter,theme:Ho.key,p:G.p,playing:G.playing,frozen:G.frozen,labels:G.labels,worldTime:G.worldTime,fov:ge.fov,cameraPos:ge.position.toArray().map(i=>+i.toFixed(4)),focus:+wn.uniforms.focus.value.toFixed(4),transition:G.transition,entered:G.entered,ui:!document.body.classList.contains("ui-hidden"),lookYaw:+G.lookYaw.toFixed(3),lookPitch:+G.lookPitch.toFixed(3),zoom:+G.zoom.toFixed(3),sound:G.sound}},timings:Ri,debug(){return{calls:De.info.render.calls,triangles:De.info.render.triangles,geometries:De.info.memory.geometries,textures:De.info.memory.textures}},probe(i){const t=Fs.getAnchor(i),e=t.clone().project(ge);return{world:t.toArray(),screen:[(e.x*.5+.5)*innerWidth,(-e.y*.5+.5)*innerHeight,e.z],cam:ge.position.toArray()}}}}function q0(i){let t=(i-Hc)/1e3;Hc=i,t>0||(t=.016),t=Math.min(t,.05);const e=G.frozen?0:t;G.frozen||(G.worldTime+=e);const n=Rr;if(G.playing&&!G.frozen&&!G.transition&&!G.scrubbing&&(G.p+=e/n.duration,G.p>=1&&(G.p=1,lr(G.chapter+1,{play:!0,p:0}))),Fs&&(Fs.update(G.worldTime,e),na(t,!1),m_(),Hn.uniforms.uTime.value=G.worldTime,pi.render(t)),w_(),!gh&&!Ue.has("dpr")&&Ue.get("adaptive")!=="0"&&G.entered&&(vh++,vh>40)){ms.push(t),ms.length>90&&ms.shift();const s=ms.reduce((r,o)=>r+o,0)/ms.length;ms.length>=80&&s>.042&&!document.hidden&&(Al=1,gh=!0,Cl())}requestAnimationFrame(q0)}function w_(){const i=Rr,t=Tr[G.chapter]+zt(G.p,0,1)*i.duration,e=zt(t/Wi,0,1)*100,n=jt("trackFill");n.style.transform=`scaleX(${(e/100).toFixed(4)})`,jt("trackKnob").style.left=e.toFixed(2)+"%";const s=ea.querySelector(".rail-item.is-active .rail-fill");s&&(s.style.transform=`scaleX(${zt(G.p,0,1).toFixed(4)})`);const r=Po(t)+" / "+Po(Wi);r!==Wc&&(Wc=r,jt("timeNow").textContent=Po(t));const o=(ge.position.y*100+(i.hud.altOffset||0)).toFixed(1)+" cm";o!==Xc&&(Xc=o,jt("hudAlt").textContent=o);const a=wn.uniforms.focus.value,c=(a<.995?a.toFixed(2):a.toFixed(1))+" m";c!==qc&&(qc=c,jt("hudFocus").textContent=c),d_(),Fi.setAttribute("aria-valuenow",String(Math.round(e)))}window.__app={ready:!1,error:null};M_().catch(i=>{console.error(i),window.__app.error=String(i&&i.stack||i),G0("场景生成时遇到问题："+(i&&i.message?i.message:i))});

var bo="170",un={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},dn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fc=0,Xo=1,Oc=2;var Ql=1,zc=2,yi=3,Fi=0,It=1,Bt=2,Bi=0,Si=1,ti=2,Yo=3,Zo=4,Hc=5,Qi=100,Vc=101,Gc=102,Wc=103,qc=104,$c=200,Xc=201,Yc=202,Zc=203,ia=204,na=205,Kc=206,jc=207,Jc=208,Qc=209,eh=210,th=211,ih=212,nh=213,sh=214,sa=0,ra=1,aa=2,Ln=3,oa=4,la=5,ca=6,ha=7,ec=0,rh=1,ah=2,li=0,oh=1,lh=2,ch=3,hh=4,uh=5,dh=6,ph=7;var tc=300,Un=301,Nn=302,ua=303,da=304,dr=306,pa=1e3,nn=1001,fa=1002,ei=1003,fh=1004;var fs=1005;var oi=1006,Tr=1007;var sn=1008;var wi=1009,ic=1010,nc=1011,rs=1012,xo=1013,rn=1014,bi=1015,cs=1016,So=1017,Mo=1018,Bn=1020,sc=35902,rc=1021,ac=1022,Qt=1023,oc=1024,lc=1025,In=1026,Fn=1027,cc=1028,wo=1029,hc=1030,Ao=1031;var Eo=1033,zs=33776,Hs=33777,Vs=33778,Gs=33779,ma=35840,_a=35841,ga=35842,va=35843,ya=36196,ba=37492,xa=37496,Sa=37808,Ma=37809,wa=37810,Aa=37811,Ea=37812,Ta=37813,Ca=37814,Pa=37815,Ra=37816,Ia=37817,ka=37818,Da=37819,La=37820,Ua=37821,Ws=36492,Na=36494,Ba=36495,uc=36283,Fa=36284,Oa=36285,za=36286;var qs=2300,Ha=2301,Cr=2302,Ko=2400,jo=2401,Jo=2402;var mh=3200,_h=3201;var gh=0,vh=1,Ni="",Wt="srgb",Vn="srgb-linear",pr="linear",Ze="srgb";var mn=7680;var Qo=519,yh=512,bh=513,xh=514,dc=515,Sh=516,Mh=517,wh=518,Ah=519,el=35044;var tl="300 es",xi=2e3,$s=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=1234567,is=Math.PI/180,as=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xt[s&255]+xt[s>>8&255]+xt[s>>16&255]+xt[s>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function To(s,e){return(s%e+e)%e}function Eh(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Th(s,e,t){return s!==e?(t-s)/(e-s):0}function ns(s,e,t){return(1-t)*s+t*e}function Ch(s,e,t,i){return ns(s,e,1-Math.exp(-t*i))}function Ph(s,e=1){return e-Math.abs(To(s,e*2)-e)}function Rh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ih(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function kh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Dh(s,e){return s+Math.random()*(e-s)}function Lh(s){return s*(.5-Math.random())}function Uh(s){s!==void 0&&(il=s);let e=il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nh(s){return s*is}function Bh(s){return s*as}function Fh(s){return(s&s-1)===0&&s!==0}function Oh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hh(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(n){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*_,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*_,o*c);break;case"ZYZ":s.set(l*_,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function At(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yt={DEG2RAD:is,RAD2DEG:as,generateUUID:Gn,clamp:Mt,euclideanModulo:To,mapLinear:Eh,inverseLerp:Th,lerp:ns,damp:Ch,pingpong:Ph,smoothstep:Rh,smootherstep:Ih,randInt:kh,randFloat:Dh,randFloatSpread:Lh,seededRandom:Uh,degToRad:Nh,radToDeg:Bh,isPowerOfTwo:Fh,ceilPowerOfTwo:Oh,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Hh,normalize:At,denormalize:Pn},Ue=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],_=i[8],g=n[0],m=n[3],p=n[6],y=n[1],v=n[4],x=n[7],P=n[2],E=n[5],A=n[8];return r[0]=a*g+o*y+l*P,r[3]=a*m+o*v+l*E,r[6]=a*p+o*x+l*A,r[1]=c*g+u*y+d*P,r[4]=c*m+u*v+d*E,r[7]=c*p+u*x+d*A,r[2]=h*g+f*y+_*P,r[5]=h*m+f*v+_*E,r[8]=h*p+f*x+_*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,_=t*d+i*h+n*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=d*g,e[1]=(n*c-u*i)*g,e[2]=(o*i-n*a)*g,e[3]=h*g,e[4]=(u*t-n*l)*g,e[5]=(n*r-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pr.makeScale(e,t)),this}rotate(e){return this.premultiply(Pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pr=new ke;function pc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vh(){let s=Xs("canvas");return s.style.display="block",s}var nl={};function es(s){s in nl||(nl[s]=!0,console.warn(s))}function Gh(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Wh(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qh(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var We={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ze&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ze&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?pr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sl=[.64,.33,.3,.6,.15,.06],rl=[.2126,.7152,.0722],al=[.3127,.329],ol=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Vn]:{primaries:sl,whitePoint:al,transfer:pr,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:sl,whitePoint:al,transfer:Ze,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}});var _n,Va=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_n===void 0&&(_n=Xs("canvas")),_n.width=e.width,_n.height=e.height;let i=_n.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_n}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$h=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Rr(n[a].image)):r.push(Rr(n[a]))}else r=Rr(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xh=0,qt=class s extends Ai{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=nn,n=nn,r=oi,a=sn,o=Qt,l=wi,c=s.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Gn(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case nn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case nn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=tc;qt.DEFAULT_ANISOTROPY=1;var je=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,P=(p+1)/2,E=(u+h)/4,A=(d+g)/4,C=(_+m)/4;return v>x&&v>P?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=E/i,r=A/i):x>P?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=E/n,r=C/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=A/r,n=C/r),this.set(i,n,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Ai{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new qt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ys(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Ga{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zs=class extends qt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends qt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],h=r[a+0],f=r[a+1],_=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==h||c!==f||u!==_){let m=1-o,p=l*h+c*f+u*_+d*g,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),E=Math.atan2(P,p*y);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}let x=o*y;if(l=l*m+h*x,c=c*m+f*x,u=u*m+_*x,d=d*m+g*x,m===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=P,c*=P,u*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],h=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*d+l*f-c*h,e[t+1]=l*_+u*h+c*d-o*f,e[t+2]=c*_+u*f+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),h=l(i/2),f=l(n/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=n*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ir.copy(this).projectOnVector(e),this.sub(Ir)}reflect(e){return this.sub(Ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ir=new H,cl=new Ft,an=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ms.copy(i.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zn),_s.subVectors(this.max,Zn),gn.subVectors(e.a,Zn),vn.subVectors(e.b,Zn),yn.subVectors(e.c,Zn),Ri.subVectors(vn,gn),Ii.subVectors(yn,vn),$i.subVectors(gn,yn);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!kr(t,gn,vn,yn,_s)||(t=[1,0,0,0,1,0,0,0,1],!kr(t,gn,vn,yn,_s))?!1:(gs.crossVectors(Ri,Ii),t=[gs.x,gs.y,gs.z],kr(t,gn,vn,yn,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new H,new H,new H,new H,new H,new H,new H,new H],Zt=new H,ms=new an,gn=new H,vn=new H,yn=new H,Ri=new H,Ii=new H,$i=new H,Zn=new H,_s=new H,gs=new H,Xi=new H;function kr(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Xi.fromArray(s,r);let o=n.x*Math.abs(Xi.x)+n.y*Math.abs(Xi.y)+n.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=i.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yh=new an,Kn=new H,Dr=new H,on=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yh.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kn.subVectors(e,this.center);let t=Kn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Kn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kn.copy(e.center).add(Dr)),this.expandByPoint(Kn.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new H,Lr=new H,vs=new H,ki=new H,Ur=new H,ys=new H,Nr=new H,ln=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Lr.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Lr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ki.dot(this.direction),l=-ki.dot(vs),c=ki.lengthSq(),u=Math.abs(1-a*a),d,h,f,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let g=1/u;d*=g,h*=g,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Lr).addScaledVector(vs,h),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),n=mi.dot(mi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,n,r){Ur.subVectors(t,e),ys.subVectors(i,e),Nr.crossVectors(Ur,ys);let a=this.direction.dot(Nr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);let l=o*this.direction.dot(ys.crossVectors(ki,ys));if(l<0)return null;let c=o*this.direction.dot(Ur.cross(ki));if(c<0||l+c>a)return null;let u=-o*ki.dot(Nr);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class s{constructor(e,t,i,n,r,a,o,l,c,u,d,h,f,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,u,d,h,f,_,g,m)}set(e,t,i,n,r,a,o,l,c,u,d,h,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/bn.setFromMatrixColumn(e,0).length(),r=1/bn.setFromMatrixColumn(e,1).length(),a=1/bn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,_=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+_*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,_=c*u,g=c*d;t[0]=h+g*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,_=c*u,g=c*d;t[0]=h-g*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,_=o*u,g=o*d;t[0]=l*u,t[4]=_*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-h*d,t[8]=_*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+_,t[10]=h-g*d}else if(e.order==="XZY"){let h=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=a*u,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Kh)}lookAt(e,t,i){let n=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Di.crossVectors(i,Ut),Di.lengthSq()===0&&(Math.abs(i.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Di.crossVectors(i,Ut)),Di.normalize(),bs.crossVectors(Ut,Di),n[0]=Di.x,n[4]=bs.x,n[8]=Ut.x,n[1]=Di.y,n[5]=bs.y,n[9]=Ut.y,n[2]=Di.z,n[6]=bs.z,n[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],_=i[2],g=i[6],m=i[10],p=i[14],y=i[3],v=i[7],x=i[11],P=i[15],E=n[0],A=n[4],C=n[8],w=n[12],S=n[1],k=n[5],G=n[9],R=n[13],L=n[2],Y=n[6],I=n[10],V=n[14],N=n[3],K=n[7],ne=n[11],te=n[15];return r[0]=a*E+o*S+l*L+c*N,r[4]=a*A+o*k+l*Y+c*K,r[8]=a*C+o*G+l*I+c*ne,r[12]=a*w+o*R+l*V+c*te,r[1]=u*E+d*S+h*L+f*N,r[5]=u*A+d*k+h*Y+f*K,r[9]=u*C+d*G+h*I+f*ne,r[13]=u*w+d*R+h*V+f*te,r[2]=_*E+g*S+m*L+p*N,r[6]=_*A+g*k+m*Y+p*K,r[10]=_*C+g*G+m*I+p*ne,r[14]=_*w+g*R+m*V+p*te,r[3]=y*E+v*S+x*L+P*N,r[7]=y*A+v*k+x*Y+P*K,r[11]=y*C+v*G+x*I+P*ne,r[15]=y*w+v*R+x*V+P*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*d-n*c*d-r*o*h+i*c*h+n*o*f-i*l*f)+g*(+t*l*f-t*c*h+r*a*h-n*a*f+n*c*u-r*l*u)+m*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*u-i*c*u)+p*(-n*o*u-t*l*d+t*o*h+n*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],y=d*m*c-g*h*c+g*l*f-o*m*f-d*l*p+o*h*p,v=_*h*c-u*m*c-_*l*f+a*m*f+u*l*p-a*h*p,x=u*g*c-_*d*c+_*o*f-a*g*f-u*o*p+a*d*p,P=_*d*l-u*g*l-_*o*h+a*g*h+u*o*m-a*d*m,E=t*y+i*v+n*x+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=y*A,e[1]=(g*h*r-d*m*r-g*n*f+i*m*f+d*n*p-i*h*p)*A,e[2]=(o*m*r-g*l*r+g*n*c-i*m*c-o*n*p+i*l*p)*A,e[3]=(d*l*r-o*h*r-d*n*c+i*h*c+o*n*f-i*l*f)*A,e[4]=v*A,e[5]=(u*m*r-_*h*r+_*n*f-t*m*f-u*n*p+t*h*p)*A,e[6]=(_*l*r-a*m*r-_*n*c+t*m*c+a*n*p-t*l*p)*A,e[7]=(a*h*r-u*l*r+u*n*c-t*h*c-a*n*f+t*l*f)*A,e[8]=x*A,e[9]=(_*d*r-u*g*r-_*i*f+t*g*f+u*i*p-t*d*p)*A,e[10]=(a*g*r-_*o*r+_*i*c-t*g*c-a*i*p+t*o*p)*A,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*f-t*o*f)*A,e[12]=P*A,e[13]=(u*g*n-_*d*n+_*i*h-t*g*h-u*i*m+t*d*m)*A,e[14]=(_*o*n-a*g*n-_*i*l+t*g*l+a*i*m-t*o*m)*A,e[15]=(a*d*n-u*o*n+u*i*l-t*d*l-a*i*h+t*o*h)*A,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,_=r*d,g=a*u,m=a*d,p=o*d,y=l*c,v=l*u,x=l*d,P=i.x,E=i.y,A=i.z;return n[0]=(1-(g+p))*P,n[1]=(f+x)*P,n[2]=(_-v)*P,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(h+p))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(_+v)*A,n[9]=(m-y)*A,n[10]=(1-(h+g))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=bn.set(n[0],n[1],n[2]).length(),a=bn.set(n[4],n[5],n[6]).length(),o=bn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Kt.copy(this);let c=1/r,u=1/a,d=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=u,Kt.elements[5]*=u,Kt.elements[6]*=u,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,t.setFromRotationMatrix(Kt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=xi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),h=(i+n)/(i-n),f,_;if(o===xi)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$s)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=xi){let l=this.elements,c=1/(t-e),u=1/(i-n),d=1/(a-r),h=(t+e)*c,f=(i+n)*u,_,g;if(o===xi)_=(a+r)*d,g=-2*d;else if(o===$s)_=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bn=new H,Kt=new ot,Zh=new H(0,0,0),Kh=new H(1,1,1),Di=new H,bs=new H,Ut=new H,hl=new ot,ul=new Ft,ii=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jh=0,dl=new H,xn=new Ft,_i=new ot,xs=new H,jn=new H,Jh=new H,Qh=new Ft,pl=new H(1,0,0),fl=new H(0,1,0),ml=new H(0,0,1),_l={type:"added"},eu={type:"removed"},Sn={type:"childadded",child:null},Br={type:"childremoved",child:null},Ot=class s extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new ii,i=new Ft,n=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ot},normalMatrix:{value:new ke}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.multiply(xn),this}rotateOnWorldAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.premultiply(xn),this}rotateX(e){return this.rotateOnAxis(pl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xs.copy(e):xs.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(jn,xs,this.up):_i.lookAt(xs,jn,this.up),this.quaternion.setFromRotationMatrix(_i),n&&(_i.extractRotation(n.matrixWorld),xn.setFromRotationMatrix(_i),this.quaternion.premultiply(xn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),Br.child=e,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,e,Jh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Ot.DEFAULT_UP=new H(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new H,gi=new H,Fr=new H,vi=new H,Mn=new H,wn=new H,gl=new H,Or=new H,zr=new H,Hr=new H,Vr=new je,Gr=new je,Wr=new je,en=class s{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),jt.subVectors(e,t),n.cross(jt);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){jt.subVectors(n,t),gi.subVectors(i,t),Fr.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(gi),l=jt.dot(Fr),c=gi.dot(gi),u=gi.dot(Fr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Vr.setScalar(0),Gr.setScalar(0),Wr.setScalar(0),Vr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,i),Wr.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Vr,r.x),a.addScaledVector(Gr,r.y),a.addScaledVector(Wr,r.z),a}static isFrontFacing(e,t,i,n){return jt.subVectors(i,t),gi.subVectors(e,t),jt.cross(gi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),jt.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Mn.subVectors(n,i),wn.subVectors(r,i),Or.subVectors(e,i);let l=Mn.dot(Or),c=wn.dot(Or);if(l<=0&&c<=0)return t.copy(i);zr.subVectors(e,n);let u=Mn.dot(zr),d=wn.dot(zr);if(u>=0&&d<=u)return t.copy(n);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Mn,a);Hr.subVectors(e,r);let f=Mn.dot(Hr),_=wn.dot(Hr);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(wn,o);let m=u*_-f*d;if(m<=0&&d-u>=0&&f-_>=0)return gl.subVectors(r,n),o=(d-u)/(d-u+(f-_)),t.copy(n).addScaledVector(gl,o);let p=1/(m+g+h);return a=g*p,o=h*p,t.copy(i).addScaledVector(Mn,a).addScaledVector(wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function qr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=We.workingColorSpace){return this.r=e,this.g=t,this.b=i,We.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=We.workingColorSpace){if(e=To(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=qr(a,r,e+1/3),this.g=qr(a,r,e),this.b=qr(a,r,e-1/3)}return We.toWorkingColorSpace(this,n),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=fc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return We.fromWorkingColorSpace(St.copy(this),e),Math.round(Mt(St.r*255,0,255))*65536+Math.round(Mt(St.g*255,0,255))*256+Math.round(Mt(St.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(St.copy(this),t);let i=St.r,n=St.g,r=St.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Wt){We.fromWorkingColorSpace(St.copy(this),e);let t=St.r,i=St.g,n=St.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Ss);let i=ns(Li.h,Ss.h,t),n=ns(Li.s,Ss.s,t),r=ns(Li.l,Ss.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new Me;Me.NAMES=fc;var tu=0,Oi=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Gn(),this.name="",this.blending=Si,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=na,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mn,this.stencilZFail=mn,this.stencilZPass=mn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ia&&(i.blendSrc=this.blendSrc),this.blendDst!==na&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ln&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dt=new H,Ms=new Ue,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=el,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),n=At(n,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var js=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Js=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},iu=0,Gt=new ot,$r=new Ot,An=new H,Nt=new an,Jn=new an,vt=new H,ut=class s extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pc(e)?Js:js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,i){return Gt.makeTranslation(e,t,i),this.applyMatrix4(Gt),this}scale(e,t,i){return Gt.makeScale(e,t,i),this.applyMatrix4(Gt),this}lookAt(e){return $r.lookAt(e),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(An).negate(),this.translate(An.x,An.y,An.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{for(let i=0,n=t.count;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jn.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Nt.min,Jn.min),Nt.expandByPoint(vt),vt.addVectors(Nt.max,Jn.max),Nt.expandByPoint(vt)):(Nt.expandByPoint(Jn.min),Nt.expandByPoint(Jn.max))}Nt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vt.fromBufferAttribute(o,c),l&&(An.fromBufferAttribute(e,c),vt.add(An)),n=Math.max(n,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new H,l[C]=new H;let c=new H,u=new H,d=new H,h=new Ue,f=new Ue,_=new Ue,g=new H,m=new H;function p(C,w,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),h.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,S),u.sub(c),d.sub(c),f.sub(h),_.sub(h);let k=1/(f.x*_.y-_.x*f.y);isFinite(k)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(k),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(k),o[C].add(g),o[w].add(g),o[S].add(g),l[C].add(m),l[w].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,w=y.length;C<w;++C){let S=y[C],k=S.start,G=S.count;for(let R=k,L=k+G;R<L;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new H,x=new H,P=new H,E=new H;function A(C){P.fromBufferAttribute(n,C),E.copy(P);let w=o[C];v.copy(w),v.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(E,w);let k=x.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,k)}for(let C=0,w=y.length;C<w;++C){let S=y[C],k=S.start,G=S.count;for(let R=k,L=k+G;R<L;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let n=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){let _=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);n.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)h[_++]=c[f++]}return new Je(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=new ot,Yi=new ln,ws=new on,yl=new H,As=new H,Es=new H,Ts=new H,Xr=new H,Cs=new H,bl=new H,Ps=new H,pt=class extends Ot{constructor(e=new ut,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Xr.fromBufferAttribute(d,e),a?Cs.addScaledVector(Xr,u):Cs.addScaledVector(Xr.sub(t),u))}t.add(Cs)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere),ws.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ws.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ws,yl)===null||Yi.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(vl.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(vl),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){let m=h[_],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,P=v;x<P;x+=3){let E=o.getX(x),A=o.getX(x+1),C=o.getX(x+2);n=Rs(this,p,e,i,c,u,d,E,A,C),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);n=Rs(this,a,e,i,c,u,d,y,v,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){let m=h[_],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,P=v;x<P;x+=3){let E=x,A=x+1,C=x+2;n=Rs(this,p,e,i,c,u,d,E,A,C),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=m,v=m+1,x=m+2;n=Rs(this,a,e,i,c,u,d,y,v,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function nu(s,e,t,i,n,r,a,o){let l;if(e.side===It?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Fi,o),l===null)return null;Ps.copy(o),Ps.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ps);return c<t.near||c>t.far?null:{distance:c,point:Ps.clone(),object:s}}function Rs(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,As),s.getVertexPosition(l,Es),s.getVertexPosition(c,Ts);let u=nu(s,e,t,i,As,Es,Ts,bl);if(u){let d=new H;en.getBarycoord(bl,As,Es,Ts,d),n&&(u.uv=en.getInterpolatedAttribute(n,o,l,c,d,new Ue)),r&&(u.uv1=en.getInterpolatedAttribute(r,o,l,c,d,new Ue)),a&&(u.normal=en.getInterpolatedAttribute(a,o,l,c,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};en.getNormal(As,Es,Ts,h.normal),u.face=h,u.barycoord=d}return u}var os=class s extends ut{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,n,a,2),_("x","z","y",1,-1,e,i,-t,n,a,3),_("x","y","z",1,-1,e,t,i,n,r,4),_("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function _(g,m,p,y,v,x,P,E,A,C,w){let S=x/A,k=P/C,G=x/2,R=P/2,L=E/2,Y=A+1,I=C+1,V=0,N=0,K=new H;for(let ne=0;ne<I;ne++){let te=ne*k-R;for(let le=0;le<Y;le++){let Te=le*S-G;K[g]=Te*y,K[m]=te*v,K[p]=L,c.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[p]=E>0?1:-1,u.push(K.x,K.y,K.z),d.push(le/A),d.push(1-ne/C),V+=1}}for(let ne=0;ne<C;ne++)for(let te=0;te<A;te++){let le=h+te+Y*ne,Te=h+te+Y*(ne+1),X=h+(te+1)+Y*(ne+1),ee=h+(te+1)+Y*ne;l.push(le,Te,ee),l.push(Te,X,ee),N+=6}o.addGroup(f,N,w),f+=N,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zn(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Et(s){let e={};for(let t=0;t<s.length;t++){let i=zn(s[t]);for(let n in i)e[n]=i[n]}return e}function su(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var ru={clone:zn,merge:Et},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends Oi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zn(e.uniforms),this.uniformsGroups=su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qs=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new H,xl=new Ue,Sl=new Ue,Tt=class extends Qs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,xl,Sl),t.subVectors(Sl,xl)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(is*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},En=-90,Tn=1,qa=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Tt(En,Tn,e,t);n.layers=this.layers,this.add(n);let r=new Tt(En,Tn,e,t);r.layers=this.layers,this.add(r);let a=new Tt(En,Tn,e,t);a.layers=this.layers,this.add(a);let o=new Tt(En,Tn,e,t);o.layers=this.layers,this.add(o);let l=new Tt(En,Tn,e,t);l.layers=this.layers,this.add(l);let c=new Tt(En,Tn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},er=class extends qt{constructor(e,t,i,n,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Un,super(e,t,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new er(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new os(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:Bi});r.uniforms.tEquirect.value=t;let a=new pt(n,r),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=oi),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Yr=new H,lu=new H,cu=new ke,Jt=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Yr.subVectors(i,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cu.getNormalMatrix(e),n=this.coplanarPoint(Yr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new on,Is=new H,tr=class{constructor(e=new Jt,t=new Jt,i=new Jt,n=new Jt,r=new Jt,a=new Jt){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],u=n[5],d=n[6],h=n[7],f=n[8],_=n[9],g=n[10],m=n[11],p=n[12],y=n[13],v=n[14],x=n[15];if(i[0].setComponents(l-r,h-c,m-f,x-p).normalize(),i[1].setComponents(l+r,h+c,m+f,x+p).normalize(),i[2].setComponents(l+a,h+u,m+_,x+y).normalize(),i[3].setComponents(l-a,h-u,m-_,x-y).normalize(),i[4].setComponents(l-o,h-d,m-g,x-v).normalize(),t===xi)i[5].setComponents(l+o,h+d,m+g,x+v).normalize();else if(t===$s)i[5].setComponents(o,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Is.x=n.normal.x>0?e.max.x:e.min.x,Is.y=n.normal.y>0?e.max.y:e.min.y,Is.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _c(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function hu(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<d.length;f++){let _=d[h],g=d[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,_=d.length;f<_;f++){let g=d[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var zi=class s extends ut{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=e/o,h=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let y=p*h-a;for(let v=0;v<c;v++){let x=v*d-r;_.push(x,-y,0),g.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,x=y+c*(p+1),P=y+1+c*(p+1),E=y+1+c*p;f.push(v,x,E),f.push(x,P,E)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,du=`#ifdef USE_ALPHAHASH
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
#endif`,pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gu=`#ifdef USE_AOMAP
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
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yu=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lu=`#define PI 3.141592653589793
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
} // validated`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nu=`vec3 transformedNormal = objectNormal;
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
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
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
}`,Qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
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
#endif`,cd=`struct PhysicalMaterial {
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
}`,hd=`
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`#ifdef USE_MORPHTARGETS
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
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dd=`#ifdef USE_NORMALMAP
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
#endif`,Ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Od=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Bp=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,Op=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:uu,alphahash_pars_fragment:du,alphamap_fragment:pu,alphamap_pars_fragment:fu,alphatest_fragment:mu,alphatest_pars_fragment:_u,aomap_fragment:gu,aomap_pars_fragment:vu,batching_pars_vertex:yu,batching_vertex:bu,begin_vertex:xu,beginnormal_vertex:Su,bsdfs:Mu,iridescence_fragment:wu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Eu,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:Cu,clipping_planes_vertex:Pu,color_fragment:Ru,color_pars_fragment:Iu,color_pars_vertex:ku,color_vertex:Du,common:Lu,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Nu,displacementmap_pars_vertex:Bu,displacementmap_vertex:Fu,emissivemap_fragment:Ou,emissivemap_pars_fragment:zu,colorspace_fragment:Hu,colorspace_pars_fragment:Vu,envmap_fragment:Gu,envmap_common_pars_fragment:Wu,envmap_pars_fragment:qu,envmap_pars_vertex:$u,envmap_physical_pars_fragment:nd,envmap_vertex:Xu,fog_vertex:Yu,fog_pars_vertex:Zu,fog_fragment:Ku,fog_pars_fragment:ju,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:Qu,lights_lambert_fragment:ed,lights_lambert_pars_fragment:td,lights_pars_begin:id,lights_toon_fragment:sd,lights_toon_pars_fragment:rd,lights_phong_fragment:ad,lights_phong_pars_fragment:od,lights_physical_fragment:ld,lights_physical_pars_fragment:cd,lights_fragment_begin:hd,lights_fragment_maps:ud,lights_fragment_end:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:fd,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:_d,map_fragment:gd,map_pars_fragment:vd,map_particle_fragment:yd,map_particle_pars_fragment:bd,metalnessmap_fragment:xd,metalnessmap_pars_fragment:Sd,morphinstance_vertex:Md,morphcolor_vertex:wd,morphnormal_vertex:Ad,morphtarget_pars_vertex:Ed,morphtarget_vertex:Td,normal_fragment_begin:Cd,normal_fragment_maps:Pd,normal_pars_fragment:Rd,normal_pars_vertex:Id,normal_vertex:kd,normalmap_pars_fragment:Dd,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Ud,clearcoat_pars_fragment:Nd,iridescence_pars_fragment:Bd,opaque_fragment:Fd,packing:Od,premultiplied_alpha_fragment:zd,project_vertex:Hd,dithering_fragment:Vd,dithering_pars_fragment:Gd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:Xd,shadowmap_vertex:Yd,shadowmask_pars_fragment:Zd,skinbase_vertex:Kd,skinning_pars_vertex:jd,skinning_vertex:Jd,skinnormal_vertex:Qd,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:ip,tonemapping_pars_fragment:np,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:fp,cube_frag:mp,depth_vert:_p,depth_frag:gp,distanceRGBA_vert:vp,distanceRGBA_frag:yp,equirect_vert:bp,equirect_frag:xp,linedashed_vert:Sp,linedashed_frag:Mp,meshbasic_vert:wp,meshbasic_frag:Ap,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Rp,meshnormal_frag:Ip,meshphong_vert:kp,meshphong_frag:Dp,meshphysical_vert:Lp,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Bp,points_vert:Fp,points_frag:Op,shadow_vert:zp,shadow_frag:Hp,sprite_vert:Vp,sprite_frag:Gp},oe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},ai={basic:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Et([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Et([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Et([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Et([oe.points,oe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Et([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Et([oe.common,oe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Et([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Et([oe.sprite,oe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Et([oe.common,oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Et([oe.lights,oe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ai.physical={uniforms:Et([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ks={r:0,b:0,g:0},Ki=new ii,Wp=new ot;function qp(s,e,t,i,n,r,a){let o=new Me(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,x=_(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),v=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let x=_(v);x&&(x.isCubeTexture||x.mapping===dr)?(u===void 0&&(u=new pt(new os(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:zn(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(Ki)),u.material.toneMapped=We.getTransfer(x.colorSpace)!==Ze,(d!==x||h!==x.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pt(new zi(2,2),new ct({name:"BackgroundMaterial",uniforms:zn(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=We.getTransfer(x.colorSpace)!==Ze,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ks,mc(s)),i.buffers.color.setClear(ks.r,ks.g,ks.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:m}}function $p(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(S,k,G,R,L){let Y=!1,I=d(R,G,k);r!==I&&(r=I,c(r.object)),Y=f(S,R,G,L),Y&&_(S,R,G,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(S,k,G,R),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function d(S,k,G){let R=G.wireframe===!0,L=i[S.id];L===void 0&&(L={},i[S.id]=L);let Y=L[k.id];Y===void 0&&(Y={},L[k.id]=Y);let I=Y[R];return I===void 0&&(I=h(l()),Y[R]=I),I}function h(S){let k=[],G=[],R=[];for(let L=0;L<t;L++)k[L]=0,G[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:R,object:S,attributes:{},index:null}}function f(S,k,G,R){let L=r.attributes,Y=k.attributes,I=0,V=G.getAttributes();for(let N in V)if(V[N].location>=0){let ne=L[N],te=Y[N];if(te===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),ne===void 0||ne.attribute!==te||te&&ne.data!==te.data)return!0;I++}return r.attributesNum!==I||r.index!==R}function _(S,k,G,R){let L={},Y=k.attributes,I=0,V=G.getAttributes();for(let N in V)if(V[N].location>=0){let ne=Y[N];ne===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor));let te={};te.attribute=ne,ne&&ne.data&&(te.data=ne.data),L[N]=te,I++}r.attributes=L,r.attributesNum=I,r.index=R}function g(){let S=r.newAttributes;for(let k=0,G=S.length;k<G;k++)S[k]=0}function m(S){p(S,0)}function p(S,k){let G=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;G[S]=1,R[S]===0&&(s.enableVertexAttribArray(S),R[S]=1),L[S]!==k&&(s.vertexAttribDivisor(S,k),L[S]=k)}function y(){let S=r.newAttributes,k=r.enabledAttributes;for(let G=0,R=k.length;G<R;G++)k[G]!==S[G]&&(s.disableVertexAttribArray(G),k[G]=0)}function v(S,k,G,R,L,Y,I){I===!0?s.vertexAttribIPointer(S,k,G,L,Y):s.vertexAttribPointer(S,k,G,R,L,Y)}function x(S,k,G,R){g();let L=R.attributes,Y=G.getAttributes(),I=k.defaultAttributeValues;for(let V in Y){let N=Y[V];if(N.location>=0){let K=L[V];if(K===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let ne=K.normalized,te=K.itemSize,le=e.get(K);if(le===void 0)continue;let Te=le.buffer,X=le.type,ee=le.bytesPerElement,he=X===s.INT||X===s.UNSIGNED_INT||K.gpuType===xo;if(K.isInterleavedBufferAttribute){let ae=K.data,Ae=ae.stride,we=K.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<N.locationSize;Fe++)p(N.location+Fe,ae.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<N.locationSize;Fe++)m(N.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Fe=0;Fe<N.locationSize;Fe++)v(N.location+Fe,te/N.locationSize,X,ne,Ae*ee,(we+te/N.locationSize*Fe)*ee,he)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<N.locationSize;ae++)p(N.location+ae,K.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<N.locationSize;ae++)m(N.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let ae=0;ae<N.locationSize;ae++)v(N.location+ae,te/N.locationSize,X,ne,te*ee,te/N.locationSize*ae*ee,he)}}else if(I!==void 0){let ne=I[V];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(N.location,ne);break;case 3:s.vertexAttrib3fv(N.location,ne);break;case 4:s.vertexAttrib4fv(N.location,ne);break;default:s.vertexAttrib1fv(N.location,ne)}}}}y()}function P(){C();for(let S in i){let k=i[S];for(let G in k){let R=k[G];for(let L in R)u(R[L].object),delete R[L];delete k[G]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let k=i[S.id];for(let G in k){let R=k[G];for(let L in R)u(R[L].object),delete R[L];delete k[G]}delete i[S.id]}function A(S){for(let k in i){let G=i[k];if(G[S.id]===void 0)continue;let R=G[S.id];for(let L in R)u(R[L].object),delete R[L];delete G[S.id]}}function C(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Xp(s,e,t){let i;function n(c){i=c}function r(c,u){s.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(s.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let _=0;_<d;_++)f+=u[_];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],u[_],h[_]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g]*h[g];t.update(_,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yp(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Qt&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function Zp(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Jt,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||_===null||_.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,v=y*4,x=p.clippingState||null;l.value=x,x=u(_,h,v,f);for(let P=0;P!==v;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,_){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==g;++v,x+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Kp(s){let e=new WeakMap;function t(a,o){return o===ua?a.mapping=Un:o===da&&(a.mapping=Nn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ua||o===da)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $a(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xa=class extends Qs{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rn=4,Ml=[.125,.215,.35,.446,.526,.582],tn=20,Zr=new Xa,wl=new Me,Kr=null,jr=0,Jr=0,Qr=!1,Ji=(1+Math.sqrt(5))/2,Cn=1/Ji,Al=[new H(-Ji,Cn,0),new H(Ji,Cn,0),new H(-Cn,0,Ji),new H(Cn,0,Ji),new H(0,Ji,-Cn),new H(0,Ji,Cn),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Kr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kr,jr,Jr),this._renderer.xr.enabled=Qr,e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Un||e.mapping===Nn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:cs,format:Qt,colorSpace:Vn,depthBuffer:!1},n=El(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=Jp(r,e,t)}return n}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Zr)}_sceneToCubeUV(e,t,i,n){let o=new Tt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(wl),u.toneMapping=li,u.autoClear=!1;let f=new On({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),_=new pt(new os,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(wl),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Ds(n,y*v,p>2?v:0,v,v),u.setRenderTarget(n),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Un||e.mapping===Nn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ds(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Al[(n-r-1)%Al.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new pt(this._lodPlanes[n],c),h=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*tn-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):tn;m>tn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tn}`);let p=[],y=0;for(let A=0;A<tn;++A){let C=A/g,w=Math.exp(-C*C/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=_,h.mipInt.value=v-i;let x=this._sizeLods[n],P=3*x*(n>v-Rn?n-v+Rn:0),E=4*(this._cubeSize-x);Ds(t,P,E,3*x,2*x),l.setRenderTarget(t),l.render(d,Zr)}};function jp(s){let e=[],t=[],i=[],n=s,r=s-Rn+1+Ml.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);t.push(o);let l=1/o;a>s-Rn?l=Ml[a-s+Rn-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*f),v=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(w,g*_*E),v.set(h,m*_*E);let S=[E,E,E,E,E,E];x.set(S,p*_*E)}let P=new ut;P.setAttribute("position",new Je(y,g)),P.setAttribute("uv",new Je(v,m)),P.setAttribute("faceIndex",new Je(x,p)),e.push(P),n>Rn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function El(s,e,t){let i=new Ei(s,e,t);return i.texture.mapping=dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ds(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Jp(s,e,t){let i=new Float32Array(tn),n=new H(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:tn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Tl(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Cl(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Co(){return`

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
	`}function Qp(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ua||l===da,u=l===Un||l===Nn;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ir(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&n(f)?(t===null&&(t=new ir(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function ef(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function tf(s,e,t,i){let n={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);for(let _ in h.morphAttributes){let g=h.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}h.removeEventListener("dispose",a),delete n[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let _ in h)e.update(h[_],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],s.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,_=d.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let v=0,x=y.length;v<x;v+=3){let P=y[v+0],E=y[v+1],A=y[v+2];h.push(P,E,E,A,A,P)}}else if(_!==void 0){let y=_.array;g=_.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let P=v+0,E=v+1,A=v+2;h.push(P,E,E,A,A,P)}}else return;let m=new(pc(h)?Js:js)(h,1);m.version=g;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function nf(s,e,t){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,_){_!==0&&(s.drawElementsInstanced(i,f,r,h*a,_),t.update(f,i,_))}function u(h,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,i,1)}function d(h,f,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,g,0,_);let p=0;for(let y=0;y<_;y++)p+=f[y]*g[y];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function sf(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function rf(s,e,t){let i=new WeakMap,n=new je;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let x=o.attributes.position.count*v,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*P*4*d),A=new Zs(E,x,P,d);A.type=bi,A.needsUpdate=!0;let C=v*4;for(let S=0;S<d;S++){let k=m[S],G=p[S],R=y[S],L=x*P*4*S;for(let Y=0;Y<k.count;Y++){let I=Y*C;f===!0&&(n.fromBufferAttribute(k,Y),E[L+I+0]=n.x,E[L+I+1]=n.y,E[L+I+2]=n.z,E[L+I+3]=0),_===!0&&(n.fromBufferAttribute(G,Y),E[L+I+4]=n.x,E[L+I+5]=n.y,E[L+I+6]=n.z,E[L+I+7]=0),g===!0&&(n.fromBufferAttribute(R,Y),E[L+I+8]=n.x,E[L+I+9]=n.y,E[L+I+10]=n.z,E[L+I+11]=R.itemSize===4?n.w:1)}}h={count:d,texture:A,size:new Ue(x,P)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function af(s,e,t,i){let n=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return d}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var nr=class extends qt{constructor(e,t,i,n,r,a,o,l,c,u=In){if(u!==In&&u!==Fn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===In&&(i=rn),i===void 0&&u===Fn&&(i=Bn),super(null,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gc=new qt,Pl=new nr(1,1),vc=new Zs,yc=new Wa,bc=new er,Rl=[],Il=[],kl=new Float32Array(16),Dl=new Float32Array(9),Ll=new Float32Array(4);function Wn(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Rl[n];if(r===void 0&&(r=new Float32Array(n),Rl[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function mt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function _t(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function fr(s,e){let t=Il[e];t===void 0&&(t=new Int32Array(e),Il[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function of(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function lf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2fv(this.addr,e),_t(t,e)}}function cf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;s.uniform3fv(this.addr,e),_t(t,e)}}function hf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4fv(this.addr,e),_t(t,e)}}function uf(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(mt(t,i))return;Ll.set(i),s.uniformMatrix2fv(this.addr,!1,Ll),_t(t,i)}}function df(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(mt(t,i))return;Dl.set(i),s.uniformMatrix3fv(this.addr,!1,Dl),_t(t,i)}}function pf(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(mt(t,i))return;kl.set(i),s.uniformMatrix4fv(this.addr,!1,kl),_t(t,i)}}function ff(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2iv(this.addr,e),_t(t,e)}}function _f(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3iv(this.addr,e),_t(t,e)}}function gf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4iv(this.addr,e),_t(t,e)}}function vf(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2uiv(this.addr,e),_t(t,e)}}function bf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3uiv(this.addr,e),_t(t,e)}}function xf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4uiv(this.addr,e),_t(t,e)}}function Sf(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Pl.compareFunction=dc,r=Pl):r=gc,t.setTexture2D(e||r,n)}function Mf(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||yc,n)}function wf(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||bc,n)}function Af(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||vc,n)}function Ef(s){switch(s){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return uf;case 35675:return df;case 35676:return pf;case 5124:case 35670:return ff;case 35667:case 35671:return mf;case 35668:case 35672:return _f;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return yf;case 36295:return bf;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return wf;case 36289:case 36303:case 36311:case 36292:return Af}}function Tf(s,e){s.uniform1fv(this.addr,e)}function Cf(s,e){let t=Wn(e,this.size,2);s.uniform2fv(this.addr,t)}function Pf(s,e){let t=Wn(e,this.size,3);s.uniform3fv(this.addr,t)}function Rf(s,e){let t=Wn(e,this.size,4);s.uniform4fv(this.addr,t)}function If(s,e){let t=Wn(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kf(s,e){let t=Wn(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Df(s,e){let t=Wn(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Lf(s,e){s.uniform1iv(this.addr,e)}function Uf(s,e){s.uniform2iv(this.addr,e)}function Nf(s,e){s.uniform3iv(this.addr,e)}function Bf(s,e){s.uniform4iv(this.addr,e)}function Ff(s,e){s.uniform1uiv(this.addr,e)}function Of(s,e){s.uniform2uiv(this.addr,e)}function zf(s,e){s.uniform3uiv(this.addr,e)}function Hf(s,e){s.uniform4uiv(this.addr,e)}function Vf(s,e,t){let i=this.cache,n=e.length,r=fr(t,n);mt(i,r)||(s.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||gc,r[a])}function Gf(s,e,t){let i=this.cache,n=e.length,r=fr(t,n);mt(i,r)||(s.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||yc,r[a])}function Wf(s,e,t){let i=this.cache,n=e.length,r=fr(t,n);mt(i,r)||(s.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||bc,r[a])}function qf(s,e,t){let i=this.cache,n=e.length,r=fr(t,n);mt(i,r)||(s.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||vc,r[a])}function $f(s){switch(s){case 5126:return Tf;case 35664:return Cf;case 35665:return Pf;case 35666:return Rf;case 35674:return If;case 35675:return kf;case 35676:return Df;case 5124:case 35670:return Lf;case 35667:case 35671:return Uf;case 35668:case 35672:return Nf;case 35669:case 35673:return Bf;case 5125:return Ff;case 36294:return Of;case 36295:return zf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return Vf;case 35679:case 36299:case 36307:return Gf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return qf}}var Ya=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ef(t.type)}},Za=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$f(t.type)}},Ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},ea=/(\w+)(\])?(\[|\.)?/g;function Ul(s,e){s.seq.push(e),s.map[e.id]=e}function Xf(s,e,t){let i=s.name,n=i.length;for(ea.lastIndex=0;;){let r=ea.exec(i),a=ea.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ul(t,c===void 0?new Ya(o,s,e):new Za(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Ka(o),Ul(t,d)),t=d}}}var Dn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);Xf(r,a,this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Nl(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Yf=37297,Zf=0;function Kf(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Bl=new ke;function jf(s){We._getMatrix(Bl,We.workingColorSpace,s);let e=`mat3( ${Bl.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Fl(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Kf(s.getShaderSource(e),a)}else return n}function Jf(s,e){let t=jf(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qf(s,e){let t;switch(e){case oh:t="Linear";break;case lh:t="Reinhard";break;case ch:t="Cineon";break;case hh:t="ACESFilmic";break;case dh:t="AgX";break;case ph:t="Neutral";break;case uh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ls=new H;function em(){We.getLuminanceCoefficients(Ls);let s=Ls.x.toFixed(4),e=Ls.y.toFixed(4),t=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function im(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nm(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ts(s){return s!==""}function Ol(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(s){return s.replace(sm,am)}var rm=new Map;function am(s,e){let t=Be[e];if(t===void 0){let i=rm.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ja(t)}var om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(s){return s.replace(om,lm)}function lm(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Vl(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function cm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function hm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Un:case Nn:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function um(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Nn:e="ENVMAP_MODE_REFRACTION";break}return e}function dm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ec:e="ENVMAP_BLENDING_MULTIPLY";break;case rh:e="ENVMAP_BLENDING_MIX";break;case ah:e="ENVMAP_BLENDING_ADD";break}return e}function pm(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function fm(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cm(t),c=hm(t),u=um(t),d=dm(t),h=pm(t),f=tm(t),_=im(r),g=n.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),p=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Be.tonemapping_pars_fragment:"",t.toneMapping!==li?Qf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Jf("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),a=ja(a),a=Ol(a,t),a=zl(a,t),o=ja(o),o=Ol(o,t),o=zl(o,t),a=Hl(a),o=Hl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,x=y+p+o,P=Nl(n,n.VERTEX_SHADER,v),E=Nl(n,n.FRAGMENT_SHADER,x);n.attachShader(g,P),n.attachShader(g,E),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(k){if(s.debug.checkShaderErrors){let G=n.getProgramInfoLog(g).trim(),R=n.getShaderInfoLog(P).trim(),L=n.getShaderInfoLog(E).trim(),Y=!0,I=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,P,E);else{let V=Fl(n,P,"vertex"),N=Fl(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+V+`
`+N)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(R===""||L==="")&&(I=!1);I&&(k.diagnostics={runnable:Y,programLog:G,vertexShader:{log:R,prefix:m},fragmentShader:{log:L,prefix:p}})}n.deleteShader(P),n.deleteShader(E),C=new Dn(n,g),w=nm(n,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(g,Yf)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zf++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=E,this}var mm=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qa(e),t.set(e,i)),i}},Qa=class{constructor(e){this.id=mm++,this.code=e,this.usedTimes=0}};function _m(s,e,t,i,n,r,a){let o=new Ks,l=new Ja,c=new Set,u=[],d=n.logarithmicDepthBuffer,h=n.vertexTextures,f=n.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,k,G,R){let L=G.fog,Y=R.geometry,I=w.isMeshStandardMaterial?G.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||I),N=V&&V.mapping===dr?V.image.height:null,K=_[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,te=ne!==void 0?ne.length:0,le=0;Y.morphAttributes.position!==void 0&&(le=1),Y.morphAttributes.normal!==void 0&&(le=2),Y.morphAttributes.color!==void 0&&(le=3);let Te,X,ee,he;if(K){let Ye=ai[K];Te=Ye.vertexShader,X=Ye.fragmentShader}else Te=w.vertexShader,X=w.fragmentShader,l.update(w),ee=l.getVertexShaderID(w),he=l.getFragmentShaderID(w);let ae=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),we=R.isInstancedMesh===!0,Fe=R.isBatchedMesh===!0,at=!!w.map,Ve=!!w.matcap,ht=!!V,z=!!w.aoMap,Ht=!!w.lightMap,Oe=!!w.bumpMap,ze=!!w.normalMap,Ce=!!w.displacementMap,tt=!!w.emissiveMap,Ee=!!w.metalnessMap,T=!!w.roughnessMap,b=w.anisotropy>0,W=w.clearcoat>0,J=w.dispersion>0,ie=w.iridescence>0,j=w.sheen>0,xe=w.transmission>0,ue=b&&!!w.anisotropyMap,me=W&&!!w.clearcoatMap,Ge=W&&!!w.clearcoatNormalMap,se=W&&!!w.clearcoatRoughnessMap,_e=ie&&!!w.iridescenceMap,Pe=ie&&!!w.iridescenceThicknessMap,Re=j&&!!w.sheenColorMap,ge=j&&!!w.sheenRoughnessMap,He=!!w.specularMap,Ne=!!w.specularColorMap,Qe=!!w.specularIntensityMap,B=xe&&!!w.transmissionMap,ce=xe&&!!w.thicknessMap,Z=!!w.gradientMap,Q=!!w.alphaMap,fe=w.alphaTest>0,de=!!w.alphaHash,De=!!w.extensions,lt=li;w.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=s.toneMapping);let bt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:X,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Fe,batchingColor:Fe&&R._colorsTexture!==null,instancing:we,instancingColor:we&&R.instanceColor!==null,instancingMorph:we&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Vn,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:Ve,envMap:ht,envMapMode:ht&&V.mapping,envMapCubeUVHeight:N,aoMap:z,lightMap:Ht,bumpMap:Oe,normalMap:ze,displacementMap:h&&Ce,emissiveMap:tt,normalMapObjectSpace:ze&&w.normalMapType===vh,normalMapTangentSpace:ze&&w.normalMapType===gh,metalnessMap:Ee,roughnessMap:T,anisotropy:b,anisotropyMap:ue,clearcoat:W,clearcoatMap:me,clearcoatNormalMap:Ge,clearcoatRoughnessMap:se,dispersion:J,iridescence:ie,iridescenceMap:_e,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:He,specularColorMap:Ne,specularIntensityMap:Qe,transmission:xe,transmissionMap:B,thicknessMap:ce,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:fe,alphaHash:de,combine:w.combine,mapUv:at&&g(w.map.channel),aoMapUv:z&&g(w.aoMap.channel),lightMapUv:Ht&&g(w.lightMap.channel),bumpMapUv:Oe&&g(w.bumpMap.channel),normalMapUv:ze&&g(w.normalMap.channel),displacementMapUv:Ce&&g(w.displacementMap.channel),emissiveMapUv:tt&&g(w.emissiveMap.channel),metalnessMapUv:Ee&&g(w.metalnessMap.channel),roughnessMapUv:T&&g(w.roughnessMap.channel),anisotropyMapUv:ue&&g(w.anisotropyMap.channel),clearcoatMapUv:me&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(w.sheenRoughnessMap.channel),specularMapUv:He&&g(w.specularMap.channel),specularColorMapUv:Ne&&g(w.specularColorMap.channel),specularIntensityMapUv:Qe&&g(w.specularIntensityMap.channel),transmissionMapUv:B&&g(w.transmissionMap.channel),thicknessMapUv:ce&&g(w.thicknessMap.channel),alphaMapUv:Q&&g(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ze||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!Y.attributes.uv&&(at||Q),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:R.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&We.getTransfer(w.map.colorSpace)===Ze,decodeVideoTextureEmissive:tt&&w.emissiveMap.isVideoTexture===!0&&We.getTransfer(w.emissiveMap.colorSpace)===Ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bt,flipSided:w.side===It,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)S.push(k),S.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(y(S,w),v(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let S=_[w.type],k;if(S){let G=ai[S];k=ru.clone(G.uniforms)}else k=w.uniforms;return k}function P(w,S){let k;for(let G=0,R=u.length;G<R;G++){let L=u[G];if(L.cacheKey===S){k=L,++k.usedTimes;break}}return k===void 0&&(k=new fm(s,S,w,r),u.push(k)),k}function E(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function gm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function vm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wl(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d,h,f,_,g,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function o(d,h,f,_,g,m){let p=a(d,h,f,_,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(d,h,f,_,g,m){let p=a(d,h,f,_,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||vm),i.length>1&&i.sort(h||Gl),n.length>1&&n.sort(h||Gl)}function u(){for(let d=e,h=s.length;d<h;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:u,sort:c}}function ym(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new Wl,s.set(i,[a])):n>=r.length?(a=new Wl,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function bm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Me};break;case"SpotLight":t={position:new H,direction:new H,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function xm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sm=0;function Mm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wm(s){let e=new bm,t=xm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let n=new H,r=new ot,a=new ot;function o(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,y=0,v=0,x=0,P=0,E=0,A=0;c.sort(Mm);for(let w=0,S=c.length;w<S;w++){let k=c[w],G=k.color,R=k.intensity,L=k.distance,Y=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=G.r*R,d+=G.g*R,h+=G.b*R;else if(k.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(k.sh.coefficients[I],R);A++}else if(k.isDirectionalLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,N=t.get(k);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=k.shadow.matrix,y++}i.directional[f]=I,f++}else if(k.isSpotLight){let I=e.get(k);I.position.setFromMatrixPosition(k.matrixWorld),I.color.copy(G).multiplyScalar(R),I.distance=L,I.coneCos=Math.cos(k.angle),I.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),I.decay=k.decay,i.spot[g]=I;let V=k.shadow;if(k.map&&(i.spotLightMap[P]=k.map,P++,V.updateMatrices(k),k.castShadow&&E++),i.spotLightMatrix[g]=V.matrix,k.castShadow){let N=t.get(k);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=Y,x++}g++}else if(k.isRectAreaLight){let I=e.get(k);I.color.copy(G).multiplyScalar(R),I.halfWidth.set(k.width*.5,0,0),I.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=I,m++}else if(k.isPointLight){let I=e.get(k);if(I.color.copy(k.color).multiplyScalar(k.intensity),I.distance=k.distance,I.decay=k.decay,k.castShadow){let V=k.shadow,N=t.get(k);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,i.pointShadow[_]=N,i.pointShadowMap[_]=Y,i.pointShadowMatrix[_]=k.shadow.matrix,v++}i.point[_]=I,_++}else if(k.isHemisphereLight){let I=e.get(k);I.skyColor.copy(k.color).multiplyScalar(R),I.groundColor.copy(k.groundColor).multiplyScalar(R),i.hemi[p]=I,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=f,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=A,i.version=Sm++)}function l(c,u){let d=0,h=0,f=0,_=0,g=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=i.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ql(s){let e=new wm(s),t=[],i=[];function n(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Am(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new ql(s),e.set(n,[o])):r>=a.length?(o=new ql(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var eo=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Em=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tm=`uniform sampler2D shadow_pass;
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
}`;function Cm(s,e,t){let i=new tr,n=new Ue,r=new Ue,a=new je,o=new eo({depthPacking:_h}),l=new to,c={},u=t.maxTextureSize,d={[Fi]:It,[It]:Fi,[Bt]:Bt},h=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Em,fragmentShader:Tm}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new ut;_.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let p=this.type;this.render=function(E,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Bi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let R=p!==yi&&this.type===yi,L=p===yi&&this.type!==yi;for(let Y=0,I=E.length;Y<I;Y++){let V=E[Y],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let K=N.getFrameExtents();if(n.multiply(K),r.copy(N.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/K.x),n.x=r.x*K.x,N.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/K.y),n.y=r.y*K.y,N.mapSize.y=r.y)),N.map===null||R===!0||L===!0){let te=this.type!==yi?{minFilter:ei,magFilter:ei}:{};N.map!==null&&N.map.dispose(),N.map=new Ei(n.x,n.y,te),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let ne=N.getViewportCount();for(let te=0;te<ne;te++){let le=N.getViewport(te);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),G.viewport(a),N.updateMatrices(V,te),i=N.getFrustum(),x(A,C,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===yi&&y(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,k)};function y(E,A){let C=e.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ei(n.x,n.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,C,h,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,C,f,g,null)}function v(E,A,C,w){let S=null,k=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)S=k;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=S.uuid,R=A.uuid,L=c[G];L===void 0&&(L={},c[G]=L);let Y=L[R];Y===void 0&&(Y=S.clone(),L[R]=Y,A.addEventListener("dispose",P)),S=Y}if(S.visible=A.visible,S.wireframe=A.wireframe,w===yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=s.properties.get(S);G.light=C}return S}function x(E,A,C,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===yi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let R=e.update(E),L=E.material;if(Array.isArray(L)){let Y=R.groups;for(let I=0,V=Y.length;I<V;I++){let N=Y[I],K=L[N.materialIndex];if(K&&K.visible){let ne=v(E,K,w,S);E.onBeforeShadow(s,E,A,C,R,ne,N),s.renderBufferDirect(C,null,R,ne,E,N),E.onAfterShadow(s,E,A,C,R,ne,N)}}}else if(L.visible){let Y=v(E,L,w,S);E.onBeforeShadow(s,E,A,C,R,Y,null),s.renderBufferDirect(C,null,R,Y,E,null),E.onAfterShadow(s,E,A,C,R,Y,null)}}let G=E.children;for(let R=0,L=G.length;R<L;R++)x(G[R],A,C,w,S)}function P(E){E.target.removeEventListener("dispose",P);for(let C in c){let w=c[C],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Pm={[sa]:ra,[aa]:ca,[oa]:ha,[Ln]:la,[ra]:sa,[ca]:aa,[ha]:oa,[la]:Ln};function Rm(s,e){function t(){let B=!1,ce=new je,Z=null,Q=new je(0,0,0,0);return{setMask:function(fe){Z!==fe&&!B&&(s.colorMask(fe,fe,fe,fe),Z=fe)},setLocked:function(fe){B=fe},setClear:function(fe,de,De,lt,bt){bt===!0&&(fe*=lt,de*=lt,De*=lt),ce.set(fe,de,De,lt),Q.equals(ce)===!1&&(s.clearColor(fe,de,De,lt),Q.copy(ce))},reset:function(){B=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let B=!1,ce=!1,Z=null,Q=null,fe=null;return{setReversed:function(de){if(ce!==de){let De=e.get("EXT_clip_control");ce?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let lt=fe;fe=null,this.setClear(lt)}ce=de},getReversed:function(){return ce},setTest:function(de){de?ae(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(de){Z!==de&&!B&&(s.depthMask(de),Z=de)},setFunc:function(de){if(ce&&(de=Pm[de]),Q!==de){switch(de){case sa:s.depthFunc(s.NEVER);break;case ra:s.depthFunc(s.ALWAYS);break;case aa:s.depthFunc(s.LESS);break;case Ln:s.depthFunc(s.LEQUAL);break;case oa:s.depthFunc(s.EQUAL);break;case la:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=de}},setLocked:function(de){B=de},setClear:function(de){fe!==de&&(ce&&(de=1-de),s.clearDepth(de),fe=de)},reset:function(){B=!1,Z=null,Q=null,fe=null,ce=!1}}}function n(){let B=!1,ce=null,Z=null,Q=null,fe=null,de=null,De=null,lt=null,bt=null;return{setTest:function(Ye){B||(Ye?ae(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!B&&(s.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,Xt,di){(Z!==Ye||Q!==Xt||fe!==di)&&(s.stencilFunc(Ye,Xt,di),Z=Ye,Q=Xt,fe=di)},setOp:function(Ye,Xt,di){(de!==Ye||De!==Xt||lt!==di)&&(s.stencilOp(Ye,Xt,di),de=Ye,De=Xt,lt=di)},setLocked:function(Ye){B=Ye},setClear:function(Ye){bt!==Ye&&(s.clearStencil(Ye),bt=Ye)},reset:function(){B=!1,ce=null,Z=null,Q=null,fe=null,de=null,De=null,lt=null,bt=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],_=null,g=!1,m=null,p=null,y=null,v=null,x=null,P=null,E=null,A=new Me(0,0,0),C=0,w=!1,S=null,k=null,G=null,R=null,L=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=V>=2);let K=null,ne={},te=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),Te=new je().fromArray(te),X=new je().fromArray(le);function ee(B,ce,Z,Q){let fe=new Uint8Array(4),de=s.createTexture();s.bindTexture(B,de),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<Z;De++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(ce+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return de}let he={};he[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),he[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),he[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(Ln),Oe(!1),ze(Xo),ae(s.CULL_FACE),z(Bi);function ae(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Ae(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function we(B,ce){return d[B]!==ce?(s.bindFramebuffer(B,ce),d[B]=ce,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ce),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Fe(B,ce){let Z=f,Q=!1;if(B){Z=h.get(ce),Z===void 0&&(Z=[],h.set(ce,Z));let fe=B.textures;if(Z.length!==fe.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let de=0,De=fe.length;de<De;de++)Z[de]=s.COLOR_ATTACHMENT0+de;Z.length=fe.length,Q=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Z)}function at(B){return _!==B?(s.useProgram(B),_=B,!0):!1}let Ve={[Qi]:s.FUNC_ADD,[Vc]:s.FUNC_SUBTRACT,[Gc]:s.FUNC_REVERSE_SUBTRACT};Ve[Wc]=s.MIN,Ve[qc]=s.MAX;let ht={[$c]:s.ZERO,[Xc]:s.ONE,[Yc]:s.SRC_COLOR,[ia]:s.SRC_ALPHA,[eh]:s.SRC_ALPHA_SATURATE,[Jc]:s.DST_COLOR,[Kc]:s.DST_ALPHA,[Zc]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[Qc]:s.ONE_MINUS_DST_COLOR,[jc]:s.ONE_MINUS_DST_ALPHA,[th]:s.CONSTANT_COLOR,[ih]:s.ONE_MINUS_CONSTANT_COLOR,[nh]:s.CONSTANT_ALPHA,[sh]:s.ONE_MINUS_CONSTANT_ALPHA};function z(B,ce,Z,Q,fe,de,De,lt,bt,Ye){if(B===Bi){g===!0&&(Ae(s.BLEND),g=!1);return}if(g===!1&&(ae(s.BLEND),g=!0),B!==Hc){if(B!==m||Ye!==w){if((p!==Qi||x!==Qi)&&(s.blendEquation(s.FUNC_ADD),p=Qi,x=Qi),Ye)switch(B){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.ONE,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,P=null,E=null,A.set(0,0,0),C=0,m=B,w=Ye}return}fe=fe||ce,de=de||Z,De=De||Q,(ce!==p||fe!==x)&&(s.blendEquationSeparate(Ve[ce],Ve[fe]),p=ce,x=fe),(Z!==y||Q!==v||de!==P||De!==E)&&(s.blendFuncSeparate(ht[Z],ht[Q],ht[de],ht[De]),y=Z,v=Q,P=de,E=De),(lt.equals(A)===!1||bt!==C)&&(s.blendColor(lt.r,lt.g,lt.b,bt),A.copy(lt),C=bt),m=B,w=!1}function Ht(B,ce){B.side===Bt?Ae(s.CULL_FACE):ae(s.CULL_FACE);let Z=B.side===It;ce&&(Z=!Z),Oe(Z),B.blending===Si&&B.transparent===!1?z(Bi):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Q=B.stencilWrite;o.setTest(Q),Q&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(B){S!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),S=B)}function ze(B){B!==Fc?(ae(s.CULL_FACE),B!==k&&(B===Xo?s.cullFace(s.BACK):B===Oc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),k=B}function Ce(B){B!==G&&(I&&s.lineWidth(B),G=B)}function tt(B,ce,Z){B?(ae(s.POLYGON_OFFSET_FILL),(R!==ce||L!==Z)&&(s.polygonOffset(ce,Z),R=ce,L=Z)):Ae(s.POLYGON_OFFSET_FILL)}function Ee(B){B?ae(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function T(B){B===void 0&&(B=s.TEXTURE0+Y-1),K!==B&&(s.activeTexture(B),K=B)}function b(B,ce,Z){Z===void 0&&(K===null?Z=s.TEXTURE0+Y-1:Z=K);let Q=ne[Z];Q===void 0&&(Q={type:void 0,texture:void 0},ne[Z]=Q),(Q.type!==B||Q.texture!==ce)&&(K!==Z&&(s.activeTexture(Z),K=Z),s.bindTexture(B,ce||he[B]),Q.type=B,Q.texture=ce)}function W(){let B=ne[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(B){Te.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Te.copy(B))}function ge(B){X.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function He(B,ce){let Z=c.get(ce);Z===void 0&&(Z=new WeakMap,c.set(ce,Z));let Q=Z.get(B);Q===void 0&&(Q=s.getUniformBlockIndex(ce,B.name),Z.set(B,Q))}function Ne(B,ce){let Q=c.get(ce).get(B);l.get(ce)!==Q&&(s.uniformBlockBinding(ce,Q,B.__bindingPointIndex),l.set(ce,Q))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},K=null,ne={},d={},h=new WeakMap,f=[],_=null,g=!1,m=null,p=null,y=null,v=null,x=null,P=null,E=null,A=new Me(0,0,0),C=0,w=!1,S=null,k=null,G=null,R=null,L=null,Te.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ae,bindFramebuffer:we,drawBuffers:Fe,useProgram:at,setBlending:z,setMaterial:Ht,setFlipSided:Oe,setCullFace:ze,setLineWidth:Ce,setPolygonOffset:tt,setScissorTest:Ee,activeTexture:T,bindTexture:b,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:_e,texImage3D:Pe,updateUBOMapping:He,uniformBlockBinding:Ne,texStorage2D:Ge,texStorage3D:se,texSubImage2D:j,texSubImage3D:xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:me,scissor:Re,viewport:ge,reset:Qe}}function $l(s,e,t,i){let n=Im(i);switch(t){case rc:return s*e;case oc:return s*e;case lc:return s*e*2;case cc:return s*e/n.components*n.byteLength;case wo:return s*e/n.components*n.byteLength;case hc:return s*e*2/n.components*n.byteLength;case Ao:return s*e*2/n.components*n.byteLength;case ac:return s*e*3/n.components*n.byteLength;case Qt:return s*e*4/n.components*n.byteLength;case Eo:return s*e*4/n.components*n.byteLength;case zs:case Hs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Gs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _a:case va:return Math.max(s,16)*Math.max(e,8)/4;case ma:case ga:return Math.max(s,8)*Math.max(e,8)/2;case ya:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ws:case Na:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uc:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Oa:case za:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(s){switch(s){case wi:case ic:return{byteLength:1,components:1};case rs:case nc:case cs:return{byteLength:2,components:1};case So:case Mo:return{byteLength:2,components:4};case rn:case xo:case bi:return{byteLength:4,components:1};case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function km(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,b){return f?new OffscreenCanvas(T,b):Xs("canvas")}function g(T,b,W){let J=1,ie=Ee(T);if((ie.width>W||ie.height>W)&&(J=W/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let j=Math.floor(J*ie.width),xe=Math.floor(J*ie.height);d===void 0&&(d=_(j,xe));let ue=b?_(j,xe):d;return ue.width=j,ue.height=xe,ue.getContext("2d").drawImage(T,0,0,j,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+xe+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(T,b,W,J,ie=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=b;if(b===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8)),b===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),b===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8)),b===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),b===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),b===s.RGBA){let xe=ie?pr:We.getTransfer(J);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=xe===Ze?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(T,b){let W;return T?b===null||b===rn||b===Bn?W=s.DEPTH24_STENCIL8:b===bi?W=s.DEPTH32F_STENCIL8:b===rs&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rn||b===Bn?W=s.DEPTH_COMPONENT24:b===bi?W=s.DEPTH_COMPONENT32F:b===rs&&(W=s.DEPTH_COMPONENT16),W}function P(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ei&&T.minFilter!==oi?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){let b=T.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&u.delete(b)}function A(T){let b=T.target;b.removeEventListener("dispose",A),S(b)}function C(T){let b=i.get(T);if(b.__webglInit===void 0)return;let W=T.source,J=h.get(W);if(J){let ie=J[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(T),Object.keys(J).length===0&&h.delete(W)}i.remove(T)}function w(T){let b=i.get(T);s.deleteTexture(b.__webglTexture);let W=T.source,J=h.get(W);delete J[b.__cacheKey],a.memory.textures--}function S(T){let b=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ie=0;ie<b.__webglFramebuffer[J].length;ie++)s.deleteFramebuffer(b.__webglFramebuffer[J][ie]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=T.textures;for(let J=0,ie=W.length;J<ie;J++){let j=i.get(W[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(W[J])}i.remove(T)}let k=0;function G(){k=0}function R(){let T=k;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),k+=1,T}function L(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function Y(T,b){let W=i.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,T,b);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+b)}function I(T,b){let W=i.get(T);if(T.version>0&&W.__version!==T.version){X(W,T,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+b)}function V(T,b){let W=i.get(T);if(T.version>0&&W.__version!==T.version){X(W,T,b);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+b)}function N(T,b){let W=i.get(T);if(T.version>0&&W.__version!==T.version){ee(W,T,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+b)}let K={[pa]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[fa]:s.MIRRORED_REPEAT},ne={[ei]:s.NEAREST,[fh]:s.NEAREST_MIPMAP_NEAREST,[fs]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[Tr]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},te={[yh]:s.NEVER,[Ah]:s.ALWAYS,[bh]:s.LESS,[dc]:s.LEQUAL,[xh]:s.EQUAL,[wh]:s.GEQUAL,[Sh]:s.GREATER,[Mh]:s.NOTEQUAL};function le(T,b){if(b.type===bi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===oi||b.magFilter===Tr||b.magFilter===fs||b.magFilter===sn||b.minFilter===oi||b.minFilter===Tr||b.minFilter===fs||b.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,K[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,K[b.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,K[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ne[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ei||b.minFilter!==fs&&b.minFilter!==sn||b.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Te(T,b){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,ie=h.get(J);ie===void 0&&(ie={},h.set(J,ie));let j=L(b);if(j!==T.__cacheKey){ie[j]===void 0&&(ie[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[j].usedTimes++;let xe=ie[T.__cacheKey];xe!==void 0&&(ie[T.__cacheKey].usedTimes--,xe.usedTimes===0&&w(b)),T.__cacheKey=j,T.__webglTexture=ie[j].texture}return W}function X(T,b,W){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);let ie=Te(T,b),j=b.source;t.bindTexture(J,T.__webglTexture,s.TEXTURE0+W);let xe=i.get(j);if(j.version!==xe.__version||ie===!0){t.activeTexture(s.TEXTURE0+W);let ue=We.getPrimaries(We.workingColorSpace),me=b.colorSpace===Ni?null:We.getPrimaries(b.colorSpace),Ge=b.colorSpace===Ni||ue===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let se=g(b.image,!1,n.maxTextureSize);se=tt(b,se);let _e=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),Re=v(b.internalFormat,_e,Pe,b.colorSpace,b.isVideoTexture);le(J,b);let ge,He=b.mipmaps,Ne=b.isVideoTexture!==!0,Qe=xe.__version===void 0||ie===!0,B=j.dataReady,ce=P(b,se);if(b.isDepthTexture)Re=x(b.format===Fn,b.type),Qe&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,_e,Pe,null));else if(b.isDataTexture)if(He.length>0){Ne&&Qe&&t.texStorage2D(s.TEXTURE_2D,ce,Re,He[0].width,He[0].height);for(let Z=0,Q=He.length;Z<Q;Z++)ge=He[Z],Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ge.width,ge.height,_e,Pe,ge.data):t.texImage2D(s.TEXTURE_2D,Z,Re,ge.width,ge.height,0,_e,Pe,ge.data);b.generateMipmaps=!1}else Ne?(Qe&&t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,_e,Pe,se.data)):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,_e,Pe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ne&&Qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,He[0].width,He[0].height,se.depth);for(let Z=0,Q=He.length;Z<Q;Z++)if(ge=He[Z],b.format!==Qt)if(_e!==null)if(Ne){if(B)if(b.layerUpdates.size>0){let fe=$l(ge.width,ge.height,b.format,b.type);for(let de of b.layerUpdates){let De=ge.data.subarray(de*fe/ge.data.BYTES_PER_ELEMENT,(de+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,de,ge.width,ge.height,1,_e,De)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ge.width,ge.height,se.depth,_e,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Re,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ge.width,ge.height,se.depth,_e,Pe,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Re,ge.width,ge.height,se.depth,0,_e,Pe,ge.data)}else{Ne&&Qe&&t.texStorage2D(s.TEXTURE_2D,ce,Re,He[0].width,He[0].height);for(let Z=0,Q=He.length;Z<Q;Z++)ge=He[Z],b.format!==Qt?_e!==null?Ne?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,ge.width,ge.height,_e,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ge.width,ge.height,_e,Pe,ge.data):t.texImage2D(s.TEXTURE_2D,Z,Re,ge.width,ge.height,0,_e,Pe,ge.data)}else if(b.isDataArrayTexture)if(Ne){if(Qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,se.width,se.height,se.depth),B)if(b.layerUpdates.size>0){let Z=$l(se.width,se.height,b.format,b.type);for(let Q of b.layerUpdates){let fe=se.data.subarray(Q*Z/se.data.BYTES_PER_ELEMENT,(Q+1)*Z/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,_e,Pe,fe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,Pe,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,_e,Pe,se.data);else if(b.isData3DTexture)Ne?(Qe&&t.texStorage3D(s.TEXTURE_3D,ce,Re,se.width,se.height,se.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,Pe,se.data)):t.texImage3D(s.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,_e,Pe,se.data);else if(b.isFramebufferTexture){if(Qe)if(Ne)t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height);else{let Z=se.width,Q=se.height;for(let fe=0;fe<ce;fe++)t.texImage2D(s.TEXTURE_2D,fe,Re,Z,Q,0,_e,Pe,null),Z>>=1,Q>>=1}}else if(He.length>0){if(Ne&&Qe){let Z=Ee(He[0]);t.texStorage2D(s.TEXTURE_2D,ce,Re,Z.width,Z.height)}for(let Z=0,Q=He.length;Z<Q;Z++)ge=He[Z],Ne?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,_e,Pe,ge):t.texImage2D(s.TEXTURE_2D,Z,Re,_e,Pe,ge);b.generateMipmaps=!1}else if(Ne){if(Qe){let Z=Ee(se);t.texStorage2D(s.TEXTURE_2D,ce,Re,Z.width,Z.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Pe,se)}else t.texImage2D(s.TEXTURE_2D,0,Re,_e,Pe,se);m(b)&&p(J),xe.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ee(T,b,W){if(b.image.length!==6)return;let J=Te(T,b),ie=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+W);let j=i.get(ie);if(ie.version!==j.__version||J===!0){t.activeTexture(s.TEXTURE0+W);let xe=We.getPrimaries(We.workingColorSpace),ue=b.colorSpace===Ni?null:We.getPrimaries(b.colorSpace),me=b.colorSpace===Ni||xe===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Ge=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!Ge&&!se?_e[Q]=g(b.image[Q],!0,n.maxCubemapSize):_e[Q]=se?b.image[Q].image:b.image[Q],_e[Q]=tt(b,_e[Q]);let Pe=_e[0],Re=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),He=v(b.internalFormat,Re,ge,b.colorSpace),Ne=b.isVideoTexture!==!0,Qe=j.__version===void 0||J===!0,B=ie.dataReady,ce=P(b,Pe);le(s.TEXTURE_CUBE_MAP,b);let Z;if(Ge){Ne&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,He,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){Z=_e[Q].mipmaps;for(let fe=0;fe<Z.length;fe++){let de=Z[fe];b.format!==Qt?Re!==null?Ne?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,He,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,0,0,de.width,de.height,Re,ge,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,He,de.width,de.height,0,Re,ge,de.data)}}}else{if(Z=b.mipmaps,Ne&&Qe){Z.length>0&&ce++;let Q=Ee(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,He,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){Ne?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Re,ge,_e[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,_e[Q].width,_e[Q].height,0,Re,ge,_e[Q].data);for(let fe=0;fe<Z.length;fe++){let De=Z[fe].image[Q].image;Ne?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,0,0,De.width,De.height,Re,ge,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,He,De.width,De.height,0,Re,ge,De.data)}}else{Ne?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,ge,_e[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,Re,ge,_e[Q]);for(let fe=0;fe<Z.length;fe++){let de=Z[fe];Ne?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,0,0,Re,ge,de.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,He,Re,ge,de.image[Q])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),j.__version=ie.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function he(T,b,W,J,ie,j){let xe=r.convert(W.format,W.colorSpace),ue=r.convert(W.type),me=v(W.internalFormat,xe,ue,W.colorSpace),Ge=i.get(b),se=i.get(W);if(se.__renderTarget=b,!Ge.__hasExternalTextures){let _e=Math.max(1,b.width>>j),Pe=Math.max(1,b.height>>j);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,me,_e,Pe,b.depth,0,xe,ue,null):t.texImage2D(ie,j,me,_e,Pe,0,xe,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ie,se.__webglTexture,0,Oe(b)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ie,se.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(T,b,W){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){let J=b.depthTexture,ie=J&&J.isDepthTexture?J.type:null,j=x(b.stencilBuffer,ie),xe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=Oe(b);ze(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,j,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,T)}else{let J=b.textures;for(let ie=0;ie<J.length;ie++){let j=J[ie],xe=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),me=v(j.internalFormat,xe,ue,j.colorSpace),Ge=Oe(b);W&&ze(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,me,b.width,b.height):ze(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge,me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,me,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let ie=J.__webglTexture,j=Oe(b);if(b.depthTexture.format===In)ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Fn)ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function we(T){let b=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=J}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ae(b.__webglFramebuffer,T)}else if(W){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),ae(b.__webglDepthbuffer[J],T,!1);else{let ie=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ae(b.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(T,b,W){let J=i.get(T);b!==void 0&&he(J.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&we(T)}function at(T){let b=T.texture,W=i.get(T),J=i.get(b);T.addEventListener("dispose",A);let ie=T.textures,j=T.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,a.memory.textures++),j){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let me=0;me<b.mipmaps.length;me++)W.__webglFramebuffer[ue][me]=s.createFramebuffer()}else W.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)W.__webglFramebuffer[ue]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ue=0,me=ie.length;ue<me;ue++){let Ge=i.get(ie[ue]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ze(T)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){let me=ie[ue];W.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);let Ge=r.convert(me.format,me.colorSpace),se=r.convert(me.type),_e=v(me.internalFormat,Ge,se,me.colorSpace,T.isXRRenderTarget===!0),Pe=Oe(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,_e,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(W.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),le(s.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)he(W.__webglFramebuffer[ue][me],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else he(W.__webglFramebuffer[ue],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ue=0,me=ie.length;ue<me;ue++){let Ge=ie[ue],se=i.get(Ge);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),le(s.TEXTURE_2D,Ge),he(W.__webglFramebuffer,T,Ge,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,0),m(Ge)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),le(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)he(W.__webglFramebuffer[me],T,b,s.COLOR_ATTACHMENT0,ue,me);else he(W.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,ue,0);m(b)&&p(ue),t.unbindTexture()}T.depthBuffer&&we(T)}function Ve(T){let b=T.textures;for(let W=0,J=b.length;W<J;W++){let ie=b[W];if(m(ie)){let j=y(T),xe=i.get(ie).__webglTexture;t.bindTexture(j,xe),p(j),t.unbindTexture()}}}let ht=[],z=[];function Ht(T){if(T.samples>0){if(ze(T)===!1){let b=T.textures,W=T.width,J=T.height,ie=s.COLOR_BUFFER_BIT,j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=i.get(T),ue=b.length>1;if(ue)for(let me=0;me<b.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Ge=i.get(b[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,ie,s.NEAREST),l===!0&&(ht.length=0,z.length=0,ht.push(s.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ht.push(j),z.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let me=0;me<b.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Ge=i.get(b[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Oe(T){return Math.min(n.maxSamples,T.samples)}function ze(T){let b=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(T){let b=a.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function tt(T,b){let W=T.colorSpace,J=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Vn&&W!==Ni&&(We.getTransfer(W)===Ze?(J!==Qt||ie!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=G,this.setTexture2D=Y,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=Fe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ze}function Dm(s,e){function t(i,n=Ni){let r,a=We.getTransfer(n);if(i===wi)return s.UNSIGNED_BYTE;if(i===So)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ic)return s.BYTE;if(i===nc)return s.SHORT;if(i===rs)return s.UNSIGNED_SHORT;if(i===xo)return s.INT;if(i===rn)return s.UNSIGNED_INT;if(i===bi)return s.FLOAT;if(i===cs)return s.HALF_FLOAT;if(i===rc)return s.ALPHA;if(i===ac)return s.RGB;if(i===Qt)return s.RGBA;if(i===oc)return s.LUMINANCE;if(i===lc)return s.LUMINANCE_ALPHA;if(i===In)return s.DEPTH_COMPONENT;if(i===Fn)return s.DEPTH_STENCIL;if(i===cc)return s.RED;if(i===wo)return s.RED_INTEGER;if(i===hc)return s.RG;if(i===Ao)return s.RG_INTEGER;if(i===Eo)return s.RGBA_INTEGER;if(i===zs||i===Hs||i===Vs||i===Gs)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===_a||i===ga||i===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ya||i===ba||i===xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ya||i===ba)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sa||i===Ma||i===wa||i===Aa||i===Ea||i===Ta||i===Ca||i===Pa||i===Ra||i===Ia||i===ka||i===Da||i===La||i===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ma)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Aa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ea)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ta)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ca)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ra)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ia)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Da)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===La)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ua)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ws||i===Na||i===Ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ws)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===Fa||i===Oa||i===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ws)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var io=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nm=`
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

}`,no=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new qt,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ct({vertexShader:Um,fragmentShader:Nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},so=class extends Ai{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null,g=new no,m=t.getContextAttributes(),p=null,y=null,v=[],x=[],P=new Ue,E=null,A=new Tt;A.viewport=new je;let C=new Tt;C.viewport=new je;let w=[A,C],S=new io,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=v[X];return ee===void 0&&(ee=new ss,v[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=v[X];return ee===void 0&&(ee=new ss,v[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=v[X];return ee===void 0&&(ee=new ss,v[X]=ee),ee.getHandSpace()};function R(X){let ee=x.indexOf(X.inputSource);if(ee===-1)return;let he=v[ee];he!==void 0&&(he.update(X.inputSource,X.frame,c||a),he.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){n.removeEventListener("select",R),n.removeEventListener("selectstart",R),n.removeEventListener("selectend",R),n.removeEventListener("squeeze",R),n.removeEventListener("squeezestart",R),n.removeEventListener("squeezeend",R),n.removeEventListener("end",L),n.removeEventListener("inputsourceschange",Y);for(let X=0;X<v.length;X++){let ee=x[X];ee!==null&&(x[X]=null,v[X].disconnect(ee))}k=null,G=null,g.reset(),e.setRenderTarget(p),f=null,h=null,d=null,n=null,y=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",R),n.addEventListener("selectstart",R),n.addEventListener("selectend",R),n.addEventListener("squeeze",R),n.addEventListener("squeezestart",R),n.addEventListener("squeezeend",R),n.addEventListener("end",L),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),n.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ei(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,he=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Fn:In,he=m.stencil?Bn:rn);let Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=new XRWebGLBinding(n,t),h=d.createProjectionLayer(Ae),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ei(h.textureWidth,h.textureHeight,{format:Qt,type:wi,depthTexture:new nr(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Te.setContext(n),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(X){for(let ee=0;ee<X.removed.length;ee++){let he=X.removed[ee],ae=x.indexOf(he);ae>=0&&(x[ae]=null,v[ae].disconnect(he))}for(let ee=0;ee<X.added.length;ee++){let he=X.added[ee],ae=x.indexOf(he);if(ae===-1){for(let we=0;we<v.length;we++)if(we>=x.length){x.push(he),ae=we;break}else if(x[we]===null){x[we]=he,ae=we;break}if(ae===-1)break}let Ae=v[ae];Ae&&Ae.connect(he)}}let I=new H,V=new H;function N(X,ee,he){I.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(he.matrixWorld);let ae=I.distanceTo(V),Ae=ee.projectionMatrix.elements,we=he.projectionMatrix.elements,Fe=Ae[14]/(Ae[10]-1),at=Ae[14]/(Ae[10]+1),Ve=(Ae[9]+1)/Ae[5],ht=(Ae[9]-1)/Ae[5],z=(Ae[8]-1)/Ae[0],Ht=(we[8]+1)/we[0],Oe=Fe*z,ze=Fe*Ht,Ce=ae/(-z+Ht),tt=Ce*-z;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(tt),X.translateZ(Ce),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ae[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ee=Fe+Ce,T=at+Ce,b=Oe-tt,W=ze+(ae-tt),J=Ve*at/T*Ee,ie=ht*at/T*Ee;X.projectionMatrix.makePerspective(b,W,J,ie,Ee,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let ee=X.near,he=X.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(he=g.depthFar)),S.near=C.near=A.near=ee,S.far=C.far=A.far=he,(k!==S.near||G!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),k=S.near,G=S.far),A.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;let ae=X.parent,Ae=S.cameras;K(S,ae);for(let we=0;we<Ae.length;we++)K(Ae[we],ae);Ae.length===2?N(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),ne(X,S,ae)};function ne(X,ee,he){he===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=as*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let te=null;function le(X,ee){if(u=ee.getViewerPose(c||a),_=ee,u!==null){let he=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ae=!1;he.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let we=0;we<he.length;we++){let Fe=he[we],at=null;if(f!==null)at=f.getViewport(Fe);else{let ht=d.getViewSubImage(h,Fe);at=ht.viewport,we===0&&(e.setRenderTargetTextures(y,ht.colorTexture,h.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(y))}let Ve=w[we];Ve===void 0&&(Ve=new Tt,Ve.layers.enable(we),Ve.viewport=new je,w[we]=Ve),Ve.matrix.fromArray(Fe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Fe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(at.x,at.y,at.width,at.height),we===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(Ve)}let Ae=n.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let we=d.getDepthInformation(he[0]);we&&we.isValid&&we.texture&&g.init(e,we,n.renderState)}}for(let he=0;he<v.length;he++){let ae=x[he],Ae=v[he];ae!==null&&Ae!==void 0&&Ae.update(ae,ee,c||a)}te&&te(X,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),_=null}let Te=new _c;Te.setAnimationLoop(le),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}},ji=new ii,Bm=new ot;function Fm(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,mc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===It&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===It&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(ji)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===It&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Om(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;i.uniformBlockBinding(y,x)}function c(y,v){let x=n[y.id];x===void 0&&(_(y),x=u(y),n[y.id]=x,y.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(y,P);let E=e.render.frame;r[y.id]!==E&&(h(y),r[y.id]=E)}function u(y){let v=d();y.__bindingPointIndex=v;let x=s.createBuffer(),P=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=n[y.id],x=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=x.length;E<A;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,S=C.length;w<S;w++){let k=C[w];if(f(k,E,w,P)===!0){let G=k.__offset,R=Array.isArray(k.value)?k.value:[k.value],L=0;for(let Y=0;Y<R.length;Y++){let I=R[Y],V=g(I);typeof I=="number"||typeof I=="boolean"?(k.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,G+L,k.__data)):I.isMatrix3?(k.__data[0]=I.elements[0],k.__data[1]=I.elements[1],k.__data[2]=I.elements[2],k.__data[3]=0,k.__data[4]=I.elements[3],k.__data[5]=I.elements[4],k.__data[6]=I.elements[5],k.__data[7]=0,k.__data[8]=I.elements[6],k.__data[9]=I.elements[7],k.__data[10]=I.elements[8],k.__data[11]=0):(I.toArray(k.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,x,P){let E=y.value,A=v+"_"+x;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{let C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function _(y){let v=y.uniforms,x=0,P=16;for(let A=0,C=v.length;A<C;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,k=w.length;S<k;S++){let G=w[S],R=Array.isArray(G.value)?G.value:[G.value];for(let L=0,Y=R.length;L<Y;L++){let I=R[L],V=g(I),N=x%P,K=N%V.boundary,ne=N+K;x+=K,ne!==0&&P-ne<V.storage&&(x+=P-ne),G.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=V.storage}}}let E=x%P;return E>0&&(x+=P-E),y.__size=x,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var sr=class{constructor(e={}){let{canvas:t=Vh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=li,this.toneMappingExposure=1;let x=this,P=!1,E=0,A=0,C=null,w=-1,S=null,k=new je,G=new je,R=null,L=new Me(0),Y=0,I=t.width,V=t.height,N=1,K=null,ne=null,te=new je(0,0,I,V),le=new je(0,0,I,V),Te=!1,X=new tr,ee=!1,he=!1,ae=new ot,Ae=new ot,we=new H,Fe=new je,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ht(){return C===null?N:1}let z=i;function Ht(M,F){return t.getContext(M,F)}try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),z===null){let F="webgl2";if(z=Ht(F,M),z===null)throw Ht(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Oe,ze,Ce,tt,Ee,T,b,W,J,ie,j,xe,ue,me,Ge,se,_e,Pe,Re,ge,He,Ne,Qe,B;function ce(){Oe=new ef(z),Oe.init(),Ne=new Dm(z,Oe),ze=new Yp(z,Oe,e,Ne),Ce=new Rm(z,Oe),ze.reverseDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),tt=new sf(z),Ee=new gm,T=new km(z,Oe,Ce,Ee,ze,Ne,tt),b=new Kp(x),W=new Qp(x),J=new hu(z),Qe=new $p(z,J),ie=new tf(z,J,tt,Qe),j=new af(z,ie,J,tt),Re=new rf(z,ze,T),se=new Zp(Ee),xe=new _m(x,b,W,Oe,ze,Qe,se),ue=new Fm(x,Ee),me=new ym,Ge=new Am(Oe),Pe=new qp(x,b,W,Ce,j,f,l),_e=new Cm(x,j,ze),B=new Om(z,tt,ze,Ce),ge=new Xp(z,Oe,tt),He=new nf(z,Oe,tt),tt.programs=xe.programs,x.capabilities=ze,x.extensions=Oe,x.properties=Ee,x.renderLists=me,x.shadowMap=_e,x.state=Ce,x.info=tt}ce();let Z=new so(x,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=Oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(M){M!==void 0&&(N=M,this.setSize(I,V,!1))},this.getSize=function(M){return M.set(I,V)},this.setSize=function(M,F,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=M,V=F,t.width=Math.floor(M*N),t.height=Math.floor(F*N),q===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(I*N,V*N).floor()},this.setDrawingBufferSize=function(M,F,q){I=M,V=F,N=q,t.width=Math.floor(M*q),t.height=Math.floor(F*q),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(k)},this.getViewport=function(M){return M.copy(te)},this.setViewport=function(M,F,q,$){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,F,q,$),Ce.viewport(k.copy(te).multiplyScalar(N).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,F,q,$){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,F,q,$),Ce.scissor(G.copy(le).multiplyScalar(N).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(M){Ce.setScissorTest(Te=M)},this.setOpaqueSort=function(M){K=M},this.setTransparentSort=function(M){ne=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(M=!0,F=!0,q=!0){let $=0;if(M){let O=!1;if(C!==null){let re=C.texture.format;O=re===Eo||re===Ao||re===wo}if(O){let re=C.texture.type,pe=re===wi||re===rn||re===rs||re===Bn||re===So||re===Mo,ve=Pe.getClearColor(),ye=Pe.getClearAlpha(),Ie=ve.r,Le=ve.g,be=ve.b;pe?(_[0]=Ie,_[1]=Le,_[2]=be,_[3]=ye,z.clearBufferuiv(z.COLOR,0,_)):(g[0]=Ie,g[1]=Le,g[2]=be,g[3]=ye,z.clearBufferiv(z.COLOR,0,g))}else $|=z.COLOR_BUFFER_BIT}F&&($|=z.DEPTH_BUFFER_BIT),q&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),me.dispose(),Ge.dispose(),Ee.dispose(),b.dispose(),W.dispose(),j.dispose(),Qe.dispose(),B.dispose(),xe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Oo),Z.removeEventListener("sessionend",zo),qi.stop()};function Q(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let M=tt.autoReset,F=_e.enabled,q=_e.autoUpdate,$=_e.needsUpdate,O=_e.type;ce(),tt.autoReset=M,_e.enabled=F,_e.autoUpdate=q,_e.needsUpdate=$,_e.type=O}function de(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function De(M){let F=M.target;F.removeEventListener("dispose",De),lt(F)}function lt(M){bt(M),Ee.remove(M)}function bt(M){let F=Ee.get(M).programs;F!==void 0&&(F.forEach(function(q){xe.releaseProgram(q)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,q,$,O,re){F===null&&(F=at);let pe=O.isMesh&&O.matrixWorld.determinant()<0,ve=Uc(M,F,q,$,O);Ce.setMaterial($,pe);let ye=q.index,Ie=1;if($.wireframe===!0){if(ye=ie.getWireframeAttribute(q),ye===void 0)return;Ie=2}let Le=q.drawRange,be=q.attributes.position,qe=Le.start*Ie,et=(Le.start+Le.count)*Ie;re!==null&&(qe=Math.max(qe,re.start*Ie),et=Math.min(et,(re.start+re.count)*Ie)),ye!==null?(qe=Math.max(qe,0),et=Math.min(et,ye.count)):be!=null&&(qe=Math.max(qe,0),et=Math.min(et,be.count));let it=et-qe;if(it<0||it===1/0)return;Qe.setup(O,$,ve,q,ye);let Pt,$e=ge;if(ye!==null&&(Pt=J.get(ye),$e=He,$e.setIndex(Pt)),O.isMesh)$.wireframe===!0?(Ce.setLineWidth($.wireframeLinewidth*ht()),$e.setMode(z.LINES)):$e.setMode(z.TRIANGLES);else if(O.isLine){let Se=$.linewidth;Se===void 0&&(Se=1),Ce.setLineWidth(Se*ht()),O.isLineSegments?$e.setMode(z.LINES):O.isLineLoop?$e.setMode(z.LINE_LOOP):$e.setMode(z.LINE_STRIP)}else O.isPoints?$e.setMode(z.POINTS):O.isSprite&&$e.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)$e.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))$e.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Se=O._multiDrawStarts,pi=O._multiDrawCounts,Xe=O._multiDrawCount,Yt=ye?J.get(ye).bytesPerElement:1,fn=Ee.get($).currentProgram.getUniforms();for(let Lt=0;Lt<Xe;Lt++)fn.setValue(z,"_gl_DrawID",Lt),$e.render(Se[Lt]/Yt,pi[Lt])}else if(O.isInstancedMesh)$e.renderInstances(qe,it,O.count);else if(q.isInstancedBufferGeometry){let Se=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,pi=Math.min(q.instanceCount,Se);$e.renderInstances(qe,it,pi)}else $e.render(qe,it)};function Ye(M,F,q){M.transparent===!0&&M.side===Bt&&M.forceSinglePass===!1?(M.side=It,M.needsUpdate=!0,ps(M,F,q),M.side=Fi,M.needsUpdate=!0,ps(M,F,q),M.side=Bt):ps(M,F,q)}this.compile=function(M,F,q=null){q===null&&(q=M),p=Ge.get(q),p.init(F),v.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==q&&M.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let $=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let re=O.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let ve=re[pe];Ye(ve,q,O),$.add(ve)}else Ye(re,q,O),$.add(re)}),v.pop(),p=null,$},this.compileAsync=function(M,F,q=null){let $=this.compile(M,F,q);return new Promise(O=>{function re(){if($.forEach(function(pe){Ee.get(pe).currentProgram.isReady()&&$.delete(pe)}),$.size===0){O(M);return}setTimeout(re,10)}Oe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Xt=null;function di(M){Xt&&Xt(M)}function Oo(){qi.stop()}function zo(){qi.start()}let qi=new _c;qi.setAnimationLoop(di),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(M){Xt=M,Z.setAnimationLoop(M),M===null?qi.stop():qi.start()},Z.addEventListener("sessionstart",Oo),Z.addEventListener("sessionend",zo),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,F,C),p=Ge.get(M,v.length),p.init(F),v.push(p),Ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(Ae),he=this.localClippingEnabled,ee=se.init(this.clippingPlanes,he),m=me.get(M,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&Er(re,F,-1/0,x.sortObjects)}Er(M,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,ne),Ve=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ve&&Pe.addToRenderList(m,M),this.info.render.frame++,ee===!0&&se.beginShadows();let q=p.state.shadowsArray;_e.render(q,M,F),ee===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let re=F.cameras;if(O.length>0)for(let pe=0,ve=re.length;pe<ve;pe++){let ye=re[pe];Vo($,O,M,ye)}Ve&&Pe.render(M);for(let pe=0,ve=re.length;pe<ve;pe++){let ye=re[pe];Ho(m,M,ye,ye.viewport)}}else O.length>0&&Vo($,O,M,F),Ve&&Pe.render(M),Ho(m,M,F);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(x,M,F),Qe.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],ee===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Er(M,F,q,$){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||X.intersectsSprite(M)){$&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ae);let pe=j.update(M),ve=M.material;ve.visible&&m.push(M,pe,ve,q,Fe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||X.intersectsObject(M))){let pe=j.update(M),ve=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Fe.copy(pe.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(Ae)),Array.isArray(ve)){let ye=pe.groups;for(let Ie=0,Le=ye.length;Ie<Le;Ie++){let be=ye[Ie],qe=ve[be.materialIndex];qe&&qe.visible&&m.push(M,pe,qe,q,Fe.z,be)}}else ve.visible&&m.push(M,pe,ve,q,Fe.z,null)}}let re=M.children;for(let pe=0,ve=re.length;pe<ve;pe++)Er(re[pe],F,q,$)}function Ho(M,F,q,$){let O=M.opaque,re=M.transmissive,pe=M.transparent;p.setupLightsView(q),ee===!0&&se.setGlobalState(x.clippingPlanes,q),$&&Ce.viewport(k.copy($)),O.length>0&&ds(O,F,q),re.length>0&&ds(re,F,q),pe.length>0&&ds(pe,F,q),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Vo(M,F,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ei(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?cs:wi,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let re=p.state.transmissionRenderTarget[$.id],pe=$.viewport||k;re.setSize(pe.z,pe.w);let ve=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(L),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Ve&&Pe.render(q);let ye=x.toneMapping;x.toneMapping=li;let Ie=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ee===!0&&se.setGlobalState(x.clippingPlanes,$),ds(M,q,$),T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let be=0,qe=F.length;be<qe;be++){let et=F[be],it=et.object,Pt=et.geometry,$e=et.material,Se=et.group;if($e.side===Bt&&it.layers.test($.layers)){let pi=$e.side;$e.side=It,$e.needsUpdate=!0,Go(it,q,$,Pt,$e,Se),$e.side=pi,$e.needsUpdate=!0,Le=!0}}Le===!0&&(T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re))}x.setRenderTarget(ve),x.setClearColor(L,Y),Ie!==void 0&&($.viewport=Ie),x.toneMapping=ye}function ds(M,F,q){let $=F.isScene===!0?F.overrideMaterial:null;for(let O=0,re=M.length;O<re;O++){let pe=M[O],ve=pe.object,ye=pe.geometry,Ie=$===null?pe.material:$,Le=pe.group;ve.layers.test(q.layers)&&Go(ve,F,q,ye,Ie,Le)}}function Go(M,F,q,$,O,re){M.onBeforeRender(x,F,q,$,O,re),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(x,F,q,$,M,re),O.transparent===!0&&O.side===Bt&&O.forceSinglePass===!1?(O.side=It,O.needsUpdate=!0,x.renderBufferDirect(q,F,$,O,M,re),O.side=Fi,O.needsUpdate=!0,x.renderBufferDirect(q,F,$,O,M,re),O.side=Bt):x.renderBufferDirect(q,F,$,O,M,re),M.onAfterRender(x,F,q,$,O,re)}function ps(M,F,q){F.isScene!==!0&&(F=at);let $=Ee.get(M),O=p.state.lights,re=p.state.shadowsArray,pe=O.state.version,ve=xe.getParameters(M,O.state,re,F,q),ye=xe.getProgramCacheKey(ve),Ie=$.programs;$.environment=M.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(M.isMeshStandardMaterial?W:b).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",De),Ie=new Map,$.programs=Ie);let Le=Ie.get(ye);if(Le!==void 0){if($.currentProgram===Le&&$.lightsStateVersion===pe)return qo(M,ve),Le}else ve.uniforms=xe.getUniforms(M),M.onBeforeCompile(ve,x),Le=xe.acquireProgram(ve,ye),Ie.set(ye,Le),$.uniforms=ve.uniforms;let be=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=se.uniform),qo(M,ve),$.needsLights=Bc(M),$.lightsStateVersion=pe,$.needsLights&&(be.ambientLightColor.value=O.state.ambient,be.lightProbe.value=O.state.probe,be.directionalLights.value=O.state.directional,be.directionalLightShadows.value=O.state.directionalShadow,be.spotLights.value=O.state.spot,be.spotLightShadows.value=O.state.spotShadow,be.rectAreaLights.value=O.state.rectArea,be.ltc_1.value=O.state.rectAreaLTC1,be.ltc_2.value=O.state.rectAreaLTC2,be.pointLights.value=O.state.point,be.pointLightShadows.value=O.state.pointShadow,be.hemisphereLights.value=O.state.hemi,be.directionalShadowMap.value=O.state.directionalShadowMap,be.directionalShadowMatrix.value=O.state.directionalShadowMatrix,be.spotShadowMap.value=O.state.spotShadowMap,be.spotLightMatrix.value=O.state.spotLightMatrix,be.spotLightMap.value=O.state.spotLightMap,be.pointShadowMap.value=O.state.pointShadowMap,be.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=Le,$.uniformsList=null,Le}function Wo(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Dn.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function qo(M,F){let q=Ee.get(M);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Uc(M,F,q,$,O){F.isScene!==!0&&(F=at),T.resetTextureUnits();let re=F.fog,pe=$.isMeshStandardMaterial?F.environment:null,ve=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vn,ye=($.isMeshStandardMaterial?W:b).get($.envMap||pe),Ie=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Le=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),be=!!q.morphAttributes.position,qe=!!q.morphAttributes.normal,et=!!q.morphAttributes.color,it=li;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(it=x.toneMapping);let Pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$e=Pt!==void 0?Pt.length:0,Se=Ee.get($),pi=p.state.lights;if(ee===!0&&(he===!0||M!==S)){let Vt=M===S&&$.id===w;se.setState($,M,Vt)}let Xe=!1;$.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==pi.state.version||Se.outputColorSpace!==ve||O.isBatchedMesh&&Se.batching===!1||!O.isBatchedMesh&&Se.batching===!0||O.isBatchedMesh&&Se.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Se.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Se.instancing===!1||!O.isInstancedMesh&&Se.instancing===!0||O.isSkinnedMesh&&Se.skinning===!1||!O.isSkinnedMesh&&Se.skinning===!0||O.isInstancedMesh&&Se.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Se.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Se.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Se.instancingMorph===!1&&O.morphTexture!==null||Se.envMap!==ye||$.fog===!0&&Se.fog!==re||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==se.numPlanes||Se.numIntersection!==se.numIntersection)||Se.vertexAlphas!==Ie||Se.vertexTangents!==Le||Se.morphTargets!==be||Se.morphNormals!==qe||Se.morphColors!==et||Se.toneMapping!==it||Se.morphTargetsCount!==$e)&&(Xe=!0):(Xe=!0,Se.__version=$.version);let Yt=Se.currentProgram;Xe===!0&&(Yt=ps($,F,O));let fn=!1,Lt=!1,Xn=!1,nt=Yt.getUniforms(),ri=Se.uniforms;if(Ce.useProgram(Yt.program)&&(fn=!0,Lt=!0,Xn=!0),$.id!==w&&(w=$.id,Lt=!0),fn||S!==M){Ce.buffers.depth.getReversed()?(ae.copy(M.projectionMatrix),Wh(ae),qh(ae),nt.setValue(z,"projectionMatrix",ae)):nt.setValue(z,"projectionMatrix",M.projectionMatrix),nt.setValue(z,"viewMatrix",M.matrixWorldInverse);let Ci=nt.map.cameraPosition;Ci!==void 0&&Ci.setValue(z,we.setFromMatrixPosition(M.matrixWorld)),ze.logarithmicDepthBuffer&&nt.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&nt.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Lt=!0,Xn=!0)}if(O.isSkinnedMesh){nt.setOptional(z,O,"bindMatrix"),nt.setOptional(z,O,"bindMatrixInverse");let Vt=O.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),nt.setValue(z,"boneTexture",Vt.boneTexture,T))}O.isBatchedMesh&&(nt.setOptional(z,O,"batchingTexture"),nt.setValue(z,"batchingTexture",O._matricesTexture,T),nt.setOptional(z,O,"batchingIdTexture"),nt.setValue(z,"batchingIdTexture",O._indirectTexture,T),nt.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&nt.setValue(z,"batchingColorTexture",O._colorsTexture,T));let Yn=q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&Re.update(O,q,Yt),(Lt||Se.receiveShadow!==O.receiveShadow)&&(Se.receiveShadow=O.receiveShadow,nt.setValue(z,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ri.envMap.value=ye,ri.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(ri.envMapIntensity.value=F.environmentIntensity),Lt&&(nt.setValue(z,"toneMappingExposure",x.toneMappingExposure),Se.needsLights&&Nc(ri,Xn),re&&$.fog===!0&&ue.refreshFogUniforms(ri,re),ue.refreshMaterialUniforms(ri,$,N,V,p.state.transmissionRenderTarget[M.id]),Dn.upload(z,Wo(Se),ri,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dn.upload(z,Wo(Se),ri,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&nt.setValue(z,"center",O.center),nt.setValue(z,"modelViewMatrix",O.modelViewMatrix),nt.setValue(z,"normalMatrix",O.normalMatrix),nt.setValue(z,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Vt=$.uniformsGroups;for(let Ci=0,Pi=Vt.length;Ci<Pi;Ci++){let $o=Vt[Ci];B.update($o,Yt),B.bind($o,Yt)}}return Yt}function Nc(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Bc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,F,q){Ee.get(M.texture).__webglTexture=F,Ee.get(M.depthTexture).__webglTexture=q;let $=Ee.get(M);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,F){let q=Ee.get(M);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,q=0){C=M,E=F,A=q;let $=!0,O=null,re=!1,pe=!1;if(M){let ye=Ee.get(M);if(ye.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(ye.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(ye.__hasExternalTextures)T.rebindTextures(M,Ee.get(M.texture).__webglTexture,Ee.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let be=M.depthTexture;if(ye.__boundDepthTexture!==be){if(be!==null&&Ee.has(be)&&(M.width!==be.image.width||M.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let Ie=M.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(pe=!0);let Le=Ee.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?O=Le[F][q]:O=Le[F],re=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?O=Ee.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?O=Le[q]:O=Le,k.copy(M.viewport),G.copy(M.scissor),R=M.scissorTest}else k.copy(te).multiplyScalar(N).floor(),G.copy(le).multiplyScalar(N).floor(),R=Te;if(Ce.bindFramebuffer(z.FRAMEBUFFER,O)&&$&&Ce.drawBuffers(M,O),Ce.viewport(k),Ce.scissor(G),Ce.setScissorTest(R),re){let ye=Ee.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,q)}else if(pe){let ye=Ee.get(M.texture),Ie=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,q||0,Ie)}w=-1},this.readRenderTargetPixels=function(M,F,q,$,O,re,pe){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){Ce.bindFramebuffer(z.FRAMEBUFFER,ve);try{let ye=M.texture,Ie=ye.format,Le=ye.type;if(!ze.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-$&&q>=0&&q<=M.height-O&&z.readPixels(F,q,$,O,Ne.convert(Ie),Ne.convert(Le),re)}finally{let ye=C!==null?Ee.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(M,F,q,$,O,re,pe){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){let ye=M.texture,Ie=ye.format,Le=ye.type;if(!ze.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=M.width-$&&q>=0&&q<=M.height-O){Ce.bindFramebuffer(z.FRAMEBUFFER,ve);let be=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,be),z.bufferData(z.PIXEL_PACK_BUFFER,re.byteLength,z.STREAM_READ),z.readPixels(F,q,$,O,Ne.convert(Ie),Ne.convert(Le),0);let qe=C!==null?Ee.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,qe);let et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gh(z,et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,be),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,re),z.deleteBuffer(be),z.deleteSync(et),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,F=null,q=0){M.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,M=arguments[1]);let $=Math.pow(2,-q),O=Math.floor(M.image.width*$),re=Math.floor(M.image.height*$),pe=F!==null?F.x:0,ve=F!==null?F.y:0;T.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pe,ve,O,re),Ce.unbindTexture()},this.copyTextureToTexture=function(M,F,q=null,$=null,O=0){M.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,M=arguments[1],F=arguments[2],O=arguments[3]||0,q=null);let re,pe,ve,ye,Ie,Le,be,qe,et,it=M.isCompressedTexture?M.mipmaps[O]:M.image;q!==null?(re=q.max.x-q.min.x,pe=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,ye=q.min.x,Ie=q.min.y,Le=q.isBox3?q.min.z:0):(re=it.width,pe=it.height,ve=it.depth||1,ye=0,Ie=0,Le=0),$!==null?(be=$.x,qe=$.y,et=$.z):(be=0,qe=0,et=0);let Pt=Ne.convert(F.format),$e=Ne.convert(F.type),Se;F.isData3DTexture?(T.setTexture3D(F,0),Se=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Se=z.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let pi=z.getParameter(z.UNPACK_ROW_LENGTH),Xe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Yt=z.getParameter(z.UNPACK_SKIP_PIXELS),fn=z.getParameter(z.UNPACK_SKIP_ROWS),Lt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,it.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,it.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ye),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Le);let Xn=M.isDataArrayTexture||M.isData3DTexture,nt=F.isDataArrayTexture||F.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ri=Ee.get(M),Yn=Ee.get(F),Vt=Ee.get(ri.__renderTarget),Ci=Ee.get(Yn.__renderTarget);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Pi=0;Pi<ve;Pi++)Xn&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(M).__webglTexture,O,Le+Pi),M.isDepthTexture?(nt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,O,et+Pi),z.blitFramebuffer(ye,Ie,re,pe,be,qe,re,pe,z.DEPTH_BUFFER_BIT,z.NEAREST)):nt?z.copyTexSubImage3D(Se,O,be,qe,et+Pi,ye,Ie,re,pe):z.copyTexSubImage2D(Se,O,be,qe,et+Pi,ye,Ie,re,pe);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nt?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Se,O,be,qe,et,re,pe,ve,Pt,$e,it.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,O,be,qe,et,re,pe,ve,Pt,it.data):z.texSubImage3D(Se,O,be,qe,et,re,pe,ve,Pt,$e,it):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,be,qe,re,pe,Pt,$e,it.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,be,qe,it.width,it.height,Pt,it.data):z.texSubImage2D(z.TEXTURE_2D,O,be,qe,re,pe,Pt,$e,it);z.pixelStorei(z.UNPACK_ROW_LENGTH,pi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,fn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Lt),O===0&&F.generateMipmaps&&z.generateMipmap(Se),Ce.unbindTexture()},this.copyTextureToTexture3D=function(M,F,q=null,$=null,O=0){return M.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,M=arguments[2],F=arguments[3],O=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,F,q,$,O)},this.initRenderTarget=function(M){Ee.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),Ce.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Ce.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var rr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ro=class extends Oi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ar=new H,or=new H,Xl=new ot,Qn=new ln,Us=new on,ta=new H,Yl=new H,ao=class extends Ot{constructor(e=new ut,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)ar.fromBufferAttribute(t,n-1),or.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ar.distanceTo(or);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(n),Us.radius+=r,e.ray.intersectsSphere(Us)===!1)return;Xl.copy(n).invert(),Qn.copy(e.ray).applyMatrix4(Xl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let g=f,m=_-1;g<m;g+=c){let p=u.getX(g),y=u.getX(g+1),v=Ns(this,e,Qn,l,p,y);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(_-1),m=u.getX(f),p=Ns(this,e,Qn,l,g,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let g=f,m=_-1;g<m;g+=c){let p=Ns(this,e,Qn,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=Ns(this,e,Qn,l,_-1,f);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ns(s,e,t,i,n,r){let a=s.geometry.attributes.position;if(ar.fromBufferAttribute(a,n),or.fromBufferAttribute(a,r),t.distanceSqToSegment(ar,or,ta,Yl)>i)return;ta.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ta);if(!(l<e.near||l>e.far))return{distance:l,point:Yl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var Zl=new H,Kl=new H,Hi=class extends ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Zl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zl.distanceTo(Kl);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends Oi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jl=new ot,lo=new ln,Bs=new on,Fs=new H,Vi=class extends Ot{constructor(e=new ut,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(n),Bs.radius+=r,e.ray.intersectsSphere(Bs)===!1)return;jl.copy(n).invert(),lo.copy(e.ray).applyMatrix4(jl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=h,g=f;_<g;_++){let m=c.getX(_);Fs.fromBufferAttribute(d,m),Jl(Fs,m,l,n,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=h,g=f;_<g;_++)Fs.fromBufferAttribute(d,_),Jl(Fs,_,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jl(s,e,t,i,n,r,a){let o=lo.distanceSqToPoint(s);if(o<t){let l=new H;lo.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class s extends ut{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new H,h=new H,f=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let E=P/t;d.x=-e*Math.cos(n+E*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(n+E*r)*Math.sin(a+v*o),_.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(E+x,1-v),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=u[p][y+1],x=u[p][y],P=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&f.push(v,x,E),(p!==i-1||l<Math.PI)&&f.push(x,P,E)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cr=class s extends ut{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],u=new H,d=new H,h=new H;for(let f=0;f<=i;f++)for(let _=0;_<=n;_++){let g=_/n*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(_/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=n;_++){let g=(n+1)*f+_-1,m=(n+1)*(f-1)+_-1,p=(n+1)*(f-1)+_,y=(n+1)*f+_;a.push(g,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Os(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function zm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Hn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},co=class extends Hn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ko,endingEnd:Ko}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=e,o=2*t-i;break;case Jo:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jo:a=e,l=2*i-t;break;case Jo:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(i-t)/(n-t),g=_*_,m=g*_,p=-h*m+2*h*g-h*_,y=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*_+1,v=(-1-f)*m+(1.5+f)*g+.5*_,x=f*m-f*g;for(let P=0;P!==o;++P)r[P]=p*a[u+P]+y*a[c+P]+v*a[l+P]+x*a[d+P];return r}},ho=class extends Hn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},uo=class extends Hn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&zm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Cr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let _=0;_!==i;++_){let g=t[d+_];if(g!==t[h+_]||g!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ha;var cn=class extends ni{constructor(e,t,i){super(e,t,i)}};cn.prototype.ValueTypeName="bool";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=qs;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends ni{};po.prototype.ValueTypeName="color";var fo=class extends ni{};fo.prototype.ValueTypeName="number";var mo=class extends Hn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends ni{InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends ni{constructor(e,t,i){super(e,t,i)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=qs;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends ni{};_o.prototype.ValueTypeName="vector";var go=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}},Hm=new go,vo=class{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po="\\[\\]\\.:\\/",Vm=new RegExp("["+Po+"]","g"),Ro="[^"+Po+"]",Gm="[^"+Po.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",Ro),qm=/(WCOD+)?/.source.replace("WCOD",Gm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ro),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ro),Ym=new RegExp("^"+Wm+qm+$m+Xm+"$"),Zm=["material","materials","bones","map"],yo=class{constructor(e,t,i){let n=i||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(e){let t=Ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=yo;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var ls=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ur=class extends Ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);var xc={type:"change"},ko={type:"start"},Mc={type:"end"},mr=new ln,Sc=new Jt,Km=Math.cos(70*yt.DEG2RAD),gt=new H,kt=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Io=1e-6,_r=class extends ur{constructor(e,t=null){super(e,t),this.state=Ke.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:un.ROTATE,MIDDLE:un.DOLLY,RIGHT:un.PAN},this.touches={ONE:dn.ROTATE,TWO:dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Ft,this._lastTargetPosition=new H,this._quat=new Ft().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ls,this._sphericalDelta=new ls,this._scale=1,this._panOffset=new H,this._rotateStart=new Ue,this._rotateEnd=new Ue,this._rotateDelta=new Ue,this._panStart=new Ue,this._panEnd=new Ue,this._panDelta=new Ue,this._dollyStart=new Ue,this._dollyEnd=new Ue,this._dollyDelta=new Ue,this._dollyDirection=new H,this._mouse=new Ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jm.bind(this),this._onPointerDown=jm.bind(this),this._onPointerUp=Qm.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=i_.bind(this),this._onKeyDown=n_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=o_.bind(this),this._interceptControlUp=l_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xc),this.update(),this.state=Ke.NONE}update(e=null){let t=this.object.position;gt.copy(t).sub(this.target),gt.applyQuaternion(this._quat),this._spherical.setFromVector3(gt),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=kt:i>Math.PI&&(i-=kt),n<-Math.PI?n+=kt:n>Math.PI&&(n-=kt),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(gt.setFromSpherical(this._spherical),gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=gt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mr.origin.copy(this.object.position),mr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mr.direction))<Km?this.object.lookAt(this.target):(Sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),mr.intersectPlane(Sc,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Io||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Io||this._lastTargetPosition.distanceToSquared(this.target)>Io?(this.dispatchEvent(xc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kt/60*this.autoRotateSpeed*e:kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gt.setFromMatrixColumn(t,0),gt.multiplyScalar(-e),this._panOffset.add(gt)}_panUp(e,t){this.screenSpacePanning===!0?gt.setFromMatrixColumn(t,1):(gt.setFromMatrixColumn(t,0),gt.crossVectors(this.object.up,gt)),gt.multiplyScalar(e),this._panOffset.add(gt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;gt.copy(n).sub(this.target);let r=gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function jm(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Jm(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Qm(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mc),this.state=Ke.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case un.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ke.DOLLY;break;case un.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ke.ROTATE}break;case un.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(ko)}function t_(s){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function i_(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(s.preventDefault(),this.dispatchEvent(ko),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Mc))}function n_(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function s_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case dn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ke.TOUCH_ROTATE;break;case dn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case dn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ke.TOUCH_DOLLY_PAN;break;case dn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(ko)}function r_(s){switch(this._trackPointer(s),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ke.NONE}}function a_(s){this.enabled!==!1&&s.preventDefault()}function o_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var c_=new Set(["home","on","detected","active","present","open"]),gr=class{constructor(e,t=null){this.count=106,this.baseRadius=4.65,this.amplitude=.62,this.frequency=2,this.speed=1.85,this.barLength=.44,this.time=0,this.visible=!1,this.progress=1,this.finishFlash=0,this.fade=0,this._angles=new Float32Array(this.count),this._cosAngles=new Float32Array(this.count),this._sinAngles=new Float32Array(this.count);for(let r=0;r<this.count;r++){let a=Math.PI*.5-r/this.count*Math.PI*2;this._angles[r]=a,this._cosAngles[r]=Math.cos(a),this._sinAngles[r]=Math.sin(a)}let i=this.count*2;this.positions=new Float32Array(i*3),this.alphas=new Float32Array(i);let n=new ut;n.setAttribute("position",new Je(this.positions,3)),n.setAttribute("aAlpha",new Je(this.alphas,1)),this.geo=n,this.mat=new ct({transparent:!0,depthWrite:!1,blending:ti,uniforms:{uColor:{value:new Me("#ffaa38")},uBrightColor:{value:new Me("#fff5cc")},uFade:{value:0},uFlash:{value:0},uMasterBrightness:t||{value:1}},vertexShader:`
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying float vAlpha;
        uniform vec3 uColor;
        uniform vec3 uBrightColor;
        uniform float uFade;
        uniform float uFlash;
        uniform float uMasterBrightness;
        void main() {
          float a = vAlpha * uFade * uMasterBrightness;
          if (a < 0.01) discard;
          vec3 col = mix(uColor, uBrightColor, clamp(uFlash + vAlpha * 0.35, 0.0, 1.0));
          gl_FragColor = vec4(col * (1.25 + uFlash * 1.4) * uMasterBrightness, clamp(a, 0.0, 1.0));
        }
      `}),this.mesh=new Hi(n,this.mat),this.mesh.visible=!1,this.mesh.frustumCulled=!1,e.add(this.mesh)}setColor(e,t){this.mat.uniforms.uColor.value.set(e),this.mat.uniforms.uBrightColor.value.set(t)}triggerFinishFlash(){this.finishFlash=1,this.fade=Math.max(this.fade,1),this.mesh.visible=!0}update(e,t,i,n,r,a){let o=t||this.finishFlash>.02?1:0;if(this.fade+=(o-this.fade)*(1-Math.exp(-e*6)),this.finishFlash>0&&(this.finishFlash=Math.max(0,this.finishFlash-e*.9)),this.fade<.01){this.mesh.visible=!1;return}this.mesh.visible=!0,this.time+=e*this.speed,this.progress=Math.max(0,Math.min(1,i)),a.copy(r).invert(),this.mesh.quaternion.copy(a).multiply(n);let l=this.positions,c=this.alphas,u=this._angles,d=this._cosAngles,h=this._sinAngles,f=this.count,_=this.frequency,g=this.time,m=this.finishFlash>.05?f:Math.ceil(this.progress*f),p=this.amplitude*.5;for(let y=0;y<f;y++){let v=u[y],x=Math.sin(v*_+g),P=Math.cos(v*(_-1)-g*.8),E=(x+P)*p,A=y<m,C=this.baseRadius+E,w=this.barLength+E*.15,S=C-w*.5,k=C+w*.5,G=d[y],R=h[y],L=y*2,Y=L+1;l[L*3]=G*S,l[L*3+1]=R*S,l[L*3+2]=0,l[Y*3]=G*k,l[Y*3+1]=R*k,l[Y*3+2]=0;let I=A?.92:0;c[L]=I*.72,c[Y]=I}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.mat.uniforms.uFade.value=this.fade,this.mat.uniforms.uFlash.value=this.finishFlash}dispose(){this.geo.dispose(),this.mat.dispose(),this.mesh.parent?.remove(this.mesh)}},vr=class{constructor(e,t=null){this._lastColor="#ffaa38";let i=new zi(11.6,11.6);this.mat=new ct({transparent:!0,depthWrite:!1,depthTest:!1,blending:ti,uniforms:{uProgress:{value:0},uOpacity:{value:0},uMode:{value:0},uColor:{value:new Me("#ffaa38")},uMasterBrightness:t||{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uProgress;
        uniform float uOpacity;
        uniform float uMode;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          if (uOpacity < 0.01) discard;
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);

          float val = 0.0;
          if (uMode < 0.5) {
            float ring = exp(-abs(d - uProgress) * 24.0);
            float trail = smoothstep(uProgress - 0.24, uProgress, d) * step(d, uProgress) * 0.35;
            val = (ring + trail) * (1.0 - smoothstep(0.72, 1.0, uProgress));
          } else if (uMode < 1.5) {
            float r = 0.72 + 0.08 * sin(uProgress * 6.28318);
            float outer = exp(-abs(d - r) * 14.0) * 0.85;
            float hm = max(0.0, 1.0 - abs(d - 0.76));
            float hm2 = hm * hm;
            float halo = hm2 * hm2 * hm * 0.35;
            val = (outer + halo) * (0.55 + 0.45 * sin(uProgress * 6.28318));
          } else {
            float burst = exp(-d * (3.2 + uProgress * 4.0)) * (1.0 - uProgress);
            float ring = exp(-abs(d - uProgress * 0.75) * 18.0) * (1.0 - uProgress) * 0.9;
            val = burst * 1.4 + ring;
          }

          vec3 col = mix(uColor, vec3(1.0, 0.98, 0.92), clamp(val * 0.55, 0.0, 0.7));
          gl_FragColor = vec4(col * 1.4 * uMasterBrightness, clamp(val * uOpacity * uMasterBrightness, 0.0, 0.95));
        }
      `}),this.mesh=new pt(i,this.mat),this.mesh.visible=!1,this.mesh.renderOrder=995,e.add(this.mesh)}update(e,t,i,n,r){let a=null;for(let h of e)(h.effect==="alarm"||h.effect==="shockwave"||h.effect==="core_burst")&&(!a||h.effect==="alarm")&&(a=h);if(!a){this.mesh.visible=!1,this.mat.uniforms.uOpacity.value=0;return}this.mesh.visible=!0,r.copy(n).invert(),this.mesh.quaternion.copy(r).multiply(i);let o=a.color||"#ffaa38";o!==this._lastColor&&(this._lastColor=o,this.mat.uniforms.uColor.value.set(o));let l=Math.max(0,t-a.startTime),c=Math.min(1,l/.28),u=1;if(a.fadeOutStart!==void 0&&a.fadeOutStart!==null)u=Math.max(0,1-(t-a.fadeOutStart)/.75);else if(!a.persistent&&a.duration>0){let h=a.duration-l;h<.85&&(u=Math.max(0,h/.85))}let d=c*u*u;if(a.effect==="alarm")this.mat.uniforms.uMode.value=1,this.mat.uniforms.uProgress.value=l*.95%1,this.mat.uniforms.uOpacity.value=.85*d;else if(a.effect==="core_burst"){this.mat.uniforms.uMode.value=2;let h=a.persistent?l%1.8/1.8:Math.min(1,l/Math.max(.8,a.duration));this.mat.uniforms.uProgress.value=h,this.mat.uniforms.uOpacity.value=1*d}else{this.mat.uniforms.uMode.value=0;let h=1.75,f=a.persistent||a.duration>2.2?l%h/h:Math.min(1,l/Math.max(.6,a.duration));this.mat.uniforms.uProgress.value=f,this.mat.uniforms.uOpacity.value=.95*d}}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.mesh.parent?.remove(this.mesh)}},yr=class{constructor(e,t=null){this.maxItems=16,this.items=[],this._colHome=new Me("#7dffcf"),this._colAway=new Me("#556070"),this._homeHex="#7dffcf",this._awayHex="#556070",this.positions=new Float32Array(this.maxItems*3),this.colors=new Float32Array(this.maxItems*3),this.sizes=new Float32Array(this.maxItems);let i=new ut;i.setAttribute("position",new Je(this.positions,3)),i.setAttribute("aColor",new Je(this.colors,3)),i.setAttribute("aSize",new Je(this.sizes,1)),this.geo=i,this.mat=new ct({transparent:!0,depthWrite:!1,blending:ti,uniforms:{uPixelRatio:{value:1},uMasterBrightness:t||{value:1}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float dist = max(1.5, -mvPos.z);
          gl_PointSize = clamp(aSize * uPixelRatio * (10.5 / dist), 3.0, 56.0);
          vColor = aColor;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        uniform float uMasterBrightness;
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float core = exp(-d2 * 14.0);
          float ring = exp(-abs(d - 0.62) * 14.0) * 0.85;
          vec3 col = mix(vColor, vec3(1.0), core * 0.7);
          gl_FragColor = vec4(col * 1.35 * uMasterBrightness, clamp((core + ring) * uMasterBrightness, 0.0, 1.0));
        }
      `}),this.points=new Vi(i,this.mat),this.points.visible=!1,this.points.frustumCulled=!1,e.add(this.points)}setPixelRatio(e){this.mat.uniforms.uPixelRatio.value=e}syncEntities(e,t){let i=(e||[]).filter(Boolean).slice(0,this.maxItems),n=new Map(this.items.map(r=>[r.entityId,r]));this.items=i.map((r,a)=>{let o=t?.[r],l=String(o?.state||"").toLowerCase(),c=l!==""&&l!=="not_home"&&l!=="off"&&l!=="away"&&l!=="unavailable"&&l!=="unknown"&&r.startsWith("person."),u=c_.has(l)||c,d=n.get(r);return{entityId:r,active:u,angle:d?d.angle:a/Math.max(1,i.length)*Math.PI*2,tilt:(a%3-1)*.36,curR:d?d.curR:u?1.02:1.92}}),this.points.visible=this.items.length>0,this.geo.setDrawRange(0,this.items.length)}update(e,t="#7dffcf",i="#556070"){if(!this.items.length)return;t!==this._homeHex&&(this._homeHex=t,this._colHome.set(t)),i!==this._awayHex&&(this._awayHex=i,this._colAway.set(i));let n=this._colHome,r=this._colAway,a=1-Math.exp(-e*3);for(let o=0;o<this.items.length;o++){let l=this.items[o];l.angle+=e*(l.active?.28:.08);let c=l.active?1.02:1.92;l.curR+=(c-l.curR)*a;let u=Math.cos(l.angle)*l.curR,d=Math.sin(l.angle)*l.curR,h=Math.sin(l.angle+o)*l.curR*Math.sin(l.tilt+.25);this.positions[o*3]=u,this.positions[o*3+1]=h,this.positions[o*3+2]=d;let f=l.active?n:r;this.colors[o*3]=f.r,this.colors[o*3+1]=f.g,this.colors[o*3+2]=f.b,this.sizes[o]=l.active?26:14}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}dispose(){this.geo.dispose(),this.mat.dispose(),this.points.parent?.remove(this.points)}};var st=Math.PI/180,wt={recessDepth:.48,centerSpan:.26,endSpan:.2,bevelSize:0,faceOpacity:.17,wallFresnel:.8,fresnelPower:2.6,edgeOpacity:.04,scanlines:.32},si={sun:{radius:3.95,arcDeg:105,radialWidth:.18,depth:.1,planeTiltX:1,planeTiltY:1,nightDim:.8,opacity:2,maxAlpha:1,color:"#ffaa38",colorMix:.75},moon:{radius:3.75,minArcDeg:0,maxArcDeg:99,radialWidth:.14,depth:.09,planeTiltX:0,planeTiltY:3,silverTint:.3,nightDim:.8,opacity:2,maxAlpha:1,color:"#c8ddff"},presence:{baseRadius:1.55,radiusStep:.1,arcDeg:58,radialWidth:.13,depth:.06,angleSpreadDeg:20,baseTiltX:-80,tiltStepX:90,tiltStepY:-90,orbitSpeed:.54,axisRotSpeed:0,axisWobbleDeg:0,opacity:2.5,maxAlpha:.96,color:"#7dffcf",colorMix:0},aiGyro:{count:3,orbitSpeed:1.9,axisRotSpeed:0,radialWidth:.11,depth:.04,cyanTint:0,opacity:2.5,maxAlpha:.95,color:"#2ee6ff",bars:[{radius:1.4,arcDeg:143,tiltX:1,tiltY:0,dir:1},{radius:1.4,arcDeg:107,tiltX:-85,tiltY:180,dir:-1},{radius:1.4,arcDeg:137,tiltX:1,tiltY:0,dir:1}]},weather:{radius:3.9,minArcDeg:10,maxArcDeg:124,radialWidth:.13,depth:.08,positionDeg:180,orbitSpeed:Math.PI*2*2/60,planeTiltX:-75,planeTiltY:0,thermalTint:.3,opacity:1.2,maxAlpha:.96,colorCold:"#38b6ff",colorHot:"#ff4818"},energy:{radius:3.95,minArcDeg:24,maxArcDeg:155,radialWidth:.15,depth:.09,planeTiltX:90,planeTiltY:15,baseSpeed:.04,loadSpeedBoost:1.3,axisRotSpeed:.04,opacity:1.6,maxAlpha:.96,color:"#ffaa38",colorMix:0}},Do={compact:{sun:3.65,moon:3.45,weather:3.55,energy:3.8,presence:1.55,presenceStep:.1,aiGyro:.85},expanded:{sun:4.25,moon:4.05,weather:4.2,energy:4.35,presence:1.65,presenceStep:.12,aiGyro:1.45}};function wc(s,e,t,i,n,r){let o=e-t,l=e-t*(1-i),c=Math.min(.45,n),u=Math.max(c+.045*2.2,1-r),d=Math.abs(s),h=s>=0?1:-1;if(d<=c)return{r:o,slope:0};if(d<c+.045){let f=(l-o)/.045;return{r:o+(l-o)*((d-c)/.045),slope:f*h}}if(d<=u-.045)return{r:l,slope:0};if(d<u){let f=(o-l)/.045;return{r:l+(o-l)*((d-(u-.045))/.045),slope:f*h}}return{r:o,slope:0}}var Ac=new Map;function h_(s,e,t){let i=`${s.toFixed(3)}|${e.toFixed(3)}|${t.toFixed(3)}`,n=Ac.get(i);if(n)return n;let r=s+e*.5,a=Math.max(.015,t)*.5,o=.045,l=Math.min(.45,wt.centerSpan),c=Math.max(l+o*2.2,1-wt.endSpan),u=[0,l,l+o,c-o,c,1],d=64,h=new Set;for(let R=0;R<=d;R++)h.add(Math.round((-1+2*R/d)*1e5)/1e5);for(let R of u)h.add(Math.round(R*1e5)/1e5),h.add(Math.round(-R*1e5)/1e5);let f=Array.from(h).sort((R,L)=>R-L),_=f.length,g=f.map(R=>wc(R,r,e,wt.recessDepth,wt.centerSpan,wt.endSpan)),m=[],p=[],y=[],v=(R,L,Y,I,V,N)=>{let K=m.length/3;return m.push(R,L,Y),p.push(I,V,N),K},x=(R,L,Y,I)=>{y.push(R,L,Y,R,Y,I)};for(let R=0;R<_;R++)v(f[R],g[R].r,a,0,0,1),v(f[R],r,a,0,0,1);for(let R=0;R<_-1;R++){let L=R*2;x(L,L+1,L+3,L+2)}let P=m.length/3;for(let R=0;R<_;R++)v(f[R],g[R].r,-a,0,0,-1),v(f[R],r,-a,0,0,-1);for(let R=0;R<_-1;R++){let L=P+R*2;x(L,L+2,L+3,L+1)}let E=m.length/3;for(let R=0;R<_;R++)v(f[R],r,-a,1,0,0),v(f[R],r,a,1,0,0);for(let R=0;R<_-1;R++){let L=E+R*2;x(L,L+2,L+3,L+1)}for(let R=0;R<_-1;R++){let L=f[R],Y=f[R+1],I=g[R].r,V=g[R+1].r,N=Math.max(1e-5,Y-L),K=(V-I)/N,ne=v(L,I,-a,K,-2,0),te=v(L,I,a,K,-2,0),le=v(Y,V,a,K,-2,0),Te=v(Y,V,-a,K,-2,0);x(ne,te,le,Te)}{let R=g[0].r,L=v(-1,R,-a,0,-1,0),Y=v(-1,r,-a,0,-1,0),I=v(-1,r,a,0,-1,0),V=v(-1,R,a,0,-1,0);x(L,Y,I,V);let N=g[_-1].r,K=v(1,N,-a,0,1,0),ne=v(1,N,a,0,1,0),te=v(1,r,a,0,1,0),le=v(1,r,-a,0,1,0);x(K,ne,te,le)}let A=new ut;A.setAttribute("position",new Je(new Float32Array(m),3)),A.setAttribute("normal",new Je(new Float32Array(p),3)),A.setIndex(y);let C=[],w=(R,L,Y,I,V,N)=>{C.push(R,L,Y,I,V,N)};for(let R of[-a,a]){for(let L=0;L<_-1;L++)w(f[L],r,R,f[L+1],r,R),w(f[L],g[L].r,R,f[L+1],g[L+1].r,R);w(-1,g[0].r,R,-1,r,R),w(1,g[_-1].r,R,1,r,R)}let S=new Set([-1,1]);for(let R of u)R>.001&&R<.999&&(S.add(Math.round(R*1e5)/1e5),S.add(Math.round(-R*1e5)/1e5));for(let R of S){let L=wc(R,r,e,wt.recessDepth,wt.centerSpan,wt.endSpan);w(R,L.r,-a,R,L.r,a),Math.abs(R)>.999&&w(R,r,-a,R,r,a)}let k=new ut;k.setAttribute("position",new Je(new Float32Array(C),3));let G={meshGeo:A,edgeGeo:k};return Ac.set(i,G),G}function u_(s,e=51.16,t=10.45){let i=25514428768992e-4,n=Date.UTC(2e3,0,6,18,14,0),a=((s-n)%i+i)%i/i,o=.5*(1-Math.cos(a*Math.PI*2)),l=d=>{let h=d/864e5-10957.5,f=(218.316+13.176396*h)*st,_=(134.963+13.064993*h)*st,g=(93.272+13.22935*h)*st,m=f+6.289*st*Math.sin(_),p=5.128*st*Math.sin(g),y=23.4397*st,v=Math.sin(m),x=Math.cos(m),P=Math.sin(p),E=Math.cos(p),A=Math.atan2(v*Math.cos(y)-Math.tan(p)*Math.sin(y),x),C=Math.asin(Math.max(-1,Math.min(1,P*Math.cos(y)+E*Math.sin(y)*v))),w=-t*st,S=e*st,G=(280.16+360.9856235*h)*st-w-A,R=Math.sin(S)*Math.sin(C)+Math.cos(S)*Math.cos(C)*Math.cos(G);return Math.asin(Math.max(-1,Math.min(1,R)))/st},c=l(s),u=l(s+6e5);return{illumination:o,elevation:c,rising:u>=c}}var Ec=`
  uniform vec4 uArm0;
  uniform vec4 uArm1;
  uniform vec4 uArm2;
  uniform float uArmTime;
  uniform float uAnyArmActive;
  uniform mat3 uRootMat;
  uniform mat3 uRootInvMat;

  vec3 _evalHoloLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
    if (arm.w < -0.5) return vec3(0.0);
    float dCos = dot(dir, arm.xyz);
    float coneMask = smoothstep(0.5898, 0.8298, dCos);
    if (coneMask < 0.001) return vec3(0.0);
    float distToHead = r - arm.w;
    float env = exp(-(distToHead * distToHead) / 0.2116);
    float mask = coneMask * env * smoothstep(0.35, 0.95, r);
    if (mask < 0.001) return vec3(0.0);

    vec3 refUp = abs(arm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangA = normalize(cross(arm.xyz, refUp));
    vec3 tangB = cross(arm.xyz, tangA);

    float phase = distToHead * 18.0 - uArmTime * 6.0;
    float j1 = sin(phase * 1.8 + dir.x * 14.0);
    float j2 = sin(phase * 3.7 - dir.y * 21.0 + uArmTime * 11.0) * 0.65;
    float j3 = sin(phase * 6.1 + dir.z * 29.0) * 0.4;
    float jolt = (j1 + j2 + j3) * 0.55;
    glowAcc = max(glowAcc, mask * (0.6 + 1.1 * min(1.2, abs(jolt))));
    return (tangA * jolt + tangB * (j2 - j3) * 0.7 + dir * abs(jolt) * 0.45) * (0.14 * mask);
  }

  vec3 applyHoloArmWaveWorld(vec3 worldPos, out float armGlow) {
    armGlow = 0.0;
    if (uAnyArmActive < 0.5) return worldPos;
    vec3 rp = uRootInvMat * worldPos;
    float r = length(rp);
    vec3 dir = rp / max(0.0001, r);
    vec3 dispRoot = _evalHoloLightningArm(dir, r, uArm0, armGlow)
                  + _evalHoloLightningArm(dir, r, uArm1, armGlow)
                  + _evalHoloLightningArm(dir, r, uArm2, armGlow);
    return worldPos + uRootMat * dispRoot;
  }
`,d_=`
  uniform float uHalfArc;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vArmGlow;
  varying float vDepth;
  ${Ec}
  void main() {
    float ang = 1.57079632679 + position.x * uHalfArc;
    float ca = cos(ang);
    float sa = sin(ang);
    float r = position.y;
    vec3 localPos = vec3(ca * r, sa * r, position.z);

    vec3 localN;
    if (abs(normal.z) > 0.5) {
      localN = vec3(0.0, 0.0, normal.z);
    } else if (normal.y < -1.5) {
      float k = normal.x / max(0.05, r * uHalfArc);
      localN = normalize(vec3(-ca - k * sa, -sa + k * ca, 0.0));
    } else {
      localN = vec3(normal.x * ca - normal.y * sa, normal.x * sa + normal.y * ca, 0.0);
    }

    vec3 worldPos = (modelMatrix * vec4(localPos, 1.0)).xyz;
    float ag = 0.0;
    vec3 displacedWorld = applyHoloArmWaveWorld(worldPos, ag);
    vec4 mvPos = viewMatrix * vec4(displacedWorld, 1.0);
    float centerZ = (viewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
    float relZ = mvPos.z - centerZ;
    vDepth = clamp(0.68 + relZ * 0.11, 0.26, 1.0);
    vNormalView = normalize(normalMatrix * localN);
    vViewDir = normalize(-mvPos.xyz);
    vLocalPos = localPos;
    vArmGlow = ag;
    gl_Position = projectionMatrix * mvPos;
  }
`,p_=`
  uniform vec3 uColor;
  uniform vec3 uBrightColor;
  uniform float uFaceOpacity;
  uniform float uWallFresnel;
  uniform float uFresnelPower;
  uniform float uScanlines;
  uniform float uDimFactor;
  uniform float uMaxAlpha;
  uniform float uTime;
  uniform float uMasterBrightness;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vArmGlow;
  varying float vDepth;
  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, uFresnelPower);
    float scan = 0.5 + 0.5 * sin(vLocalPos.y * 28.0 + vLocalPos.z * 22.0 - uTime * 2.4);
    float scanFactor = mix(1.0, 0.72 + 0.42 * scan, uScanlines);
    float glow = vArmGlow * 0.1;
    vec3 col = mix(uColor, uBrightColor, clamp(fresnel * 0.78 + glow * 0.5, 0.0, 1.0));
    col *= (0.95 + fresnel * 0.85 + glow) * scanFactor * uDimFactor * (0.45 + 0.55 * vDepth) * uMasterBrightness;
    float alpha = ((uFaceOpacity + fresnel * uWallFresnel) * scanFactor + glow * 0.35) * uDimFactor * vDepth * uMasterBrightness;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, uMaxAlpha));
  }
`,f_=`
  uniform float uHalfArc;
  varying float vArmGlow;
  varying float vDepth;
  ${Ec}
  void main() {
    float ang = 1.57079632679 + position.x * uHalfArc;
    vec3 localPos = vec3(cos(ang) * position.y, sin(ang) * position.y, position.z);
    vec3 worldPos = (modelMatrix * vec4(localPos, 1.0)).xyz;
    float ag = 0.0;
    vec3 displacedWorld = applyHoloArmWaveWorld(worldPos, ag);
    vec4 mvPos = viewMatrix * vec4(displacedWorld, 1.0);
    float centerZ = (viewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
    vDepth = clamp(0.68 + (mvPos.z - centerZ) * 0.11, 0.26, 1.0);
    vArmGlow = ag;
    gl_Position = projectionMatrix * mvPos;
  }
`,m_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uMasterBrightness;
  varying float vArmGlow;
  varying float vDepth;
  void main() {
    float glow = vArmGlow * 0.1;
    gl_FragColor = vec4(uColor * (1.0 + glow) * uMasterBrightness, clamp((uOpacity + glow * 0.25) * vDepth * uMasterBrightness, 0.0, 0.95));
  }
`,ci=class{constructor(e,t,i=!0){this.gimbal=new Rt,this.pivot=new Rt,this.gimbal.add(this.pivot),this.gimbal.visible=!1,e.add(this.gimbal),this.uniforms={uHalfArc:{value:.9},uColor:{value:new Me("#ff8c1a")},uBrightColor:{value:new Me("#fff0bd")},uFaceOpacity:{value:wt.faceOpacity},uWallFresnel:{value:wt.wallFresnel},uFresnelPower:{value:wt.fresnelPower},uScanlines:{value:wt.scanlines},uDimFactor:{value:1},uMaxAlpha:{value:.96},uTime:{value:0},...t},this.mat=new ct({transparent:!0,depthWrite:!1,side:Bt,blending:Si,uniforms:this.uniforms,vertexShader:d_,fragmentShader:p_}),this.edgeUniforms={uHalfArc:{value:.9},uColor:{value:new Me("#fff0bd")},uOpacity:{value:wt.edgeOpacity},...t},this.edgeMat=new ct({transparent:!0,depthWrite:!1,blending:Si,uniforms:this.edgeUniforms,vertexShader:f_,fragmentShader:m_}),this.mesh=null,this.edges=null,this._geoKey="",this._showEdges=i}setShowEdges(e){this._showEdges=!!e,this.edges&&(this.edges.visible=this._showEdges)}ensureGeometry(e,t,i,n){if(t<3.5)return this.gimbal.visible=!1,!1;let a=Math.max(4,Math.min(340,t))*st*.5;this.uniforms.uHalfArc.value=a,this.edgeUniforms.uHalfArc.value=a;let o=`${e.toFixed(3)}|${i.toFixed(3)}|${n.toFixed(3)}`;if(o===this._geoKey&&this.mesh)return!0;this._geoKey=o,this.mesh&&this.pivot.remove(this.mesh),this.edges&&this.pivot.remove(this.edges);let{meshGeo:l,edgeGeo:c}=h_(e,i,n);return this.mesh=new pt(l,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2,this.pivot.add(this.mesh),this.edges=new Hi(c,this.edgeMat),this.edges.frustumCulled=!1,this.edges.renderOrder=-1,this.edges.visible=this._showEdges,this.pivot.add(this.edges),!0}setStyle(e,t,i=1,n=1,r=.96){let a=Math.max(.05,n);this.uniforms.uColor.value.copy(e),this.uniforms.uBrightColor.value.copy(t),this.uniforms.uFaceOpacity.value=wt.faceOpacity*a,this.uniforms.uWallFresnel.value=wt.wallFresnel*a,this.uniforms.uDimFactor.value=i,this.uniforms.uMaxAlpha.value=r,this.edgeUniforms.uColor.value.copy(t),this.edgeUniforms.uOpacity.value=Math.min(r,wt.edgeOpacity*a*i)}dispose(){this.mat.dispose(),this.edgeMat.dispose(),this.gimbal.parent?.remove(this.gimbal)}},br=class{constructor(e,t=null,i=null){this.root=new Rt,e.add(this.root),this._rootMat3=new ke,this._rootInvMat3=new ke,this._tmpMat4=new ot,this._showEdges=!0,this._sharedArmUniforms={uArm0:t?.uArm0||{value:new je(1,0,0,-10)},uArm1:t?.uArm1||{value:new je(0,1,0,-10)},uArm2:t?.uArm2||{value:new je(0,0,1,-10)},uArmTime:t?.uArmTime||{value:0},uAnyArmActive:t?.uAnyArmActive||{value:0},uMasterBrightness:i||{value:1},uRootMat:{value:this._rootMat3},uRootInvMat:{value:this._rootInvMat3}},this.sunUnit=null,this.moonUnit=null,this.presenceUnits=[],this.aiUnits=[],this.weatherUnit=null,this.energyUnit=null,this.sunElev=35,this.sunRising=!0,this.hasSunEntity=!1,this.moonAstro={illumination:.5,elevation:0,rising:!0},this._lastMoonCalcMs=0,this.presenceCount=0,this.weatherTempC=null,this.energyLoadNorm=0,this._smoothEnergyLoad=0,this._energyAngle=0,this._aiBlend=0,this._autoWeatherEid="",this._autoEnergyEid="",this._presenceRawRef=null,this._presenceParsed=[],this._colSun=new Me(si.sun.color),this._colSilver=new Me(si.moon.color),this._colCold=new Me(si.weather.colorCold),this._colHot=new Me(si.weather.colorHot),this._tmpA=new Me,this._tmpB=new Me,this._radiusOverrides={...Do.compact}}setLayout(e){let t=Do[e]||Do.compact;this._radiusOverrides={...t}}setRadiusOverrides(e){this._radiusOverrides=e&&typeof e=="object"?{...e}:null}setShowEdges(e){let t=!!e;this._showEdges!==t&&(this._showEdges=t,this._forEachUnit(i=>i.setShowEdges(t)))}_forEachUnit(e){this.sunUnit&&e(this.sunUnit),this.moonUnit&&e(this.moonUnit);for(let t of this.presenceUnits)e(t);for(let t of this.aiUnits)e(t);this.weatherUnit&&e(this.weatherUnit),this.energyUnit&&e(this.energyUnit)}prewarm(e){let t=si.aiGyro;if(e?.enable_arc_ai_gyro){for(;this.aiUnits.length<t.count;)this.aiUnits.push(new ci(this.root,this._sharedArmUniforms,this._showEdges));for(let n=0;n<t.count;n++){let r=t.bars[n];this.aiUnits[n].ensureGeometry(this._radiusOverrides?.aiGyro??r.radius,r.arcDeg,t.radialWidth,t.depth),this.aiUnits[n].gimbal.visible=!1}}else if(!this.sunUnit&&!this.moonUnit&&!this.aiUnits.length){this.aiUnits.push(new ci(this.root,this._sharedArmUniforms,this._showEdges));let n=t.bars[0];this.aiUnits[0].ensureGeometry(this._radiusOverrides?.aiGyro??n.radius,n.arcDeg,t.radialWidth,t.depth),this.aiUnits[0].gimbal.visible=!1}let i=[];return this._forEachUnit(n=>i.push(n)),i}syncFromHass(e,t){if(!(!e||!e.states)){if(t.enable_arc_sun){let i=e.states["sun.sun"];i&&i.attributes&&typeof i.attributes.elevation=="number"?(this.sunElev=i.attributes.elevation,this.sunRising=i.attributes.rising!==!1,this.hasSunEntity=!0):this.hasSunEntity=!1}if(t.enable_arc_moon){let i=Date.now();if(i-this._lastMoonCalcMs>3e4){let n=Number(e.config?.latitude)||51.16,r=Number(e.config?.longitude)||10.45;this.moonAstro=u_(i,n,r),this._lastMoonCalcMs=i}}if(t.enable_arc_presence){t.presence_entities!==this._presenceRawRef&&(this._presenceRawRef=t.presence_entities,this._presenceParsed=Array.isArray(t.presence_entities)?t.presence_entities:typeof t.presence_entities=="string"?t.presence_entities.split(",").map(n=>n.trim()).filter(Boolean):[]);let i=0;for(let n of this._presenceParsed){let r=e.states[n];if(!r)continue;let a=String(r.state||"").toLowerCase();(a==="home"||a==="on"||a==="true"||a==="detected"||a==="occupied")&&i++}this.presenceCount=Math.min(6,i)}else this.presenceCount=0;if(t.enable_arc_weather){let i=null,n=(t.arc_weather_entity||"").trim(),r=n||this._autoWeatherEid;if((!r||!e.states[r])&&(r="",!n)){for(let a in e.states)if(a.startsWith("weather.")&&typeof e.states[a]?.attributes?.temperature=="number"){r=a,this._autoWeatherEid=a;break}}if(r&&e.states[r]){let a=e.states[r];if(typeof a.attributes?.temperature=="number")i=a.attributes.temperature;else{let o=parseFloat(a.state);Number.isFinite(o)&&(i=o)}}this.weatherTempC=i}if(t.enable_arc_energy){let i=null,n="",r=(t.arc_energy_entity||"").trim(),a=r||this._autoEnergyEid;if((!a||!e.states[a])&&(a="",!r))for(let o in e.states){if(!o.startsWith("sensor."))continue;let l=e.states[o];if(l?.attributes?.device_class==="power"&&Number.isFinite(parseFloat(l.state))){a=o,this._autoEnergyEid=o;break}}if(a&&e.states[a]){let o=e.states[a],l=parseFloat(o.state);Number.isFinite(l)&&(i=Math.abs(l),n=String(o.attributes?.unit_of_measurement||"").trim())}if(i!==null){n==="kW"&&(i*=1e3);let o=n==="%"?100:Math.max(10,Number(t.arc_energy_max)||3500);this.energyLoadNorm=Math.max(0,Math.min(1,i/o))}else this.energyLoadNorm=0}}}update(e,t,i,n,r,a,o=null){if(o&&this._sharedArmUniforms.uAnyArmActive.value>.5&&(this._tmpMat4.makeRotationFromQuaternion(o),this._rootMat3.setFromMatrix4(this._tmpMat4),this._rootInvMat3.copy(this._rootMat3).transpose()),i.enable_arc_sun){this.sunUnit||(this.sunUnit=new ci(this.root,this._sharedArmUniforms,this._showEdges));let g=si.sun;this.sunUnit.ensureGeometry(this._radiusOverrides?.sun??g.radius,g.arcDeg,g.radialWidth,g.depth),this.sunUnit.gimbal.visible=!0;let m;if(this.hasSunEntity){let x=Math.max(-1,Math.min(1,this.sunElev/90));m=Math.acos(x)*(this.sunRising?1:-1)}else{let x=new Date;m=(12-(x.getHours()+x.getMinutes()/60))/24*Math.PI*2}this.sunUnit.gimbal.rotation.set(g.planeTiltX*st,g.planeTiltY*st,0),this.sunUnit.pivot.rotation.z=m;let p=yt.smoothstep(Math.cos(m),-.25,.15),y=g.nightDim+(1-g.nightDim)*p,v=i.arc_sun_tint!==!1?g.colorMix:0;this._tmpA.copy(r).lerp(this._colSun,v),this._tmpB.copy(a).lerp(this._colSun,v*.55),this.sunUnit.setStyle(this._tmpA,this._tmpB,y,g.opacity,g.maxAlpha),this.sunUnit.uniforms.uTime.value=t}else this.sunUnit&&(this.sunUnit.gimbal.visible=!1);if(i.enable_arc_moon){this.moonUnit||(this.moonUnit=new ci(this.root,this._sharedArmUniforms,this._showEdges));let g=si.moon,m=g.minArcDeg+(g.maxArcDeg-g.minArcDeg)*this.moonAstro.illumination;if(this.moonUnit.ensureGeometry(this._radiusOverrides?.moon??g.radius,m,g.radialWidth,g.depth)){this.moonUnit.gimbal.visible=!0;let p=Math.max(-1,Math.min(1,this.moonAstro.elevation/90)),y=Math.acos(p)*(this.moonAstro.rising?1:-1);this.moonUnit.gimbal.rotation.set(g.planeTiltX*st,g.planeTiltY*st,0),this.moonUnit.pivot.rotation.z=y;let v=yt.smoothstep(Math.cos(y),-.25,.15),x=g.nightDim+(1-g.nightDim)*v,P=i.arc_moon_tint!==!1?g.silverTint:0;this._tmpA.copy(r).lerp(this._colSilver,P),this._tmpB.copy(a).lerp(this._colSilver,P*.7),this.moonUnit.setStyle(this._tmpA,this._tmpB,x,g.opacity,g.maxAlpha),this.moonUnit.uniforms.uTime.value=t}}else this.moonUnit&&(this.moonUnit.gimbal.visible=!1);let l=i.enable_arc_presence?this.presenceCount:0;for(;this.presenceUnits.length<l;)this.presenceUnits.push(new ci(this.root,this._sharedArmUniforms,this._showEdges));let c=si.presence,u=this._radiusOverrides?.presence??c.baseRadius,d=this._radiusOverrides?.presenceStep??c.radiusStep;for(let g=0;g<this.presenceUnits.length;g++){let m=this.presenceUnits[g];if(g<l){let p=u+g*d;m.ensureGeometry(p,c.arcDeg,c.radialWidth,c.depth),m.gimbal.visible=!0;let y=g%2===0?1:-1,v=(c.baseTiltX+g*c.tiltStepX)*st,x=g*c.tiltStepY*st+t*c.axisRotSpeed*y;m.gimbal.rotation.set(v,x,0),m.pivot.rotation.z=g*c.angleSpreadDeg*st+t*c.orbitSpeed*y,m.setStyle(r,a,.92,c.opacity,c.maxAlpha),m.uniforms.uTime.value=t+g*1.3}else m.gimbal.visible=!1}let f=i.enable_arc_ai_gyro&&(n==="thinking"||n==="processing")?1:0;this._aiBlend+=(f-this._aiBlend)*(1-Math.exp(-5.5*e));let _=si.aiGyro;if(this._aiBlend>.015){for(;this.aiUnits.length<_.count;)this.aiUnits.push(new ci(this.root,this._sharedArmUniforms,this._showEdges));let g=.86+.14*this._aiBlend;for(let m=0;m<_.count;m++){let p=this.aiUnits[m],y=_.bars[m];p.ensureGeometry(this._radiusOverrides?.aiGyro??y.radius,y.arcDeg,_.radialWidth,_.depth),p.gimbal.visible=!0,p.gimbal.scale.setScalar(g),p.gimbal.rotation.set(y.tiltX*st+Math.sin(t*.7+m)*.12,y.tiltY*st+t*_.axisRotSpeed*y.dir,0),p.pivot.rotation.z=t*_.orbitSpeed*y.dir+m*1.4,p.setStyle(r,a,this._aiBlend,_.opacity,_.maxAlpha),p.uniforms.uTime.value=t*1.8+m}}else if(this.aiUnits.length)for(let g of this.aiUnits)g.gimbal.visible=!1;if(i.enable_arc_weather&&this.weatherTempC!==null){this.weatherUnit||(this.weatherUnit=new ci(this.root,this._sharedArmUniforms,this._showEdges));let g=si.weather,m=Math.max(0,Math.min(1,(this.weatherTempC- -10)/50)),p=g.minArcDeg+(g.maxArcDeg-g.minArcDeg)*m;this.weatherUnit.ensureGeometry(this._radiusOverrides?.weather??g.radius,p,g.radialWidth,g.depth)&&(this.weatherUnit.gimbal.visible=!0,this.weatherUnit.gimbal.rotation.set(g.planeTiltX*st,g.planeTiltY*st,0),this.weatherUnit.pivot.rotation.z=-g.positionDeg*st+t*g.orbitSpeed,this._tmpA.copy(this._colCold).lerp(this._colHot,m),this._tmpB.copy(r).lerp(this._tmpA,g.thermalTint),this.weatherUnit.setStyle(this._tmpB,a,.9,g.opacity,g.maxAlpha),this.weatherUnit.uniforms.uTime.value=t)}else this.weatherUnit&&(this.weatherUnit.gimbal.visible=!1);if(i.enable_arc_energy){this.energyUnit||(this.energyUnit=new ci(this.root,this._sharedArmUniforms,this._showEdges));let g=si.energy;this._smoothEnergyLoad+=(this.energyLoadNorm-this._smoothEnergyLoad)*(1-Math.exp(-3*e));let m=g.minArcDeg+(g.maxArcDeg-g.minArcDeg)*this._smoothEnergyLoad;this.energyUnit.ensureGeometry(this._radiusOverrides?.energy??g.radius,m,g.radialWidth,g.depth)&&(this.energyUnit.gimbal.visible=!0,this._energyAngle+=e*(g.baseSpeed+this._smoothEnergyLoad*g.loadSpeedBoost),this.energyUnit.gimbal.rotation.set(g.planeTiltX*st,g.planeTiltY*st+t*g.axisRotSpeed,0),this.energyUnit.pivot.rotation.z=this._energyAngle,this.energyUnit.setStyle(r,a,.75+.25*this._smoothEnergyLoad,g.opacity,g.maxAlpha),this.energyUnit.uniforms.uTime.value=t*(1+this._smoothEnergyLoad*1.5))}else this.energyUnit&&(this.energyUnit.gimbal.visible=!1)}dispose(){this.sunUnit?.dispose(),this.moonUnit?.dispose(),this.presenceUnits.forEach(e=>e.dispose()),this.aiUnits.forEach(e=>e.dispose()),this.weatherUnit?.dispose(),this.energyUnit?.dispose(),this.root.parent?.remove(this.root)}};var hi={idle:{amplitude:.86,waveFreq:.84,flowSpeed:.6,spikeAmount:0,spikeSharpness:2.2,highFreqAmount:0,highFreqSpeed:1,pulseDepth:.08,pulseSpeed:.6,reactivity:.05,opacityScale:1,brightness:1.4,sparkBrightness:1},listening:{amplitude:1,waveFreq:.93,flowSpeed:2.25,spikeAmount:0,spikeSharpness:1.8,highFreqAmount:0,highFreqSpeed:1,pulseDepth:.08,pulseSpeed:2.5,reactivity:.14,micScaleBoost:.12,micGlowBoost:.18,opacityScale:1.1,brightness:1.35,sparkBrightness:.55},wakeword:{amplitude:.74,waveFreq:.85,flowSpeed:1.6,spikeAmount:0,spikeSharpness:2,highFreqAmount:0,highFreqSpeed:1.5,wakePeakAmp:.62,wakeScaleBoost:.39,wakeRipple:.34,wakeAttack:.14,wakeDecay:1,wakeSettleDuration:.9,opacityScale:.9,brightness:1.35,sparkBrightness:1.45},thinking:{amplitude:.96,waveFreq:1.18,flowSpeed:2.65,spikeAmount:.08,spikeSharpness:2.1,highFreqAmount:.02,highFreqSpeed:1.8,pulseDepth:.09,pulseSpeed:2.2,reactivity:.12,opacityScale:1.05,brightness:1.5,sparkBrightness:1.25},speaking:{amplitude:1.26,waveFreq:.52,flowSpeed:2.85,spikeAmount:0,spikeSharpness:1,highFreqAmount:0,highFreqSpeed:.5,speechDynamic:.58,pulseDepth:.11,opacityScale:.88,brightness:1.8,sparkBrightness:1.35},music:{amplitude:.54,waveFreq:1.4,flowSpeed:3.5,spikeAmount:0,spikeSharpness:2.6,highFreqAmount:0,highFreqSpeed:4.2,bassPunch:.12,trebleDance:.35,opacityScale:1,brightness:1.4,sparkBrightness:1.6}},__=`
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 computeSilkPosition(vec3 basePos, float time, float highTime, float amplitude, float detailScale) {
    vec3 dir = normalize(basePos);
    float radius = length(basePos);
    // Scale displacements proportionally from prototype sphere (2.05) to Natural Core (~0.86 base * uScale/1.9)
    float dispScale = radius / 2.05;

    vec3 flow = vec3(time * 0.075, -time * 0.06, time * 0.05);
    float primaryWave = snoise(dir * uWaveFreq + flow);
    float totalWave = primaryWave;
    if (detailScale > 0.5) {
      float secondaryWave = snoise(dir * (uWaveFreq * 1.5) - flow * 0.85 + vec3(4.2, 8.7, 2.1));
      totalWave = (primaryWave * 0.72) + (secondaryWave * 0.28);
    }

    float spikeWave = 0.0;
    if (detailScale > 0.5 && uSpikeAmount > 0.0005) {
      vec3 spikeFlow = vec3(highTime * 0.35, -highTime * 0.28, highTime * 0.22);
      float nSpike1 = snoise(dir * (uWaveFreq * 2.35) + spikeFlow);
      float ridge1 = 1.0 - abs(nSpike1);
      float combinedRidge = pow(clamp(ridge1, 0.0, 1.0), uSpikeSharpness);
      spikeWave = (combinedRidge - 0.32) * uSpikeAmount;
    }

    float hfWave = 0.0;
    if (uHighFreqAmount > 0.0005) {
      float hf1 = snoise(dir * 5.2 + vec3(0.0, highTime * 1.5, highTime * 1.1));
      float hf2 = sin(dir.y * 13.0 + highTime * 5.5) * 0.35;
      hfWave = (hf1 * 0.7 + hf2 * 0.3) * uHighFreqAmount;
    }

    float wakeWave = 0.0;
    if (uWakeRipple > 0.0005) {
      float distToRing = abs(dir.y - uWakeProgress);
      float ringProfile = exp(-distToRing * distToRing * 10.0);
      wakeWave = ringProfile * uWakeRipple;
    }

    vec3 stretch = vec3(1.08, 0.96, 1.04);
    float finalRadius = (radius * (1.0 + uScalePulse)) + ((totalWave * amplitude) + spikeWave + hfWave + wakeWave) * dispScale;
    return (dir * stretch) * finalRadius;
  }

  vec3 _evalBubbleLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
    if (arm.w < -0.5) return vec3(0.0);
    float dCos = dot(dir, arm.xyz);
    float coneMask = smoothstep(0.55, 0.84, dCos);
    if (coneMask < 0.001) return vec3(0.0);
    float distToHead = r - arm.w;
    float env = exp(-(distToHead * distToHead) / 0.26);
    float mask = coneMask * env * smoothstep(0.20, 0.65, r);
    if (mask < 0.001) return vec3(0.0);

    vec3 refUp = abs(arm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangA = normalize(cross(arm.xyz, refUp));
    vec3 tangB = cross(arm.xyz, tangA);

    float phase = distToHead * 18.0 - uArmTime * 6.0;
    float j1 = sin(phase * 1.8 + dir.x * 14.0);
    float j2 = sin(phase * 3.7 - dir.y * 21.0 + uArmTime * 11.0) * 0.65;
    float j3 = sin(phase * 6.1 + dir.z * 29.0) * 0.4;
    float jolt = (j1 + j2 + j3) * 0.55;
    glowAcc = max(glowAcc, mask * (0.65 + 1.15 * min(1.2, abs(jolt))));
    return (tangA * jolt + tangB * (j2 - j3) * 0.7 + dir * abs(jolt) * 0.45) * (0.11 * mask);
  }
`,xr=class{constructor(e,t){this.group=new Rt,this.group.visible=!1,this._glslColorGrade=e,this._sharedUniforms=t,this._builtTier=null,this._mesh=null,this._sparks=null,this._lastMode="idle",this._prevAiState="idle",this._wakeActive=!1,this._wakeElapsed=0,this._wakeEnergy=0,this._settleProgress=1,this._wakeProgress=-1.3,this._accumFlowTime=0,this._accumHighTime=0,this._cur={amplitude:hi.idle.amplitude,waveFreq:hi.idle.waveFreq,spikeAmount:0,spikeSharpness:2.2,highFreqAmount:0,opacityScale:1,brightness:hi.idle.brightness,sparkBrightness:hi.idle.sparkBrightness},this._mat=null,this._sparkMat=null}_getTierConfig(e){return e==="low"?{tier:"low",segW:48,segH:36,sparks:40,detail:0}:e==="high"?{tier:"high",segW:112,segH:84,sparks:140,detail:1}:{tier:"medium",segW:80,segH:60,sparks:90,detail:1}}ensureBuilt(e){let t=this._getTierConfig(e);if(this._mesh&&this._builtTier===t.tier){this._mat&&(this._mat.uniforms.uDetail.value=t.detail);return}this.dispose(),this._builtTier=t.tier;let i=new lr(.774,t.segW,t.segH);this._mat=new ct({transparent:!0,depthWrite:!1,blending:ti,side:Bt,uniforms:{uTime:{value:0},uHighTime:{value:0},uScale:{value:1.9},uDetail:{value:t.detail},uAmplitude:{value:hi.idle.amplitude},uWaveFreq:{value:hi.idle.waveFreq},uSpikeAmount:{value:0},uSpikeSharpness:{value:2.2},uHighFreqAmount:{value:0},uScalePulse:{value:0},uWakeRipple:{value:0},uWakeProgress:{value:-1.3},uColorDeep:{value:new Me("#c44208")},uColorMid:{value:new Me("#ff8c1a")},uColorEdge:{value:new Me("#fff0bd")},uOpacityScale:{value:1},uBrightness:{value:hi.idle.brightness},uCoreAlpha:this._sharedUniforms.coreAlpha,uSaturation:this._sharedUniforms.saturation,uColorBoost:this._sharedUniforms.colorBoost,uMasterBrightness:this._sharedUniforms.masterBrightness,uArm0:this._sharedUniforms.arm0,uArm1:this._sharedUniforms.arm1,uArm2:this._sharedUniforms.arm2,uArmTime:this._sharedUniforms.armTime,uAnyArmActive:this._sharedUniforms.anyArmActive},vertexShader:`
        uniform float uTime;
        uniform float uHighTime;
        uniform float uScale;
        uniform float uDetail;
        uniform float uAmplitude;
        uniform float uWaveFreq;
        uniform float uSpikeAmount;
        uniform float uSpikeSharpness;
        uniform float uHighFreqAmount;
        uniform float uScalePulse;
        uniform float uWakeRipple;
        uniform float uWakeProgress;
        uniform vec4 uArm0;
        uniform vec4 uArm1;
        uniform vec4 uArm2;
        uniform float uArmTime;
        uniform float uAnyArmActive;

        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vFoldCompression;
        varying float vArmGlow;

        ${__}

        void main() {
          float scaleRatio = max(0.25, uScale / 1.9);
          vec3 scaledBase = position * scaleRatio;

          vec3 p0 = computeSilkPosition(scaledBase, uTime, uHighTime, uAmplitude, uDetail);

          vec3 radial = normalize(scaledBase);
          vec3 refUp = abs(radial.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 tangent = normalize(cross(refUp, radial));
          vec3 bitangent = cross(radial, tangent);

          float eps = 0.015;
          float r = length(scaledBase);
          float normalDetail = uDetail > 0.5 ? 1.0 : 0.0;
          vec3 p1 = computeSilkPosition(normalize(scaledBase + tangent * eps) * r, uTime, uHighTime, uAmplitude, normalDetail);
          vec3 p2 = computeSilkPosition(normalize(scaledBase + bitangent * eps) * r, uTime, uHighTime, uAmplitude, normalDetail);

          vec3 d1 = p1 - p0;
          vec3 d2 = p2 - p0;
          vec3 crossVec = cross(d1, d2);
          float deformedArea = length(crossVec);
          vec3 deformedNormal = deformedArea > 1e-6 ? (crossVec / deformedArea) : radial;
          if (dot(deformedNormal, radial) < 0.0) deformedNormal = -deformedNormal;

          float baseArea = eps * eps * r * r;
          vFoldCompression = clamp((baseArea / max(deformedArea, 1e-6)) - 0.8, 0.0, 1.5);

          float armGlow = 0.0;
          if (uAnyArmActive > 0.5) {
            float pr = length(p0);
            vec3 pDir = p0 / max(0.0001, pr);
            vec3 armDisp = _evalBubbleLightningArm(pDir, pr, uArm0, armGlow)
                         + _evalBubbleLightningArm(pDir, pr, uArm1, armGlow)
                         + _evalBubbleLightningArm(pDir, pr, uArm2, armGlow);
            p0 += armDisp;
          }
          vArmGlow = armGlow;

          vec4 mvPosition = modelViewMatrix * vec4(p0, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * deformedNormal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform vec3 uColorDeep;
        uniform vec3 uColorMid;
        uniform vec3 uColorEdge;
        uniform float uOpacityScale;
        uniform float uBrightness;
        uniform float uCoreAlpha;

        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vFoldCompression;
        varying float vArmGlow;

        ${this._glslColorGrade}

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);

          float ndotv = abs(dot(normal, viewDir));
          float fresnel = 1.0 - ndotv;

          float sheerBody = pow(fresnel, 1.55);
          float silkFold  = pow(fresnel, 3.3);
          float crispRim  = pow(fresnel, 6.2);
          float densityBoost = clamp(vFoldCompression, 0.0, 1.4);

          vec3 color = mix(uColorDeep, uColorMid, sheerBody * 0.85 + densityBoost * 0.15);
          color = mix(color, uColorEdge, clamp(silkFold * 0.85 + crispRim * 0.5, 0.0, 1.0));
          color += uColorEdge * (crispRim * 0.92 + silkFold * densityBoost * 0.42);

          // Nerve-lightning surge passing through the bubble during speaking/music (subtle accent)
          if (vArmGlow > 0.001) {
            color += uColorEdge * (vArmGlow * 0.42);
          }

          float alpha = clamp(
            (0.066 + sheerBody * 0.224 + silkFold * 0.448 + crispRim * 0.512 + densityBoost * 0.088 + vArmGlow * 0.112) * uOpacityScale,
            0.0,
            1.0
          );

          vec3 graded = gradeColor(color * (0.45 + alpha * 0.55) * uBrightness);
          gl_FragColor = vec4(graded, clamp(alpha * uCoreAlpha * uMasterBrightness, 0.0, 0.98));
        }
      `}),this._mesh=new pt(i,this._mat),this.group.add(this._mesh);let n=t.sparks,r=new ut,a=new Float32Array(n*3),o=new Float32Array(n);for(let l=0;l<n;l++){let c=.72+Math.random()*.92,u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);a[l*3]=c*Math.sin(d)*Math.cos(u),a[l*3+1]=c*Math.sin(d)*Math.sin(u)*.88,a[l*3+2]=c*Math.cos(d),o[l]=Math.random()*Math.PI*2}r.setAttribute("position",new Je(a,3)),r.setAttribute("aPhase",new Je(o,1)),this._sparkMat=new ct({transparent:!0,depthWrite:!1,blending:ti,uniforms:{uTime:{value:0},uScale:{value:1.9},uColor:{value:new Me("#fff0bd")},uBrightness:{value:hi.idle.sparkBrightness},uCoreAlpha:this._sharedUniforms.coreAlpha,uSaturation:this._sharedUniforms.saturation,uColorBoost:this._sharedUniforms.colorBoost,uMasterBrightness:this._sharedUniforms.masterBrightness},vertexShader:`
        uniform float uTime;
        uniform float uScale;
        attribute float aPhase;
        varying float vAlpha;
        void main() {
          float scaleRatio = max(0.25, uScale / 1.9);
          vec3 pos = position * scaleRatio;
          pos.y += sin(uTime * 0.45 + aPhase) * 0.07 * scaleRatio;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float twinkle = 0.5 + 0.5 * sin(uTime * 2.2 + aPhase * 3.0);
          gl_PointSize = (18.0 / max(0.5, -mvPosition.z)) * (0.45 + twinkle * 0.65);
          vAlpha = 0.16 + twinkle * 0.56;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uBrightness;
        uniform float uCoreAlpha;
        varying float vAlpha;
        ${this._glslColorGrade}
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float falloff = pow(1.0 - dist * 2.0, 2.0);
          vec3 col = gradeColor(uColor * falloff * uBrightness);
          gl_FragColor = vec4(col, clamp(vAlpha * falloff * uBrightness * uCoreAlpha, 0.0, 1.0));
        }
      `}),this._sparks=new Vi(r,this._sparkMat),this.group.add(this._sparks)}triggerWakeWord(){this._wakeActive=!0,this._wakeElapsed=0,this._wakeEnergy=0,this._settleProgress=0,this._wakeProgress=-1.25}setColors(e,t,i){this._mat&&(this._mat.uniforms.uColorDeep.value.copy(e),this._mat.uniforms.uColorMid.value.copy(t),this._mat.uniforms.uColorEdge.value.copy(i),this._sparkMat&&this._sparkMat.uniforms.uColor.value.copy(i))}setScale(e){this._mat&&(this._mat.uniforms.uScale.value=e),this._sparkMat&&(this._sparkMat.uniforms.uScale.value=e)}update(e,t,i){if(!this.group.visible||!this._mat)return;let{aiState:n="idle",audioLevel:r=0,cpuPulse:a=0,musicBeat:o=0,hasRippleEffect:l=!1,idleBreathing:c=!0,coreQuality:u=1}=i;(n==="listening"||n==="wakeword")&&this._prevAiState==="idle"&&this.triggerWakeWord(),this._prevAiState=n;let d="idle";n==="responding"||n==="speaking"?d="speaking":n==="thinking"||n==="processing"?d="thinking":n==="listening"?d=this._wakeActive?"wakeword":"listening":n==="wakeword"?d="wakeword":o>.004&&(d="music");let h=hi[d]||hi.idle,f=0,_=0,g=0,m=0,p=0,y=1,v=1,x=0,P=-1.3;if(d==="idle"){let C=c?Math.sin(t*h.pulseSpeed*Math.PI):0;_=C*h.pulseDepth*.35+a*.85,f=C*h.reactivity*.25+a*.65,p=a*1.4}else if(d==="listening"){let C=yt.clamp(r,0,1);_=Math.sin(t*h.pulseSpeed*Math.PI)*h.pulseDepth*.5+C*(h.micScaleBoost??.12),f=C*h.reactivity,p=C*(h.micGlowBoost??.18),y=1+C*.45}else if(d==="wakeword"){let C=Math.max(.02,h.wakeAttack),w=Math.max(.1,h.wakeDecay),S=Math.max(.15,h.wakeSettleDuration??.85);if(this._wakeActive){if(this._wakeElapsed+=e,this._wakeElapsed<=C){let G=this._wakeElapsed/C;this._wakeEnergy=1-Math.pow(1-G,3),this._settleProgress=0}else{let G=this._wakeElapsed-C,R=Math.min(1,G/w);this._wakeEnergy=Math.pow(1-R,2.2);let L=Math.min(1,G/S);this._settleProgress=L*L*(3-2*L),R>=1&&L>=1&&(this._wakeEnergy=0,this._settleProgress=1,this._wakeActive=!1)}this._wakeProgress+=e*(2.6/(C+w*.65))}let k=this._wakeEnergy;f=k*h.wakePeakAmp,_=k*h.wakeScaleBoost,p=k*.55,y=1+k*2,v=1+k*1.5,x=k*h.wakeRipple,P=this._wakeProgress}else if(d==="thinking"){let C=.5+.5*Math.sin(t*h.pulseSpeed*Math.PI);_=C*h.pulseDepth*.65,f=C*h.reactivity,p=C*.22,y=1.15+C*.35}else if(d==="speaking"){let C=yt.clamp(r,0,1),w=h.speechDynamic;f=C*w*.45,_=C*h.pulseDepth,g=C*w*.42,m=C*w*.08,p=C*.42,y=1+C*1.4,v=1+C*1.8}else if(d==="music"){let C=yt.clamp(o*5,0,1.3);_=C*h.bassPunch,f=C*h.trebleDance*.55,g=C*h.trebleDance*.7,m=C*h.trebleDance*.14,p=C*.48,y=1+C*1.5,v=1+C*2}l&&(f=Math.max(f,.26),p=Math.max(p,.32),_=Math.max(_,.08));let E=1-Math.exp(-e*8);this._cur.amplitude=yt.lerp(this._cur.amplitude,h.amplitude,E),this._cur.waveFreq=yt.lerp(this._cur.waveFreq,h.waveFreq,E),this._cur.spikeAmount=yt.lerp(this._cur.spikeAmount,h.spikeAmount,E),this._cur.spikeSharpness=yt.lerp(this._cur.spikeSharpness,h.spikeSharpness,E),this._cur.highFreqAmount=yt.lerp(this._cur.highFreqAmount,h.highFreqAmount,E),this._cur.opacityScale=yt.lerp(this._cur.opacityScale,h.opacityScale,E),this._cur.brightness=yt.lerp(this._cur.brightness,h.brightness,E),this._cur.sparkBrightness=yt.lerp(this._cur.sparkBrightness,h.sparkBrightness,E),this._accumFlowTime+=e*h.flowSpeed*y,this._accumHighTime+=e*(h.highFreqSpeed||1)*v;let A=this._mat.uniforms;A.uTime.value=this._accumFlowTime,A.uHighTime.value=this._accumHighTime,A.uDetail.value=u>.5?1:0,A.uAmplitude.value=this._cur.amplitude+f,A.uWaveFreq.value=this._cur.waveFreq,A.uSpikeAmount.value=this._cur.spikeAmount+g,A.uSpikeSharpness.value=this._cur.spikeSharpness,A.uHighFreqAmount.value=this._cur.highFreqAmount+m,A.uScalePulse.value=_,A.uWakeRipple.value=x,A.uWakeProgress.value=P,A.uOpacityScale.value=this._cur.opacityScale,A.uBrightness.value=this._cur.brightness+p,this._sparkMat&&(this._sparkMat.uniforms.uTime.value=t,this._sparkMat.uniforms.uBrightness.value=this._cur.sparkBrightness+p*.4,this._sparks.rotation.y=t*.03),this._mesh.rotation.set(0,Math.sin(t*.14)*.25,Math.cos(t*.11)*.12)}dispose(){this._mesh&&(this.group.remove(this._mesh),this._mesh.geometry.dispose(),this._mesh.material.dispose(),this._mesh=null,this._mat=null),this._sparks&&(this.group.remove(this._sparks),this._sparks.geometry.dispose(),this._sparks.material.dispose(),this._sparks=null,this._sparkMat=null),this._builtTier=null}};var Tc=["de","en","es","fr","pt","ja"],Cc=[{value:"auto",labelKey:"lang_auto"},{value:"de",label:"Deutsch"},{value:"en",label:"English"},{value:"es",label:"Espa\xF1ol"},{value:"fr",label:"Fran\xE7ais"},{value:"pt",label:"Portugu\xEAs"},{value:"ja",label:"\u65E5\u672C\u8A9E"}],g_={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR",pt:"pt-PT",ja:"ja-JP"};function Gi(s,e){let t=String(s||"").trim().toLowerCase();if(t&&t!=="auto"){let r=t.split(/[-_]/)[0];if(Tc.includes(r))return r}let n=String(e?.language||e?.locale?.language||(typeof navigator<"u"?navigator.language:"")||"en").trim().toLowerCase().split(/[-_]/)[0];return Tc.includes(n)?n:"en"}function Pc(s){return g_[s]||"en-US"}var Sr={de:{subtitle_user:"Du",admin_required_title:"Administrator-Konto erforderlich",admin_required_body:"Neural Matrix visualisiert Home-Assistant-Automationen, Skripte und Szenen und erfordert daher einen Benutzer mit Administrator-Rechten.",demo_ai_question:"Wie ist der Status im Wohnzimmer?",demo_ai_answer:"Im Wohnzimmer ist das Licht an und die Temperatur betr\xE4gt 21,5 Grad.",type_core:"Kern",type_sun:"Sonne",type_area:"Bereich",type_helper:"Helfer",type_automation:"Automation",type_trigger:"Ausl\xF6ser",type_condition:"Bedingung",type_branch:"Verzweigung",type_action:"Aktion",type_script:"Skript",type_scene:"Szene",type_sensor:"Sensor",type_beacon:"Beacon",type_rib_anchor:"Knotenpunkt",type_device:"Ger\xE4t",type_node:"Knoten",state_on:"An",state_off:"Aus",state_home:"Zuhause",state_not_home:"Abwesend",state_open:"Offen",state_closed:"Geschlossen",state_playing:"Spielt",state_paused:"Pausiert",state_idle:"Bereit",state_unavailable:"Nicht verf\xFCgbar",state_unknown:"Unbekannt",state_above_horizon:"\xDCber Horizont",state_below_horizon:"Unter Horizont",insp_state:"Zustand",insp_brightness:"Helligkeit",insp_color_temp:"Farbtemp.",insp_target_temp:"Soll-Temp.",insp_current_temp:"Ist-Temp.",insp_volume:"Lautst\xE4rke",insp_title:"Titel",insp_battery:"Batterie",insp_last_triggered:"Zuletzt ausgel\xF6st",insp_shell:"Schale",insp_sphere:"Sph\xE4re",insp_status:"Status",insp_active:"Aktiv",insp_inactive:"Inaktiv",insp_close:"Schlie\xDFen",insp_more_info:"Details in Home Assistant \xF6ffnen",pk_placeholder_default:"Suchen & ausw\xE4hlen\u2026",pk_empty_default:"Keine Eintr\xE4ge gefunden",pk_remove:"Entfernen",pk_toggle:"Liste \xF6ffnen/schlie\xDFen",pk_no_matches:"Keine Treffer",pk_presence_entities_ph:"\u{1F50D} Ger\xE4te-Tracker / Personen / Beacons suchen\u2026",pk_presence_entities_empty:"Keine Anwesenheits-Entit\xE4ten gefunden",pk_ignored_timers_ph:"\u{1F50D} Timer zum Ausblenden suchen\u2026",pk_ignored_timers_empty:"Keine Timer in Home Assistant gefunden",pk_hidden_areas_ph:"\u{1F50D} Bereiche zum Ausblenden suchen\u2026",pk_hidden_areas_empty:"Keine Bereiche geladen",pk_exclude_label_ph:"\u{1F50D} Home-Assistant-Labels suchen\u2026",pk_exclude_label_empty:"Keine Labels in Home Assistant angelegt",pk_presence_entity_ph:"\u{1F50D} Pr\xE4senz-Sensor suchen\u2026",pk_presence_entity_empty:"Keine passenden Sensoren gefunden",pk_arc_weather_ph:"\u{1F50D} Wetter- oder Temperatur-Sensor (leer = automatisch)\u2026",pk_arc_weather_empty:"Keine Wetter-/Temperatur-Entit\xE4ten gefunden",pk_arc_energy_ph:"\u{1F50D} Leistungs-/Energie-Sensor (leer = automatisch)\u2026",pk_arc_energy_empty:"Keine Sensoren gefunden",pk_ignored_media_ph:"\u{1F50D} Media-Player ausschlie\xDFen (z. B. TV)\u2026",pk_ignored_media_empty:"Keine Media-Player gefunden",pk_cpu_entity_ph:"\u{1F50D} CPU-Sensor (leer = automatisch)\u2026",pk_cpu_entity_empty:"Keine Sensoren gefunden",pk_air_quality_ph:"\u{1F50D} Luftqualit\xE4ts- & Pollen-Sensoren suchen (mehrere w\xE4hlbar)\u2026",pk_air_quality_empty:"Keine Sensoren gefunden",pk_ignored_battery_ph:"\u{1F50D} Batterie-Sensoren ausschlie\xDFen\u2026",pk_ignored_battery_empty:"Keine Batterie-Sensoren gefunden",sec_display:"1. Darstellung & Leistung",lbl_sphere_layout:"Sph\xE4ren-Layout (Dichte)",opt_layout_compact:"Kompakt (Standard \xB7 Sensoren & Ger\xE4te nah)",opt_layout_expanded:"Aufgef\xE4chert (Weiter & luftiger)",lbl_quality:"Leistungsstufe (Quality)",opt_quality_auto:"Auto (Adaptiv \xB7 Regelt bei Last nach)",opt_quality_low:"Low (\xC4ltere Handys / Tablets)",opt_quality_medium:"Medium (Wandtablet \xB7 Standard)",opt_quality_high:"High (PC \xB7 Max. Sch\xE4rfe)",lbl_fps_limit:"Bildrate (FPS-Limit)",opt_fps_0:"Automatisch (nach Leistungsstufe)",opt_fps_144:"144 FPS (144-Hz-Monitor / Unbegrenzt)",opt_fps_120:"120 FPS (120-Hz-Display / ProMotion)",opt_fps_90:"90 FPS (90-Hz-Tablet / Handy)",opt_fps_60:"60 FPS (Standard \xB7 fl\xFCssig)",opt_fps_45:"45 FPS (Ausgewogen)",opt_fps_30:"30 FPS (Spart ~50 % GPU & Akku)",lbl_color_theme:"Farb-Thema",opt_theme_neural_gold:"Neuronales Gold",opt_theme_copper_ember:"Kupfer-Glut",opt_theme_butler_blue:"Butler-Blau",opt_theme_crimson_core:"Karmesin-Kern",opt_theme_white_gold:"Wei\xDF-Gold Hologramm",lbl_height:"Karten-H\xF6he (z. B. 520px, 85vh)",chk_fullscreen:"Vollbild-Modus (randlos / Panel-Ansicht)",chk_node_inspection:"Punkt-Inspektion per Klick (Komplement\xE4r-Fokus + Info-Karte)",sec_advanced:"Erweiterte Einstellungen",lbl_color_mode:"Farbmodus",opt_mode_neural:"Neuronale Optik",opt_mode_areas:"Nach R\xE4umen",opt_mode_shells:"Nach Schalen",opt_mode_types:"Nach Typen",lbl_node_style:"Punkt-Stil",opt_node_glow:"Weicher Glow-Punkt",opt_node_star:"Kristall-Stern",opt_node_ring:"Hohler Tech-Ring",opt_node_crisp:"Scharfer Daten-Kern",lbl_outer_rail_style:"Au\xDFen-Schienen (Schale 3)",opt_rail_double:"Doppel-Sichel + Sprossen",opt_rail_single:"Feine Einzel-Schiene",opt_rail_none:"Aus (nur Ger\xE4te-Kanten)",lbl_rotation_speed:"Rotations-Tempo",lbl_pulse_speed:"Impuls-Tempo",chk_transparent_bg:"Transparenter Hintergrund",chk_living_core:"Lebendiger Iris-Kern (Glas-Ringe & Lichtreflexe)",lbl_core_style:"Kern-Stil (Core)",opt_core_classic:"Klassischer Iris-Kern (Standard)",opt_core_natural:"Natural Core (3D-Seiden-Membran \xB7 h\xF6here GPU-Last)",lbl_natural_core_scale:"Natural Core Gr\xF6\xDFe",chk_real_light_colors:"Echte Lichtfarben auf Schale 3 (RGB / Kelvin)",chk_synapse_cascades:"Synapsen-Kaskaden beim KI-Nachdenken (optional)",chk_idle_breathing:"Dauerhaftes Grund-Atmen im Ruhezustand",chk_speech_waves:"\xC4u\xDFere Sprachwellen beim Antworten",chk_arm_waves:"Nerven-Blitz Arm-Wellen bei der Sprachausgabe",chk_micro_dust:"Dekorative Mikro-Partikel",hint_micro_dust_aqi:"(durch Luftqualit\xE4t/Pollen ersetzt)",hint_micro_dust_off:"(Aus = nur echte Datenpunkte)",chk_core_rings:"Dekorative Kern-Ringe im Zentrum",chk_hub_trunks:"Integrations- & Hub-B\xFCndel anzeigen (System-Str\xE4nge aus dem Kern \xB7 Aus = Hub-Verbindungen ausblenden)",chk_room_rails:"Raum-Leiterbahnen anzeigen (Ger\xE4te/Sensoren desselben Raums verbinden \xB7 Aus = reine Logik)",chk_config_diag:"Konfigurations- & Diagnose-Entit\xE4ten anzeigen (dezent auf innerem Ring)",chk_hide_orphan:"Verwaiste nicht erreichbare Ger\xE4te ausblenden (<code>unavailable</code> ohne Verbindungen)",sec_assist:"2. Sprachassistent & Visuelles Feedback",lbl_assist_pipeline:"Sprachassistent (Tippen auf Sph\xE4re)",opt_assist_off:"Aus (nur Visualisierung / externe Satelliten)",opt_assist_preferred:"Bevorzugter Assistent (Standard)",lbl_assist_context:"Chat-Kontext merken (Sek., 0 = Aus)",lbl_assist_tts_volume:"Sprachausgabe-Lautst\xE4rke",hint_assist_tts_volume:"100 % = Originallautst\xE4rke. \xDCber 100 % wird leises TTS per Limiter sauber verst\xE4rkt.",lbl_sat_delay:"Satelliten-Sprachverz\xF6gerung (Sek., in 0,1-Schritten)",hint_sat_delay:"Start-Versatz bei externen Satelliten (typisch f\xFCr Cloud-/AI-TTS, z. B. 0,8\u20131,2 s). Direktes Tippen auf der Karte bleibt unverz\xF6gert.",chk_sat_origin:"Multi-Satelliten-Ortung (Impuls startet am Raum des Satelliten)",chk_subtitles:"Dezentes Untertitel-Band unten (zeigt Frage & Antwort \u2013 auch von externen Satelliten)",chk_edge_glow:"Fern-Erkennbarkeits-Glow am Kartenrand (beim Zuh\xF6ren/Denken)",chk_ai_theme:"Farbwechsel beim Sprechen / Zuh\xF6ren aktivieren",lbl_ai_color_mode:"KI-Aktiv Farbmodus",lbl_ai_color_theme:"KI-Aktiv Farb-Thema",lbl_auto_continue:"Automatisch weiterh\xF6ren (nach KI-R\xFCckfragen)",opt_cont_ha:"Nur wenn Home Assistant es meldet (Standard)",opt_cont_question:"Bei R\xFCckfragen (HA-Flag + \u201E?\u201C)",opt_cont_off:"Aus (immer manuell tippen)",lbl_subtitle_ai_name:"Name des Assistenten im Untertitel",lbl_subtitle_font_size:"Untertitel-Schriftgr\xF6\xDFe (px)",lbl_subtitle_duration:"Untertitel-Anzeigedauer (Sek.)",sec_data:"3. Timer, Effekte, Stromfluss & Bewohner",lbl_presence_entities:"Bewohner-Orbit (Ger\xE4te-Tracker / Beacons / Personen)",hint_presence_entities:"Ausgew\xE4hlte Entit\xE4ten kreisen hell im inneren Orbit, wenn anwesend.",chk_timers:"Aktive Timer als Wobble-Equalizer-Ring anzeigen",lbl_ignored_timers:"Ignorierte Timer (werden nicht als Ring angezeigt)",hint_ignored_timers:"Zeigt laufende Home-Assistant-Timer (timer.*) und Sprachsatelliten-Timer an. Falls du technische Helfer-Timer im Hintergrund nutzt (z. B. f\xFCr Automationen oder Bewegungsmelder), kannst du sie hier ausschlie\xDFen.",chk_open_windows:"Offene Fenster / T\xFCren am Raum-Bogen hervorheben",chk_aqi_dust:"Luftqualit\xE4t / Pollen \xFCber Partikel anzeigen (deaktiviert Deko-Partikel)",lbl_aqi_sensors:"Luftqualit\xE4ts- & Pollen-Sensoren (mehrere w\xE4hlbar)",hint_aqi_sensors:"Partikeldichte (140\u2013900) und Farbton (Gold \u2192 Rot) folgen dem jeweils h\xF6chsten Belastungswert.",chk_power_flow:"Stromfluss (Watt / Solar) als Datenstrom anzeigen",chk_music_rhythm:"Musik-Rhythmus bei laufender Wiedergabe (pausiert CPU-Herzschlag)",lbl_ignored_media:"Ausgeschlossene Media-Player (z. B. Fernseher)",chk_cpu_heartbeat:"Server-CPU als Herzschlag im Kern anzeigen",lbl_cpu_entity:"CPU-Sensor (optional, leer = automatisch)",chk_low_battery:"Schwache Batterien am Sensor blinkend anzeigen",lbl_ignored_battery:"Ignorierte Batterie-Sensoren (Fehlmelder ausblenden)",lbl_battery_threshold:"Batterie-Warnschwelle (%)",chk_service_effects:"Automationseffekte per Service-Aufruf empfangen",lbl_effect_duration:"Standard-Effektdauer (Sek.)",lbl_music_mode:"Musik-Rhythmus Modus",opt_music_waves:"Schalen-Wellen & Nerven-Blitze (Standard)",opt_music_core:"Kern-Puls",opt_music_both:"Beides kombiniert (Kern + Wellen & Blitze)",chk_unavail_red:"Nicht erreichbare Ger\xE4te (unavailable) rot hervorheben",sec_holo_arcs:"4. 3D Hologramm-Balken (Sonne, Mond, Gyro, Wetter, Energie)",chk_arc_sun:"\u2600\uFE0F Sonnenlauf-Balken (live nach sun.sun)",chk_arc_sun_tint:"Eigene Sonnen-Einf\xE4rbung (Aus = Farbe des Farb-Themas)",chk_arc_moon:"\u{1F319} Mondlauf- & Phasen-Balken (automatisch nach HA-Standort)",chk_arc_moon_tint:"Eigene Mond-Einf\xE4rbung (Aus = Farbe des Farb-Themas)",chk_arc_presence:"\u{1F464} Anwesenheits-Balken (ersetzt die Bewohner-Orbit-Punkte durch 3D-Balken)",chk_arc_ai_gyro:"\u{1F916} KI-Gyro-Balken (rotieren beim Nachdenken)",chk_arc_weather:"\u{1F321}\uFE0F Wetter-/Temperatur-Balken",chk_arc_energy:"\u26A1 Energie-/Last-Balken",lbl_arc_weather_src:"Wetter- / Temperatur-Quelle (optional, leer = Auto)",lbl_arc_energy_src:"Energie- / Leistungs-Sensor (optional, leer = Auto)",lbl_arc_energy_max:"Referenz-Maximum (Watt f\xFCr 100 %)",sec_filter:"5. Filter (Bereiche, Kategorien & Labels)",lbl_hidden_areas:"Bereiche ausblenden",lbl_exclude_label:"Home-Assistant-Labels ausblenden",hint_exclude_label:"Alle Entit\xE4ten/Ger\xE4te mit einem der gew\xE4hlten HA-Labels werden ausgeblendet.",lbl_visible_cats:"Sichtbare Kategorien",cat_automations:"Automationen",cat_scripts:"Skripte & Szenen",cat_lights:"Lichter & Schalter",cat_sensors:"Sensoren & Melder",cat_trackers:"WLAN & Beacons",cat_media:"Media, Klima & Kameras",sec_power:"6. Zeit-Dimming & Pr\xE4senz-Energiesparmodus",chk_schedule_dim:"Zeitgesteuertes Dimming aktivieren (z. B. Nachtmodus)",lbl_dim_start:"Dimmung Startzeit",lbl_dim_end:"Dimmung Endzeit",lbl_dim_brightness:"Helligkeit im Zeitfenster (%)",chk_dim_wake_ai:"Bei Sprachaktivit\xE4t (Satellit / Tap) sofort auf 100 % aufhellen",lbl_presence_sensor:"Pr\xE4senz-Sensor f\xFCr Energiesparmodus (optional)",lbl_presence_idle:"Verhalten bei Abwesenheit",opt_idle_dim:"Stark dimmen (15 %) + 10 FPS (schont Akku/CPU)",opt_idle_off:"Komplett abdunkeln & Render-Loop pausieren (0 % GPU)",chk_presence_wake:"Bei Pr\xE4senz / Bewegung Zeit-Dimming (Nachtmodus) unterbrechen",hint_presence_wake:"Wenn nachts Bewegung erkannt wird, hellt die Sph\xE4re sanft auf 100 % auf und dimmt anschlie\xDFend wieder ab.",sec_demo:"7. Live-Demo (Effekte sofort testen)",hint_demo:"Teste Effekte direkt in der Vorschau \u2013 auch ohne echte Klingel, Solar-Sensor oder laufenden Timer:",btn_demo_shockwave:"\u{1F30A} Schockwelle",btn_demo_alarm:"\u{1F6A8} Alarm (5 s)",btn_demo_core_burst:"\u2728 Kern-Blitz",btn_demo_timer:"\u23F1\uFE0F Timer-Ring (12 s)",btn_demo_power:"\u26A1 Stromfluss (8 s)",btn_demo_ai:"\u{1F399}\uFE0F KI-Zyklus",btn_demo_clear:"\u23F9\uFE0F Stoppen",sec_language:"8. Sprache (Language)",lbl_language:"Karten-Sprache",lang_auto:"Home Assistant-Sprache (Standard)",hint_language:"Standardm\xE4\xDFig wird automatisch die Sprache deines Home-Assistant-Profils verwendet."},en:{subtitle_user:"You",admin_required_title:"Administrator Account Required",admin_required_body:"Neural Matrix visualizes Home Assistant automations, scripts, and scenes and therefore requires an administrator account.",demo_ai_question:"What's the status in the living room?",demo_ai_answer:"The living room light is on and the temperature is 21.5 degrees.",type_core:"Core",type_sun:"Sun",type_area:"Area",type_helper:"Helper",type_automation:"Automation",type_trigger:"Trigger",type_condition:"Condition",type_branch:"Branch",type_action:"Action",type_script:"Script",type_scene:"Scene",type_sensor:"Sensor",type_beacon:"Beacon",type_rib_anchor:"Hub Anchor",type_device:"Device",type_node:"Node",state_on:"On",state_off:"Off",state_home:"Home",state_not_home:"Away",state_open:"Open",state_closed:"Closed",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_unavailable:"Unavailable",state_unknown:"Unknown",state_above_horizon:"Above horizon",state_below_horizon:"Below horizon",insp_state:"State",insp_brightness:"Brightness",insp_color_temp:"Color temp.",insp_target_temp:"Target temp.",insp_current_temp:"Current temp.",insp_volume:"Volume",insp_title:"Title",insp_battery:"Battery",insp_last_triggered:"Last triggered",insp_shell:"Shell",insp_sphere:"Sphere",insp_status:"Status",insp_active:"Active",insp_inactive:"Inactive",insp_close:"Close",insp_more_info:"Open details in Home Assistant",pk_placeholder_default:"Search & select\u2026",pk_empty_default:"No entries found",pk_remove:"Remove",pk_toggle:"Open/close list",pk_no_matches:"No matches",pk_presence_entities_ph:"\u{1F50D} Search device trackers / persons / beacons\u2026",pk_presence_entities_empty:"No presence entities found",pk_ignored_timers_ph:"\u{1F50D} Search timers to hide\u2026",pk_ignored_timers_empty:"No timers found in Home Assistant",pk_hidden_areas_ph:"\u{1F50D} Search areas to hide\u2026",pk_hidden_areas_empty:"No areas loaded",pk_exclude_label_ph:"\u{1F50D} Search Home Assistant labels\u2026",pk_exclude_label_empty:"No labels created in Home Assistant",pk_presence_entity_ph:"\u{1F50D} Search presence sensor\u2026",pk_presence_entity_empty:"No matching sensors found",pk_arc_weather_ph:"\u{1F50D} Weather or temperature sensor (empty = auto)\u2026",pk_arc_weather_empty:"No weather/temperature entities found",pk_arc_energy_ph:"\u{1F50D} Power/energy sensor (empty = auto)\u2026",pk_arc_energy_empty:"No sensors found",pk_ignored_media_ph:"\u{1F50D} Exclude media players (e.g. TV)\u2026",pk_ignored_media_empty:"No media players found",pk_cpu_entity_ph:"\u{1F50D} CPU sensor (empty = auto)\u2026",pk_cpu_entity_empty:"No sensors found",pk_air_quality_ph:"\u{1F50D} Search air quality & pollen sensors (multi-select)\u2026",pk_air_quality_empty:"No sensors found",pk_ignored_battery_ph:"\u{1F50D} Exclude battery sensors\u2026",pk_ignored_battery_empty:"No battery sensors found",sec_display:"1. Display & Performance",lbl_sphere_layout:"Sphere Layout (Density)",opt_layout_compact:"Compact (Default \xB7 Sensors & devices close)",opt_layout_expanded:"Expanded (Wider & more open)",lbl_quality:"Performance Tier (Quality)",opt_quality_auto:"Auto (Adaptive \xB7 Scales down under load)",opt_quality_low:"Low (Older phones / tablets)",opt_quality_medium:"Medium (Wall tablet \xB7 Default)",opt_quality_high:"High (PC \xB7 Max sharpness)",lbl_fps_limit:"Frame Rate (FPS Limit)",opt_fps_0:"Automatic (by performance tier)",opt_fps_144:"144 FPS (144 Hz monitor / Uncapped)",opt_fps_120:"120 FPS (120 Hz display / ProMotion)",opt_fps_90:"90 FPS (90 Hz tablet / phone)",opt_fps_60:"60 FPS (Standard \xB7 smooth)",opt_fps_45:"45 FPS (Balanced)",opt_fps_30:"30 FPS (Saves ~50% GPU & battery)",lbl_color_theme:"Color Theme",opt_theme_neural_gold:"Neural Gold",opt_theme_copper_ember:"Copper Ember",opt_theme_butler_blue:"Butler Blue",opt_theme_crimson_core:"Crimson Core",opt_theme_white_gold:"White-Gold Hologram",lbl_height:"Card Height (e.g. 520px, 85vh)",chk_fullscreen:"Fullscreen Mode (borderless / panel view)",chk_node_inspection:"Node Inspection on Click (Complementary focus + info card)",sec_advanced:"Advanced Settings",lbl_color_mode:"Color Mode",opt_mode_neural:"Neural Optics",opt_mode_areas:"By Area",opt_mode_shells:"By Shell",opt_mode_types:"By Type",lbl_node_style:"Node Style",opt_node_glow:"Soft Glow Node",opt_node_star:"Crystal Star",opt_node_ring:"Hollow Tech Ring",opt_node_crisp:"Sharp Data Core",lbl_outer_rail_style:"Outer Rails (Shell 3)",opt_rail_double:"Double Crescent + Rungs",opt_rail_single:"Fine Single Rail",opt_rail_none:"Off (device edges only)",lbl_rotation_speed:"Rotation Speed",lbl_pulse_speed:"Pulse Speed",chk_transparent_bg:"Transparent Background",chk_living_core:"Living Iris Core (Glass rings & light reflections)",lbl_core_style:"Core Style",opt_core_classic:"Classic Iris Core (Default)",opt_core_natural:"Natural Core (3D Silk Membrane \xB7 higher GPU load)",lbl_natural_core_scale:"Natural Core Size",chk_real_light_colors:"Real light colors on Shell 3 (RGB / Kelvin)",chk_synapse_cascades:"Synapse cascades while AI is thinking (optional)",chk_idle_breathing:"Continuous idle breathing",chk_speech_waves:"Outer speech waves while responding",chk_arm_waves:"Nerve-arc arm waves during voice output",chk_micro_dust:"Decorative micro particles",hint_micro_dust_aqi:"(replaced by air quality/pollen)",hint_micro_dust_off:"(Off = real data points only)",chk_core_rings:"Decorative core rings in the center",chk_hub_trunks:"Show integration & hub trunks (system bundles from core \xB7 Off = hide hub links)",chk_room_rails:"Show room circuit rails (connect devices/sensors in same area \xB7 Off = logic only)",chk_config_diag:"Show configuration & diagnostic entities (subtle on inner ring)",chk_hide_orphan:"Hide orphaned unavailable devices (<code>unavailable</code> with no links)",sec_assist:"2. Voice Assistant & Visual Feedback",lbl_assist_pipeline:"Voice Assistant (Tap on Sphere)",opt_assist_off:"Off (visualization / external satellites only)",opt_assist_preferred:"Preferred Assistant (Default)",lbl_assist_context:"Remember chat context (sec, 0 = Off)",lbl_assist_tts_volume:"Speech output volume",hint_assist_tts_volume:"100% = original level. Above 100% cleanly boosts quiet TTS with a soft limiter.",lbl_sat_delay:"Satellite speech delay (sec, 0.1 steps)",hint_sat_delay:"Start offset for external satellites (typical for cloud/AI TTS, e.g. 0.8\u20131.2 s). Tapping the card directly stays instant.",chk_sat_origin:"Multi-satellite origin (pulse starts at the satellite\u2019s area)",chk_subtitles:"Subtle bottom subtitle bar (shows question & answer \u2013 including external satellites)",chk_edge_glow:"Far-field edge glow (while listening/thinking)",chk_ai_theme:"Enable color shift while speaking / listening",lbl_ai_color_mode:"AI Active Color Mode",lbl_ai_color_theme:"AI Active Color Theme",lbl_auto_continue:"Auto-continue listening (after AI follow-up questions)",opt_cont_ha:"Only when Home Assistant signals it (Default)",opt_cont_question:"On follow-up questions (HA flag + \u201C?\u201D)",opt_cont_off:"Off (always tap manually)",lbl_subtitle_ai_name:"Assistant name in subtitle bar",lbl_subtitle_font_size:"Subtitle font size (px)",lbl_subtitle_duration:"Subtitle display duration (sec)",sec_data:"3. Timers, Effects, Power Flow & Residents",lbl_presence_entities:"Resident Orbit (Device Trackers / Beacons / Persons)",hint_presence_entities:"Selected entities orbit brightly in the inner ring when home.",chk_timers:"Show active timers as wobble equalizer ring",lbl_ignored_timers:"Ignored timers (excluded from ring)",hint_ignored_timers:"Displays active Home Assistant timers (timer.*) and voice satellite timers. If you use background helper timers (e.g. for automations or motion lights), you can exclude them here.",chk_open_windows:"Highlight open windows / doors on area arc",chk_aqi_dust:"Show air quality / pollen via particles (disables decorative dust)",lbl_aqi_sensors:"Air quality & pollen sensors (multi-select)",hint_aqi_sensors:"Particle density (140\u2013900) and hue (Gold \u2192 Red) follow the highest reading.",chk_power_flow:"Show power flow (Watts / Solar) as data stream",chk_music_rhythm:"Music rhythm during playback (pauses CPU heartbeat)",lbl_ignored_media:"Excluded media players (e.g. TVs)",chk_cpu_heartbeat:"Show server CPU load as core heartbeat",lbl_cpu_entity:"CPU sensor (optional, empty = auto)",chk_low_battery:"Flash low-battery sensors",lbl_ignored_battery:"Ignored battery sensors (hide false positives)",lbl_battery_threshold:"Low-battery threshold (%)",chk_service_effects:"Receive automation effects via service calls",lbl_effect_duration:"Default effect duration (sec)",lbl_music_mode:"Music Rhythm Mode",opt_music_waves:"Shell waves & nerve flashes (Default)",opt_music_core:"Core pulse",opt_music_both:"Combined (Core + waves & flashes)",chk_unavail_red:"Highlight unavailable devices in red",sec_holo_arcs:"4. 3D Hologram Bars (Sun, Moon, Gyro, Weather, Energy)",chk_arc_sun:"\u2600\uFE0F Sun path bar (live from sun.sun)",chk_arc_sun_tint:"Custom sun tint (Off = use color theme)",chk_arc_moon:"\u{1F319} Moon path & phase bar (auto from HA location)",chk_arc_moon_tint:"Custom moon tint (Off = use color theme)",chk_arc_presence:"\u{1F464} Presence bars (replaces resident orbit dots with 3D bars)",chk_arc_ai_gyro:"\u{1F916} AI gyro bars (rotate while thinking)",chk_arc_weather:"\u{1F321}\uFE0F Weather / temperature bar",chk_arc_energy:"\u26A1 Energy / load bar",lbl_arc_weather_src:"Weather / temperature source (optional, empty = Auto)",lbl_arc_energy_src:"Energy / power sensor (optional, empty = Auto)",lbl_arc_energy_max:"Reference maximum (Watts for 100%)",sec_filter:"5. Filters (Areas, Categories & Labels)",lbl_hidden_areas:"Hide areas",lbl_exclude_label:"Hide Home Assistant labels",hint_exclude_label:"All entities/devices with any selected HA label will be hidden.",lbl_visible_cats:"Visible categories",cat_automations:"Automations",cat_scripts:"Scripts & Scenes",cat_lights:"Lights & Switches",cat_sensors:"Sensors & Detectors",cat_trackers:"Wi-Fi & Beacons",cat_media:"Media, Climate & Cameras",sec_power:"6. Scheduled Dimming & Presence Power-Saving",chk_schedule_dim:"Enable scheduled dimming (e.g. night mode)",lbl_dim_start:"Dimming start time",lbl_dim_end:"Dimming end time",lbl_dim_brightness:"Brightness during schedule (%)",chk_dim_wake_ai:"Instantly restore 100% brightness on voice activity (Satellite / Tap)",lbl_presence_sensor:"Presence sensor for power-saving mode (optional)",lbl_presence_idle:"Behavior when away",opt_idle_dim:"Dim heavily (15%) + 10 FPS (saves battery/CPU)",opt_idle_off:"Blackout & pause render loop (0% GPU)",chk_presence_wake:"Override scheduled dimming (night mode) on presence / motion",hint_presence_wake:"When motion is detected at night, the sphere smoothly brightens to 100% and dims again afterward.",sec_demo:"7. Live Demo (Test Effects Instantly)",hint_demo:"Test effects directly in the preview \u2013 even without a doorbell, solar sensor, or active timer:",btn_demo_shockwave:"\u{1F30A} Shockwave",btn_demo_alarm:"\u{1F6A8} Alarm (5 s)",btn_demo_core_burst:"\u2728 Core Burst",btn_demo_timer:"\u23F1\uFE0F Timer Ring (12 s)",btn_demo_power:"\u26A1 Power Flow (8 s)",btn_demo_ai:"\u{1F399}\uFE0F AI Cycle",btn_demo_clear:"\u23F9\uFE0F Stop",sec_language:"8. Language",lbl_language:"Card Language",lang_auto:"Home Assistant language (Default)",hint_language:"By default, the language of your Home Assistant profile is used automatically."},es:{subtitle_user:"T\xFA",admin_required_title:"Se requiere cuenta de administrador",admin_required_body:"Neural Matrix visualiza automatizaciones, scripts y escenas de Home Assistant, por lo que requiere una cuenta de administrador.",demo_ai_question:"\xBFCu\xE1l es el estado del sal\xF3n?",demo_ai_answer:"La luz del sal\xF3n est\xE1 encendida y la temperatura es de 21,5 grados.",type_core:"N\xFAcleo",type_sun:"Sol",type_area:"\xC1rea",type_helper:"Ayudante",type_automation:"Automatizaci\xF3n",type_trigger:"Disparador",type_condition:"Condici\xF3n",type_branch:"Ramificaci\xF3n",type_action:"Acci\xF3n",type_script:"Script",type_scene:"Escena",type_sensor:"Sensor",type_beacon:"Baliza",type_rib_anchor:"Nodo central",type_device:"Dispositivo",type_node:"Nodo",state_on:"Encendido",state_off:"Apagado",state_home:"En casa",state_not_home:"Fuera",state_open:"Abierto",state_closed:"Cerrado",state_playing:"Reproduciendo",state_paused:"En pausa",state_idle:"En espera",state_unavailable:"No disponible",state_unknown:"Desconocido",state_above_horizon:"Sobre el horizonte",state_below_horizon:"Bajo el horizonte",insp_state:"Estado",insp_brightness:"Brillo",insp_color_temp:"Temp. color",insp_target_temp:"Temp. objetivo",insp_current_temp:"Temp. actual",insp_volume:"Volumen",insp_title:"T\xEDtulo",insp_battery:"Bater\xEDa",insp_last_triggered:"\xDAltima activaci\xF3n",insp_shell:"Capa",insp_sphere:"Esfera",insp_status:"Estado",insp_active:"Activo",insp_inactive:"Inactivo",insp_close:"Cerrar",insp_more_info:"Abrir detalles en Home Assistant",pk_placeholder_default:"Buscar y seleccionar\u2026",pk_empty_default:"No se encontraron elementos",pk_remove:"Quitar",pk_toggle:"Abrir/cerrar lista",pk_no_matches:"Sin coincidencias",pk_presence_entities_ph:"\u{1F50D} Buscar rastreadores / personas / balizas\u2026",pk_presence_entities_empty:"No se encontraron entidades de presencia",pk_ignored_timers_ph:"\u{1F50D} Buscar temporizadores para ocultar\u2026",pk_ignored_timers_empty:"No hay temporizadores en Home Assistant",pk_hidden_areas_ph:"\u{1F50D} Buscar \xE1reas para ocultar\u2026",pk_hidden_areas_empty:"No hay \xE1reas cargadas",pk_exclude_label_ph:"\u{1F50D} Buscar etiquetas de Home Assistant\u2026",pk_exclude_label_empty:"No hay etiquetas creadas en Home Assistant",pk_presence_entity_ph:"\u{1F50D} Buscar sensor de presencia\u2026",pk_presence_entity_empty:"No se encontraron sensores compatibles",pk_arc_weather_ph:"\u{1F50D} Sensor de clima o temperatura (vac\xEDo = auto)\u2026",pk_arc_weather_empty:"No se encontraron entidades de clima o temperatura",pk_arc_energy_ph:"\u{1F50D} Sensor de potencia/energ\xEDa (vac\xEDo = auto)\u2026",pk_arc_energy_empty:"No se encontraron sensores",pk_ignored_media_ph:"\u{1F50D} Excluir reproductores multimedia (p. ej. TV)\u2026",pk_ignored_media_empty:"No se encontraron reproductores multimedia",pk_cpu_entity_ph:"\u{1F50D} Sensor de CPU (vac\xEDo = auto)\u2026",pk_cpu_entity_empty:"No se encontraron sensores",pk_air_quality_ph:"\u{1F50D} Buscar sensores de calidad del aire y polen\u2026",pk_air_quality_empty:"No se encontraron sensores",pk_ignored_battery_ph:"\u{1F50D} Excluir sensores de bater\xEDa\u2026",pk_ignored_battery_empty:"No se encontraron sensores de bater\xEDa",sec_display:"1. Visualizaci\xF3n y Rendimiento",lbl_sphere_layout:"Dise\xF1o de la esfera (Densidad)",opt_layout_compact:"Compacto (Por defecto \xB7 Sensores y dispositivos cerca)",opt_layout_expanded:"Expandido (M\xE1s amplio y abierto)",lbl_quality:"Nivel de rendimiento (Calidad)",opt_quality_auto:"Auto (Adaptativo \xB7 Reduce carga si es necesario)",opt_quality_low:"Bajo (M\xF3viles / tablets antiguos)",opt_quality_medium:"Medio (Tablet de pared \xB7 Est\xE1ndar)",opt_quality_high:"Alto (PC \xB7 M\xE1xima nitidez)",lbl_fps_limit:"Tasa de fotogramas (L\xEDmite FPS)",opt_fps_0:"Autom\xE1tico (seg\xFAn nivel de rendimiento)",opt_fps_144:"144 FPS (Monitor 144 Hz / Sin l\xEDmite)",opt_fps_120:"120 FPS (Pantalla 120 Hz / ProMotion)",opt_fps_90:"90 FPS (Tablet / m\xF3vil 90 Hz)",opt_fps_60:"60 FPS (Est\xE1ndar \xB7 fluido)",opt_fps_45:"45 FPS (Equilibrado)",opt_fps_30:"30 FPS (Ahorra ~50 % de GPU y bater\xEDa)",lbl_color_theme:"Tema de color",opt_theme_neural_gold:"Oro Neuronal",opt_theme_copper_ember:"Brasa de Cobre",opt_theme_butler_blue:"Azul Mayordomo",opt_theme_crimson_core:"N\xFAcleo Carmes\xED",opt_theme_white_gold:"Holograma Blanco-Oro",lbl_height:"Altura de la tarjeta (p. ej. 520px, 85vh)",chk_fullscreen:"Modo pantalla completa (sin bordes / vista de panel)",chk_node_inspection:"Inspecci\xF3n de nodos al hacer clic (Enfoque + tarjeta de info)",sec_advanced:"Ajustes avanzados",lbl_color_mode:"Modo de color",opt_mode_neural:"\xD3ptica neuronal",opt_mode_areas:"Por \xE1reas",opt_mode_shells:"Por capas",opt_mode_types:"Por tipos",lbl_node_style:"Estilo de nodo",opt_node_glow:"Punto luminoso suave",opt_node_star:"Estrella de cristal",opt_node_ring:"Anillo t\xE9cnico hueco",opt_node_crisp:"N\xFAcleo de datos n\xEDtido",lbl_outer_rail_style:"Rieles exteriores (Capa 3)",opt_rail_double:"Doble arco + pelda\xF1os",opt_rail_single:"Riel simple fino",opt_rail_none:"Desactivado (solo conexiones)",lbl_rotation_speed:"Velocidad de rotaci\xF3n",lbl_pulse_speed:"Velocidad de pulso",chk_transparent_bg:"Fondo transparente",chk_living_core:"N\xFAcleo iris vivo (Anillos de cristal y reflejos)",lbl_core_style:"Estilo del n\xFAcleo",opt_core_classic:"N\xFAcleo iris cl\xE1sico (Por defecto)",opt_core_natural:"Natural Core (Membrana de seda 3D \xB7 mayor carga GPU)",lbl_natural_core_scale:"Tama\xF1o Natural Core",chk_real_light_colors:"Colores reales de luz en la Capa 3 (RGB / Kelvin)",chk_synapse_cascades:"Cascadas sin\xE1pticas cuando la IA piensa (opcional)",chk_idle_breathing:"Respiraci\xF3n continua en reposo",chk_speech_waves:"Ondas de voz exteriores al responder",chk_arm_waves:"Ondas neuronales en brazos al hablar",chk_micro_dust:"Micropart\xEDculas decorativas",hint_micro_dust_aqi:"(reemplazado por calidad del aire/polen)",hint_micro_dust_off:"(Desactivado = solo datos reales)",chk_core_rings:"Anillos decorativos en el n\xFAcleo central",chk_hub_trunks:"Mostrar haces de integraciones y hubs (troncos desde el n\xFAcleo)",chk_room_rails:"Mostrar circuitos por habitaci\xF3n (conecta dispositivos de la misma \xE1rea)",chk_config_diag:"Mostrar entidades de configuraci\xF3n y diagn\xF3stico (discreto en anillo interior)",chk_hide_orphan:"Ocultar dispositivos hu\xE9rfanos no disponibles (<code>unavailable</code> sin enlaces)",sec_assist:"2. Asistente de voz y respuesta visual",lbl_assist_pipeline:"Asistente de voz (Tocar la esfera)",opt_assist_off:"Desactivado (solo visualizaci\xF3n / sat\xE9lites externos)",opt_assist_preferred:"Asistente preferido (Por defecto)",lbl_assist_context:"Recordar contexto del chat (seg, 0 = Desactivado)",lbl_assist_tts_volume:"Volumen de salida de voz",hint_assist_tts_volume:"100 % = nivel original. Por encima del 100 % amplifica TTS bajo con limitador.",lbl_sat_delay:"Retardo de voz en sat\xE9lites (seg, pasos de 0,1)",hint_sat_delay:"Desfase inicial para sat\xE9lites externos (t\xEDpico en TTS en la nube/IA, p. ej. 0,8\u20131,2 s). Tocar la tarjeta sigue siendo instant\xE1neo.",chk_sat_origin:"Localizaci\xF3n multisat\xE9lite (el pulso parte del \xE1rea del sat\xE9lite)",chk_subtitles:"Barra discreta de subt\xEDtulos abajo (muestra pregunta y respuesta)",chk_edge_glow:"Brillo de borde a distancia (al escuchar/pensar)",chk_ai_theme:"Cambiar color al hablar / escuchar",lbl_ai_color_mode:"Modo de color (IA activa)",lbl_ai_color_theme:"Tema de color (IA activa)",lbl_auto_continue:"Seguir escuchando autom\xE1ticamente (tras preguntas de la IA)",opt_cont_ha:"Solo cuando Home Assistant lo indique (Por defecto)",opt_cont_question:"En preguntas de seguimiento (flag HA + \u201C?\u201D)",opt_cont_off:"Desactivado (tocar siempre manualmente)",lbl_subtitle_ai_name:"Nombre del asistente en subt\xEDtulos",lbl_subtitle_font_size:"Tama\xF1o de fuente de subt\xEDtulos (px)",lbl_subtitle_duration:"Duraci\xF3n de subt\xEDtulos (seg)",sec_data:"3. Temporizadores, Efectos, Flujo el\xE9ctrico y Residentes",lbl_presence_entities:"\xD3rbita de residentes (Rastreadores / Balizas / Personas)",hint_presence_entities:"Las entidades seleccionadas orbitan iluminadas en el anillo interior cuando est\xE1n en casa.",chk_timers:"Mostrar temporizadores activos como anillo ecualizador",lbl_ignored_timers:"Temporizadores ignorados (excluidos del anillo)",hint_ignored_timers:"Muestra temporizadores activos de Home Assistant (timer.*) y de sat\xE9lites de voz. Si utilizas temporizadores auxiliares en segundo plano (p. ej., para automatizaciones o sensores de movimiento), puedes excluirlos aqu\xED.",chk_open_windows:"Resaltar ventanas / puertas abiertas en el arco del \xE1rea",chk_aqi_dust:"Mostrar calidad del aire / polen con part\xEDculas (desactiva polvo decorativo)",lbl_aqi_sensors:"Sensores de calidad del aire y polen (selecci\xF3n m\xFAltiple)",hint_aqi_sensors:"La densidad (140\u2013900) y el tono (Oro \u2192 Rojo) siguen al valor m\xE1s alto.",chk_power_flow:"Mostrar flujo el\xE9ctrico (Vatios / Solar) como flujo de datos",chk_music_rhythm:"Ritmo musical al reproducir (pausa el latido de CPU)",lbl_ignored_media:"Reproductores excluidos (p. ej. televisores)",chk_cpu_heartbeat:"Mostrar carga de CPU del servidor como latido del n\xFAcleo",lbl_cpu_entity:"Sensor de CPU (opcional, vac\xEDo = auto)",chk_low_battery:"Parpadear sensores con bater\xEDa baja",lbl_ignored_battery:"Sensores de bater\xEDa ignorados (ocultar falsos avisos)",lbl_battery_threshold:"Umbral de bater\xEDa baja (%)",chk_service_effects:"Recibir efectos de automatizaci\xF3n mediante llamadas de servicio",lbl_effect_duration:"Duraci\xF3n predeterminada del efecto (seg)",lbl_music_mode:"Modo de ritmo musical",opt_music_waves:"Ondas de capa y destellos neuronales (Por defecto)",opt_music_core:"Pulso del n\xFAcleo",opt_music_both:"Combinado (N\xFAcleo + ondas y destellos)",chk_unavail_red:"Resaltar en rojo los dispositivos no disponibles (unavailable)",sec_holo_arcs:"4. Barras Hologr\xE1ficas 3D (Sol, Luna, Giro, Clima, Energ\xEDa)",chk_arc_sun:"\u2600\uFE0F Barra de trayectoria solar (en vivo seg\xFAn sun.sun)",chk_arc_sun_tint:"Tinte solar propio (Desactivado = color del tema)",chk_arc_moon:"\u{1F319} Barra de trayectoria y fase lunar (autom\xE1tico seg\xFAn ubicaci\xF3n HA)",chk_arc_moon_tint:"Tinte lunar propio (Desactivado = color del tema)",chk_arc_presence:"\u{1F464} Barras de presencia (reemplaza los puntos de \xF3rbita por barras 3D)",chk_arc_ai_gyro:"\u{1F916} Barras girosc\xF3picas de IA (giran al pensar)",chk_arc_weather:"\u{1F321}\uFE0F Barra de clima / temperatura",chk_arc_energy:"\u26A1 Barra de energ\xEDa / carga",lbl_arc_weather_src:"Fuente de clima / temperatura (opcional, vac\xEDo = Auto)",lbl_arc_energy_src:"Sensor de energ\xEDa / potencia (opcional, vac\xEDo = Auto)",lbl_arc_energy_max:"M\xE1ximo de referencia (Vatios para el 100 %)",sec_filter:"5. Filtros (\xC1reas, Categor\xEDas y Etiquetas)",lbl_hidden_areas:"Ocultar \xE1reas",lbl_exclude_label:"Ocultar etiquetas de Home Assistant",hint_exclude_label:"Se ocultar\xE1n todas las entidades o dispositivos con alguna de las etiquetas elegidas.",lbl_visible_cats:"Categor\xEDas visibles",cat_automations:"Automatizaciones",cat_scripts:"Scripts y Escenas",cat_lights:"Luces e Interruptores",cat_sensors:"Sensores y Detectores",cat_trackers:"Wi-Fi y Balizas",cat_media:"Multimedia, Clima y C\xE1maras",sec_power:"6. Atenuaci\xF3n programada y Ahorro por presencia",chk_schedule_dim:"Activar atenuaci\xF3n programada (p. ej. modo noche)",lbl_dim_start:"Hora de inicio",lbl_dim_end:"Hora de fin",lbl_dim_brightness:"Brillo en la franja horaria (%)",chk_dim_wake_ai:"Restaurar brillo al 100 % al detectar voz (Sat\xE9lite / Toque)",lbl_presence_sensor:"Sensor de presencia para ahorro de energ\xEDa (opcional)",lbl_presence_idle:"Comportamiento en ausencia",opt_idle_dim:"Atenuar al 15 % + 10 FPS (ahorra bater\xEDa/CPU)",opt_idle_off:"Apagar y pausar renderizado (0 % GPU)",chk_presence_wake:"Interrumpir atenuaci\xF3n nocturna al detectar presencia / movimiento",hint_presence_wake:"Si se detecta movimiento de noche, la esfera sube suavemente al 100 % y vuelve a atenuarse despu\xE9s.",sec_demo:"7. Demo en vivo (Probar efectos al instante)",hint_demo:"Prueba los efectos directamente en la vista previa, sin necesidad de timbre, sensor solar ni temporizador:",btn_demo_shockwave:"\u{1F30A} Onda de choque",btn_demo_alarm:"\u{1F6A8} Alarma (5 s)",btn_demo_core_burst:"\u2728 Destello central",btn_demo_timer:"\u23F1\uFE0F Anillo temporizador (12 s)",btn_demo_power:"\u26A1 Flujo el\xE9ctrico (8 s)",btn_demo_ai:"\u{1F399}\uFE0F Ciclo IA",btn_demo_clear:"\u23F9\uFE0F Detener",sec_language:"8. Idioma (Language)",lbl_language:"Idioma de la tarjeta",lang_auto:"Idioma de Home Assistant (Por defecto)",hint_language:"Por defecto se utiliza autom\xE1ticamente el idioma de tu perfil de Home Assistant."},fr:{subtitle_user:"Vous",admin_required_title:"Compte administrateur requis",admin_required_body:"Neural Matrix visualise les automatisations, scripts et sc\xE8nes Home Assistant et n\xE9cessite donc un compte administrateur.",demo_ai_question:"Quel est l\u2019\xE9tat du salon ?",demo_ai_answer:"La lumi\xE8re du salon est allum\xE9e et la temp\xE9rature est de 21,5 degr\xE9s.",type_core:"Noyau",type_sun:"Soleil",type_area:"Pi\xE8ce",type_helper:"Entr\xE9e",type_automation:"Automatisation",type_trigger:"D\xE9clencheur",type_condition:"Condition",type_branch:"Branche",type_action:"Action",type_script:"Script",type_scene:"Sc\xE8ne",type_sensor:"Capteur",type_beacon:"Balise",type_rib_anchor:"Point d\u2019ancrage",type_device:"Appareil",type_node:"N\u0153ud",state_on:"Allum\xE9",state_off:"\xC9teint",state_home:"\xC0 la maison",state_not_home:"Absent",state_open:"Ouvert",state_closed:"Ferm\xE9",state_playing:"Lecture",state_paused:"En pause",state_idle:"Inactif",state_unavailable:"Indisponible",state_unknown:"Inconnu",state_above_horizon:"Au-dessus de l\u2019horizon",state_below_horizon:"Sous l\u2019horizon",insp_state:"\xC9tat",insp_brightness:"Luminosit\xE9",insp_color_temp:"Temp. couleur",insp_target_temp:"Consigne",insp_current_temp:"Temp. actuelle",insp_volume:"Volume",insp_title:"Titre",insp_battery:"Batterie",insp_last_triggered:"Dernier d\xE9clenchement",insp_shell:"Couche",insp_sphere:"Sph\xE8re",insp_status:"Statut",insp_active:"Actif",insp_inactive:"Inactif",insp_close:"Fermer",insp_more_info:"Ouvrir les d\xE9tails dans Home Assistant",pk_placeholder_default:"Rechercher et s\xE9lectionner\u2026",pk_empty_default:"Aucun \xE9l\xE9ment trouv\xE9",pk_remove:"Retirer",pk_toggle:"Ouvrir/fermer la liste",pk_no_matches:"Aucun r\xE9sultat",pk_presence_entities_ph:"\u{1F50D} Rechercher traceurs / personnes / balises\u2026",pk_presence_entities_empty:"Aucune entit\xE9 de pr\xE9sence trouv\xE9e",pk_ignored_timers_ph:"\u{1F50D} Rechercher des minuteurs \xE0 masquer\u2026",pk_ignored_timers_empty:"Aucun minuteur trouv\xE9 dans Home Assistant",pk_hidden_areas_ph:"\u{1F50D} Rechercher des pi\xE8ces \xE0 masquer\u2026",pk_hidden_areas_empty:"Aucune pi\xE8ce charg\xE9e",pk_exclude_label_ph:"\u{1F50D} Rechercher des \xE9tiquettes Home Assistant\u2026",pk_exclude_label_empty:"Aucune \xE9tiquette cr\xE9\xE9e dans Home Assistant",pk_presence_entity_ph:"\u{1F50D} Rechercher un capteur de pr\xE9sence\u2026",pk_presence_entity_empty:"Aucun capteur compatible trouv\xE9",pk_arc_weather_ph:"\u{1F50D} Capteur m\xE9t\xE9o ou temp\xE9rature (vide = auto)\u2026",pk_arc_weather_empty:"Aucune entit\xE9 m\xE9t\xE9o/temp\xE9rature trouv\xE9e",pk_arc_energy_ph:"\u{1F50D} Capteur de puissance/\xE9nergie (vide = auto)\u2026",pk_arc_energy_empty:"Aucun capteur trouv\xE9",pk_ignored_media_ph:"\u{1F50D} Exclure des lecteurs multim\xE9dias (ex. TV)\u2026",pk_ignored_media_empty:"Aucun lecteur multim\xE9dia trouv\xE9",pk_cpu_entity_ph:"\u{1F50D} Capteur CPU (vide = auto)\u2026",pk_cpu_entity_empty:"Aucun capteur trouv\xE9",pk_air_quality_ph:"\u{1F50D} Rechercher capteurs qualit\xE9 de l\u2019air & pollen\u2026",pk_air_quality_empty:"Aucun capteur trouv\xE9",pk_ignored_battery_ph:"\u{1F50D} Exclure des capteurs de batterie\u2026",pk_ignored_battery_empty:"Aucun capteur de batterie trouv\xE9",sec_display:"1. Affichage et Performances",lbl_sphere_layout:"Disposition de la sph\xE8re (Densit\xE9)",opt_layout_compact:"Compact (Par d\xE9faut \xB7 Capteurs et appareils proches)",opt_layout_expanded:"\xC9tendu (Plus large et a\xE9r\xE9)",lbl_quality:"Niveau de performance (Qualit\xE9)",opt_quality_auto:"Auto (Adaptatif \xB7 S\u2019ajuste selon la charge)",opt_quality_low:"Bas (Anciens t\xE9l\xE9phones / tablettes)",opt_quality_medium:"Moyen (Tablette murale \xB7 Standard)",opt_quality_high:"\xC9lev\xE9 (PC \xB7 Nettet\xE9 maximale)",lbl_fps_limit:"Fr\xE9quence d\u2019images (Limite FPS)",opt_fps_0:"Automatique (selon le niveau de qualit\xE9)",opt_fps_144:"144 FPS (\xC9cran 144 Hz / Illimit\xE9)",opt_fps_120:"120 FPS (\xC9cran 120 Hz / ProMotion)",opt_fps_90:"90 FPS (Tablette / mobile 90 Hz)",opt_fps_60:"60 FPS (Standard \xB7 fluide)",opt_fps_45:"45 FPS (\xC9quilibr\xE9)",opt_fps_30:"30 FPS (\xC9conomise ~50 % de GPU et batterie)",lbl_color_theme:"Th\xE8me de couleur",opt_theme_neural_gold:"Or Neuronal",opt_theme_copper_ember:"Braise de Cuivre",opt_theme_butler_blue:"Bleu Majordome",opt_theme_crimson_core:"Noyau Cramoisi",opt_theme_white_gold:"Hologramme Blanc-Or",lbl_height:"Hauteur de la carte (ex. 520px, 85vh)",chk_fullscreen:"Mode plein \xE9cran (sans bordure / vue panneau)",chk_node_inspection:"Inspection des n\u0153uds au clic (Focus + fiche d\u2019info)",sec_advanced:"Param\xE8tres avanc\xE9s",lbl_color_mode:"Mode de couleur",opt_mode_neural:"Optique neuronale",opt_mode_areas:"Par pi\xE8ces",opt_mode_shells:"Par couches",opt_mode_types:"Par types",lbl_node_style:"Style des points",opt_node_glow:"Point lumineux doux",opt_node_star:"\xC9toile de cristal",opt_node_ring:"Anneau technique creux",opt_node_crisp:"Noyau de donn\xE9es net",lbl_outer_rail_style:"Rails ext\xE9rieurs (Couche 3)",opt_rail_double:"Double croissant + barreaux",opt_rail_single:"Rail simple fin",opt_rail_none:"D\xE9sactiv\xE9 (liens appareils seuls)",lbl_rotation_speed:"Vitesse de rotation",lbl_pulse_speed:"Vitesse d\u2019impulsion",chk_transparent_bg:"Arri\xE8re-plan transparent",chk_living_core:"Noyau iris vivant (Anneaux de verre et reflets)",lbl_core_style:"Style du noyau",opt_core_classic:"Noyau iris classique (Par d\xE9faut)",opt_core_natural:"Natural Core (Membrane de soie 3D \xB7 charge GPU accrue)",lbl_natural_core_scale:"Taille Natural Core",chk_real_light_colors:"Couleurs r\xE9elles des lumi\xE8res sur la Couche 3 (RGB / Kelvin)",chk_synapse_cascades:"Cascades synaptiques pendant la r\xE9flexion de l\u2019IA (optionnel)",chk_idle_breathing:"Respiration continue au repos",chk_speech_waves:"Ondes vocales ext\xE9rieures lors de la r\xE9ponse",chk_arm_waves:"Ondes nerveuses sur les bras pendant la synth\xE8se vocale",chk_micro_dust:"Microparticules d\xE9coratives",hint_micro_dust_aqi:"(remplac\xE9 par qualit\xE9 de l\u2019air/pollen)",hint_micro_dust_off:"(D\xE9sactiv\xE9 = donn\xE9es r\xE9elles uniquement)",chk_core_rings:"Anneaux d\xE9coratifs au centre du noyau",chk_hub_trunks:"Afficher les faisceaux d\u2019int\xE9grations et hubs (troncs du noyau)",chk_room_rails:"Afficher les circuits par pi\xE8ce (relie les appareils d\u2019une m\xEAme pi\xE8ce)",chk_config_diag:"Afficher les entit\xE9s de configuration et diagnostic (discret sur l\u2019anneau interne)",chk_hide_orphan:"Masquer les appareils orphelins indisponibles (<code>unavailable</code> sans lien)",sec_assist:"2. Assistant vocal et retour visuel",lbl_assist_pipeline:"Assistant vocal (Appuyer sur la sph\xE8re)",opt_assist_off:"D\xE9sactiv\xE9 (visualisation / satellites externes uniquement)",opt_assist_preferred:"Assistant pr\xE9f\xE9r\xE9 (Par d\xE9faut)",lbl_assist_context:"M\xE9moriser le contexte (sec, 0 = D\xE9sactiv\xE9)",lbl_assist_tts_volume:"Volume de la synth\xE8se vocale",hint_assist_tts_volume:"100 % = niveau d\u2019origine. Au-del\xE0 de 100 %, amplifie les voix faibles avec limiteur.",lbl_sat_delay:"D\xE9lai vocal des satellites (sec, par pas de 0,1)",hint_sat_delay:"D\xE9calage initial pour satellites externes (utile pour TTS cloud/IA, ex. 0,8\u20131,2 s). L\u2019appui direct sur la carte reste instantan\xE9.",chk_sat_origin:"Localisation multi-satellites (l\u2019impulsion part de la pi\xE8ce du satellite)",chk_subtitles:"Bandeau de sous-titres discret en bas (affiche question et r\xE9ponse)",chk_edge_glow:"Halo de bord longue port\xE9e (\xE9coute / r\xE9flexion)",chk_ai_theme:"Changer de couleur lors de l\u2019\xE9coute / parole",lbl_ai_color_mode:"Mode de couleur (IA active)",lbl_ai_color_theme:"Th\xE8me de couleur (IA active)",lbl_auto_continue:"Continuer l\u2019\xE9coute automatiquement (apr\xE8s question de l\u2019IA)",opt_cont_ha:"Uniquement si Home Assistant le signale (Par d\xE9faut)",opt_cont_question:"Sur les questions de relance (indicateur HA + \xAB ? \xBB)",opt_cont_off:"D\xE9sactiv\xE9 (toujours appuyer manuellement)",lbl_subtitle_ai_name:"Nom de l\u2019assistant dans les sous-titres",lbl_subtitle_font_size:"Taille de police des sous-titres (px)",lbl_subtitle_duration:"Dur\xE9e d\u2019affichage des sous-titres (sec)",sec_data:"3. Minuteurs, Effets, Flux \xE9lectrique et R\xE9sidents",lbl_presence_entities:"Orbite des r\xE9sidents (Traceurs / Balises / Personnes)",hint_presence_entities:"Les entit\xE9s s\xE9lectionn\xE9es gravitent brillamment sur l\u2019orbite interne lorsqu\u2019elles sont pr\xE9sentes.",chk_timers:"Afficher les minuteurs actifs en anneau \xE9galiseur",lbl_ignored_timers:"Minuteurs ignor\xE9s (exclus de l\u2019anneau)",hint_ignored_timers:"Affiche les minuteurs Home Assistant actifs (timer.*) et ceux des satellites vocaux. Si vous utilisez des minuteurs auxiliaires en arri\xE8re-plan (ex. pour des automatisations ou d\xE9tecteurs de mouvement), vous pouvez les exclure ici.",chk_open_windows:"Mettre en \xE9vidence les fen\xEAtres / portes ouvertes sur l\u2019arc de la pi\xE8ce",chk_aqi_dust:"Afficher qualit\xE9 de l\u2019air / pollen par particules (d\xE9sactive la poussi\xE8re d\xE9co)",lbl_aqi_sensors:"Capteurs qualit\xE9 de l\u2019air & pollen (s\xE9lection multiple)",hint_aqi_sensors:"La densit\xE9 (140\u2013900) et la teinte (Or \u2192 Rouge) suivent la valeur la plus \xE9lev\xE9e.",chk_power_flow:"Afficher le flux \xE9lectrique (Watts / Solaire) comme flux de donn\xE9es",chk_music_rhythm:"Rythme musical pendant la lecture (met en pause le battement CPU)",lbl_ignored_media:"Lecteurs multim\xE9dias exclus (ex. t\xE9l\xE9viseurs)",chk_cpu_heartbeat:"Afficher la charge CPU du serveur comme battement du noyau",lbl_cpu_entity:"Capteur CPU (optionnel, vide = auto)",chk_low_battery:"Faire clignoter les capteurs \xE0 batterie faible",lbl_ignored_battery:"Capteurs de batterie ignor\xE9s (masquer les faux positifs)",lbl_battery_threshold:"Seuil de batterie faible (%)",chk_service_effects:"Recevoir les effets d\u2019automatisation via appels de service",lbl_effect_duration:"Dur\xE9e par d\xE9faut des effets (sec)",lbl_music_mode:"Mode rythme musical",opt_music_waves:"Ondes de couche et \xE9clairs nerveux (Par d\xE9faut)",opt_music_core:"Pulsation du noyau",opt_music_both:"Combin\xE9 (Noyau + ondes et \xE9clairs)",chk_unavail_red:"Mettre en rouge les appareils indisponibles (unavailable)",sec_holo_arcs:"4. Barres Holographiques 3D (Soleil, Lune, Gyro, M\xE9t\xE9o, \xC9nergie)",chk_arc_sun:"\u2600\uFE0F Barre de course du soleil (en direct selon sun.sun)",chk_arc_sun_tint:"Teinte solaire d\xE9di\xE9e (D\xE9sactiv\xE9 = couleur du th\xE8me)",chk_arc_moon:"\u{1F319} Barre de course et phase lunaire (auto selon position HA)",chk_arc_moon_tint:"Teinte lunaire d\xE9di\xE9e (D\xE9sactiv\xE9 = couleur du th\xE8me)",chk_arc_presence:"\u{1F464} Barres de pr\xE9sence (remplace les points d\u2019orbite par des barres 3D)",chk_arc_ai_gyro:"\u{1F916} Barres gyroscopiques IA (tournent pendant la r\xE9flexion)",chk_arc_weather:"\u{1F321}\uFE0F Barre m\xE9t\xE9o / temp\xE9rature",chk_arc_energy:"\u26A1 Barre d\u2019\xE9nergie / charge",lbl_arc_weather_src:"Source m\xE9t\xE9o / temp\xE9rature (optionnel, vide = Auto)",lbl_arc_energy_src:"Capteur d\u2019\xE9nergie / puissance (optionnel, vide = Auto)",lbl_arc_energy_max:"Maximum de r\xE9f\xE9rence (Watts pour 100 %)",sec_filter:"5. Filtres (Pi\xE8ces, Cat\xE9gories et \xC9tiquettes)",lbl_hidden_areas:"Masquer des pi\xE8ces",lbl_exclude_label:"Masquer les \xE9tiquettes Home Assistant",hint_exclude_label:"Toutes les entit\xE9s/appareils portant une \xE9tiquette s\xE9lectionn\xE9e seront masqu\xE9s.",lbl_visible_cats:"Cat\xE9gories visibles",cat_automations:"Automatisations",cat_scripts:"Scripts et Sc\xE8nes",cat_lights:"Lumi\xE8res et Interrupteurs",cat_sensors:"Capteurs et D\xE9tecteurs",cat_trackers:"Wi-Fi et Balises",cat_media:"M\xE9dia, Climat et Cam\xE9ras",sec_power:"6. Att\xE9nuation programm\xE9e et \xC9conomie d\u2019\xE9nergie",chk_schedule_dim:"Activer l\u2019att\xE9nuation programm\xE9e (ex. mode nuit)",lbl_dim_start:"Heure de d\xE9but",lbl_dim_end:"Heure de fin",lbl_dim_brightness:"Luminosit\xE9 pendant la plage (%)",chk_dim_wake_ai:"R\xE9tablir 100 % de luminosit\xE9 lors d\u2019une activit\xE9 vocale (Satellite / Appui)",lbl_presence_sensor:"Capteur de pr\xE9sence pour mode \xE9conomie (optionnel)",lbl_presence_idle:"Comportement en cas d\u2019absence",opt_idle_dim:"Forte att\xE9nuation (15 %) + 10 FPS (\xE9conomise batterie/CPU)",opt_idle_off:"\xC9teindre et suspendre le rendu (0 % GPU)",chk_presence_wake:"Interrompre l\u2019att\xE9nuation nocturne en cas de pr\xE9sence / mouvement",hint_presence_wake:"Si un mouvement est d\xE9tect\xE9 la nuit, la sph\xE8re s\u2019\xE9claire doucement \xE0 100 % puis s\u2019att\xE9nue de nouveau.",sec_demo:"7. D\xE9mo en direct (Tester les effets imm\xE9diatement)",hint_demo:"Testez les effets directement dans l\u2019aper\xE7u, sans sonnette, capteur solaire ni minuteur actif :",btn_demo_shockwave:"\u{1F30A} Onde de choc",btn_demo_alarm:"\u{1F6A8} Alarme (5 s)",btn_demo_core_burst:"\u2728 \xC9clair du noyau",btn_demo_timer:"\u23F1\uFE0F Anneau minuteur (12 s)",btn_demo_power:"\u26A1 Flux \xE9lectrique (8 s)",btn_demo_ai:"\u{1F399}\uFE0F Cycle IA",btn_demo_clear:"\u23F9\uFE0F Arr\xEAter",sec_language:"8. Langue (Language)",lbl_language:"Langue de la carte",lang_auto:"Langue de Home Assistant (Par d\xE9faut)",hint_language:"Par d\xE9faut, la langue de votre profil Home Assistant est utilis\xE9e automatiquement."},pt:{subtitle_user:"Voc\xEA",admin_required_title:"Conta de administrador necess\xE1ria",admin_required_body:"O Neural Matrix visualiza automa\xE7\xF5es, scripts e cenas do Home Assistant e, portanto, requer uma conta de administrador.",demo_ai_question:"Qual \xE9 o estado da sala de estar?",demo_ai_answer:"A luz da sala est\xE1 acesa e a temperatura \xE9 de 21,5 graus.",type_core:"N\xFAcleo",type_sun:"Sol",type_area:"Divis\xE3o",type_helper:"Auxiliar",type_automation:"Automa\xE7\xE3o",type_trigger:"Gatilho",type_condition:"Condi\xE7\xE3o",type_branch:"Ramifica\xE7\xE3o",type_action:"A\xE7\xE3o",type_script:"Script",type_scene:"Cena",type_sensor:"Sensor",type_beacon:"Beacon",type_rib_anchor:"Ponto de ancoragem",type_device:"Dispositivo",type_node:"N\xF3",state_on:"Ligado",state_off:"Desligado",state_home:"Em casa",state_not_home:"Ausente",state_open:"Aberto",state_closed:"Fechado",state_playing:"A reproduzir",state_paused:"Em pausa",state_idle:"Inativo",state_unavailable:"Indispon\xEDvel",state_unknown:"Desconhecido",state_above_horizon:"Acima do horizonte",state_below_horizon:"Abaixo do horizonte",insp_state:"Estado",insp_brightness:"Brilho",insp_color_temp:"Temp. de cor",insp_target_temp:"Temp. alvo",insp_current_temp:"Temp. atual",insp_volume:"Volume",insp_title:"T\xEDtulo",insp_battery:"Bateria",insp_last_triggered:"\xDAltimo acionamento",insp_shell:"Camada",insp_sphere:"Esfera",insp_status:"Estado",insp_active:"Ativo",insp_inactive:"Inativo",insp_close:"Fechar",insp_more_info:"Abrir detalhes no Home Assistant",pk_placeholder_default:"Pesquisar e selecionar\u2026",pk_empty_default:"Nenhum registo encontrado",pk_remove:"Remover",pk_toggle:"Abrir/fechar lista",pk_no_matches:"Sem resultados",pk_presence_entities_ph:"\u{1F50D} Pesquisar rastreadores / pessoas / beacons\u2026",pk_presence_entities_empty:"Nenhuma entidade de presen\xE7a encontrada",pk_ignored_timers_ph:"\u{1F50D} Pesquisar temporizadores a ocultar\u2026",pk_ignored_timers_empty:"Nenhum temporizador encontrado no Home Assistant",pk_hidden_areas_ph:"\u{1F50D} Pesquisar divis\xF5es a ocultar\u2026",pk_hidden_areas_empty:"Nenhuma divis\xE3o carregada",pk_exclude_label_ph:"\u{1F50D} Pesquisar etiquetas do Home Assistant\u2026",pk_exclude_label_empty:"Nenhuma etiqueta criada no Home Assistant",pk_presence_entity_ph:"\u{1F50D} Pesquisar sensor de presen\xE7a\u2026",pk_presence_entity_empty:"Nenhum sensor compat\xEDvel encontrado",pk_arc_weather_ph:"\u{1F50D} Sensor de clima ou temperatura (vazio = auto)\u2026",pk_arc_weather_empty:"Nenhuma entidade de clima/temperatura encontrada",pk_arc_energy_ph:"\u{1F50D} Sensor de pot\xEAncia/energia (vazio = auto)\u2026",pk_arc_energy_empty:"Nenhum sensor encontrado",pk_ignored_media_ph:"\u{1F50D} Excluir leitores multim\xE9dia (ex. TV)\u2026",pk_ignored_media_empty:"Nenhum leitor multim\xE9dia encontrado",pk_cpu_entity_ph:"\u{1F50D} Sensor de CPU (vazio = auto)\u2026",pk_cpu_entity_empty:"Nenhum sensor encontrado",pk_air_quality_ph:"\u{1F50D} Pesquisar sensores de qualidade do ar e p\xF3len\u2026",pk_air_quality_empty:"Nenhum sensor encontrado",pk_ignored_battery_ph:"\u{1F50D} Excluir sensores de bateria\u2026",pk_ignored_battery_empty:"Nenhum sensor de bateria encontrado",sec_display:"1. Visualiza\xE7\xE3o e Desempenho",lbl_sphere_layout:"Layout da Esfera (Densidade)",opt_layout_compact:"Compacto (Padr\xE3o \xB7 Sensores e dispositivos pr\xF3ximos)",opt_layout_expanded:"Expandido (Mais amplo e aberto)",lbl_quality:"N\xEDvel de Desempenho (Qualidade)",opt_quality_auto:"Auto (Adaptativo \xB7 Reduz sob carga)",opt_quality_low:"Baixo (Telem\xF3veis / tablets antigos)",opt_quality_medium:"M\xE9dio (Tablet de parede \xB7 Padr\xE3o)",opt_quality_high:"Alto (PC \xB7 Nitidez m\xE1xima)",lbl_fps_limit:"Taxa de fotogramas (Limite FPS)",opt_fps_0:"Autom\xE1tico (conforme o n\xEDvel de qualidade)",opt_fps_144:"144 FPS (Monitor 144 Hz / Sem limite)",opt_fps_120:"120 FPS (Ecr\xE3 120 Hz / ProMotion)",opt_fps_90:"90 FPS (Tablet / telem\xF3vel 90 Hz)",opt_fps_60:"60 FPS (Padr\xE3o \xB7 fluido)",opt_fps_45:"45 FPS (Equilibrado)",opt_fps_30:"30 FPS (Poupa ~50 % de GPU e bateria)",lbl_color_theme:"Tema de Cores",opt_theme_neural_gold:"Ouro Neural",opt_theme_copper_ember:"Brasa de Cobre",opt_theme_butler_blue:"Azul Mordomo",opt_theme_crimson_core:"N\xFAcleo Carmesim",opt_theme_white_gold:"Holograma Branco-Ouro",lbl_height:"Altura do cart\xE3o (ex. 520px, 85vh)",chk_fullscreen:"Modo ecr\xE3 inteiro (sem margens / vista de painel)",chk_node_inspection:"Inspe\xE7\xE3o de n\xF3s ao clicar (Foco + cart\xE3o de info)",sec_advanced:"Defini\xE7\xF5es avan\xE7adas",lbl_color_mode:"Modo de cor",opt_mode_neural:"\xD3tica neural",opt_mode_areas:"Por divis\xF5es",opt_mode_shells:"Por camadas",opt_mode_types:"Por tipos",lbl_node_style:"Estilo dos pontos",opt_node_glow:"Ponto luminoso suave",opt_node_star:"Estrela de cristal",opt_node_ring:"Anel t\xE9cnico oco",opt_node_crisp:"N\xFAcleo de dados n\xEDtido",lbl_outer_rail_style:"Trilhos exteriores (Camada 3)",opt_rail_double:"Duplo crescente + degraus",opt_rail_single:"Trilho simples fino",opt_rail_none:"Desligado (apenas liga\xE7\xF5es)",lbl_rotation_speed:"Velocidade de rota\xE7\xE3o",lbl_pulse_speed:"Velocidade de impulso",chk_transparent_bg:"Fundo transparente",chk_living_core:"N\xFAcleo \xEDris vivo (An\xE9is de vidro e reflexos)",lbl_core_style:"Estilo do n\xFAcleo",opt_core_classic:"N\xFAcleo \xEDris cl\xE1ssico (Padr\xE3o)",opt_core_natural:"Natural Core (Membrana de seda 3D \xB7 maior carga GPU)",lbl_natural_core_scale:"Tamanho Natural Core",chk_real_light_colors:"Cores reais das luzes na Camada 3 (RGB / Kelvin)",chk_synapse_cascades:"Cascatas sin\xE1pticas enquanto a IA pensa (opcional)",chk_idle_breathing:"Respira\xE7\xE3o cont\xEDnua em repouso",chk_speech_waves:"Ondas de voz exteriores ao responder",chk_arm_waves:"Ondas neurais nos bra\xE7os durante a fala",chk_micro_dust:"Micropart\xEDculas decorativas",hint_micro_dust_aqi:"(substitu\xEDdo por qualidade do ar/p\xF3len)",hint_micro_dust_off:"(Desligado = apenas dados reais)",chk_core_rings:"An\xE9is decorativos no centro do n\xFAcleo",chk_hub_trunks:"Mostrar feixes de integra\xE7\xF5es e hubs (troncos do n\xFAcleo)",chk_room_rails:"Mostrar circuitos por divis\xE3o (liga dispositivos da mesma \xE1rea)",chk_config_diag:"Mostrar entidades de configura\xE7\xE3o e diagn\xF3stico (discreto no anel interno)",chk_hide_orphan:"Ocultar dispositivos \xF3rf\xE3os indispon\xEDveis (<code>unavailable</code> sem liga\xE7\xF5es)",sec_assist:"2. Assistente de voz e feedback visual",lbl_assist_pipeline:"Assistente de voz (Tocar na esfera)",opt_assist_off:"Desligado (apenas visualiza\xE7\xE3o / sat\xE9lites externos)",opt_assist_preferred:"Assistente preferido (Padr\xE3o)",lbl_assist_context:"Memorizar contexto do chat (seg, 0 = Desligado)",lbl_assist_tts_volume:"Volume da sa\xEDda de voz",hint_assist_tts_volume:"100 % = n\xEDvel original. Acima de 100 % amplifica TTS baixo com limitador.",lbl_sat_delay:"Atraso de voz dos sat\xE9lites (seg, passos de 0,1)",hint_sat_delay:"Desfasamento inicial para sat\xE9lites externos (t\xEDpico para TTS na nuvem/IA, ex. 0,8\u20131,2 s). Tocar no cart\xE3o continua instant\xE2neo.",chk_sat_origin:"Localiza\xE7\xE3o multissat\xE9lite (o impulso parte da divis\xE3o do sat\xE9lite)",chk_subtitles:"Barra discreta de legendas em baixo (mostra pergunta e resposta)",chk_edge_glow:"Brilho de borda \xE0 dist\xE2ncia (ao ouvir/pensar)",chk_ai_theme:"Mudar de cor ao falar / ouvir",lbl_ai_color_mode:"Modo de cor (IA ativa)",lbl_ai_color_theme:"Tema de cor (IA ativa)",lbl_auto_continue:"Continuar a ouvir automaticamente (ap\xF3s perguntas da IA)",opt_cont_ha:"Apenas quando o Home Assistant indicar (Padr\xE3o)",opt_cont_question:"Em perguntas de seguimento (flag HA + \u201C?\u201D)",opt_cont_off:"Desligado (tocar sempre manualmente)",lbl_subtitle_ai_name:"Nome do assistente nas legendas",lbl_subtitle_font_size:"Tamanho da letra das legendas (px)",lbl_subtitle_duration:"Dura\xE7\xE3o das legendas (seg)",sec_data:"3. Temporizadores, Efeitos, Fluxo el\xE9trico e Residentes",lbl_presence_entities:"\xD3rbita de residentes (Rastreadores / Beacons / Pessoas)",hint_presence_entities:"As entidades selecionadas orbitam iluminadas no anel interno quando em casa.",chk_timers:"Mostrar temporizadores ativos como anel equalizador",lbl_ignored_timers:"Temporizadores ignorados (exclu\xEDdos do anel)",hint_ignored_timers:"Mostra temporizadores ativos do Home Assistant (timer.*) e de sat\xE9lites de voz. Se utilizar temporizadores auxiliares em segundo plano (ex.: para automa\xE7\xF5es ou sensores de movimento), pode exclu\xED-los aqui.",chk_open_windows:"Destacar janelas / portas abertas no arco da divis\xE3o",chk_aqi_dust:"Mostrar qualidade do ar / p\xF3len por part\xEDculas (desativa p\xF3 decorativo)",lbl_aqi_sensors:"Sensores de qualidade do ar e p\xF3len (sele\xE7\xE3o m\xFAltipla)",hint_aqi_sensors:"A densidade (140\u2013900) e a cor (Ouro \u2192 Vermelho) seguem o valor mais elevado.",chk_power_flow:"Mostrar fluxo el\xE9trico (Watts / Solar) como fluxo de dados",chk_music_rhythm:"Ritmo musical durante a reprodu\xE7\xE3o (pausa o batimento da CPU)",lbl_ignored_media:"Leitores multim\xE9dia exclu\xEDdos (ex. TVs)",chk_cpu_heartbeat:"Mostrar carga de CPU do servidor como batimento do n\xFAcleo",lbl_cpu_entity:"Sensor de CPU (opcional, vazio = auto)",chk_low_battery:"Piscar sensores com bateria fraca",lbl_ignored_battery:"Sensores de bateria ignorados (ocultar falsos alertas)",lbl_battery_threshold:"Limite de bateria fraca (%)",chk_service_effects:"Receber efeitos de automa\xE7\xE3o por chamadas de servi\xE7o",lbl_effect_duration:"Dura\xE7\xE3o padr\xE3o do efeito (seg)",lbl_music_mode:"Modo de ritmo musical",opt_music_waves:"Ondas de camada e descargas neurais (Padr\xE3o)",opt_music_core:"Pulso do n\xFAcleo",opt_music_both:"Combinado (N\xFAcleo + ondas e descargas)",chk_unavail_red:"Destacar dispositivos indispon\xEDveis (unavailable) a vermelho",sec_holo_arcs:"4. Barras Hologr\xE1ficas 3D (Sol, Lua, Giro, Clima, Energia)",chk_arc_sun:"\u2600\uFE0F Barra do percurso solar (em direto via sun.sun)",chk_arc_sun_tint:"Tonalidade solar pr\xF3pria (Desligado = cor do tema)",chk_arc_moon:"\u{1F319} Barra do percurso e fase lunar (auto pela localiza\xE7\xE3o HA)",chk_arc_moon_tint:"Tonalidade lunar pr\xF3pria (Desligado = cor do tema)",chk_arc_presence:"\u{1F464} Barras de presen\xE7a (substitui pontos de \xF3rbita por barras 3D)",chk_arc_ai_gyro:"\u{1F916} Barras girosc\xF3picas de IA (rodam ao pensar)",chk_arc_weather:"\u{1F321}\uFE0F Barra de clima / temperatura",chk_arc_energy:"\u26A1 Barra de energia / carga",lbl_arc_weather_src:"Fonte de clima / temperatura (opcional, vazio = Auto)",lbl_arc_energy_src:"Sensor de energia / pot\xEAncia (opcional, vazio = Auto)",lbl_arc_energy_max:"M\xE1ximo de refer\xEAncia (Watts para 100 %)",sec_filter:"5. Filtros (Divis\xF5es, Categorias e Etiquetas)",lbl_hidden_areas:"Ocultar divis\xF5es",lbl_exclude_label:"Ocultar etiquetas do Home Assistant",hint_exclude_label:"Todas as entidades/dispositivos com alguma das etiquetas escolhidas ser\xE3o ocultados.",lbl_visible_cats:"Categorias vis\xEDveis",cat_automations:"Automa\xE7\xF5es",cat_scripts:"Scripts e Cenas",cat_lights:"Luzes e Interruptores",cat_sensors:"Sensores e Detetores",cat_trackers:"Wi-Fi e Beacons",cat_media:"Multim\xE9dia, Clima e C\xE2maras",sec_power:"6. Escurecimento programado e Poupan\xE7a por presen\xE7a",chk_schedule_dim:"Ativar escurecimento programado (ex. modo noturno)",lbl_dim_start:"Hora de in\xEDcio",lbl_dim_end:"Hora de fim",lbl_dim_brightness:"Brilho no hor\xE1rio (%)",chk_dim_wake_ai:"Restaurar 100 % de brilho com atividade de voz (Sat\xE9lite / Toque)",lbl_presence_sensor:"Sensor de presen\xE7a para poupan\xE7a de energia (opcional)",lbl_presence_idle:"Comportamento na aus\xEAncia",opt_idle_dim:"Escurecer bastante (15 %) + 10 FPS (poupa bateria/CPU)",opt_idle_off:"Apagar e pausar renderiza\xE7\xE3o (0 % GPU)",chk_presence_wake:"Interromper escurecimento noturno com presen\xE7a / movimento",hint_presence_wake:"Ao detetar movimento \xE0 noite, a esfera ilumina-se suavemente at\xE9 100 % e volta a escurecer depois.",sec_demo:"7. Demonstra\xE7\xE3o ao vivo (Testar efeitos)",hint_demo:"Teste os efeitos diretamente na pr\xE9-visualiza\xE7\xE3o, mesmo sem campainha, sensor solar ou temporizador ativo:",btn_demo_shockwave:"\u{1F30A} Onda de choque",btn_demo_alarm:"\u{1F6A8} Alarme (5 s)",btn_demo_core_burst:"\u2728 Explos\xE3o central",btn_demo_timer:"\u23F1\uFE0F Anel temporizador (12 s)",btn_demo_power:"\u26A1 Fluxo el\xE9trico (8 s)",btn_demo_ai:"\u{1F399}\uFE0F Ciclo IA",btn_demo_clear:"\u23F9\uFE0F Parar",sec_language:"8. Idioma (Language)",lbl_language:"Idioma do cart\xE3o",lang_auto:"Idioma do Home Assistant (Padr\xE3o)",hint_language:"Por padr\xE3o, \xE9 utilizado automaticamente o idioma do seu perfil no Home Assistant."},ja:{subtitle_user:"\u3042\u306A\u305F",admin_required_title:"\u7BA1\u7406\u8005\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5FC5\u8981\u3067\u3059",admin_required_body:"Neural Matrix \u306F Home Assistant \u306E\u30AA\u30FC\u30C8\u30E1\u30FC\u30B7\u30E7\u30F3\u30FB\u30B9\u30AF\u30EA\u30D7\u30C8\u30FB\u30B7\u30FC\u30F3\u3092\u53EF\u8996\u5316\u3059\u308B\u305F\u3081\u3001\u7BA1\u7406\u8005\u6A29\u9650\u306E\u3042\u308B\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u5FC5\u8981\u3067\u3059\u3002",demo_ai_question:"\u30EA\u30D3\u30F3\u30B0\u306E\u72B6\u614B\u306F\u3069\u3046\u306A\u3063\u3066\u3044\u307E\u3059\u304B\uFF1F",demo_ai_answer:"\u30EA\u30D3\u30F3\u30B0\u306E\u7167\u660E\u306F\u70B9\u3044\u3066\u3044\u3066\u3001\u5BA4\u6E29\u306F21.5\u5EA6\u3067\u3059\u3002",type_core:"\u30B3\u30A2",type_sun:"\u592A\u967D",type_area:"\u30A8\u30EA\u30A2",type_helper:"\u30D8\u30EB\u30D1\u30FC",type_automation:"\u30AA\u30FC\u30C8\u30E1\u30FC\u30B7\u30E7\u30F3",type_trigger:"\u30C8\u30EA\u30AC\u30FC",type_condition:"\u6761\u4EF6",type_branch:"\u5206\u5C90",type_action:"\u30A2\u30AF\u30B7\u30E7\u30F3",type_script:"\u30B9\u30AF\u30EA\u30D7\u30C8",type_scene:"\u30B7\u30FC\u30F3",type_sensor:"\u30BB\u30F3\u30B5\u30FC",type_beacon:"\u30D3\u30FC\u30B3\u30F3",type_rib_anchor:"\u30CF\u30D6\u30A2\u30F3\u30AB\u30FC",type_device:"\u30C7\u30D0\u30A4\u30B9",type_node:"\u30CE\u30FC\u30C9",state_on:"\u30AA\u30F3",state_off:"\u30AA\u30D5",state_home:"\u5728\u5B85",state_not_home:"\u5916\u51FA",state_open:"\u958B",state_closed:"\u9589",state_playing:"\u518D\u751F\u4E2D",state_paused:"\u4E00\u6642\u505C\u6B62",state_idle:"\u5F85\u6A5F\u4E2D",state_unavailable:"\u5229\u7528\u4E0D\u53EF",state_unknown:"\u4E0D\u660E",state_above_horizon:"\u65E5\u306E\u51FA\u5F8C",state_below_horizon:"\u65E5\u306E\u5165\u308A\u5F8C",insp_state:"\u72B6\u614B",insp_brightness:"\u660E\u308B\u3055",insp_color_temp:"\u8272\u6E29\u5EA6",insp_target_temp:"\u8A2D\u5B9A\u6E29\u5EA6",insp_current_temp:"\u73FE\u5728\u6E29\u5EA6",insp_volume:"\u97F3\u91CF",insp_title:"\u30BF\u30A4\u30C8\u30EB",insp_battery:"\u30D0\u30C3\u30C6\u30EA\u30FC",insp_last_triggered:"\u6700\u7D42\u30C8\u30EA\u30AC\u30FC",insp_shell:"\u30B7\u30A7\u30EB",insp_sphere:"\u30B9\u30D5\u30A3\u30A2",insp_status:"\u30B9\u30C6\u30FC\u30BF\u30B9",insp_active:"\u6709\u52B9",insp_inactive:"\u7121\u52B9",insp_close:"\u9589\u3058\u308B",insp_more_info:"Home Assistant\u3067\u8A73\u7D30\u3092\u958B\u304F",pk_placeholder_default:"\u691C\u7D22\u3057\u3066\u9078\u629E\u2026",pk_empty_default:"\u9805\u76EE\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_remove:"\u524A\u9664",pk_toggle:"\u30EA\u30B9\u30C8\u3092\u958B\u9589",pk_no_matches:"\u4E00\u81F4\u3059\u308B\u9805\u76EE\u304C\u3042\u308A\u307E\u305B\u3093",pk_presence_entities_ph:"\u{1F50D} \u30C7\u30D0\u30A4\u30B9\u30C8\u30E9\u30C3\u30AB\u30FC / \u4EBA\u7269 / \u30D3\u30FC\u30B3\u30F3\u3092\u691C\u7D22\u2026",pk_presence_entities_empty:"\u5728\u5B85\u691C\u77E5\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_ignored_timers_ph:"\u{1F50D} \u975E\u8868\u793A\u306B\u3059\u308B\u30BF\u30A4\u30DE\u30FC\u3092\u691C\u7D22\u2026",pk_ignored_timers_empty:"Home Assistant\u306B\u30BF\u30A4\u30DE\u30FC\u304C\u3042\u308A\u307E\u305B\u3093",pk_hidden_areas_ph:"\u{1F50D} \u975E\u8868\u793A\u306B\u3059\u308B\u30A8\u30EA\u30A2\u3092\u691C\u7D22\u2026",pk_hidden_areas_empty:"\u30A8\u30EA\u30A2\u304C\u8AAD\u307F\u8FBC\u307E\u308C\u3066\u3044\u307E\u305B\u3093",pk_exclude_label_ph:"\u{1F50D} Home Assistant\u306E\u30E9\u30D9\u30EB\u3092\u691C\u7D22\u2026",pk_exclude_label_empty:"Home Assistant\u306B\u30E9\u30D9\u30EB\u304C\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093",pk_presence_entity_ph:"\u{1F50D} \u5728\u5B85\u30BB\u30F3\u30B5\u30FC\u3092\u691C\u7D22\u2026",pk_presence_entity_empty:"\u8A72\u5F53\u3059\u308B\u30BB\u30F3\u30B5\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_arc_weather_ph:"\u{1F50D} \u5929\u6C17\u30FB\u6E29\u5EA6\u30BB\u30F3\u30B5\u30FC\uFF08\u7A7A\u6B04 = \u81EA\u52D5\uFF09\u2026",pk_arc_weather_empty:"\u5929\u6C17\u30FB\u6E29\u5EA6\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_arc_energy_ph:"\u{1F50D} \u96FB\u529B\u30FB\u30A8\u30CD\u30EB\u30AE\u30FC\u30BB\u30F3\u30B5\u30FC\uFF08\u7A7A\u6B04 = \u81EA\u52D5\uFF09\u2026",pk_arc_energy_empty:"\u30BB\u30F3\u30B5\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_ignored_media_ph:"\u{1F50D} \u9664\u5916\u3059\u308B\u30E1\u30C7\u30A3\u30A2\u30D7\u30EC\u30FC\u30E4\u30FC\uFF08\u4F8B\uFF1ATV\uFF09\u2026",pk_ignored_media_empty:"\u30E1\u30C7\u30A3\u30A2\u30D7\u30EC\u30FC\u30E4\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_cpu_entity_ph:"\u{1F50D} CPU\u30BB\u30F3\u30B5\u30FC\uFF08\u7A7A\u6B04 = \u81EA\u52D5\uFF09\u2026",pk_cpu_entity_empty:"\u30BB\u30F3\u30B5\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_air_quality_ph:"\u{1F50D} \u7A7A\u6C17\u8CEA\u30FB\u82B1\u7C89\u30BB\u30F3\u30B5\u30FC\u3092\u691C\u7D22\uFF08\u8907\u6570\u9078\u629E\u53EF\uFF09\u2026",pk_air_quality_empty:"\u30BB\u30F3\u30B5\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",pk_ignored_battery_ph:"\u{1F50D} \u9664\u5916\u3059\u308B\u30D0\u30C3\u30C6\u30EA\u30FC\u30BB\u30F3\u30B5\u30FC\u2026",pk_ignored_battery_empty:"\u30D0\u30C3\u30C6\u30EA\u30FC\u30BB\u30F3\u30B5\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",sec_display:"1. \u8868\u793A\u3068\u30D1\u30D5\u30A9\u30FC\u30DE\u30F3\u30B9",lbl_sphere_layout:"\u30B9\u30D5\u30A3\u30A2\u30EC\u30A4\u30A2\u30A6\u30C8\uFF08\u5BC6\u5EA6\uFF09",opt_layout_compact:"\u30B3\u30F3\u30D1\u30AF\u30C8\uFF08\u6A19\u6E96\u30FB\u30BB\u30F3\u30B5\u30FC\u3068\u30C7\u30D0\u30A4\u30B9\u304C\u8FD1\u63A5\uFF09",opt_layout_expanded:"\u62E1\u5F35\uFF08\u5E83\u3081\u3067\u958B\u653E\u7684\uFF09",lbl_quality:"\u30D1\u30D5\u30A9\u30FC\u30DE\u30F3\u30B9\u8A2D\u5B9A\uFF08\u753B\u8CEA\uFF09",opt_quality_auto:"\u81EA\u52D5\uFF08\u8CA0\u8377\u306B\u5FDC\u3058\u3066\u6700\u9069\u5316\uFF09",opt_quality_low:"\u4F4E\uFF08\u53E4\u3044\u30B9\u30DE\u30DB\u30FB\u30BF\u30D6\u30EC\u30C3\u30C8\u5411\u3051\uFF09",opt_quality_medium:"\u4E2D\uFF08\u58C1\u639B\u3051\u30BF\u30D6\u30EC\u30C3\u30C8\u30FB\u6A19\u6E96\uFF09",opt_quality_high:"\u9AD8\uFF08PC\u30FB\u6700\u9AD8\u753B\u8CEA\uFF09",lbl_fps_limit:"\u30D5\u30EC\u30FC\u30E0\u30EC\u30FC\u30C8\uFF08FPS\u4E0A\u9650\uFF09",opt_fps_0:"\u81EA\u52D5\uFF08\u30D1\u30D5\u30A9\u30FC\u30DE\u30F3\u30B9\u8A2D\u5B9A\u306B\u5F93\u3046\uFF09",opt_fps_144:"144 FPS\uFF08144Hz\u30E2\u30CB\u30BF\u30FC / \u7121\u5236\u9650\uFF09",opt_fps_120:"120 FPS\uFF08120Hz\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4 / ProMotion\uFF09",opt_fps_90:"90 FPS\uFF0890Hz\u30BF\u30D6\u30EC\u30C3\u30C8 / \u30B9\u30DE\u30DB\uFF09",opt_fps_60:"60 FPS\uFF08\u6A19\u6E96\u30FB\u6ED1\u3089\u304B\uFF09",opt_fps_45:"45 FPS\uFF08\u30D0\u30E9\u30F3\u30B9\uFF09",opt_fps_30:"30 FPS\uFF08GPU\u30FB\u30D0\u30C3\u30C6\u30EA\u30FC\u6D88\u8CBB\u3092\u7D0450%\u524A\u6E1B\uFF09",lbl_color_theme:"\u30AB\u30E9\u30FC\u30C6\u30FC\u30DE",opt_theme_neural_gold:"\u30CB\u30E5\u30FC\u30E9\u30EB\u30B4\u30FC\u30EB\u30C9",opt_theme_copper_ember:"\u30AB\u30C3\u30D1\u30FC\u30A8\u30F3\u30D0\u30FC",opt_theme_butler_blue:"\u30D0\u30C8\u30E9\u30FC\u30D6\u30EB\u30FC",opt_theme_crimson_core:"\u30AF\u30EA\u30E0\u30BE\u30F3\u30B3\u30A2",opt_theme_white_gold:"\u30DB\u30EF\u30A4\u30C8\u30B4\u30FC\u30EB\u30C9\u30FB\u30DB\u30ED\u30B0\u30E9\u30E0",lbl_height:"\u30AB\u30FC\u30C9\u306E\u9AD8\u3055\uFF08\u4F8B: 520px, 85vh\uFF09",chk_fullscreen:"\u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3\u30E2\u30FC\u30C9\uFF08\u67A0\u306A\u3057 / \u30D1\u30CD\u30EB\u8868\u793A\uFF09",chk_node_inspection:"\u30AF\u30EA\u30C3\u30AF\u3067\u30CE\u30FC\u30C9\u8A73\u7D30\u3092\u8868\u793A\uFF08\u30D5\u30A9\u30FC\u30AB\u30B9\uFF0B\u60C5\u5831\u30AB\u30FC\u30C9\uFF09",sec_advanced:"\u8A73\u7D30\u8A2D\u5B9A",lbl_color_mode:"\u30AB\u30E9\u30FC\u30E2\u30FC\u30C9",opt_mode_neural:"\u30CB\u30E5\u30FC\u30E9\u30EB\u5149\u5B66",opt_mode_areas:"\u30A8\u30EA\u30A2\u5225",opt_mode_shells:"\u30B7\u30A7\u30EB\u5225",opt_mode_types:"\u30BF\u30A4\u30D7\u5225",lbl_node_style:"\u30CE\u30FC\u30C9\u30B9\u30BF\u30A4\u30EB",opt_node_glow:"\u30BD\u30D5\u30C8\u30B0\u30ED\u30FC\u70B9",opt_node_star:"\u30AF\u30EA\u30B9\u30BF\u30EB\u30B9\u30BF\u30FC",opt_node_ring:"\u30DB\u30ED\u30FC\u30C6\u30C3\u30AF\u30EA\u30F3\u30B0",opt_node_crisp:"\u30B7\u30E3\u30FC\u30D7\u30C7\u30FC\u30BF\u30B3\u30A2",lbl_outer_rail_style:"\u5916\u5468\u30EC\u30FC\u30EB\uFF08\u30B7\u30A7\u30EB3\uFF09",opt_rail_double:"\u4E8C\u91CD\u30AF\u30EC\u30BB\u30F3\u30C8\uFF0B\u30E9\u30F3\u30B0",opt_rail_single:"\u6975\u7D30\u30B7\u30F3\u30B0\u30EB\u30EC\u30FC\u30EB",opt_rail_none:"\u30AA\u30D5\uFF08\u30C7\u30D0\u30A4\u30B9\u63A5\u7D9A\u306E\u307F\uFF09",lbl_rotation_speed:"\u56DE\u8EE2\u901F\u5EA6",lbl_pulse_speed:"\u30D1\u30EB\u30B9\u901F\u5EA6",chk_transparent_bg:"\u80CC\u666F\u3092\u900F\u904E\u3059\u308B",chk_living_core:"\u30EA\u30D3\u30F3\u30B0\u30FB\u30A2\u30A4\u30EA\u30B9\u30B3\u30A2\uFF08\u30AC\u30E9\u30B9\u30EA\u30F3\u30B0\uFF06\u5149\u53CD\u5C04\uFF09",lbl_core_style:"\u30B3\u30A2\u30B9\u30BF\u30A4\u30EB",opt_core_classic:"\u30AF\u30E9\u30B7\u30C3\u30AF\u30FB\u30A2\u30A4\u30EA\u30B9\u30B3\u30A2\uFF08\u6A19\u6E96\uFF09",opt_core_natural:"Natural Core\uFF083D\u30B7\u30EB\u30AF\u819C\u30FBGPU\u8CA0\u8377\u5897\uFF09",lbl_natural_core_scale:"Natural Core \u30B5\u30A4\u30BA",chk_real_light_colors:"\u30B7\u30A7\u30EB3\u306B\u5B9F\u969B\u306E\u7167\u660E\u8272\u3092\u53CD\u6620\uFF08RGB / \u8272\u6E29\u5EA6\uFF09",chk_synapse_cascades:"AI\u601D\u8003\u4E2D\u306E\u30B7\u30CA\u30D7\u30B9\u30FB\u30AB\u30B9\u30B1\u30FC\u30C9\uFF08\u4EFB\u610F\uFF09",chk_idle_breathing:"\u5F85\u6A5F\u6642\u306E\u5E38\u6642\u30D6\u30EA\u30FC\u30B8\u30F3\u30B0",chk_speech_waves:"\u5FDC\u7B54\u6642\u306E\u5916\u5468\u97F3\u58F0\u30A6\u30A7\u30FC\u30D6",chk_arm_waves:"\u97F3\u58F0\u51FA\u529B\u6642\u306E\u795E\u7D4C\u30A2\u30FC\u30AF\u6CE2",chk_micro_dust:"\u88C5\u98FE\u7528\u30DE\u30A4\u30AF\u30ED\u30D1\u30FC\u30C6\u30A3\u30AF\u30EB",hint_micro_dust_aqi:"\uFF08\u7A7A\u6C17\u8CEA\u30FB\u82B1\u7C89\u30C7\u30FC\u30BF\u3067\u7F6E\u63DB\u4E2D\uFF09",hint_micro_dust_off:"\uFF08\u30AA\u30D5 = \u5B9F\u30C7\u30FC\u30BF\u30DD\u30A4\u30F3\u30C8\u306E\u307F\uFF09",chk_core_rings:"\u4E2D\u592E\u306E\u88C5\u98FE\u30B3\u30A2\u30EA\u30F3\u30B0",chk_hub_trunks:"\u7D71\u5408\u30FB\u30CF\u30D6\u30C8\u30E9\u30F3\u30AF\u3092\u8868\u793A\uFF08\u30B3\u30A2\u304B\u3089\u306E\u30B7\u30B9\u30C6\u30E0\u675F\uFF09",chk_room_rails:"\u30A8\u30EA\u30A2\u56DE\u8DEF\u30EC\u30FC\u30EB\u3092\u8868\u793A\uFF08\u540C\u30A8\u30EA\u30A2\u306E\u6A5F\u5668\u3092\u63A5\u7D9A\uFF09",chk_config_diag:"\u8A2D\u5B9A\u30FB\u8A3A\u65AD\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u3092\u8868\u793A\uFF08\u5185\u5468\u30EA\u30F3\u30B0\u306B\u63A7\u3048\u3081\u306B\u914D\u7F6E\uFF09",chk_hide_orphan:"\u63A5\u7D9A\u306E\u306A\u3044\u5229\u7528\u4E0D\u53EF\u30C7\u30D0\u30A4\u30B9\u3092\u975E\u8868\u793A\uFF08\u5B64\u7ACB\u3057\u305F <code>unavailable</code>\uFF09",sec_assist:"2. \u97F3\u58F0\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8\u3068\u8996\u899A\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF",lbl_assist_pipeline:"\u97F3\u58F0\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8\uFF08\u30B9\u30D5\u30A3\u30A2\u3092\u30BF\u30C3\u30D7\uFF09",opt_assist_off:"\u30AA\u30D5\uFF08\u30D3\u30B8\u30E5\u30A2\u30E9\u30A4\u30BA / \u5916\u90E8\u30B5\u30C6\u30E9\u30A4\u30C8\u306E\u307F\uFF09",opt_assist_preferred:"\u512A\u5148\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8\uFF08\u6A19\u6E96\uFF09",lbl_assist_context:"\u4F1A\u8A71\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u4FDD\u6301\uFF08\u79D2\u30010 = \u30AA\u30D5\uFF09",lbl_assist_tts_volume:"\u97F3\u58F0\u51FA\u529B\u306E\u97F3\u91CF",hint_assist_tts_volume:"100 % = \u5143\u306E\u97F3\u91CF\u3002100 % \u3092\u8D85\u3048\u308B\u3068\u30EA\u30DF\u30C3\u30BF\u30FC\u4ED8\u304D\u3067\u5C0F\u3055\u306ATTS\u97F3\u58F0\u3092\u5897\u5E45\u3057\u307E\u3059\u3002",lbl_sat_delay:"\u30B5\u30C6\u30E9\u30A4\u30C8\u97F3\u58F0\u9045\u5EF6\uFF08\u79D2\u30010.1\u79D2\u5358\u4F4D\uFF09",hint_sat_delay:"\u5916\u90E8\u30B5\u30C6\u30E9\u30A4\u30C8\u306E\u958B\u59CB\u30AA\u30D5\u30BB\u30C3\u30C8\uFF08\u30AF\u30E9\u30A6\u30C9/AI TTS\u5411\u3051\u3001\u4F8B: 0.8\u301C1.2\u79D2\uFF09\u3002\u30AB\u30FC\u30C9\u306E\u76F4\u63A5\u30BF\u30C3\u30D7\u306F\u9045\u5EF6\u306A\u3057\u3002",chk_sat_origin:"\u30DE\u30EB\u30C1\u30B5\u30C6\u30E9\u30A4\u30C8\u6E2C\u4F4D\uFF08\u30B5\u30C6\u30E9\u30A4\u30C8\u306E\u30A8\u30EA\u30A2\u304B\u3089\u30D1\u30EB\u30B9\u767A\u751F\uFF09",chk_subtitles:"\u4E0B\u90E8\u306B\u63A7\u3048\u3081\u306A\u5B57\u5E55\u30D0\u30FC\u3092\u8868\u793A\uFF08\u8CEA\u554F\u3068\u56DE\u7B54\u3092\u8868\u793A\uFF09",chk_edge_glow:"\u9060\u8DDD\u96E2\u8996\u8A8D\u7528\u30A8\u30C3\u30B8\u30B0\u30ED\u30FC\uFF08\u30EA\u30B9\u30CB\u30F3\u30B0/\u601D\u8003\u4E2D\uFF09",chk_ai_theme:"\u767A\u8A71\u30FB\u30EA\u30B9\u30CB\u30F3\u30B0\u6642\u306B\u30AB\u30E9\u30FC\u30C6\u30FC\u30DE\u3092\u5207\u308A\u66FF\u3048",lbl_ai_color_mode:"AI\u52D5\u4F5C\u6642\u306E\u30AB\u30E9\u30FC\u30E2\u30FC\u30C9",lbl_ai_color_theme:"AI\u52D5\u4F5C\u6642\u306E\u30AB\u30E9\u30FC\u30C6\u30FC\u30DE",lbl_auto_continue:"AI\u306E\u554F\u3044\u304B\u3051\u5F8C\u306B\u81EA\u52D5\u3067\u30EA\u30B9\u30CB\u30F3\u30B0\u3092\u7D99\u7D9A",opt_cont_ha:"Home Assistant\u306E\u6307\u793A\u6642\u306E\u307F\uFF08\u6A19\u6E96\uFF09",opt_cont_question:"\u8CEA\u554F\u6642\u306B\u3082\u7D99\u7D9A\uFF08HA\u30D5\u30E9\u30B0 +\u300C\uFF1F\u300D\uFF09",opt_cont_off:"\u30AA\u30D5\uFF08\u6BCE\u56DE\u624B\u52D5\u3067\u30BF\u30C3\u30D7\uFF09",lbl_subtitle_ai_name:"\u5B57\u5E55\u5185\u306E\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8\u540D",lbl_subtitle_font_size:"\u5B57\u5E55\u30D5\u30A9\u30F3\u30C8\u30B5\u30A4\u30BA\uFF08px\uFF09",lbl_subtitle_duration:"\u5B57\u5E55\u8868\u793A\u6642\u9593\uFF08\u79D2\uFF09",sec_data:"3. \u30BF\u30A4\u30DE\u30FC\u30FB\u30A8\u30D5\u30A7\u30AF\u30C8\u30FB\u96FB\u529B\u30D5\u30ED\u30FC\u30FB\u5728\u5B85\u30E1\u30F3\u30D0\u30FC",lbl_presence_entities:"\u30E1\u30F3\u30D0\u30FC\u8ECC\u9053\uFF08\u30C8\u30E9\u30C3\u30AB\u30FC / \u30D3\u30FC\u30B3\u30F3 / \u4EBA\u7269\uFF09",hint_presence_entities:"\u9078\u629E\u3057\u305F\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u306F\u5728\u5B85\u6642\u306B\u5185\u5468\u8ECC\u9053\u3092\u660E\u308B\u304F\u5468\u56DE\u3057\u307E\u3059\u3002",chk_timers:"\u7A3C\u50CD\u4E2D\u306E\u30BF\u30A4\u30DE\u30FC\u3092\u30A6\u30A9\u30D6\u30EB\u30FB\u30A4\u30B3\u30E9\u30A4\u30B6\u30FC\u30EA\u30F3\u30B0\u3067\u8868\u793A",lbl_ignored_timers:"\u7121\u8996\u3059\u308B\u30BF\u30A4\u30DE\u30FC\uFF08\u30EA\u30F3\u30B0\u306B\u8868\u793A\u3057\u306A\u3044\uFF09",hint_ignored_timers:"\u5B9F\u884C\u4E2D\u306E Home Assistant \u30BF\u30A4\u30DE\u30FC\uFF08timer.*\uFF09\u3084\u97F3\u58F0\u30B5\u30C6\u30E9\u30A4\u30C8\u306E\u30BF\u30A4\u30DE\u30FC\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u30AA\u30FC\u30C8\u30E1\u30FC\u30B7\u30E7\u30F3\u3084\u4EBA\u611F\u30BB\u30F3\u30B5\u30FC\u7528\u306E\u30D0\u30C3\u30AF\u30B0\u30E9\u30A6\u30F3\u30C9\u30D8\u30EB\u30D1\u30FC\u30BF\u30A4\u30DE\u30FC\u3092\u4F7F\u3063\u3066\u3044\u308B\u5834\u5408\u306F\u3001\u3053\u3053\u3067\u9664\u5916\u3067\u304D\u307E\u3059\u3002",chk_open_windows:"\u958B\u3044\u3066\u3044\u308B\u7A93\u30FB\u30C9\u30A2\u3092\u30A8\u30EA\u30A2\u30A2\u30FC\u30AF\u4E0A\u3067\u5F37\u8ABF\u8868\u793A",chk_aqi_dust:"\u7A7A\u6C17\u8CEA\u30FB\u82B1\u7C89\u3092\u30D1\u30FC\u30C6\u30A3\u30AF\u30EB\u3067\u8868\u793A\uFF08\u88C5\u98FE\u30C0\u30B9\u30C8\u306F\u7121\u52B9\u5316\uFF09",lbl_aqi_sensors:"\u7A7A\u6C17\u8CEA\u30FB\u82B1\u7C89\u30BB\u30F3\u30B5\u30FC\uFF08\u8907\u6570\u9078\u629E\u53EF\uFF09",hint_aqi_sensors:"\u7C92\u5B50\u5BC6\u5EA6\uFF08140\u301C900\uFF09\u3068\u8272\u76F8\uFF08\u30B4\u30FC\u30EB\u30C9\u2192\u30EC\u30C3\u30C9\uFF09\u304C\u6700\u5927\u5024\u306B\u9023\u52D5\u3057\u307E\u3059\u3002",chk_power_flow:"\u96FB\u529B\u30D5\u30ED\u30FC\uFF08\u30EF\u30C3\u30C8 / \u592A\u967D\u5149\uFF09\u3092\u30C7\u30FC\u30BF\u30B9\u30C8\u30EA\u30FC\u30E0\u3067\u8868\u793A",chk_music_rhythm:"\u97F3\u697D\u518D\u751F\u6642\u306E\u30EA\u30BA\u30E0\u9023\u52D5\uFF08CPU\u30CF\u30FC\u30C8\u30D3\u30FC\u30C8\u3092\u4E00\u6642\u505C\u6B62\uFF09",lbl_ignored_media:"\u9664\u5916\u3059\u308B\u30E1\u30C7\u30A3\u30A2\u30D7\u30EC\u30FC\u30E4\u30FC\uFF08\u4F8B\uFF1A\u30C6\u30EC\u30D3\uFF09",chk_cpu_heartbeat:"\u30B5\u30FC\u30D0\u30FCCPU\u8CA0\u8377\u3092\u30B3\u30A2\u306E\u9F13\u52D5\u3068\u3057\u3066\u8868\u793A",lbl_cpu_entity:"CPU\u30BB\u30F3\u30B5\u30FC\uFF08\u4EFB\u610F\u3001\u7A7A\u6B04 = \u81EA\u52D5\uFF09",chk_low_battery:"\u30D0\u30C3\u30C6\u30EA\u30FC\u6B8B\u91CF\u4F4E\u4E0B\u30BB\u30F3\u30B5\u30FC\u3092\u70B9\u6EC5\u8868\u793A",lbl_ignored_battery:"\u7121\u8996\u3059\u308B\u30D0\u30C3\u30C6\u30EA\u30FC\u30BB\u30F3\u30B5\u30FC\uFF08\u8AA4\u691C\u77E5\u3092\u9664\u5916\uFF09",lbl_battery_threshold:"\u30D0\u30C3\u30C6\u30EA\u30FC\u4F4E\u4E0B\u3057\u304D\u3044\u5024\uFF08%\uFF09",chk_service_effects:"\u30B5\u30FC\u30D3\u30B9\u547C\u3073\u51FA\u3057\u306B\u3088\u308B\u30AA\u30FC\u30C8\u30E1\u30FC\u30B7\u30E7\u30F3\u30A8\u30D5\u30A7\u30AF\u30C8\u3092\u53D7\u4FE1",lbl_effect_duration:"\u6A19\u6E96\u30A8\u30D5\u30A7\u30AF\u30C8\u6642\u9593\uFF08\u79D2\uFF09",lbl_music_mode:"\u97F3\u697D\u30EA\u30BA\u30E0\u30E2\u30FC\u30C9",opt_music_waves:"\u30B7\u30A7\u30EB\u30A6\u30A7\u30FC\u30D6\uFF06\u795E\u7D4C\u30D5\u30E9\u30C3\u30B7\u30E5\uFF08\u6A19\u6E96\uFF09",opt_music_core:"\u30B3\u30A2\u30D1\u30EB\u30B9",opt_music_both:"\u4E21\u65B9\uFF08\u30B3\u30A2\uFF0B\u30A6\u30A7\u30FC\u30D6\uFF06\u30D5\u30E9\u30C3\u30B7\u30E5\uFF09",chk_unavail_red:"\u5229\u7528\u4E0D\u53EF\u30C7\u30D0\u30A4\u30B9\uFF08unavailable\uFF09\u3092\u8D64\u304F\u5F37\u8ABF\u8868\u793A",sec_holo_arcs:"4. 3D\u30DB\u30ED\u30B0\u30E9\u30E0\u30D0\u30FC\uFF08\u592A\u967D\u30FB\u6708\u30FB\u30B8\u30E3\u30A4\u30ED\u30FB\u5929\u6C17\u30FB\u96FB\u529B\uFF09",chk_arc_sun:"\u2600\uFE0F \u592A\u967D\u8ECC\u9053\u30D0\u30FC\uFF08sun.sun\u306B\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u9023\u52D5\uFF09",chk_arc_sun_tint:"\u592A\u967D\u5C02\u7528\u30AB\u30E9\u30FC\uFF08\u30AA\u30D5 = \u30C6\u30FC\u30DE\u30AB\u30E9\u30FC\u3092\u4F7F\u7528\uFF09",chk_arc_moon:"\u{1F319} \u6708\u8ECC\u9053\u30FB\u6708\u9F62\u30D0\u30FC\uFF08HA\u306E\u4F4D\u7F6E\u60C5\u5831\u304B\u3089\u81EA\u52D5\u8A08\u7B97\uFF09",chk_arc_moon_tint:"\u6708\u5C02\u7528\u30AB\u30E9\u30FC\uFF08\u30AA\u30D5 = \u30C6\u30FC\u30DE\u30AB\u30E9\u30FC\u3092\u4F7F\u7528\uFF09",chk_arc_presence:"\u{1F464} \u5728\u5B85\u30D0\u30FC\uFF08\u8ECC\u9053\u30C9\u30C3\u30C8\u30923D\u30D0\u30FC\u306B\u7F6E\u63DB\uFF09",chk_arc_ai_gyro:"\u{1F916} AI\u30B8\u30E3\u30A4\u30ED\u30D0\u30FC\uFF08\u601D\u8003\u4E2D\u306B\u56DE\u8EE2\uFF09",chk_arc_weather:"\u{1F321}\uFE0F \u5929\u6C17\u30FB\u6C17\u6E29\u30D0\u30FC",chk_arc_energy:"\u26A1 \u96FB\u529B\u30FB\u8CA0\u8377\u30D0\u30FC",lbl_arc_weather_src:"\u5929\u6C17\u30FB\u6C17\u6E29\u30BD\u30FC\u30B9\uFF08\u4EFB\u610F\u3001\u7A7A\u6B04 = \u81EA\u52D5\uFF09",lbl_arc_energy_src:"\u96FB\u529B\u30FB\u30A8\u30CD\u30EB\u30AE\u30FC\u30BB\u30F3\u30B5\u30FC\uFF08\u4EFB\u610F\u3001\u7A7A\u6B04 = \u81EA\u52D5\uFF09",lbl_arc_energy_max:"\u57FA\u6E96\u6700\u5927\u5024\uFF08100%\u3068\u3059\u308B\u30EF\u30C3\u30C8\u6570\uFF09",sec_filter:"5. \u30D5\u30A3\u30EB\u30BF\u30FC\uFF08\u30A8\u30EA\u30A2\u30FB\u30AB\u30C6\u30B4\u30EA\u30FB\u30E9\u30D9\u30EB\uFF09",lbl_hidden_areas:"\u975E\u8868\u793A\u306B\u3059\u308B\u30A8\u30EA\u30A2",lbl_exclude_label:"\u975E\u8868\u793A\u306B\u3059\u308BHome Assistant\u30E9\u30D9\u30EB",hint_exclude_label:"\u9078\u629E\u3057\u305F\u30E9\u30D9\u30EB\u304C\u4ED8\u3044\u305F\u3059\u3079\u3066\u306E\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u30FB\u30C7\u30D0\u30A4\u30B9\u304C\u975E\u8868\u793A\u306B\u306A\u308A\u307E\u3059\u3002",lbl_visible_cats:"\u8868\u793A\u3059\u308B\u30AB\u30C6\u30B4\u30EA",cat_automations:"\u30AA\u30FC\u30C8\u30E1\u30FC\u30B7\u30E7\u30F3",cat_scripts:"\u30B9\u30AF\u30EA\u30D7\u30C8\uFF06\u30B7\u30FC\u30F3",cat_lights:"\u7167\u660E\uFF06\u30B9\u30A4\u30C3\u30C1",cat_sensors:"\u30BB\u30F3\u30B5\u30FC\uFF06\u691C\u77E5\u5668",cat_trackers:"Wi-Fi\uFF06\u30D3\u30FC\u30B3\u30F3",cat_media:"\u30E1\u30C7\u30A3\u30A2\u30FB\u7A7A\u8ABF\u30FB\u30AB\u30E1\u30E9",sec_power:"6. \u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u8ABF\u5149\u3068\u5728\u5B85\u7701\u30A8\u30CD\u30E2\u30FC\u30C9",chk_schedule_dim:"\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u8ABF\u5149\u3092\u6709\u52B9\u306B\u3059\u308B\uFF08\u4F8B\uFF1A\u591C\u9593\u30E2\u30FC\u30C9\uFF09",lbl_dim_start:"\u8ABF\u5149\u958B\u59CB\u6642\u523B",lbl_dim_end:"\u8ABF\u5149\u7D42\u4E86\u6642\u523B",lbl_dim_brightness:"\u6642\u9593\u5E2F\u306E\u660E\u308B\u3055\uFF08%\uFF09",chk_dim_wake_ai:"\u97F3\u58F0\u64CD\u4F5C\u6642\uFF08\u30B5\u30C6\u30E9\u30A4\u30C8 / \u30BF\u30C3\u30D7\uFF09\u306B\u5373\u5EA7\u306B100%\u3078\u5FA9\u5E30",lbl_presence_sensor:"\u7701\u30A8\u30CD\u30E2\u30FC\u30C9\u7528\u5728\u5B85\u30BB\u30F3\u30B5\u30FC\uFF08\u4EFB\u610F\uFF09",lbl_presence_idle:"\u4E0D\u5728\u6642\u306E\u52D5\u4F5C",opt_idle_dim:"\u5927\u5E45\u306B\u6E1B\u5149\uFF0815%\uFF09\uFF0B 10 FPS\uFF08\u30D0\u30C3\u30C6\u30EA\u30FC/CPU\u7BC0\u7D04\uFF09",opt_idle_off:"\u5B8C\u5168\u6D88\u706F\uFF06\u63CF\u753B\u505C\u6B62\uFF08GPU 0%\uFF09",chk_presence_wake:"\u5728\u5B85\u30FB\u52D5\u4F53\u691C\u77E5\u6642\u306B\u591C\u9593\u8ABF\u5149\u3092\u4E00\u6642\u89E3\u9664",hint_presence_wake:"\u591C\u9593\u306B\u52D5\u304D\u3092\u691C\u77E5\u3059\u308B\u3068\u6ED1\u3089\u304B\u306B100%\u307E\u3067\u660E\u308B\u304F\u306A\u308A\u3001\u305D\u306E\u5F8C\u518D\u3073\u6E1B\u5149\u3057\u307E\u3059\u3002",sec_demo:"7. \u30E9\u30A4\u30D6\u30C7\u30E2\uFF08\u30A8\u30D5\u30A7\u30AF\u30C8\u3092\u3059\u3050\u8A66\u3059\uFF09",hint_demo:"\u30C9\u30A2\u30DB\u30F3\u3084\u592A\u967D\u5149\u30BB\u30F3\u30B5\u30FC\u3001\u30BF\u30A4\u30DE\u30FC\u304C\u306A\u304F\u3066\u3082\u30D7\u30EC\u30D3\u30E5\u30FC\u3067\u76F4\u63A5\u30A8\u30D5\u30A7\u30AF\u30C8\u3092\u8A66\u305B\u307E\u3059\uFF1A",btn_demo_shockwave:"\u{1F30A} \u30B7\u30E7\u30C3\u30AF\u30A6\u30A7\u30FC\u30D6",btn_demo_alarm:"\u{1F6A8} \u30A2\u30E9\u30FC\u30E0\uFF085\u79D2\uFF09",btn_demo_core_burst:"\u2728 \u30B3\u30A2\u30D0\u30FC\u30B9\u30C8",btn_demo_timer:"\u23F1\uFE0F \u30BF\u30A4\u30DE\u30FC\u30EA\u30F3\u30B0\uFF0812\u79D2\uFF09",btn_demo_power:"\u26A1 \u96FB\u529B\u30D5\u30ED\u30FC\uFF088\u79D2\uFF09",btn_demo_ai:"\u{1F399}\uFE0F AI\u30B5\u30A4\u30AF\u30EB",btn_demo_clear:"\u23F9\uFE0F \u505C\u6B62",sec_language:"8. \u8A00\u8A9E (Language)",lbl_language:"\u30AB\u30FC\u30C9\u306E\u8A00\u8A9E",lang_auto:"Home Assistant\u306E\u8A00\u8A9E\uFF08\u6A19\u6E96\uFF09",hint_language:"\u6A19\u6E96\u3067\u306FHome Assistant\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u8A00\u8A9E\u304C\u81EA\u52D5\u7684\u306B\u4F7F\u7528\u3055\u308C\u307E\u3059\u3002"}};function Ct(s,e){let t=Sr[s]||Sr.en;return e in t?t[e]:e in Sr.en?Sr.en[e]:e}function Mr(s){return Array.isArray(s)?s.map(e=>String(e).trim()).filter(Boolean):typeof s=="string"?s.split(",").map(e=>e.trim()).filter(Boolean):[]}function D(s){return String(s??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Rc(s){return class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={...s},this._hass=null,this._pipelines=[],this._areas=[],this._labels=[],this._metaLoaded=!1,this._openSections=new Set(["display"]),this._searchQueries={},this._openPickers=new Set}_lang(){return Gi(this._config?.language,this._hass)}set hass(t){let i=!this._hass&&t,n=this._hass?.language;if(this._hass=t,t&&t.connection&&!this._metaLoaded){this._metaLoaded=!0;let r=this._lang();Promise.allSettled([t.connection.sendMessagePromise({type:"assist_pipeline/pipeline/list"}),t.connection.sendMessagePromise({type:"config/area_registry/list"}),t.connection.sendMessagePromise({type:"config/label_registry/list"})]).then(([a,o,l])=>{a.status==="fulfilled"&&Array.isArray(a.value?.pipelines)&&(this._pipelines=a.value.pipelines),o.status==="fulfilled"&&Array.isArray(o.value)&&(this._areas=o.value.map(c=>({value:c.name,label:c.name,sub:c.area_id})).sort((c,u)=>c.label.localeCompare(u.label,r))),l.status==="fulfilled"&&Array.isArray(l.value)&&(this._labels=l.value.map(c=>({value:c.label_id,label:c.name||c.label_id,sub:c.label_id})).sort((c,u)=>c.label.localeCompare(u.label,r))),this._render()})}else(i||(!this._config.language||this._config.language==="auto")&&n!==t?.language)&&this._render()}setConfig(t){this._config={...s,...t||{}},this._render()}_emitChange(t){this._config={...this._config,...t},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}_triggerDemo(t){window.dispatchEvent(new CustomEvent("neural-demo-effect",{detail:{type:t}}))}_getEntityOptions(t){let i=this._hass?.states||{},n=new Map(t.map((o,l)=>[o,l])),r=[];for(let[o,l]of Object.entries(i)){let c=o.split(".")[0];if(!n.has(c))continue;let u=l.attributes?.friendly_name||o;r.push({value:o,label:u,sub:o,_ord:n.get(c)})}let a=this._lang();return r.sort((o,l)=>o._ord-l._ord||o.label.localeCompare(l.label,a)),r}_renderPickerHtml({id:t,options:i,selected:n,multiple:r=!0,placeholder:a,emptyHint:o}){let l=this._lang(),c=a||Ct(l,"pk_placeholder_default"),u=o||Ct(l,"pk_empty_default"),d=r?Mr(n):n?[String(n).trim()]:[],h=new Set(d),f=new Map(i.map(v=>[v.value,v])),_=(this._searchQueries[t]||"").trim().toLowerCase(),g=_?i.filter(v=>v.label.toLowerCase().includes(_)||v.value.toLowerCase().includes(_)||(v.sub||"").toLowerCase().includes(_)):i,m=this._openPickers.has(t),p=d.length?`<div class="chips">${d.map(v=>{let x=f.get(v),P=x?x.label:v;return`<span class="chip"><span>${D(P)}</span><button type="button" class="chip-x" data-picker-remove="${D(t)}" data-val="${D(v)}" title="${D(Ct(l,"pk_remove"))}">\xD7</button></span>`}).join("")}</div>`:"",y=g.length?g.slice(0,80).map(v=>{let x=h.has(v.value);return`
              <div class="pk-item ${x?"sel":""}" data-picker-toggle="${D(t)}" data-val="${D(v.value)}" data-multi="${r?"1":"0"}">
                <input type="${r?"checkbox":"radio"}" ${x?"checked":""} tabindex="-1" />
                <div class="pk-txt">
                  <div class="pk-lbl">${D(v.label)}</div>
                  ${v.sub&&v.sub!==v.label?`<div class="pk-sub">${D(v.sub)}</div>`:""}
                </div>
              </div>
            `}).join(""):`<div class="pk-empty">${D(u)}</div>`;return`
        <div class="picker" data-picker-box="${D(t)}">
          ${p}
          <div class="pk-input-row">
            <input type="text" class="pk-search" data-picker-search="${D(t)}" placeholder="${D(c)}" value="${D(this._searchQueries[t]||"")}" autocomplete="off" />
            <button type="button" class="pk-toggle-btn" data-picker-btn="${D(t)}" title="${D(Ct(l,"pk_toggle"))}">${m?"\u25B4":"\u25BE"}</button>
          </div>
          <div class="pk-list ${m?"open":""}" data-picker-list="${D(t)}">${y}</div>
        </div>
      `}_bindPickers(t){let i=new Map(t.map(r=>[r.id,r])),n=(r,a,o)=>{if(i.get(r)){if(o){let c=new Set(Mr(this._config[r]));c.has(a)?c.delete(a):c.add(a),this._emitChange({[r]:Array.from(c)})}else{let c=this._config[r]===a?"":a;this._openPickers.delete(r),this._emitChange({[r]:c})}if(this._render(),o&&this._openPickers.has(r)){let c=this.shadowRoot.querySelector(`input[data-picker-search="${r}"]`);c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))}}};this.shadowRoot.querySelectorAll("[data-picker-remove]").forEach(r=>{r.addEventListener("click",a=>{a.stopPropagation();let o=r.dataset.pickerRemove,l=r.dataset.val,c=i.get(o);if(c){if(c.multiple){let u=Mr(this._config[o]).filter(d=>d!==l);this._emitChange({[o]:u})}else this._emitChange({[o]:""});this._render()}})}),this.shadowRoot.querySelectorAll("[data-picker-btn]").forEach(r=>{r.addEventListener("click",a=>{a.stopPropagation();let o=r.dataset.pickerBtn;this._openPickers.has(o)?this._openPickers.delete(o):this._openPickers.add(o),this._render()})}),this.shadowRoot.querySelectorAll("[data-picker-search]").forEach(r=>{let a=r.dataset.pickerSearch;r.addEventListener("focus",()=>{if(!this._openPickers.has(a)){this._openPickers.add(a);let o=this.shadowRoot.querySelector(`[data-picker-list="${a}"]`);o&&o.classList.add("open");let l=this.shadowRoot.querySelector(`[data-picker-btn="${a}"]`);l&&(l.textContent="\u25B4")}}),r.addEventListener("input",()=>{this._searchQueries[a]=r.value,this._openPickers.add(a);let o=i.get(a),l=this.shadowRoot.querySelector(`[data-picker-list="${a}"]`);if(!o||!l)return;let c=r.value.trim().toLowerCase(),u=c?o.options.filter(h=>h.label.toLowerCase().includes(c)||h.value.toLowerCase().includes(c)||(h.sub||"").toLowerCase().includes(c)):o.options,d=new Set(o.multiple?Mr(this._config[a]):this._config[a]?[String(this._config[a])]:[]);l.innerHTML=u.length?u.slice(0,80).map(h=>{let f=d.has(h.value);return`
                  <div class="pk-item ${f?"sel":""}" data-picker-toggle="${D(a)}" data-val="${D(h.value)}" data-multi="${o.multiple?"1":"0"}">
                    <input type="${o.multiple?"checkbox":"radio"}" ${f?"checked":""} tabindex="-1" />
                    <div class="pk-txt">
                      <div class="pk-lbl">${D(h.label)}</div>
                      ${h.sub&&h.sub!==h.label?`<div class="pk-sub">${D(h.sub)}</div>`:""}
                    </div>
                  </div>
                `}).join(""):`<div class="pk-empty">${D(o.emptyHint||Ct(this._lang(),"pk_no_matches"))}</div>`,l.classList.add("open"),l.querySelectorAll("[data-picker-toggle]").forEach(h=>{h.addEventListener("click",f=>{f.stopPropagation(),n(h.dataset.pickerToggle,h.dataset.val,h.dataset.multi==="1")})})})}),this.shadowRoot.querySelectorAll("[data-picker-toggle]").forEach(r=>{r.addEventListener("click",a=>{a.stopPropagation(),n(r.dataset.pickerToggle,r.dataset.val,r.dataset.multi==="1")})})}_render(){let t=this._config,i=this._lang(),n=A=>Ct(i,A),r=new Set(Array.isArray(t.hidden_categories)?t.hidden_categories:[]),a=A=>this._openSections.has(A)?"open":"",o=this._getEntityOptions(["person","device_tracker","input_boolean","binary_sensor"]),l=this._getEntityOptions(["timer"]),c=this._getEntityOptions(["binary_sensor","input_boolean","person","device_tracker"]),u=this._getEntityOptions(["weather","sensor"]),d=this._getEntityOptions(["sensor"]),h=this._getEntityOptions(["media_player"]),f=this._getEntityOptions(["sensor","binary_sensor"]).filter(A=>(this._hass?.states?.[A.value]?.attributes?.device_class||"")==="battery"||A.value.toLowerCase().includes("battery")||A.value.toLowerCase().includes("akku")),_=[{id:"presence_entities",options:o,selected:t.presence_entities,multiple:!0,placeholder:n("pk_presence_entities_ph"),emptyHint:n("pk_presence_entities_empty")},{id:"ignored_timers",options:l,selected:t.ignored_timers,multiple:!0,placeholder:n("pk_ignored_timers_ph"),emptyHint:n("pk_ignored_timers_empty")},{id:"hidden_areas",options:this._areas,selected:t.hidden_areas,multiple:!0,placeholder:n("pk_hidden_areas_ph"),emptyHint:n("pk_hidden_areas_empty")},{id:"exclude_label",options:this._labels,selected:t.exclude_label,multiple:!0,placeholder:n("pk_exclude_label_ph"),emptyHint:n("pk_exclude_label_empty")},{id:"presence_entity",options:c,selected:t.presence_entity,multiple:!1,placeholder:n("pk_presence_entity_ph"),emptyHint:n("pk_presence_entity_empty")},{id:"arc_weather_entity",options:u,selected:t.arc_weather_entity,multiple:!1,placeholder:n("pk_arc_weather_ph"),emptyHint:n("pk_arc_weather_empty")},{id:"arc_energy_entity",options:d,selected:t.arc_energy_entity,multiple:!1,placeholder:n("pk_arc_energy_ph"),emptyHint:n("pk_arc_energy_empty")},{id:"ignored_media_players",options:h,selected:t.ignored_media_players,multiple:!0,placeholder:n("pk_ignored_media_ph"),emptyHint:n("pk_ignored_media_empty")},{id:"cpu_entity",options:d,selected:t.cpu_entity,multiple:!1,placeholder:n("pk_cpu_entity_ph"),emptyHint:n("pk_cpu_entity_empty")},{id:"air_quality_entity",options:d,selected:t.air_quality_entity,multiple:!0,placeholder:n("pk_air_quality_ph"),emptyHint:n("pk_air_quality_empty")},{id:"ignored_battery_entities",options:f.length?f:d,selected:t.ignored_battery_entities,multiple:!0,placeholder:n("pk_ignored_battery_ph"),emptyHint:n("pk_ignored_battery_empty")}];this.shadowRoot.innerHTML=`
        <style>
          .wrap { display: flex; flex-direction: column; gap: 8px; padding: 4px 0; font-family: var(--paper-font-body1_-_font-family, sans-serif); }
          details {
            border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
            border-radius: 10px;
            background: rgba(255,255,255,0.02);
            overflow: hidden;
          }
          summary {
            padding: 10px 12px; font-size: 13px; font-weight: 600; cursor: pointer;
            list-style: none; display: flex; align-items: center; justify-content: space-between; user-select: none;
          }
          summary::-webkit-details-marker { display: none; }
          summary::after { content: '\u25B8'; opacity: 0.65; transition: transform 0.15s; }
          details[open] > summary::after { transform: rotate(90deg); }
          details.adv-sec {
            margin-top: 10px;
            border: 1px dashed var(--divider-color, rgba(255,255,255,0.16));
            border-radius: 8px;
            background: rgba(255,255,255,0.015);
          }
          details.adv-sec > summary {
            padding: 8px 10px; font-size: 12px; font-weight: 600; opacity: 0.82;
          }
          details.adv-sec > .sec-body { padding: 4px 10px 10px; }
          .sec-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08)); }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding-top: 8px; }
          .row { display: flex; flex-direction: column; gap: 4px; }
          .full { grid-column: 1 / -1; }
          label { font-size: 12px; font-weight: 500; opacity: 0.85; }
          .hint { font-size: 11px; opacity: 0.62; line-height: 1.35; }
          select, input[type="text"], input[type="number"], input[type="time"] {
            padding: 7px 9px; border-radius: 6px; border: 1px solid var(--divider-color, #444);
            background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color, #fff); font-size: 13px;
            width: 100%; box-sizing: border-box;
          }
          input[type="range"] {
            width: 100%; margin: 2px 0; accent-color: var(--primary-color, #ffaa38); cursor: pointer;
          }
          .chk { display: flex; align-items: center; gap: 8px; padding-top: 4px; font-size: 12.5px; cursor: pointer; }
          .chk.disabled { opacity: 0.45; pointer-events: none; }
          .cat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; padding-top: 4px; }
          .demo-row { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 8px; }
          .demo-btn {
            padding: 6px 11px; border-radius: 999px; font-size: 12px; cursor: pointer;
            border: 1px solid var(--primary-color, #ffaa38);
            background: rgba(255, 170, 56, 0.14); color: var(--primary-text-color, #fff);
          }
          .demo-btn:hover { background: rgba(255, 170, 56, 0.30); }

          /* Searchable Multi-Select Picker */
          .picker { display: flex; flex-direction: column; gap: 5px; }
          .chips { display: flex; flex-wrap: wrap; gap: 5px; }
          .chip {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 3px 8px; border-radius: 999px; font-size: 11.5px;
            background: rgba(255, 170, 56, 0.18); border: 1px solid rgba(255, 170, 56, 0.48);
            color: var(--primary-text-color, #fff);
          }
          .chip-x {
            border: none; background: transparent; color: inherit; cursor: pointer;
            font-size: 14px; line-height: 1; padding: 0 1px; opacity: 0.78;
          }
          .chip-x:hover { opacity: 1; }
          .pk-input-row { display: flex; gap: 4px; }
          .pk-search { flex: 1; }
          .pk-toggle-btn {
            width: 32px; flex-shrink: 0; border-radius: 6px;
            border: 1px solid var(--divider-color, #444);
            background: var(--card-background-color, #1c1c1c);
            color: var(--primary-text-color, #fff); cursor: pointer; font-size: 12px;
          }
          .pk-list {
            display: none; max-height: 180px; overflow-y: auto;
            border: 1px solid var(--divider-color, #444); border-radius: 8px;
            background: var(--card-background-color, #161616);
          }
          .pk-list.open { display: block; }
          .pk-item {
            display: flex; align-items: center; gap: 8px; padding: 6px 9px;
            cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.04);
          }
          .pk-item:hover { background: rgba(255, 170, 56, 0.12); }
          .pk-item.sel { background: rgba(255, 170, 56, 0.18); }
          .pk-item input { pointer-events: none; margin: 0; accent-color: #ffaa38; }
          .pk-txt { min-width: 0; flex: 1; }
          .pk-lbl { font-size: 12.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .pk-sub { font-size: 10.5px; opacity: 0.6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .pk-empty { padding: 10px; font-size: 11.5px; opacity: 0.65; text-align: center; }
        </style>

        <div class="wrap">
          <!-- 1. DISPLAY & PERFORMANCE -->
          <details data-sec="display" ${a("display")}>
            <summary>${D(n("sec_display"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row">
                  <label>${D(n("lbl_sphere_layout"))}</label>
                  <select id="sphere_layout">
                    <option value="compact" ${(t.sphere_layout||"compact")==="compact"?"selected":""}>${D(n("opt_layout_compact"))}</option>
                    <option value="expanded" ${t.sphere_layout==="expanded"?"selected":""}>${D(n("opt_layout_expanded"))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${D(n("lbl_quality"))}</label>
                  <select id="quality">
                    <option value="auto" ${t.quality==="auto"?"selected":""}>${D(n("opt_quality_auto"))}</option>
                    <option value="low" ${t.quality==="low"?"selected":""}>${D(n("opt_quality_low"))}</option>
                    <option value="medium" ${t.quality==="medium"?"selected":""}>${D(n("opt_quality_medium"))}</option>
                    <option value="high" ${t.quality==="high"?"selected":""}>${D(n("opt_quality_high"))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${D(n("lbl_fps_limit"))}</label>
                  <select id="fps_limit">
                    <option value="0" ${Number(t.fps_limit)?"":"selected"}>${D(n("opt_fps_0"))}</option>
                    <option value="144" ${Number(t.fps_limit)===144?"selected":""}>${D(n("opt_fps_144"))}</option>
                    <option value="120" ${Number(t.fps_limit)===120?"selected":""}>${D(n("opt_fps_120"))}</option>
                    <option value="90" ${Number(t.fps_limit)===90?"selected":""}>${D(n("opt_fps_90"))}</option>
                    <option value="60" ${Number(t.fps_limit)===60?"selected":""}>${D(n("opt_fps_60"))}</option>
                    <option value="45" ${Number(t.fps_limit)===45?"selected":""}>${D(n("opt_fps_45"))}</option>
                    <option value="30" ${Number(t.fps_limit)===30?"selected":""}>${D(n("opt_fps_30"))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${D(n("lbl_color_theme"))}</label>
                  <select id="color_theme">
                    <option value="neural_gold" ${t.color_theme==="neural_gold"?"selected":""}>${D(n("opt_theme_neural_gold"))}</option>
                    <option value="copper_ember" ${t.color_theme==="copper_ember"?"selected":""}>${D(n("opt_theme_copper_ember"))}</option>
                    <option value="butler_blue" ${t.color_theme==="butler_blue"?"selected":""}>${D(n("opt_theme_butler_blue"))}</option>
                    <option value="crimson_core" ${t.color_theme==="crimson_core"?"selected":""}>${D(n("opt_theme_crimson_core"))}</option>
                    <option value="white_gold" ${t.color_theme==="white_gold"?"selected":""}>${D(n("opt_theme_white_gold"))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${D(n("lbl_core_style"))}</label>
                  <select id="core_style">
                    <option value="classic" ${(t.core_style||"classic")==="classic"?"selected":""}>${D(n("opt_core_classic"))}</option>
                    <option value="natural" ${t.core_style==="natural"?"selected":""}>${D(n("opt_core_natural"))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${D(n("lbl_height"))}</label>
                  <input type="text" id="height" value="${D(t.height||"520px")}" />
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="fullscreen" ${t.fullscreen?"checked":""} /> ${D(n("chk_fullscreen"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_node_inspection" ${t.enable_node_inspection?"checked":""} /> ${D(n("chk_node_inspection"))}</label>
                </div>
              </div>

              <details class="adv-sec" data-sec="display_adv" ${a("display_adv")}>
                <summary>${D(n("sec_advanced"))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row">
                      <label>${D(n("lbl_color_mode"))}</label>
                      <select id="color_mode">
                        <option value="neural" ${t.color_mode==="neural"?"selected":""}>${D(n("opt_mode_neural"))}</option>
                        <option value="areas" ${t.color_mode==="areas"?"selected":""}>${D(n("opt_mode_areas"))}</option>
                        <option value="shells" ${t.color_mode==="shells"?"selected":""}>${D(n("opt_mode_shells"))}</option>
                        <option value="types" ${t.color_mode==="types"?"selected":""}>${D(n("opt_mode_types"))}</option>
                      </select>
                    </div>

                    <div class="row">
                      <label>${D(n("lbl_node_style"))}</label>
                      <select id="node_style">
                        <option value="glow" ${t.node_style==="glow"?"selected":""}>${D(n("opt_node_glow"))}</option>
                        <option value="star" ${t.node_style==="star"?"selected":""}>${D(n("opt_node_star"))}</option>
                        <option value="ring" ${t.node_style==="ring"?"selected":""}>${D(n("opt_node_ring"))}</option>
                        <option value="crisp" ${t.node_style==="crisp"?"selected":""}>${D(n("opt_node_crisp"))}</option>
                      </select>
                    </div>

                    <div class="row full">
                      <label>${D(n("lbl_outer_rail_style"))}</label>
                      <select id="outer_rail_style">
                        <option value="double_rungs" ${t.outer_rail_style==="double_rungs"?"selected":""}>${D(n("opt_rail_double"))}</option>
                        <option value="single" ${t.outer_rail_style==="single"?"selected":""}>${D(n("opt_rail_single"))}</option>
                        <option value="none" ${t.outer_rail_style==="none"?"selected":""}>${D(n("opt_rail_none"))}</option>
                      </select>
                    </div>

                    <div class="row">
                      <label>${D(n("lbl_rotation_speed"))}</label>
                      <input type="number" id="rotation_speed" min="0" max="2.5" step="0.05" value="${t.rotation_speed}" />
                    </div>

                    <div class="row">
                      <label>${D(n("lbl_pulse_speed"))}</label>
                      <input type="number" id="pulse_speed" min="0.4" max="3.0" step="0.1" value="${t.pulse_speed}" />
                    </div>

                    <div class="row full ${t.core_style==="natural"?"":"disabled"}">
                      <label>${D(n("lbl_natural_core_scale"))}: <strong id="natural_core_scale_val">${Math.round(Number(t.natural_core_scale??1)*100)}%</strong></label>
                      <input type="range" id="natural_core_scale" min="50" max="180" step="5" value="${Math.round(Number(t.natural_core_scale??1)*100)}" ${t.core_style==="natural"?"":"disabled"} />
                    </div>

                    <div class="row full">
                      <label class="chk"><input type="checkbox" id="transparent_background" ${t.transparent_background?"checked":""} /> ${D(n("chk_transparent_bg"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_living_core" ${t.enable_living_core!==!1?"checked":""} /> ${D(n("chk_living_core"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_real_light_colors" ${t.enable_real_light_colors!==!1?"checked":""} /> ${D(n("chk_real_light_colors"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_synapse_cascades" ${t.enable_synapse_cascades?"checked":""} /> ${D(n("chk_synapse_cascades"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_idle_breathing" ${t.enable_idle_breathing!==!1?"checked":""} /> ${D(n("chk_idle_breathing"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_speech_waves" ${t.enable_speech_waves!==!1?"checked":""} /> ${D(n("chk_speech_waves"))}</label>
                      <label class="chk"><input type="checkbox" id="enable_arm_waves" ${t.enable_arm_waves!==!1?"checked":""} /> ${D(n("chk_arm_waves"))}</label>
                      <label class="chk ${t.enable_air_quality_dust?"disabled":""}"><input type="checkbox" id="show_micro_dust" ${!t.enable_air_quality_dust&&t.show_micro_dust!==!1?"checked":""} ${t.enable_air_quality_dust?"disabled":""} /> ${D(n("chk_micro_dust"))} ${D(t.enable_air_quality_dust?n("hint_micro_dust_aqi"):n("hint_micro_dust_off"))}</label>
                      <label class="chk"><input type="checkbox" id="show_core_rings" ${t.show_core_rings!==!1?"checked":""} /> ${D(n("chk_core_rings"))}</label>
                      <label class="chk"><input type="checkbox" id="show_hub_trunks" ${t.show_hub_trunks!==!1?"checked":""} /> ${D(n("chk_hub_trunks"))}</label>
                      <label class="chk"><input type="checkbox" id="show_room_rails" ${t.show_room_rails!==!1?"checked":""} /> ${D(n("chk_room_rails"))}</label>
                      <label class="chk"><input type="checkbox" id="show_config_diagnostic" ${t.show_config_diagnostic!==!1?"checked":""} /> ${D(n("chk_config_diag"))}</label>
                      <label class="chk"><input type="checkbox" id="hide_orphan_unavailable" ${t.hide_orphan_unavailable?"checked":""} /> ${n("chk_hide_orphan")}</label>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 2. VOICE ASSISTANT & FEEDBACK -->
          <details data-sec="assist" ${a("assist")}>
            <summary>${D(n("sec_assist"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row ${t.assist_pipeline?"":"full"}">
                  <label>${D(n("lbl_assist_pipeline"))}</label>
                  <select id="assist_pipeline">
                    <option value="" ${t.assist_pipeline?"":"selected"}>${D(n("opt_assist_off"))}</option>
                    <option value="preferred" ${t.assist_pipeline==="preferred"?"selected":""}>${D(n("opt_assist_preferred"))}</option>
                    ${this._pipelines.map(A=>{let C=A.language?` (${A.language})`:"";return`<option value="${D(A.id)}" ${t.assist_pipeline===A.id?"selected":""}>${D(A.name||A.id)}${D(C)}</option>`}).join("")}
                  </select>
                </div>

                ${t.assist_pipeline?`
                  <div class="row">
                    <label>${D(n("lbl_assist_context"))}</label>
                    <input type="number" id="assist_context_timeout" min="0" max="1800" step="10" value="${t.assist_context_timeout??180}" />
                  </div>
                  <div class="row full">
                    <label>${D(n("lbl_assist_tts_volume"))}: <strong id="assist_tts_volume_val">${Math.round(t.assist_tts_volume??100)} %</strong></label>
                    <input type="range" id="assist_tts_volume" min="20" max="250" step="10" value="${t.assist_tts_volume??100}" />
                    <span class="hint">${D(n("hint_assist_tts_volume"))}</span>
                  </div>
                `:""}

                <div class="row full">
                  <label>${D(n("lbl_sat_delay"))}</label>
                  <input type="number" id="satellite_speech_delay" min="0" max="5" step="0.1" value="${t.satellite_speech_delay??0}" />
                  <span class="hint">${D(n("hint_sat_delay"))}</span>
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_satellite_origin" ${t.enable_satellite_origin!==!1?"checked":""} /> ${D(n("chk_sat_origin"))}</label>
                  <label class="chk"><input type="checkbox" id="show_subtitles" ${t.show_subtitles?"checked":""} /> ${D(n("chk_subtitles"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_edge_glow" ${t.enable_edge_glow?"checked":""} /> ${D(n("chk_edge_glow"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_ai_theme" ${t.enable_ai_theme?"checked":""} /> ${D(n("chk_ai_theme"))}</label>
                </div>

                ${t.enable_ai_theme?`
                  <div class="row">
                    <label>${D(n("lbl_ai_color_mode"))}</label>
                    <select id="ai_color_mode">
                      <option value="neural" ${(t.ai_color_mode||"neural")==="neural"?"selected":""}>${D(n("opt_mode_neural"))}</option>
                      <option value="areas" ${t.ai_color_mode==="areas"?"selected":""}>${D(n("opt_mode_areas"))}</option>
                      <option value="shells" ${t.ai_color_mode==="shells"?"selected":""}>${D(n("opt_mode_shells"))}</option>
                      <option value="types" ${t.ai_color_mode==="types"?"selected":""}>${D(n("opt_mode_types"))}</option>
                    </select>
                  </div>
                  <div class="row">
                    <label>${D(n("lbl_ai_color_theme"))}</label>
                    <select id="ai_color_theme">
                      <option value="butler_blue" ${(t.ai_color_theme||"butler_blue")==="butler_blue"?"selected":""}>${D(n("opt_theme_butler_blue"))}</option>
                      <option value="neural_gold" ${t.ai_color_theme==="neural_gold"?"selected":""}>${D(n("opt_theme_neural_gold"))}</option>
                      <option value="copper_ember" ${t.ai_color_theme==="copper_ember"?"selected":""}>${D(n("opt_theme_copper_ember"))}</option>
                      <option value="crimson_core" ${t.ai_color_theme==="crimson_core"?"selected":""}>${D(n("opt_theme_crimson_core"))}</option>
                      <option value="white_gold" ${t.ai_color_theme==="white_gold"?"selected":""}>${D(n("opt_theme_white_gold"))}</option>
                    </select>
                  </div>
                `:""}
              </div>

              <details class="adv-sec" data-sec="assist_adv" ${a("assist_adv")}>
                <summary>${D(n("sec_advanced"))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row full">
                      <label>${D(n("lbl_auto_continue"))}</label>
                      <select id="assist_auto_continue">
                        <option value="ha_only" ${(t.assist_auto_continue||"ha_only")==="ha_only"?"selected":""}>${D(n("opt_cont_ha"))}</option>
                        <option value="question" ${t.assist_auto_continue==="question"?"selected":""}>${D(n("opt_cont_question"))}</option>
                        <option value="off" ${t.assist_auto_continue==="off"?"selected":""}>${D(n("opt_cont_off"))}</option>
                      </select>
                    </div>
                    <div class="row full">
                      <label>${D(n("lbl_subtitle_ai_name"))}</label>
                      <input type="text" id="subtitle_ai_name" placeholder="Neural Matrix" value="${D(t.subtitle_ai_name??"Neural Matrix")}" />
                    </div>
                    <div class="row">
                      <label>${D(n("lbl_subtitle_font_size"))}</label>
                      <input type="number" id="subtitle_font_size" min="10" max="36" step="1" value="${t.subtitle_font_size??13}" />
                    </div>
                    <div class="row">
                      <label>${D(n("lbl_subtitle_duration"))}</label>
                      <input type="number" id="subtitle_duration" min="2" max="30" step="1" value="${t.subtitle_duration??6}" />
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 3. TIMERS, EFFECTS & LIVE DATA -->
          <details data-sec="data" ${a("data")}>
            <summary>${D(n("sec_data"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${D(n("lbl_presence_entities"))}</label>
                  ${this._renderPickerHtml(_[0])}
                  <span class="hint">${D(n("hint_presence_entities"))}</span>
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_timers" ${t.enable_timers?"checked":""} /> ${D(n("chk_timers"))}</label>
                </div>
                ${t.enable_timers?`
                  <div class="row full">
                    <label>${D(n("lbl_ignored_timers"))}</label>
                    ${this._renderPickerHtml(_[1])}
                    <span class="hint">${D(n("hint_ignored_timers"))}</span>
                  </div>
                `:""}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_open_windows" ${t.enable_open_windows!==!1?"checked":""} /> ${D(n("chk_open_windows"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_air_quality_dust" ${t.enable_air_quality_dust?"checked":""} /> ${D(n("chk_aqi_dust"))}</label>
                </div>
                ${t.enable_air_quality_dust?`
                  <div class="row full">
                    <label>${D(n("lbl_aqi_sensors"))}</label>
                    ${this._renderPickerHtml(_[9])}
                    <span class="hint">${D(n("hint_aqi_sensors"))}</span>
                  </div>
                `:""}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_power_flow" ${t.enable_power_flow?"checked":""} /> ${D(n("chk_power_flow"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_music_rhythm" ${t.enable_music_rhythm!==!1?"checked":""} /> ${D(n("chk_music_rhythm"))}</label>
                </div>
                ${t.enable_music_rhythm!==!1?`
                  <div class="row full">
                    <label>${D(n("lbl_ignored_media"))}</label>
                    ${this._renderPickerHtml(_[7])}
                  </div>
                `:""}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_cpu_heartbeat" ${t.enable_cpu_heartbeat?"checked":""} /> ${D(n("chk_cpu_heartbeat"))}</label>
                </div>
                ${t.enable_cpu_heartbeat?`
                  <div class="row full">
                    <label>${D(n("lbl_cpu_entity"))}</label>
                    ${this._renderPickerHtml(_[8])}
                  </div>
                `:""}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_low_battery" ${t.enable_low_battery!==!1?"checked":""} /> ${D(n("chk_low_battery"))}</label>
                </div>
                ${t.enable_low_battery!==!1?`
                  <div class="row full">
                    <label>${D(n("lbl_ignored_battery"))}</label>
                    ${this._renderPickerHtml(_[10])}
                  </div>
                  <div class="row">
                    <label>${D(n("lbl_battery_threshold"))}</label>
                    <input type="number" id="low_battery_threshold" min="1" max="50" step="1" value="${t.low_battery_threshold??15}" />
                  </div>
                `:""}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_service_effects" ${t.enable_service_effects!==!1?"checked":""} /> ${D(n("chk_service_effects"))}</label>
                </div>
              </div>

              <details class="adv-sec" data-sec="data_adv" ${a("data_adv")}>
                <summary>${D(n("sec_advanced"))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row">
                      <label>${D(n("lbl_effect_duration"))}</label>
                      <input type="number" id="effect_default_duration" min="1" max="120" step="0.5" value="${t.effect_default_duration??5}" />
                    </div>
                    <div class="row">
                      <label>${D(n("lbl_music_mode"))}</label>
                      <select id="music_rhythm_mode">
                        <option value="waves" ${(t.music_rhythm_mode||"waves")==="waves"?"selected":""}>${D(n("opt_music_waves"))}</option>
                        <option value="core" ${t.music_rhythm_mode==="core"?"selected":""}>${D(n("opt_music_core"))}</option>
                        <option value="both" ${t.music_rhythm_mode==="both"?"selected":""}>${D(n("opt_music_both"))}</option>
                      </select>
                    </div>
                    <div class="row full">
                      <label class="chk"><input type="checkbox" id="show_unavailable_red" ${t.show_unavailable_red?"checked":""} /> ${D(n("chk_unavail_red"))}</label>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 4. 3D HOLOGRAM BARS -->
          <details data-sec="holo_arcs" ${a("holo_arcs")}>
            <summary>${D(n("sec_holo_arcs"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_arc_sun" ${t.enable_arc_sun?"checked":""} /> ${D(n("chk_arc_sun"))}</label>
                  ${t.enable_arc_sun?`<label class="chk" style="padding-left:22px;"><input type="checkbox" id="arc_sun_tint" ${t.arc_sun_tint!==!1?"checked":""} /> ${D(n("chk_arc_sun_tint"))}</label>`:""}
                  <label class="chk"><input type="checkbox" id="enable_arc_moon" ${t.enable_arc_moon?"checked":""} /> ${D(n("chk_arc_moon"))}</label>
                  ${t.enable_arc_moon?`<label class="chk" style="padding-left:22px;"><input type="checkbox" id="arc_moon_tint" ${t.arc_moon_tint!==!1?"checked":""} /> ${D(n("chk_arc_moon_tint"))}</label>`:""}
                  <label class="chk"><input type="checkbox" id="enable_arc_presence" ${t.enable_arc_presence?"checked":""} /> ${D(n("chk_arc_presence"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_ai_gyro" ${t.enable_arc_ai_gyro?"checked":""} /> ${D(n("chk_arc_ai_gyro"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_weather" ${t.enable_arc_weather?"checked":""} /> ${D(n("chk_arc_weather"))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_energy" ${t.enable_arc_energy?"checked":""} /> ${D(n("chk_arc_energy"))}</label>
                </div>

                ${t.enable_arc_weather?`
                  <div class="row full">
                    <label>${D(n("lbl_arc_weather_src"))}</label>
                    ${this._renderPickerHtml(_[5])}
                  </div>
                `:""}

                ${t.enable_arc_energy?`
                  <div class="row full">
                    <label>${D(n("lbl_arc_energy_src"))}</label>
                    ${this._renderPickerHtml(_[6])}
                  </div>
                  <div class="row">
                    <label>${D(n("lbl_arc_energy_max"))}</label>
                    <input type="number" id="arc_energy_max" min="50" max="50000" step="100" value="${t.arc_energy_max??3500}" />
                  </div>
                `:""}
              </div>
            </div>
          </details>

          <!-- 5. FILTERS -->
          <details data-sec="filter" ${a("filter")}>
            <summary>${D(n("sec_filter"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${D(n("lbl_hidden_areas"))}</label>
                  ${this._renderPickerHtml(_[2])}
                </div>

                <div class="row full">
                  <label>${D(n("lbl_exclude_label"))}</label>
                  ${this._renderPickerHtml(_[3])}
                  <span class="hint">${D(n("hint_exclude_label"))}</span>
                </div>

                <div class="row full">
                  <label>${D(n("lbl_visible_cats"))}</label>
                  <div class="cat-grid">
                    <label class="chk"><input type="checkbox" data-cat="automations" ${r.has("automations")?"":"checked"} /> ${D(n("cat_automations"))}</label>
                    <label class="chk"><input type="checkbox" data-cat="scripts" ${r.has("scripts")?"":"checked"} /> ${D(n("cat_scripts"))}</label>
                    <label class="chk"><input type="checkbox" data-cat="lights" ${r.has("lights")?"":"checked"} /> ${D(n("cat_lights"))}</label>
                    <label class="chk"><input type="checkbox" data-cat="sensors" ${r.has("sensors")?"":"checked"} /> ${D(n("cat_sensors"))}</label>
                    <label class="chk"><input type="checkbox" data-cat="trackers" ${r.has("trackers")?"":"checked"} /> ${D(n("cat_trackers"))}</label>
                    <label class="chk"><input type="checkbox" data-cat="media" ${r.has("media")?"":"checked"} /> ${D(n("cat_media"))}</label>
                  </div>
                </div>
              </div>
            </div>
          </details>

          <!-- 6. BRIGHTNESS & POWER SAVING -->
          <details data-sec="power" ${a("power")}>
            <summary>${D(n("sec_power"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_schedule_dimming" ${t.enable_schedule_dimming?"checked":""} /> ${D(n("chk_schedule_dim"))}</label>
                </div>

                ${t.enable_schedule_dimming?`
                  <div class="row">
                    <label>${D(n("lbl_dim_start"))}</label>
                    <input type="time" id="dim_start" value="${D(t.dim_start||"23:00")}" />
                  </div>
                  <div class="row">
                    <label>${D(n("lbl_dim_end"))}</label>
                    <input type="time" id="dim_end" value="${D(t.dim_end||"07:00")}" />
                  </div>
                  <div class="row">
                    <label>${D(n("lbl_dim_brightness"))}</label>
                    <input type="number" id="dim_brightness" min="5" max="100" step="5" value="${t.dim_brightness??30}" />
                  </div>
                  <div class="row full">
                    <label class="chk"><input type="checkbox" id="dim_wake_full_brightness" ${t.dim_wake_full_brightness!==!1?"checked":""} /> ${D(n("chk_dim_wake_ai"))}</label>
                  </div>
                `:""}

                <div class="row full">
                  <label>${D(n("lbl_presence_sensor"))}</label>
                  ${this._renderPickerHtml(_[4])}
                </div>

                ${t.presence_entity?`
                  <div class="row full">
                    <label>${D(n("lbl_presence_idle"))}</label>
                    <select id="presence_idle_mode">
                      <option value="dim" ${(t.presence_idle_mode||"dim")==="dim"?"selected":""}>${D(n("opt_idle_dim"))}</option>
                      <option value="off" ${t.presence_idle_mode==="off"?"selected":""}>${D(n("opt_idle_off"))}</option>
                    </select>
                  </div>
                  <div class="row full">
                    <label class="chk"><input type="checkbox" id="presence_wake_from_dim" ${t.presence_wake_from_dim?"checked":""} /> ${D(n("chk_presence_wake"))}</label>
                    <span class="hint">${D(n("hint_presence_wake"))}</span>
                  </div>
                `:""}
              </div>
            </div>
          </details>

          <!-- 7. LIVE DEMO -->
          <details data-sec="demo" ${a("demo")}>
            <summary>${D(n("sec_demo"))}</summary>
            <div class="sec-body">
              <div class="hint">${D(n("hint_demo"))}</div>
              <div class="demo-row">
                <button type="button" class="demo-btn" data-demo="shockwave">${D(n("btn_demo_shockwave"))}</button>
                <button type="button" class="demo-btn" data-demo="alarm">${D(n("btn_demo_alarm"))}</button>
                <button type="button" class="demo-btn" data-demo="core_burst">${D(n("btn_demo_core_burst"))}</button>
                <button type="button" class="demo-btn" data-demo="timer">${D(n("btn_demo_timer"))}</button>
                <button type="button" class="demo-btn" data-demo="power">${D(n("btn_demo_power"))}</button>
                <button type="button" class="demo-btn" data-demo="ai">${D(n("btn_demo_ai"))}</button>
                <button type="button" class="demo-btn" data-demo="clear">${D(n("btn_demo_clear"))}</button>
              </div>
            </div>
          </details>

          <!-- 8. LANGUAGE -->
          <details data-sec="language" ${a("language")}>
            <summary>${D(n("sec_language"))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${D(n("lbl_language"))}</label>
                  <select id="language">
                    ${Cc.map(A=>{let C=A.labelKey?n(A.labelKey):A.label,w=t.language||"auto";return`<option value="${D(A.value)}" ${w===A.value?"selected":""}>${D(C)}</option>`}).join("")}
                  </select>
                  <span class="hint">${D(n("hint_language"))}</span>
                </div>
              </div>
            </div>
          </details>
        </div>
      `,this.shadowRoot.querySelectorAll("details[data-sec]").forEach(A=>{A.addEventListener("toggle",()=>{let C=A.dataset.sec;A.open?this._openSections.add(C):this._openSections.delete(C)})}),this._bindPickers(_);let g=(A,C=!1)=>{this.shadowRoot.getElementById(A)?.addEventListener("change",w=>{this._emitChange({[A]:w.target.value}),C&&this._render()})},m=A=>{this.shadowRoot.getElementById(A)?.addEventListener("change",C=>{this._emitChange({[A]:C.target.value.trim()})})},p=(A,C=0)=>{this.shadowRoot.getElementById(A)?.addEventListener("change",w=>{let S=Number(w.target.value);this._emitChange({[A]:Number.isFinite(S)?Math.max(C,S):C})})},y=(A,C=!1)=>{this.shadowRoot.getElementById(A)?.addEventListener("change",w=>{this._emitChange({[A]:w.target.checked}),C&&this._render()})};["sphere_layout","quality","color_mode","color_theme","node_style","outer_rail_style","assist_auto_continue","ai_color_mode","ai_color_theme","presence_idle_mode","music_rhythm_mode"].forEach(A=>g(A)),g("core_style",!0);let v=this.shadowRoot.getElementById("natural_core_scale"),x=this.shadowRoot.getElementById("natural_core_scale_val");v&&(v.addEventListener("input",A=>{x&&(x.textContent=`${A.target.value}%`)}),v.addEventListener("change",A=>{let C=Math.max(50,Math.min(180,Number(A.target.value)||100));x&&(x.textContent=`${C}%`),this._emitChange({natural_core_scale:Number((C/100).toFixed(2))})})),this.shadowRoot.getElementById("fps_limit")?.addEventListener("change",A=>{this._emitChange({fps_limit:Number(A.target.value)||0})}),g("assist_pipeline",!0),g("language",!0),m("height"),m("subtitle_ai_name"),m("dim_start"),m("dim_end"),p("rotation_speed",0),p("pulse_speed",.4),p("assist_context_timeout",0);let P=this.shadowRoot.getElementById("assist_tts_volume"),E=this.shadowRoot.getElementById("assist_tts_volume_val");P&&(P.addEventListener("input",A=>{E&&(E.textContent=`${Math.round(Number(A.target.value)||100)} %`)}),P.addEventListener("change",A=>{let C=Math.max(20,Math.min(250,Math.round(Number(A.target.value)||100)));E&&(E.textContent=`${C} %`),this._emitChange({assist_tts_volume:C})})),p("satellite_speech_delay",0),p("subtitle_font_size",10),p("subtitle_duration",2),p("effect_default_duration",.5),p("dim_brightness",5),p("arc_energy_max",50),p("low_battery_threshold",1),["fullscreen","transparent_background","enable_living_core","enable_real_light_colors","enable_synapse_cascades","enable_idle_breathing","enable_speech_waves","enable_arm_waves","show_micro_dust","show_core_rings","enable_node_inspection","enable_satellite_origin","enable_edge_glow","enable_service_effects","show_unavailable_red","enable_power_flow","enable_open_windows","dim_wake_full_brightness","presence_wake_from_dim","show_hub_trunks","show_room_rails","show_config_diagnostic","hide_orphan_unavailable","arc_sun_tint","arc_moon_tint","enable_arc_presence","enable_arc_ai_gyro"].forEach(A=>y(A)),y("enable_arc_sun",!0),y("enable_arc_moon",!0),y("enable_music_rhythm",!0),y("enable_cpu_heartbeat",!0),y("enable_low_battery",!0),this.shadowRoot.getElementById("enable_air_quality_dust")?.addEventListener("change",A=>{let C=A.target.checked;this._emitChange(C?{enable_air_quality_dust:!0,show_micro_dust:!1}:{enable_air_quality_dust:!1}),this._render()}),y("enable_arc_weather",!0),y("enable_arc_energy",!0),y("enable_timers",!0),y("show_subtitles",!0),y("enable_ai_theme",!0),y("enable_schedule_dimming",!0),this.shadowRoot.querySelectorAll("input[data-cat]").forEach(A=>{A.addEventListener("change",()=>{let C=new Set(Array.isArray(this._config.hidden_categories)?this._config.hidden_categories:[]);A.checked?C.delete(A.dataset.cat):C.add(A.dataset.cat),this._emitChange({hidden_categories:Array.from(C)})})}),this.shadowRoot.querySelectorAll("button[data-demo]").forEach(A=>{A.addEventListener("click",()=>this._triggerDemo(A.dataset.demo))})}}}var U={AdditiveBlending:ti,BufferAttribute:Je,BufferGeometry:ut,Color:Me,Euler:ii,Float32BufferAttribute:ft,Group:Rt,LineSegments:Hi,Mesh:pt,MeshBasicMaterial:On,NoToneMapping:li,PerspectiveCamera:Tt,PlaneGeometry:zi,Points:Vi,Quaternion:Ft,Scene:rr,ShaderMaterial:ct,TorusGeometry:cr,Vector2:Ue,Vector3:H,Vector4:je,WebGLRenderer:sr},us={sphere_layout:"compact",language:"auto",quality:"medium",fps_limit:0,color_mode:"neural",color_theme:"neural_gold",node_style:"glow",outer_rail_style:"double_rungs",edge_opacity:1.1,node_size:1.5,core_size:1.9,rotation_speed:1.5,pulse_speed:3,height:"520px",fullscreen:!1,transparent_background:!1,show_micro_dust:!1,show_core_rings:!0,show_hub_trunks:!0,show_room_rails:!0,core_style:"classic",natural_core_scale:1,enable_living_core:!0,enable_synapse_cascades:!1,enable_real_light_colors:!0,enable_music_rhythm:!0,music_rhythm_mode:"waves",ignored_media_players:[],enable_open_windows:!0,enable_cpu_heartbeat:!1,cpu_entity:"",enable_air_quality_dust:!0,air_quality_entity:"",enable_low_battery:!0,low_battery_threshold:15,ignored_battery_entities:[],enable_idle_breathing:!0,enable_speech_waves:!0,enable_arm_waves:!0,enable_node_inspection:!1,assist_pipeline:"",assist_context_timeout:180,assist_auto_continue:"ha_only",assist_tts_volume:100,enable_satellite_origin:!0,satellite_speech_delay:0,enable_ai_theme:!1,ai_color_mode:"neural",ai_color_theme:"butler_blue",show_subtitles:!1,subtitle_ai_name:"Neural Matrix",subtitle_font_size:13,subtitle_duration:6,enable_edge_glow:!1,enable_timers:!1,ignored_timers:[],enable_service_effects:!0,effect_default_duration:5,show_unavailable_red:!1,enable_power_flow:!1,presence_entities:[],hidden_areas:[],hidden_categories:[],exclude_label:[],show_config_diagnostic:!0,hide_orphan_unavailable:!0,enable_schedule_dimming:!1,dim_start:"23:00",dim_end:"07:00",dim_brightness:30,dim_wake_full_brightness:!0,presence_entity:"",presence_idle_mode:"dim",presence_wake_from_dim:!1,enable_arc_sun:!0,arc_sun_tint:!0,enable_arc_moon:!0,arc_moon_tint:!0,enable_arc_presence:!0,enable_arc_ai_gyro:!0,enable_arc_weather:!1,arc_weather_entity:"",enable_arc_energy:!1,arc_energy_entity:"",arc_energy_max:3500},v_={gold:"#ffaa38",amber:"#ff8c1a",red:"#ff2b1c",cyan:"#2ee6ff",blue:"#18a8ff",green:"#34e89e",white:"#ffffff",purple:"#c084fc",pink:"#ff4d79"};function y_(s,e="#ffaa38"){if(!s)return e;let t=String(s).trim().toLowerCase();return v_[t]||s}function Ic(s){if(!s)return 0;let e=String(s).split(":").map(Number);return e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*60+e[1]:Number(s)||0}function Ti(s){return Array.isArray(s)?s.map(e=>String(e).trim()).filter(Boolean):typeof s=="string"?s.split(",").map(e=>e.trim()).filter(Boolean):[]}var kc={low:{fpsCap:30,maxDpr:.9,showCrescentRungs:!1,dustCount:120,nodeSizeScale:.94,maxPointSize:34,assistPulses:10,coreQuality:0,arcEdges:!1},medium:{fpsCap:60,maxDpr:1.15,showCrescentRungs:!0,dustCount:360,nodeSizeScale:1,maxPointSize:54,assistPulses:16,coreQuality:1,arcEdges:!0},high:{fpsCap:60,maxDpr:2,showCrescentRungs:!0,dustCount:900,nodeSizeScale:1.06,maxPointSize:84,assistPulses:24,coreQuality:1,arcEdges:!0},auto:{fpsCap:60,maxDpr:1.15,showCrescentRungs:!0,dustCount:360,nodeSizeScale:1,maxPointSize:54,assistPulses:16,coreQuality:1,arcEdges:!0}},qn=[{name:"ultra-low",fpsCap:60,maxDpr:.75,showCrescentRungs:!1,dustCount:60,nodeSizeScale:.94,maxPointSize:32,assistPulses:8,coreQuality:0,arcEdges:!1},{name:"low-med",fpsCap:60,maxDpr:.92,showCrescentRungs:!1,dustCount:160,nodeSizeScale:.98,maxPointSize:42,assistPulses:12,coreQuality:1,arcEdges:!0},{name:"medium",fpsCap:60,maxDpr:1.15,showCrescentRungs:!0,dustCount:360,nodeSizeScale:1,maxPointSize:54,assistPulses:16,coreQuality:1,arcEdges:!0},{name:"high-lite",fpsCap:60,maxDpr:1.4,showCrescentRungs:!0,dustCount:540,nodeSizeScale:1.03,maxPointSize:64,assistPulses:20,coreQuality:1,arcEdges:!0}],Dt={neural_gold:{deep:"#c44208",primary:"#ff8c1a",secondary:"#ffaa38",bright:"#fff0bd",rail:"#ffa033",rung:"#ff7d20",coreInner:"#f2660f",coreOuter:"#ffedbc",pulse:"#fff5cc",dust:"#ffad38",focus:"#2ee6ff"},copper_ember:{deep:"#8f2406",primary:"#e85d1a",secondary:"#ff8533",bright:"#ffe3b3",rail:"#e86824",rung:"#c44210",coreInner:"#d9480f",coreOuter:"#ffe4b5",pulse:"#ffebd0",dust:"#eb6c28",focus:"#24f0d8"},butler_blue:{deep:"#074e78",primary:"#18a8ff",secondary:"#52d6ff",bright:"#e0faff",rail:"#33c4ff",rung:"#1285cc",coreInner:"#0c7ec9",coreOuter:"#d6f8ff",pulse:"#e8fcff",dust:"#4dcfff",focus:"#ffb82e"},crimson_core:{deep:"#7d0909",primary:"#ff2b1c",secondary:"#ff6642",bright:"#ffd9cc",rail:"#ff3b28",rung:"#bd1616",coreInner:"#cc1414",coreOuter:"#ffd2c4",pulse:"#ffe6de",dust:"#ff523b",focus:"#32ffd4"},white_gold:{deep:"#8c693a",primary:"#f2d29b",secondary:"#fff0d4",bright:"#ffffff",rail:"#ffe5b8",rung:"#c9a36b",coreInner:"#d9b57e",coreOuter:"#ffffff",pulse:"#ffffff",dust:"#ffeacc",focus:"#4da6ff"}},Dc=["#ff595e","#ffca3a","#8ac926","#1982c4","#b565f7","#ff924c","#00d9c0","#ff66b3","#66b2ff","#d4ff4d","#ffa69e","#72efdd"],Lo=[new U.Color("#ffffff"),new U.Color("#ffbe2e"),new U.Color("#28d7ff"),new U.Color("#ff4d79")],$n={core:new U.Color("#ffffff"),sun:new U.Color("#fff066"),helper:new U.Color("#ffe099"),area:new U.Color("#ffd066"),automation:new U.Color("#ff9d1c"),trigger:new U.Color("#ff621a"),condition:new U.Color("#a3e635"),branch:new U.Color("#65d6ad"),action:new U.Color("#ffd452"),script:new U.Color("#c084fc"),scene:new U.Color("#e879f9"),sensor:new U.Color("#38bdf8"),beacon:new U.Color("#2dd4bf"),rib_anchor:new U.Color("#94a3b8"),device:new U.Color("#ff5e7e")},b_={glow:0,star:1,ring:2,crisp:3},ui=64,zt=22,Wi=`
  uniform vec3 uShellScales;
  uniform vec3 uShellDrift; // x=s1 angle, y=s2 angle, z=s3 angle
  uniform vec3 uSpeakWave; // x=effectiveAmplitude, y=wavePhaseTime, z=waveFrequency
  uniform vec4 uArm0; // xyz=unit arm dir, w=head radius (< -0.5 inactive)
  uniform vec4 uArm1;
  uniform vec4 uArm2;
  uniform float uArmTime;
  uniform float uAnyArmActive;

  vec3 _evalLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
    if (arm.w < -0.5) return vec3(0.0);
    float dCos = dot(dir, arm.xyz);
    float coneMask = smoothstep(0.5898, 0.8298, dCos);
    if (coneMask < 0.001) return vec3(0.0);
    float distToHead = r - arm.w;
    float env = exp(-(distToHead * distToHead) / 0.2116);
    float mask = coneMask * env * smoothstep(0.35, 0.95, r);
    if (mask < 0.001) return vec3(0.0);

    vec3 refUp = abs(arm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangA = normalize(cross(arm.xyz, refUp));
    vec3 tangB = cross(arm.xyz, tangA);

    float phase = distToHead * 18.0 - uArmTime * 6.0;
    float j1 = sin(phase * 1.8 + dir.x * 14.0);
    float j2 = sin(phase * 3.7 - dir.y * 21.0 + uArmTime * 11.0) * 0.65;
    float j3 = sin(phase * 6.1 + dir.z * 29.0) * 0.4;
    float jolt = (j1 + j2 + j3) * 0.55;
    glowAcc = max(glowAcc, mask * (0.6 + 1.1 * min(1.2, abs(jolt))));
    return (tangA * jolt + tangB * (j2 - j3) * 0.7 + dir * abs(jolt) * 0.45) * (0.14 * mask);
  }

  vec3 applyShellScaleEx(vec3 p, out float armGlow) {
    float r = length(p);
    float t1 = clamp((r - 0.65) * 2.5, 0.0, 1.0);
    float t2 = clamp((r - 1.95) * 1.6666667, 0.0, 1.0);
    float t3 = clamp((r - 2.85) * 2.0, 0.0, 1.0);
    float driftAng = mix(0.0, uShellDrift.x, t1);
    driftAng = mix(driftAng, uShellDrift.y, t2);
    driftAng = mix(driftAng, uShellDrift.z, t3);
    if (abs(driftAng) > 0.0001) {
      float cd = cos(driftAng);
      float sd = sin(driftAng);
      p = vec3(p.x * cd - p.z * sd, p.y, p.x * sd + p.z * cd);
    }
    float s = mix(1.0, uShellScales.x, t1);
    s = mix(s, uShellScales.y, t2);
    s = mix(s, uShellScales.z, t3);
    vec3 dir = p / max(0.0001, r);
    if (uSpeakWave.x > 0.0001 && t3 > 0.001) {
      float freq = uSpeakWave.z;
      float wt = uSpeakWave.y;
      float wA = sin(dir.y * freq - wt + dir.x * (freq * 0.45));
      float wB = sin(dir.z * (freq * 1.36) + wt * 1.35 - dir.x * (freq * 0.72)) * 0.55;
      float wC = sin((dir.x + dir.y - dir.z) * (freq * 1.72) - wt * 1.64) * 0.35;
      s += (wA + wB + wC) * uSpeakWave.x * t3;
    }
    armGlow = 0.0;
    vec3 armDisp = vec3(0.0);
    if (uAnyArmActive > 0.5) {
      armDisp = _evalLightningArm(dir, r, uArm0, armGlow)
              + _evalLightningArm(dir, r, uArm1, armGlow)
              + _evalLightningArm(dir, r, uArm2, armGlow);
    }
    return p * s + armDisp;
  }

  vec3 applyShellScale(vec3 p) {
    float _g;
    return applyShellScaleEx(p, _g);
  }
`,pn=`
  uniform float uSaturation;
  uniform float uColorBoost;
  uniform float uMasterBrightness;
  vec3 gradeColor(vec3 c) {
    float luma = dot(c, vec3(0.299, 0.587, 0.114));
    vec3 sat = mix(vec3(luma), c, uSaturation);
    return max(vec3(0.0), sat * uColorBoost) * uMasterBrightness;
  }
`,x_={compact:{bounce:1.35,amplitude:.016,frequency:90,speed:50},expanded:{bounce:1,amplitude:.012,frequency:90,speed:50}},hs={idle:{shell1:{amplitude:.026,speed:.7,phase:0,baseOffset:0},shell2:{amplitude:.018,speed:.7,phase:55,baseOffset:0},shell3:{amplitude:.018,speed:.6,phase:110,baseOffset:0}},wake:{shell1:{peak:.04,duration:.85,bounces:1,damping:2.7,delay:0},shell2:{peak:.05,duration:.95,bounces:1.5,damping:2.7,delay:.06},shell3:{peak:.15,duration:1.05,bounces:2,damping:3.1,delay:.12}},listening:{shell1:{amplitude:.05,speed:2.4,irregularity:.68,baseOffset:.04},shell2:{amplitude:.045,speed:2.4,irregularity:.64,baseOffset:.02},shell3:{amplitude:.03,speed:3.4,irregularity:.56,baseOffset:.01}},working:{shell1:{amplitude:.05,speed:1.7,phase:0,baseOffset:0},shell2:{amplitude:.046,speed:1.7,phase:55,baseOffset:0},shell3:{amplitude:.04,speed:1.5,phase:110,baseOffset:0}}};function wr(s,e,t){let i=Math.max(0,Math.min(1,(t-s)/Math.max(1e-5,e-s)));return i*i*(3-2*i)}var Uo=class{constructor(){this.elapsed=0,this.mode="idle",this.modeStart=0,this.wakeStart=-100,this.scales=[1,1,1],this.audioReactive=!1,this.simulatedVoice=!1,this.bounceScale=1,this.audioLevel=0,this.smoothedAudio=0}setBounceScale(e){this.bounceScale=Math.max(.2,Math.min(3.5,Number(e)||1))}setAudioLevel(e){this.audioLevel=Math.max(0,Math.min(1,Number(e)||0))}setSimulatedVoice(e){this.simulatedVoice=!!e,!e&&!this.audioReactive&&(this.audioLevel=0)}setAudioReactive(e){this.audioReactive=!!e,!e&&!this.simulatedVoice&&(this.audioLevel=0)}_maxWakeDur(){let e=hs.wake;return Math.max(e.shell1.delay+e.shell1.duration,e.shell2.delay+e.shell2.duration,e.shell3.delay+e.shell3.duration)}_evalPulse(e,t){return(t.baseOffset||0)+Math.sin(e*t.speed+(t.phase||0)*Math.PI/180)*t.amplitude}_evalWake(e,t){let i=e-(t.delay||0),n=Math.max(.1,t.duration||.85);if(i<=0||i>=n)return 0;let r=i/n,a=1+Math.max(0,t.bounces??1.5),o=Math.max(.1,t.damping??2.7),l=Math.min(.5,.5/a),c=Math.max(.18,Math.sin(l*Math.PI*a)*Math.exp(-o*l)),u=Math.sin(r*Math.PI*a)*Math.exp(-o*r)/c,d=r<.82?1:1-wr(.82,1,r);return(t.peak||0)*u*d}_evalListening(e,t,i){let n=t.speed,r=t.irregularity,a=Math.sin(e*n+i*1.15),o=Math.sin(e*n*1+i*1.7),l=Math.sin(e*n*2.37+i*3.1)*.68,c=Math.sin(e*n*3.91+i*.8)*.42,u=Math.sin(e*n*6.13+i*2.4)*.24,d=.38+.62*(.5+.5*Math.sin(e*(n*.29)+i*2.1+Math.sin(e*1.43)*1.35)),h=(o+l+c+u)/2.2*d,f=a*(1-r)+h*r;if(this.audioReactive||this.simulatedVoice){let _=.2+this.smoothedAudio*2.5,g=Math.sin(e*(n*2.2)+i*2.3)*.55+Math.sin(e*(n*3.7)+i*1.1)*.45,m=(this.smoothedAudio*1.05+g*_*.7)*t.amplitude*this.bounceScale;return(t.baseOffset||0)+m}return(t.baseOffset||0)+f*t.amplitude}setAiPhase(e,{audioReactive:t=!1,skipWake:i=!1}={}){this.setAudioReactive(t&&e==="listening"),e==="listening"?i?(this.mode="listening",this.modeStart=this.elapsed):this.mode!=="listening"&&this.mode!=="wake_to_listen"&&(this.mode="wake_to_listen",this.modeStart=this.elapsed,this.wakeStart=this.elapsed):e==="thinking"||e==="processing"||e==="responding"||e==="working"?this.mode!=="working"&&(this.mode="working",this.modeStart=this.elapsed):(this.mode="idle",this.modeStart=this.elapsed)}triggerCycle(){this.mode="cycle",this.modeStart=this.elapsed,this.wakeStart=this.elapsed}update(e,t=!0){this.elapsed+=e;let i=this.elapsed,n=["shell1","shell2","shell3"],r=0,a=0,o=0,l=0;if(this.mode==="idle")r=t?1:0;else if(this.mode==="wake_to_listen"){let h=i-this.wakeStart,f=this._maxWakeDur();h<f?(a=1,o=wr(f*.62,f,h)):(this.mode="listening",o=1)}else if(this.mode==="listening")o=1;else if(this.mode==="working")l=1;else if(this.mode==="cycle"){let h=i-this.modeStart,f=this._maxWakeDur(),_=f+1.4,g=_+3.4;if(h<f)a=1,o=wr(f*.62,f,h);else if(h<_)o=1;else if(h<g){let m=wr(_,_+.45,h);o=1-m,l=m}else this.mode="idle",r=1}let c=this.audioLevel>this.smoothedAudio?28:10;this.smoothedAudio+=(this.audioLevel-this.smoothedAudio)*(1-Math.exp(-c*e));let u=a>.01?26:o>.01?this.audioReactive||this.simulatedVoice?24:14:5.5,d=1-Math.exp(-u*e);for(let h=0;h<3;h++){let f=n[h],_=0;r>0&&(_+=this._evalPulse(i,hs.idle[f])*r),a>0&&(_+=this._evalWake(i-this.wakeStart,hs.wake[f])*a),o>0&&(_+=this._evalListening(i,hs.listening[f],h)*o),l>0&&(_+=this._evalPulse(i,hs.working[f])*l);let g=Math.max(.65,Math.min(1.55,1+_));this.scales[h]+=(g-this.scales[h])*d}return this.scales}};function $t(s,e,t){let i=Math.sin(t);return[s*i*Math.cos(e),s*Math.cos(t),s*i*Math.sin(e)]}function Lc(s,e){let t=Math.hypot(s[0],s[1],s[2]);if(t<1e-4)return[s[0],s[1],s[2]];let i=1;return t<=.65?i=1:t<=1.05?i=1+(e[0]-1)*((t-.65)/.4):t<=1.95?i=e[0]:t<=2.55?i=e[0]+(e[1]-e[0])*((t-1.95)/.6):t<=3.15?i=e[1]:t<=3.5?i=e[1]+(e[2]-e[1])*((t-3.15)/.35):i=e[2],[s[0]*i,s[1]*i,s[2]*i]}var No=class{constructor(e,t,i){this.container=e,this.cfg={...us,...i},this.elapsed=0,this.lastFrameTime=0,this.isInteracting=!1,this.lastInteractionTime=-100,this.aiState="idle",this.aiIntensity=0,this.aiTargetIntensity=0,this.shellScalesUniform={value:new U.Vector3(1,1,1)},this.shellDriftUniform={value:new U.Vector3(0,0,0)},this.speakWaveUniform={value:new U.Vector3(0,0,22)},this.armUniforms={uArm0:{value:new U.Vector4(1,0,0,-10)},uArm1:{value:new U.Vector4(0,1,0,-10)},uArm2:{value:new U.Vector4(0,0,1,-10)},uArmTime:{value:0},uAnyArmActive:{value:0},uShellDrift:this.shellDriftUniform},this.armWaveSlots=[{active:!1,dir:[1,0,0],head:-10},{active:!1,dir:[0,1,0],head:-10},{active:!1,dir:[0,0,1],head:-10}],this.armDirs=[],this._lastArmIdx=-1,this._nextArmWaveAt=0,this._wasResponding=!1,this.saturationUniform={value:1},this.colorBoostUniform={value:1},this.brightnessUniform={value:1},this._targetBrightness=1,this.lineAlphaUniform={value:1},this.railAlphaUniform={value:1},this.nodeAlphaUniform={value:1},this.coreAlphaUniform={value:1},this.themeBlendUniform={value:0},this.speakWaveStrength=0,this.speakWavePhase=0,this.shellAnimator=new Uo,this.scheduledCallbacks=[],this.activeTrafficStreams=new Map,this.activePowerStreams=new Map,this.activeTimers=new Map,this.activeServiceEffects=[],this._aiThemeActive=!1,this._satelliteActive=!1,this._themeBlend=0,this._themeBlendTarget=0,this._palNormal=null,this._palAi=null,this._onAiStateChange=null,this._paused=!1,this._inViewport=!0,this._docHidden=typeof document<"u"?!!document.hidden:!1,this._builtQuality=null,this._fpsOverride=0,this._nextFrameDueMs=0,this._renderedFrames=0,this._autoTierIdx=2,this._autoTierName=qn[2].name,this._autoSmoothDeltaMs=16.67,this._autoSmoothExecMs=1,this._autoOverBudgetSec=0,this._autoUnderBudgetSec=0,this._autoCooldownUntil=0,this._pulsesDirty=!1,this._pulseDirtyMinSlot=ui,this._pulseDirtyMaxSlot=-1,this._flareDirtyMin=1/0,this._flareDirtyMax=-1,this.activePulseCount=0,this._maxActivePulseSlot=-1,this._tmpCumLen=new Float32Array(128),this._invQ=new U.Quaternion,this._tmpQuat=new U.Quaternion,this._tmpPickVec=new U.Vector3,this._tmpColor=new U.Color,this._tmpNatDeep=new U.Color,this._tmpNatMid=new U.Color,this._tmpNatEdge=new U.Color,this._colAqGood=new U.Color("#ffd500"),this._colAqBad=new U.Color("#ff0000"),this._colAqTmp=new U.Color,this._winColorUniform={value:new U.Color("#7ee8ff")},this._winIntensityUniform={value:1.3},this._winSpeedUniform={value:.4},this._timeUniform={value:0},this._musicPlaying=!1,this._musicArea="",this._cpuLoadNorm=.2,this._aqLevelNorm=-1,this._nextCascadeAt=0,this._lastWinSig="",this._lastBatSig="",this._envMediaEids=null,this._envWindowEids=null,this._envBatteryEids=null,this._autoCpuEid="",this._areaCenters=new Map,this._colDownload=new U.Color("#7cd8ff"),this._colUpload=new U.Color("#ffd980"),this._colSolar=new U.Color("#34e89e"),this._colPower=new U.Color("#ffaa38"),this._colAi=new U.Color("#9ee8ff"),this._colWhiteGold=new U.Color("#fffbe6"),this._colAbort=new U.Color("#ff2e0a"),this._colWhite=new U.Color("#ffffff"),this.pulseSlots=Array.from({length:ui},()=>({active:!1,startTime:0,duration:.6,points:new Float32Array((zt+1)*3),color:new U.Color("#fff5cc"),sparkScale:1})),this._initRenderer(),this._initScene(),this._buildCore(),this._buildPulseSystem(),this._buildFocusReticle(),this.timerRing=new gr(this.rootGroup,this.brightnessUniform),this.shockwaveOverlay=new vr(this.rootGroup,this.brightnessUniform),this.presenceOrbit=new yr(this.rootGroup,this.brightnessUniform),this.holoArcs=new br(this.scene,this.armUniforms,this.brightnessUniform),this._arcBaseCol=new U.Color("#ff8c1a"),this._arcBrightCol=new U.Color("#fff0bd"),this._arcAiBaseCol=new U.Color("#18a8ff"),this._arcAiBrightCol=new U.Color("#e0faff"),this.selectedNode=null,this.dynamicGroup=new U.Group,this.rootGroup.add(this.dynamicGroup),this._indexGraph(t),this._buildDynamicGeometry(),this._bindEvents(),this.updateConfig(this.cfg),this._prewarmGpu(),this._animate=this._animate.bind(this),this.rafId=requestAnimationFrame(this._animate)}_initRenderer(){this.renderer=new U.WebGLRenderer({antialias:this.cfg.quality==="high",alpha:!!this.cfg.transparent_background,powerPreference:this.cfg.quality==="low"?"low-power":"high-performance",stencil:!1}),this.cfg.transparent_background?this.renderer.setClearColor(0,0):this.renderer.setClearColor(196864,1),this.renderer.toneMapping=U.NoToneMapping;let e=this.container.clientWidth||400,t=this.container.clientHeight||400;this.renderer.setSize(e,t),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.container.appendChild(this.renderer.domElement),this.camera=new U.PerspectiveCamera(42,e/Math.max(1,t),.1,140),this.camera.position.set(0,.85,12.2),this.controls=new _r(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.rotateSpeed=.65,this.controls.zoomSpeed=.85}_initScene(){this.scene=new U.Scene,this.rootGroup=new U.Group,this.scene.add(this.rootGroup)}_indexGraph(e){this.graph=e,this.nodeIndexById=new Map,this.edgesByPair=new Map,this.areaColorMap=new Map,this.nodeAdjacency=new Map,this.logicSeedIds=[],this._areaCenters=new Map,this._lastWinSig="",this._lastBatSig="",this._envMediaEids=null,this._envWindowEids=null,this._envBatteryEids=null,(e.areas_list||[]).forEach((i,n)=>{this.areaColorMap.set(i,new U.Color(Dc[n%Dc.length]))});let t=new Map;(e.nodes||[]).forEach((i,n)=>{if(this.nodeIndexById.set(i.id,n),this.nodeAdjacency.set(i.id,[]),i.shell===1&&(i.type==="automation"||i.type==="area")&&this.logicSeedIds.push(i.id),i.shell===3&&i.area&&i.area!=="Core"&&i.pos){let r=t.get(i.area);r||(r=[0,0,0,0],t.set(i.area,r)),r[0]+=i.pos[0],r[1]+=i.pos[1],r[2]+=i.pos[2],r[3]++}});for(let[i,n]of t.entries()){let r=new U.Vector3(n[0]/n[3],n[1]/n[3],n[2]/n[3]);r.lengthSq()>.01&&r.normalize().multiplyScalar(4.05),this._areaCenters.set(i,r)}(e.edges||[]).forEach(i=>{let n=`${i.from}->${i.to}`,r=`${i.to}->${i.from}`;this.edgesByPair.has(n)||this.edgesByPair.set(n,i),this.edgesByPair.has(r)||this.edgesByPair.set(r,{...i,points:[...i.points].reverse()});let a=this.nodeAdjacency.get(i.from),o=this.nodeAdjacency.get(i.to);a&&o&&(a.push(i.to),o.push(i.from))}),this.armDirs=(e.crescents||[]).map(i=>{let n=Math.sin(i.phi),r=n*Math.cos(i.theta),a=Math.cos(i.phi),o=n*Math.sin(i.theta),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}),this.armDirs.length===0&&(this.armDirs=[[1,0,0],[0,1,0],[0,0,1]])}_triggerArmWave(){let e=this.armWaveSlots.find(i=>!i.active);if(!e||!this.armDirs.length)return!1;let t=Math.floor(Math.random()*this.armDirs.length);for(let i=0;i<8;i++){let n=this.armDirs[t],r=this.armWaveSlots.some(a=>a.active&&a.dir[0]*n[0]+a.dir[1]*n[1]+a.dir[2]*n[2]>.72);if(t!==this._lastArmIdx&&!r)break;t=(t+1)%this.armDirs.length}return this._lastArmIdx=t,e.active=!0,e.dir=this.armDirs[t],e.head=.35,!0}setGraphData(e){this.scheduledCallbacks=[];for(let t=0;t<ui;t++)this.pulseSlots[t].active=!1,this.sparkAlphas[t]=0;this.activePulseCount=0,this._maxActivePulseSlot=-1,this._pulsesDirty=!1,this._pulseDirtyMinSlot=ui,this._pulseDirtyMaxSlot=-1,this.pulseLines&&(this.pulseLines.visible=!1),this.sparkPoints&&(this.sparkPoints.visible=!1),this.pulseGeo.setDrawRange(0,0),this.sparkGeo.setDrawRange(0,0),this.sparkGeo.attributes.aAlpha.needsUpdate=!0,this._disposeGroupChildren(this.dynamicGroup),this._indexGraph(e),this._buildDynamicGeometry(),this.updateConfig(this.cfg)}_disposeGroupChildren(e){if(e)for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.children?.length&&this._disposeGroupChildren(t),t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(i=>i.dispose()):t.material.dispose())}}_buildCore(){this.coreGroup=new U.Group,this.rootGroup.add(this.coreGroup);let e=new U.PlaneGeometry(1.55,1.55);this.coreMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uTime:{value:0},uAiIntensity:{value:0},uRespondWave:{value:0},uLivingCore:{value:1},uCoreQuality:{value:1},uCorePulse:{value:0},uMusicBoost:{value:0},uMusicColor:{value:new U.Color("#38d6ff")},uCoreInner:{value:new U.Color("#f2660f")},uCoreOuter:{value:new U.Color("#ffedbc")},uScale:{value:1.9},uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uMasterBrightness:this.brightnessUniform,uCoreAlpha:this.coreAlphaUniform},vertexShader:`
        varying vec2 vUv;
        uniform float uScale;
        void main() {
          vUv = uv;
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.xy += position.xy * uScale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uTime;
        uniform float uAiIntensity;
        uniform float uRespondWave;
        uniform float uLivingCore;
        uniform float uCoreQuality;
        uniform float uCorePulse;
        uniform float uMusicBoost;
        uniform vec3 uMusicColor;
        uniform vec3 uCoreInner;
        uniform vec3 uCoreOuter;
        uniform float uCoreAlpha;
        ${pn}

        // Zero-atan / zero-per-pixel-trig caustic ring using exact Chebyshev polar harmonics (u1, u2, u3)
        float causticRingFast(float d, vec2 u1, vec2 u2, vec2 u3, float r, float sharp, float rot, float wobbleAmp, float specPow) {
          float cr = cos(rot);
          float sr = sin(rot);
          float ca = cos(rot * 1.3);
          float sa = sin(rot * 1.3);
          float cb = cos(rot * 0.9);
          float sb = sin(rot * 0.9);
          float sin2 = u2.y * ca + u2.x * sa;
          float cos3 = u3.x * cb + u3.y * sb;
          float w = wobbleAmp * sin2 + (wobbleAmp * 0.5) * cos3;
          float line = exp(-abs(d - (r + w)) * sharp);
          float cDiff = u1.x * cr + u1.y * sr;
          float sDiff = u1.y * cr - u1.x * sr;
          float cDiff2 = cDiff * -0.92430238 - sDiff * 0.38166099; // cos(ang - rot + 2.75)
          float spec1 = pow(max(0.0, 0.5 + 0.5 * cDiff), specPow);
          float spec2 = pow(max(0.0, 0.5 + 0.5 * cDiff2), specPow * 1.4) * 0.72;
          return line * (0.28 + (spec1 + spec2) * 0.90);
        }

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float d2 = dot(p, p);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float beat = 1.0 + uCorePulse + uMusicBoost * 0.22;
          float breathe = (0.95 + 0.05 * sin(uTime * 1.6) + uAiIntensity * 0.14 * sin(uTime * 6.5)) * beat;
          float wave = 0.0;
          if (uRespondWave > 0.001) {
            float waveR = fract(uTime * 0.85) * 0.96;
            wave = exp(-abs(d - waveR) * 22.0) * uRespondWave * (1.0 - waveR);
          }

          float intensity = 0.0;
          float hotSpec = 0.0;
          if (uLivingCore > 0.5) {
            vec2 u1 = p / max(0.0001, d);
            vec2 u2 = vec2(u1.x * u1.x - u1.y * u1.y, 2.0 * u1.x * u1.y);
            vec2 u3 = vec2(u1.x * u2.x - u1.y * u2.y, u1.y * u2.x + u1.x * u2.y);
            float t = uTime * (0.90 + uAiIntensity * 0.55);
            float sh = 54.6;
            float r1 = causticRingFast(d, u1, u2, u3, 0.22 * breathe, sh * 1.15,  t * 0.65, 0.006, 3.2) * 1.15;
            float r2 = causticRingFast(d, u1, u2, u3, 0.265 * breathe, sh * 0.95, -t * 0.48 + 1.2, 0.009, 2.6) * 1.35;
            float r3 = causticRingFast(d, u1, u2, u3, 0.31 * breathe, sh * 1.30,  t * 0.36 + 2.4, 0.007, 4.0) * 0.90;
            float ibDiff = (d - 0.26 * breathe) * 13.333333;
            float irisBand = exp(-ibDiff * ibDiff) * 0.34;
            float outerRings = 0.0;
            if (uCoreQuality > 0.5) {
              float o1 = causticRingFast(d, u1, u2, u3, 0.42 * breathe, sh * 1.25, -t * 0.28 + 0.5, 0.011, 3.5) * 0.52;
              float o2 = causticRingFast(d, u1, u2, u3, 0.53 * breathe, sh * 1.45,  t * 0.22 + 3.1, 0.012, 4.5) * 0.34;
              float o3 = causticRingFast(d, u1, u2, u3, 0.64 * breathe, sh * 1.60, -t * 0.16 + 1.8, 0.010, 5.0) * 0.20;
              outerRings = o1 + o2 + o3;
            }
            float centerFill = exp(-d * 5.2) * 0.3297;
            float om = max(0.0, 1.0 - d);
            float om2 = om * om;
            float softAura = om2 * om * sqrt(om) * 0.22;
            intensity = (r1 + r2 + r3 + irisBand + outerRings + centerFill + softAura + wave * 1.2)
                      * (1.0 + uAiIntensity * 0.55 + uCorePulse * 0.6 + uMusicBoost * 0.5);
            hotSpec = clamp((r1 + r2 + r3) * 0.55, 0.0, 1.0);
          } else {
            float ring = exp(-abs(d - 0.25 * breathe) * 15.0) * 1.45;
            float innerMist = exp(-d * 6.3) * 0.95;
            float om = max(0.0, 1.0 - d);
            float outerHalo = om * om * om * 0.26;
            intensity = (ring + innerMist + outerHalo + wave * 1.2) * (1.0 + uAiIntensity * 0.55);
            hotSpec = clamp(ring + innerMist * 0.7, 0.0, 1.0);
          }

          vec3 col = mix(uCoreInner, uCoreOuter, hotSpec);
          col = mix(col, uMusicColor, uMusicBoost * 0.32);
          col = mix(col, vec3(0.72, 0.95, 1.0), uAiIntensity * 0.48);
          float outAlpha = clamp(intensity * uCoreAlpha * uMasterBrightness, 0.0, 0.98);
          gl_FragColor = vec4(gradeColor(col * intensity), outAlpha);
        }
      `}),this.classicCoreMesh=new U.Mesh(e,this.coreMat),this.coreGroup.add(this.classicCoreMesh),this.naturalCore=new xr(pn,{coreAlpha:this.coreAlphaUniform,saturation:this.saturationUniform,colorBoost:this.colorBoostUniform,masterBrightness:this.brightnessUniform,arm0:this.armUniforms.uArm0,arm1:this.armUniforms.uArm1,arm2:this.armUniforms.uArm2,armTime:this.armUniforms.uArmTime,anyArmActive:this.armUniforms.uAnyArmActive}),this.coreGroup.add(this.naturalCore.group),this._ringEulerA=new U.Euler(0,0,0),this._ringEulerB=new U.Euler(Math.PI*.38,.4,.2),this._ringEulerC=new U.Euler(-Math.PI*.3,-.5,.6);let t=[new U.TorusGeometry(.42,.006,4,56),new U.TorusGeometry(.56,.005,4,56),new U.TorusGeometry(.7,.004,4,64)],i=0,n=0;for(let d of t)i+=d.attributes.position.count,n+=d.index.count;let r=new Float32Array(i*3),a=new Float32Array(i),o=new Uint16Array(n),l=0,c=0;t.forEach((d,h)=>{let f=d.attributes.position.array,_=d.attributes.position.count;r.set(f,l*3),a.fill(h,l,l+_);let g=d.index.array;for(let m=0;m<g.length;m++)o[c+m]=g[m]+l;l+=_,c+=g.length,d.dispose()});let u=new U.BufferGeometry;u.setAttribute("position",new U.BufferAttribute(r,3)),u.setAttribute("aRingId",new U.BufferAttribute(a,1)),u.setIndex(new U.BufferAttribute(o,1)),this.coreRingMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uColor:{value:new U.Color(16763248)},uOpacity:{value:.64},uScale:{value:1.9},uMasterBrightness:this.brightnessUniform,uRingQ0:{value:new U.Quaternion().setFromEuler(this._ringEulerA)},uRingQ1:{value:new U.Quaternion().setFromEuler(this._ringEulerB)},uRingQ2:{value:new U.Quaternion().setFromEuler(this._ringEulerC)}},vertexShader:`
        attribute float aRingId;
        uniform float uScale;
        uniform vec4 uRingQ0;
        uniform vec4 uRingQ1;
        uniform vec4 uRingQ2;
        vec3 rotQuat(vec4 q, vec3 v) {
          return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
        }
        void main() {
          vec4 q = aRingId < 0.5 ? uRingQ0 : (aRingId < 1.5 ? uRingQ1 : uRingQ2);
          vec3 rp = rotQuat(q, position) * uScale;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(rp, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uMasterBrightness;
        void main() {
          gl_FragColor = vec4(uColor * uMasterBrightness, uOpacity * uMasterBrightness);
        }
      `}),this.coreRingsMesh=new U.Mesh(u,this.coreRingMat),this.coreGroup.add(this.coreRingsMesh),this.mediaHaloMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,depthTest:!1,blending:U.AdditiveBlending,uniforms:{uTime:this._timeUniform,uBeat:{value:0},uColor:{value:new U.Color("#38d6ff")},uMasterBrightness:this.brightnessUniform},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uTime;
        uniform float uBeat;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          if (uBeat < 0.01) discard;
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float ang = atan(c.y, c.x);
          float eq = 0.04 * sin(ang * 12.0 + uTime * 6.0) * uBeat;
          float r1 = exp(-abs(d - (0.48 + uBeat * 0.14 + eq)) * 18.0);
          float r2 = exp(-abs(d - (0.72 + uBeat * 0.18 - eq)) * 14.0) * 0.65;
          float mist = exp(-d2 * 4.5) * 0.35;
          gl_FragColor = vec4(uColor * 1.4 * uMasterBrightness, clamp((r1 + r2 + mist) * uBeat * uMasterBrightness, 0.0, 0.90));
        }
      `}),this.mediaHaloMesh=new U.Mesh(new U.PlaneGeometry(2.6,2.6),this.mediaHaloMat),this.mediaHaloMesh.visible=!1,this.rootGroup.add(this.mediaHaloMesh)}_buildFocusReticle(){let e=new U.PlaneGeometry(1.05,1.05);this.focusMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,depthTest:!1,blending:U.AdditiveBlending,uniforms:{uTime:{value:0},uColor:{value:new U.Color("#2ee6ff")},uMasterBrightness:this.brightnessUniform},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          // Steady inner precision ring + 2 expanding pulsing sonar rings
          float innerRing = exp(-abs(d - 0.24) * 32.0) * 0.95;
          float p1 = fract(uTime * 0.72);
          float r1 = 0.24 + p1 * 0.72;
          float ring1 = exp(-abs(d - r1) * 26.0) * (1.0 - p1) * 1.15;
          float p2 = fract(uTime * 0.72 + 0.5);
          float r2 = 0.24 + p2 * 0.72;
          float ring2 = exp(-abs(d - r2) * 26.0) * (1.0 - p2) * 1.15;
          float coreGlow = exp(-d2 * 24.0) * 0.55;
          float intensity = innerRing + ring1 + ring2 + coreGlow;
          vec3 col = mix(uColor, vec3(1.0), coreGlow * 0.65);
          gl_FragColor = vec4(col * 1.35 * uMasterBrightness, clamp(intensity * uMasterBrightness, 0.0, 1.0));
        }
      `}),this.focusMesh=new U.Mesh(e,this.focusMat),this.focusMesh.visible=!1,this.focusMesh.renderOrder=999,this.rootGroup.add(this.focusMesh)}setSelectedNode(e){this.selectedNode=e||null,this.focusMesh&&(this.focusMesh.visible=!!this.selectedNode)}pickNodeAt(e,t,i=18){if(!this.graph?.nodes?.length||!this.renderer)return null;let n=this.renderer.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top;if(r<0||a<0||r>n.width||a>n.height)return null;this.rootGroup.updateMatrixWorld(!0);let o=[this.shellScalesUniform.value.x,this.shellScalesUniform.value.y,this.shellScalesUniform.value.z],l=this._tmpPickVec,c=null,u=1/0,d=this.graph.nodes;for(let h=0;h<d.length;h++){let f=d[h];if(!f.pos||f.type==="rib_anchor"||this.nodeVis&&this.nodeVis[h]<.01)continue;let _=Lc(f.pos,o);l.set(_[0],_[1],_[2]).applyMatrix4(this.rootGroup.matrixWorld);let g=l.distanceTo(this.camera.position);if(l.project(this.camera),l.z<-1||l.z>1)continue;let m=(l.x*.5+.5)*n.width,p=(-l.y*.5+.5)*n.height,y=Math.hypot(m-r,p-a);if(y<=i){let v=g+y*.12;v<u&&(u=v,c=f)}}return c}_buildDynamicGeometry(){this._builtQuality=this.cfg.quality||"medium",this._buildOuterCrescentLedges(),this._buildHubCones(),this._buildNetworkEdges(),this._buildNodes(),this._buildCrescentMicroNodes()}_buildHubCones(){this.hubConesMesh=null,this.hubBranchesMesh=null,this.hubConeMat=null,this.hubBranchMat=null;let e=this.graph?.nodes||[];if(!e.length)return;let t=[["hub.fritz",new Set(["fritz"])],["hub.zha",new Set(["zha"])],["hub.hue",new Set(["hue"])],["hub.media",new Set(["cast","music_assistant","samsungtv","denonavr","dlna_dmr","androidtv_remote","voice_satellite"])],["hub.wifi_smart",new Set(["tplink","tuya_local","wled","esphome","hyperion","frigate","switch_as_x"])],["hub.presence",new Set(["person","zone","mobile_app","ibeacon","waze_travel_time"])],["hub.env",new Set(["weather","openweathermap","met","dwd_pollenflug","waqi","google","sun","mold_indicator"])]],i=P=>{if(!P||P.id!==P.entity_id||P.sub_entity)return null;let E=P.platform||"";for(let A=0;A<t.length;A++)if(t[A][1].has(E))return t[A][0];return P.domain==="zone"||P.domain==="person"||P.domain==="device_tracker"?"hub.presence":P.domain==="weather"||P.domain==="sun"||P.domain==="calendar"?"hub.env":P.domain==="media_player"||P.domain==="remote"?"hub.media":null},n=new Map(t.map(([P])=>[P,[]]));for(let P=0;P<e.length;P++){let E=e[P];if(!E.pos||E.type==="core"||E.type==="area"||E.type==="rib_anchor")continue;let A=i(E);A&&n.get(A).push(E)}let r=this.graph?.default_params||{},a=.38,o=Number(r.coreSpread??.1),l=Number(r.tipSpread??0),c=Number(r.trunkLen??2.8),u=Number(r.fadeStart??1.2),d=Number(r.fadeStrength??1),h=Number(r.trunkOp??.42),f=[],_=[],g=new U.Vector3,m=new U.Vector3(0,1,0),p=new U.Vector3(1,0,0),y=(P,E,A,C)=>{let w=Math.hypot(E[0],E[1],E[2])||.001,S=Math.hypot(A[0],A[1],A[2])||.001,k=[E[0]/w,E[1]/w,E[2]/w],G=[A[0]/S,A[1]/S,A[2]/S],R=Math.max(-1,Math.min(1,k[0]*G[0]+k[1]*G[1]+k[2]*G[2])),L=Math.acos(R);if(L<.04){P.push(...E,...A);return}let Y=Math.sin(L),I=E;for(let V=1;V<=C;V++){let N=V/C,K=Math.sin((1-N)*L)/Y,ne=Math.sin(N*L)/Y,te=w+(S-w)*N,le=[(k[0]*K+G[0]*ne)*te,(k[1]*K+G[1]*ne)*te,(k[2]*K+G[2]*ne)*te];P.push(I[0],I[1],I[2],le[0],le[1],le[2]),I=le}},v=P=>{let E=0,A=0,C=0;for(let S=0;S<P.length;S++){let k=P[S].pos,G=Math.hypot(k[0],k[1],k[2])||1;E+=k[0]/G,A+=k[1]/G,C+=k[2]/G}let w=Math.hypot(E,A,C)||1;return new U.Vector3(E/w,A/w,C/w)},x=[];for(let P of n.values()){if(!P.length)continue;let E=v(P),A=0;for(let C=0;C<P.length;C++){let w=P[C].pos,S=Math.hypot(w[0],w[1],w[2])||1;A+=Math.acos(Math.max(-1,Math.min(1,(w[0]*E.x+w[1]*E.y+w[2]*E.z)/S)))}if(A/=P.length,P.length>=10&&A>1.01){let C=P[0],w=P[1],S=2;for(let Y=0;Y<P.length;Y++){let I=P[Y].pos,V=Math.hypot(I[0],I[1],I[2])||1;for(let N=Y+1;N<P.length;N++){let K=P[N].pos,ne=Math.hypot(K[0],K[1],K[2])||1,te=(I[0]*K[0]+I[1]*K[1]+I[2]*K[2])/(V*ne);te<S&&(S=te,C=P[Y],w=P[N])}}let k=new U.Vector3(...C.pos).normalize(),G=new U.Vector3(...w.pos).normalize(),R=[],L=[];for(let Y=0;Y<5;Y++){R=[],L=[];for(let I=0;I<P.length;I++){let V=P[I].pos,N=Math.hypot(V[0],V[1],V[2])||1,K=(V[0]*k.x+V[1]*k.y+V[2]*k.z)/N,ne=(V[0]*G.x+V[1]*G.y+V[2]*G.z)/N;K>=ne?R.push(P[I]):L.push(P[I])}if(!R.length||!L.length)break;k=v(R),G=v(L)}if(R.length>=3&&L.length>=3){x.push(R,L);continue}}x.push(P)}for(let P of x){if(!P.length)continue;let E=v(P),A=new U.Vector3().crossVectors(E,Math.abs(E.y)<.88?m:p).normalize(),C=new U.Vector3().crossVectors(E,A).normalize(),w=P.map(G=>(g.set(G.pos[0],G.pos[1],G.pos[2]),{m:G,ang:Math.atan2(g.dot(C),g.dot(A))})).sort((G,R)=>G.ang-R.ang),S=this.cfg.quality==="low"?5:8,k=this.cfg.quality==="low"?5:8;for(let G=0;G<w.length;G++){let{m:R,ang:L}=w[G],Y=w.length>12?.65+.35*(G%3/2):1,I=o*Y,V=l*Y,N=E.clone().multiplyScalar(a).addScaledVector(A,Math.cos(L)*I).addScaledVector(C,Math.sin(L)*I).normalize().multiplyScalar(a),K=a+(c-a)*.44,ne=V+(I-V)*.3,te=E.clone().multiplyScalar(K).addScaledVector(A,Math.cos(L+.12)*ne).addScaledVector(C,Math.sin(L+.12)*ne),le=E.clone().multiplyScalar(c).addScaledVector(A,Math.cos(L+.22)*V).addScaledVector(C,Math.sin(L+.22)*V),Te=[N.x,N.y,N.z];for(let X=1;X<=S;X++){let ee=X/S,he=1-ee,ae=[he*he*N.x+2*he*ee*te.x+ee*ee*le.x,he*he*N.y+2*he*ee*te.y+ee*ee*le.y,he*he*N.z+2*he*ee*te.z+ee*ee*le.z];f.push(Te[0],Te[1],Te[2],ae[0],ae[1],ae[2]),Te=ae}y(_,[le.x,le.y,le.z],R.pos,k)}}if(f.length){let P=new U.BufferGeometry;P.setAttribute("position",new U.Float32BufferAttribute(f,3)),this.hubConeMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uColor:{value:new U.Color("#ffaa38")},uOpacity:{value:h},uFadeStart:{value:u},uFadeStrength:{value:d},uShellScales:this.shellScalesUniform,uShellDrift:this.shellDriftUniform,uSpeakWave:this.speakWaveUniform,uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uLineAlpha:this.lineAlphaUniform,uMasterBrightness:this.brightnessUniform,...this.armUniforms},vertexShader:`
          varying float vRad;
          ${Wi}
          void main() {
            vRad = length(position);
            vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          varying float vRad;
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uFadeStart;
          uniform float uFadeStrength;
          uniform float uLineAlpha;
          ${pn}
          void main() {
            float t = smoothstep(0.38, max(0.42, uFadeStart), vRad);
            float a = clamp(uOpacity * mix(1.0 - uFadeStrength, 1.0, t) * uLineAlpha * uMasterBrightness, 0.0, 0.96);
            if (a < 0.004) discard;
            gl_FragColor = vec4(gradeColor(uColor), a);
          }
        `}),this.hubConesMesh=new U.LineSegments(P,this.hubConeMat),this.dynamicGroup.add(this.hubConesMesh)}if(_.length){let P=new U.BufferGeometry;P.setAttribute("position",new U.Float32BufferAttribute(_,3)),this.hubBranchMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uColor:{value:new U.Color("#ff9224")},uOpacity:{value:h*.42},uShellScales:this.shellScalesUniform,uShellDrift:this.shellDriftUniform,uSpeakWave:this.speakWaveUniform,uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uLineAlpha:this.lineAlphaUniform,uMasterBrightness:this.brightnessUniform,...this.armUniforms},vertexShader:`
          varying float vDepth;
          ${Wi}
          void main() {
            vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
            vDepth = clamp(1.48 - (-mvPos.z - 6.0) * 0.075, 0.22, 1.0);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          varying float vDepth;
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uLineAlpha;
          ${pn}
          void main() {
            float a = clamp(uOpacity * vDepth * uLineAlpha * uMasterBrightness, 0.0, 0.90);
            if (a < 0.004) discard;
            gl_FragColor = vec4(gradeColor(uColor), a);
          }
        `}),this.hubBranchesMesh=new U.LineSegments(P,this.hubBranchMat),this.dynamicGroup.add(this.hubBranchesMesh)}}_buildOuterCrescentLedges(){let e=this.graph.outer_crescents||[],t=[],i=[],n=[],r=[],a=[],o=[];for(let c of e){let{rStart:u,rEnd:d,points:h,area:f}=c;if(!h||h.length<2)continue;for(let g=0;g<h.length-1;g++){let m=h[g],p=h[g+1];t.push(...$t(d,m.theta,m.phi-.02),...$t(d,p.theta,p.phi-.02)),r.push(f,f),i.push(...$t(d,m.theta,m.phi+.02),...$t(d,p.theta,p.phi+.02)),a.push(f,f);let y=u+(d-u)*.55;n.push(...$t(y,m.theta,m.phi),...$t(y,p.theta,p.phi)),o.push(f,f)}let _=Math.max(1,Math.floor(h.length/8));for(let g=0;g<h.length;g+=_){let m=h[g];n.push(...$t(u,m.theta,m.phi),...$t(d,m.theta,m.phi)),o.push(f,f),i.push(...$t(d,m.theta,m.phi-.02),...$t(d,m.theta,m.phi+.02)),a.push(f,f)}for(let g of[h[0],h[h.length-1]])t.push(...$t(u,g.theta,g.phi),...$t(d,g.theta,g.phi)),r.push(f,f)}let l=(c,u,d)=>{let h=new U.BufferGeometry;h.setAttribute("position",new U.Float32BufferAttribute(c,3)),h.setAttribute("aColor",new U.BufferAttribute(new Float32Array(c.length),3)),h.setAttribute("aColorAi",new U.BufferAttribute(new Float32Array(c.length),3)),h.setAttribute("aWin",new U.BufferAttribute(new Float32Array(u.length),1));let f=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uTime:this._timeUniform,uOpacity:{value:d},uDeepColor:{value:new U.Color("#bf4008")},uWinColor:this._winColorUniform,uWinIntensity:this._winIntensityUniform,uWinSpeed:this._winSpeedUniform,uThemeBlend:this.themeBlendUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uMasterBrightness:this.brightnessUniform,uRailAlpha:this.railAlphaUniform,...this.armUniforms},vertexShader:`
          attribute vec3 aColor;
          attribute vec3 aColorAi;
          attribute float aWin;
          uniform float uThemeBlend;
          varying float vDepth;
          varying vec3 vColor;
          varying float vArmGlow;
          varying float vWin;
          ${Wi}
          void main() {
            float ag = 0.0;
            vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
            vDepth = clamp(1.48 - (-mvPos.z - 6.0) * 0.075, 0.20, 1.0);
            vColor = mix(aColor, aColorAi, uThemeBlend);
            vArmGlow = ag;
            vWin = aWin;
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          varying float vDepth;
          varying vec3 vColor;
          varying float vArmGlow;
          varying float vWin;
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uDeepColor;
          uniform vec3 uWinColor;
          uniform float uWinIntensity;
          uniform float uWinSpeed;
          uniform float uRailAlpha;
          ${pn}
          void main() {
            float glow = vArmGlow * 0.1;
            vec3 col = mix(uDeepColor, vColor, vDepth) * (1.0 + glow);
            float a = clamp((uOpacity * vDepth + glow * 0.45) * uRailAlpha, 0.0, 0.98);
            if (vWin > 0.01) {
              float wave = 0.55 + 0.45 * sin(uTime * uWinSpeed * 2.4);
              float w = vWin * uWinIntensity * wave;
              col = mix(col, uWinColor * 1.45, clamp(w, 0.0, 1.0));
              a = max(a, clamp(0.68 * w * vDepth * uRailAlpha, 0.0, 0.96));
            }
            gl_FragColor = vec4(gradeColor(col), a * uMasterBrightness);
          }
        `}),_=new U.LineSegments(h,f);return _.userData={areas:u},_};this.crescentSingle=l(t,r,.34),this.crescentTwin=l(i,a,.32),this.crescentRungs=l(n,o,.2),this.dynamicGroup.add(this.crescentSingle,this.crescentTwin,this.crescentRungs)}_buildNetworkEdges(){let e=[],t=[],i=[],n=this.cfg.quality==="low";for(let o of this.graph.edges||[]){let l=o.points;if(!l||l.length<2)continue;let c=.2;o.kind==="shell2_track"?c=.42:o.kind==="shell3_bracket"?c=.46:o.kind==="device_mesh"?c=.24:o.kind==="radial_rib"?c=.34:o.kind==="core_link"?c=.32:o.kind==="trigger"?c=.22:o.kind==="condition"||o.kind==="branch"?c=.26:o.kind==="shared_ref"&&(c=.1);let u=e.length/3,d=n&&l.length>5?2:1;for(let f=0;f<l.length-1;f+=d){let _=Math.min(l.length-1,f+d),g=l[f],m=l[_];e.push(g[0],g[1],g[2],m[0],m[1],m[2]),t.push(c,c)}let h=e.length/3-u;i.push({edge:o,start:u,count:h,areaLower:o.area?String(o.area).toLowerCase():""})}let r=e.length/3,a=new U.BufferGeometry;a.setAttribute("position",new U.Float32BufferAttribute(e,3)),a.setAttribute("aAlpha",new U.Float32BufferAttribute(t,1)),a.setAttribute("aColor",new U.BufferAttribute(new Float32Array(r*3),3)),a.setAttribute("aColorAi",new U.BufferAttribute(new Float32Array(r*3),3)),a.setAttribute("aVis",new U.BufferAttribute(new Float32Array(r).fill(1),1)),this.edgeRanges=i,this.edgeVertCount=r,this.edgeGeo=a,this.edgeMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uOpacityScale:{value:1.05},uDeepColor:{value:new U.Color("#c44208")},uThemeBlend:this.themeBlendUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uMasterBrightness:this.brightnessUniform,uLineAlpha:this.lineAlphaUniform,...this.armUniforms},vertexShader:`
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aColorAi;
        attribute float aVis;
        varying float vAlpha;
        varying vec3 vColor;
        varying float vArmGlow;
        uniform vec3 uDeepColor;
        uniform float uThemeBlend;
        ${Wi}
        void main() {
          if (aVis < 0.01) {
            vAlpha = 0.0;
            vColor = vec3(0.0);
            vArmGlow = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          float ag = 0.0;
          vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
          float depthFade = clamp(1.5 - (-mvPos.z - 6.0) * 0.075, 0.20, 1.0);
          vAlpha = aAlpha * depthFade * aVis;
          vec3 baseCol = mix(aColor, aColorAi, uThemeBlend);
          vColor = mix(uDeepColor, baseCol, depthFade);
          vArmGlow = ag * aVis;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        varying float vArmGlow;
        uniform float uOpacityScale;
        uniform float uLineAlpha;
        ${pn}
        void main() {
          if (vAlpha < 0.005) discard;
          float glow = vArmGlow * 0.1;
          vec3 col = vColor * (1.0 + glow);
          float a = clamp((vAlpha * uOpacityScale + glow * 0.45) * uLineAlpha, 0.0, 0.98);
          gl_FragColor = vec4(gradeColor(col), a * uMasterBrightness);
        }
      `}),this.dynamicGroup.add(new U.LineSegments(a,this.edgeMat))}_getNodeRestMetrics(e){if((e.entity_category==="config"||e.entity_category==="diagnostic")&&e.device_class!=="battery")return{size:5.5,baseE:.18};let t=14,i=.42;switch(e.type){case"core":t=22,i=.85;break;case"sun":t=26,i=.98;break;case"area":t=21,i=.78;break;case"automation":t=18,i=e.active?.62:.22;break;case"trigger":case"condition":case"branch":case"action":t=10.5,i=.36;break;case"script":t=16.5,i=.48;break;case"scene":t=15.5,i=.46;break;case"helper":t=15,i=e.active?.68:.34;break;case"beacon":t=15,i=e.active?.84:.46;break;case"sensor":t=14.5,i=e.active?.82:.46;break;case"rib_anchor":t=11.5,i=.52;break;case"device":t=e.active?21:12.5,i=e.active?.92:.36;break}return{size:t,baseE:i}}_buildNodes(){let e=this.graph.nodes||[],t=e.length,i=new Float32Array(t*3),n=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t),u=new Float32Array(t),d=new Float32Array(t*4),h=new Float32Array(t),f=new Float32Array(t),_=new Float32Array(t),g=new Float32Array(t).fill(1);e.forEach((p,y)=>{i[y*3]=p.pos[0],i[y*3+1]=p.pos[1],i[y*3+2]=p.pos[2];let{size:v,baseE:x}=this._getNodeRestMetrics(p);l[y]=v,c[y]=x,_[y]=y*1.6180339%(Math.PI*2),Array.isArray(p.rgb)&&p.rgb.length===3&&p.active&&(a[y*3]=p.rgb[0],a[y*3+1]=p.rgb[1],a[y*3+2]=p.rgb[2],o[y]=1)}),this.nodeBaseEnergies=c,this.nodeStaticAlerts=u,this.nodeFlares=d,this.nodeRealColors=a,this.nodeHasReal=o,this.nodeBatFlags=h,this.nodeWinFlags=f,this.nodeSizes=l,this.nodeVis=g,this._flareDirtyMin=1/0,this._flareDirtyMax=-1;let m=new U.BufferGeometry;m.setAttribute("position",new U.BufferAttribute(i,3)),m.setAttribute("aColor",new U.BufferAttribute(n,3)),m.setAttribute("aColorAi",new U.BufferAttribute(r,3)),m.setAttribute("aRealColor",new U.BufferAttribute(a,3)),m.setAttribute("aHasReal",new U.BufferAttribute(o,1)),m.setAttribute("aSize",new U.BufferAttribute(l,1)),m.setAttribute("aBaseEnergy",new U.BufferAttribute(c,1)),m.setAttribute("aStaticAlert",new U.BufferAttribute(u,1)),m.setAttribute("aFlare",new U.BufferAttribute(d,4)),m.setAttribute("aBat",new U.BufferAttribute(h,1)),m.setAttribute("aWin",new U.BufferAttribute(f,1)),m.setAttribute("aPhase",new U.BufferAttribute(_,1)),m.setAttribute("aVis",new U.BufferAttribute(g,1)),this.nodeGeo=m,this.nodeMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uSizeScale:{value:1.25},uMaxPointSize:{value:54},uNodeStyle:{value:0},uDeepColor:{value:new U.Color("#cc440a")},uLightMix:{value:.7},uLightHalo:{value:.55},uWinColor:this._winColorUniform,uWinIntensity:this._winIntensityUniform,uWinSpeed:this._winSpeedUniform,uThemeBlend:this.themeBlendUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,uSaturation:this.saturationUniform,uColorBoost:this.colorBoostUniform,uMasterBrightness:this.brightnessUniform,uNodeAlpha:this.nodeAlphaUniform,...this.armUniforms},vertexShader:`
        attribute vec3 aColor; attribute vec3 aColorAi; attribute vec3 aRealColor; attribute float aHasReal;
        attribute float aSize; attribute float aBaseEnergy; attribute float aStaticAlert; attribute vec4 aFlare;
        attribute float aBat; attribute float aWin; attribute float aPhase; attribute float aVis;
        varying vec3 vColor; varying float vEnergy; varying float vAlert; varying float vAi;
        varying float vBat; varying float vWin; varying float vPhase; varying float vDepth; varying float vVis; varying float vArmGlow;
        uniform float uTime; uniform float uPixelRatio; uniform float uSizeScale; uniform float uMaxPointSize;
        uniform vec3 uDeepColor; uniform float uThemeBlend; uniform float uLightMix; uniform float uLightHalo;
        ${Wi}
        void main() {
          if (aVis < 0.01) {
            vVis = 0.0;
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          float ag = 0.0;
          vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
          float dist = max(1.5, -mvPos.z);
          vDepth = clamp(1.38 - (dist - 8.0) * 0.085, 0.24, 1.0);
          float dtF = max(0.0, uTime - aFlare.y);
          float fEnergy = aFlare.x > 0.001 ? aFlare.x * exp(-dtF * 2.4) : 0.0;
          float fAi = aFlare.z > 0.001 ? aFlare.z * exp(-dtF * 1.6) : 0.0;
          float fAlert = aFlare.w > 0.001 ? aFlare.w * exp(-dtF * 1.9) : 0.0;
          float curEnergy = aBaseEnergy + fEnergy;
          float curAlert = aStaticAlert + fAlert;
          float pulse = 1.0 + 0.07 * sin(uTime * 1.8 + aPhase);
          float lightBoost = 1.0 + aHasReal * uLightMix * uLightHalo;
          float energyBoost = 1.0 + max(0.0, curEnergy - 0.5) * 0.85 + curAlert * 0.9 + fAi * 0.7 + aBat * 0.55 + aWin * 0.50 + ag * 0.06;
          gl_PointSize = clamp(aSize * uSizeScale * pulse * energyBoost * lightBoost * uPixelRatio * (10.5 / dist), 0.0, uMaxPointSize);
          vec3 baseCol = mix(aColor, aColorAi, uThemeBlend);
          baseCol = mix(baseCol, aRealColor, aHasReal * uLightMix);
          vColor = mix(uDeepColor, baseCol, vDepth);
          vEnergy = curEnergy * (0.55 + 0.45 * vDepth);
          vAlert = curAlert; vAi = fAi; vBat = aBat; vWin = aWin; vPhase = aPhase; vVis = aVis; vArmGlow = ag;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vColor; varying float vEnergy; varying float vAlert; varying float vAi;
        varying float vBat; varying float vWin; varying float vPhase; varying float vDepth; varying float vVis; varying float vArmGlow;
        uniform float uTime;
        uniform float uNodeStyle;
        uniform float uNodeAlpha;
        uniform vec3 uWinColor;
        uniform float uWinIntensity;
        uniform float uWinSpeed;
        ${pn}
        void main() {
          if (vVis < 0.01) discard;
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float om = max(0.0, 1.0 - d);
          float om2 = om * om;
          float shape = 0.0; float core = 0.0;
          if (uNodeStyle < 0.5) {
            float sharpness = mix(7.0, 17.0, vDepth);
            core = exp(-d2 * sharpness);
            shape = core + om2 * sqrt(om) * 0.60;
          } else if (uNodeStyle < 1.5) {
            core = exp(-d2 * 20.0);
            shape = core + (exp(-abs(c.y) * 14.0) * exp(-abs(c.x) * 3.5) + exp(-abs(c.x) * 14.0) * exp(-abs(c.y) * 3.5)) * 0.65;
          } else if (uNodeStyle < 2.5) {
            core = exp(-d2 * 28.0) * 0.65;
            shape = exp(-abs(d - 0.56) * 14.0) * 0.95 + core;
          } else {
            core = exp(-d2 * 26.0);
            shape = core + om2 * om2 * 0.28;
          }
          float armBoost = vArmGlow * 0.1;
          float extraAlpha = 0.0;
          vec3 col = mix(vColor, vec3(1.0, 0.97, 0.88), core * clamp(vEnergy * 0.85, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.20, 0.05), clamp(vAlert, 0.0, 1.0));
          if (vBat > 0.01) {
            float hb0 = 0.5 + 0.5 * sin(uTime * 8.0 + vPhase);
            float hb = hb0 * hb0 * sqrt(hb0);
            float b = vBat * hb * 1.5;
            col = mix(col, vec3(1.45), clamp(b, 0.0, 1.0));
            extraAlpha += b * 0.85;
          }
          if (vWin > 0.01) {
            float ww = 0.55 + 0.45 * sin(uTime * uWinSpeed * 2.4);
            float w = vWin * ww * uWinIntensity;
            col = mix(col, uWinColor * 1.35, clamp(w, 0.0, 1.0));
            extraAlpha += w * 0.72;
          }
          col = mix(col, vec3(0.74, 0.96, 1.0), clamp(vAi * 0.85, 0.0, 1.0));
          float alpha = shape * clamp(vEnergy + vAlert * 0.8 + vAi * 0.8 + extraAlpha + armBoost * 0.6, 0.14, 2.0) * uNodeAlpha * uMasterBrightness;
          gl_FragColor = vec4(gradeColor(col * (0.85 + core * 0.85 + armBoost)), clamp(alpha, 0.0, 1.0));
        }
      `}),this.dynamicGroup.add(new U.Points(m,this.nodeMat))}_buildPulseSystem(){let e=ui*zt*2;this.pulsePositions=new Float32Array(e*3),this.pulseProgress=new Float32Array(e),this.pulseTiming=new Float32Array(e*2),this.pulseColors=new Float32Array(e*3);let t=new U.BufferGeometry;t.setAttribute("position",new U.BufferAttribute(this.pulsePositions,3)),t.setAttribute("aProgress",new U.BufferAttribute(this.pulseProgress,1)),t.setAttribute("aTiming",new U.BufferAttribute(this.pulseTiming,2)),t.setAttribute("aColor",new U.BufferAttribute(this.pulseColors,3)),t.setDrawRange(0,0),this.pulseGeo=t,this.pulseMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uTime:{value:0},uMasterBrightness:this.brightnessUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,...this.armUniforms},vertexShader:`
        attribute float aProgress; attribute vec2 aTiming; attribute vec3 aColor;
        varying float vGlow; varying vec3 vColor; uniform float uTime;
        ${Wi}
        void main() {
          float head = (uTime - aTiming.x) / max(0.05, aTiming.y);
          float distBehind = head - aProgress;
          float tailLen = 0.52;
          float inTail = step(0.0, distBehind) * step(distBehind, tailLen);
          float fade = pow(max(0.0, 1.0 - distBehind / tailLen), 1.45) * inTail;
          vGlow = fade * (1.0 - smoothstep(1.0, 1.0 + tailLen, head)) * step(0.0, head);
          vColor = aColor;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(applyShellScale(position), 1.0);
        }
      `,fragmentShader:`
        varying float vGlow; varying vec3 vColor;
        uniform float uMasterBrightness;
        void main() {
          if (vGlow < 0.01) discard;
          vec3 col = mix(vColor, vec3(1.0, 1.0, 0.96), vGlow * 0.78);
          gl_FragColor = vec4(col * (1.6 + vGlow * 2.0) * uMasterBrightness, clamp(vGlow * 1.5 * uMasterBrightness, 0.0, 1.0));
        }
      `});let i=new U.LineSegments(t,this.pulseMat);i.frustumCulled=!1,i.visible=!1,this.pulseLines=i,this.rootGroup.add(i),this.sparkPositions=new Float32Array(ui*3),this.sparkColors=new Float32Array(ui*3),this.sparkAlphas=new Float32Array(ui);let n=new U.BufferGeometry;n.setAttribute("position",new U.BufferAttribute(this.sparkPositions,3)),n.setAttribute("aColor",new U.BufferAttribute(this.sparkColors,3)),n.setAttribute("aAlpha",new U.BufferAttribute(this.sparkAlphas,1)),n.setDrawRange(0,0),this.sparkGeo=n,this.sparkMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uPixelRatio:{value:1},uMasterBrightness:this.brightnessUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,...this.armUniforms},vertexShader:`
        attribute vec3 aColor; attribute float aAlpha;
        varying vec3 vColor; varying float vAlpha; uniform float uPixelRatio;
        ${Wi}
        void main() {
          if (aAlpha < 0.02) {
            vAlpha = 0.0;
            vColor = vec3(0.0);
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
          gl_PointSize = 46.0 * uPixelRatio * (10.5 / max(1.5, -mvPos.z)) * aAlpha;
          vColor = aColor; vAlpha = aAlpha;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vColor; varying float vAlpha;
        uniform float uMasterBrightness;
        void main() {
          if (vAlpha < 0.02) discard;
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float core = exp(-d2 * 12.0);
          float om = 1.0 - d;
          float halo = om * om * sqrt(om) * 0.72;
          gl_FragColor = vec4(mix(vColor, vec3(1.0, 0.99, 0.92), core) * 1.55 * uMasterBrightness, (core + halo) * vAlpha * uMasterBrightness);
        }
      `});let r=new U.Points(n,this.sparkMat);r.frustumCulled=!1,r.visible=!1,this.sparkPoints=r,this.rootGroup.add(r)}_buildCrescentMicroNodes(){let t=new Float32Array(2700),i=new Float32Array(900),n=new Float32Array(900),r=this.graph.crescents||[{theta:0,phi:Math.PI/2,arcSpan:1.5,bandHeight:.16,orient:.3}];for(let o=0;o<900;o++){let l=r[o%r.length],c=Math.random()-.5,u=(Math.random()-.5)*.85,d=Math.cos(c*Math.PI*.82),h=c*l.arcSpan,f=u*l.bandHeight*(.45+.55*d),_=Math.cos(l.orient||0),g=Math.sin(l.orient||0),m=l.theta+h*_-f*g,p=Math.max(.2,Math.min(Math.PI-.2,l.phi+h*g+f*_)),y=o%3,v=y===0?1.42+Math.random()*.42:y===1?2.98+Math.random()*.24:3.47+Math.random()*.48;t[o*3]=v*Math.sin(p)*Math.cos(m),t[o*3+1]=v*Math.cos(p),t[o*3+2]=v*Math.sin(p)*Math.sin(m),i[o]=3.2+Math.random()*5.8,n[o]=Math.random()*Math.PI*2}let a=new U.BufferGeometry;a.setAttribute("position",new U.BufferAttribute(t,3)),a.setAttribute("aSize",new U.BufferAttribute(i,1)),a.setAttribute("aPhase",new U.BufferAttribute(n,1)),this.dustMat=new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uColor:{value:new U.Color("#ffad38")},uMasterBrightness:this.brightnessUniform,uShellScales:this.shellScalesUniform,uSpeakWave:this.speakWaveUniform,...this.armUniforms},vertexShader:`
        attribute float aSize; attribute float aPhase; varying float vAlpha;
        uniform float uTime; uniform float uPixelRatio;
        ${Wi}
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
          float dist = max(1.5, -mvPos.z);
          vAlpha = (0.5 + 0.5 * sin(uTime * 1.4 + aPhase)) * clamp(1.3 - (dist - 8.0) * 0.08, 0.18, 0.62);
          gl_PointSize = aSize * uPixelRatio * (10.5 / dist);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying float vAlpha; uniform vec3 uColor; uniform float uMasterBrightness;
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          gl_FragColor = vec4(uColor * uMasterBrightness, exp(-d2 * 9.0) * vAlpha * uMasterBrightness);
        }
      `}),this.dustPoints=new U.Points(a,this.dustMat),this.dynamicGroup.add(this.dustPoints)}_getFilterContext(){let e=new Set(Ti(this.cfg.hidden_areas).map(n=>n.toLowerCase())),t=new Set(Array.isArray(this.cfg.hidden_categories)?this.cfg.hidden_categories:[]),i=new Set(Ti(this.cfg.exclude_label).map(n=>n.toLowerCase()));return{hiddenAreas:e,hiddenCats:t,excludeLabels:i}}_isNodeVisible(e,t){if(!e||e.type==="core")return!0;if(this.cfg.hide_orphan_unavailable&&e.unavailable&&!e.has_real_edge&&e.type!=="area"&&e.type!=="rib_anchor"||this.cfg.show_config_diagnostic===!1&&(e.entity_category==="config"||e.entity_category==="diagnostic")&&e.device_class!=="battery"&&!e.in_automation||t.hiddenAreas.size&&e.area&&t.hiddenAreas.has(String(e.area).toLowerCase()))return!1;if(t.excludeLabels.size&&Array.isArray(e.labels)){for(let i of e.labels)if(t.excludeLabels.has(String(i).toLowerCase()))return!1}if(t.hiddenCats.size){let i=e.domain||"",n=e.type||"";if(t.hiddenCats.has("automations")&&(n==="automation"||n==="trigger"||n==="condition"||n==="branch"||n==="action")||t.hiddenCats.has("scripts")&&(n==="script"||n==="scene")||t.hiddenCats.has("lights")&&(i==="light"||i==="switch"||i==="button")||t.hiddenCats.has("sensors")&&(i==="sensor"||i==="binary_sensor"||i==="event"||i==="weather")||t.hiddenCats.has("trackers")&&(i==="device_tracker"||i==="person"||n==="beacon")||t.hiddenCats.has("media")&&(i==="media_player"||i==="climate"||i==="camera"||i==="remote"||i==="fan"||i==="cover"))return!1}return!0}_evalNodePaletteColor(e,t,i){return t==="areas"?this.areaColorMap.get(e.area)||i.cBright:t==="shells"?Lo[e.shell]||i.cBright:t==="types"?$n[e.type]||i.cPrimary:e.type==="core"||e.type==="sun"||e.type==="device"&&e.active?i.cBright:e.type==="area"||e.type==="sensor"||e.type==="beacon"||e.type==="action"||e.type==="scene"?i.cSecondary:e.type==="device"?i.cInactiveDevice:i.cPrimary}_buildPaletteSnapshot(e,t){let i=Dt[t]||Dt.neural_gold,n=new U.Color(i.deep),r=new U.Color(i.primary),a=new U.Color(i.secondary),o=new U.Color(i.bright),l=new U.Color(i.rail),c=new U.Color(i.rung),u=n.clone().lerp(r,.4),d={cDeep:n,cPrimary:r,cSecondary:a,cBright:o,cInactiveDevice:u},h=this.graph?.nodes||[],f=new Float32Array(h.length*3);for(let y=0;y<h.length;y++){let v=this._evalNodePaletteColor(h[y],e,d);f[y*3]=v.r,f[y*3+1]=v.g,f[y*3+2]=v.b}let _=this.edgeVertCount||0,g=new Float32Array(_*3),m=this.edgeRanges||[];for(let y=0;y<m.length;y++){let{edge:v,start:x,count:P}=m[y],E=r;e==="areas"?E=this.areaColorMap.get(v.area)||a:e==="shells"?E=Lo[Math.max(v.shellFrom,v.shellTo)]||r:e==="types"?E=v.kind==="shell2_track"?$n.sensor:v.kind==="shell3_bracket"?$n.device:v.kind==="condition"||v.kind==="branch"?$n.condition:$n.automation:v.kind==="shell2_track"||v.kind==="shell3_bracket"||v.kind==="core_link"?E=a:v.kind==="shared_ref"&&(E=n);let A=x+P;for(let C=x;C<A;C++)g[C*3]=E.r,g[C*3+1]=E.g,g[C*3+2]=E.b}let p=(y,v)=>{if(!y?.userData?.areas)return null;let x=y.userData.areas,P=new Float32Array(x.length*3);for(let E=0;E<x.length;E++){let A=v;e==="areas"?A=this.areaColorMap.get(x[E])||v:e==="shells"?A=Lo[3]:e==="types"&&(A=$n.device),P[E*3]=A.r,P[E*3+1]=A.g,P[E*3+2]=A.b}return P};return{theme:i,mode:e,palColors:d,deepNode:e==="neural"?n:new U.Color("#222222"),deepEdge:e==="neural"?n:new U.Color("#1a1a1a"),coreInner:new U.Color(i.coreInner),coreOuter:new U.Color(i.coreOuter),railCol:l,dustCol:new U.Color(i.dust),nodeCols:f,edgeCols:g,railSingle:p(this.crescentSingle,l),railTwin:p(this.crescentTwin,l),railRungs:p(this.crescentRungs,c)}}_uploadStaticPaletteBuffers(){let e=this._palNormal,t=this._palAi||e;if(!e)return;this.nodeGeo&&(this.nodeGeo.attributes.aColor.array.set(e.nodeCols),this.nodeGeo.attributes.aColor.needsUpdate=!0,this.nodeGeo.attributes.aColorAi.array.set(t.nodeCols),this.nodeGeo.attributes.aColorAi.needsUpdate=!0),this.edgeGeo&&(this.edgeGeo.attributes.aColor.array.set(e.edgeCols),this.edgeGeo.attributes.aColor.needsUpdate=!0,this.edgeGeo.attributes.aColorAi.array.set(t.edgeCols),this.edgeGeo.attributes.aColorAi.needsUpdate=!0);let i=(n,r,a)=>{!n||!r||!a||(n.geometry.attributes.aColor.array.set(r),n.geometry.attributes.aColor.needsUpdate=!0,n.geometry.attributes.aColorAi.array.set(a),n.geometry.attributes.aColorAi.needsUpdate=!0)};i(this.crescentSingle,e.railSingle,t.railSingle),i(this.crescentTwin,e.railTwin,t.railTwin),i(this.crescentRungs,e.railRungs,t.railRungs)}_updateSingleNodeColor(e){let t=this.graph?.nodes?.[e];if(!t||!this.nodeGeo||!this._palNormal)return;let i=this._evalNodePaletteColor(t,this._palNormal.mode,this._palNormal.palColors),n=e*3;this._palNormal.nodeCols[n]=i.r,this._palNormal.nodeCols[n+1]=i.g,this._palNormal.nodeCols[n+2]=i.b;let r=this.nodeGeo.attributes.aColor;r.array[n]=i.r,r.array[n+1]=i.g,r.array[n+2]=i.b,r.needsUpdate=!0;let a=this._palAi||this._palNormal,o=this._evalNodePaletteColor(t,a.mode,a.palColors);this._palAi&&this._palAi!==this._palNormal&&(this._palAi.nodeCols[n]=o.r,this._palAi.nodeCols[n+1]=o.g,this._palAi.nodeCols[n+2]=o.b);let l=this.nodeGeo.attributes.aColorAi;l.array[n]=o.r,l.array[n+1]=o.g,l.array[n+2]=o.b,l.needsUpdate=!0}_applyBlendedPalette(e){let t=this._palNormal,i=this._palAi||t;if(!t)return;let n=Math.max(0,Math.min(1,e));this.themeBlendUniform.value=n,this.coreMat.uniforms.uCoreInner.value.copy(t.coreInner).lerp(i.coreInner,n),this.coreMat.uniforms.uCoreOuter.value.copy(t.coreOuter).lerp(i.coreOuter,n),this.naturalCore&&(this._tmpNatDeep.copy(t.palColors.cDeep).lerp(i.palColors.cDeep,n),this._tmpNatMid.copy(t.coreInner).lerp(i.coreInner,n),this._tmpNatEdge.copy(t.coreOuter).lerp(i.coreOuter,n),this.naturalCore.setColors(this._tmpNatDeep,this._tmpNatMid,this._tmpNatEdge)),this.coreRingMat.uniforms.uColor.value.copy(t.railCol).lerp(i.railCol,n),this.dustMat&&this.dustMat.uniforms.uColor.value.copy(t.dustCol).lerp(i.dustCol,n),this.nodeMat&&this.nodeMat.uniforms.uDeepColor.value.copy(t.deepNode).lerp(i.deepNode,n),this.edgeMat&&this.edgeMat.uniforms.uDeepColor.value.copy(t.deepEdge).lerp(i.deepEdge,n),this.crescentSingle&&this.crescentSingle.material.uniforms.uDeepColor.value.copy(t.deepEdge).lerp(i.deepEdge,n),this.crescentTwin&&this.crescentTwin.material.uniforms.uDeepColor.value.copy(t.deepEdge).lerp(i.deepEdge,n),this.crescentRungs&&this.crescentRungs.material.uniforms.uDeepColor.value.copy(t.deepEdge).lerp(i.deepEdge,n),this.hubConeMat&&this.hubConeMat.uniforms.uColor.value.copy(t.railCol).lerp(i.railCol,n),this.hubBranchMat&&this.hubBranchMat.uniforms.uColor.value.copy(t.palColors.cPrimary).lerp(i.palColors.cPrimary,n)}_getEffectivePreset(){return this.cfg.quality==="auto"?qn[this._autoTierIdx]||qn[2]:kc[this.cfg.quality]||kc.medium}_applyQualityRuntime(){let e=this._getEffectivePreset(),t=Math.min(window.devicePixelRatio||1,e.maxDpr);if(Math.abs(this.renderer.getPixelRatio()-t)>.01&&this.renderer.setPixelRatio(t),this.coreMat&&(this.coreMat.uniforms.uCoreQuality.value=e.coreQuality??1),this.naturalCore&&this.cfg.core_style==="natural"){let r=this.cfg.quality==="auto"?e.coreQuality<.5?"low":"medium":this.cfg.quality||"medium";this.naturalCore.ensureBuilt(r)}if(this.holoArcs?.setShowEdges(e.arcEdges!==!1),this.dustMat&&this.dustPoints)if(this.cfg.enable_air_quality_dust&&this._aqLevelNorm>=0){let r=e.coreQuality<.5?360:900,a=Math.round(120+(r-120)*this._aqLevelNorm);this.dustPoints.geometry.setDrawRange(0,a),this.dustPoints.visible=!0}else this.dustPoints.geometry.setDrawRange(0,e.dustCount),this.dustPoints.visible=!this.cfg.enable_air_quality_dust&&this.cfg.show_micro_dust!==!1;let i=this.cfg.outer_rail_style||"double_rungs";this.crescentSingle&&(this.crescentSingle.visible=i!=="none"),this.crescentTwin&&(this.crescentTwin.visible=i==="double_rungs"),this.crescentRungs&&(this.crescentRungs.visible=i==="double_rungs"&&e.showCrescentRungs);let n=this.cfg.show_hub_trunks!==!1;this.hubConesMesh&&(this.hubConesMesh.visible=n),this.hubBranchesMesh&&(this.hubBranchesMesh.visible=n),this.nodeMat&&(this.nodeMat.uniforms.uSizeScale.value=e.nodeSizeScale*Number(this.cfg.node_size||1.5)),this._applyViewportPointScale()}_prewarmGpu(){if(!this.renderer||!this.scene||!this.camera)return;let e=this.holoArcs?this.holoArcs.prewarm(this.cfg):[],t=[this.pulseLines,this.sparkPoints,this.timerRing?.mesh,this.shockwaveOverlay?.mesh,this.mediaHaloMesh,this.focusMesh,this.presenceOrbit?.points,...e.map(l=>l.gimbal)].filter(Boolean),i=t.map(l=>l.visible),n=this.pulseGeo?.drawRange?.count??0,r=this.sparkGeo?.drawRange?.count??0,a=this.presenceOrbit?.geo?.drawRange?.count??0,o=this.brightnessUniform.value;try{this.brightnessUniform.value=0;for(let l of t)l.visible=!0;this.pulseGeo?.setDrawRange(0,2),this.sparkGeo?.setDrawRange(0,1),this.presenceOrbit?.geo?.setDrawRange(0,1),this.renderer.compile(this.scene,this.camera),this.renderer.render(this.scene,this.camera),this.renderer.clear()}catch{}finally{this.brightnessUniform.value=o,t.forEach((l,c)=>{l.visible=i[c]}),this.pulseGeo?.setDrawRange(0,n),this.sparkGeo?.setDrawRange(0,r),this.presenceOrbit?.geo?.setDrawRange(0,a)}}updateConfig(e){let t=this.cfg?.quality,i={...us,...e},n=this._builtQuality==="low",r=(i.quality||"medium")==="low";this.cfg=i,this.cfg.quality==="auto"&&t!=="auto"&&(this._autoTierIdx=2,this._autoTierName=qn[2].name,this._autoOverBudgetSec=0,this._autoUnderBudgetSec=0),this._builtQuality!==null&&n!==r&&this.graph&&(this._disposeGroupChildren(this.dynamicGroup),this._buildDynamicGeometry());let a=this.cfg.color_theme||"neural_gold",o=this.cfg.color_mode||"neural",l=Dt[a]||Dt.neural_gold,c=this._getFilterContext(),u=!!this.cfg.transparent_background;this.renderer.setClearColor(u?0:196864,u?0:1),u&&(this.brightnessUniform.value=1,this._targetBrightness=1),this.saturationUniform.value=u?1.15:1,this.colorBoostUniform.value=u?.8:1,this.lineAlphaUniform.value=u?3.05:1,this.railAlphaUniform.value=u?2.6:1,this.nodeAlphaUniform.value=u?2.2:1,this.coreAlphaUniform.value=u?1.9:1,this.coreRingMat.uniforms.uOpacity.value=u?.85:.64,this.timerRing?.setColor(l.secondary,l.bright),this.holoArcs?.setLayout(this.cfg.sphere_layout||"compact");let d=Number(this.cfg.core_size||1.9),h=this.cfg.core_style==="natural";if(this.classicCoreMesh&&(this.classicCoreMesh.visible=!h),this.naturalCore){if(h){let p=this._getEffectivePreset(),y=this.cfg.quality==="auto"?p.coreQuality<.5?"low":"medium":this.cfg.quality||"medium";this.naturalCore.ensureBuilt(y);let v=Math.max(.5,Math.min(1.8,Number(this.cfg.natural_core_scale??1)));this.naturalCore.setScale(d*v)}this.naturalCore.group.visible=h}this.coreMat.uniforms.uScale.value=d,this.coreMat.uniforms.uLivingCore.value=this.cfg.enable_living_core!==!1?1:0,this.coreRingMat.uniforms.uScale.value=d,this.coreRingsMesh.visible=this.cfg.show_core_rings!==!1;let f=a==="butler_blue"||o!=="neural";this._winColorUniform.value.set(f?"#ffffff":"#7ee8ff"),this.focusMat&&this.focusMat.uniforms.uColor.value.set(l.focus||"#2ee6ff");let _=new Map,g=!!this.cfg.show_unavailable_red;if(this.nodeGeo){this.nodeMat.uniforms.uNodeStyle.value=b_[this.cfg.node_style]??0,this.nodeMat.uniforms.uLightMix.value=this.cfg.enable_real_light_colors!==!1?.7:0,this.nodeMat.uniforms.uLightHalo.value=.55;let p=this.nodeGeo.attributes.aVis.array,y=this.graph.nodes||[];for(let v=0;v<y.length;v++){let x=y[v],P=this._isNodeVisible(x,c);p[v]=P&&x.type!=="rib_anchor"?1:0,_.set(x.id,P),this.nodeStaticAlerts[v]=g&&x.unavailable?.92:0}this.nodeGeo.attributes.aVis.needsUpdate=!0,this.nodeGeo.attributes.aStaticAlert.needsUpdate=!0}if(this.edgeGeo){this.edgeMat.uniforms.uOpacityScale.value=Number(this.cfg.edge_opacity??1.05);let p=this.edgeGeo.attributes.aVis.array,y=this.edgeRanges||[],v=this.cfg.show_room_rails===!1;for(let x=0;x<y.length;x++){let{edge:P,start:E,count:A,areaLower:C}=y[x],w=v&&(P.kind==="shell2_track"||P.kind==="shell3_bracket"||P.kind==="radial_rib"),S=_.get(P.from)!==!1,k=_.get(P.to)!==!1,G=c.hiddenAreas.size>0&&C!==""&&c.hiddenAreas.has(C),R=!w&&S&&k&&!G?1:0;p.fill(R,E,E+A)}this.edgeGeo.attributes.aVis.needsUpdate=!0}this._applyQualityRuntime(),this._palNormal=this._buildPaletteSnapshot(o,a),this._palAi=this.cfg.enable_ai_theme?this._buildPaletteSnapshot(this.cfg.ai_color_mode||"neural",this.cfg.ai_color_theme||"butler_blue"):this._palNormal,this._uploadStaticPaletteBuffers(),this._themeBlendTarget=this.cfg.enable_ai_theme&&this._aiThemeActive?1:0,this._applyBlendedPalette(this._themeBlend);let m=new Set(Ti(this.cfg.ignored_timers));for(let p of m)this.activeTimers.delete(p)}handleLiveEvent(e){if(!(!e||!e.kind)){if(e.kind==="node_state"){let t=this.nodeIndexById.get(e.node_id);if(t===void 0)return;let i=this.graph.nodes[t];i.active=!!e.active,e.unavailable!==void 0&&(i.unavailable=!!e.unavailable,this.nodeStaticAlerts[t]=this.cfg.show_unavailable_red&&i.unavailable?.92:0,this.nodeGeo.attributes.aStaticAlert.needsUpdate=!0);let{size:n,baseE:r}=this._getNodeRestMetrics(i);if(this.nodeBaseEnergies[t]=r,this.nodeSizes[t]=n,this.nodeGeo.attributes.aSize.needsUpdate=!0,this.nodeGeo.attributes.aBaseEnergy.needsUpdate=!0,this._flareNode(e.node_id,{energy:i.active?3.2:1.6}),i.type==="device"&&this._updateSingleNodeColor(t),e.rgb!==void 0&&this.nodeGeo&&(Array.isArray(e.rgb)&&e.rgb.length===3&&i.active?(this.nodeRealColors[t*3]=e.rgb[0],this.nodeRealColors[t*3+1]=e.rgb[1],this.nodeRealColors[t*3+2]=e.rgb[2],this.nodeHasReal[t]=1):this.nodeHasReal[t]=0,this.nodeGeo.attributes.aRealColor.needsUpdate=!0,this.nodeGeo.attributes.aHasReal.needsUpdate=!0),e.pulse!==!1){let a=i.active?"core.neural_matrix":e.node_id,o=i.active?e.node_id:"core.neural_matrix",l=this._getEdgePoints(a,o);l&&this._fireEdgePulse(l,{duration:.72,color:this._colWhite})}return}if(e.kind==="timer_state"){let t=new Set(Ti(this.cfg.ignored_timers));if(!e.active||t.has(e.entity_id))this.activeTimers.delete(e.entity_id);else{let i=Math.max(1,Ic(e.duration||e.remaining||60)),n=e.finishes_at?Date.parse(e.finishes_at):Date.now()+Ic(e.remaining||i)*1e3;this.activeTimers.set(e.entity_id,{entityId:e.entity_id,durationSec:i,finishesMs:Number.isFinite(n)?n:Date.now()+i*1e3})}return}if(e.kind==="timer_finished"){let t=new Set(Ti(this.cfg.ignored_timers));this.activeTimers.delete(e.entity_id),this.cfg.enable_timers===!0&&!t.has(e.entity_id)&&(this.timerRing?.triggerFinishFlash(),this._flareNode("core.neural_matrix",{energy:3.4}));return}if(e.kind==="satellite_timers"){let t=`sat::${e.entity_id}::`,i=[];for(let o of this.activeTimers.keys())o.startsWith(t)&&i.push(o);let n=new Set,r=Array.isArray(e.timers)?e.timers:[];for(let o of r){if(!o||o.is_active===!1)continue;let l=`${t}${o.id||o.started_at||"0"}`;n.add(l);let c=Math.max(1,Number(o.total_seconds||(o.start_hours||0)*3600+(o.start_minutes||0)*60+(o.start_seconds||0)||60)),u=o.started_at?(Number(o.started_at)+c)*1e3:Date.now()+Number(o.remaining_seconds||c)*1e3;this.activeTimers.set(l,{entityId:l,durationSec:c,finishesMs:u})}let a=!1;for(let o of i)n.has(o)||(this.activeTimers.delete(o),a=!0);a&&e.last_timer_event==="finished"&&this.cfg.enable_timers===!0&&(this.timerRing?.triggerFinishFlash(),this._flareNode("core.neural_matrix",{energy:3.4}));return}if(e.kind==="power_state"){if(!e.active)this.activePowerStreams.delete(e.node_id);else{let t=this.activePowerStreams.get(e.node_id);this.activePowerStreams.set(e.node_id,{nodeId:e.node_id,watts:Number(e.watts||100),isSolar:!!e.is_solar,nextEmit:t?t.nextEmit:this.elapsed})}return}if(e.kind==="service_effect"){if(this.cfg.enable_service_effects===!1&&!e._isDemo)return;let t=String(e.effect||"shockwave").toLowerCase(),i=e.duration,n=i===0,r=n?0:Math.max(.8,Number(i??this.cfg.effect_default_duration??5)),a=y_(e.color,t==="alarm"?"#ff2b1c":"#ffaa38"),o=e.effect_id||`${t}_${Date.now()}`;this.activeServiceEffects=this.activeServiceEffects.filter(c=>c.id!==o),this.activeServiceEffects.push({id:o,effect:t,color:a,area:e.area||null,entityId:e.entity_id||null,startTime:this.elapsed,duration:r,persistent:n});let l=new U.Color(a);if(t==="sector_flash"||e.area||e.entity_id){let c=[];if(e.entity_id&&this.nodeIndexById.has(e.entity_id)&&c.push(e.entity_id),e.area){let u=String(e.area).toLowerCase();(this.graph.nodes||[]).forEach(d=>{d.area&&String(d.area).toLowerCase()===u&&c.length<18&&c.push(d.id)})}c.forEach((u,d)=>{this._schedule(d*.04,()=>{this._flareNode(u,{energy:3.4,alert:t==="alarm"?1:0});let h=this._getEdgePoints("core.neural_matrix",u);h&&this._fireEdgePulse(h,{duration:.7,color:l,sparkScale:.85})})})}else(t==="core_burst"||t==="alarm")&&this._flareNode("core.neural_matrix",{energy:3.6,alert:t==="alarm"?1:0});return}if(e.kind==="clear_effect"){for(let t of this.activeServiceEffects)(!e.effect_id||t.id===e.effect_id)&&t.fadeOutStart===void 0&&(t.fadeOutStart=this.elapsed);return}if(e.kind==="traffic_state"){if(!e.active)this.activeTrafficStreams.delete(e.node_id);else{let t=this.activeTrafficStreams.get(e.node_id);this.activeTrafficStreams.set(e.node_id,{nodeId:e.node_id,direction:e.direction||"download",rateKbs:Number(e.rate_kbs||50),nextEmit:t?t.nextEmit:this.elapsed})}return}if(e.kind==="pulse"){let t=e.style==="ai"?this._colAi:e.style==="abort"?this._colAbort:this._colWhite;this._flareNode(e.from,{energy:2.8,ai:e.style==="ai"?.9:0});let i=this._getEdgePoints(e.from,e.to);i&&this._fireEdgePulse(i,{duration:.72,color:t}),this._schedule(.65/Math.max(.3,this.cfg.pulse_speed),()=>{this._flareNode(e.to,{energy:2.8,ai:e.style==="ai"?.9:0})});return}if(e.kind==="trace"&&Array.isArray(e.chain)&&e.chain.length>=1){let t=Math.max(.3,this.cfg.pulse_speed),i=.62,n=this._colAbort,r=this._colWhiteGold;this._flareNode(e.chain[0],{energy:2.8});let a=0;for(let c=0;c<e.chain.length-1;c++){let u=e.chain[c],d=e.chain[c+1],h=c===e.chain.length-2&&!(e.targets&&e.targets.length),f=this._getEdgePoints(u,d);this._schedule(a,()=>{f&&this._fireEdgePulse(f,{duration:i,color:h&&e.aborted?n:r})}),a+=i/t*.82,this._schedule(a,()=>{this._flareNode(d,{energy:h?3.2:2.4,alert:h&&e.aborted?1:0})})}let o=e.chain[e.chain.length-1];(Array.isArray(e.targets)?e.targets:[]).forEach((c,u)=>{let d=this._getEdgePoints(o,c);this._schedule(a+u*.08,()=>{d&&this._fireEdgePulse(d,{duration:i*1.1,color:r})}),this._schedule(a+u*.08+i/t*.95,()=>{this._flareNode(c,{energy:3.4})})});return}if(e.kind==="ai_cycle"){if(this._satelliteActive)return;let t=Array.isArray(e.exposed_nodes)&&e.exposed_nodes.length>0?e.exposed_nodes:(this.graph.nodes||[]).filter(i=>i.exposed_to_assist).slice(0,20).map(i=>i.id);this.aiState="thinking",this.aiTargetIntensity=1,this._syncAiVisualMode("thinking"),this.shellAnimator.triggerCycle(),t.forEach((i,n)=>{this._schedule(n/Math.max(1,t.length)*.55,()=>{this._flareNode(i,{energy:2.2,ai:.95});let r=this._getEdgePoints(i,"core.neural_matrix");r&&this._fireEdgePulse(r,{duration:.72,color:this._colAi,sparkScale:.75})})}),this._schedule(2.4,()=>{this._satelliteActive||(this.aiState="responding",this.aiTargetIntensity=.78,this._syncAiVisualMode("responding"))}),this._schedule(5.4,()=>{this._satelliteActive||(this.aiState="idle",this.aiTargetIntensity=0,this._syncAiVisualMode("idle"))});return}if(e.kind==="ai_state"){this._satRespondDelayTimer&&(clearTimeout(this._satRespondDelayTimer),this._satRespondDelayTimer=null);let t=e.state||"idle";this._satelliteActive=t!=="idle";let i=Math.max(0,Number(this.cfg.satellite_speech_delay)||0);if(t==="responding"&&i>=.05){this._satRespondDelayTimer=setTimeout(()=>{this._satRespondDelayTimer=null,this._satelliteActive&&(this.aiState="responding",this.shellAnimator.setAiPhase("listening",{audioReactive:!1,skipWake:!0}),this.aiTargetIntensity=.82,this._syncAiVisualMode("responding"))},Math.round(i*1e3));return}if(this.aiState=t,this.aiState==="responding"?this.shellAnimator.setAiPhase("listening",{audioReactive:!1,skipWake:!0}):this.shellAnimator.setAiPhase(this.aiState,{audioReactive:!1}),this.aiTargetIntensity=this.aiState==="thinking"?1:this.aiState==="responding"?.82:this.aiState==="listening"?.62:0,this._syncAiVisualMode(this.aiState),this.aiState==="listening"&&this.cfg.enable_satellite_origin!==!1&&e.satellite_area_node){let n=e.satellite_area_node;this._flareNode(n,{energy:3.4,ai:1});let r=this._getEdgePoints(n,"core.neural_matrix");r&&this._fireEdgePulse(r,{duration:.55,color:this._colAi,sparkScale:1.15})}this.aiState==="thinking"&&Array.isArray(e.exposed_nodes)&&e.exposed_nodes.forEach((n,r)=>{this._schedule(r/Math.max(1,e.exposed_nodes.length)*.45,()=>{this._flareNode(n,{energy:1.5,ai:.9});let a=this._getEdgePoints(n,"core.neural_matrix");a&&this._fireEdgePulse(a,{duration:.55,color:this._colAi})})})}}}_syncAiVisualMode(e){let t=e!=="idle"&&e!=="error";this._aiThemeActive=t,this._themeBlendTarget=this.cfg.enable_ai_theme&&t?1:0,typeof this._onAiStateChange=="function"&&this._onAiStateChange(e)}setDirectAiPhase(e,{audioReactive:t=!1,skipWake:i=!1}={}){e==="speaking"?(this.aiState="responding",this.aiTargetIntensity=.85,this.shellAnimator.setAiPhase("listening",{audioReactive:t,skipWake:!0}),this._syncAiVisualMode("speaking")):e==="listening"?(this.aiState="listening",this.aiTargetIntensity=.65,this.shellAnimator.setAiPhase("listening",{audioReactive:t,skipWake:i}),this._syncAiVisualMode("listening")):e==="working"?(this.aiState="thinking",this.aiTargetIntensity=1,this.shellAnimator.setAiPhase("working",{audioReactive:!1}),this._syncAiVisualMode("working")):e==="error"?(this.aiState="idle",this.aiTargetIntensity=0,this.shellAnimator.setAiPhase("idle",{audioReactive:!1}),this._flareNode("core.neural_matrix",{energy:2.8,alert:1}),this._syncAiVisualMode("idle")):(this.aiState="idle",this.aiTargetIntensity=0,this.shellAnimator.setAiPhase("idle",{audioReactive:!1}),this._syncAiVisualMode("idle"))}setLiveAudioLevel(e){this.shellAnimator.setAudioLevel(e)}triggerAssistDataPull(){let t=this._getEffectivePreset().assistPulses||16,i=(this.graph?.nodes||[]).filter(n=>n.exposed_to_assist).slice(0,t).map(n=>n.id);i.forEach((n,r)=>{this._schedule(r/Math.max(1,i.length)*.5,()=>{this._flareNode(n,{energy:2.2,ai:.95});let a=this._getEdgePoints(n,"core.neural_matrix");a&&this._fireEdgePulse(a,{duration:.68,color:this._colAi,sparkScale:.72})})})}_schedule(e,t){this.scheduledCallbacks.push({at:this.elapsed+e,fn:t})}_getEdgePoints(e,t){let i=this.edgesByPair.get(`${e}->${t}`);if(i)return i.points;let n=this.nodeIndexById.get(e),r=this.nodeIndexById.get(t);return n===void 0||r===void 0?null:[this.graph.nodes[n].pos,this.graph.nodes[r].pos]}_flareNode(e,{energy:t=1.9,alert:i=0,ai:n=0}={}){let r=this.nodeIndexById.get(e);if(r===void 0||!this.nodeFlares)return;let a=r*4,o=Math.max(0,this.elapsed-this.nodeFlares[a+1]),l=this.nodeBaseEnergies[r]+(this.nodeFlares[a]>.001?this.nodeFlares[a]*Math.exp(-o*2.4):0),c=this.nodeFlares[a+2]>.001?this.nodeFlares[a+2]*Math.exp(-o*1.6):0,u=this.nodeFlares[a+3]>.001?this.nodeFlares[a+3]*Math.exp(-o*1.9):0;this.nodeFlares[a]=Math.max(0,Math.max(l,t)-this.nodeBaseEnergies[r]),this.nodeFlares[a+1]=this.elapsed,this.nodeFlares[a+2]=Math.max(c,n),this.nodeFlares[a+3]=Math.max(u,Math.max(0,i-this.nodeStaticAlerts[r])),r<this._flareDirtyMin&&(this._flareDirtyMin=r),r>this._flareDirtyMax&&(this._flareDirtyMax=r)}_resamplePolylineInto(e,t,i){if(!e||e.length<2)return!1;let n=e.length;this._tmpCumLen.length<n&&(this._tmpCumLen=new Float32Array(n+32));let r=this._tmpCumLen;r[0]=0;let a=0;for(let l=1;l<n;l++){let c=e[l-1],u=e[l];a+=Math.hypot(u[0]-c[0],u[1]-c[1],u[2]-c[2]),r[l]=a}if(a<1e-5)return!1;let o=0;for(let l=0;l<=t;l++){let c=l/t*a;for(;o<n-2&&r[o+1]<c;)o++;let u=(c-r[o])/Math.max(1e-6,r[o+1]-r[o]),d=e[o],h=e[o+1],f=l*3;i[f]=d[0]+(h[0]-d[0])*u,i[f+1]=d[1]+(h[1]-d[1])*u,i[f+2]=d[2]+(h[2]-d[2])*u}return!0}_fireEdgePulse(e,{duration:t=.48,color:i=null,sparkScale:n=1}={}){let r=-1,a=0,o=1/0;for(let _=0;_<ui;_++){let g=this.pulseSlots[_];if(!g.active){r=_;break}g.startTime<o&&(o=g.startTime,a=_)}r<0&&(r=a);let l=this.pulseSlots[r];if(!this._resamplePolylineInto(e,zt,l.points))return;let c=Dt[this.cfg.color_theme]||Dt.neural_gold,u=i||this._tmpColor.set(c.pulse),d=t/Math.max(.3,this.cfg.pulse_speed||2.2);l.active||this.activePulseCount++,l.active=!0,l.startTime=this.elapsed,l.duration=d,l.color.copy(u),l.sparkScale=n,r>this._maxActivePulseSlot&&(this._maxActivePulseSlot=r),this.pulseLines&&(this.pulseLines.visible=!0),this.sparkPoints&&(this.sparkPoints.visible=!0);let h=l.points,f=r*zt*2;for(let _=0;_<zt;_++){let g=_*3,m=(_+1)*3,p=f+_*2,y=p+1;this.pulsePositions[p*3]=h[g],this.pulsePositions[p*3+1]=h[g+1],this.pulsePositions[p*3+2]=h[g+2],this.pulsePositions[y*3]=h[m],this.pulsePositions[y*3+1]=h[m+1],this.pulsePositions[y*3+2]=h[m+2],this.pulseProgress[p]=_/zt,this.pulseProgress[y]=(_+1)/zt,this.pulseTiming[p*2]=this.elapsed,this.pulseTiming[p*2+1]=d,this.pulseTiming[y*2]=this.elapsed,this.pulseTiming[y*2+1]=d,this.pulseColors[p*3]=u.r,this.pulseColors[p*3+1]=u.g,this.pulseColors[p*3+2]=u.b,this.pulseColors[y*3]=u.r,this.pulseColors[y*3+1]=u.g,this.pulseColors[y*3+2]=u.b}this._pulsesDirty=!0,r<this._pulseDirtyMinSlot&&(this._pulseDirtyMinSlot=r),r>this._pulseDirtyMaxSlot&&(this._pulseDirtyMaxSlot=r)}syncInitialStatesFromHass(e){if(!e||!this.graph?.nodes||!this.nodeGeo)return;let t=this.graph.nodes,i=!1;for(let n=0;n<t.length;n++){let r=t[n],a=r.entity_id;if(!a||r.id!==a)continue;let o=e[a];if(!o)continue;let l=String(o.state||"").toLowerCase(),c=l==="unavailable",d=r.entity_category==="config"||r.entity_category==="diagnostic"||r.domain==="select"||r.domain==="number",h=!c&&!d&&Ar.has(l);r.active=h,r.unavailable=c;let{size:f,baseE:_}=this._getNodeRestMetrics(r);if(this.nodeSizes[n]=f,this.nodeBaseEnergies[n]=_,r.domain==="light"){let g=o.attributes||{},m=!1;if(h&&Array.isArray(g.rgb_color)&&g.rgb_color.length===3)this.nodeRealColors[n*3]=Math.max(0,Math.min(1,Number(g.rgb_color[0])/255)),this.nodeRealColors[n*3+1]=Math.max(0,Math.min(1,Number(g.rgb_color[1])/255)),this.nodeRealColors[n*3+2]=Math.max(0,Math.min(1,Number(g.rgb_color[2])/255)),m=!0;else if(h&&g.color_temp_kelvin!=null){let y=(Math.max(1800,Math.min(6500,Number(g.color_temp_kelvin)||3e3))-1800)/4700;this.nodeRealColors[n*3]=1-Math.max(0,(y-.65)*.25),this.nodeRealColors[n*3+1]=.52+.46*Math.min(1,y*1.2),this.nodeRealColors[n*3+2]=.16+.84*Math.pow(y,1.15),m=!0}this.nodeHasReal[n]=m?1:0}i=!0}i&&(this.nodeGeo.attributes.aSize.needsUpdate=!0,this.nodeGeo.attributes.aBaseEnergy.needsUpdate=!0,this.nodeGeo.attributes.aRealColor.needsUpdate=!0,this.nodeGeo.attributes.aHasReal.needsUpdate=!0,this.updateConfig(this.cfg))}syncEnvironmentalStates(e){let t=e?.states;if(!t||!this.graph)return;if(!this._envMediaEids){this._envMediaEids=[],this._envWindowEids=[],this._envBatteryEids=[];for(let u in t){let h=t[u]?.attributes?.device_class||"";u.startsWith("media_player.")?this._envMediaEids.push(u):u.startsWith("binary_sensor.")&&(h==="window"||h==="door"||h==="garage_door"||h==="opening")?this._envWindowEids.push(u):(u.startsWith("sensor.")||u.startsWith("binary_sensor."))&&h==="battery"&&this._envBatteryEids.push(u)}}let i=!1,n="";if(this.cfg.enable_music_rhythm!==!1){let u=new Set(Ti(this.cfg.ignored_media_players));for(let d=0;d<this._envMediaEids.length;d++){let h=this._envMediaEids[d];if(u.has(h))continue;let f=t[h];if(f&&String(f.state||"").toLowerCase()==="playing"){i=!0;let _=this.nodeIndexById.get(h);_!==void 0&&(n=this.graph.nodes[_]?.area||"");break}}}if(this._musicPlaying=i,this._musicArea=n,this.cfg.enable_cpu_heartbeat!==!1&&!i){let u=String(this.cfg.cpu_entity||"").trim(),d=u||this._autoCpuEid;if((!d||!t[d])&&(d="",!u))for(let h in t){if(!h.startsWith("sensor."))continue;let f=h.toLowerCase();if((f.includes("processor_use")||f.includes("cpu_percent")||f.includes("cpu_use")||f.includes("cpu_load"))&&Number.isFinite(parseFloat(t[h]?.state))){d=h,this._autoCpuEid=h;break}}if(d&&t[d]){let h=parseFloat(t[d].state);Number.isFinite(h)&&(this._cpuLoadNorm=Math.max(0,Math.min(1,h/100)))}}let r=new Set,a=new Set;if(this.cfg.enable_open_windows!==!1)for(let u=0;u<this._envWindowEids.length;u++){let d=this._envWindowEids[u],h=String(t[d]?.state||"").toLowerCase();if(h==="on"||h==="open"){a.add(d);let f=this.nodeIndexById.get(d);if(f!==void 0){let _=this.graph.nodes[f]?.area;_&&_!=="Core"&&r.add(_)}}}let o=`${Array.from(r).sort().join("|")}::${Array.from(a).sort().join("|")}`;if(o!==this._lastWinSig){if(this._lastWinSig=o,this.nodeGeo&&this.nodeWinFlags){let d=this.graph.nodes||[];for(let h=0;h<d.length;h++){let f=d[h];this.nodeWinFlags[h]=a.has(f.id)||r.has(f.area)&&f.shell===3?1:0}this.nodeGeo.attributes.aWin.needsUpdate=!0}let u=d=>{if(!d?.userData?.areas||!d.geometry?.attributes?.aWin)return;let h=d.userData.areas,f=d.geometry.attributes.aWin.array;for(let _=0;_<h.length;_++)f[_]=r.has(h[_])?1:0;d.geometry.attributes.aWin.needsUpdate=!0};u(this.crescentSingle),u(this.crescentTwin),u(this.crescentRungs)}let l=new Set;if(this.cfg.enable_low_battery!==!1){let u=Math.max(1,Math.min(50,Number(this.cfg.low_battery_threshold??15))),d=new Set(Ti(this.cfg.ignored_battery_entities));for(let h=0;h<this._envBatteryEids.length;h++){let f=this._envBatteryEids[h];if(d.has(f))continue;let _=t[f];if(_)if(f.startsWith("binary_sensor."))String(_.state||"").toLowerCase()==="on"&&l.add(f);else{let g=parseFloat(_.state);Number.isFinite(g)&&g>=0&&g<=u&&l.add(f)}}}let c=Array.from(l).sort().join("|");if(c!==this._lastBatSig&&this.nodeGeo&&this.nodeBatFlags){this._lastBatSig=c;let u=this.graph.nodes||[];for(let d=0;d<u.length;d++)this.nodeBatFlags[d]=l.has(u[d].id)?1:0;this.nodeGeo.attributes.aBat.needsUpdate=!0}if(this.cfg.enable_air_quality_dust&&this.dustMat&&this.dustPoints){let u=Ti(this.cfg.air_quality_entity),d=-1;for(let g=0;g<u.length;g++){let m=u[g],p=t[m];if(!p)continue;let y=parseFloat(p.state);if(!Number.isFinite(y))continue;let v=String(p.attributes?.unit_of_measurement||"").toLowerCase(),x=m.toLowerCase(),P;v==="%"?P=y/100:x.includes("pollen")?P=y/3:v.includes("\xB5g")||v.includes("ug")?P=y/75:P=y/150,P=Math.max(0,Math.min(1,P)),P>d&&(d=P)}let h=d>=0?d:.25;this._aqLevelNorm=h;let f=Math.round(140+760*h);this.dustPoints.geometry.setDrawRange(0,f),this.dustPoints.visible=!0;let _=Dt[this.cfg.color_theme]||Dt.neural_gold;this._colAqTmp.copy(this._colAqGood).lerp(this._colAqBad,h),this.dustMat.uniforms.uColor.value.set(_.dust).lerp(this._colAqTmp,.7)}else this._aqLevelNorm=-1}_triggerSynapseCascade(){if(!this.logicSeedIds.length)return;let e=this.logicSeedIds[Math.floor(Math.random()*this.logicSeedIds.length)];this.nodeIndexById.get(e)!==void 0&&this._flareNode(e,{energy:1.45});let i=(this.nodeAdjacency.get(e)||[]).slice(0,3);for(let n=0;n<i.length;n++){let r=i[n],a=this._getEdgePoints(e,r);a&&this._fireEdgePulse(a,{duration:.4,color:this._colWhiteGold,sparkScale:.35}),this._flareNode(r,{energy:1.55})}}_applyViewportPointScale(){let e=this._getEffectivePreset(),t=Math.min(window.devicePixelRatio||1,e.maxDpr),i=this.container?.clientWidth||520,n=this.container?.clientHeight||520,r=Math.max(.08,Math.min(1,Math.min(i,n)/520)),a=t*r;this.nodeMat&&(this.nodeMat.uniforms.uPixelRatio.value=a,this.nodeMat.uniforms.uMaxPointSize.value=(e.maxPointSize||54)*r),this.sparkMat&&(this.sparkMat.uniforms.uPixelRatio.value=a),this.dustMat&&(this.dustMat.uniforms.uPixelRatio.value=a),this.presenceOrbit?.setPixelRatio(a);let o=!!this.cfg.transparent_background,l=r<.85?Math.max(.28,Math.pow(r/.85,.58)):1;this.lineAlphaUniform.value=(o?3.05:1)*l,this.railAlphaUniform.value=(o?2.6:1)*l}_bindEvents(){this._onResize=()=>{let e=this.container.clientWidth||10,t=this.container.clientHeight||10;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this._applyViewportPointScale()},this._resizeObserver=new ResizeObserver(this._onResize),this._resizeObserver.observe(this.container),typeof IntersectionObserver<"u"&&(this._intersectionObserver=new IntersectionObserver(e=>{for(let t of e)this._inViewport=t.isIntersecting;this._inViewport&&(this.lastFrameTime=performance.now())},{threshold:.01}),this._intersectionObserver.observe(this.container)),this._onVisibilityChange=()=>{this._docHidden=!!document.hidden,this._docHidden||(this.lastFrameTime=performance.now())},document.addEventListener("visibilitychange",this._onVisibilityChange),this.controls.addEventListener("start",()=>{this.isInteracting=!0}),this.controls.addEventListener("end",()=>{this.isInteracting=!1,this.lastInteractionTime=this.elapsed})}setPowerSave({paused:e=!1,fpsOverride:t=0,brightness:i=1}={}){let n=this._paused,r=this._fpsOverride;this._paused=!!e,this._fpsOverride=Number(t||0),this._targetBrightness=Math.max(0,Math.min(1,Number(i??1))),(n&&!this._paused||r>0&&this._fpsOverride===0)&&(this.lastFrameTime=performance.now(),this._nextFrameDueMs=0)}_updateAutoQuality(e,t,i,n){if(this.cfg.quality!=="auto"||this._fpsOverride>0||e<=0||e>250)return;let r=1e3/Math.max(15,i);if(this._autoSmoothDeltaMs+=(e-this._autoSmoothDeltaMs)*.12,this._autoSmoothExecMs+=(t-this._autoSmoothExecMs)*.15,!(this.elapsed<this._autoCooldownUntil))if(this._autoSmoothDeltaMs>r*1.26)this._autoOverBudgetSec+=n,this._autoUnderBudgetSec=0,this._autoOverBudgetSec>=1.4&&this._autoTierIdx>0&&(this._autoTierIdx--,this._autoTierName=qn[this._autoTierIdx].name,this._autoOverBudgetSec=0,this._autoCooldownUntil=this.elapsed+2.2,this._applyQualityRuntime());else if(!this.isInteracting&&this._autoSmoothDeltaMs<=r*1.05&&this._autoSmoothExecMs<r*.35){this._autoOverBudgetSec=Math.max(0,this._autoOverBudgetSec-n*.5);let a=this._autoSmoothExecMs<2.2?3:2;this._autoTierIdx<a&&(this._autoUnderBudgetSec+=n,this._autoUnderBudgetSec>=5&&(this._autoTierIdx++,this._autoTierName=qn[this._autoTierIdx].name,this._autoUnderBudgetSec=0,this._autoCooldownUntil=this.elapsed+3,this._applyQualityRuntime()))}else this._autoOverBudgetSec=Math.max(0,this._autoOverBudgetSec-n*.5),this._autoUnderBudgetSec=Math.max(0,this._autoUnderBudgetSec-n*.5)}_animate(e){if(this.rafId=requestAnimationFrame(this._animate),this._paused||this._docHidden||!this._inViewport)return;let t=this._getEffectivePreset(),i=Number(this.cfg.fps_limit)||0,n=i>0?i:t.fpsCap,r=this._fpsOverride>0?Math.min(n,this._fpsOverride):n;if(r>0&&r<142){let I=1e3/r,V=Math.min(4,I*.14);if(this._nextFrameDueMs>0&&e<this._nextFrameDueMs-V)return;this._nextFrameDueMs<=0||e-this._nextFrameDueMs>I?this._nextFrameDueMs=e+I:this._nextFrameDueMs+=I}else this._nextFrameDueMs=0;let a=performance.now(),o=this.lastFrameTime>0?e-this.lastFrameTime:1e3/r,l=Math.min(.05,Math.max(.001,o/1e3));if(this.lastFrameTime=e,this.elapsed+=l,this._renderedFrames++,!this.cfg.transparent_background){let I=this._targetBrightness-this.brightnessUniform.value;Math.abs(I)>.002?this.brightnessUniform.value+=I*(1-Math.exp(-5*l)):this.brightnessUniform.value=this._targetBrightness}for(let I=this.scheduledCallbacks.length-1;I>=0;I--)if(this.scheduledCallbacks[I].at<=this.elapsed){let V=this.scheduledCallbacks[I].fn;this.scheduledCallbacks.splice(I,1),V()}for(let I of this.activeTrafficStreams.values()){if(this.elapsed<I.nextEmit)continue;let V=Math.max(.55,1.55-Math.min(1,Math.log10(Math.max(10,I.rateKbs)/30)/2.2)*1);I.nextEmit=this.elapsed+V;let N=this.graph.router_traffic_paths&&this.graph.router_traffic_paths[I.nodeId]||[I.nodeId,"core.neural_matrix"],K=I.direction==="upload"?[...N].reverse():N,ne=I.direction==="download"?this._colDownload:this._colUpload,te=Math.max(.4,this.cfg.pulse_speed||2.2),le=.72,Te=0;for(let X=0;X<K.length-1;X++){let ee=this._getEdgePoints(K[X],K[X+1]);ee&&(this._schedule(Te,()=>{this._fireEdgePulse(ee,{duration:le,color:ne,sparkScale:.26})}),Te+=le/te*.85)}}if(this.cfg.enable_power_flow||this.activePowerStreams.has("__demo_power__"))for(let I of this.activePowerStreams.values()){if(this.elapsed<I.nextEmit)continue;let V=Math.max(.55,1.5-Math.min(1,Math.abs(I.watts)/2500)*.9);I.nextEmit=this.elapsed+V;let N=this.graph.power_paths&&this.graph.power_paths[I.nodeId]||[I.nodeId,"core.neural_matrix"],K=I.isSolar?N:[...N].reverse(),ne=I.isSolar?this._colSolar:this._colPower,te=Math.max(.4,this.cfg.pulse_speed||2.2),le=.78,Te=0;for(let X=0;X<K.length-1;X++){let ee=this._getEdgePoints(K[X],K[X+1]);ee&&(this._schedule(Te,()=>{this._fireEdgePulse(ee,{duration:le,color:ne,sparkScale:.34})}),Te+=le/te*.85)}}let c=!1;for(let I=this.activeServiceEffects.length-1;I>=0;I--){let V=this.activeServiceEffects[I],N=this.elapsed-V.startTime;if(V.fadeOutStart!==void 0){if(this.elapsed-V.fadeOutStart>=.78){this.activeServiceEffects.splice(I,1);continue}}else if(!V.persistent&&N>=V.duration){this.activeServiceEffects.splice(I,1);continue}V.effect==="ripple"&&(c=!0)}if(Math.abs(this._themeBlend-this._themeBlendTarget)>.002){let I=this._themeBlendTarget>this._themeBlend?11.5:3.2;this._themeBlend+=(this._themeBlendTarget-this._themeBlend)*(1-Math.exp(-I*l)),Math.abs(this._themeBlend-this._themeBlendTarget)<=.004&&(this._themeBlend=this._themeBlendTarget),this._applyBlendedPalette(this._themeBlend)}let u=Number(this.cfg.rotation_speed??.45),d=this.elapsed-this.lastInteractionTime,h=this.isInteracting?0:Math.min(1,Math.max(0,(d-2.5)/2));this.rootGroup.rotation.y+=l*.042*u*h,this.rootGroup.rotation.x=Math.sin(this.elapsed*.06*Math.max(.2,u))*.14,this.rootGroup.rotation.z=Math.cos(this.elapsed*.045*Math.max(.2,u))*.06,this.shellDriftUniform.value.set(0,0,0);let f=0;if(this.cfg.enable_music_rhythm!==!1&&this._musicPlaying){let V=this.elapsed*1.2%1;f=(Math.exp(-V*7.5)*.78+(.5+.5*Math.sin(this.elapsed*1.2*Math.PI*.5))*.22)*.2}let _=this.cfg.music_rhythm_mode||"waves",g=_==="core"||_==="both"?f:0,m=_==="waves"||_==="both"?f:0,p=0;if(this.cfg.enable_cpu_heartbeat!==!1&&!this._musicPlaying){let I=.3+1.5*this._cpuLoadNorm,V=this.elapsed*I%1,N=Math.exp(-Math.pow((V-.12)/.055,2)),K=Math.exp(-Math.pow((V-.28)/.075,2))*.65;p=(N+K)*.08}this.cfg.enable_synapse_cascades&&(this.aiState==="thinking"||this.aiState==="processing")&&this.elapsed>=this._nextCascadeAt&&(this._triggerSynapseCascade(),this._nextCascadeAt=this.elapsed+.15);let v=Number(this.cfg.core_size||1.9)*(1+p*.16+g*.1);this.coreRingsMesh&&this.coreRingsMesh.visible&&(this._ringEulerA.y+=l*(.25+this.aiIntensity*.7+g*.9),this._ringEulerB.x-=l*(.18+this.aiIntensity*.5+g*.6),this._ringEulerC.z+=l*(.14+this.aiIntensity*.4+g*.5),this.coreRingMat.uniforms.uScale.value=v,this.coreRingMat.uniforms.uRingQ0.value.setFromEuler(this._ringEulerA),this.coreRingMat.uniforms.uRingQ1.value.setFromEuler(this._ringEulerB),this.coreRingMat.uniforms.uRingQ2.value.setFromEuler(this._ringEulerC)),this.mediaHaloMesh&&(this.mediaHaloMesh.visible=!1),this._timeUniform.value=this.elapsed,this.aiIntensity+=(this.aiTargetIntensity-this.aiIntensity)*Math.min(1,l*3.5);let x=this.shellAnimator.update(l,this.cfg.enable_idle_breathing!==!1);this.shellScalesUniform.value.set(x[0],x[1],x[2]);let P=x_[this.cfg.sphere_layout==="expanded"?"expanded":"compact"];this.shellAnimator.setBounceScale(this.cfg.speech_bounce_scale??P.bounce);let E=Math.max(.002,Math.min(.06,Number(this.cfg.speech_wave_amplitude??P.amplitude))),A=0;if(this.aiState==="responding"&&this.cfg.enable_speech_waves!==!1)if(this.shellAnimator.audioReactive)this.shellAnimator.setSimulatedVoice(!1),A=E*(this.shellAnimator.smoothedAudio*1.25);else{let I=.5+.5*Math.sin(this.elapsed*1.4+Math.sin(this.elapsed*.55)),V=Math.max(0,Math.sin(this.elapsed*8.4)*.62+Math.sin(this.elapsed*14.1)*.38),N=I>.22?Math.min(1,.25+Math.pow(V,1.15)*.9*I):.04;this.shellAnimator.setSimulatedVoice(!0),this.shellAnimator.setAudioLevel(N),A=E*(N*1.25)}else this.shellAnimator.setSimulatedVoice(!1);m>.005&&(A=Math.max(A,.02*Math.min(1.25,.35+m*5.2))),c&&(A=Math.max(A,.026));let C=A>this.speakWaveStrength?22:9;this.speakWaveStrength+=(A-this.speakWaveStrength)*(1-Math.exp(-C*l));let w=Math.max(1,Number(this.cfg.speech_wave_speed??P.speed)),S=Math.max(2,Number(this.cfg.speech_wave_frequency??P.frequency));this.speakWavePhase+=l*w,this.speakWaveUniform.value.set(this.speakWaveStrength,this.speakWavePhase,S);let k=this.aiState==="responding"&&this.cfg.enable_arm_waves!==!1||m>.005;k&&(this._wasResponding||(this._nextArmWaveAt=this.elapsed+.15+Math.random()*.35),this.elapsed>=this._nextArmWaveAt&&(this._triggerArmWave(),this._nextArmWaveAt=this.elapsed+Math.max(.25,1.8*(.55+Math.random()*.95)))),this._wasResponding=k;let G=!1;for(let I=0;I<3;I++){let V=this.armWaveSlots[I],N=this.armUniforms[`uArm${I}`].value;V.active?(V.head+=3.7*l,V.head>4.45+.46*1.65?(V.active=!1,V.head=-10,N.set(1,0,0,-10)):(N.set(V.dir[0],V.dir[1],V.dir[2],V.head),G=!0)):N.w>-5&&N.set(1,0,0,-10)}this.armUniforms.uAnyArmActive.value=G?1:0,G&&(this.armUniforms.uArmTime.value=this.elapsed);let R=!1,L=1;if(this.cfg.enable_timers===!0&&this.activeTimers.size>0){let I=Date.now(),V=1/0;for(let[N,K]of this.activeTimers.entries()){let ne=K.finishesMs-I;if(ne<=0){this.activeTimers.delete(N),this.timerRing?.triggerFinishFlash();continue}ne<V&&(V=ne,R=!0,L=Math.max(0,Math.min(1,ne/1e3/Math.max(1,K.durationSec))))}}if(this.timerRing?.update(l,R,L,this.camera.quaternion,this.rootGroup.quaternion,this._invQ),this.shockwaveOverlay?.update(this.activeServiceEffects,this.elapsed,this.camera.quaternion,this.rootGroup.quaternion,this._invQ),this.presenceOrbit?.update(l),this.holoArcs){let I=Dt[this.cfg.color_theme]||Dt.neural_gold;if(this._arcBaseCol.set(I.primary),this._arcBrightCol.set(I.bright),this.cfg.enable_ai_theme&&this._themeBlend>.005){let V=Dt[this.cfg.ai_color_theme]||Dt.butler_blue;this._arcAiBaseCol.set(V.primary),this._arcAiBrightCol.set(V.bright),this._arcBaseCol.lerp(this._arcAiBaseCol,this._themeBlend),this._arcBrightCol.lerp(this._arcAiBrightCol,this._themeBlend)}this.holoArcs.update(l,this.elapsed,this.cfg,this.aiState,this._arcBaseCol,this._arcBrightCol,this.rootGroup.quaternion)}if(this.focusMesh&&this.focusMesh.visible&&this.selectedNode?.pos){let I=Lc(this.selectedNode.pos,x);this.focusMesh.position.set(I[0],I[1],I[2]),this._invQ.copy(this.rootGroup.quaternion).invert(),this.focusMesh.quaternion.copy(this._invQ).multiply(this.camera.quaternion),this.focusMat.uniforms.uTime.value=this.elapsed}if(this.coreMat.uniforms.uTime.value=this.elapsed,this.coreMat.uniforms.uAiIntensity.value=this.aiIntensity,this.coreMat.uniforms.uRespondWave.value=this.aiState==="responding"?.9:0,this.coreMat.uniforms.uCorePulse.value=p,this.coreMat.uniforms.uMusicBoost.value=g,this.naturalCore&&this.naturalCore.group.visible&&this.naturalCore.update(l,this.elapsed,{aiState:this.aiState,audioLevel:this.shellAnimator.smoothedAudio||0,cpuPulse:p,musicBeat:g>0?g:m>0?m*.55:0,hasRippleEffect:c,idleBreathing:this.cfg.enable_idle_breathing!==!1,coreQuality:this.coreMat.uniforms.uCoreQuality.value}),this.nodeGeo){if(this._flareDirtyMin<=this._flareDirtyMax){let I=this.nodeGeo.attributes.aFlare;I.clearUpdateRanges(),I.addUpdateRange(this._flareDirtyMin*4,(this._flareDirtyMax-this._flareDirtyMin+1)*4),I.needsUpdate=!0,this._flareDirtyMin=1/0,this._flareDirtyMax=-1}this.nodeMat.uniforms.uTime.value=this.elapsed}if(this._pulsesDirty){this._pulsesDirty=!1;let I=this._pulseDirtyMinSlot*zt*2,V=(this._pulseDirtyMaxSlot-this._pulseDirtyMinSlot+1)*zt*2;if(this._pulseDirtyMinSlot=ui,this._pulseDirtyMaxSlot=-1,V>0){let N=this.pulseGeo.attributes.position,K=this.pulseGeo.attributes.aProgress,ne=this.pulseGeo.attributes.aTiming,te=this.pulseGeo.attributes.aColor;N.clearUpdateRanges(),N.addUpdateRange(I*3,V*3),N.needsUpdate=!0,K.clearUpdateRanges(),K.addUpdateRange(I,V),K.needsUpdate=!0,ne.clearUpdateRanges(),ne.addUpdateRange(I*2,V*2),ne.needsUpdate=!0,te.clearUpdateRanges(),te.addUpdateRange(I*3,V*3),te.needsUpdate=!0}this.pulseGeo.setDrawRange(0,(this._maxActivePulseSlot+1)*zt*2)}if(this.activePulseCount>0){let I=!1,V=!1,N=-1,K=this._maxActivePulseSlot;for(let te=0;te<=K;te++){let le=this.pulseSlots[te];if(!le.active){this.sparkAlphas[te]!==0&&(this.sparkAlphas[te]=0,I=!0);continue}let Te=(this.elapsed-le.startTime)/le.duration;if(Te>=1.55){le.active=!1,this.activePulseCount=Math.max(0,this.activePulseCount-1),this.sparkAlphas[te]!==0&&(this.sparkAlphas[te]=0,I=!0);continue}if(N=te,Te>=1){this.sparkAlphas[te]!==0&&(this.sparkAlphas[te]=0,I=!0);continue}let X=Te*zt,ee=Math.min(zt-1,Math.floor(X)),he=X-ee,ae=ee*3,Ae=(ee+1)*3,we=le.points;this.sparkPositions[te*3]=we[ae]+(we[Ae]-we[ae])*he,this.sparkPositions[te*3+1]=we[ae+1]+(we[Ae+1]-we[ae+1])*he,this.sparkPositions[te*3+2]=we[ae+2]+(we[Ae+2]-we[ae+2])*he,this.sparkColors[te*3]=le.color.r,this.sparkColors[te*3+1]=le.color.g,this.sparkColors[te*3+2]=le.color.b,this.sparkAlphas[te]=Math.sin(Math.min(1,Te)*Math.PI)*(le.sparkScale??1),I=!0,V=!0}N!==this._maxActivePulseSlot&&(this._maxActivePulseSlot=N,this.pulseGeo.setDrawRange(0,Math.max(0,(N+1)*zt*2)));let ne=Math.max(0,N+1);if(this.sparkGeo.setDrawRange(0,ne),I&&K>=0){let te=K+1,le=this.sparkGeo.attributes.position,Te=this.sparkGeo.attributes.aColor,X=this.sparkGeo.attributes.aAlpha;le.clearUpdateRanges(),le.addUpdateRange(0,te*3),le.needsUpdate=!0,Te.clearUpdateRanges(),Te.addUpdateRange(0,te*3),Te.needsUpdate=!0,X.clearUpdateRanges(),X.addUpdateRange(0,te),X.needsUpdate=!0}this.sparkPoints&&(this.sparkPoints.visible=V),this.activePulseCount===0?(this._maxActivePulseSlot=-1,this.pulseLines&&(this.pulseLines.visible=!1),this.sparkPoints&&(this.sparkPoints.visible=!1)):this.pulseMat.uniforms.uTime.value=this.elapsed}this.dustMat&&this.dustPoints?.visible&&(this.dustMat.uniforms.uTime.value=this.elapsed),this.controls.update(),this.renderer.render(this.scene,this.camera);let Y=performance.now()-a;this._updateAutoQuality(o,Y,r,l)}dispose(){cancelAnimationFrame(this.rafId),this._satRespondDelayTimer&&(clearTimeout(this._satRespondDelayTimer),this._satRespondDelayTimer=null),this._onVisibilityChange&&(document.removeEventListener("visibilitychange",this._onVisibilityChange),this._onVisibilityChange=null),this._intersectionObserver?.disconnect(),this._resizeObserver?.disconnect(),this.timerRing?.dispose(),this.shockwaveOverlay?.dispose(),this.presenceOrbit?.dispose(),this.holoArcs?.dispose(),this._disposeGroupChildren(this.rootGroup),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}};function S_(s,e,t=16e3){if(e===t){let l=new Int16Array(s.length);for(let c=0;c<s.length;c++){let u=Math.max(-1,Math.min(1,s[c]));l[c]=u<0?u*32768:u*32767}return l}let i=e/t,n=Math.max(1,Math.round(s.length/i)),r=new Int16Array(n),a=0,o=0;for(;a<n;){let l=Math.round((a+1)*i),c=0,u=0;for(let h=o;h<l&&h<s.length;h++)c+=s[h],u++;let d=u>0?Math.max(-1,Math.min(1,c/u)):0;r[a++]=d<0?d*32768:d*32767,o=l}return r}var Bo=class{constructor(e,t,i,n,r,a,o){this._getHass=e,this._getEngine=t,this._getPipelineId=i,this._getContextTimeoutSec=n,this._getAutoContinueMode=r,this._onSubtitle=a,this._getTtsVolume=o,this.state="idle",this._ttsAudioCtx=null,this._micAudioCtx=null,this._workletLoaded=!1,this._micStream=null,this._micSource=null,this._processor=null,this._binaryHandlerId=null,this._unsubPipeline=null,this._ttsAudio=null,this._ttsBufferSource=null,this._ttsAnalyser=null,this._ttsRaf=null,this._hasTtsPlayback=!1,this._conversationId=null,this._lastConversationMs=0,this._shouldContinue=!1,this._suppressTts=!1,this._isAutoFollowUp=!1,this._heardSpeech=!1,this._silenceTimer=null,this._continueTimer=null,this._listenStartMs=0,this._pendingPcmChunks=[]}resetConversation(){this._conversationId=null,this._lastConversationMs=0}get isActive(){return this.state!=="idle"}async toggle(){if(this.state==="listening"){if(performance.now()-this._listenStartMs<900)return;this._finishMicStream();return}if(this.state!=="idle"){this.stop(!0);return}await this.start()}async start({isAutoFollowUp:e=!1}={}){let t=this._getHass(),i=this._getEngine(),n=this._getPipelineId();if(!t||!t.connection||!i||!n)return;if(this._clearTimers(),this._isAutoFollowUp=!!e,this._shouldContinue=!1,this._suppressTts=!1,this._heardSpeech=!1,!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){console.warn("[neural-matrix-card] Microphone API unavailable (HTTPS or localhost required for tap-to-talk)."),i.setDirectAiPhase("error");return}let r=null;try{let l=window.AudioContext||window.webkitAudioContext;if(this._ttsAudioCtx||(this._ttsAudioCtx=new l),this._ttsAudioCtx.state==="suspended"&&(r=this._ttsAudioCtx.resume().catch(()=>{})),this._micAudioCtx||(this._micAudioCtx=new l,this._workletLoaded=!1),this._micAudioCtx.state==="suspended"){let c=this._micAudioCtx.resume().catch(()=>{});r=r?Promise.all([r,c]):c}}catch(l){console.warn("[neural-matrix-card] AudioContext unavailable:",l)}this.state="listening",this._listenStartMs=performance.now(),this._hasTtsPlayback=!1,this._binaryHandlerId=null,this._pendingPcmChunks=[],i.setDirectAiPhase("listening",{audioReactive:!0,skipWake:!1});try{let l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!0,channelCount:1}});if(this.state!=="listening"){l.getTracks().forEach(c=>c.stop());return}this._micStream=l}catch(l){console.warn("[neural-matrix-card] Microphone permission denied or unavailable:",l),this.state="idle",i.setDirectAiPhase("error");return}if(r&&await r,this.state!=="listening")return;this._startMicCapture(),this._isAutoFollowUp&&(this._silenceTimer=setTimeout(()=>{this.state==="listening"&&!this._heardSpeech&&this.stop(!0)},6500));let a={type:"assist_pipeline/run",start_stage:"stt",end_stage:"tts",input:{sample_rate:16e3}};n&&n!=="preferred"&&(a.pipeline=n);let o=Math.max(0,Number(this._getContextTimeoutSec?.()??120));o>0&&this._conversationId&&Date.now()-this._lastConversationMs<=o*1e3?a.conversation_id=this._conversationId:this._conversationId=null;try{this._unsubPipeline=await t.connection.subscribeMessage(l=>this._handlePipelineEvent(l),a)}catch(l){console.error("[neural-matrix-card] assist_pipeline/run failed:",l),this.stop(!0),i.setDirectAiPhase("error")}}_handleMicPcmChunk(e,t){if(this.state!=="listening")return;let i=Math.max(0,Math.min(1,(t-.006)*5.4));t>.009&&(this._heardSpeech=!0,this._silenceTimer&&(clearTimeout(this._silenceTimer),this._silenceTimer=null)),this._getEngine()?.setLiveAudioLevel(i);let r=this._getHass()?.connection?.socket;if(this._binaryHandlerId!=null&&r&&r.readyState===WebSocket.OPEN){let a=new Uint8Array(1+e.byteLength);a[0]=this._binaryHandlerId,a.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),1),r.send(a.buffer)}else this._pendingPcmChunks.length<10&&this._pendingPcmChunks.push(e)}async _startMicCapture(){if(!this._micAudioCtx||!this._micStream)return;let e=this._micAudioCtx.sampleRate||48e3;this._micSource=this._micAudioCtx.createMediaStreamSource(this._micStream);let t=this._micAudioCtx.createGain();if(t.gain.value=0,t.connect(this._micAudioCtx.destination),this._silentGain=t,this._micAudioCtx.audioWorklet&&typeof Blob<"u"&&typeof URL<"u")try{if(!this._workletLoaded){let n=`
            class NeuralMicProcessor extends AudioWorkletProcessor {
              constructor() {
                super();
                this._buf = new Float32Array(2048);
                this._fill = 0;
              }
              process(inputs) {
                const ch = inputs[0] && inputs[0][0];
                if (!ch) return true;
                let offset = 0;
                while (offset < ch.length) {
                  const take = Math.min(ch.length - offset, 2048 - this._fill);
                  this._buf.set(ch.subarray(offset, offset + take), this._fill);
                  this._fill += take;
                  offset += take;
                  if (this._fill >= 2048) {
                    let sumSq = 0;
                    for (let i = 0; i < 2048; i++) sumSq += this._buf[i] * this._buf[i];
                    const rms = Math.sqrt(sumSq / 2048);
                    const ratio = sampleRate / 16000;
                    const newLen = Math.max(1, Math.round(2048 / ratio));
                    const out = new Int16Array(newLen);
                    let inIdx = 0;
                    for (let o = 0; o < newLen; o++) {
                      const nextIn = Math.round((o + 1) * ratio);
                      let sum = 0, cnt = 0;
                      for (let i = inIdx; i < nextIn && i < 2048; i++) { sum += this._buf[i]; cnt++; }
                      const s = cnt > 0 ? Math.max(-1, Math.min(1, sum / cnt)) : 0;
                      out[o] = s < 0 ? s * 0x8000 : s * 0x7fff;
                      inIdx = nextIn;
                    }
                    this.port.postMessage({ pcm: out.buffer, rms }, [out.buffer]);
                    this._fill = 0;
                  }
                }
                return true;
              }
            }
            registerProcessor('neural-mic-proc', NeuralMicProcessor);
          `,r=URL.createObjectURL(new Blob([n],{type:"application/javascript"}));try{await this._micAudioCtx.audioWorklet.addModule(r),this._workletLoaded=!0}finally{URL.revokeObjectURL(r)}}if(this.state!=="listening"||!this._micSource||!this._micAudioCtx)return;let i=new AudioWorkletNode(this._micAudioCtx,"neural-mic-proc");i.port.onmessage=n=>{n.data?.pcm&&this._handleMicPcmChunk(new Int16Array(n.data.pcm),n.data.rms||0)},this._micSource.connect(i),i.connect(t),this._processor=i;return}catch{}this.state!=="listening"||!this._micSource||!this._micAudioCtx||(this._processor=this._micAudioCtx.createScriptProcessor(2048,1,1),this._processor.onaudioprocess=i=>{if(this.state!=="listening")return;let n=i.inputBuffer.getChannelData(0),r=0;for(let l=0;l<n.length;l++)r+=n[l]*n[l];let a=Math.sqrt(r/n.length),o=S_(n,e,16e3);this._handleMicPcmChunk(o,a)},this._micSource.connect(this._processor),this._processor.connect(t))}_finishMicStream(){let t=this._getHass()?.connection?.socket;if(this._binaryHandlerId!=null&&t&&t.readyState===WebSocket.OPEN)try{t.send(new Uint8Array([this._binaryHandlerId]).buffer)}catch{}this._stopMicTracks()}_stopMicTracks(){if(this._binaryHandlerId=null,this._processor){try{this._processor.disconnect()}catch{}this._processor.port&&(this._processor.port.onmessage=null),this._processor.onaudioprocess=null,this._processor=null}if(this._micSource){try{this._micSource.disconnect()}catch{}this._micSource=null}if(this._silentGain){try{this._silentGain.disconnect()}catch{}this._silentGain=null}if(this._micStream&&(this._micStream.getTracks().forEach(e=>e.stop()),this._micStream=null),this._micAudioCtx){try{this._micAudioCtx.close()}catch{}this._micAudioCtx=null,this._workletLoaded=!1}this._getEngine()?.setLiveAudioLevel(0)}_handlePipelineEvent(e){let t=this._getEngine();if(!(!e||!e.type)){if(e.type==="run-start"){this._binaryHandlerId=e.data?.runner_data?.stt_binary_handler_id??null;let i=this._getHass()?.connection?.socket;if(this._binaryHandlerId!=null&&i&&i.readyState===WebSocket.OPEN&&this._pendingPcmChunks.length){for(let n of this._pendingPcmChunks){let r=new Uint8Array(1+n.byteLength);r[0]=this._binaryHandlerId,r.set(new Uint8Array(n.buffer),1),i.send(r.buffer)}this._pendingPcmChunks=[]}}else if(e.type==="stt-vad-start")this._heardSpeech=!0,this._silenceTimer&&(clearTimeout(this._silenceTimer),this._silenceTimer=null);else if(e.type==="stt-end"){this._stopMicTracks();let i=String(e.data?.stt_output?.text||"").trim();i&&typeof this._onSubtitle=="function"&&this._onSubtitle("user",i),this.state==="listening"&&(this.state="working",t?.setDirectAiPhase("working"),t?.triggerAssistDataPull())}else if(e.type==="intent-start")this._stopMicTracks(),this.state!=="working"&&this.state!=="speaking"&&(this.state="working",t?.setDirectAiPhase("working"),t?.triggerAssistDataPull());else if(e.type==="intent-end"){let i=e.data?.intent_output||{};i.conversation_id&&(this._conversationId=i.conversation_id,this._lastConversationMs=Date.now());let n=String(i.response?.speech?.plain?.speech||"").trim();if(/^\s*\[{1,2}\s*(IGNORE|ABORT|SILENT|CANCEL)\s*\]{1,2}\s*$/i.test(n)||/\[\s*(IGNORE|ABORT)\s*\]/i.test(n)){this._suppressTts=!0,this._shouldContinue=!1,this.stop(!0);return}n&&typeof this._onSubtitle=="function"&&this._onSubtitle("ai",n);let r=this._getAutoContinueMode?.()||"question",a=!!i.continue_conversation,o=/\?\s*["'»”„)]*$/.test(n);r==="ha_only"?this._shouldContinue=a:r==="question"?this._shouldContinue=a||o:this._shouldContinue=!1}else if(e.type==="tts-end"){if(this._suppressTts)return;let i=e.data?.tts_output?.url;i?(this._hasTtsPlayback=!0,this._playTtsAudio(i)):console.warn("[neural-matrix-card] tts-end received without tts_output.url:",e.data)}else if(e.type==="run-end"){if(this._stopMicTracks(),this._unsubWs(),!this._hasTtsPlayback){let i=this._shouldContinue&&!this._suppressTts;this.stop(!0),i&&this._scheduleAutoContinue()}}else if(e.type==="error"){let i=String(e.data?.code||""),n=i==="stt-no-text-recognized"||this._isAutoFollowUp&&i.startsWith("stt-");n||console.warn("[neural-matrix-card] Assist pipeline error:",e.data),this.stop(!0),n||t?.setDirectAiPhase("error")}}}_scheduleAutoContinue(){this._clearTimers(),this._continueTimer=setTimeout(()=>{this._continueTimer=null,this.state==="idle"&&this.start({isAutoFollowUp:!0})},240)}_clearTimers(){this._silenceTimer&&(clearTimeout(this._silenceTimer),this._silenceTimer=null),this._continueTimer&&(clearTimeout(this._continueTimer),this._continueTimer=null)}async _playTtsAudio(e){let t=this._getEngine();this._stopTtsAudio(),this.state="speaking";let i=()=>{if(this.state!=="speaking")return;let o=this._shouldContinue&&!this._suppressTts;this._shouldContinue=!1,this._stopTtsAudio(),this.state="idle",this._hasTtsPlayback=!1,this._conversationId&&(this._lastConversationMs=Date.now()),this._getEngine()?.setDirectAiPhase("idle"),o&&this._scheduleAutoContinue()},r=Math.max(20,Math.min(250,Number(this._getTtsVolume?.()??100)||100))/100;if(this._ttsAudioCtx)try{this._ttsAudioCtx.state==="suspended"&&await this._ttsAudioCtx.resume();let o=this._getHass()?.auth?.data?.access_token,l=o?{Authorization:`Bearer ${o}`}:{},c=await fetch(e,{credentials:"same-origin",headers:l});if(!c.ok&&o&&(c=await fetch(e,{credentials:"same-origin"})),!c.ok)throw new Error(`HTTP ${c.status}`);let u=await c.arrayBuffer();if(this.state!=="speaking")return;let d=await this._ttsAudioCtx.decodeAudioData(u.slice(0));if(this.state!=="speaking")return;let h=this._ttsAudioCtx.createBufferSource();h.buffer=d;let f=this._ttsAudioCtx.createAnalyser();f.fftSize=512;let _=this._ttsAudioCtx.createGain();if(_.gain.value=r,h.connect(f),f.connect(_),r>1.01&&typeof this._ttsAudioCtx.createDynamicsCompressor=="function"){let p=this._ttsAudioCtx.createDynamicsCompressor();p.threshold.value=-2,p.knee.value=6,p.ratio.value=12,p.attack.value=.003,p.release.value=.08,_.connect(p),p.connect(this._ttsAudioCtx.destination)}else _.connect(this._ttsAudioCtx.destination);this._ttsBufferSource=h,this._ttsAnalyser=f,t?.setDirectAiPhase("speaking",{audioReactive:!0});let g=new Uint8Array(f.fftSize),m=()=>{if(this.state!=="speaking"||!this._ttsAnalyser)return;this._ttsAnalyser.getByteTimeDomainData(g);let p=0;for(let x=0;x<g.length;x++){let P=(g[x]-128)/128;p+=P*P}let y=Math.sqrt(p/g.length),v=Math.max(0,Math.min(1,(y-.005)*4.8));this._getEngine()?.setLiveAudioLevel(v),this._ttsRaf=requestAnimationFrame(m)};this._ttsRaf=requestAnimationFrame(m),h.onended=i,h.start(0);return}catch(o){console.warn("[neural-matrix-card] WebAudio TTS playback failed, falling back to HTML5 Audio:",o)}if(this.state!=="speaking")return;let a=new Audio(e);a.volume=Math.max(0,Math.min(1,r)),this._ttsAudio=a,t?.setDirectAiPhase("speaking",{audioReactive:!1}),a.onended=i,a.onerror=i,a.play().catch(o=>{console.warn("[neural-matrix-card] HTML5 TTS autoplay blocked or failed:",o),i()})}_stopTtsAudio(){if(this._ttsRaf&&(cancelAnimationFrame(this._ttsRaf),this._ttsRaf=null),this._ttsAnalyser=null,this._ttsBufferSource){try{this._ttsBufferSource.onended=null,this._ttsBufferSource.stop(),this._ttsBufferSource.disconnect()}catch{}this._ttsBufferSource=null}if(this._ttsAudio){try{this._ttsAudio.onended=null,this._ttsAudio.onerror=null,this._ttsAudio.pause(),this._ttsAudio.src=""}catch{}this._ttsAudio=null}}_unsubWs(){if(this._unsubPipeline){try{this._unsubPipeline()}catch{}this._unsubPipeline=null}}stop(e=!0){this._clearTimers(),this._stopMicTracks(),this._stopTtsAudio(),this._unsubWs(),this._hasTtsPlayback=!1,this._shouldContinue=!1,this._isAutoFollowUp=!1,this.state="idle",e&&this._getEngine()?.setDirectAiPhase("idle")}destroy(){if(this.stop(!1),this._micAudioCtx){try{this._micAudioCtx.close()}catch{}this._micAudioCtx=null,this._workletLoaded=!1}if(this._ttsAudioCtx){try{this._ttsAudioCtx.close()}catch{}this._ttsAudioCtx=null}}},Ar=new Set(["on","playing","home","open","unlocked","detected","above_horizon","active","running","heating","cooling","cleaning"]),Fo=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={...us},this._hass=null,this._engine=null,this._unsubPulses=null,this._initialized=!1,this._lastStateSnapshot=new Map,this._lastStateObjs=new Map,this._cachedTimerEids=null,this._cachedSatelliteEids=null,this._recentEventTimes=new Map,this._tapStart=null,this._selectedNode=null,this._lastStateSyncMs=0,this._stateSyncTimer=null,this._subtitleTimer=null,this._scheduleTimer=null,this._aiVisualPhase="idle",this._onDemoEvent=e=>this._handleDemoEffect(e?.detail?.type),this._assist=new Bo(()=>this._hass,()=>this._engine,()=>this._config.assist_pipeline||"",()=>this._config.assist_context_timeout??120,()=>this._config.assist_auto_continue||"question",(e,t)=>this._showSubtitle(e,t),()=>this._config.assist_tts_volume??100)}static getConfigElement(){return document.createElement("neural-matrix-card-editor")}static getStubConfig(){return{sphere_layout:"compact",quality:"medium",color_theme:"neural_gold",height:"520px"}}_isInCardPicker(){let e=this;for(;e;){let t=e.tagName?e.tagName.toUpperCase():"";if(t==="HUI-CARD-PICKER"||t==="HUI-CARD-PICKER-ITEM")return!0;e=e.parentNode||e.host}return!1}_renderCardPickerPreview(){this._pickerPreview=!0,this._host=null,this.shadowRoot.innerHTML=`
      <style>
        :host { display: block; width: 100%; background: transparent !important; }
        .picker-prev {
          width: 100%; height: 220px; display: flex; align-items: center; justify-content: center;
          background: transparent !important; padding: 8px; box-sizing: border-box;
        }
        .picker-prev img {
          max-width: 100%; max-height: 100%; object-fit: contain;
          background: transparent !important; pointer-events: none; user-select: none;
        }
      </style>
      <div class="picker-prev">
        <img src="/neural_matrix/preview.png" alt="Neural Matrix" />
      </div>
    `}setConfig(e){let t=this._config.assist_pipeline,i=this._config.sphere_layout||"compact",n=this._config.language||"auto";this._config={...us,...e||{}};let r=this._config.sphere_layout||"compact";t!==this._config.assist_pipeline&&this._assist?.resetConversation(),this._renderContainer(),n!==(this._config.language||"auto")&&this._selectedNode&&this._renderInspectCard(),this._engine&&(this._engine.updateConfig(this._config),this._syncPresenceOrbit(),this._applyPowerAndBrightness(),i!==r&&this._hass?.connection&&this._reloadLayoutGraph(r))}async _reloadLayoutGraph(e){if(!(!this._hass?.connection||!this._engine))try{let t=await this._hass.connection.sendMessagePromise({type:"neural_matrix/get_graph",layout:e||"compact"});if(!this._engine||!t)return;this._engine.setGraphData(t),this._hass?.states&&this._engine.syncInitialStatesFromHass(this._hass.states)}catch{}}set hass(e){let t=!this._hass&&e,i=this._hass?.language;if(this._hass=e,!(this._pickerPreview||this.isConnected&&this._isInCardPicker())){if(t&&this.isConnected&&!this._initialized){this._initialized=!0,this._connectAndStart();return}(!this._config.language||this._config.language==="auto")&&i!==e?.language&&this._selectedNode&&this._renderInspectCard(),this._engine&&e&&e.states&&this._scheduleStateSync()}}_hasUrgentSatelliteChange(e){if(!e)return!1;this._cachedSatelliteEids||(this._cachedSatelliteEids=Object.keys(e).filter(t=>t.startsWith("assist_satellite.")));for(let t=0;t<this._cachedSatelliteEids.length;t++){let i=this._cachedSatelliteEids[t],n=e[i];if(n&&this._lastStateObjs.get(i)!==n)return!0}return!1}_scheduleStateSync(){let e=performance.now();if(this._hasUrgentSatelliteChange(this._hass?.states)||e-this._lastStateSyncMs>=250){this._stateSyncTimer&&(clearTimeout(this._stateSyncTimer),this._stateSyncTimer=null),this._lastStateSyncMs=e,this._runStateSyncTick();return}this._stateSyncTimer||(this._stateSyncTimer=setTimeout(()=>{this._stateSyncTimer=null,this._lastStateSyncMs=performance.now(),this._runStateSyncTick()},260))}_runStateSyncTick(){let e=this._hass?.states;if(!(!this._engine||!e)){if(this._unsubPulses){if(this._selectedNode?.entity_id){let t=this._selectedNode.entity_id;this._lastStateObjs.get(t)!==e[t]&&(this._lastStateObjs.set(t,e[t]),this._renderInspectCard())}this._syncPresenceOrbit(),this._applyPowerAndBrightness();return}this._syncHassStatesDiff(e),this._selectedNode&&this._renderInspectCard()}}_wasRecentlyHandled(e){let t=performance.now(),i=this._recentEventTimes.get(e)||0;if(t-i<500)return!0;if(this._recentEventTimes.set(e,t),this._recentEventTimes.size>256)for(let[n,r]of this._recentEventTimes)t-r>5e3&&this._recentEventTimes.delete(n);return!1}_syncHassStatesDiff(e){if(!(!this._engine||!this._engine.graph)){for(let t of this._engine.graph.nodes){let i=t.entity_id;if(!i)continue;let n=e[i];if(!n||this._lastStateObjs.get(i)===n)continue;this._lastStateObjs.set(i,n);let r=n.attributes||{},a=t.domain==="light"?`${r.brightness??""}|${r.color_temp_kelvin??""}|${r.effect??""}|${Array.isArray(r.rgb_color)?r.rgb_color.join(","):""}`:t.domain==="media_player"?`${r.volume_level??""}|${r.source??""}`:"",o=`${n.state}|${r.last_triggered||""}|${a}`,l=this._lastStateSnapshot.get(i),c=t.domain||i.split(".")[0];if(c==="sensor"&&r.device_class==="data_rate"){if(l===o)continue;this._lastStateSnapshot.set(i,o);let u=i.toLowerCase();if(!u.includes("max")&&!u.includes("link")&&!u.includes("limit")){let d=parseFloat(n.state);if(Number.isFinite(d)){let h=String(r.unit_of_measurement||"kB/s").trim();h==="MB/s"||h==="MiB/s"?d*=1024:h==="Mbit/s"||h==="Mbps"?d*=125:h==="kbit/s"||h==="kbps"?d/=8:h==="B/s"&&(d/=1024),this._engine.handleLiveEvent({kind:"traffic_state",node_id:i,direction:u.includes("upload")?"upload":"download",rate_kbs:d,active:d>=35})}}continue}if(c==="sensor"&&r.device_class==="power"){if(l===o)continue;this._lastStateSnapshot.set(i,o);let u=parseFloat(n.state);if(Number.isFinite(u)){String(r.unit_of_measurement||"W").trim()==="kW"&&(u*=1e3);let h=i.toLowerCase(),f=h.includes("solar")||h.includes("pv")||h.includes("production")||h.includes("erzeugung")||h.includes("einspeisung");this._engine.handleLiveEvent({kind:"power_state",node_id:i,watts:u,is_solar:f,active:Math.abs(u)>=25})}continue}if(l===void 0){this._lastStateSnapshot.set(i,o);continue}if(l!==o&&(this._lastStateSnapshot.set(i,o),!this._wasRecentlyHandled(i)))if(c==="conversation"||c==="ai_task"){let d=(this._cachedSatelliteEids||[]).some(h=>{let f=String(e[h]?.state||"").toLowerCase();return f==="listening"||f==="processing"||f==="thinking"||f==="responding"});!this._assist?.isActive&&!this._engine?._satelliteActive&&!d&&this._engine.handleLiveEvent({kind:"ai_cycle",agent_id:i})}else if(c==="automation"&&r.last_triggered)this._engine.handleLiveEvent({kind:"pulse",from:"core.neural_matrix",to:i,style:"gold"});else if(t.type==="device"){let u=String(n.state||"").toLowerCase(),d=u==="unavailable";this._engine.handleLiveEvent({kind:"node_state",node_id:i,active:!d&&Ar.has(u),unavailable:d,pulse:!d})}else(c==="binary_sensor"||c==="event"||c==="weather"||c==="device_tracker")&&(Ar.has(String(n.state||"").toLowerCase())||c==="event"||c==="weather")&&this._engine.handleLiveEvent({kind:"pulse",from:i,to:"core.neural_matrix",style:"gold"})}if(!this._cachedTimerEids||!this._cachedSatelliteEids){this._cachedTimerEids=[],this._cachedSatelliteEids=[];for(let t in e)t.startsWith("timer.")?this._cachedTimerEids.push(t):t.startsWith("assist_satellite.")&&this._cachedSatelliteEids.push(t)}for(let t=0;t<this._cachedTimerEids.length;t++){let i=this._cachedTimerEids[t],n=e[i];if(!n||this._lastStateObjs.get(`tm::${i}`)===n)continue;this._lastStateObjs.set(`tm::${i}`,n);let r=n.attributes||{};this._engine.handleLiveEvent({kind:"timer_state",entity_id:i,active:String(n.state||"").toLowerCase()==="active",finishes_at:r.finishes_at,duration:r.duration,remaining:r.remaining})}for(let t=0;t<this._cachedSatelliteEids.length;t++){let i=this._cachedSatelliteEids[t],n=e[i];!n||this._lastStateObjs.get(`sat::${i}`)===n||(this._lastStateObjs.set(`sat::${i}`,n),Array.isArray(n.attributes?.active_timers)&&this._engine.handleLiveEvent({kind:"satellite_timers",entity_id:i,timers:n.attributes.active_timers,last_timer_event:n.attributes.last_timer_event}))}this._syncPresenceOrbit(),this._applyPowerAndBrightness()}}_syncPresenceOrbit(){if(!(!this._engine||!this._hass?.states)){if(this._engine.presenceOrbit){let e=this._config.enable_arc_presence?[]:Ti(this._config.presence_entities);this._engine.presenceOrbit.syncEntities(e,this._hass.states)}this._engine.holoArcs?.syncFromHass(this._hass,this._config),this._engine.syncEnvironmentalStates?.(this._hass)}}_isInDimWindow(){if(!this._config.enable_schedule_dimming)return!1;let e=(a,o)=>{let l=String(a||o).split(":").map(Number);return l.length>=2&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l[0]*60+l[1]:0},t=new Date,i=t.getHours()*60+t.getMinutes(),n=e(this._config.dim_start,"22:00"),r=e(this._config.dim_end,"07:00");return n===r?!1:n<r?i>=n&&i<r:i>=n||i<r}_applyPowerAndBrightness(){if(!this._host)return;let e=this._aiVisualPhase!=="idle",t=100,i=!1,n=0,r=!1,a=String(this._config.presence_entity||"").trim();if(a&&this._hass?.states?.[a]){let l=String(this._hass.states[a].state||"").toLowerCase();r=Ar.has(l)||l==="present",!r&&!e&&(this._config.presence_idle_mode==="off"?(t=0,i=!0):(t=Math.min(t,15),n=10))}if(!i&&this._isInDimWindow()){let l=e&&this._config.dim_wake_full_brightness!==!1,c=r&&!!this._config.presence_wake_from_dim;!l&&!c&&(t=Math.min(t,Math.max(5,Math.min(100,Number(this._config.dim_brightness??30)))))}let o=t/100;!this._config.transparent_background&&!i?(this._host.style.opacity="1",this._engine?.setPowerSave({paused:i,fpsOverride:n,brightness:o})):(this._host.style.opacity=String(o),this._engine?.setPowerSave({paused:i,fpsOverride:n,brightness:1}))}_showSubtitle(e,t){if(!this._subtitleBar||!this._config.show_subtitles||!t)return;let i=l=>String(l).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),n=Gi(this._config?.language,this._hass),r=String(this._config.subtitle_ai_name||"Neural Matrix").trim()||"Neural Matrix",a=e==="user"?`${Ct(n,"subtitle_user")}: `:`${r}: `;this._subtitleBar.innerHTML=`<span class="sub-role">${i(a)}</span>${i(t)}`,this._subtitleBar.classList.add("show"),clearTimeout(this._subtitleTimer);let o=Math.max(2,Math.min(30,Number(this._config.subtitle_duration??6)));this._subtitleTimer=setTimeout(()=>{this._subtitleBar?.classList.remove("show")},Math.round(o*1e3))}_updateEdgeGlow(e){if(this._aiVisualPhase=e||"idle",this._applyPowerAndBrightness(),!!this._edgeGlow){if(!this._config.enable_edge_glow||e==="idle"){this._edgeGlow.className="edge-glow";return}this._edgeGlow.className=`edge-glow active ${e}`}}_handleDemoEffect(e){if(!(!this._engine||!e)){if(e==="clear"){this._engine.handleLiveEvent({kind:"clear_effect"}),this._engine.activeTimers.delete("__demo_timer__"),this._engine.activePowerStreams.delete("__demo_power__"),this._engine.setDirectAiPhase("idle");return}if(e==="shockwave"||e==="alarm"||e==="core_burst")this._engine.handleLiveEvent({kind:"service_effect",effect:e,color:e==="alarm"?"#ff2b1c":"#ffaa38",duration:e==="alarm"?5:3.6,_isDemo:!0});else if(e==="timer")this._engine.handleLiveEvent({kind:"timer_state",entity_id:"__demo_timer__",active:!0,duration:"00:00:12",remaining:"00:00:12"});else if(e==="power"){let t=(this._engine.graph?.nodes||[]).find(i=>i.shell===2)?.id||"core.neural_matrix";this._engine.handleLiveEvent({kind:"power_state",node_id:"__demo_power__",watts:1450,is_solar:!0,active:!0}),this._engine.graph&&(this._engine.graph.power_paths=this._engine.graph.power_paths||{},this._engine.graph.power_paths.__demo_power__=[t,"core.neural_matrix"]),setTimeout(()=>this._engine?.activePowerStreams?.delete("__demo_power__"),8e3)}else if(e==="ai"){let t=Gi(this._config?.language,this._hass);this._showSubtitle("user",Ct(t,"demo_ai_question")),this._engine.handleLiveEvent({kind:"ai_cycle"}),setTimeout(()=>this._showSubtitle("ai",Ct(t,"demo_ai_answer")),2200)}else if(e==="speak"){let t=Gi(this._config?.language,this._hass);this._showSubtitle("ai",Ct(t,"demo_ai_answer")),this._engine.setDirectAiPhase("speaking",{audioReactive:!1}),this._speakDemoTimer&&clearTimeout(this._speakDemoTimer),this._speakDemoTimer=setTimeout(()=>{this._speakDemoTimer=null,this._engine?.aiState==="responding"&&this._engine.setDirectAiPhase("idle")},8e3)}}}connectedCallback(){if(this._isInCardPicker()){this._renderCardPickerPreview();return}this._renderContainer(),window.addEventListener("neural-demo-effect",this._onDemoEvent),this._scheduleTimer||(this._scheduleTimer=setInterval(()=>this._applyPowerAndBrightness(),3e4)),this._hass&&!this._initialized&&(this._initialized=!0,this._connectAndStart())}disconnectedCallback(){window.removeEventListener("neural-demo-effect",this._onDemoEvent),this._scheduleTimer&&(clearInterval(this._scheduleTimer),this._scheduleTimer=null),this._subtitleTimer&&(clearTimeout(this._subtitleTimer),this._subtitleTimer=null),this._stateSyncTimer&&(clearTimeout(this._stateSyncTimer),this._stateSyncTimer=null),this._assist?.destroy(),this._unsubPulses&&(this._unsubPulses(),this._unsubPulses=null),this._engine&&(this._engine.dispose(),this._engine=null),this._lastStateObjs.clear(),this._lastStateSnapshot.clear(),this._cachedTimerEids=null,this._cachedSatelliteEids=null,this._initialized=!1}getCardSize(){return this._config.fullscreen?12:8}getGridOptions(){return this._config.fullscreen?{columns:"full",min_columns:6,rows:12,min_rows:6}:{columns:12,min_columns:1,rows:8,min_rows:1}}_renderContainer(){if(this._pickerPreview||this.isConnected&&this._isInCardPicker()){this._renderCardPickerPreview();return}let e=this._config.transparent_background?"transparent":"#030100",t=!!this._config.fullscreen,i=t?"calc(100vh - var(--header-height, 56px))":this._config.height||"520px",n=t?"0px":"var(--ha-card-border-radius, 12px)",a=(Dt[this._config.color_theme]||Dt.neural_gold).focus||"#2ee6ff";if(this._host?this._card&&(this._card.style.background=e,this._card.style.height=i,this._card.style.borderRadius=n,this._card.style.minHeight=t?"100%":"10px"):(this.shadowRoot.innerHTML=`
        <style>
          :host { display: block; width: 100%; height: 100%; }
          ha-card {
            position: relative;
            background: ${e};
            border: none;
            box-shadow: none;
            border-radius: ${n};
            overflow: hidden;
            width: 100%;
            height: ${i};
            min-height: ${t?"100%":"10px"};
          }
          #backdrop-shade {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 1;
            display: none;
            background: radial-gradient(
              circle closest-side at 50% 50%,
              rgba(0, 0, 0, 0.64) 0%,
              rgba(0, 0, 0, 0.44) 42%,
              rgba(0, 0, 0, 0.16) 72%,
              rgba(0, 0, 0, 0) 96%
            );
          }
          #host { position: relative; z-index: 2; width: 100%; height: 100%; transition: opacity 0.45s ease; }
          .edge-glow {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 15;
            opacity: 0;
            will-change: opacity;
            transition: opacity 0.35s ease;
          }
          .edge-glow.active { opacity: 1; }
          .edge-glow.listening, .edge-glow.speaking {
            box-shadow: inset 0 0 38px 6px rgba(46, 230, 255, 0.42), inset 0 0 80px 10px rgba(46, 230, 255, 0.16);
          }
          .edge-glow.working, .edge-glow.thinking, .edge-glow.responding {
            box-shadow: inset 0 0 38px 6px rgba(255, 174, 25, 0.42), inset 0 0 80px 10px rgba(255, 174, 25, 0.16);
          }
          .subtitle-bar {
            position: absolute;
            left: 50%;
            bottom: 18px;
            transform: translateX(-50%) translateY(8px);
            max-width: min(88%, 740px);
            padding: 8px 18px;
            border-radius: 18px;
            background: rgba(8, 10, 15, 0.90);
            border: 1px solid rgba(255, 196, 80, 0.28);
            color: #fff6e0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: var(--neural-matrix-subtitle-size, 13px);
            line-height: 1.35;
            text-align: center;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            will-change: opacity, transform;
            transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s linear 0.25s;
            z-index: 22;
          }
          .subtitle-bar.blur {
            background: rgba(10, 10, 14, 0.80);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }
          .subtitle-bar.show {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(0);
            transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s;
          }
          .sub-role { color: #7ee8ff; font-weight: 700; }
          .inspect-card {
            position: absolute;
            top: 18px;
            right: 18px;
            width: min(295px, calc(100% - 36px));
            padding: 13px 15px;
            border-radius: 14px;
            background: rgba(10, 12, 16, 0.86);
            border: 1px solid var(--neural-matrix-focus, ${a});
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55), 0 0 18px rgba(46, 230, 255, 0.14);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #eef4fa;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            z-index: 25;
            display: none;
            pointer-events: auto;
          }
          .inspect-card.open { display: block; }
          .ic-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 6px;
          }
          .ic-badge {
            font-size: 10.5px;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: var(--neural-matrix-focus, ${a});
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            padding: 2px 8px;
            border-radius: 999px;
          }
          .ic-close {
            width: 24px;
            height: 24px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            background: rgba(255, 255, 255, 0.06);
            color: #d8e2ec;
            font-size: 15px;
            line-height: 1;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .ic-close:hover { background: rgba(255, 255, 255, 0.16); color: #fff; }
          .ic-title {
            font-size: 15px;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.25;
            word-break: break-word;
          }
          .ic-sub {
            font-size: 11px;
            color: rgba(220, 232, 245, 0.65);
            margin-top: 2px;
            word-break: break-all;
          }
          .ic-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.10);
            margin: 9px 0;
          }
          .ic-rows {
            display: flex;
            flex-direction: column;
            gap: 5px;
            font-size: 12px;
          }
          .ic-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
          }
          .ic-k { color: rgba(215, 228, 242, 0.65); }
          .ic-v { color: #ffffff; font-weight: 600; text-align: right; word-break: break-word; }
          .ic-more {
            margin-top: 10px;
            width: 100%;
            padding: 6px 10px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.16);
            background: rgba(255, 255, 255, 0.07);
            color: var(--neural-matrix-focus, ${a});
            font-size: 11.5px;
            font-weight: 600;
            cursor: pointer;
          }
          .ic-more:hover { background: rgba(255, 255, 255, 0.14); }
        </style>
        <ha-card>
          <div id="backdrop-shade"></div>
          <div id="host"></div>
          <div id="edge-glow" class="edge-glow"></div>
          <div id="subtitle-bar" class="subtitle-bar"></div>
          <div id="inspect-card" class="inspect-card"></div>
        </ha-card>
      `,this._card=this.shadowRoot.querySelector("ha-card"),this._backdropShade=this.shadowRoot.getElementById("backdrop-shade"),this._host=this.shadowRoot.getElementById("host"),this._edgeGlow=this.shadowRoot.getElementById("edge-glow"),this._subtitleBar=this.shadowRoot.getElementById("subtitle-bar"),this._inspectCard=this.shadowRoot.getElementById("inspect-card"),this._bindTapToTalk()),this._backdropShade&&(this._backdropShade.style.display=this._config.transparent_background?"block":"none"),this._subtitleBar){this._subtitleBar.classList.toggle("blur",this._config.quality==="high");let o=Math.max(10,Math.min(36,Number(this._config.subtitle_font_size||13)));this._subtitleBar.style.setProperty("--neural-matrix-subtitle-size",`${o}px`)}this._inspectCard&&this._inspectCard.style.setProperty("--neural-matrix-focus",a),!this._config.enable_node_inspection&&this._selectedNode&&this._clearSelection(),this._host&&(this._host.style.cursor=this._config.assist_pipeline||this._config.enable_node_inspection?"pointer":"grab")}_clearSelection(){if(this._selectedNode=null,this._engine?.setSelectedNode(null),this._backdropShade&&(this._backdropShade.style.display=this._config.transparent_background?"block":"none"),this._subtitleBar){this._subtitleBar.classList.toggle("blur",this._config.quality==="high");let e=Math.max(10,Math.min(36,Number(this._config.subtitle_font_size||13)));this._subtitleBar.style.setProperty("--neural-matrix-subtitle-size",`${e}px`)}this._inspectCard&&(this._inspectCard.classList.remove("open"),this._inspectCard.innerHTML="")}_selectNode(e){this._selectedNode=e,this._engine?.setSelectedNode(e),this._renderInspectCard()}_renderInspectCard(){if(!this._inspectCard)return;let e=this._selectedNode;if(!e||!this._config.enable_node_inspection){this._inspectCard.classList.remove("open");return}let t=Gi(this._config?.language,this._hass),i=_=>Ct(t,_),n={core:i("type_core"),sun:i("type_sun"),area:i("type_area"),helper:i("type_helper"),automation:i("type_automation"),trigger:i("type_trigger"),condition:i("type_condition"),branch:i("type_branch"),action:i("type_action"),script:i("type_script"),scene:i("type_scene"),sensor:i("type_sensor"),beacon:i("type_beacon"),rib_anchor:i("type_rib_anchor"),device:i("type_device")},r={on:i("state_on"),off:i("state_off"),home:i("state_home"),not_home:i("state_not_home"),open:i("state_open"),closed:i("state_closed"),playing:i("state_playing"),paused:i("state_paused"),idle:i("state_idle"),unavailable:i("state_unavailable"),unknown:i("state_unknown"),above_horizon:i("state_above_horizon"),below_horizon:i("state_below_horizon")},a=_=>String(_??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),o=e.entity_id||"",l=o&&this._hass?.states?this._hass.states[o]:null,c=l?.attributes||{},u=c.friendly_name||e.label||o||e.id,d=n[e.type]||e.type||i("type_node"),h=[];e.area&&h.push(e.area),o&&h.push(o);let f=[];if(l){let _=String(l.state??""),g=c.unit_of_measurement?` ${c.unit_of_measurement}`:"",m=r[_.toLowerCase()]||_;if(f.push([i("insp_state"),`${m}${g}`]),c.brightness!=null&&f.push([i("insp_brightness"),`${Math.round(Number(c.brightness)/255*100)} %`]),c.color_temp_kelvin!=null&&f.push([i("insp_color_temp"),`${c.color_temp_kelvin} K`]),c.temperature!=null&&f.push([i("insp_target_temp"),`${c.temperature} \xB0C`]),c.current_temperature!=null&&f.push([i("insp_current_temp"),`${c.current_temperature} \xB0C`]),c.volume_level!=null&&f.push([i("insp_volume"),`${Math.round(Number(c.volume_level)*100)} %`]),c.media_title&&f.push([i("insp_title"),c.media_title]),c.battery_level!=null&&f.push([i("insp_battery"),`${c.battery_level} %`]),c.last_triggered)try{let p=new Date(c.last_triggered);isNaN(p.getTime())||f.push([i("insp_last_triggered"),p.toLocaleString(Pc(t),{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})])}catch{}}else f.push([i("insp_shell"),`${i("insp_sphere")} ${e.shell??0}`]),e.active!==void 0&&f.push([i("insp_status"),e.active?i("insp_active"):i("insp_inactive")]);this._inspectCard.innerHTML=`
      <div class="ic-head">
        <span class="ic-badge">${a(d)}</span>
        <button class="ic-close" id="ic-close-btn" title="${a(i("insp_close"))}">\xD7</button>
      </div>
      <div class="ic-title">${a(u)}</div>
      ${h.length?`<div class="ic-sub">${a(h.join(" \xB7 "))}</div>`:""}
      <div class="ic-divider"></div>
      <div class="ic-rows">
        ${f.map(([_,g])=>`<div class="ic-row"><span class="ic-k">${a(_)}</span><span class="ic-v">${a(g)}</span></div>`).join("")}
      </div>
      ${o?`<button class="ic-more" id="ic-more-btn">${a(i("insp_more_info"))}</button>`:""}
    `,this._inspectCard.classList.add("open"),this._inspectCard.querySelector("#ic-close-btn")?.addEventListener("click",_=>{_.stopPropagation(),this._clearSelection()}),this._inspectCard.querySelector("#ic-more-btn")?.addEventListener("click",_=>{_.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:o},bubbles:!0,composed:!0}))})}_bindTapToTalk(){this._host&&(this._host.addEventListener("pointerdown",e=>{!this._config.assist_pipeline&&!this._config.enable_node_inspection||e.pointerType==="mouse"&&e.button!==0||(this._tapStart={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId})}),this._host.addEventListener("pointerup",e=>{if(!this._tapStart||e.pointerId!==this._tapStart.id)return;let t=e.clientX-this._tapStart.x,i=e.clientY-this._tapStart.y,n=performance.now()-this._tapStart.t;if(this._tapStart=null,!(Math.hypot(t,i)>=9||n>=420)){if(this._config.enable_node_inspection&&this._engine){let r=this._engine.pickNodeAt(e.clientX,e.clientY,18);if(r){this._selectNode(r);return}if(this._selectedNode){this._clearSelection();return}}this._config.assist_pipeline&&this._assist.toggle()}}),this._host.addEventListener("pointercancel",()=>{this._tapStart=null}))}async _connectAndStart(){if(!(!this._hass||!this._hass.connection))try{let e=await this._hass.connection.sendMessagePromise({type:"neural_matrix/get_graph",layout:this._config.sphere_layout||"compact"});if(!this._host)return;this._engine=new No(this._host,e,this._config),this._engine._onAiStateChange=t=>this._updateEdgeGlow(t),this._hass&&this._hass.states&&(this._engine.syncInitialStatesFromHass(this._hass.states),this._syncHassStatesDiff(this._hass.states)),this._unsubPulses=await this._hass.connection.subscribeMessage(async t=>{if(!this._engine)return;if(t.kind==="graph_updated"){try{let n=await this._hass.connection.sendMessagePromise({type:"neural_matrix/get_graph",layout:this._config.sphere_layout||"compact"});this._cachedTimerEids=null,this._cachedSatelliteEids=null,this._engine?.setGraphData(n),this._hass?.states&&this._engine?.syncInitialStatesFromHass(this._hass.states)}catch{}return}if(t.kind==="ai_subtitle"){!this._assist?.isActive&&t.text&&this._showSubtitle(t.role||"ai",t.text);return}let i=t.node_id||t.automation_id||t.from;i&&this._recentEventTimes.set(i,performance.now()),!(t.kind==="ai_cycle"&&this._assist?.isActive)&&this._engine.handleLiveEvent(t)},{type:"neural_matrix/subscribe_pulses"})}catch(e){let t=String(e?.code||"").toLowerCase(),i=String(e?.message||"").toLowerCase();if(this._host&&(t==="unauthorized"||i.includes("unauthorized"))){this._renderAdminRequiredNotice();return}console.error("[neural-matrix-card] Connection failed:",e)}}_renderAdminRequiredNotice(){if(!this._host)return;let e=Gi(this._config?.language,this._hass);this._host.textContent="";let t=document.createElement("div");t.style.cssText=["position:absolute","inset:0","display:flex","flex-direction:column","align-items:center","justify-content:center","text-align:center","padding:24px","box-sizing:border-box","color:rgba(255,232,190,0.92)","font-family:system-ui,-apple-system,sans-serif","gap:8px"].join(";");let i=document.createElement("div");i.style.cssText="font-size:15px;font-weight:600;letter-spacing:0.02em;color:#ffd07a;",i.textContent=Ct(e,"admin_required_title");let n=document.createElement("div");n.style.cssText="font-size:13px;line-height:1.45;max-width:360px;color:rgba(255,232,190,0.72);",n.textContent=Ct(e,"admin_required_body"),t.appendChild(i),t.appendChild(n),this._host.appendChild(t)}},M_=Rc(us);customElements.get("neural-matrix-card")||customElements.define("neural-matrix-card",Fo);customElements.get("neural-matrix-card-editor")||customElements.define("neural-matrix-card-editor",M_);window.customCards=window.customCards||[];window.customCards.push({type:"neural-matrix-card",name:"Neural Matrix",description:"Interactive 3D holographic neural matrix visualizing live Home Assistant automations, switches, sensors, devices, router traffic, and Assist AI.",preview:!0});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

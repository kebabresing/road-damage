var Vr=Object.defineProperty;var Kr=(t,e,a)=>e in t?Vr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var St=(t,e,a)=>Kr(t,typeof e!="symbol"?e+"":e,a);import{r as ue,j as Y,a as Zr}from"./react-vendor-BgWCUZd2.js";import{_ as Jr,F as Qr,a as es,S as ts,b as as,c as ns,s as os,d as rs,e as ss,B as is,A as ls,f as cs,g as us,h as hs,i as ds,j as fs,k as ms,D as ps,l as gs,m as xs,n as vs,o as ws,p as bs,q as ys}from"./ui-sdk-d0R8SR5u.js";const Mt={stepDur:130,stagger:90,ease:[.35,-.02,.43,1],sideScale:.7,sideOffset:.52,sideOpacity:.17,centerScale:.9,centerBlur:.042,anticDur:100,anticScale:.94,anticLift:.125,landDur:740,landPeak:1.03},Ms=t=>Math.max(.067*t,.171*t-2.1),Pn=50*Math.PI/180,Es=120,yr=1.8,Ss=.6,Rs=.29,Ts=200,ks=`
.t-reel{--reel-cell:1.2em;display:inline-flex;align-items:center;height:var(--reel-cell);font-variant-numeric:tabular-nums;white-space:pre}
.t-reel-col{position:relative;display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
.t-reel-sizer{visibility:hidden}
.t-reel-digit{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;will-change:transform,filter,opacity}
.t-reel-sep{display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
@media (prefers-reduced-motion:reduce){.t-reel-digit{filter:none!important}}
`;function As([t,e,a,r]){const o=(n,s,c)=>3*n*c*(1-c)*(1-c)+3*s*c*c*(1-c)+c*c*c;return n=>{if(n<=0)return 0;if(n>=1)return 1;let s=0,c=1,l=n;for(let h=0;h<20;h++)o(t,a,l)<n?s=l:c=l,l=(s+c)/2;return o(e,r,l)}}const Cs=As(Mt.ease);function Bo(t){return t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)}function Mr(t){return t>=1?0:Math.exp(-3*t)*Math.cos(3*Math.PI*t)*(1-t)}const Fs=(()=>{let t=0;for(let e=1;e<400;e++)t=Math.min(t,Mr(e/400));return-t})(),Ls=t=>t>="0"&&t<="9";function Bs(t,e){t.replaceChildren();const a=[];for(const r of e){if(!Ls(r)){const c=document.createElement("span");c.className="t-reel-sep",c.textContent=r,t.appendChild(c);continue}const o=document.createElement("span");o.className="t-reel-col";const n=document.createElement("span");n.className="t-reel-sizer",n.textContent="0",o.appendChild(n);const s=[];for(let c=0;c<10;c++){const l=document.createElement("span");l.className="t-reel-digit",l.textContent=String(c),o.appendChild(l),s.push(l)}t.appendChild(o),a.push({cells:s,digit:+r,pos:+r,from:+r,total:0,dir:1,start:0,carried:!1,done:!0})}return a}function Dn(t,e){t.pos=e,t.cells.forEach((a,r)=>{a.style.transform="none",a.style.filter="none",a.style.zIndex="",a.style.opacity=r===e?"1":"0"})}function Er(t,e){const a=Math.min(t*Pn,Math.PI/2),r=(Math.cos(a)-Math.cos(Pn))/(1-Math.cos(Pn));return{angle:a,scale:Mt.sideScale+(e-Mt.sideScale)*r,back:t<=1?1+(Mt.sideOpacity-1)*t:Mt.sideOpacity*(1-(t-1)/(yr-1))}}function Ps(t,e,a,r,o,n){const s=o.offset/Math.sin(Pn);t.cells.forEach((c,l)=>{let h=((l-e)%10+10)%10;h>5&&(h-=10);const d=Math.abs(h);if(d>=yr){c.style.opacity="0";return}const f=Er(d,r);let w=(h<0?1:-1)*s*Math.sin(f.angle);const M=(o.centerBlur+(o.sideBlur-o.centerBlur)*Math.min(d,1))*a,_=Math.max(0,Math.min(1,(d-.3)/.5));let O=f.back*(1-(1-a)*_),N=f.scale,k=100-Math.round(d*10);n&&l===t.digit&&(w=w*n.arrive+n.lift,N=n.scale,O=n.opacity,k=200),c.style.transform=`translateY(${w.toFixed(2)}px) scale(${N.toFixed(4)})`,c.style.filter=M>.01?`blur(${M.toFixed(2)}px)`:"none",c.style.opacity=O.toFixed(3),c.style.zIndex=String(k)})}function qn(t,e,a){if(t.done)return!1;const r=e-t.start;if(r<=0)return!0;const o=t.total>0?r/(t.total*Mt.stepDur):1,n=t.total*(1-(t.carried?Math.min(1,o):Cs(o))),s=t.from+t.dir*(t.total-n);t.pos=s;const c=t.carried?1:Math.min(1,r/Es);t.landAt===void 0&&n<Ss&&(t.landAt=e);const l=t.landAt===void 0?-1:e-t.landAt;if(l>=Mt.anticDur+Mt.landDur)return Dn(t,t.digit),t.done=!0,!1;const h=1+(Mt.centerScale-1)*c;let d=c,f=null;if(l>=0){t.landFrom||(t.landFrom=Er(n,h));const w=1-Bo(l/(Mt.anticDur+Mt.landDur*Rs));if(l<Mt.anticDur){const M=Bo(l/Mt.anticDur);f={scale:t.landFrom.scale+(Mt.anticScale-t.landFrom.scale)*M,lift:-a.anticLift*M,opacity:t.landFrom.back+(1-t.landFrom.back)*M,arrive:w}}else{const M=l-Mt.anticDur,_=M/Mt.landDur,O=Mr(_);f={scale:_<1/6?1+(Mt.anticScale-1)*O:1-(Mt.landPeak-1)*O/Fs,lift:-a.anticLift*O,opacity:1,arrive:w},d=1-Math.min(1,M/Ts)}}return Ps(t,s,d,h,a,f),!0}function Ds({value:t,follow:e=!1,locales:a,format:r,className:o}){const n=new Intl.NumberFormat(a,r).format(t),s=ue.useRef(null),c=ue.useRef(n).current,l=ue.useRef({text:n,value:t,cols:null,raf:0});return ue.useEffect(()=>{const h=s.current;if(!h)return;const d=l.current;if(d.cols&&n===d.text){d.value=t;return}cancelAnimationFrame(d.raf);const f=d.cols,w=Bs(h,n),M=e&&t<d.value?-1:1,_=d.text.replace(/\D/g,"");if(d.cols=w,d.text=n,d.value=t,!f||matchMedia("(prefers-reduced-motion: reduce)").matches){w.forEach(p=>Dn(p,p.digit));return}const O=parseFloat(getComputedStyle(h).fontSize)||16,N={offset:Mt.sideOffset*O,sideBlur:Ms(O),centerBlur:Mt.centerBlur*O,anticLift:Mt.anticLift*O},k=performance.now();w.forEach((p,g)=>{const z=w.length-1-g,T=f[f.length-1-z];if(p.carried=!!T&&!T.done,T&&p.carried&&T.digit===p.digit&&T.start<=k){Object.assign(p,{from:T.from,total:T.total,dir:T.dir,start:T.start,carried:T.carried,landAt:T.landAt,landFrom:T.landFrom,done:!1}),qn(p,k,N);return}p.from=p.carried?(T.pos%10+10)%10:+(_[_.length-1-z]??0),p.dir=M,p.total=((p.digit-p.from)*M%10+10)%10,p.carried&&p.total>9.5&&(p.dir=-M,p.total=10-p.total),p.start=p.carried?k:k+g*Mt.stagger,p.done=!p.carried&&p.from===p.digit,p.done?Dn(p,p.digit):p.carried?qn(p,k+.01,N):Dn(p,p.from)});const C=()=>{const p=performance.now();let g=!1;for(const z of w)qn(z,p,N)&&(g=!0);g&&(d.raf=requestAnimationFrame(C))};C()},[n,t,e]),ue.useEffect(()=>()=>cancelAnimationFrame(l.current.raf),[]),Y.jsxs("span",{className:o,children:[Y.jsx("style",{href:"glass-counter",precedence:"default",children:ks}),Y.jsx("span",{ref:s,"aria-hidden":!0,className:"t-reel",suppressHydrationWarning:!0,children:c}),Y.jsx("span",{className:"sr-only",children:n})]})}function Po(t,e,a,r,o,n){const s=Math.max(0,Math.min(n,r/2,o/2));t.beginPath(),t.roundRect(e,a,Math.max(r,0),Math.max(o,0),s)}function _s(t,e){const{x:a,y:r,length:o,height:n,fillEnd:s}=e;Po(t,a,r-n/2,o,n,n/2),t.fillStyle=e.track,t.fill();const c=Math.max(a+n,s);s<=a||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Po(t,a,r-n/2,c-a,n,n/2),t.fillStyle=e.accent,t.fill(),t.restore())}function zs(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function Do(t,e,a,r,o){const n=t.x-e;if(r>.9995){const c=t.v+a*n,l=Math.exp(-a*o);t.x=e+(n+c*o)*l,t.v=(t.v-a*c*o)*l}else{const c=a*Math.sqrt(1-r*r),l=(t.v+r*a*n)/c,h=Math.exp(-r*a*o),d=Math.cos(c*o),f=Math.sin(c*o),w=(n*d+l*f)*h;t.x=e+w,t.v=h*c*(l*d-n*f)-r*a*w}const s=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return s&&(t.x=e,t.v=0),!s}const _o={omega:16,zeta:.6},na=(t,e,a)=>t+(e-t)*a,_n=t=>Math.max(0,Math.min(1,t)),Sr={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function Ns(t,e,a,r,o=Sr){const n=Math.max(-.12,Math.min(1.15,t)),s=_n(t),c=na(e.w/2,a.w/2,n),l=na(e.h/2,a.h/2,n),h=r*(1-s),d=1-h;return{hx:c,hy:l,radius:Math.min(na(e.h/2,o.cornerRadius,s),Math.min(c,l)-1),bevel:Math.max(na(e.h*.42,o.bevelWidth,s),2),refract:na(o.restRefraction,o.refraction,s)*na(.06,1,d),mag:o.magnification*s,disp:o.dispersion*d,blurCenter:na(o.blurCenter,o.frostBlur,h),blurEdge:na(o.blurEdge,o.frostBlur,h),frost:h,rim:o.rimIntensity*na(.04,1,d),caustic:o.causticStrength*d,inner:o.innerShading*d,topRefl:o.topReflection*d,shadowOpacity:o.shadowOpacity*na(.55,1,s)*d,shadowSoftness:o.shadowSoftness*na(.6,1,s),shadowOffset:o.shadowOffset*na(.5,1,s)}}function Is(t){const e=ue.useRef(null),a=ue.useRef(t);a.current=t;const r=ue.useRef(null);ue.useEffect(()=>{const s=e.current;if(!s)return;let c=!1;return Jr(async()=>{const{getGlassRuntime:l}=await Promise.resolve().then(()=>ii);return{getGlassRuntime:l}},void 0).then(({getGlassRuntime:l})=>l()).then(l=>l.createView(s,()=>a.current)).then(l=>{c?l.dispose():r.current=l}).catch(l=>console.warn("Liquid glass renderer unavailable",l)),()=>{var l;c=!0,(l=r.current)==null||l.dispose(),r.current=null}},[]),ue.useEffect(()=>{var s;(s=r.current)==null||s.invalidate()});const o=ue.useCallback(()=>{var s;return(s=r.current)==null?void 0:s.invalidate()},[]),n=ue.useCallback(()=>{var s;return((s=r.current)==null?void 0:s.stats())??{renders:0,ms:0}},[]);return{canvasRef:e,invalidate:o,stats:n}}const Us={sun:{circles:[[12,12,4]],paths:["M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"]},moon:{paths:["M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"]},plus:{paths:["M12 5v14M5 12h14"]},minus:{paths:["M5 12h14"]},check:{paths:["m5 12.5 4.5 4.5L19 7.5"]},close:{paths:["M6 6l12 12M18 6 6 18"]},search:{circles:[[11,11,6.5]],paths:["m16 16 4.5 4.5"]},"arrow-right":{paths:["M4.5 12h15M13.5 6l6 6-6 6"]},"chevron-down":{paths:["m6 9 6 6 6-6"]},settings:{circles:[[12,12,3]],paths:["M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"]},bell:{paths:["M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z","M13.7 20.5a2 2 0 0 1-3.4 0"]},volume:{paths:["M11 5 6 9H2.5v6H6l5 4V5Z","M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"]},sparkle:{paths:["M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"]}};function zo({name:t="sparkle",size:e=15,strokeWidth:a=2,className:r}){var n;const o=Us[t];return Y.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:r,children:[(n=o.circles)==null?void 0:n.map(([s,c,l])=>Y.jsx("circle",{cx:s,cy:c,r:l},`${s}-${c}-${l}`)),o.paths.map(s=>Y.jsx("path",{d:s},s))]})}function Os(t,e){const[a,r]=ue.useState(t);return ue.useEffect(()=>r(t),[t]),[a,n=>{r(n),e==null||e(n)}]}function Ws(){const t=ue.useRef(null),[e,a]=ue.useState({width:0,height:0});return ue.useEffect(()=>{const r=t.current;if(!r)return;const o=()=>a({width:r.offsetWidth,height:r.offsetHeight});o();const n=new ResizeObserver(o);return n.observe(r),()=>n.disconnect()},[]),[t,e]}const No=32,zn={w:245,h:120},no={w:132,h:68},Xs=22,$s=no.h/zn.h,oa={x:80,top:80,bottom:220},jn={sm:8,md:12,lg:18,xl:26};function cc({value:t=50,onChange:e,min:a=0,max:r=100,step:o=1,label:n="Volume",name:s,theme:c,color:l,size:h="md",startIcon:d="none",endIcon:f="none",showValue:w=!0,restFrost:M=1,lensScale:_=1,refraction:O=37,dispersion:N=.12,rimIntensity:k=.55,magnification:C=0,motionStretch:p=3,motionSmoothing:g=30,pressSpeed:z=_o.omega,pressBounce:T=1-_o.zeta}){const[se,K]=Os(t,e),[ne,{width:te}]=Ws(),x=jn[h]/No,E=Math.max(te/x,1),R=no.h*x+8,W=r>a?_n((se-a)/(r-a)):0,A=ue.useRef({value:{x:W,v:0},press:{x:0,v:0},stretch:0,pressed:!1}),X=ue.useRef(null),F=Math.min(1,Math.max($s,_))||1,P={...Sr,refraction:O,dispersion:N,rimIntensity:k,magnification:C},B=F===1?P:zs(P,F),U=F===1?zn:{w:zn.w*F,h:zn.h*F},Te=()=>{const V=A.current,ee=Ns(V.press.x,no,U,M,B),fe=_n(V.press.x),we=ee.hx*(1-.44*fe);return{lens:ee,x:Math.min(E-we,Math.max(we,V.value.x*E-Xs*F*fe))}},{canvasRef:de}=Is({width:te+oa.x*2*x,height:(oa.top+oa.bottom)*x,unit:x,cursorLight:!0,step(V,ee){const fe=A.current,we=fe.pressed?1:0;if(ee)return fe.value={x:W,v:0},fe.press={x:we,v:0},fe.stretch=0,!1;const ge=Do(fe.value,W,Math.max(g,.01),1,V),it=fe.value.v*E,I=Math.max(-.04,Math.min(.04,it*3e-5*p));fe.stretch+=(I-fe.stretch)*Math.min(1,V*18);const lt=Math.min(1,Math.max(.05,1-T)),Ye=Do(fe.press,we,Math.max(z,.01),lt,V);return ge||Ye||Math.abs(fe.stretch)>1e-4},draw(V,ee,fe){const we=A.current;_s(V,{x:oa.x*x,y:oa.top*x,length:te,height:No*x,fillEnd:(oa.x+we.value.x*E)*x,track:fe.track,accent:l??fe.accent});const{lens:ge,x:it}=Te();return{...ge,x:oa.x+it,y:oa.top,stretchX:1+Math.abs(we.stretch),stretchY:1-Math.abs(we.stretch)*.45,shiftX:we.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}),j=V=>{const ee=a+_n(V)*(r-a);K(os(ee,{min:a,max:r,step:o}).value)},ke=V=>V.clientX-V.currentTarget.getBoundingClientRect().left,_e=V=>{if(V.button!==0||X.current)return;V.currentTarget.setPointerCapture(V.pointerId),A.current.pressed=!0;const ee=ke(V),{lens:fe,x:we}=Te();let ge=W;Math.abs(ee/x-we)>fe.hx+8&&(ge=ee/te,j(ge)),X.current={id:V.pointerId,startX:ee,startFraction:ge,before:se,moved:!1},V.preventDefault()},Ie=V=>{const ee=X.current;if(!ee||V.pointerId!==ee.id)return;const fe=ke(V)-ee.startX;Math.abs(fe)>3&&(ee.moved=!0),j(ee.startFraction+fe/te)},re=V=>{const ee=X.current;ee&&V.pointerId!==ee.id||(ee&&V.type==="pointercancel"&&!ee.moved&&K(ee.before),X.current=null,A.current.pressed=!1)};return Y.jsxs(Qr,{"data-theme":c,className:"flex w-full max-w-md flex-col gap-2",children:[(n||w)&&Y.jsxs("div",{className:"flex items-center justify-between px-1 text-[13px] font-medium",children:[Y.jsx(es,{className:"text-neutral-900 dark:text-white",children:n}),w&&Y.jsx(Ds,{value:se,format:{maximumFractionDigits:20},follow:!0,className:"text-neutral-500"})]}),Y.jsxs(ts,{value:se,onValueChange:V=>K(V),min:a,max:r,step:o,largeStep:(r-a)/10,name:s,className:"flex items-center gap-4 text-neutral-500",children:[d!=="none"&&Y.jsx(zo,{name:d,size:Math.max(14,jn[h]+4),className:"relative z-10"}),Y.jsxs(as,{ref:ne,onPointerDown:_e,onPointerMove:Ie,onPointerUp:re,onPointerCancel:re,className:"relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",style:{height:R},children:[Y.jsx("canvas",{ref:de,"aria-hidden":"true",className:"pointer-events-none absolute",style:{left:-80*x,top:R/2-oa.top*x,width:te+oa.x*2*x,height:(oa.top+oa.bottom)*x}}),Y.jsx(ns,{className:"pointer-events-none size-px"})]}),f!=="none"&&Y.jsx(zo,{name:f,size:Math.max(14,jn[h]+4),className:"relative z-10"})]})]})}function Lt(t,e,{omega:a,zeta:r},o){const n=t.x-e;if(r>.9995){const l=t.v+a*n,h=Math.exp(-a*o);t.x=e+(n+l*o)*h,t.v=(t.v-a*l*o)*h}else{const l=a*Math.sqrt(1-r*r),h=(t.v+r*a*n)/l,d=Math.exp(-r*a*o),f=Math.cos(l*o),w=Math.sin(l*o),M=(n*f+h*w)*d;t.x=e+M,t.v=d*l*(h*f-n*w)-r*a*M}const s=Math.max(1,Math.abs(e)),c=Math.abs(t.x-e)<5e-4*s&&Math.abs(t.v)<.005*s;return c&&(t.x=e,t.v=0),!c}const pn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ve={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},oo={...pn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Hs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...pn});({...oo});const Ct={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Jt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ft={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},ka={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Rr(t){return Math.min(Math.max(ka.reach*t,ka.reachMin),Math.max(ka.reachMin,ka.reachMax))}const ga={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Nn=new WeakSet,Gs=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Io(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}const at=(t,e,a)=>t+(e-t)*a,J=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),xa=(t,e,a)=>{const r=J((a-t)/(e-t));return r*r*(3-2*r)},Va=(t,e,a)=>[at(t[0],e[0],a),at(t[1],e[1],a),at(t[2],e[2],a)],qs=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,js=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function xn(t){for(let e=t;e;e=e.parentElement){const a=getComputedStyle(e).backgroundColor;if(js(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const mn=120,Uo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ys=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Vs=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Ks=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Zs(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const a=(i,u)=>{const v=e.createShader(i);return v?(e.shaderSource(v,u),e.compileShader(v),v):null},r=a(e.VERTEX_SHADER,Ys),o=a(e.FRAGMENT_SHADER,Ks),n=e.createProgram();if(!r||!o||!n)return null;if(e.attachShader(n,r),e.attachShader(n,o),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){for(const i of[r,o])e.getShaderParameter(i,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(i));return null}e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const s=e.getAttribLocation(n,"a");e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);const c=()=>{const i=document.createElement("canvas");return{canvas:i,ctx:i.getContext("2d")}},l=i=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},h=i=>{const u=e.createTexture();return e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(i),i&&e.generateMipmap(e.TEXTURE_2D),u},d=c(),f=(i,u,v,y)=>i.tex&&i.w===u&&i.h===v?(e.bindTexture(e.TEXTURE_2D,i.tex),!1):(i.tex&&e.deleteTexture(i.tex),i.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,i.tex),l(y),e.texStorage2D(e.TEXTURE_2D,y?Math.floor(Math.log2(Math.max(u,v)))+1:1,e.RGBA8,u,v),i.w=u,i.h=v,!0),w=(i,u,v,y)=>{const L=u.width,S=u.height;if(f(i,L,S,v)&&(y=null),y&&d.ctx){const m=Math.min(L,Math.max(d.canvas.width,y.w)),b=Math.min(S,Math.max(d.canvas.height,y.h));(d.canvas.width!==m||d.canvas.height!==b)&&(d.canvas.width=m,d.canvas.height=b),y={x:Math.min(y.x,L-m),y:Math.min(y.y,S-b),w:m,h:b};const oe=d.ctx;oe.globalCompositeOperation="copy",oe.imageSmoothingEnabled=!1,oe.drawImage(u,y.x,y.y,y.w,y.h,0,0,y.w,y.h),e.texSubImage2D(e.TEXTURE_2D,0,y.x,S-y.y-y.h,e.RGBA,e.UNSIGNED_BYTE,d.canvas)}else y=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,u);return v&&e.generateMipmap(e.TEXTURE_2D),y??null},M=c(),_=c();if(!M.ctx||!_.ctx)return null;const O=12,N=new Map;let k=0;const C=(i,u)=>{const v=c();return v.canvas.width=i,v.canvas.height=u,v},p=(i,u,v,y)=>{const L=`${i}x${u}|${v}x${y}`;let S=N.get(L);if(!S){if(N.size>=O){let m="",b=1/0;for(const[he,Ae]of N)Ae.used<b&&([m,b]=[he,Ae.used]);const oe=N.get(m);for(const he of oe?[oe.back,oe.front]:[])he&&(he.canvas.width=he.canvas.height=0);N.delete(m)}N.set(L,S={back:C(i,u),front:null,used:0})}return v&&!S.front&&(S.front=C(v,y)),S.used=++k,S},g={most:2},z=(i,u)=>{var L,S;const v=i.refraction;if(!v||(L=i.blob)!=null&&L.material||J(v.blurMix??1)<1)return 0;const y=Math.max(0,v.blur??0)*Math.min(1,Math.max(.05,((S=i.tune)==null?void 0:S.frostEdge)??1))*u;return y>0?J(Math.floor(Math.log2(y*.8)-.5),0,g.most):0},T=new Map,se=c();if(!se.ctx)return null;const K=[],ne=new Map,te=.5,x=new Set,E=.25,R=2,W=document.createElement("canvas"),A=W.getContext("2d",{willReadFrequently:!0}),X=i=>{if(!A)return null;const u=Math.max(1,Math.round(i.width*E)),v=Math.max(1,Math.round(i.height*E));return(W.width<u||W.height<v)&&(W.width=Math.max(W.width,u),W.height=Math.max(W.height,v)),A.globalCompositeOperation="copy",A.imageSmoothingQuality="high",A.drawImage(i,0,0,i.width,i.height,0,0,u,v),A.getImageData(0,0,u,v).data},F=(i,u)=>{if(i.length!==u.length)return!0;for(let v=0;v<i.length;v++)if(Math.abs(i[v]-u[v])>R)return!0;return!1};let P;const B=()=>{if(P!==void 0)return P;P=null;const i=a(e.FRAGMENT_SHADER,Vs),u=e.createProgram(),v=e.createFramebuffer();return!i||!u||!v||(e.attachShader(u,r),e.attachShader(u,i),e.bindAttribLocation(u,s,"a"),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))?null:(e.useProgram(u),e.uniform1i(e.getUniformLocation(u,"uWas"),4),e.uniform1i(e.getUniformLocation(u,"uNext"),5),e.useProgram(n),P={program:u,at:e.getUniformLocation(u,"uMix"),fbo:v,sure:!1})},U=i=>{[i.pic,i.next]=[i.next,i.pic],i.since=0},Te=(i,u,v,y)=>{const L=B();if(!L)return U(i);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,i.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,i.next.tex),e.activeTexture(e.TEXTURE2),f(i.pic,i.w,i.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,L.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i.pic.tex,0),!L.sure&&(L.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),P=null,U(i);e.viewport(0,0,i.w,i.h),e.useProgram(L.program),e.uniform4f(L.at,i.dx,i.dy,u,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(n),e.viewport(0,0,v,y),e.generateMipmap(e.TEXTURE_2D)},de=400,j=2e3;let ke=!1,_e=!1;const Ie={back:h(!0),front:h(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ie.front),e.activeTexture(e.TEXTURE0);const re=120,V={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(n,"uBack"),0),e.uniform1i(e.getUniformLocation(n,"uFront"),1),e.uniform1i(e.getUniformLocation(n,"uAround"),2);const ee={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(n,"uFrostPic"),3);const fe=e.getUniformLocation(n,"uFrostPass");let we=0;const ge={tex:null,fbo:null,w:0,h:0,broken:!1},it=(i,u)=>{if(ge.broken)return!1;if(ge.tex&&ge.w>=i&&ge.h>=u)return!0;const v=Math.max(ge.w,i),y=Math.max(ge.h,u);return ge.tex&&e.deleteTexture(ge.tex),ge.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ge.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,v,y),ge.fbo??(ge.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ge.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ge.tex,0),ge.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ge.w=v,ge.h=y,!ge.broken},I=new Map,lt=i=>(I.has(i)||I.set(i,e.getUniformLocation(n,i)),I.get(i)??null),Ye=[],ct=[],xt=[],$=(i,u,v,y,L)=>{ct.push(i),xt.push(v===void 0?1:y===void 0?2:L===void 0?3:4),Ye.push(u,v??0,y??0,L??0)},qe=new Map,Ke=()=>{for(let i=0;i<ct.length;i++){const u=i*4,v=Ye[u],y=Ye[u+1],L=Ye[u+2],S=Ye[u+3];let m=qe.get(ct[i]);if(m&&m[0]===v&&m[1]===y&&m[2]===L&&m[3]===S)continue;m?[m[0],m[1],m[2],m[3]]=[v,y,L,S]:qe.set(ct[i],m=[v,y,L,S]);const b=lt(ct[i]);xt[i]===1?e.uniform1f(b,v):xt[i]===2?e.uniform2f(b,v,y):xt[i]===3?e.uniform3f(b,v,y,L):e.uniform4f(b,v,y,L,S)}},ia=new WeakMap,mt=new Set,vt=window.matchMedia("(prefers-reduced-motion: reduce)");let Bt=!1;const Pt=document.createElement("canvas");Pt.width=Pt.height=1;const ut=Pt.getContext("2d",{willReadFrequently:!0}),pt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,D=new Map,ae=i=>{if(!ut)return[1,1,1,1];const u=pt.test(i)&&!/currentcolor/i.test(i),v=u?D.get(i):void 0;if(v)return[v[0],v[1],v[2],v[3]];const y=document.createElement("span");y.style.color=i,document.body.appendChild(y);const L=getComputedStyle(y).color;y.remove(),ut.clearRect(0,0,1,1),ut.fillStyle=L,ut.fillRect(0,0,1,1);const[S,m,b,oe]=ut.getImageData(0,0,1,1).data;return u&&(D.size>400&&D.clear(),D.set(i,[S/255,m/255,b/255,oe/255])),[S/255,m/255,b/255,oe/255]},q={x:0,y:0,active:!1,moved:!1,mix:0},Q={x:0,y:0,over:null,id:-1},ce=new Map;let je=!1;const Re=i=>i.canvas.parentElement,ht=i=>!!i.blob&&Math.abs(Q.x-(i.sx-i.bodyX+i.blob.x))<=i.blob.hx&&Math.abs(Q.y-(i.sy+i.blob.y))<=i.blob.hy,gt=(i,u)=>{if((Math.abs(Q.x-u.sx)>u.hx||Math.abs(Q.y-u.sy)>u.hy)&&!ht(u))return!1;if(u.free)return!0;const v=Re(i);return!!v&&Q.over instanceof Node&&v.contains(Q.over)&&!v.matches(':disabled, [data-disabled], [aria-disabled="true"]')},me=i=>{const u=Re(i);for(const[v,y]of ce){const L=Re(v);if(v!==i&&!y.free&&v.visible&&u&&L&&L!==u&&u.contains(L)&&gt(v,y))return!1}return!0},Ue=(i,u,v)=>{const y=ce.get(i);if(!y)return!1;const L=y.press||y.key,S=L?Ct.press:0;if(v){const m=y.glow.x!==S;return y.glow.x=S,y.glow.v=0,m}return Lt(y.glow,S,L?{omega:2*Math.PI/Math.max(Ct.rise,.01),zeta:J(1-Ct.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ct.fade,.01),zeta:1},u)},Fe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",le=new Map,pe=(i,u=!1)=>{if(u)return{...pe(i),...Hs};if(i<=0)return pn;if(i>=1)return oo;const v={...pn};for(const y of Object.keys(v))v[y]=at(pn[y],oo[y],i);return v},ye=(i,u,v,y,L,S=!1,m=!1)=>{const b=Re(i);if(!b)return null;let oe=le.get(i);oe||le.set(i,oe={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const he=b.getBoundingClientRect();oe.glow.x<.08&&(oe.spread.x=oe.spread.v=0),oe.x=u===void 0?0:J(u-(he.left+he.width/2),-he.width/2,he.width/2),oe.y=v===void 0?0:J(v-(he.top+he.height/2),-he.height/2,he.height/2),oe.choice=!!y,oe.halo=S,oe.brief=m,oe.height=(y??L??b).offsetHeight,oe.small=y?0:1-xa(2,2.4,(L??b).offsetWidth/Math.max(oe.height,1));const Ae=pe(oe.small,oe.brief);return oe.level=Math.min(Math.max(oe.glow.x,0)+(y?Ae.select:1),Ae.stack),oe.hold=Ae.hold,ot(),oe},Se=(i,u,v)=>{const y=le.get(i);if(!y)return!1;if(v){const he=y.glow.x!==0;return y.glow.x=y.glow.v=y.spread.x=y.spread.v=y.hold=0,he}const L=y.by!==-1||y.key||y.hold>0,S=y.hold>0;y.hold=Math.max(0,y.hold-u);const m=pe(y.small,y.brief),b=Lt(y.glow,L?y.level:0,{omega:L?m.riseSpeed:m.fadeSpeed,zeta:1},u),oe=Lt(y.spread,L||y.glow.x>.004?1:0,{omega:m.spreadSpeed,zeta:1},u);return S||b||oe&&y.glow.x>.004},ve=i=>{const u=le.get(i);if(!u||u.glow.x<=.004)return;const v=pe(u.small,u.brief),y=Math.max(.5,i.grow??1),L=J(u.spread.x),S=u.choice?v.selectReach+v.selectSpread*L:v.reach+v.spread*L;return{x:u.x/y,y:u.y/y,r:u.height*S,amount:Math.max(0,u.glow.x)*v.amount,blob:1,halo:u.halo?{around:"body",amount:v.halo}:void 0}},Me=new Map,Ne=i=>{let u=Me.get(i);return u||Me.set(i,u={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),u},We=(i,u)=>{const v=i.getBoundingClientRect();return{x:v.left+v.width/2-u.x.x,y:v.top+v.height/2-u.y.x}},Ut=(i,u)=>{u.by=null,i.held=!1},fa=(i,u,v)=>{const y=Me.get(i);if(!y&&i.grow===void 0)return!1;const L=Re(i);if(!L)return!1;const S=y??Ne(i);S.by&&i.pull!==!0&&Ut(i,S);let m=1,b=1,oe=!1;if(v)S.x.x=S.x.v=S.y.x=S.y.v=S.driftX=S.driftY=0;else if(S.by||S.x.x!==0||S.y.x!==0||S.x.v!==0||S.y.v!==0||S.driftX!==0||S.driftY!==0){const $e=Math.max(L.offsetWidth,1),De=Math.max(L.offsetHeight,1),st=Math.max($e,De),He=st<=ft.smallUntil;let Xe=0,Ge=0;const be=S.by;if(be){const ze=We(L,S),Oe=He?be.nowX-be.x-(ze.x-be.cx):be.nowX-J(be.nowX,ze.x-$e/2,ze.x+$e/2),kt=He?be.nowY-be.y-(ze.y-be.cy):be.nowY-J(be.nowY,ze.y-De/2,ze.y+De/2),ua=He?ft.smallReach+ft.smallReachPerPx*st:Math.min(ft.reachMax,ft.reach+ft.reachPerPx*st);Xe=Io(Oe,ua,ft.resistance),Ge=Io(kt,ua,ft.resistance),u>0&&(S.driftX+=((ze.x-be.lastX)/u-S.driftX)*Math.min(1,u*ft.driftIn),S.driftY+=((ze.y-be.lastY)/u-S.driftY)*Math.min(1,u*ft.driftIn)),be.lastX=ze.x,be.lastY=ze.y}else S.driftX=Math.abs(S.driftX)<1?0:S.driftX*Math.exp(-u*ft.driftOut),S.driftY=Math.abs(S.driftY)<1?0:S.driftY*Math.exp(-u*ft.driftOut);const jt=be?{omega:2*Math.PI/(ft.follow+ft.followPerPx*be.size),zeta:1}:{omega:2*Math.PI/ft.release,zeta:1-ft.releaseBounce},Ce=Lt(S.x,Xe,jt,u),et=Lt(S.y,Ge,jt,u),bt=He?ft.smallStretchMax:ft.stretchMax,Ze=(ze,Oe,kt)=>Math.min(bt,ft.stretch*Math.abs(ze.x)/Oe+ft.stretchPerSpeed*Math.abs(ze.v)+ft.stretchPerDrift*Math.abs(kt)),Tt=Ze(S.x,$e,S.driftX),zt=Ze(S.y,De,S.driftY);m=(1+Tt)/Math.sqrt(1+zt),b=(1+zt)/Math.sqrt(1+Tt),oe=!!be||Ce||et||S.driftX!==0||S.driftY!==0}const he=Math.abs(S.x.x)>.01||Math.abs(S.y.x)>.01,Ae=`${S.x.x.toFixed(3)}px`,ie=`${S.y.x.toFixed(3)}px`,G=he?S.own?`calc(${S.own[0]} + ${Ae}) calc(${S.own[1]??"0px"} + ${ie})`:`${Ae} ${ie}`:"",Z=i.grow??1,xe=Math.abs(m-1)<1e-4&&Math.abs(b-1)<1e-4,Le=xe?Z===1?"":Z.toFixed(4):`${(Z*m).toFixed(5)} ${(Z*b).toFixed(5)}`;(G!==S.moved||Le!==S.scaled)&&(oe=!0),G!==S.moved&&(L.style.translate=S.moved=G),Le!==S.scaled&&(L.style.scale=S.scaled=Le);const Ee=i.pulled??(i.pulled={x:0,y:0,sx:1,sy:1});return Ee.x=he?S.x.x:0,Ee.y=he?S.y.x:0,Ee.sx=xe?1:m,Ee.sy=xe?1:b,oe},la=i=>{const u=q.x-i.screenX,v=q.y-i.screenY,y=Math.hypot(u,v),L=i.cursorLight?q.mix:0;return{aim:L>0&&y>.5?Math.round(Math.atan2(v,u)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:L}},ma=(i,u)=>{const v=u.pointerLight!==!1?J(i.glow.x):0;if(v<=0)return null;const y=.2126*u.surface[0]+.7152*u.surface[1]+.0722*u.surface[2],L=i.onBlob&&i.blob?Math.max(i.blob.hx,i.blob.hy):Math.max(u.hx,u.hy),S=J(Ct.size*2*L,Ct.sizeMin,Math.max(Ct.sizeMin,Ct.sizeMax));return[i.x,i.y,S,v*J(at(Ct.strengthDark,Ct.strength,xa(.25,.6,y)))]},Pe=4,Dt=Array.from({length:Pe},(i,u)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(v=>`${v}[${u}]`)),Ft=Array.from({length:Pe},(i,u)=>`uNearPair[${u}]`),dt=Dt[0].length*4+2,Nt=i=>{var u;return i.refraction?i.strength*Math.max(0,((u=i.tune)==null?void 0:u.mirror)??1)*J((1-i.refraction.frost)/.4):0},qt=i=>{const u=i.reflection?J(i.reflection.height*Ve.reach,Ve.reachMin,Math.max(Ve.reachMin,Ve.reachMax)):0;return{deep:Math.max(.01,Ve.depth)*Math.max(1,Math.min(i.hx,i.hy,u||1/0)),reach:Nt(i)>0&&i.reflection?u:0,soft:Math.max(0,Ve.soft)*u}},Rt=new Map;let va=new Set,pa=!1;const Oa=(i,u)=>{const v=Re(i);if(!v||!u||u.width<2||u.height<2)return null;const y=u.scale&&u.scale>0?u.scale:1,L=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)),S=u.refraction?(u.band??0)*u.unit:0;return{v:i,m:u,host:v,g:y,sx:u.screenX,sy:u.screenY,x:u.screenX+u.bodyX*y,y:u.screenY,hx:Math.max(u.hx,.5*u.unit)*y,hy:Math.max(u.hy,.5*u.unit)*y,r:L*y,fr:Math.min(Math.max(L,S),Math.max(0,Math.min(u.hx,u.hy)-.5))*y,rest:mn*u.unit*y,du:u.unit*y}},Wa=i=>Number.parseInt(getComputedStyle(i).zIndex)||0,Ot=(i,u,v,y,L)=>{const S=1/i.du,m=u.m,b=m.refraction,oe=m.border?Math.max(0,m.borderWidth??1):0,he=m.border??m.color;L.push((u.x-i.sx)*S,(u.y-i.sy)*S,u.hx*S,u.hy*S),L.push(u.r*S,u.fr*S,Math.max(v*S,.001),Math.max(m.bevel,2)*u.du*S),L.push(m.color[0],m.color[1],m.color[2],b?J(b.frost):0),L.push(he[0],he[1],he[2],oe>0?J(m.borderAlpha??1):0),L.push(((b==null?void 0:b.refract)??0)*u.du*S,b?1:0,oe*u.g*S,la(m).aim),L.push(m.shadow*m.strength,m.shadowSoftness*u.du*S,m.shadowOffset*u.du*S,u.du*S);const Ae=qt(m),ie=Nt(i.m);L.push(Ae.deep*u.g*S,Ae.reach*u.g*S,Ae.soft*u.g*S,ie>0?Nt(m)/ie:0);const G=m.glow??ve(u.v);G?L.push((u.sx+G.x*u.g-i.sx)*S,(u.sy+G.y*u.g-i.sy)*S,G.r*u.g*S,Math.max(0,G.amount)):L.push(0,0,1,0);const Z=ce.get(u.v),xe=Z?ma(Z,m):null;xe?L.push((u.sx+xe[0]*u.g-i.sx)*S,(u.sy+xe[1]*u.g-i.sy)*S,xe[2]*u.g*S,xe[3]):L.push(0,0,1,0);const[Le,Ee]=[Wa(i.host),Wa(u.host)];L.push((Le!==Ee?Ee>Le:i.host.compareDocumentPosition(u.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,y)},Qt=i=>{const u=[],v=new Set;for(const m of mt){if(m.button!==!0||!m.visible)continue;v.add(m);let b=i.get(m);b===void 0&&i.set(m,b=m.lens(!1));const oe=Oa(m,b);oe&&u.push(oe)}va=v;const y=new Set,L=new Set,S=new Set;for(const m of u){const b=[];for(const G of u){if(G===m||m.host.contains(G.host)||G.host.contains(m.host))continue;const Z=Rr(Math.min(m.rest,G.rest));if(Z<=0)continue;const xe=Math.max(Math.abs(G.x-m.x)-m.hx-G.hx,Math.abs(G.y-m.y)-m.hy-G.hy),Le=Z*(1-xa(.5,1,xe/Z));Le>.05&&b.push({b:G,gap:xe,k:Le,join:(1-xa(Z/4,Z/2,xe))*J(ka.light)})}b.sort((G,Z)=>G.gap-Z.gap);const oe=[],he=[];for(const{b:G,k:Z,join:xe}of b.slice(0,Pe))Ot(m,G,Z,xe,oe),he.push(G.host);const Ae=Rt.get(m.v);(((Ae==null?void 0:Ae.length)??0)!==oe.length||oe.some((G,Z)=>G!==Ae[Z]))&&y.add(m.v),oe.length?(Rt.set(m.v,oe),S.add(m.v)):Rt.delete(m.v);const ie=m.v.near??[];(ie.length!==he.length||he.some(G=>!ie.includes(G)))&&(m.v.near=he.length?he:void 0,L.add(m.v))}for(const m of[...Rt.keys()])S.has(m)||(Rt.delete(m),y.add(m));return{changed:y,regrouped:L}},wa={grain:32,most:.85},Xa=(i,u,v,y,L,S)=>{var st,He;const m=u.refraction;if(!(m!=null&&m.part)||S||(m.blur??0)>0||(m.radial??0)>0||m.bezel&&m.bezel.depth>0||m.magnify<=-1||u.blob||u.droplet&&u.droplet.r>0||(st=u.droplets)!=null&&st.length||i.button===!0&&ka.on&&((He=Rt.get(i))!=null&&He.length))return null;const b=u.unit,oe=m.magnify>=0?1:1/(1+m.magnify),he=Math.max(u.hx,b/2)+2,Ae=Math.max(u.hy,b/2)+2,ie=Math.abs(m.refract)*(1+.35*Math.abs(m.dispersion))*b,G=Math.max(m.blurCenter,m.blurEdge)+Math.log2(Math.max(b*v/2.27,.001)),Z=2**(Math.ceil(Math.max(G,0))+2)+4,xe=(Xe,Ge,be)=>{const jt=Math.max(0,Math.floor(J(Xe*v,0,be)-Z)),Ce=Math.min(be,Math.ceil(J(Ge*v,0,be)+Z)),et=Math.min(be,Math.ceil((Ce-jt)/wa.grain)*wa.grain);return[Math.max(0,Math.min(jt,be-et)),et]},[Le,Ee]=xe(u.cx+Math.min(0,oe*(u.bodyX-he))-ie,u.cx+Math.max(0,oe*(u.bodyX+he))+ie,y),[$e,De]=xe(u.cy-oe*Ae-ie,u.cy+oe*Ae+ie,L);return Ee*De<wa.most*y*L?{x:Le,y:$e,w:Ee,h:De}:null},$a=(i,u)=>!i||!!u&&i.x<=u.x&&i.y<=u.y&&i.x+i.w>=u.x+u.w&&i.y+i.h>=u.y+u.h,rt={pad:3,most:.85},Kt=(i,u,v,y,L,S)=>{var st;if(L||S||i.blob||i.droplet&&i.droplet.r>0||(st=i.droplets)!=null&&st.length)return null;const m=i.unit,b=Math.max(i.hx/m,.5),oe=Math.max(i.hy/m,.5);let he=b,Ae=oe,ie=oe;if(i.shadow*i.strength>0){const He=i.shadowSoftness,Xe=i.shadowOffset;if(!(He>0)||!Number.isFinite(Xe))return null;he=b+1.5*He,Ae=oe+Math.max(0,He-Xe,1.5*He-1.6*Xe),ie=oe+Math.max(0,He+Xe,1.5*He+1.6*Xe)}const G=m*u,Z=(i.cx+i.bodyX)/m,xe=i.cy/m,Le=Math.max(0,Math.floor((Z-he)*G)-rt.pad),Ee=Math.min(v,Math.ceil((Z+he)*G)+rt.pad),$e=Math.max(0,Math.floor((xe-Ae)*G)-rt.pad),De=Math.min(y,Math.ceil((xe+ie)*G)+rt.pad);return Ee>Le&&De>$e&&(Ee-Le)*(De-$e)<rt.most*v*y?{x:Le,y:$e,w:Ee-Le,h:De-$e}:null},Aa=(i,u,v,y,L=!1,S=!1)=>{var go,xo,vo,wo,bo,yo,Mo,Eo,So,Ro,To,ko,Ao,Co;const m=y!==void 0?y:i.lens(u);let b=ia.get(i);if(b||ia.set(i,b={sent:[],box:""}),!m||m.width<2||m.height<2){i.ctx.clearRect(0,0,i.canvas.width,i.canvas.height),b.sent.length=0;return}const oe=`${m.left}|${m.top}|${m.width}|${m.height}`;if(oe!==b.box){b.box=oe;const H=i.canvas.style;H.left=`${m.left}px`,H.top=`${m.top}px`,H.width=`${m.width}px`,H.height=`${m.height}px`}const he=Math.min(window.devicePixelRatio||1,2),Ae=Math.max(2,Math.round(m.width*he)),ie=Math.max(2,Math.round(m.height*he));(i.canvas.width!==Ae||i.canvas.height!==ie)&&(i.canvas.width=Ae,i.canvas.height=ie,b.sent.length=0);const G=m.unit,Z=m.refraction;let xe=!0,Le,Ee;const $e=!!Z&&Z.paint.length>1,De=z(m,he),st=Z!=null&&Z.part?Xa(i,m,he,Ae,ie,De):null;if(Z){Le=T.get(i),Le||T.set(i,Le={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const H=performance.now(),$t=Le.w===Ae&&Le.h===ie&&Le.skip===De,It=$a(Le.held,st);q.active&&Math.abs(q.x-m.screenX)<=m.width/2+V.reach&&Math.abs(q.y-m.screenY)<=m.height/2+V.reach&&(Le.near=H);const Zt=S&&H-Le.near>V.after;if(xe=!v&&$t&&It&&(L||Zt||H-Le.at<re),!xe){const ha=De?Math.max(2,Math.ceil(Ae/2**De)):Ae,da=De?Math.max(2,Math.ceil(ie/2**De)):ie,Et=p(ha,da,$e?Ae:0,$e?ie:0);Et.back.ctx.setTransform(1,0,0,1,0,0),Et.back.ctx.clearRect(0,0,ha,da),De?Et.back.ctx.setTransform(ha/m.width,0,0,da/m.height,0,0):Et.back.ctx.setTransform(he,0,0,he,0,0),$e&&Et.front&&(Et.front.ctx.setTransform(1,0,0,1,0,0),Et.front.ctx.clearRect(0,0,Ae,ie),Et.front.ctx.setTransform(he,0,0,he,0,0)),xe=Z.paint(Et.back.ctx,(Et.front??_).ctx)===!1&&$t&&It,xe||(Ee=Et,Le.w=Ae,Le.h=ie,Le.skip=De,Le.at=H)}}Ye.length=ct.length=xt.length=0;const He=Z?J((1-Z.frost)/.4):0,Xe=m.strength*Math.max(0,((go=m.tune)==null?void 0:go.mirror)??1)*He,Ge=Xe>.001?m.reflection:void 0;if(u&&m.reflection&&!Ge){const H=ne.get(i);H&&(H.due=!0)}let be,jt=!1,Ce,et=-1;if(Ge){let H=ne.get(i);H||(B(),ne.set(i,H={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ce=H;const $t=H,It=J(Ge.height*Ve.reach,Ve.reachMin,Math.max(Ve.reachMin,Ve.reachMax)),Zt=Math.max(2,Math.ceil((m.width+2*It)*te)),ha=Math.max(2,Math.ceil((m.height+2*It)*te)),da=performance.now();if((u||Ge.live&&v||H.w!==Zt||H.h!==ha||H.reach!==It)&&(H.due=!0),!(H.due&&H.w&&i.around==="moving"&&!Ge.live)){if(H.due&&H.w&&ke&&!Ge.live&&da-H.at<j)H.busy=!0;else if(H.due&&H.w&&da-H.at<de)H.timer||(H.timer=window.setTimeout(()=>{$t.timer=0,ne.get(i)===$t&&(i.repaint=!0,ot())},de-(da-H.at)));else if(H.due){H.due=!1,(se.canvas.width!==Zt||se.canvas.height!==ha)&&(se.canvas.width=Zt,se.canvas.height=ha);const Et=se.ctx;Et.setTransform(1,0,0,1,0,0),Et.clearRect(0,0,Zt,ha),Et.setTransform(te,0,0,te,It*te,It*te),Ge.paint(Et,It),be=H,H.since&&da-H.since>=H.over&&U(H);const Fo=Math.max(0,Ge.live?Math.min(Ve.fade,de):Ve.fade),Lo=H.pic.tex!==null&&H.w===Zt&&H.h===ha&&H.reach===It,Gn=Fo>0?X(se.canvas):null;Lo&&Gn&&H.glance&&F(Gn,H.glance)&&B()?(jt=!0,H.since=da,H.over=Fo,H.even=!!Ge.live,H.dx=(m.left-H.left)*te/Zt,H.dy=-(m.top-H.top)*te/ha):Lo||(H.since=0),H.glance=Gn,H.w=Zt,H.h=ha,H.at=da,H.left=m.left,H.top=m.top,H.reach=It,K.push(H),xe=!1}}if(H.since){xe=!1;const Et=(da-H.since)/H.over;et=Et>=1?1:H.even?Et:.5-.5*Math.cos(Math.PI*Et),Et<1&&x.add(i)}$("uAroundBox",(H.left-m.left-H.reach)/G,(H.top-m.top-H.reach)/G,H.w/te/G,H.h/te/G),$("uAroundScale",te*G),$("uReach",It/G)}else $("uAroundBox",0,0,1,1),$("uAroundScale",1),$("uReach",0);$("uTextured",Z?1:0),$("uRefract",(Z==null?void 0:Z.refract)??0),$("uMag",(Z==null?void 0:Z.magnify)??0),$("uDisp",(Z==null?void 0:Z.dispersion)??0),$("uBlurCenter",(Z==null?void 0:Z.blurCenter)??0),$("uBlurEdge",(Z==null?void 0:Z.blurEdge)??0),$("uBlurShift",Math.log2(Math.max(G*he/2.27,.001))),$("uFrost",(Z==null?void 0:Z.frost)??0),$("uBackSkip",De),$("uFrostBlur",Math.max(0,(Z==null?void 0:Z.blur)??0)/G),$("uFrostMix",J((Z==null?void 0:Z.blurMix)??1));const bt=Math.max(0,(Z==null?void 0:Z.radial)??0);$("uRadial",bt*window.innerWidth/G,bt*window.innerHeight/G);const Ze=Z!=null&&Z.bezel&&Z.bezel.depth>0?Z.bezel:void 0;$("uBezel",Ze?Ze.depth/G:0,Ze?Ze.bend/G:0,Ze?J(Ze.zoom??1,.25,8):1,Ze?Math.max(0,Ze.split??0):0),$("uBezelShine",Ze?J(Ze.shine??0):0),$("uCssPx",1/G),$("uSize",Ae,ie),$("uRoom",Math.max(0,((xo=m.room)==null?void 0:xo.x)??0)*he,Math.max(0,((vo=m.room)==null?void 0:vo.top)??0)*he),$("uUnit",G*he),$("uDevicePx",1/(G*he)),$("uCenter",m.cx/G,m.cy/G),$("uHalf",Math.max(m.hx/G,.5),Math.max(m.hy/G,.5));const Tt=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/G);$("uRadius",Tt);const zt=Z?Ze?Ze.depth/G:m.band??0:0;$("uBand",zt);const ze=H=>Math.min(Math.max(H,zt),Math.max(0,(Math.min(m.hx,m.hy)-.5)/G));$("uFieldRadius",ze(Tt));const[Oe,kt,ua,Ba]=m.corners?m.corners.map(H=>Math.max(0,Math.min(H,m.hx-.5,m.hy-.5)/G)):[Tt,Tt,Tt,Tt];$("uCorners",Oe,kt,ua,Ba),$("uFieldCorners",ze(Oe),ze(kt),ze(ua),ze(Ba)),$("uBodyX",m.bodyX/G),$("uDrop",(((wo=m.droplet)==null?void 0:wo.x)??0)/G,(((bo=m.droplet)==null?void 0:bo.r)??0)/G,(((yo=m.droplet)==null?void 0:yo.k)??0)/G);const aa=m.droplets,Pa=aa?Math.min(Uo.length,aa.length):0;$("uDropCount",Pa);for(let H=0;H<Pa;H++)$(Uo[H],aa[H].x/G,aa[H].y/G,aa[H].r/G,aa[H].k/G);const Be=m.blob;$("uBlob",((Be==null?void 0:Be.x)??0)/G,((Be==null?void 0:Be.y)??0)/G,((Be==null?void 0:Be.hx)??0)/G,((Be==null?void 0:Be.hy)??0)/G),$("uBlobShape",((Be==null?void 0:Be.r)??0)/G,((Be==null?void 0:Be.k)??0)/G),$("uBlobNeck",(((Mo=Be==null?void 0:Be.neck)==null?void 0:Mo.x)??0)/G,(((Eo=Be==null?void 0:Be.neck)==null?void 0:Eo.w)??0)/G),$("uBlobFade",((So=Be==null?void 0:Be.fade)==null?void 0:So.amount)??0,((Ro=Be==null?void 0:Be.fade)==null?void 0:Ro.reach)??.5);const Je=Be==null?void 0:Be.material;$("uBlobMat",J((Je==null?void 0:Je.frost)??0),Math.max(0,(Je==null?void 0:Je.blur)??0)/G,Math.max(.05,(Je==null?void 0:Je.bendCurve)??1.6),.35*Math.max(.05,(Je==null?void 0:Je.bendDepth)??1)),$("uBlobLine",Math.max(0,(Je==null?void 0:Je.borderWidth)??0)/G,J((Je==null?void 0:Je.borderAlpha)??0),Je?1:0,J((Je==null?void 0:Je.borderShade)??1));const ja=(Je==null?void 0:Je.color)??m.color;$("uBlobLook",ja[0],ja[1],ja[2],Math.max(0,(Je==null?void 0:Je.saturation)??((To=m.tune)==null?void 0:To.saturation)??1)),$("uBevel",Math.max(m.bevel,2));const Yt=m.tune??{};$("uRim",.55*m.strength*(Yt.rim??1)),$("uCaustic",.08*m.strength*(Yt.caustic??1)),$("uInner",.1*m.strength*(Yt.inner??1)),$("uTopRefl",.3*m.strength*(Yt.reflection??1)),$("uTopBase",.02*m.strength*(Yt.reflection??1)),$("uRimWidth",Math.max(.05,Yt.rimWidth??1)),$("uFresnel",.02*(Yt.fresnel??1));const ln=m.reflection?J(m.reflection.height*Ve.reach,Ve.reachMin,Math.max(Ve.reachMin,Ve.reachMax)):0,Mn=Math.max(.01,Ve.depth)*Math.max(1,Math.min(m.hx,m.hy,ln||1/0))/G;$("uMirror",J(Ve.line)*Xe,Ve.band*Xe,Mn,J(Ve.dim)),$("uSoft",Math.max(0,Ve.soft)*ln/G);const At=Math.max(Ve.near+Ve.mid+Ve.far,.001);$("uSeen",Ve.near/At,Ve.mid/At,Ve.far/At,Math.max(0,Ve.gain)),$("uBounce",Math.max(0,Ve.bounce),J(Ve.tint)*He),$("uFall",Math.max(.05,Ve.fall)),$("uUnder",Math.max(0,Ve.under),Math.max(Ve.under+.001,Ve.underFull)),$("uBendCurve",Math.max(.05,Yt.bendCurve??1.6)),$("uEdgeBand",.35*Math.max(.05,Yt.bendDepth??1)),$("uSaturation",Math.max(0,Yt.saturation??1)),$("uFrostEdge",Math.max(.05,Yt.frostEdge??1)),$("uShadow",m.shadow*m.strength),$("uShadowSoft",m.shadowSoftness),$("uShadowOffset",m.shadowOffset),$("uShadowFlush",m.shadowFlush?1:0),$("uSurface",...m.surface),$("uColor",...m.color),$("uEdgeClear",m.edgeClear),$("uBorder",...m.border??m.color);const Xt=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;$("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+Xt)/G:0),$("uOutline",...((ko=m.outline)==null?void 0:ko.color)??m.color,Xt?J(m.outline.alpha):0),$("uOutlineWidth",Xt/G),$("uBorderAlpha",J(m.borderAlpha??1));const{aim:Da,mix:Ya}=la(m);$("uLightDir",Math.cos(Da),Math.sin(Da)),$("uLightMix",Ya);const nt=m.glow??ve(i);$("uGlow",((nt==null?void 0:nt.x)??0)/G,((nt==null?void 0:nt.y)??0)/G,((nt==null?void 0:nt.r)??0)/G,Math.max(0,(nt==null?void 0:nt.amount)??0)),$("uGlowHalo",nt!=null&&nt.halo?nt.halo.around==="blob"&&Be?2:1:0,J(((Ao=nt==null?void 0:nt.halo)==null?void 0:Ao.amount)??0)),$("uGlowBlob",J((nt==null?void 0:nt.blob)??1));let tt=ce.get(i);const ea=m.lightOf&&m.lightOf!==i?ce.get(m.lightOf):void 0;if(ea)tt={...ea,x:ea.x+ea.sx-ea.bodyX-m.screenX,y:ea.y+ea.sy-m.screenY};else if(m.pointerLight!==!1){if(!tt){const $t=Re(i);tt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!$t&&getComputedStyle($t).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ce.set(i,tt)}tt.sx=m.screenX+m.bodyX,tt.sy=m.screenY,tt.hx=m.hx,tt.hy=m.hy,tt.bodyX=m.bodyX,tt.blob=Be?{x:Be.x,y:Be.y,hx:Be.hx,hy:Be.hy}:null;const H=tt.press||Q.id!==-1&&gt(i,tt)&&me(i);H!==tt.press&&(je=!0,H&&(tt.x=Q.x-m.screenX,tt.y=Q.y-m.screenY,tt.onBlob=ht(tt)&&(Math.abs(Q.x-tt.sx)>tt.hx||Math.abs(Q.y-tt.sy)>tt.hy))),tt.press=H}const ta=tt?ma(tt,m):null;ta?$("uLight",ta[0]/G,ta[1]/G,ta[2]/G,ta[3]):$("uLight",0,0,1,0);const yt=i.button===!0&&ka.on?Rt.get(i):void 0,En=yt?Math.min(Pe,yt.length/dt):0;$("uNearCount",En),En&&$("uNearFade",Math.max(.01,ka.lightFade));for(let H=0;H<En;H++){const $t=Dt[H];for(let It=0;It<$t.length;It++){const Zt=H*dt+It*4;$($t[It],yt[Zt],yt[Zt+1],yt[Zt+2],yt[Zt+3])}$(Ft[H],yt[H*dt+dt-2],yt[H*dt+dt-1])}if(xe&&b.sent.length===Ye.length&&Ye.every((H,$t)=>H===b.sent[$t]))return;b.sent=Ye.slice(),(t.width<Ae||t.height<ie)&&(t.width=Math.max(t.width,Ae),t.height=Math.max(t.height,ie)),e.viewport(0,0,Ae,ie),e.activeTexture(e.TEXTURE0),Le&&Ee?Le.held=w(Le.back,Ee.back.canvas,!0,st):e.bindTexture(e.TEXTURE_2D,(Le==null?void 0:Le.back.tex)??Ie.back),e.activeTexture(e.TEXTURE1),Le&&(Ee!=null&&Ee.front)&&$e?w(Le.front,Ee.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,$e&&(Le==null?void 0:Le.front.tex)||Ie.front),be&&jt?([be.pic,be.was]=[be.was,be.pic],e.activeTexture(e.TEXTURE5),w(be.next,se.canvas,!0)):be&&(e.activeTexture(be.since?e.TEXTURE5:e.TEXTURE2),w(be.since?be.next:be.pic,se.canvas,!0)),Ce!=null&&Ce.since&&(et>=1?U(Ce):Te(Ce,et,Ae,ie)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(Ce==null?void 0:Ce.pic.tex)||Ie.back),Ke();const fo=Z&&!(Be!=null&&Be.material)?Math.max(0,Z.blur??0)*Math.min(1,Math.max(.05,Yt.frostEdge??1))*he:0,ya=fo>=ee.sigma&&4*m.hx*m.hy*he*he>=ee.area?Math.min(ee.most,Math.floor(fo/ee.texel)):0,mo=ya>=2?Math.ceil(Ae/ya)+1:0,po=ya>=2?Math.ceil(ie/ya)+1:0;if(ya>=2&&it(mo,po)){const H=1/(ya*ge.w),$t=1/(ya*ge.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ie.front),e.bindFramebuffer(e.FRAMEBUFFER,ge.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,mo,po),e.uniform4f(fe,1,ya,H,$t),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Ae,ie),e.bindTexture(e.TEXTURE_2D,ge.tex),e.uniform4f(fe,2,ya,H,$t),we=2}else we&&(e.uniform4f(fe,0,1,0,0),we=0);const Vt=Kt(m,he,Ae,ie,En,!!(nt!=null&&nt.halo));Vt&&(e.enable(e.SCISSOR_TEST),e.scissor(Vt.x,ie-Vt.y-Vt.h,Vt.w,Vt.h)),e.drawArrays(e.TRIANGLES,0,3),i.ctx.clearRect(0,0,Ae,ie),Vt?(e.disable(e.SCISSOR_TEST),i.ctx.drawImage(t,Vt.x,t.height-ie+Vt.y,Vt.w,Vt.h,Vt.x,Vt.y,Vt.w,Vt.h)):i.ctx.drawImage(t,0,t.height-ie,Ae,ie,0,0,Ae,ie),(Co=i.drawn)==null||Co.call(i)},Sa=new Set,Qe=i=>{let u=!1;for(const v of[...Sa])v(i)?u=!0:Sa.delete(v);return u};let Ca=!1,Fa=0;const yn=i=>{const u=Fa?Math.min((i-Fa)/1e3,.03333333333333333):.016666666666666666;Fa=i,Ca=Qe(u),Ca?requestAnimationFrame(yn):Fa=0},Ha=()=>{Ca||!Sa.size||(Ca=!0,requestAnimationFrame(yn))};let Ra=0,ba=0;const on=i=>{if(Ra=0,Bt)return;const u=ba?Math.min((i-ba)/1e3,1/30):1/60;ba=i;const v=vt.matches,y=q.active&&!v?1:0,L=q.mix;q.mix+=(y-q.mix)*Math.min(1,u*6),Math.abs(q.mix-y)<.002&&(q.mix=y);const S=q.moved||q.mix!==L;q.moved=!1;let m=q.mix!==y;ke=_e||m,Qe(u)&&(m=ke=!0);const b=[];let oe=!1,he=!1,Ae=pa;pa=!1;for(const ie of mt){const G=ie.step(u,v),Z=fa(ie,u,v),xe=G||Z,Le=Ue(ie,u,v),Ee=Se(ie,u,v),$e=Le||Ee;(xe||$e)&&(m=ke=!0);const De=ie.button===!0;De&&ie.visible!==va.has(ie)&&(Ae=!0);let st=x.delete(ie);if(!ie.visible)continue;const He=ie.repaint===!0;if(ie.around==="changed"){const Xe=ne.get(ie);Xe&&oe?he=!0:(ie.around=void 0,Xe&&(oe=st=Xe.due=!0))}if(xe||$e||ie.dirty||He||S||st){const Xe=!(xe||$e||ie.dirty||He||S),Ge=ie.dirty;ie.dirty=!1,ie.repaint=!1;const be=!(xe||$e||Ge||He);De?b.push({v:ie,refresh:Ge,repaint:xe||Ge||He,kept:Xe,lightOnly:be}):Aa(ie,Ge,xe||Ge||He,void 0,Xe,be)}}if(b.length||Ae){const ie=new Map;for(const xe of b)ie.set(xe.v,xe.v.lens(xe.refresh));const{changed:G,regrouped:Z}=Qt(ie);for(const xe of b)Aa(xe.v,xe.refresh,xe.repaint||Z.has(xe.v),ie.get(xe.v),xe.kept,xe.lightOnly&&!G.has(xe.v)&&!Z.has(xe.v));for(const xe of G)xe.visible&&!b.some(Le=>Le.v===xe)&&Aa(xe,!1,Z.has(xe),ie.get(xe))}if(je&&(m=!0),je=!1,m)for(const ie of K)ie.busy=!0;if(K.length=0,_e=m,m)ot();else{Ra||(ba=0);let ie=!1;for(const[G,Z]of ne)Z.busy&&(Z.busy=!1,Z.due=!0,Z.at=0,G.repaint=!0,ie=!0);ie&&ot()}(x.size||he)&&ot()},ot=()=>{!Ra&&!Bt&&(Ra=requestAnimationFrame(on))},La=()=>{for(const i of mt)i.dirty=!0;ot()},wt=120,_t={at:0,timer:0,boxes:new Set,beside:new Set},ca=()=>{const i=wt-(performance.now()-_t.at);if(i>1){_t.timer=window.setTimeout(ca,i);return}_t.timer=0,_t.boxes.clear();let u=!1;for(const v of _t.beside)mt.has(v)&&(v.around="changed",u=!0);_t.beside.clear(),u&&ot()};window.addEventListener("scroll",i=>{const u=i.target instanceof Element?i.target:null;if(!(!u||!ne.size)){if(!_t.boxes.has(u)){_t.boxes.add(u);let v;for(const[y,L]of ne){if(!y.visible||!L.w||_t.beside.has(y)||u.contains(y.canvas))continue;v??(v=u.getBoundingClientRect());const S=y.canvas.getBoundingClientRect();v.right>S.left-L.reach&&v.left<S.right+L.reach&&v.bottom>S.top-L.reach&&v.top<S.bottom+L.reach&&(_t.beside.add(y),y.around="moving")}}_t.at=i.timeStamp,_t.timer||(_t.timer=window.setTimeout(ca,wt))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(q.x=i.clientX,q.y=i.clientY,q.active=!0,q.moved=!0,ot())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{q.active=!1,q.moved=!0,ot()}),window.addEventListener("pointerdown",i=>{var S;if(i.button!==0||vt.matches||!(i.target instanceof Node)||Nn.has(i))return;let u=null,v=null;for(const m of mt){const b=Re(m);if(!(m.pull!==!0||!b||!b.contains(i.target)||b.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((S=Me.get(m))!=null&&S.by)return;(!v||v.contains(b))&&(u=m,v=b)}}if(!u||!v)return;const y=Ne(u);if(!y.moved){const m=getComputedStyle(v).translate;y.own=!m||m==="none"?null:m.split(" ")}const L=We(v,y);y.by={id:i.pointerId,x:i.clientX,y:i.clientY,nowX:i.clientX,nowY:i.clientY,cx:L.x,cy:L.y,lastX:L.x,lastY:L.y,size:Math.max(v.offsetWidth,v.offsetHeight)},y.driftX=y.driftY=0,u.held=!0,ot()},{passive:!0,capture:!0}),window.addEventListener("pointermove",i=>{var u;for(const v of Me.values())((u=v.by)==null?void 0:u.id)===i.pointerId&&(v.by.nowX=i.clientX,v.by.nowY=i.clientY,ot())},{passive:!0,capture:!0});const Wt=i=>{var u;for(const[v,y]of Me)((u=y.by)==null?void 0:u.id)===i.pointerId&&(Ut(v,y),ot())};window.addEventListener("pointerup",Wt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Wt,{passive:!0,capture:!0});const rn=()=>{q.moved=!0,ot()};window.addEventListener("pointermove",i=>{i.pointerId===Q.id&&(Q.x=i.clientX,Q.y=i.clientY,Q.over=i.target,rn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",i=>{i.button!==0||Nn.has(i)||(Q.x=i.clientX,Q.y=i.clientY,Q.over=i.target,Q.id=i.pointerId,rn())},{passive:!0,capture:!0});const Ga=i=>{if(i.pointerId===Q.id){Q.id=-1;for(const u of ce.values())u.press=!1;rn()}};window.addEventListener("pointerup",Ga,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ga,{passive:!0,capture:!0}),window.addEventListener("pointerdown",i=>{if(i.button!==0||Nn.has(i)||!(i.target instanceof Node))return;const u=i.target instanceof Element?i.target.closest(Fe):null,v=u&&!u.matches('[data-disabled], [aria-disabled="true"]')?u:null;let y=null,L=null;for(const m of mt){const b=Re(m);!b||b.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(m.button===!0?!(m.pressArea??b).contains(i.target):!v||m.choices===!1||!m.visible||!b.contains(v))||(!L||L.contains(b))&&(y=m,L=b)}const S=y&&ye(y,i.clientX,i.clientY,y.button===!0?void 0:v??void 0);S&&(S.by=i.pointerId)},{passive:!0,capture:!0});const sn=i=>{for(const u of le.values())u.by===i.pointerId&&(u.by=-1,ot())};window.addEventListener("pointerup",sn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",sn,{passive:!0,capture:!0});const qa=i=>{if(i.key!==" "&&i.key!=="Enter")return;const u=i.type==="keydown";if(u&&i.repeat)return;if(!u){for(const b of le.values())b.key=!1;return ot()}const v=document.activeElement;if(!v)return;const y=v.closest(Fe),L=y&&!y.matches('[data-disabled], [aria-disabled="true"]')?y:null;let S=null,m=null;for(const b of mt){const oe=Re(b);if(!(!oe||oe.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(b.button===!0){if(!v.contains(b.canvas))continue;const he=ye(b);he&&(he.key=!0)}else L&&b.choices!==!1&&b.visible&&oe.contains(L)&&(!m||m.contains(oe))&&(S=b,m=oe)}if(S&&L){const b=L.getBoundingClientRect(),oe=ye(S,b.left+b.width/2,b.top+b.height/2,L);oe&&(oe.key=!0)}ot()};window.addEventListener("keydown",qa,!0),window.addEventListener("keyup",qa,!0),window.addEventListener("focusout",()=>{for(const i of le.values())i.key=!1;ot()},!0);const Ta=i=>{if(i.key!==" "&&i.key!=="Enter")return;const u=i.type==="keydown";if(u&&i.repeat)return;const v=document.activeElement;for(const[y,L]of ce){const S=u&&!L.free&&!!v&&v.contains(y.canvas);S&&!L.key&&!L.press&&(L.x=L.bodyX,L.y=0),L.key=S}ot()};return window.addEventListener("keydown",Ta,!0),window.addEventListener("keyup",Ta,!0),window.addEventListener("focusout",()=>{for(const i of ce.values())i.key=!1;ot()},!0),new MutationObserver(La).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(La).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",La),window.addEventListener("resize",La,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Bt=!0;for(const i of mt)i.lost(),i.ctx.clearRect(0,0,i.canvas.width,i.canvas.height);for(const[i,u]of Me){const v=Re(i);i.held=!1,v&&u.moved&&(v.style.translate=""),v&&u.scaled&&(v.style.scale="")}Me.clear(),Ha(),In=void 0}),{add:i=>{mt.add(i),pa=!0,ot()},remove:i=>{mt.delete(i),ce.delete(i),le.delete(i),i.button===!0&&(pa=!0,ot()),Rt.delete(i),va.delete(i),i.near=void 0;const u=Me.get(i);if(u){Me.delete(i),i.held=!1;const L=Re(i);L&&u.moved&&(L.style.translate=""),L&&u.scaled&&(L.style.scale="")}const v=ne.get(i);v&&(ne.delete(i),x.delete(i),clearTimeout(v.timer),e.deleteTexture(v.pic.tex),e.deleteTexture(v.was.tex),e.deleteTexture(v.next.tex));const y=T.get(i);y&&(T.delete(i),e.deleteTexture(y.back.tex),e.deleteTexture(y.front.tex))},wake:ot,light:(i,u)=>{i.button===!0||u!=null&&u.press?ye(i,void 0,void 0,void 0,u==null?void 0:u.on,(u==null?void 0:u.press)===!0&&i.button!==!0,u==null?void 0:u.brief):ye(i,void 0,void 0,(u==null?void 0:u.on)??Re(i)??void 0,void 0,!1,u==null?void 0:u.brief)},lit:i=>{var u,v;return(((u=le.get(i))==null?void 0:u.glow.x)??0)>.004||(((v=ce.get(i))==null?void 0:v.glow.x)??0)>.004},drive:i=>(Sa.add(i),Bt?Ha():ot(),()=>void Sa.delete(i)),resolveColor:ae}}let In;function wn(){return typeof window>"u"?null:(In===void 0&&(In=Zs()),In)}const Js={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function Qs(t){const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const ei=2.27;function ti(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}const ai=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ni=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,oi=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,Oo=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function Wo(){const t=document.createElement("canvas");return t.width=2,t.height=2,t}function Xo(t){var a;const e=(a=t.closest("[data-theme]"))==null?void 0:a.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Yn(t,e){const[a,r,o]=Qs(e);t[0]=a,t[1]=r,t[2]=o}async function ri(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");const a=e;let r=0,o=0,n,s=new Float32Array(0),c=!1;function l(){const x=(F,P)=>{const B=a.createShader(F);return a.shaderSource(B,P),a.compileShader(B),B},E=x(a.VERTEX_SHADER,ni),R=x(a.FRAGMENT_SHADER,oi),W=a.createProgram();if(a.attachShader(W,E),a.attachShader(W,R),a.bindAttribLocation(W,0,"aPos"),a.bindAttribLocation(W,1,"aUv"),a.linkProgram(W),!a.getProgramParameter(W,a.LINK_STATUS)){if(a.isContextLost())return!1;for(const F of[E,R])a.getShaderParameter(F,a.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",a.getShaderInfoLog(F));throw new Error("The glass shader did not link")}a.useProgram(W),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,ai,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,16,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,8);const A=a.getUniformBlockIndex(W,"Lens");a.uniformBlockBinding(W,A,0);const X=a.getActiveUniforms(W,a.getUniformIndices(W,[...Oo]),a.UNIFORM_OFFSET);return n=Object.fromEntries(Oo.map((F,P)=>[F,X[P]/4])),s=new Float32Array(a.getActiveUniformBlockParameter(W,A,a.UNIFORM_BLOCK_DATA_SIZE)/4),a.bindBufferBase(a.UNIFORM_BUFFER,0,a.createBuffer()),a.bufferData(a.UNIFORM_BUFFER,s.byteLength,a.DYNAMIC_DRAW),a.uniform1i(a.getUniformLocation(W,"uBack"),0),a.uniform1i(a.getUniformLocation(W,"uFront"),1),a.disable(a.BLEND),a.disable(a.DEPTH_TEST),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),!0}c=l();function h(x,E,R,W){return a.activeTexture(a.TEXTURE0+E),x?a.bindTexture(a.TEXTURE_2D,x):(x=a.createTexture(),a.bindTexture(a.TEXTURE_2D,x),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,W?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,R),W&&a.generateMipmap(a.TEXTURE_2D),x}const d=new Set,f=window.matchMedia("(prefers-reduced-motion: reduce)");let w=0;const M=()=>{w||(w=requestAnimationFrame(te))};t.addEventListener("webglcontextlost",x=>{x.preventDefault(),c=!1}),t.addEventListener("webglcontextrestored",()=>{for(const x of d)x.bgTex=x.fgTex=null,x.dirty=!0;r=t.width,o=t.height,c=l(),M()});const _=new IntersectionObserver(x=>{for(const E of x)for(const R of d)R.canvas===E.target&&(R.visible=E.isIntersecting,R.visible&&(R.dirty=!0));M()}),O=()=>{d.forEach(x=>x.dirty=!0),M()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function N(x,E){const R=Math.min(window.devicePixelRatio||1,2),W=Math.max(2,Math.round(E.width*R)),A=Math.max(2,Math.round(E.height*R));if(!(W===x.devW&&A===x.devH&&R===x.dpr)){x.devW=W,x.devH=A,x.dpr=R,x.canvas.width=W,x.canvas.height=A;for(const X of[x.bgCanvas,x.fgCanvas])X.width=W,X.height=A}}const k={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",x=>{k.x=x.clientX,k.y=x.clientY,k.active=!0,k.moved=!0,M()},{passive:!0}),window.addEventListener("scroll",()=>{k.moved=!0,M()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{k.active=!1,k.moved=!0,M()});for(const x of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(x,M,{passive:!0,capture:!0});const C={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",x=>{x.pointerId===C.id&&(C.x=x.clientX,C.y=x.clientY,C.over=x.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",x=>{x.button!==0||Nn.has(x)||(C.x=x.clientX,C.y=x.clientY,C.over=x.target,C.id=x.pointerId)},{passive:!0,capture:!0});const p=x=>{if(x.pointerId===C.id){C.id=-1;for(const E of d)E.light.press=!1}};window.addEventListener("pointerup",p,{passive:!0,capture:!0}),window.addEventListener("pointercancel",p,{passive:!0,capture:!0});const g=x=>{if(x.key!==" "&&x.key!=="Enter")return;const E=x.type==="keydown";if(E&&x.repeat)return;const R=document.activeElement;for(const W of d){const A=W.canvas.parentElement,X=E&&!!R&&!!A&&(A.contains(R)||R.contains(A));X&&!W.light.key&&!W.light.press&&(W.light.x=W.light.y=0),W.light.key=X}M()};window.addEventListener("keydown",g,!0),window.addEventListener("keyup",g,!0),window.addEventListener("focusout",()=>{for(const x of d)x.light.key=!1;M()},!0);function z(x,E,R,W){const A=x.light,X=x.u.light;if(x.lensHx>0&&C.id!==-1&&!A.press){const _e=x.canvas.getBoundingClientRect(),Ie=_e.left+x.lensX*E.unit,re=_e.top+x.lensY*E.unit,V=x.canvas.parentElement;Math.abs(C.x-Ie)<=x.lensHx*E.unit&&Math.abs(C.y-re)<=x.lensHy*E.unit&&!!V&&C.over instanceof Node&&V.contains(C.over)&&!V.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(A.press=!0,A.x=C.x-Ie,A.y=C.y-re)}const F=A.press||A.key,P=F?Ct.press:0;let B=!1;W?(A.glow.x=P,A.glow.v=0):B=Lt(A.glow,P,F?{omega:2*Math.PI/Math.max(Ct.rise,.01),zeta:Math.min(1,Math.max(.05,1-Ct.riseBounce))}:{omega:2*Math.PI/Math.max(Ct.fade,.01),zeta:1},R);const U=Math.min(1,Math.max(0,A.glow.x)),Te=Xo(x.canvas)==="dark"?Ct.strengthDark:Ct.strength,de=Math.min(Math.max(Ct.sizeMin,Ct.sizeMax),Math.max(Ct.sizeMin,Ct.size*2*Math.max(x.lensHx,x.lensHy)*E.unit)),j=U>0?[A.x/E.unit,A.y/E.unit,de/E.unit,U*Math.min(1,Math.max(0,Te))]:[0,0,1,0],ke=j[0]!==X[0]||j[1]!==X[1]||j[2]!==X[2]||j[3]!==X[3];if(ke)for(let _e=0;_e<4;_e++)X[_e]=j[_e];return{changed:ke,moving:B}}function T(x,E){const R=x.canvas.getBoundingClientRect(),W=k.x-(R.left+x.lensX*E.unit),A=k.y-(R.top+x.lensY*E.unit),F=Math.hypot(W,A)>.5?Math.round(Math.atan2(A,W)*(360/Math.PI)):x.aim,P=E.cursorLight?k.mix:0,B=P===x.u.lightMix&&(P===0||F===x.aim);return F!==x.aim&&(x.aim=F,x.u.lightDir[0]=Math.cos(F*Math.PI/360),x.u.lightDir[1]=Math.sin(F*Math.PI/360)),x.u.lightMix=P,!B}function se(x){if(!c||!x.bgTex||!x.fgTex)return;(r<x.devW||o<x.devH)&&(r=t.width=Math.max(r,x.devW),o=t.height=Math.max(o,x.devH)),a.viewport(0,o-x.devH,x.devW,x.devH),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,x.bgTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,x.fgTex);const E=x.u;s.set(E.size,n.uSize),s[n.uUnit]=E.unit,s[n.uDevicePx]=E.devicePx,s[n.uBlurShift]=E.blurShift,s.set(E.center,n.uCenter),s.set(E.half,n.uHalf),s[n.uRadius]=E.radius,s[n.uBevel]=E.bevel,s[n.uRefract]=E.refract,s[n.uMag]=E.mag,s[n.uDisp]=E.disp,s[n.uBlurC]=E.blurC,s[n.uBlurE]=E.blurE,s[n.uFrost]=E.frost,s[n.uRim]=E.rim,s[n.uCaustic]=E.caustic,s[n.uInner]=E.inner,s[n.uTopRefl]=E.topRefl,s[n.uShOp]=E.shOp,s[n.uShSoft]=E.shSoft,s[n.uShOff]=E.shOff,s.set(E.stretch,n.uStretch),s.set(E.shift,n.uShift),s.set(E.frostCenter,n.uFrostCenter),s.set(E.frostEdge,n.uFrostEdge),s.set(E.surface,n.uSurface),s[n.uLensOn]=E.lensOn,s.set(E.lightDir,n.uLightDir),s[n.uLightMix]=E.lightMix,s.set(E.light,n.uLight),s[n.uFgHide]=E.fgHide,a.bufferSubData(a.UNIFORM_BUFFER,0,s),a.drawArrays(a.TRIANGLES,0,6),x.ctx.clearRect(0,0,x.devW,x.devH),x.ctx.drawImage(t,0,0,x.devW,x.devH,0,0,x.devW,x.devH)}function K(x,E){const R=performance.now(),W=x.spec();N(x,W);const A=Xo(x.canvas),X=Js[A],F=x.bgCanvas.getContext("2d"),P=x.fgCanvas.getContext("2d");for(const Te of[F,P])Te.setTransform(1,0,0,1,0,0),Te.clearRect(0,0,x.devW,x.devH),Te.setTransform(x.dpr,0,0,x.dpr,0,0);const B=W.draw(F,P,X,A);c&&(x.bgTex=h(x.bgTex,0,x.bgCanvas,!0),x.fgTex=h(x.fgTex,1,x.fgCanvas,!1));const U=x.u;U.size[0]=x.devW,U.size[1]=x.devH,U.unit=W.unit*x.dpr,U.devicePx=1/(W.unit*x.dpr),U.blurShift=Math.log2(Math.max(W.unit*x.dpr/ei,.001)),U.center[0]=B.x,U.center[1]=B.y,U.half[0]=Math.max(B.hx,.5),U.half[1]=Math.max(B.hy,.5),U.radius=Math.max(0,Math.min(B.radius,Math.min(B.hx,B.hy)-.5)),U.bevel=Math.max(B.bevel,1),U.refract=B.refract,U.mag=B.mag,U.disp=B.disp,U.blurC=B.blurCenter,U.blurE=B.blurEdge,U.frost=B.frost,U.rim=B.rim,U.caustic=B.caustic,U.inner=B.inner,U.topRefl=B.topRefl,U.shOp=B.shadowOpacity,U.shSoft=B.shadowSoftness,U.shOff=B.shadowOffset,U.stretch[0]=B.stretchX,U.stretch[1]=B.stretchY,U.shift[0]=B.shiftX,U.shift[1]=0,Yn(U.frostCenter,B.frostCenter??X.frostCenter),Yn(U.frostEdge,B.frostEdge??X.frostEdge),(E||!x.surface)&&(x.surface=getComputedStyle(x.canvas).getPropertyValue("--glass-surface").trim()||X.surface),Yn(U.surface,x.surface.startsWith("#")?x.surface:X.surface),U.lensOn=B.visible===!1?0:1,U.fgHide=W.fgUnderLens??0,x.lensX=B.x,x.lensY=B.y,x.lensHx=B.visible===!1?0:B.hx*B.stretchX,x.lensHy=B.visible===!1?0:B.hy*B.stretchY,T(x,W),se(x),x.renders++,x.renderMs+=performance.now()-R}let ne=0;function te(x){var F;w=0;const E=ne?Math.min((x-ne)/1e3,1/30):1/60;ne=x;const R=k.active?1:0,W=k.mix;k.mix=f.matches?R:k.mix+(R-k.mix)*Math.min(1,E*6),Math.abs(k.mix-R)<.002&&(k.mix=R);const A=k.moved||k.mix!==W;k.moved=!1;let X=k.mix!==R;for(const P of d){const B=P.spec(),U=((F=B.step)==null?void 0:F.call(B,E,f.matches))??!1;if(U&&(X=!0),!P.visible)continue;const Te=z(P,B,E,f.matches);if(Te.moving&&(X=!0),U||P.dirty||B.alwaysRender){const de=P.dirty;P.dirty=!1,K(P,de),B.alwaysRender&&(X=!0)}else if(A&&P.devW>0){const de=P.spec();(de.cursorLight&&T(P,de)||Te.changed)&&se(P)}else Te.changed&&P.devW>0&&se(P)}X?w=requestAnimationFrame(te):ne=0}return M(),{async createView(x,E){const R={canvas:x,ctx:x.getContext("2d",{willReadFrequently:!1}),spec:E,bgCanvas:Wo(),fgCanvas:Wo(),bgTex:null,fgTex:null,u:ti(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return d.add(R),_.observe(x),N(R,E()),M(),{invalidate:()=>{R.dirty=!0,M()},stats:()=>({renders:R.renders,ms:R.renderMs}),dispose:()=>{d.delete(R),_.unobserve(x),a.deleteTexture(R.bgTex),a.deleteTexture(R.fgTex)}}}}}let $o=null;function si(){return $o??($o=ri()),$o}const ii=Object.freeze(Object.defineProperty({__proto__:null,getGlassRuntime:si},Symbol.toStringTag,{value:"Module"})),li=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ho(t,e,a){const r=t.borderRadius;if(r&&!r.includes("%")&&!r.includes(" ")&&!r.includes("/"))return Math.min(parseFloat(r)||0,e/2,a/2);const o=t.borderTopLeftRadius;return!o.includes("%")&&!o.includes(" ")&&o===t.borderTopRightRadius&&o===t.borderBottomRightRadius&&o===t.borderBottomLeftRadius?Math.min(parseFloat(o)||0,e/2,a/2):li.map(n=>{const[s="0",c=s]=t[`border${n}Radius`].split(" ");return{x:Math.max(0,Ua(s,e)),y:Math.max(0,Ua(c,a))}})}const Tr=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),ci=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),gn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Ea(t,e){const a=[];let r=0,o=0;for(let n=0;n<t.length;n++){const s=t[n];s==="("?r++:s===")"?r--:s===e&&r===0&&(a.push(t.slice(o,n)),o=n+1)}return a.push(t.slice(o)),a.map(n=>n.trim()).filter(Boolean)}const Ua=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Ka(t,e){if(!t)return e/2;const a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?Ua(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function io(t,e,a){let[r,o,n,s]=Ea(t," ");return s?[r==="right"?e-Ka(o,e):Ka(o,e),n==="bottom"?a-Ka(s,a):Ka(s,a)]:((r==="top"||r==="bottom"||o==="left"||o==="right")&&([r,o]=[o,r]),[Ka(r,e),Ka(o,a)])}const Go=new WeakMap;function tn(t,e=""){const a=Go.get(t);if(a&&a.key===e)return a.ok;let r=!1;try{const o=document.createElement("canvas");o.width=o.height=1;const n=o.getContext("2d",{willReadFrequently:!0});n&&(n.drawImage(t,0,0,1,1),n.getImageData(0,0,1,1),r=!0)}catch{}return Go.set(t,{key:e,ok:r}),r}const Vn=new WeakMap;function lo(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=Vn.get(t);if(!a){const r=a=new Set;Vn.set(t,r),t.addEventListener("load",()=>{Vn.delete(t),r.forEach(o=>o())},{once:!0})}return a.add(e),!1}const ui=t=>{try{const e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Sn=new Map;function kr(t){let e=Sn.get(t);return e||(Sn.size>200&&Sn.clear(),e=new Image,ui(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Sn.set(t,e)),e}function qo(t,e,a,r,o,n,s){const c=s.objectFit;let l=o.w,h=o.h;if(c!=="fill"){const M=Math.min(o.w/a,o.h/r),_=c==="cover"?Math.max(o.w/a,o.h/r):c==="none"?1:c==="scale-down"?Math.min(1,M):M;l=a*_,h=r*_}const[d,f]=io(s.objectPosition,o.w-l,o.h-h),w=Tr(n)||l>o.w+.5||h>o.h+.5;w&&(t.save(),t.beginPath(),t.roundRect(o.x,o.y,o.w,o.h,n),t.clip()),t.drawImage(e,o.x+d,o.y+f,l,h),w&&t.restore()}const jo=new WeakMap;let Yo=!1;function hi(t,e,a,r,o,n){if(Yo)return;const s=`${a}|${n}|${Math.round(r.w)}x${Math.round(r.h)}`;let c=jo.get(e);if(!c||c.key!==s){const l=e.cloneNode(!0),h=[e,...e.querySelectorAll("*")],d=[l,...l.querySelectorAll("*")];h.forEach((w,M)=>{const _=getComputedStyle(w),O=d[M];O.removeAttribute("class"),O.style.fill=_.fill,O.style.stroke=_.stroke,O.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=a;const f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,c={key:s,image:f},jo.set(e,c)}lo(c.image,o)&&(tn(c.image)?t.drawImage(c.image,r.x,r.y,r.w,r.h):Yo=!0)}function Vo(t,e){const a=[];for(const r of t){const o=Ea(r," "),n=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)n.unshift(o.pop());if(!o.length)continue;const s=o.join(" ").replace(/currentcolor/gi,e);n.length||a.push({color:s,at:null,px:!1});for(const c of n)a.push({color:s,at:parseFloat(c),px:c.endsWith("px")})}return a.length>1?a:null}function Ar(t,e){var _;const a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};const r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!r)return null;const o=!!r[1],n=Ea(r[3],","),s=n[0]??"",c=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=c===""&&s!=="";if(r[2]==="linear"){let O=Math.PI,N="",k=l;if(/^to\s/.test(c)){const p=/top/.test(c)?"t":/bottom/.test(c)?"b":"",g=/left/.test(c)?"l":/right/.test(c)?"r":"";p&&g?N=p+g:O={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||g]??Math.PI,k=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){const p=parseFloat(c);O=c.endsWith("turn")?p*Math.PI*2:c.endsWith("grad")?p*Math.PI/200:c.endsWith("rad")?p:p*Math.PI/180,k=!0}const C=Vo(k?n.slice(1):n,e);return C&&{kind:"linear",repeating:o,stops:C,angle:O,corner:N}}const h=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[d="",f="center"]=h?c.split(/\s*\bat\s+/):[],w=d.match(/-?[\d.]+(px|%)/g)??[],M=Vo(h?n.slice(1):n,e);return M&&{kind:"radial",repeating:o,stops:M,circle:/circle/.test(d)||w.length===1,extent:((_=/(closest|farthest)-(side|corner)/.exec(d))==null?void 0:_[0])??"farthest-corner",size:w,at:f}}const Rn=new Map;function di(t){const e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e;let r=Rn.get(a);return r||(Rn.size>300&&Rn.clear(),r=Ea(e,",").map(o=>Ar(o,t.color)),Rn.set(a,r)),r}function Ko(t){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function Zo(t,e,a,r=1){const o=t.map(d=>d.at===null?null:d.px?d.at/Math.max(e,1e-6):d.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let d=1;d<o.length;d++){if(o[d]===null){let f=d;for(;o[f]===null;)f++;const w=o[d-1],M=Math.max(o[f],w);for(let _=d;_<f;_++)o[_]=w+(M-w)*(_-d+1)/(f-d+1)}o[d]=Math.max(o[d],o[d-1])}let n=[];t.forEach((d,f)=>{const w=o[f],M=t[f-1],_=t[f+1],O=!gn(d.color),N=O&&!!M&&gn(M.color),k=O&&!!_&&gn(_.color);N&&n.push([w,Ko(M.color)]),k&&n.push([w,Ko(_.color)]),!N&&!k&&n.push([w,d.color])});let s=n[0][0],c=n[n.length-1][0];const l=c-s;if(a&&l>1e-4){const d=Math.floor(-s/l),f=Math.ceil((r-s)/l)-d;if(f>200)return null;const w=n;n=[];for(let M=d;M<d+f;M++)for(const[_,O]of w)n.push([_+M*l,O]);s+=d*l,c=s+f*l}const h=Math.max(c-s,.02/Math.max(e,1e-6));return{from:s,to:s+h,stops:n.map(([d,f])=>[Math.min(1,Math.max(0,(d-s)/h)),f])}}function Cr(t,e,a,r){if(e.kind==="linear"){let _=e.angle;if(e.corner){const T=Math.atan2(r,a);_={tr:T,br:Math.PI-T,bl:Math.PI+T,tl:-T}[e.corner]??T}const O=Math.sin(_),N=Math.cos(_),k=Math.abs(a*O)+Math.abs(r*N),C=Zo(e.stops,k,e.repeating);if(!C)return;const p=T=>a/2+O*k*(T-.5),g=T=>r/2-N*k*(T-.5),z=t.createLinearGradient(p(C.from),g(C.from),p(C.to),g(C.to));for(const[T,se]of C.stops)z.addColorStop(T,se);t.fillStyle=z,t.fillRect(0,0,a,r);return}const[o,n]=io(e.at,a,r),s=[Math.abs(o),Math.abs(a-o)],c=[Math.abs(n),Math.abs(r-n)],l=e.extent.startsWith("closest")?Math.min:Math.max;let h=l(...s),d=l(...c);if(e.size.length?(h=Ua(e.size[0],a),d=e.size[1]?Ua(e.size[1],r):h):e.circle?h=d=e.extent.endsWith("corner")?Math.hypot(h,d):l(h,d):e.extent.endsWith("corner")&&(h*=Math.SQRT2,d*=Math.SQRT2),h<.01||d<.01)return;const f=Zo(e.stops,h,e.repeating,Math.hypot(Math.max(...s)/h,Math.max(...c)/d));if(!f)return;const w=Math.max(0,h*f.from),M=t.createRadialGradient(0,0,w,0,0,Math.max(h*f.to,w+.001));for(const[_,O]of f.stops)M.addColorStop(_,O);t.save(),t.translate(o,n),t.scale(1,d/h),t.fillStyle=M,t.fillRect(-o,-n*h/d,a,r*h/d),t.restore()}function fi(t,e,a,r,o){const n=di(e),s=Ea(e.backgroundSize,","),c=Ea(e.backgroundPosition,","),l=Ea(e.backgroundRepeat,",");for(let h=n.length-1;h>=0;h--){const d=n[h];if(!d)continue;let f=null,w=a.w,M=a.h;if(d.kind==="url"){if(f=kr(d.src),!lo(f,o)||!tn(f))continue;w=f.naturalWidth,M=f.naturalHeight}const _=s[h%s.length]??"auto";if(_==="cover"||_==="contain"){const E=(_==="cover"?Math.max:Math.min)(a.w/w,a.h/M);w*=E,M*=E}else{const[E="auto",R="auto"]=Ea(_," "),W=w/M;E!=="auto"&&(w=Ua(E,a.w)),R!=="auto"&&(M=Ua(R,a.h)),f&&E!=="auto"&&R==="auto"&&(M=w/W),f&&E==="auto"&&R!=="auto"&&(w=M*W)}if(!(w>=.5&&M>=.5))continue;const[O,N]=io(c[h%c.length]??"0% 0%",a.w-w,a.h-M),k=l[h%l.length]??"repeat",[C,p=C]=k.split(" "),g=k!=="repeat-y"&&C!=="no-repeat",z=k!=="repeat-x"&&p!=="no-repeat",T=a.x+O,se=a.y+N,K=g?Math.floor((r.x-T)/w):0,ne=g?Math.floor((r.x+r.w-T-.01)/w):0,te=z?Math.floor((r.y-se)/M):0,x=z?Math.floor((r.y+r.h-se-.01)/M):0;if(!((ne-K+1)*(x-te+1)>400))try{for(let E=te;E<=x;E++)for(let R=K;R<=ne;R++)t.save(),t.translate(T+R*w,se+E*M),f?t.drawImage(f,0,0,w,M):Cr(t,d,w,M),t.restore()}catch{t.restore()}}}function mi(t,e,a,r,o,n,s,c){const l=e.textContent??"";let h=l.replace(/\s+/g," ").trim();if(!h)return;c.selectNodeContents(e);const d=[...c.getClientRects()].filter(p=>p.width>.5);if(!d.some(s))return;const f=a.textTransform;f==="uppercase"?h=h.toLocaleUpperCase(n):f==="lowercase"?h=h.toLocaleLowerCase(n):f==="capitalize"&&(h=h.replace(/(^|\s)(\S)/g,(p,g,z)=>g+z.toUpperCase()));const w=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=w?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";const M=t.measureText("Hgİş"),_=M.fontBoundingBoxAscent,O=M.fontBoundingBoxDescent,N=t.measureText(" ").width,k=h.split(" ");let C=0;d.forEach((p,g)=>{let z="";if(g===d.length-1)z=k.slice(C).join(" ");else for(;C<k.length;){const K=z?`${z} ${k[C]}`:k[C];if(z&&t.measureText(K).width>p.width+1)break;z=K,C++}if(!z||!s(p))return;const T=g===0&&!w&&/^\s/.test(l)&&p.width-t.measureText(z).width>N*.5?N:0,se=p.top-o+(p.height-(_+O))/2+_;t.fillText(z,p.left-r+T,se)})}let Ma;function pi(t,e,a,r){const o=t.getTransform(),n=o.a,s=o.d,c=Math.max(0,Math.floor(e.x*n+o.e)),l=Math.max(0,Math.floor(e.y*s+o.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*n+o.e))-c,d=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s+o.f))-l;if(h<1||d<1)return;const f=Math.ceil(r*n*3);Ma??(Ma=document.createElement("canvas")),Ma.width=h+2*f,Ma.height=d+2*f;const w=Ma.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(t.canvas,c,l,h,d,f,f,h,d),w.drawImage(Ma,f,f,1,d,0,f,f,d),w.drawImage(Ma,f+h-1,f,1,d,f+h,f,f,d),w.drawImage(Ma,0,f,h+2*f,1,0,0,h+2*f,f),w.drawImage(Ma,0,f+d-1,h+2*f,1,0,f+d,h+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(c,l,h,d),t.filter=`blur(${r*n}px)`,t.drawImage(Ma,c-f,l-f),t.restore())}function gi(t,e){const a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||Ea(a,",").length!==1)return null;const r=t.maskSize||"auto",o=t.maskPosition||"0% 0%";if(r!=="auto"&&r!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(o))return null;const s=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,c=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(h,d,f,w)=>`${s*Number(d)/100+(f==="-"?-1:1)*Number(w)}px`);if(c.includes("calc("))return null;const l=Ar(c,t.color);return l&&l.kind!=="url"?l:null}const Kn=[];let cn=0;function xi(t,e,a,r){const o=t.getTransform(),n=Math.max(0,Math.floor(e.x*o.a+o.e)),s=Math.max(0,Math.floor(e.y*o.d+o.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*o.a+o.e))-n,l=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*o.d+o.f))-s;if(c<1||l<1)return;const h=Kn[cn]??(Kn[cn]=[document.createElement("canvas"),document.createElement("canvas")]),d=h.map(M=>(M.width=c,M.height=l,M.getContext("2d"))),[f,w]=d;if(!f||!w)return void r();f.drawImage(t.canvas,n,s,c,l,0,0,c,l),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),cn++;try{r()}finally{cn--,t.restore()}w.drawImage(t.canvas,n,s,c,l,0,0,c,l);try{for(const[M,_]of[[f,"destination-out"],[w,"destination-in"]])M.globalCompositeOperation=_,M.setTransform(o.a,0,0,o.d,o.e-n+e.x*o.a,o.f-s+e.y*o.d),Cr(M,a,e.w,e.h),M.setTransform(1,0,0,1,0,0),M.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(n,s,c,l),t.drawImage(h[0],n,s),t.globalCompositeOperation="lighter",t.drawImage(h[1],n,s),t.restore()}function vi(t,e){const a=t.position!=="static",r=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return r?[r<0?0:3,r]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function wi(t,e){if(!t||t==="none")return null;const a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){const O=new Path2D;return O.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),O}const r=/^inset\((.*)\)$/s.exec(t);if(!r)return null;const[o,n=""]=r[1].split(/\s+round\s+/),s=(O,N)=>O.endsWith("%")?parseFloat(O)/100*N:parseFloat(O)||0,c=o.trim().split(/\s+/),l=s(c[0],e.h),h=s(c[1]??c[0],e.w),d=s(c[2]??c[0],e.h),f=s(c[3]??c[1]??c[0],e.w),w=Math.max(0,e.w-f-h),M=Math.max(0,e.h-l-d),_=new Path2D;return _.roundRect(e.x+f,e.y+l,w,M,Math.min(n?s(n.trim().split(/\s+/)[0],Math.min(w,M)):0,w/2,M/2)),_}const bi=["Top","Right","Bottom","Left"],Za=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Jo=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1;let un;function yi(t){if((un==null?void 0:un.of)===t)return un.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return un={of:t,is:e},e}function Hn(t,e,a){const{origin:r,region:o,pinnedIn:n,skip:s,onStale:c,cacheKey:l=document.documentElement.className,found:h}=a,d=r.left,f=r.top,w=[],M=p=>!o||p.right>o.left&&p.left<o.right&&p.bottom>o.top&&p.top<o.bottom,_=yi(document.documentElement.lang),O=document.createRange(),N=(p,g,z=!1,T=getComputedStyle(p),se)=>{if(s!=null&&s(p))return;const K=T.display;if(K==="none"||T.visibility==="hidden")return;const ne=g*Number(T.opacity);if(ne<.01)return;const te=z||p===e?"":T.position;if(te==="fixed"||te==="sticky"){w.push({element:p,opacity:g}),h==null||h.pinned.push(p);return}const x=()=>{const A=/flex|grid/.test(K),X=[];if(T.contentVisibility==="hidden")return;const F=p instanceof HTMLDetailsElement&&!p.open?p.querySelector(":scope > summary"):void 0;for(const P of p.childNodes){if(F!==void 0&&P!==F)continue;if(!(P instanceof Element)){X.push({node:P,childStyle:null,layer:1,z:0});continue}const B=getComputedStyle(P);let U;const Te=B.position;if(Te!=="fixed"&&Te!=="sticky"&&B.display!=="contents"&&(U=P.getBoundingClientRect(),Jo(U)||!M(U)))continue;const[de,j]=vi(B,A);X.push({node:P,childStyle:B,layer:de,z:j,rect:U})}X.sort((P,B)=>P.layer-B.layer||P.z-B.z);for(const{node:P,childStyle:B,rect:U}of X)B?N(P,ne,!1,B,U):P.nodeType===Node.TEXT_NODE&&(t.globalAlpha=ne,mi(t,P,T,d,f,_,M,O))};if(K==="contents"){x();return}const E=se??p.getBoundingClientRect();if(Jo(E)||!M(E))return;if(h){if(z)h.touched=!0;else if(!h.loose){const A=p.style;h.loose=T.animationName!=="none"||T.backgroundImage!=="none"&&T.backgroundAttachment.includes("fixed")||!!A&&!!(A.transform||A.translate||A.rotate||A.scale)}}const R={x:E.left-d,y:E.top-f,w:E.width,h:E.height},W=wi(T.clipPath,R);W&&(t.save(),t.clip(W));try{const A=gi(T,R);A?xi(t,R,A,()=>C(p,T,E,R,ne,x,K==="inline")):C(p,T,E,R,ne,x,K==="inline")}finally{W&&t.restore()}},k=(p,g,z)=>{const T=p.backgroundClip!=="text",se=T?p.backgroundColor:"";if(T&&gn(se)&&(t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,z()),t.fillStyle=se,t.fill()),T&&p.backgroundImage!=="none"){const K={...g};o&&(K.x=Math.max(g.x,o.left-d),K.y=Math.max(g.y,o.top-f),K.w=Math.min(g.x+g.w,o.right-d)-K.x,K.h=Math.min(g.y+g.h,o.bottom-f)-K.y);const ne=p.backgroundAttachment.includes("fixed")?{x:-d,y:-f,w:innerWidth,h:innerHeight}:g;t.save(),t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,z()),t.clip(),fi(t,p,ne,K,c),t.restore()}if(p.borderWidth!=="0px"){const K=bi.map(X=>({width:parseFloat(p[`border${X}Width`])||0,line:p[`border${X}Style`],color:p[`border${X}Color`]})),[ne,te,x,E]=K.map(X=>X.width),R=K.every(X=>X.width===ne&&X.line===K[0].line&&X.color===K[0].color),W=[[g.x,g.y],[g.x+g.w,g.y],[g.x+g.w,g.y+g.h],[g.x,g.y+g.h]],A=[[g.x+E,g.y+ne],[g.x+g.w-te,g.y+ne],[g.x+g.w-te,g.y+g.h-x],[g.x+E,g.y+g.h-x]];K.forEach(({width:X,line:F,color:P},B)=>{if(!(!(X>0)||F==="none"||!gn(P)||R&&B>0)){if(t.save(),t.beginPath(),R)t.roundRect(g.x+X/2,g.y+X/2,g.w-X,g.h-X,ci(z(),X/2));else{const[U,Te,de,j]=[W[B],W[(B+1)%4],A[(B+1)%4],A[B]];Tr(z())&&(t.roundRect(g.x,g.y,g.w,g.h,z()),t.clip(),t.beginPath());for(const[Ie,re]of[Za(U,j),Za(Te,de),Za(de,Te),Za(j,U)])t.lineTo(Ie,re);t.clip(),t.beginPath();const ke=[(U[0]+j[0])/2,(U[1]+j[1])/2],_e=[(Te[0]+de[0])/2,(Te[1]+de[1])/2];t.moveTo(...Za(ke,_e)),t.lineTo(...Za(_e,ke))}t.lineWidth=X,t.strokeStyle=P,t.setLineDash(F==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},C=(p,g,z,T,se,K,ne)=>{let te;const x=()=>te??(te=Ho(g,z.width,z.height)),E=/blur\(([\d.]+)px\)/.exec(g.backdropFilter);E&&pi(t,T,x(),Number(E[1])),t.globalAlpha=se;const R=ne?p.getClientRects():void 0;if(R&&R.length>1){const A=(g.boxDecorationBreak||g.getPropertyValue("-webkit-box-decoration-break"))==="clone",X=g.direction==="rtl";let F=0;for(const B of R)F+=B.width;let P=0;for(const B of R){const U={x:B.left-d,y:B.top-f,w:B.width,h:B.height};t.save(),t.beginPath(),t.rect(U.x,U.y,U.w,U.h),t.clip(),A||(U.x-=X?F-P-B.width:P,U.w=F),P+=B.width;let Te;k(g,U,()=>Te??(Te=Ho(g,U.w,U.h))),t.restore()}}else k(g,T,x);if(p instanceof SVGSVGElement){hi(t,p,g.color,T,c,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&tn(p)&&t.drawImage(p,T.x,T.y,T.w,T.h);return}if(p instanceof HTMLImageElement){const A=p.currentSrc||p.src;if(!A)return;const X=p.complete&&p.naturalWidth&&tn(p,A)?p:kr(A);lo(X,c)&&tn(X,A)&&qo(t,X,X.naturalWidth,X.naturalHeight,T,x(),g);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&tn(p,p.currentSrc)&&qo(t,p,p.videoWidth,p.videoHeight,T,x(),g);return}const W=p!==e&&g.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;W&&(t.save(),t.beginPath(),t.roundRect(T.x,T.y,T.w,T.h,x()),t.clip()),K(),W&&t.restore()};N(e,1);for(let p=0;p<w.length;p++){if(n){const g=w[p].element.getBoundingClientRect();if(!(g.right>n.left&&g.left<n.right&&g.bottom>n.top&&g.top<n.bottom))continue}N(w[p].element,w[p].opacity,!0)}t.globalAlpha=1}function Fr(t,e,a,r,o){Hn(t,e,{...o,origin:a,region:{left:a.left-r,top:a.top-r,right:a.left+a.width+r,bottom:a.top+a.height+r}})}const Qo=1.08,Mi=1.04,er=.08,Ei=6,Si=.25,tr=new WeakMap,ar=.16,nr=.15,Tn={x:24,y:20},hn={amount:.5,in:30,out:5,even:4,back:12},Un={after:120,apart:50};let or=0,Lr=0;function Ri(t,e){const a=()=>{const r=Math.max(or,Lr+Un.after)-performance.now();if(r>0)return t(window.setTimeout(a,r));or=performance.now()+Un.apart,t(0),e()};t(window.setTimeout(a,Un.after))}const Zn=24,Jn=128,Ti=`
${Gs}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function ro(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((o,n)=>ro(o,e[n]));if(!ue.isValidElement(t)||!ue.isValidElement(e)||t.type!==e.type||t.key!==e.key)return!1;const a=t.props,r=e.props;for(const o of new Set([...Object.keys(a),...Object.keys(r)])){const n=a[o],s=r[o];if(o==="children"){if(!ro(n,s))return!1}else if((o==="icon"||(n===null||typeof n!="object")&&typeof n!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(n,s)&&!(typeof n=="function"&&typeof s=="function"))return!1}return!0}function On({children:t}){const[e,a]=ue.useState({look:t,turn:0}),r=Array.isArray(t);if(!r&&!ro(e.look,t)&&a({look:t,turn:e.turn+1}),r)return Y.jsx(Y.Fragment,{children:t.map((o,n)=>Y.jsx(On,{children:o},n))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return Y.jsx(Y.Fragment,{children:t});if(typeof t=="string"||typeof t=="number"){const o=String(t);return Y.jsxs(Y.Fragment,{children:[Y.jsx("span",{"aria-hidden":!0,children:Array.from(o,(n,s)=>Y.jsx("span",{"data-glass-letter":"",style:{"--glass-c":s},children:n},s))},e.turn),Y.jsx("span",{className:"sr-only",children:o})]})}return Y.jsx("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}function Br(){return Y.jsx("style",{href:"liquid-glass",precedence:"default",children:Ti})}function co({material:t="clear",droplet:e="none",tint:a=.6,blur:r=0,backdrop:o,live:n=!1,slack:s=0,except:c,trigger:l,disabled:h=!1,swell:d=!0,pulse:f,pulseHold:w,pull:M=!0,restHeight:_,optics:O}){const N=ue.useRef(null),k=ue.useRef(e);k.current=e;const C=Math.max(0,typeof s=="number"?s:s.x??0),p=Math.max(0,typeof s=="number"?s:s.y??0),g=typeof s=="object"&&!!s.fixedWidth,z=ue.useRef({tint:a,blur:r,optics:O,restHeight:_});z.current={tint:a,blur:r,optics:O,restHeight:_};const T=ue.useRef(null);ue.useEffect(()=>{var E;return(E=T.current)==null?void 0:E.call(T)},[e,a,r,O,_]);const se=ue.useRef(null),K=ue.useRef(w);K.current=w;const ne=ue.useRef(null),te=ue.useRef(e);ue.useEffect(()=>{var R;const E=te.current;te.current=e,E!==e&&E!=="none"&&e!=="none"&&((R=ne.current)==null||R.call(ne))},[e]);const x=ue.useRef(f);return ue.useEffect(()=>{var E;Object.is(x.current,f)||(x.current=f,(E=se.current)==null||E.call(se))},[f]),ue.useEffect(()=>{const E=N.current,R=E==null?void 0:E.parentElement,W=E==null?void 0:E.getContext("2d"),A=h?null:wn();if(!E||!R||!W||!A)return;const X=t==="clear";let F=0,P=0,B=!1,U=null,Te=null,de=[1,1,1],j=[[1,1,1],[1,1,1]],ke=null,_e=1,Ie=null,re=!1,V=1,ee=!1,fe=!1,we=!1,ge=!1,it=!1;const I={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},lt={x:0,v:0},Ye={x:0,v:0},ct={x:0,v:0},xt={x:1,v:0},$={x:0,v:0};let qe=[];const Ke=[],ia=(Pe,Dt,Ft,dt)=>{const Nt=`${Dt.toFixed(1)}|${Ft.toFixed(3)}|${dt.toFixed(3)}`;if(Ke[Pe]===Nt)return;Ke[Pe]=Nt;const qt=qe[Pe].el.style;qt.setProperty("--glass-drop-x",`${Dt.toFixed(1)}px`),qt.setProperty("--glass-drop-size",Ft.toFixed(3)),qt.setProperty("--glass-drop-out",dt.toFixed(3))};let mt=0,vt=0,Bt=0,Pt=0;const ut=[];let pt=0,D=0,ae=0,q=!1;const Q=()=>{q=!1,ge?(Ye.v+=Tn.x,ct.v+=Tn.y):ae=ar};let ce=0,je=0,Re="",ht="",gt="";const me=Pe=>{Re!==Pe&&(Re=Pe,Pe?R.style.setProperty("--glass-bend",Pe):R.style.removeProperty("--glass-bend"))},Ue=()=>1+2*Ei/Math.max(F,1),Fe={canvas:E,ctx:W,dirty:!0,visible:!1,button:d,pull:M&&d,grow:1,step:(Pe,Dt)=>{if(Dt){lt.x=Ye.x=ct.x=lt.v=Ye.v=ct.v=0,$.x=B&&k.current==="apart"?1:0,$.v=0;for(const rt of ut)rt.x=$.x,rt.v=0;return pt=$.x?0:1,je=ge?1:0,D=ae=ce=0,q=!1,me(""),xt.x=1,Fe.grow=1,V!==1&&(Fe.dirty=!0),V=1,!1}const Ft=D>0;D=Math.max(0,D-Pe);const dt=ae>0;ae=Math.max(0,ae-Pe);const Nt=ge||Ft||dt?1:0,qt=we||d&&Fe.held===!0||Ft,Rt=qt?Math.min(Qo,Ue()):Nt?Math.min(Mi,Ue()):1,va=Lt(lt,qt?1:0,Jt.press,Pe),pa=Lt(Ye,Nt,Jt.hoverX,Pe),Oa=Lt(ct,Nt,Jt.hoverY,Pe),Wa=Lt(xt,Rt,Jt.press,Pe),Ot=k.current==="apart"&&Fe.visible&&!we,Qt=qe.length>0;let wa=B?Lt($,Ot?1:0,Qt?Ot?Jt.budBody:Jt.budIn:Ot?Jt.dropletOut:Jt.dropletIn,Pe):!1;Pt=Qt&&Ot?Pt+Pe:0;for(let rt=0;rt<qe.length;rt++){const Kt=Ot&&Pt>=ga.wait+(rt?ga.lead+(rt-1)*ga.stagger:0);(Lt(ut[rt]??(ut[rt]={x:0,v:0}),Kt?1:0,Kt?Jt.budOut:Jt.budIn,Pe)||Ot&&!Kt)&&(wa=!0)}pt=J(pt+(Ot?-1:1)*Pe*12),q&&(Ot||$.x<nr)&&Q(),ce=J(ce+((Ft?1:0)-ce)*Math.min(1,Pe*(Ft?hn.in:hn.out))),!Ft&&ce<.004&&(ce=0),je=J(je+(Nt-je)*Math.min(1,Pe*(Nt>je?hn.even:hn.back)));const Xa=ce*hn.amount*2*er;me(ce?`${(1+Xa*(Ye.x-je)*P/Math.max(F,1)).toFixed(4)} ${(1+Xa*(ct.x-je)).toFixed(4)}`:""),Fe.grow=xt.x;const $a=1-V>.004;return V=$a?V+(1-V)*Math.min(1,Pe*14):1,va||pa||Oa||Wa||wa||Ft||dt||q||ce>0||$a||X&&n&&Fe.visible},lens:Pe=>{var G,Z,xe,Le;if(Pe){F=R.offsetWidth,P=R.offsetHeight;const Ee=getComputedStyle(R),$e=Ce=>Ce.endsWith("%")?Math.min(F,P)*parseFloat(Ce)/100:parseFloat(Ce)||0,De=$e(Ee.borderTopLeftRadius);U=De>=Math.min(F,P)/2-.5?null:De;const st=[De,$e(Ee.borderTopRightRadius),$e(Ee.borderBottomRightRadius),$e(Ee.borderBottomLeftRadius)];Te=U!==null&&st.some(Ce=>Math.abs(Ce-De)>.01)?st:null;const He=B,Xe=k.current==="none"?[]:[...R.children].filter(Ce=>Ce.hasAttribute("data-glass-drop"));B=Xe.length>0;const Ge=Xe.length===1?Xe[0].dataset.glassDrop:"",be=Ge==="above"||Ge==="beside";qe=Xe.length>1||be?Xe.map(Ce=>({x:Ce.offsetLeft+R.clientLeft+Ce.offsetWidth/2-F/2,y:Ce.offsetTop+R.clientTop+Ce.offsetHeight/2-P/2,r:Ce.offsetWidth/2,el:Ce})).sort((Ce,et)=>Ce.x-et.x).slice(0,4):[],Ke.length=0,mt=qe.length>1?Math.max(0,F/2-(qe[0].x-qe[0].r-Math.max(0,qe[1].x-qe[1].r-qe[0].x-qe[0].r))):0,vt=Ge==="above"?Math.max(0,-P/2-(qe[0].y-qe[0].r)):0,Bt=Ge!=="beside"?0:qe[0].x<0?-Math.max(0,-F/2-(qe[0].x-qe[0].r)):Math.max(0,qe[0].x+qe[0].r-F/2),B!==He&&A.wake();const jt=A.resolveColor(xn(R.parentElement));if(de=[jt[0],jt[1],jt[2]],X){const Ce=z.current.optics,et=.2126*de[0]+.7152*de[1]+.0722*de[2],bt=(Ce==null?void 0:Ce.tintColor)||getComputedStyle(R).getPropertyValue("--glass-tint").trim()||(et>.5?"":((G=Ce==null?void 0:Ce.dark)==null?void 0:G.tintColor)??""),Ze=bt?A.resolveColor(bt):null,Tt=Ze?[Ze[0],Ze[1],Ze[2]]:et>.5?[1,1,1]:[0,0,0],zt=.2126*Tt[0]+.7152*Tt[1]+.0722*Tt[2]>.5?"light":"dark";R.dataset.glassTone!==zt&&(R.dataset.glassTone=zt),re=zt==="dark",j=[Tt,Tt];const ze=re?{...Ce,...Ce==null?void 0:Ce.dark}:Ce,Oe=ze!=null&&ze.borderColor&&(ze.borderAlpha??0)>0?A.resolveColor(ze.borderColor):null;ke=Oe?[[Oe[0],Oe[1],Oe[2]],[Oe[0],Oe[1],Oe[2]]]:null,_e=Oe?J(((ze==null?void 0:ze.borderAlpha)??0)*Oe[3]):1;const kt=((ze==null?void 0:ze.outlineAlpha)??0)>0?A.resolveColor((ze==null?void 0:ze.outlineColor)||"#000000"):null;Ie=kt?{color:[kt[0],kt[1],kt[2]],alpha:J(((ze==null?void 0:ze.outlineAlpha)??0)*kt[3])}:null,V=1,fe=!0}else{const Ce="glassReady"in R.dataset,et=R.style.transition;R.style.transition="none",Ce&&delete R.dataset.glassReady;const bt=getComputedStyle(R),Ze=A.resolveColor(bt.backgroundColor),Tt=bt.borderTopStyle==="solid"&&parseFloat(bt.borderTopWidth)||0,zt=A.resolveColor(bt.borderTopColor),ze=bt.backgroundImage!=="none"||bt.borderTopStyle!=="solid"&&bt.borderTopStyle!=="none";Ce&&(R.dataset.glassReady="",getComputedStyle(R).backgroundColor),R.style.transition=et;const Oe=Va(de,[Ze[0],Ze[1],Ze[2]],Ze[3]),kt=Tt>0&&zt[3]>.02?Va(Oe,[zt[0],zt[1],zt[2]],zt[3]):null;ee=ze||Ze[3]<.02&&!kt;const ua=fe?Va(j[0],j[1],V):Oe,Ba=fe&&ke?Va(ke[0],ke[1],V):kt??Oe,aa=fe&&(ua.some((Pa,Be)=>Math.abs(Pa-Oe[Be])>.004)||!!ke!=!!kt);j=[ua,Oe],ke=kt?[Ba,kt]:null,V=aa?0:1,fe=!0,aa&&A.wake()}}if(F<2||P<2)return null;if(ee)return it&&(it=!1,delete R.dataset.glassReady),null;const Dt=J(lt.x,-.12,1.15),Ft=Math.max(.5,xt.x),dt=at(1,Math.min(Qo,Ue()),Dt)/Ft,Nt=P*er/Ft,qt=qe.length>0,Rt=B?J($.x,0,qt?1.2:1.06):0,va=qt?mt*Rt:P*(1+Si)*Rt,pa=vt*(1-Rt),Oa=Math.abs(Bt)*(1-Rt),Wa=Math.sign(Bt),Ot=Math.max(1,z.current.restHeight??P),Qt=P/2*dt+Nt*ct.x,wa=(F/2-P/2)*dt+Nt*at(Ye.x-ct.x,Ye.x*.5,xa(0,.15,Rt)),Xa=qt?Math.ceil((qe[qe.length-1].x-(F/2-mt))*ga.overshoot)+2:0,$a=Math.max(F/2*dt+Nt*Ye.x,!qt&&Rt>.001?wa+Qt:0),rt=((Z=Fe.pulled)==null?void 0:Z.sx)??1,Kt=((xe=Fe.pulled)==null?void 0:xe.sy)??1,Aa=rt===1&&Kt===1?0:Math.max(F,P)<=ft.smallUntil?ft.smallStretchMax:ft.stretchMax,Sa=d?Math.ceil(Rr(P)/4)+3:0,Qe=z.current.optics,Ca=((Qe==null?void 0:Qe.shadow)??1)>0,Fa=(d?34:34*.6)*Math.max(.05,(Qe==null?void 0:Qe.shadowSoftness)??1)*1.5,yn=((d?22:22*.5)*Math.max(0,(Qe==null?void 0:Qe.shadowOffset)??1)*1.6+Fa)/mn,Ha=Ca&&((Qe==null?void 0:Qe.shadowSoftness)??1)>1?Math.ceil(Ot*Fa/mn)+8:0,Ra=(Qe==null?void 0:Qe.bendMode)!=="bezel"?0:Qe.bendDepth===void 0?Math.min(.3*Math.min(F,P),36):J(Qe.bendDepth)*Math.min(F,P)/2,ba=Ra>0?{depth:Ra,bend:((Qe==null?void 0:Qe.refraction)??2)*.5*Ra,zoom:Qe==null?void 0:Qe.zoom,split:.2*Math.max(0,(Qe==null?void 0:Qe.dispersion)??.6),shine:Qe==null?void 0:Qe.rimShine}:void 0,on=ba&&ba.bend<0?Math.ceil(-ba.bend)+2:0,ot=Ee=>Math.max(8,Math.ceil($a*(1+Ee)-F/2+2),Sa,Xa,Ha,on,Bt?Math.ceil(Math.abs(Bt))+10:0),La=Ee=>Math.max(10,Math.ceil(Qt*(1+Ee)-P/2+2),Sa,Math.ceil(Ha/3),on,vt?Math.ceil(vt)+10:0),wt=ot(Aa),_t=La(Aa),ca=Math.max(Ca?Math.round(Ot*Math.max(.8,yn+.08)+4)+(Ha?8:0):_t,on),Wt=_t+(C>0||p>0?(Zn-(Math.ceil(P)+_t+ca)%Zn)%Zn:0),rn=Aa?{x:wt-ot(0),top:_t-La(0)}:void 0,Ga=C>0&&!g?(Jn-(Math.ceil(F)+2*wt)%Jn)%Jn:0,sn=`${wt+F/2}px ${Wt+P/2}px`,qa=rt===1&&Kt===1?"":`${(1/rt).toFixed(6)} ${(1/Kt).toFixed(6)}`;(qa!==ht||qa&&sn!==gt)&&(E.style.transformOrigin=gt=sn,E.style.scale=ht=qa);const Ta=R.getBoundingClientRect(),i=J(lt.x),u=Ot/mn,v=at(mn*.42,62,i),y=U===null?999:U*(Qt/(P/2)),L=Te?Te.map(Ee=>Ee*(Qt/(P/2))):void 0,{tint:S,blur:m,optics:b}=z.current,oe=Math.max(J((b==null?void 0:b.light)??1,0,3),1e-4),he=P*.34*Kt*xa(0,.15,Rt)*(1-xa(.8,1,Rt)),Ae=Math.hypot(Qt*Kt,va*dt*rt/2)-Qt*Kt,ie=qt?qe.flatMap((Ee,$e)=>{var Ge;const De=Math.min(((Ge=ut[$e])==null?void 0:Ge.x)??0,1+ga.overshoot),st=at(ga.seed,1,xa(0,Math.min(1,ga.grown+$e*ga.grownStep),De)),He=at(at(qe[0].x,Ee.x,J(ga.from)),Ee.x,De);if(ia($e,He-Ee.x,st,J(De)),De<=.001)return[];const Xe=Ot*ga.softness*xa(0,.15,De)*(1-xa(.8,1,De));return[{x:He,y:Ee.y+pa/2,r:Ee.r*st,k:Xe*(1-.6*pt)}]}):void 0;return{left:-wt-R.clientLeft,top:-Wt-R.clientTop,width:F+2*wt+Ga,height:P+Wt+ca,room:rn,unit:u,cx:wt+F/2,cy:Wt+P/2-pa/2,hx:((F/2-va/2)*dt+Nt*Ye.x)*rt+Oa/2,hy:Qt*Kt+pa/2,radius:y,corners:L,bodyX:-va/2*dt*rt+Wa*Oa/2,droplets:ie,droplet:!qt&&Rt>.001?{x:wa*rt,r:Qt*Kt,k:at(he,Math.min(he,4*Ae),pt)}:void 0,bevel:(U===null?v:Math.min(v,y/u*1.2))*Math.max(.05,(b==null?void 0:b.bevel)??1),band:U===null||B?void 0:v*.35*Math.max(.05,(b==null?void 0:b.bendDepth)??1),shadow:.12*at(.55,1,i)*Math.max(0,(b==null?void 0:b.shadow)??1)/oe,shadowSoftness:34*at(.6,1,i)*Math.max(.05,(b==null?void 0:b.shadowSoftness)??1),shadowOffset:22*at(.5,1,i)*Math.max(0,(b==null?void 0:b.shadowOffset)??1),shadowFlush:b==null?void 0:b.shadowFlush,strength:oe,tune:b&&{rim:b.rim,rimWidth:b.rimWidth,fresnel:b.fresnel,inner:b.inner,reflection:b.reflection,caustic:b.caustic,mirror:b.mirror,bendCurve:b.bendCurve,bendDepth:b.bendDepth,saturation:b.saturation,frostEdge:b.frostEdge},color:Va(j[0],j[1],V),border:ke?Va(ke[0],ke[1],V):void 0,borderAlpha:X?_e:void 0,borderWidth:X?b==null?void 0:b.borderWidth:void 0,outline:X&&Ie?{...Ie,width:Math.max(0,(b==null?void 0:b.outlineWidth)??1)}:void 0,surface:de,edgeClear:.2,cursorLight:(b==null?void 0:b.cursorLight)??!0,pointerLight:!0,reflection:X?{height:Ot,live:n,paint:(Ee,$e)=>{const De=R.getBoundingClientRect(),st={left:De.left+(De.width-F)/2-wt,top:De.top+(De.height-P)/2-Wt,width:F+2*wt+Ga,height:P+Wt+ca};Fr(Ee,(o?R.closest(o):null)??document.body,st,$e,{skip:He=>He===R||He.hasAttribute("data-glass-skip")||!!c&&He.matches(c),onStale:pe})}}:void 0,refraction:X?{paint:Ee=>{Ee.translate(wt,Wt);const $e=qs(de),De=$e!==I.fill;I.fill=$e,Ee.fillStyle=$e,Ee.fillRect(-wt,-Wt,F+2*wt+Ga,P+Wt+ca);const st=(o?R.closest(o):null)??document.body,He=R.getBoundingClientRect(),Xe=He.left+(He.width-F)/2,Ge=He.top+(He.height-P)/2,be=Ee.canvas,jt=`${be.width}:${be.height}:${Math.round(Xe*2)}:${Math.round(Ge*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ce=performance.now();I.ctx||(I.ctx=I.canvas.getContext("2d"));const et={left:Xe-wt,top:Ge-Wt,right:Xe+F+wt,bottom:Ge+P+ca},bt=Xe-I.lx+scrollX-I.sx,Ze=Ge-I.ly+scrollY-I.sy,Tt=I.pinned.filter(At=>{const Xt=At.getBoundingClientRect();return Xt.width>0&&Xt.height>0&&Xt.right>et.left&&Xt.left<et.right&&Xt.bottom>et.top&&Xt.top<et.bottom}),zt=scrollX===I.sx&&scrollY===I.sy?Tt.every(At=>I.painted.includes(At)):I.rigid&&!Tt.length&&!I.pins.some(At=>At.right>bt-wt&&At.left<bt+F+wt&&At.bottom>Ze-Wt&&At.top<Ze+P+ca),ze=!n&&zt&&I.size===`${be.width}:${be.height}`&&Math.abs(bt)<.05&&Math.abs(Ze)<.05,Oe=Ee.getTransform(),kt=jt!==I.key,ua=!n&&I.ex+I.ey>0&&zt&&Oe.a===I.a&&Oe.d===I.d&&bt-wt>I.box.left-.05&&Ze-Wt>I.box.top-.05&&bt+F+wt<I.box.right+.05&&Ze+P+ca<I.box.bottom+.05,Ba=I.scrolled;I.scrolled=!1,I.near!==Fe.near&&(I.near=Fe.near,I.stale=!0);const aa=Ce-I.at>(n?12:120),Pa=ze&&Ba,Be=!!I.ctx&&(I.stale||(ua?De:kt&&!ze||aa&&!Pa));if(clearTimeout(I.timer),I.timer=0,I.ctx&&Be){I.stale=!1,I.key=jt,I.at=Ce,I.size=`${be.width}:${be.height}`,I.lx=Xe,I.ly=Ge,I.sx=scrollX,I.sy=scrollY;const At=n?0:C,Xt=n?0:p,Da=Math.round(At*Oe.a),Ya=Math.round(Xt*Oe.d);I.ex=Da,I.ey=Ya,I.a=Oe.a,I.d=Oe.d,I.e=Oe.e,I.f=Oe.f,I.box={left:-wt-At,top:-Wt-Xt,right:F+wt+At,bottom:P+ca+Xt};const nt={left:et.left-At,top:et.top-Xt,right:et.right+At,bottom:et.bottom+Xt};(I.canvas.width!==be.width+2*Da||I.canvas.height!==be.height+2*Ya)&&(I.canvas.width=be.width+2*Da,I.canvas.height=be.height+2*Ya);const tt=I.ctx;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,I.canvas.width,I.canvas.height),tt.setTransform(Oe.a,Oe.b,Oe.c,Oe.d,Oe.e+Da,Oe.f+Ya);const ea={pinned:[],touched:!1,loose:!1};Hn(tt,st,{origin:{left:Xe,top:Ge},region:nt,pinnedIn:et,skip:ta=>{var yt;return ta===R||ta.hasAttribute("data-glass-skip")||!!((yt=Fe.near)!=null&&yt.includes(ta))||!!c&&ta.matches(c)},onStale:()=>{I.stale=!0,Fe.dirty=!0,A.wake()},found:ea}),I.pinned=ea.pinned,I.rigid=!ea.loose,I.painted=[],I.pins=[];for(const ta of ea.touched?ea.pinned:[]){const yt=ta.getBoundingClientRect();yt.width>0&&yt.height>0&&yt.right>et.left&&yt.left<et.right&&yt.bottom>et.top&&yt.top<et.bottom&&(I.painted.push(ta),I.pins.push({left:yt.left-Xe,top:yt.top-Ge,right:yt.right-Xe,bottom:yt.bottom-Ge}))}}Ee.save(),Ee.setTransform(1,0,0,1,0,0);const Je=ua&&!Be,ja=Je?-Math.round(I.ex+I.a*bt+I.e-Oe.e):-I.ex,Yt=Je?-Math.round(I.ey+I.d*Ze+I.f-Oe.f):-I.ey;Ee.drawImage(I.canvas,ja,Yt),Ee.restore(),(Je?!ze||!Ba&&Ce-I.at>Un.after:Pa&&aa&&!Be)&&Ri(At=>I.timer=At,()=>{I.stale=!0,Fe.repaint=!0,A.wake()});const ln=`${be.width}:${be.height}:${ja}:${Yt}`,Mn=ln!==I.read;return I.read=ln,Je&&Mn&&(Lr=Ce),Be||De||Mn},refract:at(44,37,i)*Math.max(0,(b==null?void 0:b.refraction)??1),magnify:Math.max(0,(b==null?void 0:b.magnify)??0),dispersion:Math.max(0,(b==null?void 0:b.dispersion)??.12),blurCenter:Math.max(0,(b==null?void 0:b.clearBlur)??.35),blurEdge:Math.max(0,(b==null?void 0:b.clearBlurEdge)??2.2),frost:J(re?((Le=b==null?void 0:b.dark)==null?void 0:Le.tint)??S:S),blur:m,blurMix:b==null?void 0:b.frostMix,radial:(b==null?void 0:b.bendMode)==="radial"?.065*Math.max(0,(b==null?void 0:b.refraction)??1):void 0,bezel:ba}:void 0,screenX:Ta.left+Ta.width/2,screenY:Ta.top+Ta.height/2,scale:Ta.width/Math.max(F*rt,.001)}},drawn:()=>{it||(it=!0,R.dataset.glassReady="")},lost:()=>{delete R.dataset.glassReady,Fe.grow=1}},le=()=>R.matches(":disabled, [aria-disabled='true']"),pe=()=>{Fe.dirty=!0,A.wake()};T.current=pe,ne.current=()=>{!d||R.matches(":disabled")||(B&&k.current==="merged"&&$.x>=nr?q=!0:Q(),pe())},se.current=()=>{!d||R.matches(":disabled")||(ge&&(Ye.v+=Tn.x,ct.v+=Tn.y),D=Math.max(0,K.current??ar),A.light(Fe),pe())},tr.set(R,()=>{A.light(Fe),pe()});const ye=()=>tr.delete(R),Se=()=>{!d||le()||(we=!0,A.wake())},ve=()=>{we=!1,A.wake()},Me=Pe=>{!d||Pe.pointerType!=="mouse"||le()||(ge=!0,pe())},Ne=()=>{we=!1,ge=!1,pe()},We=(l?R.closest(l):null)??R;We!==R&&(Fe.pressArea=We),We.addEventListener("pointerdown",Se),We.addEventListener("pointerup",ve),We.addEventListener("pointercancel",ve),We.addEventListener("pointerenter",Me),We.addEventListener("pointerleave",Ne);const Ut=new IntersectionObserver(([Pe])=>{Fe.visible=Pe.isIntersecting,pe()});Ut.observe(R);const fa=new ResizeObserver(pe);fa.observe(R),R.addEventListener("glass-measure",pe);const la=new MutationObserver(pe);la.observe(R,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});const ma=Pe=>{const Dt=Pe.target instanceof Element?Pe.target:null;if(!Dt)I.scrolled=!0;else if(Dt.contains(R))I.stale=!0;else{const Ft=Dt.getBoundingClientRect(),dt=E.getBoundingClientRect();if(!(Ft.right>dt.left&&Ft.left<dt.right&&Ft.bottom>dt.top&&Ft.top<dt.bottom))return}Fe.repaint=!0,A.wake()};return X&&addEventListener("scroll",ma,{passive:!0,capture:!0}),A.add(Fe),()=>{A.remove(Fe),clearTimeout(I.timer),W.clearRect(0,0,E.width,E.height),Ut.disconnect(),fa.disconnect(),R.removeEventListener("glass-measure",pe),la.disconnect(),removeEventListener("scroll",ma,{capture:!0}),We.removeEventListener("pointerdown",Se),We.removeEventListener("pointerup",ve),We.removeEventListener("pointercancel",ve),We.removeEventListener("pointerenter",Me),We.removeEventListener("pointerleave",Ne),delete R.dataset.glassReady,delete R.dataset.glassTone,R.style.removeProperty("--glass-bend");for(const Pe of qe)for(const Dt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Pe.el.style.removeProperty(Dt);E.style.scale="",T.current=null,se.current=null,ne.current=null,ye()}},[t,o,n,C,p,g,c,l,h,d,M]),Y.jsxs(Y.Fragment,{children:[Y.jsx(Br,{}),Y.jsx("canvas",{ref:N,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const so=80,kn=so*1.35/120,ki=.12,Ai=.35,Ci=100,Fi=80;function rr(t,e,a){const r=getComputedStyle(t).borderTopLeftRadius;return r.endsWith("%")?Math.min(e,a)*parseFloat(r)/100:parseFloat(r)||0}const sr=new WeakMap;function ir(t,e,a,r,o,n,s,c){let l=sr.get(e);l||sr.set(e,l=new Map);let h=l.get(a);if(!h){const d=e.cloneNode(!0);d.removeAttribute("class"),d.setAttribute("xmlns","http://www.w3.org/2000/svg"),d.setAttribute("width",String(n)),d.setAttribute("height",String(s)),d.style.color=a,h=new Image,h.onload=c,h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(d))}`,l.set(a,h)}h.complete&&h.naturalWidth&&t.drawImage(h,r,o,n,s)}const lr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Li(t,e,a,r,o,n){const s=a.getBoundingClientRect();let c;try{c=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const l=h=>{var _;if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;const d=getComputedStyle(h);if(d.display==="none"||d.visibility==="hidden")return;const f=h.getBoundingClientRect(),w=f.left-s.left,M=f.top-s.top;if(h instanceof SVGSVGElement){if(f.width<1||f.height<1)return;ir(t,h,o(d.color),w,M,f.width,f.height,n),ir(e,h,r,w,M,f.width,f.height,n);return}if(d.display!=="contents"&&f.width>1&&f.height>1){const O=Math.min(parseFloat(d.borderTopLeftRadius)||0,f.width/2,f.height/2);lr(d.backgroundColor)&&(t.beginPath(),t.roundRect(w,M,f.width,f.height,O),t.fillStyle=d.backgroundColor,t.fill());const N=parseFloat(d.borderTopWidth)||0;N>0&&d.borderTopStyle!=="none"&&lr(d.borderTopColor)&&(t.beginPath(),t.roundRect(w+N/2,M+N/2,f.width-N,f.height-N,Math.max(0,O-N/2)),t.lineWidth=N,t.strokeStyle=d.borderTopColor,t.stroke())}for(const O of h.childNodes)if(O instanceof Element)l(O);else if(O.nodeType===Node.TEXT_NODE&&((_=O.textContent)!=null&&_.trim())){const N=document.createRange();N.selectNodeContents(O);const k=N.getBoundingClientRect();if(k.width<1)continue;const C=O.textContent.trim(),p=d.textTransform==="uppercase"?C.toLocaleUpperCase(c):d.textTransform==="lowercase"?C.toLocaleLowerCase(c):C;for(const[g,z]of[[t,o(d.color)],[e,r]]){g.font=`${d.fontStyle} ${d.fontWeight} ${d.fontSize} ${d.fontFamily}`,g.letterSpacing=d.letterSpacing==="normal"?"0px":d.letterSpacing,g.textAlign="left",g.textBaseline="alphabetic";const T=g.measureText(p);g.fillStyle=z,g.fillText(p,k.left-s.left,k.top-s.top+(k.height-T.fontBoundingBoxAscent-T.fontBoundingBoxDescent)/2+T.fontBoundingBoxAscent)}}};l(a)}function Bi({value:t,orientation:e,disabled:a=!1}){const r=ue.useRef(null),o=ue.useRef(null);return ue.useEffect(()=>{const n=r.current,s=n==null?void 0:n.parentElement,c=n==null?void 0:n.getContext("2d"),l=a?null:wn();if(!n||!s||!c||!l)return;const h=window.matchMedia("(prefers-reduced-motion: reduce)");let d=null,f=!1,w=!1,M=!1,_=-1,O=!1,N=null,k=null,C=!1,p=!1,g=0,z=0,T=null,se=[0,0,0],K=[1,1,1],ne="white",te=[1,1,1];const x=D=>{const[ae,q,Q]=D.map(ce=>ce<=.04045?ce/12.92:((ce+.055)/1.055)**2.4);return .2126*ae+.7152*q+.0722*Q},E=D=>{const ae=l.resolveColor(D),q=x([0,1,2].map(ce=>at(te[ce],ae[ce],ae[3]))),Q=x(te);return(Math.max(q,Q)+.05)/(Math.min(q,Q)+.05)},R=D=>E(ne)>=E(D)?ne:D,W={x:0,v:0},A={x:0,v:0},X={x:0,v:0},F={x:0,v:0},P={x:0,v:0},B={x:0,v:0},U={x:1,v:0},Te=D=>{W.x=D.x,A.x=D.y,X.x=D.w,F.x=D.h,P.x=D.r??Math.min(D.w,D.h)/2,W.v=A.v=X.v=F.v=P.v=0},de=()=>[...s.querySelectorAll('[role="radio"], [role="tab"]')].map(D=>{const ae=s.getBoundingClientRect(),q=D.getBoundingClientRect();return{el:D,x:q.left-ae.left+q.width/2,y:q.top-ae.top+q.height/2,w:q.width,h:q.height}}),j=D=>D.length>=2&&Math.min(...D.map(ae=>ae.x+ae.w/2))>Math.max(...D.map(ae=>ae.x-ae.w/2))&&Math.max(...D.map(ae=>ae.y))-Math.min(...D.map(ae=>ae.y))>.5,ke=()=>{if(e==="vertical"||e==="horizontal")w=e==="vertical";else{const D=s.getAttribute("aria-orientation")??s.getAttribute("data-orientation");w=D==="vertical"||D==="horizontal"?D==="vertical":j(de())}s.style.touchAction=w?"pan-x":"pan-y"},_e=(D,ae,q,Q,ce)=>{if(w){const Re=q.map(ht=>ht.y);return{x:Q.x,y:J(ae,Math.min(...Re),Math.max(...Re)),w:Q.w,h:Q.h,r:ce}}const je=q.map(Re=>Re.x);return{x:J(D,Math.min(...je),Math.max(...je)),y:Q.y,w:Q.w,h:Q.h,r:ce}},Ie=(D,ae,q=de())=>{const Q=w&&j(q);let ce=null,je=1/0;for(const Re of q){const ht=w?Math.abs(Re.y-ae)+(Q?0:Math.max(0,Math.abs(Re.x-D)-Re.w/2)*4):Math.abs(Re.x-D)+Math.abs(Re.y-ae)*4;ht<je&&(je=ht,ce=Re)}return ce},re=()=>{f=!1,B.x=B.v=0,C=p=!1,U.x=1,U.v=0,T==null||T.cancel(),T=null,d&&Te(d),delete s.dataset.glassMoving,delete s.dataset.glassTraveling,fe.dirty=!0,setTimeout(()=>{var ae;const D=(ae=s.querySelector("[data-glass-highlight]"))==null?void 0:ae.parentElement;!f&&D&&(ne=getComputedStyle(D).color)},400)};let V=!1;const ee=()=>{f||!d||(Te(d),f=!0)},fe={canvas:n,ctx:c,dirty:!1,visible:!1,step:(D,ae)=>{if(!f||!d)return!1;if(ae)return re(),!1;let q=d;const Q=N!==null||k!==null;if(Q){const Se=de(),ve=N??W.x,Me=k??A.x,Ne=Ie(ve,Me,Se);Ne&&Se.length&&(q=_e(ve,Me,Se,Ne,d.r))}else C&&(q={x:W.x,y:A.x,w:X.x,h:F.x,r:d.r});const ce=Q?Jt.drag:Jt.slide,je=Lt(W,q.x,ce,D),Re=Lt(A,q.y,ce,D),ht=Lt(X,q.w,ce,D),gt=Lt(F,q.h,ce,D),me=q.r!==null&&Lt(P,q.r,ce,D),Ue=!Q&&Math.hypot(W.x-q.x,A.x-q.y)>(w?d.h:d.w)*.06;V&&!Ue&&!M&&!C&&!p&&l.light(fe,{brief:!0}),V=Ue;const Fe=M||Ue||C;!Fe||p?delete s.dataset.glassTraveling:"glassMoving"in s.dataset&&(s.dataset.glassTraveling="");const le=Lt(B,Fe?1:0,Jt.press,D),pe=Lt(U,p?0:1,Jt.press,D);if(p&&U.x<.02)return re(),!1;const ye=je||Re||ht||gt||le||me||pe;return!ye&&!M&&!C&&!l.lit(fe)&&re(),ye},lens:()=>{if(!f||!d)return null;const D=J(U.x,0,1.15);if(D<.02)return null;const ae=J(B.x,-.12,1.15),q=J(B.x),Q=1-q,ce=16,je=Math.max(d.h,F.x),Re=Math.round(je*.3+6),ht=Math.round(je*1.1+8),gt=s.getBoundingClientRect(),me=F.x/so*D,Ue=1+Ai*ae,Fe=X.x/2*(1+ki*ae)*D,le=F.x/2*Ue*D,pe=at(so*.42,62*kn,q),ye=d.r===null,Se=ye?999:Math.min(P.x*Ue*D,Fe,le);return{left:-ce,top:-Re,width:s.offsetWidth+2*ce,height:s.offsetHeight+Re+ht,unit:me,cx:ce+W.x,cy:Re+A.x,hx:Fe,hy:le,radius:Se,bodyX:0,bevel:ye?pe:Math.min(pe,Se/me*1.2),band:ye?void 0:pe*.35,shadow:.12*at(.55,1,q),shadowSoftness:34*kn*at(.6,1,q),shadowOffset:22*kn*at(.5,1,q),strength:q,color:se,surface:K,edgeClear:0,refraction:{paint:(ve,Me)=>{ve.translate(ce,Re),Me.translate(ce,Re),Li(ve,Me,s,ne,R,()=>{fe.dirty=!0,l.wake()})},refract:at(6,37,q)*kn*at(.06,1,q),magnify:.12*q,dispersion:.12*q,blurCenter:at(.35,4,Q),blurEdge:at(2.2,4,Q),frost:Q},cursorLight:!0,pointerLight:!0,reflection:{height:je,paint:(ve,Me)=>{Fr(ve,document.body,{left:gt.left-ce,top:gt.top-Re,width:s.offsetWidth+2*ce,height:s.offsetHeight+Re+ht},Me,{skip:Ne=>Ne===n||Ne.hasAttribute("data-glass-skip"),onStale:()=>{fe.dirty=!0,l.wake()}})}},screenX:gt.left+W.x,screenY:gt.top+A.x}},drawn:()=>{!f||"glassMoving"in s.dataset||(s.dataset.glassMoving="",s.dataset.glassTraveling="")},lost:()=>{clearTimeout(g),clearTimeout(z),M=!1,_=-1,N=k=null,re()}},we=()=>{const D=s.querySelector("[data-glass-highlight]"),ae=D==null?void 0:D.parentElement;if(!D||!ae)return null;const q=s.getBoundingClientRect(),Q=ae.getBoundingClientRect();if(Q.width<2||Q.height<2)return null;const ce=l.resolveColor(getComputedStyle(D).backgroundColor);se=[ce[0],ce[1],ce[2]];const je=l.resolveColor(xn(s.parentElement));K=[je[0],je[1],je[2]];const Re=l.resolveColor(getComputedStyle(s).backgroundColor);te=[at(je[0],Re[0],Re[3]),at(je[1],Re[1],Re[3]),at(je[2],Re[2],Re[3])];const ht=getComputedStyle(ae);f||(ne=ht.color);let gt=rr(D,Q.width,Q.height);(ht.overflowX!=="visible"||ht.overflowY!=="visible")&&(gt=Math.max(gt,rr(ae,Q.width,Q.height)));const me=Q.width,Ue=Q.height;return{x:Q.left-q.left+me/2,y:Q.top-q.top+Ue/2,w:me,h:Ue,r:gt>=Math.min(me,Ue)/2-.5?null:gt}},ge=D=>{const ae=ne,q=d,Q=we();if(!(Q&&q&&Math.abs(Q.x-q.x)<.5&&Math.abs(Q.y-q.y)<.5&&Math.abs(Q.w-q.w)<.5&&Math.abs(Q.h-q.h)<.5&&Q.r===q.r)){if(C&&(C=p=!1,clearTimeout(z),T==null||T.cancel(),T=null),!D||O||!Q||!q||!fe.visible||h.matches){d=Q,f&&!M&&re();return}ne=ae,ee(),d=Q,l.wake()}};o.current=ge,ge(!1);let it=0,I=0,lt=!1;const Ye=D=>D.clientX-s.getBoundingClientRect().left,ct=D=>D.clientY-s.getBoundingClientRect().top,xt=()=>{if(g=0,!M||f||!d||!fe.visible)return;const D=de();if(!D.length)return;const ae=N??it,q=k??I,Q=Ie(ae,q,D);if(!Q)return;Te(_e(ae,q,D,Q,d.r)),U.x=U.v=0,B.x=1,B.v=0,C=f=!0,N=ae,k=q;const ce=s.querySelector("[data-glass-highlight]");T=(ce==null?void 0:ce.animate([{opacity:getComputedStyle(ce).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,l.wake()},$=()=>{z=0,!(!C||M)&&(p=!0,T==null||T.reverse(),l.wake())},qe=D=>{if(D.pointerId!==_)return;const ae=Ye(D),q=ct(D);!lt&&Math.abs(w?q-I:ae-it)<4||(lt=!0,w?k=q:N=ae,g&&(clearTimeout(g),xt()),l.wake())},Ke=D=>{if(D.pointerId===_){if(_=-1,removeEventListener("pointermove",qe),removeEventListener("pointerup",Ke),removeEventListener("pointercancel",Ke),clearTimeout(g),g=0,M=!1,lt&&(N!==null||k!==null)&&D.type==="pointerup"){const ae=Ie(N??W.x,k??A.x);ae&&!ae.el.querySelector("[data-glass-highlight]")?(ae.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),ae.el.click()):C=!1}C&&(D.type==="pointercancel"?$():z=window.setTimeout($,Fi)),N=k=null,l.wake()}},ia=D=>{if(O=!1,D.button!==0||_!==-1||h.matches||!d||!fe.visible)return;const ae=D.target instanceof Element?D.target.closest('[role="radio"], [role="tab"]'):null;if(!ae)return;clearTimeout(g),clearTimeout(z),p&&re(),ke(),M=!0,_=D.pointerId,lt=!1,it=Ye(D),I=ct(D),!f&&!ae.querySelector("[data-glass-highlight]")&&!ae.matches(':disabled, [aria-disabled="true"], [data-disabled]')?g=window.setTimeout(xt,Ci):ee(),addEventListener("pointermove",qe),addEventListener("pointerup",Ke),addEventListener("pointercancel",Ke),l.wake()},mt=()=>{O=!0},vt=D=>{_!==-1&&D.preventDefault()};s.addEventListener("pointerdown",ia),s.addEventListener("keydown",mt,{capture:!0}),s.addEventListener("dragstart",vt);const Bt=s.style.touchAction;ke();const Pt=new MutationObserver(()=>ke());Pt.observe(s,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const ut=new IntersectionObserver(([D])=>{fe.visible=D.isIntersecting});ut.observe(s);const pt=new ResizeObserver(()=>{ke(),f||ge(!1)});return pt.observe(s),l.add(fe),()=>{l.remove(fe),c.clearRect(0,0,n.width,n.height),ut.disconnect(),pt.disconnect(),Pt.disconnect(),s.removeEventListener("pointerdown",ia),s.removeEventListener("keydown",mt,{capture:!0}),s.removeEventListener("dragstart",vt),removeEventListener("pointermove",qe),removeEventListener("pointerup",Ke),removeEventListener("pointercancel",Ke),clearTimeout(g),clearTimeout(z),T==null||T.cancel(),s.style.touchAction=Bt,o.current=null,delete s.dataset.glassMoving,delete s.dataset.glassTraveling}},[a,e]),ue.useEffect(()=>{var n;(n=o.current)==null||n.call(o,!0)},[t]),Y.jsxs(Y.Fragment,{children:[Y.jsx(Br,{}),Y.jsx("canvas",{ref:r,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const Pi={sm:"h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",md:"h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",lg:"h-10 px-4 text-sm gap-2 [&_svg]:size-4"},Di={sm:"rounded-[18px]",md:"rounded-[20px]",lg:"rounded-[24px]"};function cr({options:t,value:e,onValueChange:a,orientation:r="horizontal",name:o,size:n="md",highlightClassName:s="bg-white dark:bg-neutral-700",className:c="",...l}){const h=r==="vertical",d=/(^|\s)!?rounded-/.test(c)?"":h?Di[n]:"rounded-full";return Y.jsxs(rs,{"aria-label":l["aria-label"],value:e,onValueChange:f=>{f!==null&&a(f)},orientation:r,name:o,"data-glass-host":"",className:`relative isolate inline-flex ${h?"flex-col items-stretch":"items-center"} gap-1 ${d} bg-black/[0.05] p-1 dark:bg-white/[0.08] ${c}`,children:[Y.jsx(Bi,{value:e,orientation:r}),t.map(f=>{const w=f.value===e;return Y.jsxs(ss,{value:f.value,"aria-label":f["aria-label"],className:`relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${Pi[n]} ${w?"text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400":"text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,children:[w&&Y.jsx("span",{"aria-hidden":!0,"data-glass-highlight":"",className:`absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${s}`}),f.icon&&Y.jsx("span",{className:"relative z-20 flex",children:f.icon}),f.label!==void 0&&f.label!==null&&f.label!==""&&Y.jsx("span",{className:"relative z-20",children:f.label})]},f.value)})]})}const uc=Object.freeze(Object.defineProperty({__proto__:null,GlassTabs:cr,default:cr},Symbol.toStringTag,{value:"Module"})),_i={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},zi={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function ur({children:t,material:e="clear",size:a="md",icon:r,iconPosition:o="end",tint:n,pull:s=!0,asChild:c=!1,tempo:l,className:h="",type:d="button",...f}){const w=c?`${ue.Children.only(t).props.className??""} ${h}`:h,_=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(w)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${_i[a]} ${zi[e]}`,O=N=>Y.jsxs(Y.Fragment,{children:[Y.jsx(co,{material:e,tint:n,pull:s}),r&&o==="start"&&Y.jsx(On,{children:r}),Y.jsx(On,{children:N}),r&&o==="end"&&Y.jsx(On,{children:r})]});if(c){const N=ue.Children.only(t);return ue.cloneElement(N,{...f,"data-glass-host":"","data-glass-tempo":l,className:`${_} ${N.props.className??""} ${h}`},O(N.props.children))}return Y.jsx(is,{"data-glass-host":"","data-glass-tempo":l,type:d,className:`${_} ${h}`,...f,children:O(t)})}const hc=Object.freeze(Object.defineProperty({__proto__:null,GlassButton:ur,default:ur},Symbol.toStringTag,{value:"Module"})),Ht={span:420,reach:1.15,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ni=120,Ii=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ui=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,An=.19;function Oi(t,e,a,r){const o=c=>c*t*Math.exp(-c/a)+e*Math.exp(-2*c/a);if(t*a/Math.E+e*Math.exp(-96/a)<An)return 0;if(o(r)>=An)return r;let n=Math.min(a,r);if(o(n)<An)return n;let s=r;for(let c=0;c<24;c++){const l=(n+s)/2;o(l)>=An?n=l:s=l}return s}let Ja;function Pr(){if(Ja!==void 0)return Ja;Ja=null;const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),r=a.getContext("2d");if(!e||!r)return null;const o=(d,f)=>{const w=e.createShader(d);return w?(e.shaderSource(w,f),e.compileShader(w),w):null},n=o(e.VERTEX_SHADER,Ii),s=o(e.FRAGMENT_SHADER,Ui),c=e.createProgram();if(!n||!s||!c)return null;if(e.attachShader(c,n),e.attachShader(c,s),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){for(const d of[n,s])e.getShaderParameter(d,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(d));return null}e.useProgram(c),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const l=e.getAttribLocation(c,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(c,"uPage"),0);const h={};for(const d of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])h[d]=e.getUniformLocation(c,d);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{ra==null||ra.end(),Ja=null}),Ja={canvas:t,gl:e,at:h,tex:null,tw:0,th:0,picture:a,ctx:r},Ja}let ra=null;function Wi(t,e,a,r){if(!Xi())return null;const o=wn(),n=Pr();if(!o||!n)return null;const{canvas:s,gl:c,at:l,picture:h,ctx:d}=n,f=Math.max(120,e.span??Ht.span),w=f*Ht.reach,M=Math.max(0,Math.floor(t.x-w)),_=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-w)),O=Math.min(innerWidth,Math.ceil(t.x+w)),N=Math.min(innerHeight,Math.ceil(t.y+w)),k=O-M,C=N-_;if(k<8||C<8)return null;const p=Math.min(2,devicePixelRatio||1),g=(ra==null?void 0:ra.gather)??0;ra==null||ra.end();const z=re=>{var V;return re.hasAttribute("data-glass-skip")||!!((V=e.skip)!=null&&V.call(e,re))};let T=!1;const se=()=>{T=!1,d.setTransform(p,0,0,p,0,0),d.fillStyle=xn(document.body),d.fillRect(0,0,k,C),Hn(d,document.body,{origin:{left:M,top:_},region:{left:M,top:_,right:O,bottom:N},skip:z,onStale:()=>void(T=!0)}),c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,h),c.generateMipmap(c.TEXTURE_2D)},K=()=>document.getAnimations().some(re=>{var fe;if(re.playState!=="running")return!1;const V=(fe=re.effect)==null?void 0:fe.target;if(!V)return!1;for(let we=V;we;we=we.parentElement)if(z(we))return!1;const ee=V.getBoundingClientRect();return ee.width>0&&ee.height>0&&ee.right>M&&ee.left<O&&ee.bottom>_&&ee.top<N});h.width=Math.round(k*p),h.height=Math.round(C*p),s.width=h.width,s.height=h.height,s.style.left=`${M}px`,s.style.top=`${_}px`,s.style.width=`${k}px`,s.style.height=`${C}px`,c.viewport(0,0,s.width,s.height),c.activeTexture(c.TEXTURE0),!n.tex||n.tw!==h.width||n.th!==h.height?(n.tex&&c.deleteTexture(n.tex),n.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,n.tex),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texStorage2D(c.TEXTURE_2D,Math.floor(Math.log2(Math.max(h.width,h.height)))+1,c.RGBA8,h.width,h.height),n.tw=h.width,n.th=h.height):c.bindTexture(c.TEXTURE_2D,n.tex),se();let ne=performance.now();const te=J(f/600,.25,1),x=.5*w/Math.sqrt(Ht.tight);c.uniform2f(l.uRes,k,C),c.uniform1f(l.uDpr,p),c.uniform2f(l.uO,t.x-M,t.y-_),c.uniform1f(l.uSpan,f),c.uniform1f(l.uReach,w),c.uniform1f(l.uScale,te),c.uniform1f(l.uWidth,x);const E=Ht.pull,R=Ht.falloff*f,W=(e.haze??Ht.haze)*te;c.uniform2f(l.uLean,E,Ht.falloff),c.uniform4f(l.uWave,e.haze??Ht.haze,Ht.crest,Ht.trough,Ht.wake),c.uniform1f(l.uSplit,Ht.split);const A=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,X=Math.max(0,e.soft??0);let F="";const P=()=>{var fe;const re=(fe=e.keep)==null?void 0:fe.getBoundingClientRect(),V=re?`${re.left},${re.top},${re.width},${re.height}`:"";if(!re||V===F)return;F=V,c.uniform4f(l.uKeep,re.left+re.width/2-M,re.top+re.height/2-_,re.width/2,re.height/2),c.uniform1f(l.uKeepR,Math.min(re.width/2,re.height/2,A));const ee=e.keep instanceof HTMLElement&&e.keep.offsetWidth?re.width/e.keep.offsetWidth:1;c.uniform1f(l.uKeepSoft,X*ee)};c.uniform4f(l.uKeep,0,0,0,0),c.uniform1f(l.uKeepR,0),c.uniform1f(l.uKeepSoft,0),P();const B=performance.now();let U=!1,Te=()=>{};const de=()=>{U||(U=!0,Te(),removeEventListener("scroll",j,{capture:!0}),removeEventListener("resize",de),s.remove(),ra===ke&&(ra=null))},j=()=>{r!=null&&r()||de()},ke={end:de,gather:g};ra=ke;let _e=!0;const Ie=()=>{var lt;if(U)return!1;const re=performance.now();r!=null&&r()||(T?se():re-ne>=Ni&&(ne=re,K()&&se())),(lt=e.keep)!=null&&lt.isConnected&&!(r!=null&&r())&&P();const V=a(re-B,g,w);if(!V)return de(),!1;ke.gather=V.gather;const ee=V.ring>0?w:Oi(Math.abs(V.gather)*E,Math.abs(V.haze)*W,R,w);if(ee<=0)return _e||(_e=!0,c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),!0;_e=!1,c.uniform1f(l.uGather,V.gather),c.uniform1f(l.uHaze,V.haze),c.uniform1f(l.uFront,V.front),c.uniform1f(l.uRing,V.ring),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT);const fe=Math.max(0,Math.floor((t.x-M-ee-1)*p)),we=Math.min(s.width,Math.ceil((t.x-M+ee+1)*p)),ge=Math.max(0,Math.floor((t.y-_-ee-1)*p)),it=Math.min(s.height,Math.ceil((t.y-_+ee+1)*p)),I=we-fe<s.width||it-ge<s.height;return I&&(c.enable(c.SCISSOR_TEST),c.scissor(fe,s.height-it,Math.max(0,we-fe),Math.max(0,it-ge))),c.drawArrays(c.TRIANGLES,0,3),I&&c.disable(c.SCISSOR_TEST),!0};return addEventListener("scroll",j,{capture:!0,passive:!0}),addEventListener("resize",de),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),document.body.appendChild(s),Te=o.drive(Ie),{end:de,canvas:s}}function Xi(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!wn()&&!!Pr()}const hr=2;function $i(t,e={}){let a=0,r=0,o=0,n=0,s=!1;const c=Wi(t,e,(l,h,d)=>({gather:a,haze:r,front:o*d,ring:n}),()=>s);return c&&{lean:(l,h=l)=>{a=J(l,0,hr),r=J(h)},ripple:(l,h)=>{o=J(l),n=J(h,0,hr)},still:()=>void(s=!0),end:c.end,canvas:c.canvas}}const vn={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},Dr={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Hi(t){for(const e in vn)if(vn[e]===t)return Dr[e];return t}const Qa={colour:.6,blur:.35,trail:.5};function Gi(t){const e={...t};return e.strength*=Qa.colour,e.rimStrength*=Qa.colour,e.hairlineOpacity*=Qa.colour,e.gatherGlow*=Qa.colour,e.blur*=Qa.blur,e.blurBehind*=Qa.trail,(t.palette===vn.mono||t.palette===Dr.mono)&&(e.hairlineOpacity=0),e.palette=Hi(t.palette),e}function qi(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:vn.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:vn.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function _r(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function uo(t,e,a,r){const o=(n,s,c)=>{const l=1-n;return 3*l*l*n*s+3*l*n*n*c+n*n*n};return n=>{if(n<=0)return 0;if(n>=1)return 1;let s=0,c=1;for(let l=0;l<24;l++){const h=(s+c)/2;o(h,t,a)<n?s=h:c=h}return o((s+c)/2,e,r)}}const zr=uo(.22,1,.36,1);let dn=[.22,1,.36,1],dr=zr;function ji(t){const e=t.easeX1??.22,a=t.easeY1??1,r=t.easeX2??.36,o=t.easeY2??1;return e===.22&&a===1&&r===.36&&o===1?zr:((e!==dn[0]||a!==dn[1]||r!==dn[2]||o!==dn[3])&&(dn=[e,a,r,o],dr=uo(Math.min(Math.max(e,0),1),a,Math.min(Math.max(r,0),1),o)),dr)}const fr=uo(.42,0,.58,1),Gt=(t,e,a)=>{const r=Math.min(Math.max((a-t)/(e-t),0),1);return r*r*(3-2*r)};function Nr(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const Wn=60,Yi=1.4,Vi=.22,Ki=.5,Zi=100,Ji=.45,Qi=.2,el=.55;function tl(t,e,a,r,o,n,s){const c=_r(o),l=Math.min(Math.max(t,0),1)*c,h=l-o.anticipation,d=Gt(0,Math.max(o.anticipation,.001),l),f=Math.min(Math.max(h/o.travel,0),1),w=ji(o)(f),M=o.type==="center",_=o.type==="horizontal",O=M?1:Yi,N=e.x+e.w/2,k=e.y+e.h/2,C=Math.min(e.w,e.h)/2,p=_?e.h:e.w,g=M?0:Math.max(0,p/2-C),z=_?Math.PI/2:0,T=Math.cos(z),se=Math.sin(z);let K=0;const ne=K*p/2*o.orientation,te=K*o.orientation*Ji,x=z+te,E=Gt(0,.45,w),R=Math.cos(x),W=Math.sin(x);let A=0;for(let _e=0;_e<4;_e++){const Ie=(_e&1?a:0)-N-ne*T,re=(_e&2?r:0)-k-ne*se;A=Math.max(A,Math.hypot((R*Ie+W*re)*O,-W*Ie+R*re))}const X=A+(o.swell+Wn)*O,F=1-Gt(Qi,el,f),P=C+Math.max(o.launchGap,0),B=h<0?P+o.inhale*(1-d):P+(X+Zi-P)*w,U=Math.min(Ki*Math.max(o.gatherGlow,0),1),Te=C-o.rimSoftness,de=A+(o.rimSoftness+o.swell)*O,j=s??Nr(),ke=Gt(0,.1,w);return j.ox=N+ne*ke*T,j.oy=k+ne*ke*se,j.tilt=z+te*ke,j.spine=g*(1-E),j.radius=B,j.moved=w,j.squash=1+(O-1)*Gt(0,.5,w),j.time=l,j.energy=Gt(0,.05,f)*F,j.swell=o.swell*Gt(0,.3,w),j.width=a,j.height=r,j.gravity=o.pull*d*(1-Gt(0,Vi,h)),j.glow=h<0?U*d:(U+(1-U)*Gt(0,.07,f))*F,j.clearRadius=Te+(de-Te)*fr((h-o.linger)/Math.max(o.rimFade,.01)),j.hairClearRadius=Te+(de-Te)*fr((h-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),j.rim=o.rimStrength*Gt(0,.1,f)*(1-Gt(.9,1,l/c)),j.sparkle=Gt(0,Math.max(o.anticipation,.001)*.35,l),j.flying=Math.max(h,0),j.launched=h>0,j.hasCleared=B>X,j.ring=M,j.sideways=_,j.hold=M?C:0,j}const an=7,al=new Float32Array(an*3),Qn=(t,e,a)=>{const r=Math.sin(t*e+a)*43758.5453;return r-Math.floor(r)};function nl(t,e,a,r,o){const n=Math.max(e/2-r,0),s=Math.max(a/2-r,0),c=4*(n+s+.5*Math.PI*r),l=al;for(let h=0;h<an;h++){const d=Qn(h,12.9898,1.3),f=Qn(h,78.233,4.1),w=Qn(h,39.425,2.7),M=c*(h+.35*d)/an+t*(-22+44*f)*(1+2*o),_=c/an*(.2+.25*w),O=(.25+.3*o)*Math.sin(t*(1.1+1.2*d)*(1+o)+h*2.4);l[h*3]=M,l[h*3+1]=_,l[h*3+2]=(.2+2.6*f)*(1+O)}return l}const ol=.22,rl=.3,Cn=(t,e,a)=>{const r=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return r-Math.floor(r)};function sl(t){const e=[];for(let a=0;a<Math.round(t.particleCount);a++){const r=a+1,o=s=>r*s%1,n=o(.5497004779);e.push({index:r,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*o(.6457513111)),size:t.particleSize*(.55+.45*n*n),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return e}function il(t,e,a,r,o={x:0,y:0,a:0}){const n=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),s=t.brightness*(.7+.3*n),c=Math.min(Math.max(r.particleSpread,0),1),l=a.x+a.w/2,h=a.y+a.h/2;if(!e.launched){const p=e.time/t.hop+t.hopOffset,g=Math.floor(p),z=p-g,T=Gt(0,.25,z)*(1-Gt(.55,1,z)),se=1-Gt(r.anticipation*.75,r.anticipation,e.time),K=e.sparkle*T*se*s*r.gatherDots;if(e.ring){const j=Cn(t.index,g,1)*2*Math.PI,ke=Math.min(a.w,a.h)/2+r.particleGap+r.particleFlight,Ie=ke+Math.max(r.particleReach-ke,0)*Cn(t.index,g,2)-r.particleFlight*z*z;return o.x=l+Math.cos(j)*Ie,o.y=h+Math.sin(j)*Ie,o.a=K,o}const ne=(e.sideways?a.h:a.w)/2,te=(e.sideways?a.w:a.h)/2,x=(Cn(t.index,g,1)*2-1)*(ne+24),E=r.particleGap+r.particleFlight,R=E+Math.max(r.particleReach-E,0)*Cn(t.index,g,2),W=Math.min(a.w,a.h)/2,A=te+R,X=Math.min(Math.max(x,-ne+W),ne-W),F=e.sideways?l+A:l+x,P=e.sideways?h+x:h-A,B=(e.sideways?l+te:l+X)-F,U=(e.sideways?h+X:h-te)-P,Te=Math.max(Math.hypot(B,U),1),de=r.particleFlight*z*z;return o.x=F+B/Te*de,o.y=P+U/Te*de,o.a=K,o}const f=(1-Gt(t.life*.55,t.life,e.flying))*s,w=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const p=Math.min(a.w,a.h)/2,g=p+((e.radius-p)*t.pace+t.drift*e.flying)*c,z=Math.cos(t.heading),T=Math.sin(t.heading);return o.x=e.ox+z*g-T*w,o.y=e.oy+T*g+z*w,o.a=f,o}const M=Math.min(a.w,a.h)/2,_=1+ol*e.moved*t.pace*c,O=t.column*(e.sideways?a.h:a.w)/2*_+w,N=(M+(e.radius-M)*t.pace*c)*(1-rl*t.column*t.column)+t.drift*e.flying*c,k=Math.cos(e.tilt),C=Math.sin(e.tilt);return o.x=e.ox+k*O+C*N,o.y=e.oy+C*O-k*N,o.a=f,o}function eo(t){const e=l=>{const h=l/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)},[a,r,o]=[e(t[0]),e(t[1]),e(t[2])],n=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),s=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),c=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*n+.793617785*s-.0040720468*c,1.9779984951*n-2.428592205*s+.4505937099*c,.0259040371*n+.7827717662*s-.808675766*c]}const to=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ll=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,cl=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ul=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${an}];
out vec4 outColor;

const float coverZone = ${Wn.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${an}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,hl=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,dl=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function mr(t,e,a){const r=t.createShader(e);if(t.shaderSource(r,a),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(r)}`);return r}function Fn(t,e,a){const r=t.createProgram();if(t.attachShader(r,mr(t,t.VERTEX_SHADER,e)),t.attachShader(r,mr(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(r,0,"aPos"),t.bindAttribLocation(r,0,"aDot"),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(r)||"link");const o=new Map;return{p:r,loc:s=>(o.has(s)||o.set(s,t.getUniformLocation(r,s)),o.get(s))}}const fl=["uC0","uC1","uC2","uR0","uR1","uR2"],_a=7;function pr(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class ml{constructor(e,a={}){St(this,"gl");St(this,"quad");St(this,"dots");St(this,"main");St(this,"blur");St(this,"copy");St(this,"dot");St(this,"screens",{content:null,revealed:null});St(this,"blank",null);St(this,"sizePt",{w:1,h:1});St(this,"farBlur",-1);St(this,"field",new Float32Array(19));St(this,"dotsSize",0);St(this,"pal",new Float32Array(27));St(this,"palKey",null);St(this,"ahead",new Float32Array(3));St(this,"behind",new Float32Array(3));St(this,"alpha");St(this,"ok");St(this,"scratches",new Map);this.canvas=e,this.alpha=!!a.alpha;const r=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Fn(r,to,ul),this.blur=Fn(r,to,ll),this.copy=Fn(r,to,cl),this.dot=Fn(r,hl,dl),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,r,o=!1){const n=this.gl,s=n.createTexture();return n.bindTexture(n.TEXTURE_2D,s),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r):n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,o?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),o&&n.generateMipmap(n.TEXTURE_2D),s}target(e,a){const r=this.gl,o=this.texture(e,a),n=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,n),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),{tex:o,fb:n,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,r,o,n){const s=this.gl,c=a/this.sizePt.w,l=o*c,h=Math.max(1,Math.round(l/5)),d=Math.max(1,Math.round(a/h)),f=Math.max(1,Math.round(r/h));let w=n;(!w||w.w!==d||w.h!==f)&&(this.drop(w),w=this.target(d,f));const M=this.scratch(d,f);s.viewport(0,0,d,f),s.bindFramebuffer(s.FRAMEBUFFER,w.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,e),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(h)),this.quadDraw(this.copy);const _=l/h;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(_,.01)),s.bindFramebuffer(s.FRAMEBUFFER,M.fb),s.bindTexture(s.TEXTURE_2D,w.tex),s.uniform2f(this.blur.loc("uStep"),1/d,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,w.fb),s.bindTexture(s.TEXTURE_2D,M.tex),s.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),w}scratch(e,a){const r=`${e}x${a}`;let o=this.scratches.get(r);return o||(o=this.target(e,a),this.scratches.set(r,o)),o}setScreen(e,a,r,o,n="content"){if(!this.ok)return;const s=this.gl,{w:c,h:l}=pr(e);this.sizePt.w=a,this.sizePt.h=r;let h=this.screens[n];h&&(h.w!==c||h.h!==l)&&(this.dropScreen(h),h=null),h?(s.bindTexture(s.TEXTURE_2D,h.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D)):h={sharp:this.texture(c,l,e,!0),near:null,far:null,w:c,h:l},h.near=this.blurred(h.sharp,h.w,h.h,_a,h.near),h.far=this.blurred(h.sharp,h.w,h.h,Math.max(o,_a),h.far),this.screens[n]=h,this.farBlur=o}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,r,o){if(!this.ok)return;const n=this.screens[e];if(!n)return;const{w:s,h:c}=pr(a);if(r<0||o<0||r+s>n.w||o+c>n.h)return;const l=this.gl;l.bindTexture(l.TEXTURE_2D,n.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,o,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;const a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,_a,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,_a),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,_a),a.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,r,o,n={}){if(!this.ok)return;const s=this.screens.content;if(!s&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const c=n.same?s:this.screens.revealed??s,l=this.gl,h=this.canvas.width,d=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,h,d),l.disable(l.BLEND);const f=this.main;l.useProgram(f.p);const w=s?null:this.blankTexture();for(let g=0;g<6;g++){const z=g<3?s:c,T=z?g%3===0?z.sharp:g%3===1?z.near.tex:z.far.tex:w;l.activeTexture(l.TEXTURE0+g),l.bindTexture(l.TEXTURE_2D,T),l.uniform1i(f.loc(fl[g]),g)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),h,d);const M=!!e;if(l.uniform1i(f.loc("uLive"),M?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}const _=s?Math.min(Math.max(n.gain??1,0),1):0,O=e.energy*_,N=e.gravity*_,k=this.field;k[0]=e.ox,k[1]=e.oy,k[2]=e.spine,k[3]=e.radius,k[4]=e.squash,k[5]=e.time,k[6]=O,k[7]=e.swell,k[8]=e.width,k[9]=e.height,k[10]=N,k[11]=e.glow,k[12]=e.clearRadius,k[13]=e.rim,k[14]=e.tilt,k[15]=e.ring?1:0,k[16]=e.hold,k[17]=e.launched?1:0,k[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),k);const C=O>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),C||N>0?1:0),l.uniform1i(f.loc("uSame"),n.same||c===s?1:0),l.uniform1i(f.loc("uRound"),n.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(n.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(n.release??0,0)),l.uniform1f(f.loc("uAmplitude"),a.amplitude),l.uniform1f(f.loc("uLensWidth"),a.lensWidth),l.uniform1f(f.loc("uAberration"),a.aberration),l.uniform1f(f.loc("uBlur"),C?Math.max(a.blur,_a):0),l.uniform1f(f.loc("uBlurAhead"),a.blurAhead),l.uniform1f(f.loc("uBlurBehind"),a.blurBehind),l.uniform1f(f.loc("uNear"),_a);const p=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let g=0;g<p;g++)this.pal.set(eo(a.palette.colors[g]),g*3);this.ahead.set(eo(a.palette.ahead)),this.behind.set(eo(a.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(p,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),a.lead),l.uniform1f(f.loc("uTail"),a.tail),l.uniform1f(f.loc("uStrength"),a.strength),l.uniform1f(f.loc("uRimWidth"),a.rimWidth),l.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(f.loc("uCorner"),a.cornerRadius),l.uniform1f(f.loc("uUneven"),a.rimUnevenness),l.uniform1f(f.loc("uPulse"),a.rimPulse),l.uniform1f(f.loc("uHairW"),a.hairlineWidth),l.uniform1f(f.loc("uHairO"),a.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),l.uniform1f(f.loc("uLight"),n.light?1:0),l.uniform3fv(f.loc("uLumps"),r),this.quadDraw(f),o&&o.count>0){const g=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(g.p),l.uniform2f(g.loc("uSize"),this.sizePt.w,this.sizePt.h);const z=h/this.sizePt.w;l.uniform1f(g.loc("uScale"),z),l.uniform1f(g.loc("uLight"),n.light?1:0),l.uniform1f(g.loc("uPoint"),Math.ceil((a.particleSize+1)*z)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(l.bufferData(l.ARRAY_BUFFER,o.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=o.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,o.data,0,o.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,o.count),l.disable(l.BLEND)}}prime(e,a,r,o,n={}){if(!this.ok)return;const s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(e,a,r,o,n),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const a of this.scratches.values())this.drop(a);this.scratches.clear();for(const a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const pl=["top","bottom","left","right","center"],Ir={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},gl=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Ur=200,Xn=["pointerdown","wheel","keydown"],xl=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,vl=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let en;function wl(){if(en!==void 0)return en;en=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const a=(l,h)=>{const d=e.createShader(l);return d?(e.shaderSource(d,h),e.compileShader(d),d):null},r=a(e.VERTEX_SHADER,xl),o=a(e.FRAGMENT_SHADER,vl),n=e.createProgram();if(!r||!o||!n)return null;if(e.attachShader(n,r),e.attachShader(n,o),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(o)),null;e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const s=e.getAttribLocation(n,"a");e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);const c={};for(const l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])c[l]=e.getUniformLocation(n,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),en=void 0}),Or(),en={canvas:t,gl:e,at:c,hue:Math.random()*.4,born:performance.now()},en}function Or(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=gl,document.head.appendChild(t)}function $n(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let a=e.nextNode();for(;a;){let r=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){const o=getComputedStyle(a),n=o.getPropertyValue("view-transition-name");n&&n!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),r=o.display!=="none"}a=r?e.nextNode():bl(e)}}function bl(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Wr(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let fn;const yl=393*852,Ml=9e6,El={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Sl(){if(fn!==void 0)return fn;fn=null;const t=document.createElement("canvas"),e=new ml(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const a=()=>{const o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),o.setAttribute("data-glass-skip",""),o.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",o},r={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const o of r.pictures)o.remove();fn=void 0}),Or();try{const o=document.createElement("style");o.setAttribute("data-sweep-cut",""),document.head.appendChild(o);const n=o.sheet;n&&(n.insertRule("html[data-sweep]::view-transition-old(root) {}",0),n.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[n.cssRules[0],n.cssRules[1]])}catch{}return fn=r,r}const Rl=t=>{const[e,a,r]=$r(t);return[e*255,a*255,r*255]},Ln=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function Tl(t,e){if(t){const[r,o,n,s]=[0,1,2,3].map(c=>Rl(t[c%t.length]));return{colors:[o,n,r,s,o,Ln(n,s,.5),Ln(o,r,.5)],ahead:s,behind:r}}const a=r=>[0,1,2].map(o=>J(e.a[o]+e.b[o]*Math.cos(2*Math.PI*(e.c[o]*r+e.d[o])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>a(r/7)),ahead:Ln(a(.2),[255,255,255],.45),behind:Ln(a(.7),[0,0,0],.3)}}let za=null;function kl(t){if(!za){const n=document.createElement("canvas");n.width=n.height=1,za=n.getContext("2d",{willReadFrequently:!0})}if(!za)return!1;za.clearRect(0,0,1,1),za.fillStyle=t,za.fillRect(0,0,1,1);const[e,a,r]=za.getImageData(0,0,1,1).data,o=n=>(n/=255)<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);return .2126*o(e)+.7152*o(a)+.0722*o(r)>.3}function Al({point:t,keep:e,under:a,span:r,above:o,work:n,change:s,S:c,from:l,colors:h,taken:d,engine:f,w}){Ia=!0;const M=e instanceof HTMLElement?e:null,_=M!=null&&M.contains(document.activeElement)?document.activeElement:null;M&&(M.inert=!0);const O=()=>{!M||!M.inert||(M.inert=!1,_!=null&&_.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))},{canvas:N,renderer:k,pictures:C}=w,p=document.documentElement,g=innerWidth,z=innerHeight,T=d!=null&&d.lean.canvas.isConnected?d:null,se=!T;let K=T?T.lean:se?null:Gr(t,r,e,o);const ne=(T==null?void 0:T.gather)??0,te=(T==null?void 0:T.haze)??0,x=qr(e,t,c.sink,ne),E=()=>c.beat>0?nn(c.beat):void 0,R=l==="center",W=R?"center":l==="left"||l==="right"?"horizontal":"vertical",A=l==="right",X=l==="top",F=J(Math.sqrt(g*z/yl),.6,2.2),P=g/F,B=z/F,U=qi(W),Te=U;for(const[le,pe]of Object.entries({...R&&!se?El:null,...c.wave}))typeof pe=="number"&&Number.isFinite(pe)&&(Te[le]=pe);U.palette=Tl(h,c.palette),U.cornerRadius=0,U.hairlineWidth/=Math.sqrt(F),U.particleSize/=Math.sqrt(F);const de=kl(xn(document.body)),j=de?Gi(U):U,ke=_r(j),_e=sl(j),Ie={data:new Float32Array(_e.length*3),count:0},re=Nr(),V={x:0,y:0,a:0},ee=R&&(a!=null&&a.isConnected)?a.getBoundingClientRect():null,fe=A?g-t.x:t.x,we=X?z-t.y:t.y;let ge;if(R)ge=ee&&ee.width>0?{x:ee.left,y:ee.top,w:ee.width,h:ee.height}:{x:fe-29*F,y:we-29*F,w:58*F,h:58*F};else if(W==="horizontal"){const le=z-48*F;ge={x:-20*F,y:(z-le)/2,w:40*F,h:le}}else{const le=g-48*F;ge={x:(g-le)/2,y:z-20*F,w:le,h:40*F}}const it={x:ge.x/F,y:ge.y/F,w:ge.w/F,h:ge.h/F},I=Math.min(2,devicePixelRatio||1,Math.sqrt(Ml/(g*z))),lt=Math.max(1,Math.round(g*I)),Ye=Math.max(1,Math.round(z*I)),ct=le=>le.hasAttribute("data-glass-skip")||le===e,xt=(le,pe)=>{const ye=C[le];ye.isConnected||document.body.appendChild(ye),(ye.width!==lt||ye.height!==Ye)&&(ye.width=lt,ye.height=Ye);const Se=ye.getContext("2d");return Se?(Se.setTransform(A?-I:I,0,0,X?-I:I,A?lt:0,X?Ye:0),Se.globalAlpha=1,Se.fillStyle=xn(document.body),Se.fillRect(0,0,g,z),Hn(Se,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:g,bottom:z},skip:ct}),k.setScreen(ye,P,B,j.blur,pe),!0):!1};N.width=lt,N.height=Ye,N.style.width=`${g}px`,N.style.height=`${z}px`,N.style.transform=A||X?`scale(${A?-1:1}, ${X?-1:1})`:"",k.clear();const $=(le=0,pe=0)=>{const ye=re.radius-Wn;if(ye<=0)return"none";const Se=[],ve=(We,Ut)=>Se.push(`${(We-le).toFixed(1)}px ${(Ut-pe).toFixed(1)}px`);for(const[We,Ut]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])ve(We*g,Ut*z);const Me=Math.cos(re.tilt),Ne=Math.sin(re.tilt);for(let We=0;We<=56;We++){const Ut=We/56*Math.PI*2,fa=((Math.cos(Ut)>=0?re.spine:-re.spine)+ye*Math.cos(Ut))/re.squash,la=ye*Math.sin(Ut),ma=(re.ox+Me*fa-Ne*la)*F,Pe=(re.oy+Ne*fa+Me*la)*F;ve(A?g-ma:ma,X?z-Pe:Pe)}return`polygon(evenodd, ${Se.join(", ")})`},qe=Wn+j.swell+12;let Ke="waiting";const ia=performance.now();let mt=0,vt=0,Bt=0,Pt=1,ut={gather:ne,haze:te},pt=!1,D=null,ae=null;const q=new Set,Q=()=>{for(const le of w.cut??[])le.style.clipPath=""},ce=()=>{const le=!!D&&!re.hasCleared;D==null||D.skipTransition(),K==null||K.end(),K=null,O(),le&&pt&&(pt=!1,xt(1,"content"))},je=le=>{ce(),le instanceof PointerEvent&&le.isPrimary&&le.button===0&&Hr(le)},Re=()=>{D=null,ae==null||ae.cancel(),ae=null,Q();for(const le of Xn)removeEventListener(le,je,!0);p.removeAttribute("data-sweep"),Wr(q),e==null||e.removeAttribute("data-sweep-kept"),Ke==="run"&&ce()},ht=()=>{Bt=performance.now(),Pt=ut.gather,Ke="run"},gt=le=>le.catch(()=>{}).then(()=>{ce(),pt=!1,xt(0,"content"),requestAnimationFrame(ht)}),me=()=>{Ke="turn",K==null||K.still(),xt(0,"content"),document.body.appendChild(N),$n(q),p.setAttribute("data-sweep",""),ee&&(e==null||e.setAttribute("data-sweep-kept",""));let le=Promise.resolve(),pe=!1;const ye=document.startViewTransition(async()=>{le=Promise.resolve().then(s),pe=!await Promise.race([le.then(()=>!0,()=>!0),nn(Ur).then(()=>!1)]),pe||(pt=xt(1,"revealed"),$n(q))});D=ye,ye.finished.catch(()=>{}).then(Re),ye.ready.then(()=>{if(pe){ye.skipTransition(),gt(le);return}if(ee)try{ae=p.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),ae.pause()}catch{}for(const Se of Xn)addEventListener(Se,je,{capture:!0,passive:!0});ht()},()=>void gt(le))},Ue=()=>{K==null||K.end(),K=null,x.end(),D==null||D.skipTransition(),Q(),k.lost||k.clear(),N.remove(),Ia=!1,O()};Promise.all([n,nn(se?0:c.gather)]).then(E).then(()=>{mt=performance.now(),vt=ut.gather,Ke="snap"},Ue);const Fe=ee?Math.max(...[ee.left,ee.right].flatMap(le=>[ee.top,ee.bottom].map(pe=>Math.hypot(le-(ee.left+ee.width/2),pe-(ee.top+ee.height/2))))):0;return f.drive(()=>{if(!Ia)return!1;const le=performance.now();let{gather:pe,haze:ye}=ut;if(se&&Ke==="snap")return me(),!0;if(se&&Ke==="waiting")return!0;if(Ke==="waiting"||Ke==="snap"){const Se=J((le-ia)/(c.gather+c.beat));if(pe=ne+Math.max(0,c.hold-ne)*sa(Se)*Se,ye=te,Ke==="snap"){const ve=Math.max(c.strike,vt),Me=ve>0?c.snap*(1-vt/ve):0,Ne=Me>0?J((le-mt)/Me):1;if(pe=vt+(ve-vt)*Xr(Ne),ye=te+(1-te)*sa(Ne),Ne>=1)return ut={gather:pe,haze:ye},K==null||K.lean(pe,ye),x.to(pe),me(),!0}}else if(Ke==="run"){if(k.lost)return Ue(),!1;const Se=le-Bt,ve=J(Se/(ke*1e3)),Me=Math.max(0,1-Math.max(0,Se-j.anticipation*1e3)/Math.max(1,c.letGo))**2;if(pe=Pt*Me,ye=Math.min(1,Pt)*Me,ve>=1)return Ue(),!1;if(tl(ve,it,P,B,j,null,re),D){if(re.hasCleared)ce();else if(w.cut){w.cut[0].style.clipPath=$();const We=K==null?void 0:K.canvas.getBoundingClientRect();w.cut[1].style.clipPath=We?$(We.left,We.top):""}ae&&(ae.currentTime=sa(J((re.radius*F-Fe-24)/(.3*z)))*1e3)}let Ne=0;for(const We of _e)il(We,re,it,j,V),!(V.a<=.002)&&(Ie.data[Ne*3]=V.x,Ie.data[Ne*3+1]=V.y,Ie.data[Ne*3+2]=Math.floor(We.size*10)+Math.min(V.a,.999),Ne++);Ie.count=Ne,k.setSize(P,B),k.setBlur(j.blur),k.render(re,j,nl(ve*ke,P,B,0,j.rimPulse),Ie,{floor:0,gain:1,round:!0,same:!pt,light:de,release:pt?qe:0})}return ut={gather:pe,haze:ye},K==null||K.lean(pe,ye),x.to(pe),!0}),!0}const sa=t=>t*t*(3-2*t),Xr=t=>1-(1-t)**3,$r=t=>{const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},nn=t=>new Promise(e=>setTimeout(e,t));function Hr(t){const e=o=>{var s;if(r(),o.target!==document.documentElement)return;const n=document.elementFromPoint(t.clientX,t.clientY);!(n instanceof HTMLElement)||n===document.documentElement||(o.stopImmediatePropagation(),(s=n.closest("a[href], button, input, select, textarea, summary, [tabindex]"))==null||s.focus({preventScroll:!0}),n.click())},a=setTimeout(()=>r(),1500),r=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function Cl({zone:t,along:e,lag:a,center:r,sideways:o,far:n}){var N;const l=a+t,h=Math.ceil((l+t+1.5*e)/4),d=h*4,f=document.createElement("canvas");f.width=o?h:96,f.height=o?96:h;const w=f.getContext("2d");if(!w)return null;const M=w.createImageData(f.width,f.height);for(let k=0;k<96;k++){const C=J(((k+.5)/96-r)/.5,-1,1),p=l-a*C*C;for(let g=0;g<h;g++){const z=J(((g+.5)*4-p+t)/(2*t)),T=n?h-1-g:g;M.data[(o?k*f.width+T:T*f.width+k)*4+3]=Math.round(255*z*z*(3-2*z))}}w.putImageData(M,0,0);const _=f.toDataURL("image/png"),O=new Image;return O.src=_,(N=O.decode)==null||N.call(O).catch(()=>{}),{url:_,length:d,crest:l,read:O}}let Ia=!1;const Fl=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Gr=(t,e,a,r)=>$i(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:Ll(a),above:r,skip:a&&(o=>o===a)}),Ll=t=>{if(!(t!=null&&t.hasAttribute("data-sweep-keep")))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function qr(t,e,a,r){const o=a>0&&t instanceof HTMLElement?t:null;if(!o)return{to:c=>{},end:()=>{}};const n=o.getBoundingClientRect(),s={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${e.x-n.left}px ${e.y-n.top}px`,{to:c=>void(o.style.transform=`scale(${(1/(1+a*Ht.pull*Math.max(0,c-r))).toFixed(4)})`),end:()=>{o.style.transformOrigin=s.origin,o.style.transform=s.transform}}}let gr=null;function Bl({at:t,keep:e,under:a=e,span:r,above:o,tune:n,work:s,change:c,...l}){const h={...Ir,...n},d=l.from??h.from,f=l.colors!==void 0?l.colors:h.colors,w=gr;gr=null;const M=Fl()&&!Ia?wn():null,_=M&&h.look==="wave"?Sl():null;if(M&&_)return Al({point:t,keep:e,under:a,span:r,above:o,work:s,change:c,S:h,from:d,colors:f!=null&&f.length?f:null,taken:w,engine:M,w:_});const O=M&&wl();if(!M||!O)return w==null||w.lean.end(),!1;Ia=!0;const N=e instanceof HTMLElement?e:null,k=N!=null&&N.contains(document.activeElement)?document.activeElement:null;N&&(N.inert=!0);const{canvas:C,gl:p,at:g}=O,z=document.documentElement,T=innerWidth,se=innerHeight,K=Math.min(2,devicePixelRatio||1),ne=w!=null&&w.lean.canvas.isConnected?w:null;let te=ne?ne.lean:Gr(t,r,e,o);const x=(ne==null?void 0:ne.gather)??0,E=(ne==null?void 0:ne.haze)??0,R=qr(e,t,h.sink,x),W=()=>h.beat>0?nn(h.beat):void 0,A=f!=null&&f.length?f:null,X=d==="center",F=d==="left"||d==="right",P=d==="bottom"||d==="right",B=h.wake>0&&!!A,U=Math.max(.2,h.linger),Te=B?U:Math.max(.2,Math.sqrt(4.6/h.tight)),de=Math.hypot(Math.max(t.x,T-t.x),Math.max(t.y,se-t.y))/se,j=X?{start:0,end:de+Te}:{start:-.2,end:1+Te+h.curve},ke=J(F?t.y/se:t.x/T),_e=(me,Ue)=>{const Fe=P?1-Ue:Ue;return F?[Fe*T,me*se]:[me*T,Fe*se]},Ie=(me,Ue=0,Fe=0)=>{const le=j.start+(j.end-j.start)*me,pe=[],ye=(Se,ve)=>pe.push(`${(Se-Ue).toFixed(1)}px ${(ve-Fe).toFixed(1)}px`);if(X){const Se=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[ve,Me]of Se)ye(ve*T,Me*se);for(let ve=0;ve<=48;ve++){const Me=ve/48*Math.PI*2;ye(t.x+Math.cos(Me)*le*se,t.y+Math.sin(Me)*le*se)}return`polygon(evenodd, ${pe.join(", ")})`}for(let Se=0;Se<=32;Se++){const ve=-.02+1.04*Se/32,Me=J((ve-ke)/.5,-1,1);ye(..._e(ve,le-h.curve*Me*Me))}return ye(..._e(1.02,le+3)),ye(..._e(-.02,le+3)),`polygon(${pe.join(", ")})`},re=F?T:se,V=X?0:Math.max(0,h.soft)*.5*re/Math.sqrt(h.tight),ee=V>0?Cl({zone:V,along:re,lag:h.curve*re,center:ke,sideways:F,far:P}):null,fe=((X?de:1+h.curve+V/re)-j.start)/(j.end-j.start);C.width=Math.round(T*K),C.height=Math.round(se*K),C.style.width=`${T}px`,C.style.height=`${se}px`,p.viewport(0,0,C.width,C.height),p.uniform2f(g.uRes,C.width,C.height),p.uniform1f(g.uTight,h.tight),p.uniform2f(g.uTravel,j.start,j.end),p.uniform1f(g.uHue,O.hue),p.uniform1f(g.uBrightness,z.getAttribute("data-theme")==="dark"?h.dim:h.brightness),p.uniform1f(g.uSwell,h.swell),p.uniform1f(g.uCurve,h.curve),p.uniform1f(g.uCenter,ke),p.uniform1f(g.uFrom,pl.indexOf(d)),p.uniform2f(g.uOrigin,t.x*K,t.y*K),p.uniform1f(g.uEdge,h.edge*K),p.uniform1f(g.uTones,h.tones),p.uniform1f(g.uWake,h.wake*K),p.uniform1f(g.uLine,Math.max(.5,h.line)*K),p.uniform1f(g.uDots,h.dots),p.uniform1f(g.uDpr,K),p.uniform1f(g.uLinger,U);const we=X&&a?a.getBoundingClientRect():null,ge=()=>{const me=a!=null&&a.isConnected?a.getBoundingClientRect():null;if(!a||!me||me.width<=0)return;const Ue=Math.min(me.width/2,me.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);p.uniform4f(g.uUnder,(me.left+me.width/2)*K,(me.top+me.height/2)*K,me.width/2*K,me.height/2*K),p.uniform1f(g.uUnderR,Ue*K)};p.uniform4f(g.uUnder,0,0,0,0),we&&ge();const it=we?Math.max(Math.hypot(we.left-t.x,we.top-t.y),Math.hypot(we.right-t.x,we.top-t.y),Math.hypot(we.left-t.x,we.bottom-t.y),Math.hypot(we.right-t.x,we.bottom-t.y)):0,I=[(it+24)/(j.end*se),(it+24)/(j.end*se)+.3/j.end].map(me=>J(me,0,.98)),lt=me=>1-sa(J((me-I[0])/Math.max(.001,I[1]-I[0])));if(p.uniform1f(g.uStops,A?1:0),A)for(let me=0;me<4;me++)p.uniform3f(g[`uC${me}`],...$r(A[me%A.length]));const{a:Ye,b:ct,c:xt,d:$}=h.palette;p.uniform3f(g.uPalA,Ye[0],Ye[1],Ye[2]),p.uniform3f(g.uPalB,ct[0],ct[1],ct[2]),p.uniform3f(g.uPalC,xt[0],xt[1],xt[2]),p.uniform3f(g.uPalD,$[0],$[1],$[2]),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT),document.body.appendChild(C);const qe=h.hold>=h.strike;let Ke="waiting";const ia=performance.now();let mt=0,vt=0,Bt=0,Pt=1,ut=1,pt={gather:x,haze:E,progress:0,strength:0},D=null,ae=[];const q=new Set,Q=()=>{D==null||D.skipTransition(),te==null||te.end(),te=null},ce=me=>{Q(),me instanceof PointerEvent&&me.isPrimary&&me.button===0&&Hr(me)},je=()=>{D=null;for(const me of ae)me.cancel();ae=[];for(const me of Xn)removeEventListener(me,ce,!0);z.removeAttribute("data-sweep"),Wr(q),e==null||e.removeAttribute("data-sweep-kept"),Ke==="run"&&Q()},Re=()=>{Bt=performance.now(),Pt=pt.strength,ut=pt.gather,Ke="run"},ht=()=>{Ke="turn",te==null||te.still(),$n(q),z.setAttribute("data-sweep",""),we&&(e==null||e.setAttribute("data-sweep-kept",""));let me=Promise.resolve(),Ue=!1;const Fe=document.startViewTransition(async()=>{me=Promise.resolve().then(c),Ue=!await Promise.race([me.then(()=>!0,()=>!0),nn(Ur).then(()=>!1)]),Ue||$n(q)});D=Fe,Fe.finished.catch(()=>{}).then(je),Fe.ready.then(()=>{if(Ue){Fe.skipTransition(),me.catch(()=>{}).then(()=>{Q(),requestAnimationFrame(Re)});return}const le=(ve,Me=0,Ne=0)=>{try{const We=z.animate({clipPath:[Ie(0,Me,Ne),Ie(1,Me,Ne)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ve});We.pause(),ae.push(We)}catch{}},pe=(ve,Me=0,Ne=0)=>{if(!ee)return!1;try{const We=ma=>{const Pe=(j.start+(j.end-j.start)*ma)*re-ee.crest,Dt=P?re-Pe-ee.length:Pe;return F?`${(Dt-Me).toFixed(1)}px ${-Ne}px`:`${-Me}px ${(Dt-Ne).toFixed(1)}px`},Ut=F?`${ee.length}px ${se}px`:`${T}px ${ee.length}px`,fa=`url("${ee.url}")`,la=z.animate({maskImage:[fa,fa],maskSize:[Ut,Ut],maskRepeat:["no-repeat","no-repeat"],maskPosition:[We(0),We(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ve});return la.pause(),ae.push(la),!0}catch{return!1}},ye=(ve,Me=0,Ne=0)=>void(pe(ve,Me,Ne)||le(ve,Me,Ne));ye("::view-transition-old(root)");const Se=te==null?void 0:te.canvas.getBoundingClientRect();if(Se&&ye("::view-transition-new(sweep-lean)",Se.left,Se.top),we)try{const ve=z.animate({opacity:[1,1,0,0],offset:[0,I[0],I[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});ve.pause(),ae.push(ve)}catch{}for(const ve of Xn)addEventListener(ve,ce,{capture:!0,passive:!0});Re()},()=>me.catch(()=>{}).then(()=>{Q(),Re()}))},gt=()=>{te==null||te.end(),te=null,R.end(),D==null||D.skipTransition(),C.remove(),Ia=!1,N&&(N.inert=!1,k!=null&&k.isConnected&&document.activeElement===document.body&&k.focus({preventScroll:!0}))};return Promise.all([s,nn(h.gather)]).then(W).then(()=>{mt=performance.now(),vt=pt.gather,Ke="snap"},gt),M.drive(()=>{if(!Ia)return!1;const me=performance.now();let{gather:Ue,haze:Fe,progress:le,strength:pe}=pt,ye={along:0,ring:0};if(Ke==="waiting"||Ke==="snap"){const Se=J((me-ia)/(h.gather+h.beat));if(Ue=x+Math.max(0,h.hold-x)*sa(Se)*Se,Fe=qe?Math.max(E,Math.min(1,Ue)):E,pe=(qe?1:.55)*sa(Se),le=h.peek*sa(Se),Ke==="snap"){const ve=Math.max(h.strike,vt),Me=ve>0?h.snap*(1-vt/ve):0,Ne=Me>0?J((me-mt)/Me):1;Ue=vt+(ve-vt)*Xr(Ne),Fe=E+(1-E)*sa(Ne),pe=Math.max(pe,sa(Ne)),Ne>=1&&ht()}}else if(Ke==="run"){const Se=me-Bt,ve=J(Se/h.run),Me=Math.max(0,1-Se/h.release)**2;Ue=ut*Me,Fe=Math.min(1,ut)*Me;const Ne=h.rippleRun>0?J(Se/h.rippleRun):1;ye={along:Ht.peek+(1-Ht.peek)*(1-(1-Ne)**2.4),ring:h.ripple*(1-Ne)**1.2*sa(J(Se/h.ramp))},le=h.peek+(1-h.peek)*(1-(1-ve)**2.4),pe=(B?1-sa(J((ve-.7)/.3)):(1-ve)**1.2)*(Pt+(1-Pt)*sa(J(Se/h.ramp)));for(const We of ae)We.currentTime=J(le)*1e3;if(D&&le>=fe&&Q(),ve>=1)return gt(),!1}return pt={gather:Ue,haze:Fe,progress:le,strength:pe},te==null||te.lean(Ue,Fe),R.to(Ue),te==null||te.ripple(ye.along,ye.ring),p.uniform1f(g.uTime,(me-O.born)/1e3),p.uniform1f(g.uProgress,le),p.uniform1f(g.uAlpha,J(pe*h.alpha,0,1.5)),p.uniform1f(g.uUnderA,Ke==="run"?lt(le):1),p.uniform1f(g.uDusk,J(h.dusk)*J(Ue)),we&&ge(),p.clear(p.COLOR_BUFFER_BIT),p.drawArrays(p.TRIANGLE_STRIP,0,4),!0}),!0}function Pl(t,e=Ir.from){const a=t.getBoundingClientRect(),r=e==="center"&&t.matches('[role="slider"]'),o={x:r?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2};let n=0;for(const d of document.querySelectorAll("[data-sweep-above]"))n=Math.max(n,d.getBoundingClientRect().bottom);const s=n<o.y?n:0,c=e==="top"?{x:o.x,y:s}:e==="bottom"?{x:o.x,y:innerHeight}:e==="left"?{x:0,y:o.y}:e==="right"?{x:innerWidth,y:o.y}:o,l=e==="center"&&n<o.y?(o.y-n)/Ht.reach:1/0,h=r&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:c,keep:t.closest("[data-sweep-keep]")??t,under:h,span:Math.min(innerWidth,innerHeight,l),above:s,from:e}}const Dl={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},_l={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},xr={duration:.25,gap:.01},zl=.25,Nl=.54,Il=.6,Ul=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Bn=t=>`linear-gradient(${t},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Ol={maskImage:`${Bn("to right")},${Bn("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Bn("to right")},${Bn("to bottom")}`,WebkitMaskComposite:"source-in"},vr={scale:"var(--glass-bend, 1)"},ao="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",ho={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Wl=()=>Y.jsxs("svg",{...ho,strokeWidth:"2",children:[Y.jsx("path",{d:"M4 12h14"}),Y.jsx("path",{d:"m11 5 7 7-7 7"})]}),Xl=()=>Y.jsx("svg",{...ho,strokeWidth:"2.5","data-glass-spin":"",children:Y.jsx("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),$l=()=>Y.jsx("svg",{...ho,strokeWidth:"2.5",children:Y.jsx("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function wr({children:t,onAction:e,onActionError:a,pendingLabel:r,successLabel:o,errorLabel:n,resetAfter:s=0,resetKey:c,icon:l,sweep:h=!1,material:d="clear",size:f="md",tint:w,disabled:M=!1,className:_="",type:O="button",...N}){const k=Dl[f],[C,p]=ue.useState("idle"),[g,z]=ue.useState(!1),[T,se]=ue.useState(!1),[K,ne]=ue.useState(),[te,x]=ue.useState(0),E=ue.useRef(null),R=ue.useRef(!0),W=C==="pending"?r??t:C==="success"?o??t:g?n??t:t;ue.useEffect(()=>{const de=E.current;if(!de)return;const j=new ResizeObserver(()=>ne(de.offsetWidth));return j.observe(de),()=>j.disconnect()},[]),ue.useEffect(()=>(R.current=!0,()=>{R.current=!1}),[]),ue.useEffect(()=>{if(C!=="success"||!s)return;const de=setTimeout(()=>p("idle"),s);return()=>clearTimeout(de)},[C,s]);const A=ue.useRef(0),X=ue.useRef(c);ue.useEffect(()=>{Object.is(X.current,c)||(X.current=c,A.current++,p("idle"),z(!1))},[c]);const F=de=>{if(C!=="idle"||M)return;const j=++A.current,ke=()=>R.current&&j===A.current;se(!0),z(!1),p("pending");const _e=new Promise(we=>we(e())),Ie=()=>{ke()&&(p("success"),x(we=>we+1))},re=we=>{ke()&&(p("idle"),z(!0)),a==null||a(we)},V=h===!0?{}:h||null;if(!V)return void _e.then(Ie,re);const ee=()=>{if(!ke())return;let we;return Zr.flushSync(()=>{var ge;Ie(),we=(ge=V.change)==null?void 0:ge.call(V)}),we},fe=Pl(de,V.from);d==="clear"&&(fe.under=null),Bl({...fe,colors:V.colors,tune:V.tune,work:_e,change:ee})?_e.catch(re):_e.then(ee,re)},P=T?{"data-glass-in":""}:{},B=typeof W=="string",U=T?B?xr.duration+xr.gap*Math.max(0,Array.from(W).length-1):zl:0,Te=Math.max(U,T?Nl:0)+Il;return Y.jsxs("button",{type:O,"data-glass-host":"","data-glass-tempo":"quick","data-state":C,"aria-busy":C==="pending","aria-disabled":C!=="idle"||void 0,disabled:M,onClick:de=>F(de.currentTarget),style:{paddingRight:k.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${k.host} ${_l[d]} ${_}`,...N,children:[Y.jsx(co,{material:d,tint:w,droplet:C==="idle"?"apart":"merged",pulse:te,pulseHold:Te}),Y.jsx("style",{href:"liquid-glass-letters",precedence:"default",children:Ul}),Y.jsxs("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${ao}`,style:{width:K,...Ol,...vr},children:[Y.jsx("span",{ref:E,className:"invisible absolute",children:W}),B?Y.jsx("span",{children:Array.from(W,(de,j)=>Y.jsx("span",{...T?{"data-glass-letter":""}:{},style:{"--glass-c":j},children:de},j))},C):Y.jsx("span",{...P,children:W},C)]}),Y.jsx("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${ao}`,style:{width:C==="idle"?k.apart-k.merged:0}}),C==="idle"&&Y.jsx("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:k.cap}}),Y.jsx("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${ao} ${k.drop}`,style:{...vr,translate:C==="idle"?void 0:"-3px"},children:Y.jsx("span",{className:"flex",...P,children:C==="pending"?Y.jsx(Xl,{}):C==="success"?Y.jsx($l,{}):l??Y.jsx(Wl,{})},C)}),Y.jsx("span",{className:"sr-only",children:t}),Y.jsx("span",{role:"status",className:"sr-only",children:C==="pending"?r??"":C==="success"?o??"":g?n??"":""})]})}const dc=Object.freeze(Object.defineProperty({__proto__:null,GlassActionButton:wr,default:wr},Symbol.toStringTag,{value:"Module"})),Hl={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},Gl="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",br=.85,Na={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},ql=3,jl={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function Yl({children:t,material:e="clear",tint:a,blur:r=ql,live:o=!1,optics:n,className:s="",style:c,...l}){const h=/(^|\s)!?rounded-/.test(s)?"":"rounded-[28px]",d={"--glass-card-tint":`${Math.min(1,Math.max(0,a??br))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,a??Na.tint))*100}%`,"--glass-card-blur":`${Math.max(0,r)}px`},f=ue.useMemo(()=>({...Hl,...n,dark:{tintColor:Na.tintColor,tint:a??Na.tint,borderColor:(n==null?void 0:n.borderColor)??Na.borderColor,borderAlpha:(n==null?void 0:n.borderAlpha)??Na.borderAlpha,outlineColor:(n==null?void 0:n.outlineColor)??Na.outlineColor,outlineAlpha:(n==null?void 0:n.outlineAlpha)??Na.outlineAlpha,...n==null?void 0:n.dark}}),[n,a]);return Y.jsxs("div",{"data-glass-host":"",className:`${h} ${jl[e]} ${s}`,style:{...d,...c},...l,children:[Y.jsx(co,{material:e,tint:a??br,blur:r,live:o,swell:!1,optics:f}),Y.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:Gl}}),t]})}const Vl=.3,Kl=.6,Zl=10.25,Jl={borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,bendDepth:.7,bendCurve:12},Ql={tintColor:"#000000",borderColor:"#ffffff",borderAlpha:.79},ec="[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!",tc="flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5",ac={dialog:"w-[min(28rem,calc(100%-2rem))]",alert:"w-[min(20rem,calc(100%-2rem))]"},nc="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 data-[pending]:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",oc={quiet:"bg-current/10 hover:bg-current/15",solid:"bg-[#0088ff] text-white hover:brightness-95 group-data-[glass-tone=dark]/glass:bg-[#0091ff] group-data-[glass-tone=dark]/glass:hover:brightness-110",destructive:"bg-neutral-900/10 text-[#ff383c] hover:bg-neutral-900/15 group-data-[glass-tone=dark]/glass:bg-white/10 group-data-[glass-tone=dark]/glass:text-[#ff4245] group-data-[glass-tone=dark]/glass:hover:bg-white/15"},rc={Trigger:ys,Backdrop:bs,Content:ws,Title:vs,Description:xs,Close:gs},jr={Trigger:ms,Backdrop:fs,Content:ds,Title:hs,Description:us,Close:cs},bn=ue.createContext(rc),Yr=ue.createContext(!0);function fc(t){if(t.alert){const{alert:n,children:s,...c}=t;return Y.jsx(ls,{...c,children:Y.jsx(bn.Provider,{value:jr,children:s})})}const{alert:e,children:a,modal:r=!0,...o}=t;return Y.jsx(ps,{modal:r,...o,children:Y.jsx(Yr.Provider,{value:r,children:a})})}function mc({children:t,className:e="",dim:a=Vl,tint:r=Kl,blur:o=Zl,optics:n,inline:s=!1,onKeyDown:c,...l}){const h=ue.useContext(Yr),d=ue.useContext(bn),{Backdrop:f,Content:w}=d,M=ue.useMemo(()=>({...Jl,...n,dark:{...Ql,...n!=null&&n.borderColor?{borderColor:n.borderColor}:null,...(n==null?void 0:n.borderAlpha)!==void 0?{borderAlpha:n.borderAlpha}:null,...n==null?void 0:n.dark}}),[n]),_=s?"absolute z-50":"fixed",O=s?"max-h-[calc(100%-2rem)]":"max-h-[calc(100dvh-2rem)]";return Y.jsxs(Y.Fragment,{children:[h!==!1&&a>0&&Y.jsx(f,{"data-glass-skip":"",className:`${_} inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0`,style:{"--glass-dialog-dim":`${Math.min(1,a)*100}%`}}),Y.jsxs(w,{"data-glass-skip":"",inline:s,onKeyDown:N=>{N.metaKey&&N.key==="."&&(N.preventDefault(),N.currentTarget.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))),c==null||c(N)},render:Y.jsx(Yl,{tint:r,blur:o,optics:M,className:`group/glass ${_} inset-0 m-auto flex h-fit ${O} ${ac[d===jr?"alert":"dialog"]} ${tc} overflow-visible! text-[15px] outline-none ${ec} ${e}`}),...l,children:[Y.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_28px_70px_rgb(0_0_0/0.16)]"}),t]})]})}function pc({className:t="",...e}){const{Title:a}=ue.useContext(bn);return Y.jsx(a,{className:`text-[17px] leading-[22px] font-semibold text-pretty ${t}`,...e})}function gc({className:t="",...e}){const{Description:a}=ue.useContext(bn);return Y.jsx(a,{className:`-mt-2.5 text-[15px] leading-5 text-pretty opacity-70 ${t}`,...e})}function xc({className:t="",stack:e,children:a,...r}){const n=e??ue.Children.toArray(a).length>2?"flex-col-reverse":"flex-wrap-reverse *:grow *:basis-[calc(50%-5px)]";return Y.jsx("div",{className:`-mx-2 mt-2.5 flex gap-2.5 ${n} ${t}`,...r,children:a})}function vc({variant:t="quiet",className:e="",type:a,action:r,...o}){const{Close:n}=ue.useContext(bn),s=`${nc} ${oc[t]} ${e}`;return a==="submit"?Y.jsx("button",{"data-glass-pick":"",type:"submit",className:s,...o}):Y.jsx(n,{"data-glass-pick":"",action:r,className:s,...o})}export{Ds as G,cc as R,fc as a,mc as b,pc as c,gc as d,xc as e,vc as f,uc as g,hc as h,dc as i};

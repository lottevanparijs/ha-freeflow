var Bt=Object.defineProperty;var Gt=Object.getOwnPropertyDescriptor;var I=(o,t,e,s)=>{for(var i=s>1?void 0:s?Gt(t,e):t,n=o.length-1,r;n>=0;n--)(r=o[n])&&(i=(s?r(t,e,i):r(i))||i);return s&&i&&Bt(t,e,i),i};var B=globalThis,G=B.ShadowRoot&&(B.ShadyCSS===void 0||B.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tt=Symbol(),mt=new WeakMap,H=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(G&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&mt.set(e,t))}return t}toString(){return this.cssText}},$t=o=>new H(typeof o=="string"?o:o+"",void 0,tt),et=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((s,i,n)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[n+1],o[0]);return new H(e,o,tt)},yt=(o,t)=>{if(G)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=B.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,o.appendChild(s)}},st=G?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return $t(e)})(o):o;var{is:Wt,defineProperty:Kt,getOwnPropertyDescriptor:Yt,getOwnPropertyNames:Xt,getOwnPropertySymbols:Zt,getPrototypeOf:Jt}=Object,W=globalThis,gt=W.trustedTypes,Qt=gt?gt.emptyScript:"",te=W.reactiveElementPolyfillSupport,D=(o,t)=>o,z={toAttribute(o,t){switch(t){case Boolean:o=o?Qt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},K=(o,t)=>!Wt(o,t),_t={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:K};Symbol.metadata??=Symbol("metadata"),W.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_t){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Kt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:n}=Yt(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let l=i?.call(this);n?.call(this,r),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_t}static _$Ei(){if(this.hasOwnProperty(D("elementProperties")))return;let t=Jt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(D("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D("properties"))){let e=this.properties,s=[...Xt(e),...Zt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(st(i))}else t!==void 0&&e.push(st(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:z).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:z;this._$Em=i;let l=r.fromAttribute(e,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(t!==void 0){let r=this.constructor;if(i===!1&&(n=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??K)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:r}=n,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[D("elementProperties")]=new Map,b[D("finalized")]=new Map,te?.({ReactiveElement:b}),(W.reactiveElementVersions??=[]).push("2.1.2");var ct=globalThis,vt=o=>o,Y=ct.trustedTypes,bt=Y?Y.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ct="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,Nt="?"+A,ee=`<${Nt}>`,M=document,L=()=>M.createComment(""),q=o=>o===null||typeof o!="object"&&typeof o!="function",dt=Array.isArray,se=o=>dt(o)||typeof o?.[Symbol.iterator]=="function",ot=`[ 	
\f\r]`,F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wt=/-->/g,At=/>/g,C=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xt=/'/g,Et=/"/g,Mt=/^(?:script|style|textarea|title)$/i,ht=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),g=ht(1),_=ht(2),Ae=ht(3),w=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),St=new WeakMap,N=M.createTreeWalker(M,129);function Tt(o,t){if(!dt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return bt!==void 0?bt.createHTML(t):t}var oe=(o,t)=>{let e=o.length-1,s=[],i,n=t===2?"<svg>":t===3?"<math>":"",r=F;for(let l=0;l<e;l++){let a=o[l],c,h,d=-1,p=0;for(;p<a.length&&(r.lastIndex=p,h=r.exec(a),h!==null);)p=r.lastIndex,r===F?h[1]==="!--"?r=wt:h[1]!==void 0?r=At:h[2]!==void 0?(Mt.test(h[2])&&(i=RegExp("</"+h[2],"g")),r=C):h[3]!==void 0&&(r=C):r===C?h[0]===">"?(r=i??F,d=-1):h[1]===void 0?d=-2:(d=r.lastIndex-h[2].length,c=h[1],r=h[3]===void 0?C:h[3]==='"'?Et:xt):r===Et||r===xt?r=C:r===wt||r===At?r=F:(r=C,i=void 0);let u=r===C&&o[l+1].startsWith("/>")?" ":"";n+=r===F?a+ee:d>=0?(s.push(c),a.slice(0,d)+Ct+a.slice(d)+A+u):a+A+(d===-2?l:u)}return[Tt(o,n+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},V=class o{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,r=0,l=t.length-1,a=this.parts,[c,h]=oe(t,e);if(this.el=o.createElement(c,s),N.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(i=N.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let d of i.getAttributeNames())if(d.endsWith(Ct)){let p=h[r++],u=i.getAttribute(d).split(A),f=/([.?@])?(.*)/.exec(p);a.push({type:1,index:n,name:f[2],strings:u,ctor:f[1]==="."?nt:f[1]==="?"?rt:f[1]==="@"?at:U}),i.removeAttribute(d)}else d.startsWith(A)&&(a.push({type:6,index:n}),i.removeAttribute(d));if(Mt.test(i.tagName)){let d=i.textContent.split(A),p=d.length-1;if(p>0){i.textContent=Y?Y.emptyScript:"";for(let u=0;u<p;u++)i.append(d[u],L()),N.nextNode(),a.push({type:2,index:++n});i.append(d[p],L())}}}else if(i.nodeType===8)if(i.data===Nt)a.push({type:2,index:n});else{let d=-1;for(;(d=i.data.indexOf(A,d+1))!==-1;)a.push({type:7,index:n}),d+=A.length-1}n++}}static createElement(t,e){let s=M.createElement("template");return s.innerHTML=t,s}};function k(o,t,e=o,s){if(t===w)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,n=q(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(o),i._$AT(o,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=k(o,i._$AS(o,t.values),i,s)),t}var it=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??M).importNode(e,!0);N.currentNode=i;let n=N.nextNode(),r=0,l=0,a=s[0];for(;a!==void 0;){if(r===a.index){let c;a.type===2?c=new j(n,n.nextSibling,this,t):a.type===1?c=new a.ctor(n,a.name,a.strings,this,t):a.type===6&&(c=new lt(n,this,t)),this._$AV.push(c),a=s[++l]}r!==a?.index&&(n=N.nextNode(),r++)}return N.currentNode=M,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},j=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=k(this,t,e),q(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==w&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):se(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&q(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=V.createElement(Tt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new it(i,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=St.get(t.strings);return e===void 0&&St.set(t.strings,e=new V(t)),e}k(t){dt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let n of t)i===e.length?e.push(s=new o(this.O(L()),this.O(L()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=vt(t).nextSibling;vt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},U=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=m}_$AI(t,e=this,s,i){let n=this.strings,r=!1;if(n===void 0)t=k(this,t,e,0),r=!q(t)||t!==this._$AH&&t!==w,r&&(this._$AH=t);else{let l=t,a,c;for(t=n[0],a=0;a<n.length-1;a++)c=k(this,l[s+a],e,a),c===w&&(c=this._$AH[a]),r||=!q(c)||c!==this._$AH[a],c===m?t=m:t!==m&&(t+=(c??"")+n[a+1]),this._$AH[a]=c}r&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},nt=class extends U{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},rt=class extends U{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},at=class extends U{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=k(this,t,e,0)??m)===w)return;let s=this._$AH,i=t===m&&s!==m||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==m&&(s===m||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},lt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){k(this,t)}};var ie=ct.litHtmlPolyfillSupport;ie?.(V,j),(ct.litHtmlVersions??=[]).push("3.3.3");var Pt=(o,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let n=e?.renderBefore??null;s._$litPart$=i=new j(t.insertBefore(L(),n),n,void 0,e??{})}return i._$AI(o),i};var ut=globalThis,x=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};x._$litElement$=!0,x.finalized=!0,ut.litElementHydrateSupport?.({LitElement:x});var ne=ut.litElementPolyfillSupport;ne?.({LitElement:x});(ut.litElementVersions??=[]).push("4.2.2");var Rt=o=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(o,t)}):customElements.define(o,t)};var re={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:K},ae=(o=re,t,e)=>{let{kind:s,metadata:i}=e,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),s==="setter"&&((o=Object.create(o)).wrapped=!0),n.set(e.name,o),s==="accessor"){let{name:r}=e;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(r,a,o,!0,l)},init(l){return l!==void 0&&this.C(r,void 0,o,l),l}}}if(s==="setter"){let{name:r}=e;return function(l){let a=this[r];t.call(this,l),this.requestUpdate(r,a,o,!0,l)}}throw Error("Unsupported decorator location: "+s)};function X(o){return(t,e)=>typeof e=="object"?ae(o,t,e):((s,i,n)=>{let r=i.hasOwnProperty(n);return i.constructor.createProperty(n,s),r?Object.getOwnPropertyDescriptor(i,n):void 0})(o,t,e)}function kt(o){return X({...o,state:!0,attribute:!1})}var Ut={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ot=o=>(...t)=>({_$litDirective$:o,values:t}),J=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Ht="important",le=" !"+Ht,E=Ot(class extends J{constructor(o){if(super(o),o.type!==Ut.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let s=o[e];return s==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(o,[t]){let{style:e}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let s of this.ft)t[s]==null&&(this.ft.delete(s),s.includes("-")?e.removeProperty(s):e[s]=null);for(let s in t){let i=t[s];if(i!=null){this.ft.add(s);let n=typeof i=="string"&&i.endsWith(le);s.includes("-")||n?e.setProperty(s,n?i.slice(0,-11):i,n?Ht:""):e[s]=i}}return w}});var ce=12;function de(o,t,e){if(o==="unavailable"||o==="unknown")return"--";let s=parseFloat(o);if(isNaN(s))return o;let i=t.decimals??0,n=t.unit??e.attributes.unit_of_measurement??"";return`${s.toFixed(i)}${n?"\u202F"+n:""}`}function he(o,t){if(!o.label_entity)return o.label;let e=t[o.label_entity]?.state;return e&&e!=="unavailable"&&e!=="unknown"?e:o.label}function Dt(o,t){let e=o[t]?.state;if(e===void 0||e==="unavailable"||e==="unknown")return null;let s=parseFloat(e);return Number.isFinite(s)?s:null}function ue(o,t=0,e=100){return Math.max(t,Math.min(e,o))}function pe(o,t,e){let s=o.border;if(!s)return null;let i=s.color??o.color??t.node_color??"var(--divider-color, #e0e0e0)",n=s.background_color??"var(--divider-color, #e0e0e0)",r=s.start_angle??-90,l=s.ranges?.filter(f=>f.entity),a=l?.length?l:s.segments?.map(f=>({entity:f.entity,color:f.color,min:f.min,max:f.max}));if(a?.length){let f=a.map(v=>{let $=Dt(e,v.entity);if($===null)return 0;let y=v.min??0,R=v.max;return R!==void 0?R<=y?0:Math.max(0,($-y)/(R-y)*100):Math.abs($-y)}),P=f.reduce((v,$)=>v+$,0);if(P<=0)return`conic-gradient(from ${r}deg, ${n} 0% 100%)`;let S=0,O=[];return a.forEach((v,$)=>{let y=f[$]/P*100;y>0&&(O.push(`${v.color} ${S}% ${S+y}%`),S+=y)}),S<100&&O.push(`${n} ${S}% 100%`),`conic-gradient(from ${r}deg, ${O.join(", ")})`}if(!s.entity)return null;let c=Dt(e,s.entity);if(c===null)return`conic-gradient(from ${r}deg, ${n} 0% 100%)`;let h=s.min??0,d=s.max??100;if(d<=h)return`conic-gradient(from ${r}deg, ${n} 0% 100%)`;let p=ue((c-h)/(d-h)*100),u=i;if(s.ranges){let f=s.ranges.find(P=>c<=P.up_to);f&&(u=f.color)}return`conic-gradient(from ${r}deg, ${u} 0% ${p}%, ${n} ${p}% 100%)`}function zt(o,t,e,s,i=100){let n=o.size??e.size??ce,r=o.circle!==!1,l=o.color??e.node_color??"var(--divider-color, #e0e0e0)",a=r?pe(o,e,t):null,c=o.entities.every($=>{let y=t[$.entity]?.state;return y==="unavailable"||y==="unknown"||y===void 0});if((o.hide_if_unavailable??e.hide_if_unavailable??!1)&&c)return g``;let h=o.y/i*100,d=E({position:"absolute",left:`${o.x}%`,top:`${h}%`,width:"0",height:"0"}),p=`${n*.3}cqw`,u=E({position:"absolute",transform:"translate(-50%, -50%)",width:`${n}cqw`,height:`${n}cqw`,"border-radius":r?"50%":"4px",border:r&&!a?`${n*.05}cqw solid ${l}`:"none",background:a?`linear-gradient(var(--card-background-color, #fff), var(--card-background-color, #fff)) padding-box, ${a} border-box`:r?"var(--card-background-color, #fff)":"transparent",...a?{border:`${n*.05}cqw solid transparent`,"box-sizing":"border-box"}:{},"box-sizing":"border-box",display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",cursor:"pointer","user-select":"none",overflow:"hidden",padding:`${n*.05}cqw`,gap:`${n*.02}cqw`}),f=E({width:p,height:p,"flex-shrink":"0",display:"flex","align-items":"center","justify-content":"center",overflow:"hidden"}),P=E({"--mdc-icon-size":p,color:"var(--primary-text-color)"}),S=E({"font-size":`${n*.12}cqw`,color:"var(--disabled-text-color)","line-height":"1","text-align":"center","white-space":"nowrap"}),O=(o.label_position??"below")==="above",v=E({position:"absolute",...O?{top:`-${n*.55}cqw`,transform:"translateX(-50%) translateY(-100%)"}:{top:`${n*.55}cqw`,transform:"translateX(-50%)"},"font-size":`${n*.14}cqw`,"font-weight":"400",color:"var(--secondary-text-color)","line-height":"1.2","text-align":"center","white-space":"nowrap","pointer-events":"none"});return g`
    <div style=${d}>
      <div style=${u} @click=${()=>s(o)}>
        ${o.icon?g`<div style=${f}><ha-icon icon=${o.icon} style=${P}></ha-icon></div>`:o.image?g`<div style=${f}><img src=${o.image} style="width:100%;height:100%;object-fit:contain;" /></div>`:g``}
        ${o.entities.map($=>{let y=t[$.entity],R=y?.state??"unavailable",jt=de(R,$,y??{state:R,attributes:{}}),It=E({"font-size":`${n*.14*($.font_size??1)}cqw`,color:"var(--secondary-text-color)","line-height":"1.1","text-align":"center","white-space":"nowrap"});return g`
            ${$.label?g`<div style=${S}>${$.label}</div>`:g``}
            <div style=${It}>${jt}</div>
          `})}
      </div>
      <div style=${v}>${he(o,t)}</div>
    </div>
  `}var fe="#00c875",me="#ff8800";function Q(o){let t=o.sensorValue,e=o.flow.color_positive??o.defaults.color_positive??fe,s=o.flow.color_negative??o.defaults.color_negative??me;return o.flow.color?o.flow.color:t===null||t===0||t>0?e:s}function $e(o,t){let e=o.fromNode.x,s=o.fromNode.y,i=o.toNode.x,n=o.toNode.y;if((o.flow.line_style??o.defaults.line_style??"bezier")==="straight")return{x:e+t*(i-e),y:s+t*(n-s)};let l=i-e,a=n-s,c=e+l*.4,h=s+a*.1,d=e+l*.6,p=s+a*.9,u=1-t;return{x:u*u*u*e+3*u*u*t*c+3*u*t*t*d+t*t*t*i,y:u*u*u*s+3*u*u*t*h+3*u*t*t*p+t*t*t*n}}function ye(o){let t=o.sensorValue;if(t===null)return"--";let e=o.flow.value_decimals??0,s=o.flow.value_unit??"W";return`${Math.abs(t).toFixed(e)} ${s}`}function pt(o,t){if(!o.flow.show_value)return _``;let e=Q(o),i={start:1/3,middle:.5,end:2/3}[o.flow.value_position??"middle"],{x:n,y:r}=$e(o,i),l=ye(o),a=.8,c=.5,h=1.7*(o.flow.value_font_size??1),d=l.length*h*.52+a*2,p=!!t;return _`
    <g
      @click=${p?()=>t(o.flow.sensor):null}
      style="${p?"cursor: pointer;":""}"
    >
      <rect
        x="${n-d/2}" y="${r-h/2-c}"
        width="${d}" height="${h+c*2}"
        rx="1.2" ry="1.2"
        fill="var(--card-background-color, #fff)"
        stroke="${e}" stroke-width="0.2"
      />
      <text
        x="${n}" y="${r+h*.35}"
        text-anchor="middle"
        font-size="${h}"
        fill="${e}"
        font-weight="400"
        font-family="var(--paper-font-body1_-_font-family, sans-serif)"
      >${l}</text>
    </g>
  `}function ft(o,t){let e=o.fromNode.x,s=o.fromNode.y,i=o.toNode.x,n=o.toNode.y;if(t==="straight")return`M ${e} ${s} L ${i} ${n}`;let r=i-e,l=n-s,a=e+r*.4,c=s+l*.1,h=e+r*.6,d=s+l*.9;return`M ${e} ${s} C ${a} ${c}, ${h} ${d}, ${i} ${n}`}function Ft(o){let t=o.sensorValue;if(t===null)return null;let e=o.flow.direction??"bidirectional";return e==="positive_only"&&t<0||e==="negative_only"&&t>0?null:t}function Lt(o,t){let e=o.flow.line_style??o.defaults.line_style??"bezier",s=ft(o,e),i=Q(o),n=`flow-${o.flow.from}-${o.flow.to}`,r=Ft(o),l=o.flow.speed_multiplier??o.defaults.speed_multiplier??1,a=r===null||r===0?0:Math.max(.3,Math.max(1.5,Math.min(10,2e3/Math.abs(r)))/l).toFixed(1),c=r!==null&&r<0;return _`
    <path id="${n}" d="${s}" fill="none" stroke="${i}" stroke-width="0.4" stroke-opacity="0.3"/>
    ${r!==null&&r!==0?_`
      <circle r="0.8" fill="${i}">
        <animateMotion dur="${a}s" repeatCount="indefinite" keyTimes="0;1"
          keyPoints="${c?"1;0":"0;1"}">
          <mpath href="#${n}"/>
        </animateMotion>
      </circle>
      <circle r="0.8" fill="${i}" opacity="0.6">
        <animateMotion dur="${a}s" repeatCount="indefinite" keyTimes="0;1"
          begin="${(Number(a)*.33).toFixed(2)}s"
          keyPoints="${c?"1;0":"0;1"}">
          <mpath href="#${n}"/>
        </animateMotion>
      </circle>
      <circle r="0.8" fill="${i}" opacity="0.3">
        <animateMotion dur="${a}s" repeatCount="indefinite" keyTimes="0;1"
          begin="${(Number(a)*.66).toFixed(2)}s"
          keyPoints="${c?"1;0":"0;1"}">
          <mpath href="#${n}"/>
        </animateMotion>
      </circle>
    `:_``}
    ${pt(o,t)}
  `}function qt(o,t){let e=o.flow.line_style??o.defaults.line_style??"bezier",s=ft(o,e),i=Q(o);return _`
    <path d="${s}" fill="none" stroke="${i}" stroke-width="0.4" stroke-opacity="0.5"/>
    ${pt(o,t)}
  `}function Vt(o,t){let e=o.flow.line_style??o.defaults.line_style??"bezier",s=ft(o,e),i=Q(o),n=`grad-${o.flow.from}-${o.flow.to}`,r=Ft(o),l=o.flow.speed_multiplier??o.defaults.speed_multiplier??1,a=Math.max(.3,2/l).toFixed(2),c=(Number(a)/2).toFixed(2),h=r!==null&&r<0;return _`
    <defs>
      <linearGradient id="${n}" x1="${h?"100%":"0%"}" y1="0%" x2="${h?"0%":"100%"}" y2="0%">
        <stop offset="0%" stop-color="${i}" stop-opacity="0">
          ${r!==null&&r!==0?_`
            <animate attributeName="stop-opacity" values="0;1;0" dur="${a}s" repeatCount="indefinite"/>
          `:_``}
        </stop>
        <stop offset="50%" stop-color="${i}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${i}" stop-opacity="0">
          ${r!==null&&r!==0?_`
            <animate attributeName="stop-opacity" values="0;1;0" dur="${a}s" begin="${c}s" repeatCount="indefinite"/>
          `:_``}
        </stop>
      </linearGradient>
    </defs>
    <path d="${s}" fill="none" stroke="url(#${n})" stroke-width="0.8"/>
    ${pt(o,t)}
  `}var T=class extends x{static getConfigElement(){return document.createElement("ha-freeflow-card-editor")}static getStubConfig(){return{type:"custom:ha-freeflow-card",nodes:[],flows:[]}}setConfig(t){if(!t.nodes||!Array.isArray(t.nodes))throw new Error('ha-freeflow: "nodes" muss ein Array sein.');if(!t.flows||!Array.isArray(t.flows))throw new Error('ha-freeflow: "flows" muss ein Array sein.');this._config=t}updated(t){super.updated(t)}get _defaults(){return this._config.defaults??{}}_nodeMap(){let t=new Map;for(let e of this._config.nodes)t.set(e.id,e);return t}_resolveFlows(){let t=this._nodeMap(),e=[];for(let s of this._config.flows){let i=t.get(s.from),n=t.get(s.to);if(!i||!n)continue;let l=this.hass?.states[s.sensor]?.state,a=l===void 0||l==="unavailable"||l==="unknown"?null:parseFloat(l);e.push({fromNode:i,toNode:n,flow:s,defaults:this._defaults,sensorValue:isNaN(a)?null:a})}return e}_handleEntityTap(t){let e=new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}});this.dispatchEvent(e)}_handleTap(t){let e=t.tap_action?.action??"more-info";if(e!=="none"){if(e==="more-info"){let s=t.entities[0]?.entity;if(!s)return;let i=new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:s}});this.dispatchEvent(i);return}if(e==="navigate"&&t.tap_action?.navigation_path){window.history.pushState(null,"",t.tap_action.navigation_path);return}if(e==="call-service"&&t.tap_action?.service){let[s,i]=t.tap_action.service.split(".");this.hass.callService(s,i,t.tap_action.service_data??{})}}}render(){if(!this._config)return g``;let t=this.hass?.states??{},e=this._resolveFlows(),s=this._config.view_height??100,i=l=>this._handleEntityTap(l),n=e.map(l=>{let a=l.flow.flow_style??this._defaults.flow_style??"dots";return a==="gradient"?Vt(l,i):a==="none"?qt(l,i):Lt(l,i)}),r=this._config.nodes.map(l=>zt(l,t,this._defaults,a=>this._handleTap(a),s));return g`
      <ha-card>
        ${this._config.title?g`<div class="card-header">${this._config.title}</div>`:""}
        <div class="card-content">
          <div class="flow-canvas">
            <!-- SVG layer: flow lines only -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 ${s}"
              class="flow-svg"
              preserveAspectRatio="xMidYMid meet"
            >
              ${n}
            </svg>
            <!-- HTML layer: nodes with ha-icon -->
            <div class="node-layer">
              ${r}
            </div>
          </div>
        </div>
      </ha-card>
    `}};T.styles=et`
    :host {
      display: block;
    }
    ha-card {
      display: flex;
      flex-direction: column;
    }
    .card-header {
      padding: 12px 16px 0;
      font-size: 1.1em;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .card-content {
      padding: 8px;
    }
    .flow-canvas {
      position: relative;
      width: 100%;
      container-type: inline-size;
    }
    /* SVG with viewBox 0 0 100 100 has intrinsic 1:1 ratio → card height = card width */
    .flow-svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .node-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .node-layer > * {
      pointer-events: auto;
    }
  `,I([X({attribute:!1})],T.prototype,"hass",2),I([kt()],T.prototype,"_config",2),T=I([Rt("ha-freeflow-card")],T);export{T as HaFreeflowCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/custom-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/property.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/state.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/event-options.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/base.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-all.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-async.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/

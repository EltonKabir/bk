(()=>{var kg=Object.defineProperty;var c=(e,t,s)=>()=>{if(s)throw s[0];try{return e&&(t=e(e=0)),t}catch(o){throw s=[o],o}};var Cg=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}},ls=(e,t)=>{for(var s in t)kg(e,s,{get:t[s],enumerable:!0})};var Sg,Eg,Ul,i,ka,a,d,w,g,jt,m=c(()=>{Sg=Object.defineProperty,Eg=Object.getOwnPropertyDescriptor,Ul=e=>{throw TypeError(e)},i=(e,t,s,o)=>{for(var r=o>1?void 0:o?Eg(t,s):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(r=(o?l(t,s,r):l(r))||r);return o&&r&&Sg(t,s,r),r},ka=(e,t,s)=>t.has(e)||Ul("Cannot "+s),a=(e,t,s)=>(ka(e,t,"read from private field"),s?s.call(e):t.get(e)),d=(e,t,s)=>t.has(e)?Ul("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),w=(e,t,s,o)=>(ka(e,t,"write to private field"),o?o.call(e,s):t.set(e,s),s),g=(e,t,s)=>(ka(e,t,"access private method"),s),jt=(e,t,s,o)=>({set _(r){w(e,t,r,s)},get _(){return a(e,t,o)}})});var Dr,Vr,Ca,ql,Do,fe,L,Zl,Sa,Ea=c(()=>{Dr=globalThis,Vr=Dr.ShadowRoot&&(Dr.ShadyCSS===void 0||Dr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ca=Symbol(),ql=new WeakMap,Do=class{constructor(t,s,o){if(this._$cssResult$=!0,o!==Ca)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o,s=this.t;if(Vr&&t===void 0){let o=s!==void 0&&s.length===1;o&&(t=ql.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&ql.set(s,t))}return t}toString(){return this.cssText}},fe=e=>new Do(typeof e=="string"?e:e+"",void 0,Ca),L=(e,...t)=>{let s=e.length===1?e[0]:t.reduce((o,r,n)=>o+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[n+1],e[0]);return new Do(s,e,Ca)},Zl=(e,t)=>{if(Vr)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(let s of t){let o=document.createElement("style"),r=Dr.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=s.cssText,e.appendChild(o)}},Sa=Vr?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(let o of t.cssRules)s+=o.cssText;return fe(s)})(e):e});var $g,Ag,Mg,Tg,Lg,Rg,Ir,Xl,Pg,Og,Vo,Io,Gr,Yl,Nt,Go=c(()=>{Ea();Ea();({is:$g,defineProperty:Ag,getOwnPropertyDescriptor:Mg,getOwnPropertyNames:Tg,getOwnPropertySymbols:Lg,getPrototypeOf:Rg}=Object),Ir=globalThis,Xl=Ir.trustedTypes,Pg=Xl?Xl.emptyScript:"",Og=Ir.reactiveElementPolyfillSupport,Vo=(e,t)=>e,Io={toAttribute(e,t){switch(t){case Boolean:e=e?Pg:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},Gr=(e,t)=>!$g(e,t),Yl={attribute:!0,type:String,converter:Io,reflect:!1,useDefault:!1,hasChanged:Gr};Symbol.metadata??=Symbol("metadata"),Ir.litPropertyMetadata??=new WeakMap;Nt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Yl){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){let o=Symbol(),r=this.getPropertyDescriptor(t,o,s);r!==void 0&&Ag(this.prototype,t,r)}}static getPropertyDescriptor(t,s,o){let{get:r,set:n}=Mg(this.prototype,t)??{get(){return this[s]},set(l){this[s]=l}};return{get:r,set(l){let h=r?.call(this);n?.call(this,l),this.requestUpdate(t,h,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Yl}static _$Ei(){if(this.hasOwnProperty(Vo("elementProperties")))return;let t=Rg(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Vo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Vo("properties"))){let s=this.properties,o=[...Tg(s),...Lg(s)];for(let r of o)this.createProperty(r,s[r])}let t=this[Symbol.metadata];if(t!==null){let s=litPropertyMetadata.get(t);if(s!==void 0)for(let[o,r]of s)this.elementProperties.set(o,r)}this._$Eh=new Map;for(let[s,o]of this.elementProperties){let r=this._$Eu(s,o);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let s=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let r of o)s.unshift(Sa(r))}else t!==void 0&&s.push(Sa(t));return s}static _$Eu(t,s){let o=s.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,s=this.constructor.elementProperties;for(let o of s.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Zl(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,o){this._$AK(t,o)}_$ET(t,s){let o=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,o);if(r!==void 0&&o.reflect===!0){let n=(o.converter?.toAttribute!==void 0?o.converter:Io).toAttribute(s,o.type);this._$Em=t,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(t,s){let o=this.constructor,r=o._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let n=o.getPropertyOptions(r),l=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Io;this._$Em=r;let h=l.fromAttribute(s,n.type);this[r]=h??this._$Ej?.get(r)??h,this._$Em=null}}requestUpdate(t,s,o,r=!1,n){if(t!==void 0){let l=this.constructor;if(r===!1&&(n=this[t]),o??=l.getPropertyOptions(t),!((o.hasChanged??Gr)(n,s)||o.useDefault&&o.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(l._$Eu(t,o))))return;this.C(t,s,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,s,{useDefault:o,reflect:r,wrapped:n},l){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,l??s??this[t]),n!==!0||l!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(s=void 0),this._$AL.set(t,s)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[r,n]of o){let{wrapped:l}=n,h=this[r];l!==!0||this._$AL.has(r)||h===void 0||this.C(r,void 0,n,h)}}let t=!1,s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(s)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};Nt.elementStyles=[],Nt.shadowRootOptions={mode:"open"},Nt[Vo("elementProperties")]=new Map,Nt[Vo("finalized")]=new Map,Og?.({ReactiveElement:Nt}),(Ir.reactiveElementVersions??=[]).push("2.1.2")});function lc(e,t){if(!La(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jl!==void 0?Jl.createHTML(t):t}function Ps(e,t,s=e,o){if(t===Re)return t;let r=o!==void 0?s._$Co?.[o]:s._$Cl,n=jo(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(e),r._$AT(e,s,o)),o!==void 0?(s._$Co??=[])[o]=r:s._$Cl=r),r!==void 0&&(t=Ps(e,r._$AS(e,t.values),r,o)),t}var Aa,Kl,Br,Jl,Ma,Ht,Ta,zg,Rs,Wo,jo,La,rc,$a,Bo,Ql,ec,Ts,tc,sc,ic,Ra,xt,ac,nc,Re,R,oc,Ls,cc,No,Wr,ro,Os,jr,Nr,Hr,Ur,dc,Fg,pc,et=c(()=>{Aa=globalThis,Kl=e=>e,Br=Aa.trustedTypes,Jl=Br?Br.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ma="$lit$",Ht=`lit$${Math.random().toFixed(9).slice(2)}$`,Ta="?"+Ht,zg=`<${Ta}>`,Rs=document,Wo=()=>Rs.createComment(""),jo=e=>e===null||typeof e!="object"&&typeof e!="function",La=Array.isArray,rc=e=>La(e)||typeof e?.[Symbol.iterator]=="function",$a=`[ 	
\f\r]`,Bo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ql=/-->/g,ec=/>/g,Ts=RegExp(`>|${$a}(?:([^\\s"'>=/]+)(${$a}*=${$a}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),tc=/'/g,sc=/"/g,ic=/^(?:script|style|textarea|title)$/i,Ra=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),xt=Ra(1),ac=Ra(2),nc=Ra(3),Re=Symbol.for("lit-noChange"),R=Symbol.for("lit-nothing"),oc=new WeakMap,Ls=Rs.createTreeWalker(Rs,129);cc=(e,t)=>{let s=e.length-1,o=[],r,n=t===2?"<svg>":t===3?"<math>":"",l=Bo;for(let h=0;h<s;h++){let f=e[h],v,C,b=-1,S=0;for(;S<f.length&&(l.lastIndex=S,C=l.exec(f),C!==null);)S=l.lastIndex,l===Bo?C[1]==="!--"?l=Ql:C[1]!==void 0?l=ec:C[2]!==void 0?(ic.test(C[2])&&(r=RegExp("</"+C[2],"g")),l=Ts):C[3]!==void 0&&(l=Ts):l===Ts?C[0]===">"?(l=r??Bo,b=-1):C[1]===void 0?b=-2:(b=l.lastIndex-C[2].length,v=C[1],l=C[3]===void 0?Ts:C[3]==='"'?sc:tc):l===sc||l===tc?l=Ts:l===Ql||l===ec?l=Bo:(l=Ts,r=void 0);let A=l===Ts&&e[h+1].startsWith("/>")?" ":"";n+=l===Bo?f+zg:b>=0?(o.push(v),f.slice(0,b)+Ma+f.slice(b)+Ht+A):f+Ht+(b===-2?h:A)}return[lc(e,n+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},No=class e{constructor({strings:t,_$litType$:s},o){let r;this.parts=[];let n=0,l=0,h=t.length-1,f=this.parts,[v,C]=cc(t,s);if(this.el=e.createElement(v,o),Ls.currentNode=this.el.content,s===2||s===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(r=Ls.nextNode())!==null&&f.length<h;){if(r.nodeType===1){if(r.hasAttributes())for(let b of r.getAttributeNames())if(b.endsWith(Ma)){let S=C[l++],A=r.getAttribute(b).split(Ht),M=/([.?@])?(.*)/.exec(S);f.push({type:1,index:n,name:M[2],strings:A,ctor:M[1]==="."?jr:M[1]==="?"?Nr:M[1]==="@"?Hr:Os}),r.removeAttribute(b)}else b.startsWith(Ht)&&(f.push({type:6,index:n}),r.removeAttribute(b));if(ic.test(r.tagName)){let b=r.textContent.split(Ht),S=b.length-1;if(S>0){r.textContent=Br?Br.emptyScript:"";for(let A=0;A<S;A++)r.append(b[A],Wo()),Ls.nextNode(),f.push({type:2,index:++n});r.append(b[S],Wo())}}}else if(r.nodeType===8)if(r.data===Ta)f.push({type:2,index:n});else{let b=-1;for(;(b=r.data.indexOf(Ht,b+1))!==-1;)f.push({type:7,index:n}),b+=Ht.length-1}n++}}static createElement(t,s){let o=Rs.createElement("template");return o.innerHTML=t,o}};Wr=class{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:s},parts:o}=this._$AD,r=(t?.creationScope??Rs).importNode(s,!0);Ls.currentNode=r;let n=Ls.nextNode(),l=0,h=0,f=o[0];for(;f!==void 0;){if(l===f.index){let v;f.type===2?v=new ro(n,n.nextSibling,this,t):f.type===1?v=new f.ctor(n,f.name,f.strings,this,t):f.type===6&&(v=new Ur(n,this,t)),this._$AV.push(v),f=o[++h]}l!==f?.index&&(n=Ls.nextNode(),l++)}return Ls.currentNode=Rs,r}p(t){let s=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,s),s+=o.strings.length-2):o._$AI(t[s])),s++}},ro=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,o,r){this.type=2,this._$AH=R,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=Ps(this,t,s),jo(t)?t===R||t==null||t===""?(this._$AH!==R&&this._$AR(),this._$AH=R):t!==this._$AH&&t!==Re&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):rc(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==R&&jo(this._$AH)?this._$AA.nextSibling.data=t:this.T(Rs.createTextNode(t)),this._$AH=t}$(t){let{values:s,_$litType$:o}=t,r=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=No.createElement(lc(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(s);else{let n=new Wr(r,this),l=n.u(this.options);n.p(s),this.T(l),this._$AH=n}}_$AC(t){let s=oc.get(t.strings);return s===void 0&&oc.set(t.strings,s=new No(t)),s}k(t){La(this._$AH)||(this._$AH=[],this._$AR());let s=this._$AH,o,r=0;for(let n of t)r===s.length?s.push(o=new e(this.O(Wo()),this.O(Wo()),this,this.options)):o=s[r],o._$AI(n),r++;r<s.length&&(this._$AR(o&&o._$AB.nextSibling,r),s.length=r)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){let o=Kl(t).nextSibling;Kl(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Os=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,o,r,n){this.type=1,this._$AH=R,this._$AN=void 0,this.element=t,this.name=s,this._$AM=r,this.options=n,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=R}_$AI(t,s=this,o,r){let n=this.strings,l=!1;if(n===void 0)t=Ps(this,t,s,0),l=!jo(t)||t!==this._$AH&&t!==Re,l&&(this._$AH=t);else{let h=t,f,v;for(t=n[0],f=0;f<n.length-1;f++)v=Ps(this,h[o+f],s,f),v===Re&&(v=this._$AH[f]),l||=!jo(v)||v!==this._$AH[f],v===R?t=R:t!==R&&(t+=(v??"")+n[f+1]),this._$AH[f]=v}l&&!r&&this.j(t)}j(t){t===R?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},jr=class extends Os{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===R?void 0:t}},Nr=class extends Os{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==R)}},Hr=class extends Os{constructor(t,s,o,r,n){super(t,s,o,r,n),this.type=5}_$AI(t,s=this){if((t=Ps(this,t,s,0)??R)===Re)return;let o=this._$AH,r=t===R&&o!==R||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,n=t!==R&&(o===R||r);r&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ur=class{constructor(t,s,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Ps(this,t)}},dc={M:Ma,P:Ht,A:Ta,C:1,L:cc,R:Wr,D:rc,V:Ps,I:ro,H:Os,N:Nr,U:Hr,B:jr,F:Ur},Fg=Aa.litHtmlPolyfillSupport;Fg?.(No,ro),(Aa.litHtmlVersions??=[]).push("3.3.3");pc=(e,t,s)=>{let o=s?.renderBefore??t,r=o._$litPart$;if(r===void 0){let n=s?.renderBefore??null;o._$litPart$=r=new ro(t.insertBefore(Wo(),n),n,void 0,s??{})}return r._$AI(e),r}});var Pa,cs,Dg,fc=c(()=>{Go();Go();et();et();Pa=globalThis,cs=class extends Nt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=pc(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Re}};cs._$litElement$=!0,cs.finalized=!0,Pa.litElementHydrateSupport?.({LitElement:cs});Dg=Pa.litElementPolyfillSupport;Dg?.({LitElement:cs});(Pa.litElementVersions??=[]).push("4.2.2")});var hc=c(()=>{});var D=c(()=>{Go();et();fc();hc()});var uc=c(()=>{});function p(e){return(t,s)=>typeof s=="object"?Ig(e,t,s):((o,r,n)=>{let l=r.hasOwnProperty(n);return r.constructor.createProperty(n,o),l?Object.getOwnPropertyDescriptor(r,n):void 0})(e,t,s)}var Vg,Ig,Oa=c(()=>{Go();Vg={attribute:!0,type:String,converter:Io,reflect:!1,hasChanged:Gr},Ig=(e=Vg,t,s)=>{let{kind:o,metadata:r}=s,n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),n.set(s.name,e),o==="accessor"){let{name:l}=s;return{set(h){let f=t.get.call(this);t.set.call(this,h),this.requestUpdate(l,f,e,!0,h)},init(h){return h!==void 0&&this.C(l,void 0,e,h),h}}}if(o==="setter"){let{name:l}=s;return function(h){let f=this[l];t.call(this,h),this.requestUpdate(l,f,e,!0,h)}}throw Error("Unsupported decorator location: "+o)}});function se(e){return p({...e,state:!0,attribute:!1})}var gc=c(()=>{Oa();});var mc=c(()=>{});var ds,io=c(()=>{ds=(e,t,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,s),s)});function ee(e,t){return(s,o,r)=>{let n=l=>l.renderRoot?.querySelector(e)??null;if(t){let{get:l,set:h}=typeof o=="object"?s:r??(()=>{let f=Symbol();return{get(){return this[f]},set(v){this[f]=v}}})();return ds(s,o,{get(){let f=l.call(this);return f===void 0&&(f=n(this),(f!==null||this.hasUpdated)&&h.call(this,f)),f}})}return ds(s,o,{get(){return n(this)}})}}var bc=c(()=>{io();});var yc=c(()=>{io();});function qr(e){return(t,s)=>ds(t,s,{async get(){return await this.updateComplete,this.renderRoot?.querySelector(e)??null}})}var vc=c(()=>{io();});var xc=c(()=>{io();});var _c=c(()=>{io();});var le=c(()=>{uc();Oa();gc();mc();bc();yc();vc();xc();_c()});function Uo(){try{return new CSSStyleSheet,!0}catch{return!1}}var _t,Zr,qt,Xr,zs,wt,Ut,Yr,ps,wc,Ho,kc,Kr,Jr=c(()=>{m();Kr=class{constructor(t){d(this,ps),d(this,_t,!Uo()),d(this,Zr,!1),d(this,qt,[]),d(this,Xr,[]),d(this,zs,new Map),d(this,wt,new Map),d(this,Ut,[]),d(this,Yr,[]),this.host=t,this.host.addController(this)}hostConnected(){g(this,ps,kc).call(this)}has(t){return a(this,_t)?a(this,wt).has(t):a(this,zs).has(t)}inject(t,s){g(this,ps,wc).call(this,t,s),g(this,ps,Ho).call(this)}clear(t){a(this,_t)?this.host.updateComplete.then(()=>{a(this,wt).get(t)?.remove(),a(this,wt).delete(t)}):a(this,zs).delete(t),g(this,ps,Ho).call(this)}clearAll(){a(this,_t)?this.host.updateComplete.then(()=>{a(this,wt).forEach(t=>t.remove()),a(this,Ut).forEach(t=>t.remove()),a(this,wt).clear(),w(this,Ut,[])}):this.host.shadowRoot&&(this.host.shadowRoot.adoptedStyleSheets=[],a(this,zs).clear(),w(this,qt,[]))}clearInitial(){a(this,_t)?this.host.updateComplete.then(()=>{a(this,Ut).forEach(t=>t.remove()),w(this,Ut,[])}):w(this,qt,[]),g(this,ps,Ho).call(this)}restoreInitial(){a(this,_t)?a(this,Yr).forEach(t=>{a(this,Ut).push(t.cloneNode(!0))}):w(this,qt,[...a(this,Xr)]),g(this,ps,Ho).call(this)}};_t=new WeakMap;Zr=new WeakMap;qt=new WeakMap;Xr=new WeakMap;zs=new WeakMap;wt=new WeakMap;Ut=new WeakMap;Yr=new WeakMap;ps=new WeakSet;wc=function(e,t){if(a(this,_t)){let s=a(this,wt).get(e);s||(s=document.createElement("style"),a(this,wt).set(e,s)),s.textContent=t.cssText}else{if(!this.host.shadowRoot||!t.styleSheet)return;a(this,zs).set(e,t.styleSheet)}};Ho=function(){if(a(this,_t))this.host.updateComplete.then(()=>{this.host.shadowRoot&&(this.host.shadowRoot.querySelectorAll("style").forEach(e=>{e.remove()}),a(this,Ut).forEach(e=>{this.host.shadowRoot?.appendChild(e)}),a(this,wt).forEach(e=>{this.host.shadowRoot?.appendChild(e)}))});else{if(!this.host.shadowRoot)return;this.host.shadowRoot.adoptedStyleSheets=[...a(this,qt),...Array.from(a(this,zs).values())]}};kc=function(){a(this,Zr)||(a(this,_t)?this.host.updateComplete.then(()=>{this.host.shadowRoot&&this.host.shadowRoot.querySelectorAll("style").forEach(e=>{a(this,Ut).push(e),a(this,Yr).push(e.cloneNode(!0))})}):this.host.shadowRoot&&a(this,qt).length===0&&(w(this,qt,[...this.host.shadowRoot.adoptedStyleSheets||[]]),w(this,Xr,[...a(this,qt)])),w(this,Zr,!0))}});function za(e){return e&&(e.includes("-")?e.split("-").map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(""):e.charAt(0).toUpperCase()+e.slice(1))}var Cc=c(()=>{m()});var Sc,Ec=c(()=>{(function(e){(function(t){var s=typeof global=="object"?global:typeof self=="object"?self:typeof this=="object"?this:Function("return this;")(),o=r(e);typeof s.Reflect>"u"?s.Reflect=e:o=r(s.Reflect,o),t(o);function r(n,l){return function(h,f){typeof n[h]!="function"&&Object.defineProperty(n,h,{configurable:!0,writable:!0,value:f}),l&&l(h,f)}}})(function(t){var s=Object.prototype.hasOwnProperty,o=typeof Symbol=="function",r=o&&typeof Symbol.toPrimitive<"u"?Symbol.toPrimitive:"@@toPrimitive",n=o&&typeof Symbol.iterator<"u"?Symbol.iterator:"@@iterator",l=typeof Object.create=="function",h={__proto__:[]}instanceof Array,f=!l&&!h,v={create:l?function(){return wa(Object.create(null))}:h?function(){return wa({__proto__:null})}:function(){return wa({})},has:f?function(u,y){return s.call(u,y)}:function(u,y){return y in u},get:f?function(u,y){return s.call(u,y)?u[y]:void 0}:function(u,y){return u[y]}},C=Object.getPrototypeOf(Function),b=typeof process=="object"&&process.env&&process.env.REFLECT_METADATA_USE_MAP_POLYFILL==="true",S=!b&&typeof Map=="function"&&typeof Map.prototype.entries=="function"?Map:xg(),A=!b&&typeof Set=="function"&&typeof Set.prototype.entries=="function"?Set:_g(),M=!b&&typeof WeakMap=="function"?WeakMap:wg(),O=new M;function F(u,y,k,T){if(xe(k)){if(!Wl(u))throw new TypeError;if(!jl(y))throw new TypeError;return Ne(u,y)}else{if(!Wl(u))throw new TypeError;if(!Ce(y))throw new TypeError;if(!Ce(T)&&!xe(T)&&!so(T))throw new TypeError;return so(T)&&(T=void 0),k=Wt(k),Ms(u,y,k,T)}}t("decorate",F);function U(u,y){function k(T,P){if(!Ce(T))throw new TypeError;if(!xe(P)&&!gg(P))throw new TypeError;He(u,y,T,P)}return k}t("metadata",U);function Z(u,y,k,T){if(!Ce(k))throw new TypeError;return xe(T)||(T=Wt(T)),He(u,y,k,T)}t("defineMetadata",Z);function de(u,y,k){if(!Ce(y))throw new TypeError;return xe(k)||(k=Wt(k)),zo(u,y,k)}t("hasMetadata",de);function te(u,y,k){if(!Ce(y))throw new TypeError;return xe(k)||(k=Wt(k)),ut(u,y,k)}t("hasOwnMetadata",te);function pe(u,y,k){if(!Ce(y))throw new TypeError;return xe(k)||(k=Wt(k)),to(u,y,k)}t("getMetadata",pe);function ne(u,y,k){if(!Ce(y))throw new TypeError;return xe(k)||(k=Wt(k)),as(u,y,k)}t("getOwnMetadata",ne);function je(u,y){if(!Ce(u))throw new TypeError;return xe(y)||(y=Wt(y)),Ue(u,y)}t("getMetadataKeys",je);function Xe(u,y){if(!Ce(u))throw new TypeError;return xe(y)||(y=Wt(y)),Fo(u,y)}t("getOwnMetadataKeys",Xe);function ft(u,y,k){if(!Ce(y))throw new TypeError;xe(k)||(k=Wt(k));var T=ht(y,k,!1);if(xe(T)||!T.delete(u))return!1;if(T.size>0)return!0;var P=O.get(y);return P.delete(k),P.size>0||O.delete(y),!0}t("deleteMetadata",ft);function Ne(u,y){for(var k=u.length-1;k>=0;--k){var T=u[k],P=T(y);if(!xe(P)&&!so(P)){if(!jl(P))throw new TypeError;y=P}}return y}function Ms(u,y,k,T){for(var P=u.length-1;P>=0;--P){var Le=u[P],G=Le(y,k,T);if(!xe(G)&&!so(G)){if(!Ce(G))throw new TypeError;T=G}}return T}function ht(u,y,k){var T=O.get(u);if(xe(T)){if(!k)return;T=new S,O.set(u,T)}var P=T.get(y);if(xe(P)){if(!k)return;P=new S,T.set(y,P)}return P}function zo(u,y,k){var T=ut(u,y,k);if(T)return!0;var P=_a(y);return so(P)?!1:zo(u,P,k)}function ut(u,y,k){var T=ht(y,k,!1);return xe(T)?!1:hg(T.has(u))}function to(u,y,k){var T=ut(u,y,k);if(T)return as(u,y,k);var P=_a(y);if(!so(P))return to(u,P,k)}function as(u,y,k){var T=ht(y,k,!1);if(!xe(T))return T.get(u)}function He(u,y,k,T){var P=ht(k,T,!0);P.set(u,y)}function Ue(u,y){var k=Fo(u,y),T=_a(u);if(T===null)return k;var P=Ue(T,y);if(P.length<=0)return k;if(k.length<=0)return P;for(var Le=new A,G=[],W=0,z=k;W<z.length;W++){var Y=z[W],K=Le.has(Y);K||(Le.add(Y),G.push(Y))}for(var ns=0,Hl=P;ns<Hl.length;ns++){var Y=Hl[ns],K=Le.has(Y);K||(Le.add(Y),G.push(Y))}return G}function Fo(u,y){var k=[],T=ht(u,y,!1);if(xe(T))return k;for(var P=T.keys(),Le=mg(P),G=0;;){var W=yg(Le);if(!W)return k.length=G,k;var z=bg(W);try{k[G]=z}catch(Y){try{vg(Le)}finally{throw Y}}G++}}function Bl(u){if(u===null)return 1;switch(typeof u){case"undefined":return 0;case"boolean":return 2;case"string":return 3;case"symbol":return 4;case"number":return 5;case"object":return u===null?1:6;default:return 6}}function xe(u){return u===void 0}function so(u){return u===null}function dg(u){return typeof u=="symbol"}function Ce(u){return typeof u=="object"?u!==null:typeof u=="function"}function pg(u,y){switch(Bl(u)){case 0:return u;case 1:return u;case 2:return u;case 3:return u;case 4:return u;case 5:return u}var k=y===3?"string":y===5?"number":"default",T=Nl(u,r);if(T!==void 0){var P=T.call(u,k);if(Ce(P))throw new TypeError;return P}return fg(u,k==="default"?"number":k)}function fg(u,y){if(y==="string"){var k=u.toString;if(oo(k)){var T=k.call(u);if(!Ce(T))return T}var P=u.valueOf;if(oo(P)){var T=P.call(u);if(!Ce(T))return T}}else{var P=u.valueOf;if(oo(P)){var T=P.call(u);if(!Ce(T))return T}var Le=u.toString;if(oo(Le)){var T=Le.call(u);if(!Ce(T))return T}}throw new TypeError}function hg(u){return!!u}function ug(u){return""+u}function Wt(u){var y=pg(u,3);return dg(y)?y:ug(y)}function Wl(u){return Array.isArray?Array.isArray(u):u instanceof Object?u instanceof Array:Object.prototype.toString.call(u)==="[object Array]"}function oo(u){return typeof u=="function"}function jl(u){return typeof u=="function"}function gg(u){switch(Bl(u)){case 3:return!0;case 4:return!0;default:return!1}}function Nl(u,y){var k=u[y];if(k!=null){if(!oo(k))throw new TypeError;return k}}function mg(u){var y=Nl(u,n);if(!oo(y))throw new TypeError;var k=y.call(u);if(!Ce(k))throw new TypeError;return k}function bg(u){return u.value}function yg(u){var y=u.next();return y.done?!1:y}function vg(u){var y=u.return;y&&y.call(u)}function _a(u){var y=Object.getPrototypeOf(u);if(typeof u!="function"||u===C||y!==C)return y;var k=u.prototype,T=k&&Object.getPrototypeOf(k);if(T==null||T===Object.prototype)return y;var P=T.constructor;return typeof P!="function"||P===u?y:P}function xg(){var u={},y=[],k=(function(){function G(W,z,Y){this._index=0,this._keys=W,this._values=z,this._selector=Y}return G.prototype["@@iterator"]=function(){return this},G.prototype[n]=function(){return this},G.prototype.next=function(){var W=this._index;if(W>=0&&W<this._keys.length){var z=this._selector(this._keys[W],this._values[W]);return W+1>=this._keys.length?(this._index=-1,this._keys=y,this._values=y):this._index++,{value:z,done:!1}}return{value:void 0,done:!0}},G.prototype.throw=function(W){throw this._index>=0&&(this._index=-1,this._keys=y,this._values=y),W},G.prototype.return=function(W){return this._index>=0&&(this._index=-1,this._keys=y,this._values=y),{value:W,done:!0}},G})();return(function(){function G(){this._keys=[],this._values=[],this._cacheKey=u,this._cacheIndex=-2}return Object.defineProperty(G.prototype,"size",{get:function(){return this._keys.length},enumerable:!0,configurable:!0}),G.prototype.has=function(W){return this._find(W,!1)>=0},G.prototype.get=function(W){var z=this._find(W,!1);return z>=0?this._values[z]:void 0},G.prototype.set=function(W,z){var Y=this._find(W,!0);return this._values[Y]=z,this},G.prototype.delete=function(W){var z=this._find(W,!1);if(z>=0){for(var Y=this._keys.length,K=z+1;K<Y;K++)this._keys[K-1]=this._keys[K],this._values[K-1]=this._values[K];return this._keys.length--,this._values.length--,W===this._cacheKey&&(this._cacheKey=u,this._cacheIndex=-2),!0}return!1},G.prototype.clear=function(){this._keys.length=0,this._values.length=0,this._cacheKey=u,this._cacheIndex=-2},G.prototype.keys=function(){return new k(this._keys,this._values,T)},G.prototype.values=function(){return new k(this._keys,this._values,P)},G.prototype.entries=function(){return new k(this._keys,this._values,Le)},G.prototype["@@iterator"]=function(){return this.entries()},G.prototype[n]=function(){return this.entries()},G.prototype._find=function(W,z){return this._cacheKey!==W&&(this._cacheIndex=this._keys.indexOf(this._cacheKey=W)),this._cacheIndex<0&&z&&(this._cacheIndex=this._keys.length,this._keys.push(W),this._values.push(void 0)),this._cacheIndex},G})();function T(G,W){return G}function P(G,W){return W}function Le(G,W){return[G,W]}}function _g(){return(function(){function u(){this._map=new S}return Object.defineProperty(u.prototype,"size",{get:function(){return this._map.size},enumerable:!0,configurable:!0}),u.prototype.has=function(y){return this._map.has(y)},u.prototype.add=function(y){return this._map.set(y,y),this},u.prototype.delete=function(y){return this._map.delete(y)},u.prototype.clear=function(){this._map.clear()},u.prototype.keys=function(){return this._map.keys()},u.prototype.values=function(){return this._map.values()},u.prototype.entries=function(){return this._map.entries()},u.prototype["@@iterator"]=function(){return this.keys()},u.prototype[n]=function(){return this.keys()},u})()}function wg(){var u=16,y=v.create(),k=T();return(function(){function z(){this._key=T()}return z.prototype.has=function(Y){var K=P(Y,!1);return K!==void 0?v.has(K,this._key):!1},z.prototype.get=function(Y){var K=P(Y,!1);return K!==void 0?v.get(K,this._key):void 0},z.prototype.set=function(Y,K){var ns=P(Y,!0);return ns[this._key]=K,this},z.prototype.delete=function(Y){var K=P(Y,!1);return K!==void 0?delete K[this._key]:!1},z.prototype.clear=function(){this._key=T()},z})();function T(){var z;do z="@@WeakMap@@"+W();while(v.has(y,z));return y[z]=!0,z}function P(z,Y){if(!s.call(z,k)){if(!Y)return;Object.defineProperty(z,k,{value:v.create()})}return z[k]}function Le(z,Y){for(var K=0;K<Y;++K)z[K]=Math.random()*255|0;return z}function G(z){return typeof Uint8Array=="function"?typeof crypto<"u"?crypto.getRandomValues(new Uint8Array(z)):typeof msCrypto<"u"?msCrypto.getRandomValues(new Uint8Array(z)):Le(new Uint8Array(z),z):Le(new Array(z),z)}function W(){var z=G(u);z[6]=z[6]&79|64,z[8]=z[8]&191|128;for(var Y="",K=0;K<u;++K){var ns=z[K];(K===4||K===6||K===8)&&(Y+="-"),ns<16&&(Y+="0"),Y+=ns.toString(16).toLowerCase()}return Y}}function wa(u){return u.__=void 0,delete u.__,u}})})(Sc||(Sc={}))});var Fa,$c,I,_e=c(()=>{m();D();le();Jr();Cc();Ec();I=class extends cs{constructor(){super(),d(this,Fa),this.semanticVersion="3.37.0",this.syncFirstRender=!1,this._isUsingTransitionalStyles=!1,this._dynamicStylesController=new Kr(this)}static define(){}connectedCallback(){super.connectedCallback(),this.setAttribute("gds-element",this.gdsElementName?.toString()||""),this.syncFirstRender&&g(this,Fa,$c).call(this)}disconnectedCallback(){super.disconnectedCallback(),this.dispatchEvent(new CustomEvent("gds-element-disconnected",{bubbles:!0,composed:!1}))}dispatchStandardEvent(t,s){let o={bubbles:!0,composed:!1,cancelable:!0,...s};return[this.dispatchEvent(new Event(t,o)),this.dispatchEvent(new Event(za(t),o))].every(r=>r!==!1)}dispatchCustomEvent(t,s={}){let o={bubbles:!0,composed:!1,cancelable:!0,...s};return[this.dispatchEvent(new CustomEvent(t,o)),this.dispatchEvent(new CustomEvent(za(t),o))].every(r=>r!==!1)}};Fa=new WeakSet;$c=function(){this.hasUpdated||this.performUpdate();let e=this,t=this.constructor._styleExpressionProps;if(t)for(let s of t){let o=`__sep_${s}`,r=e[o];r!==void 0&&(e[s]=r)}};I.isDefined=!1;I.styleExpressionBaseSelector=":host";i([p({type:Boolean,attribute:"sync-first-render"})],I.prototype,"syncFirstRender",2);i([se()],I.prototype,"_isUsingTransitionalStyles",2)});function Gg(e,...t){let s=Ac.get(e);return s||(s=Mc(e),s.raw=Mc(e.raw),Ac.set(e,s)),[s,...t]}function Bg(e){return(t,...s)=>{if(globalThis.GDS_DISABLE_VERSIONED_ELEMENTS)return e(t,...s);let[o,...r]=Gg(t,...s);return e(o,...r)}}function Da(e,t=!1){return qo.instance.get(e)??e+(t?Ye:"")}var Ye,qo,$,Ac,Mc,_,Ve=c(()=>{m();D();Ye="-da01a1",qo=class{static get instance(){return globalThis.__gdsElementLookupTable?.[Ye]||(globalThis.__gdsElementLookupTable={...globalThis.__gdsElementLookupTable,[Ye]:new Map}),globalThis.__gdsElementLookupTable[Ye]}},$=(e,t)=>function(s){var o;return o=class extends s{constructor(){super(...arguments),this.gdsElementName=e}static define(){if(o.isDefined)return;let n=globalThis.GDS_DISABLE_VERSIONED_ELEMENTS?e:e+Ye;customElements.get(n)||(o.isDefined=!0,qo.instance.set(e,n),customElements.define(n,o),t?.dependsOn&&t.dependsOn.forEach(l=>l.define()))}},o.isDefined=!1,o},Ac=new WeakMap;Mc=e=>e.map(t=>{for(let[s,o]of qo.instance.entries())t=t.replace(new RegExp(`(</?)${s}(?![-a-z])`,"mg"),`$1${o}`);return t});_=Bg(xt)});var J=c(()=>{Ve()});var Wg,Va,Tc=c(()=>{Wg=`/**
 * Do not edit directly, this file was auto-generated.
 */

  --gds-sys-state-hover-state-layer-opacity: 0.1;
  --gds-sys-motion-easing-ease-in: 0.64, 0, 0.78, 0;
  --gds-sys-motion-easing-ease-in-out: 0.83, 0, 0.17, 1;
  --gds-sys-motion-easing-ease-out: 0.22, 1, 0.36, 1;
  --gds-sys-motion-easing-linear: 0, 0, 1, 1;
  --gds-sys-motion-duration-fastest: 0.2s;
  --gds-sys-motion-duration-fast: 0.4s;
  --gds-sys-motion-duration-default: 0.5s;
  --gds-sys-motion-duration-slow: 1s;
  --gds-sys-motion-duration-slowest: 1.5s;
  --gds-sys-viewport-0: 0;
  --gds-sys-viewport-2xs: 320;
  --gds-sys-viewport-xs: 425;
  --gds-sys-viewport-s: 768;
  --gds-sys-viewport-m: 1024;
  --gds-sys-viewport-l: 1280;
  --gds-sys-viewport-xl: 1440;
  --gds-sys-viewport-2xl: 2560;
  --gds-sys-viewport-3xl: 3840;
  --gds-sys-viewport-4xl: 4320;
  --gds-sys-viewport-5xl: 6016;
  --gds-sys-viewport-6xl: 7680;
  --gds-sys-text-family: system-ui, -apple-system, sans-serif;
  --gds-sys-text-weight-light: 300;
  --gds-sys-text-weight-regular: 400;
  --gds-sys-text-weight-book: 450;
  --gds-sys-text-weight-medium: 500;
  --gds-sys-text-weight-bold: 700;
  --gds-sys-text-display-l: 450 4rem/4.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-display-m: 450 3rem/3.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-display-s: 450 2.25rem/2.75rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-heading-xl: 450 2rem/2.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-heading-l: 450 1.75rem/2.125rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-heading-m: 450 1.5rem/1.875rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-heading-s: 450 1.25rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-heading-xs: 450 1rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-preamble-xl: 450 1.75rem/2.25rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-preamble-l: 450 1.5rem/2rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-preamble-m: 450 1.25rem/1.75rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-preamble-s: 450 1.125rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-l-regular: 400 1.125rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-l-book: 450 1.125rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-l-medium: 500 1.125rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-m-regular: 400 1rem/1.25rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-m-book: 450 1rem/1.25rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-m-medium: 500 1rem/1.25rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-s-regular: 400 0.875rem/1.125rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-s-book: 450 0.875rem/1.125rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-s-medium: 500 0.875rem/1.125rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-xs-regular: 400 0.75rem/1rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-xs-book: 450 0.75rem/1rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-xs-medium: 500 0.75rem/1rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-2xs-regular: 400 0.625rem/0.875rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-2xs-book: 450 0.625rem/0.875rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-detail-2xs-medium: 500 0.625rem/0.875rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-l-regular: 400 1.125rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-l-regular-italic: italic 400 1.125rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-l-book: 450 1.125rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-l-medium: 500 1.125rem/1.625rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-m-regular: 400 1rem/1.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-m-regular-italic: italic 400 1rem/1.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-m-book: 450 1rem/1.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-m-medium: 500 1rem/1.5rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-s-regular: 400 0.875rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-s-regular-italic: italic 400 0.875rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-s-book: 450 0.875rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-text-body-s-medium: 500 0.875rem/1.375rem system-ui, -apple-system, sans-serif;
  --gds-sys-space-0: 0px;
  --gds-sys-space-5xs: 1px;
  --gds-sys-space-4xs: 2px;
  --gds-sys-space-3xs: 4px;
  --gds-sys-space-2xs: 6px;
  --gds-sys-space-xs: 8px;
  --gds-sys-space-s: 12px;
  --gds-sys-space-m: 16px;
  --gds-sys-space-l: 20px;
  --gds-sys-space-xl: 24px;
  --gds-sys-space-2xl: 32px;
  --gds-sys-space-3xl: 40px;
  --gds-sys-space-4xl: 48px;
  --gds-sys-space-5xl: 64px;
  --gds-sys-space-6xl: 80px;
  --gds-sys-space-7xl: 96px;
  --gds-sys-space-8xl: 112px;
  --gds-sys-space-9xl: 120px;
  --gds-sys-space-max: 999px;
  --gds-sys-radius-0: 0px;
  --gds-sys-radius-none: 0px;
  --gds-sys-radius-5xs: 1px;
  --gds-sys-radius-4xs: 2px;
  --gds-sys-radius-3xs: 4px;
  --gds-sys-radius-2xs: 6px;
  --gds-sys-radius-xs: 8px;
  --gds-sys-radius-s: 12px;
  --gds-sys-radius-m: 16px;
  --gds-sys-radius-l: 20px;
  --gds-sys-radius-xl: 24px;
  --gds-sys-radius-2xl: 32px;
  --gds-sys-radius-3xl: 40px;
  --gds-sys-radius-4xl: 48px;
  --gds-sys-radius-5xl: 64px;
  --gds-sys-radius-max: 999px;`,Va=Wg});var jg,Fs,Lc=c(()=>{jg=`/**
 * Do not edit directly, this file was auto-generated.
 */


  color-scheme: dark;
  --gds-sys-color-l1-neutral-01: #0a0b0b;
  --gds-sys-color-l1-neutral-02: #0a0b0b;
  --gds-sys-color-l1-brand-01: #003824;
  --gds-sys-color-l1-neutral-03: #ffffff;
  --gds-sys-color-l2-neutral-01: #191a1a;
  --gds-sys-color-l2-neutral-01-2: #282a29;
  --gds-sys-color-l2-neutral-02: #191a1a;
  --gds-sys-color-l2-neutral-02-2: #282a29;
  --gds-sys-color-l2-neutral-03: #313533;
  --gds-sys-color-l2-brand-01: #003824;
  --gds-sys-color-l2-brand-02: #231d10;
  --gds-sys-color-l2-positive-01: #003d26;
  --gds-sys-color-l2-negative-01: #451207;
  --gds-sys-color-l2-warning-01: #482a05;
  --gds-sys-color-l2-information-01: #1e201f;
  --gds-sys-color-l2-notice-01: #00294d;
  --gds-sys-color-l3-neutral-01: #313533;
  --gds-sys-color-l3-neutral-01-2: #3b3f3e;
  --gds-sys-color-l3-neutral-02: #313533;
  --gds-sys-color-l3-neutral-02-2: #3b3f3e;
  --gds-sys-color-l3-neutral-03: #d5d7d7;
  --gds-sys-color-l3-neutral-03-2: #c0c4c2;
  --gds-sys-color-l3-brand-01: #d5d7d7;
  --gds-sys-color-l3-brand-02: #342b18;
  --gds-sys-color-l3-brand-02-2: #453921;
  --gds-sys-color-l3-positive-01: #026436;
  --gds-sys-color-l3-positive-02: #015130;
  --gds-sys-color-l3-positive-03: #003d26;
  --gds-sys-color-l3-negative-01: #a22911;
  --gds-sys-color-l3-negative-02: #5c170a;
  --gds-sys-color-l3-negative-03: #451207;
  --gds-sys-color-l3-notice-01: #005fb3;
  --gds-sys-color-l3-notice-02: #004480;
  --gds-sys-color-l3-notice-03: #003666;
  --gds-sys-color-l3-warning-01: #f19e38;
  --gds-sys-color-l3-warning-02: #774508;
  --gds-sys-color-l3-warning-03: #5f3707;
  --gds-sys-color-l3-information-01: #d5d7d7;
  --gds-sys-color-l3-information-02: #313533;
  --gds-sys-color-l3-information-03: #595f5d;
  --gds-sys-color-l3-disabled-01: #595f5d;
  --gds-sys-color-l3-disabled-02: #595f5d;
  --gds-sys-color-l3-disabled-03: #818886;
  --gds-sys-color-border-neutral-01: #a0a6a4;
  --gds-sys-color-border-neutral-02: #454a48;
  --gds-sys-color-border-neutral-03: #282a29;
  --gds-sys-color-border-neutral-04: #f7f8f7;
  --gds-sys-color-border-neutral-05: #ffffff;
  --gds-sys-color-border-information-01: #636967;
  --gds-sys-color-border-information-02: rgba(99, 105, 103, 0.4);
  --gds-sys-color-border-positive-01: #8ae58d;
  --gds-sys-color-border-positive-02: rgba(138, 229, 141, 0.4);
  --gds-sys-color-border-negative-01: #f08975;
  --gds-sys-color-border-negative-02: rgba(240, 137, 117, 0.4);
  --gds-sys-color-border-warning-01: #f5b970;
  --gds-sys-color-border-warning-02: rgba(245, 185, 112, 0.4);
  --gds-sys-color-border-notice-01: #66b8ff;
  --gds-sys-color-border-notice-02: rgba(102, 184, 255, 0.4);
  --gds-sys-color-content-neutral-01: #f7f8f7;
  --gds-sys-color-content-neutral-02: #abb0ae;
  --gds-sys-color-content-neutral-03: #0a0b0b;
  --gds-sys-color-content-neutral-04: #595f5d;
  --gds-sys-color-content-neutral-05: #f7f8f7;
  --gds-sys-color-content-brand-01: #003824;
  --gds-sys-color-content-brand-02: #d6c7a8;
  --gds-sys-color-content-positive-01: #8ae58d;
  --gds-sys-color-content-positive-02: #027839;
  --gds-sys-color-content-positive-03: #8ae58d;
  --gds-sys-color-content-negative-01: #f08975;
  --gds-sys-color-content-negative-02: #f5b0a3;
  --gds-sys-color-content-warning-01: #f5b970;
  --gds-sys-color-content-warning-02: #fce8cf;
  --gds-sys-color-content-notice-01: #66b8ff;
  --gds-sys-color-content-notice-02: #99cfff;
  --gds-sys-color-content-disabled-01: #cacecc;
  --gds-sys-color-content-disabled-02: #cacecc;
  --gds-sys-color-state-neutral-01: #000000 20%;
  --gds-sys-color-state-neutral-02: #000000 35%;
  --gds-sys-color-state-neutral-03: #ffffff 20%;
  --gds-sys-color-state-neutral-04: #ffffff 30%;
  --gds-sys-color-state-neutral-05: #ffffff 12%;
  --gds-sys-color-state-neutral-06: #ffffff 25%;
  --gds-sys-color-state-brand-01: #000000 20%;
  --gds-sys-color-state-brand-02: #000000 30%;
  --gds-sys-color-state-brand-03: #003824 30%;
  --gds-sys-color-state-brand-04: #003824 70%;
  --gds-sys-color-state-brand-05: #003824 50%;
  --gds-sys-color-state-brand-06: #003824 90%;
  --gds-sys-color-state-brand-02-2: #d6c7a8 12%;
  --gds-sys-color-state-brand-02-3: #d6c7a8 18%;
  --gds-sys-color-state-positive-01: #000000 12%;
  --gds-sys-color-state-positive-02: #000000 23%;
  --gds-sys-color-state-positive-03: #ffffff 8%;
  --gds-sys-color-state-positive-04: #ffffff 14%;
  --gds-sys-color-state-positive-05: #027839 30%;
  --gds-sys-color-state-positive-06: #027839 50%;
  --gds-sys-color-state-negative-01: #000000 15%;
  --gds-sys-color-state-negative-02: #000000 30%;
  --gds-sys-color-state-negative-03: #ffffff 8%;
  --gds-sys-color-state-negative-04: #ffffff 14%;
  --gds-sys-color-state-negative-05: #b92f13 30%;
  --gds-sys-color-state-negative-06: #b92f13 45%;
  --gds-sys-color-state-notice-01: #000000 12%;
  --gds-sys-color-state-notice-02: #000000 20%;
  --gds-sys-color-state-notice-03: #ffffff 6%;
  --gds-sys-color-state-notice-04: #ffffff 10%;
  --gds-sys-color-state-notice-05: #005fb3 40%;
  --gds-sys-color-state-notice-06: #005fb3 60%;
  --gds-sys-color-state-warning-01: #000000 6%;
  --gds-sys-color-state-warning-02: #000000 14%;
  --gds-sys-color-state-warning-03: #ffffff 8%;
  --gds-sys-color-state-warning-04: #ffffff 14%;
  --gds-sys-color-state-warning-05: #f19e38 12%;
  --gds-sys-color-state-warning-06: #f19e38 20%;`,Fs=jg});var Ng,ao,Rc=c(()=>{Ng=`/**
 * Do not edit directly, this file was auto-generated.
 */


  color-scheme: light;
  --gds-sys-color-l1-neutral-01: #ffffff;
  --gds-sys-color-l1-neutral-02: #f4f5f5;
  --gds-sys-color-l1-brand-01: #003824;
  --gds-sys-color-l1-neutral-03: #0a0b0b;
  --gds-sys-color-l2-neutral-01: #f7f8f7;
  --gds-sys-color-l2-neutral-01-2: #ffffff;
  --gds-sys-color-l2-neutral-02: #ffffff;
  --gds-sys-color-l2-neutral-02-2: #f7f8f7;
  --gds-sys-color-l2-neutral-03: #0a0b0b;
  --gds-sys-color-l2-brand-01: #003824;
  --gds-sys-color-l2-brand-02: #f8f6f1;
  --gds-sys-color-l2-positive-01: #f1f9f1;
  --gds-sys-color-l2-negative-01: #fef7f6;
  --gds-sys-color-l2-warning-01: #fef8f1;
  --gds-sys-color-l2-information-01: #f7f8f7;
  --gds-sys-color-l2-notice-01: #f5faff;
  --gds-sys-color-l3-neutral-01: #ffffff;
  --gds-sys-color-l3-neutral-01-2: #eff0f0;
  --gds-sys-color-l3-neutral-02: #eaebeb;
  --gds-sys-color-l3-neutral-02-2: #ffffff;
  --gds-sys-color-l3-neutral-03: #0a0b0b;
  --gds-sys-color-l3-neutral-03-2: #282a29;
  --gds-sys-color-l3-brand-01: #003824;
  --gds-sys-color-l3-brand-02: #efe9dc;
  --gds-sys-color-l3-brand-02-2: #e7ddcb;
  --gds-sys-color-l3-positive-01: #027839;
  --gds-sys-color-l3-positive-02: #dcefdc;
  --gds-sys-color-l3-positive-03: #cceacc;
  --gds-sys-color-l3-negative-01: #b92f13;
  --gds-sys-color-l3-negative-02: #fdebe8;
  --gds-sys-color-l3-negative-03: #fad8d1;
  --gds-sys-color-l3-notice-01: #005fb3;
  --gds-sys-color-l3-notice-02: #e6f3ff;
  --gds-sys-color-l3-notice-03: #cce7ff;
  --gds-sys-color-l3-warning-01: #8f530a;
  --gds-sys-color-l3-warning-02: #fce8cf;
  --gds-sys-color-l3-warning-03: #fadcb7;
  --gds-sys-color-l3-information-01: #0a0b0b;
  --gds-sys-color-l3-information-02: #eaebeb;
  --gds-sys-color-l3-information-03: #dfe1e1;
  --gds-sys-color-l3-disabled-01: #eff0f0;
  --gds-sys-color-l3-disabled-02: #a0a6a4;
  --gds-sys-color-l3-disabled-03: #eff0f0;
  --gds-sys-color-border-neutral-01: #777e7c;
  --gds-sys-color-border-neutral-02: #dfe1e1;
  --gds-sys-color-border-neutral-03: #eff0f0;
  --gds-sys-color-border-neutral-04: #0a0b0b;
  --gds-sys-color-border-neutral-05: #ffffff;
  --gds-sys-color-border-information-01: #0a0b0b;
  --gds-sys-color-border-information-02: rgba(10, 11, 11, 0.4);
  --gds-sys-color-border-positive-01: #027839;
  --gds-sys-color-border-positive-02: rgba(2, 120, 57, 0.4);
  --gds-sys-color-border-negative-01: #b92f13;
  --gds-sys-color-border-negative-02: rgba(185, 47, 19, 0.4);
  --gds-sys-color-border-warning-01: #8f530a;
  --gds-sys-color-border-warning-02: rgba(143, 83, 10, 0.4);
  --gds-sys-color-border-notice-01: #005fb3;
  --gds-sys-color-border-notice-02: rgba(0, 95, 179, 0.4);
  --gds-sys-color-content-neutral-01: #0a0b0b;
  --gds-sys-color-content-neutral-02: #636967;
  --gds-sys-color-content-neutral-03: #ffffff;
  --gds-sys-color-content-neutral-04: #a0a6a4;
  --gds-sys-color-content-neutral-05: #ffffff;
  --gds-sys-color-content-brand-01: #003824;
  --gds-sys-color-content-brand-02: #685631;
  --gds-sys-color-content-positive-01: #027839;
  --gds-sys-color-content-positive-02: #eaf6ea;
  --gds-sys-color-content-positive-03: #026436;
  --gds-sys-color-content-negative-01: #b92f13;
  --gds-sys-color-content-negative-02: #fdebe8;
  --gds-sys-color-content-warning-01: #8f530a;
  --gds-sys-color-content-warning-02: #fce8cf;
  --gds-sys-color-content-notice-01: #005fb3;
  --gds-sys-color-content-notice-02: #e6f3ff;
  --gds-sys-color-content-disabled-01: #a0a6a4;
  --gds-sys-color-content-disabled-02: #f7f8f7;
  --gds-sys-color-state-neutral-01: #ffffff 20%;
  --gds-sys-color-state-neutral-02: #ffffff 35%;
  --gds-sys-color-state-neutral-03: #000000 6%;
  --gds-sys-color-state-neutral-04: #000000 14%;
  --gds-sys-color-state-neutral-05: #000000 6%;
  --gds-sys-color-state-neutral-06: #000000 14%;
  --gds-sys-color-state-brand-01: #ffffff 20%;
  --gds-sys-color-state-brand-02: #ffffff 35%;
  --gds-sys-color-state-brand-03: #003824 6%;
  --gds-sys-color-state-brand-04: #003824 14%;
  --gds-sys-color-state-brand-05: #003824 6%;
  --gds-sys-color-state-brand-06: #003824 14%;
  --gds-sys-color-state-brand-02-2: #685631 4%;
  --gds-sys-color-state-brand-02-3: #685631 10%;
  --gds-sys-color-state-positive-01: #ffffff 12%;
  --gds-sys-color-state-positive-02: #ffffff 23%;
  --gds-sys-color-state-positive-03: #027839 8%;
  --gds-sys-color-state-positive-04: #027839 16%;
  --gds-sys-color-state-positive-05: #027839 8%;
  --gds-sys-color-state-positive-06: #027839 16%;
  --gds-sys-color-state-negative-01: #ffffff 8%;
  --gds-sys-color-state-negative-02: #ffffff 16%;
  --gds-sys-color-state-negative-03: #b92f13 8%;
  --gds-sys-color-state-negative-04: #b92f13 16%;
  --gds-sys-color-state-negative-05: #b92f13 8%;
  --gds-sys-color-state-negative-06: #b92f13 16%;
  --gds-sys-color-state-notice-01: #ffffff 20%;
  --gds-sys-color-state-notice-02: #ffffff 35%;
  --gds-sys-color-state-notice-03: #005fb3 8%;
  --gds-sys-color-state-notice-04: #005fb3 16%;
  --gds-sys-color-state-notice-05: #005fb3 8%;
  --gds-sys-color-state-notice-06: #005fb3 16%;
  --gds-sys-color-state-warning-01: #ffffff 20%;
  --gds-sys-color-state-warning-02: #ffffff 35%;
  --gds-sys-color-state-warning-03: #8f530a 8%;
  --gds-sys-color-state-warning-04: #8f530a 16%;
  --gds-sys-color-state-warning-05: #8f530a 8%;
  --gds-sys-color-state-warning-06: #8f530a 16%;`,ao=Ng});var Hg,Ia,Pc=c(()=>{Hg=`/**
 * Do not edit directly, this file was auto-generated.
 */

  --gds-sys-shadow-xs-01: 0px 1px 2px 0px rgba(10, 11, 10, 0.05);
  --gds-sys-shadow-xs-02: 0px 0px 0px 0px transparent;
  --gds-sys-shadow-s-01: 0px 1px 2px 0px rgba(10, 11, 10, 0.10);
  --gds-sys-shadow-s-02: 0px 1px 3px 0px rgba(10, 11, 10, 0.06);
  --gds-sys-shadow-m-01: 0px 2px 4px -2px rgba(10, 11, 10, 0.10);
  --gds-sys-shadow-m-02: 0px 4px 8px -2px rgba(10, 11, 10, 0.06);
  --gds-sys-shadow-l-01: 0px 4px 6px -2px rgba(10, 11, 10, 0.08);
  --gds-sys-shadow-l-02: 0px 12px 16px -4px rgba(10, 11, 10, 0.03);
  --gds-sys-shadow-xl-01: 0px 20px 24px -4px rgba(10, 11, 10, 0.08);
  --gds-sys-shadow-xl-02: 0px 0px 0px 0px rgba(10, 11, 10, 0.08);
  --gds-sys-shadow-2xl-01: 0px 24px 48px -12px rgba(10, 11, 10, 0.18);
  --gds-sys-shadow-2xl-02: 0px 0px 0px 0px transparent;`,Ia=Hg});var Zt,Oc,Zo=c(()=>{m();Zt=typeof process<"u"&&typeof process.versions?.node=="string",Oc=/iPad|iPhone|iPod/.test(Zt?"":navigator.userAgent)});function Ug(){return Zt?[]:[...document.adoptedStyleSheets]}var Qr,Ds,no,ei,Xo,zc,Fc,Dc,qg,ti,Ga=c(()=>{m();J();Jr();Zo();qg=class Vc{constructor(){d(this,Xo),d(this,Qr,!Uo()),d(this,Ds,new Map),d(this,no,new Map),d(this,ei,Ug())}static get instance(){return globalThis.__gdsGlobalStylesRegistryScoped?.[Ye]||(globalThis.__gdsGlobalStylesRegistryScoped={...globalThis.__gdsGlobalStylesRegistryScoped,[Ye]:new Vc}),globalThis.__gdsGlobalStylesRegistryScoped[Ye]}injectGlobalStyles(t,s){if(a(this,Qr)){let o=Array.isArray(s)?s.map(r=>r.toString()).join(""):s.toString();g(this,Xo,zc).call(this,t,o)}else s.styleSheet&&g(this,Xo,Fc).call(this,t,s.styleSheet)}clearGlobalStyles(t){if(a(this,Qr)){let s=a(this,no).get(t);s&&s.parentNode&&(s.parentNode.removeChild(s),a(this,no).delete(t))}else g(this,Xo,Dc).call(this,t)}};Qr=new WeakMap;Ds=new WeakMap;no=new WeakMap;ei=new WeakMap;Xo=new WeakSet;zc=function(e,t){if(Zt)return;let s=a(this,no).get(e);s||(s=document.createElement("style"),a(this,no).set(e,s)),s.textContent=t,document.head.appendChild(s)};Fc=function(e,t){Zt||(a(this,Ds).set(e,t),document.adoptedStyleSheets=[...a(this,ei),...Array.from(a(this,Ds).values())])};Dc=function(e){a(this,Ds).has(e)&&(a(this,Ds).delete(e),document.adoptedStyleSheets=[...a(this,ei),...Array.from(a(this,Ds).values())])};ti=qg});var N,we=c(()=>{m();D();Tc();Lc();Rc();Pc();Ga();N=[L`
    :host {
      ${fe(Va)}
      ${fe(Ia)}
    }
  `];ti.instance.injectGlobalStyles("root-tokens",L`
    :root {
      ${fe(Va)}
      ${fe(Ia)}
    }
    :root:not([gds-theme]),
    :root[gds-theme='light'] {
      ${fe(ao)}
    }
    :root[gds-theme='dark'] {
      ${fe(Fs)}
    }
    @media (prefers-color-scheme: dark) {
    :root[gds-theme='auto'] {
        ${fe(Fs)}
    }
      }
    @media (prefers-color-scheme: light) {
    :root[gds-theme='auto'] {
        ${fe(ao)}
    }
      }
  `)});var Ic,Gc=c(()=>{m();D();Ic=L`
  .rbcb {
    --_toggle-size: var(--gds-sys-space-m);
    --_toggle-radius: var(--gds-sys-space-3xs);
    --_perimeter-radius: var(--gds-sys-space-xs);
    --_toggle-border-width-checked: var(--gds-sys-space-s);
    --_perimeter-bg-mix: color-mix(
      in srgb,
      var(--gds-sys-color-l3-neutral-02),
      var(--gds-sys-color-state-neutral-03)
    );
    --_perimeter-bg-mix-active: color-mix(
      in srgb,
      var(--gds-sys-color-l3-neutral-02),
      var(--gds-sys-color-state-neutral-04)
    );
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: var(--_toggle-size);
    height: var(--_toggle-size);
    cursor: pointer;
    user-select: none;
  }

  .rbcb-wrapper .rbcb {
    margin-block-start: 0;
  }

  .rbcb--radio {
    --_toggle-radius: var(--gds-sys-space-max);
    --_perimeter-radius: var(--gds-sys-space-max);
    --_toggle-border-width-checked: var(--gds-sys-space-3xs);
  }

  .rbcb__toggle {
    width: var(--_toggle-size);
    height: var(--_toggle-size);
    border-radius: var(--_toggle-radius);
    box-shadow: inset 0 0 0 var(--gds-sys-space-5xs)
      var(--gds-sys-color-border-neutral-01);
    background-color: var(--gds-sys-color-l1-neutral-01);
    box-sizing: border-box;
    transition-property: box-shadow, background-color;
    transition-duration: var(--gds-sys-motion-duration-fastest);
    transition-timing-function: var(--gds-sys-motion-easing-linear);
    will-change: box-shadow;
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
  }

  .rbcb__icon {
    line-height: 10px;
    grid-area: 1 / 1;
    transition-property: scale, opacity;
    transition-duration: 150ms;
    transition-timing-function: var(--gds-sys-motion-easing-linear);
    will-change: scale, opacity;
    scale: 0.6;
    opacity: 0;
    color: var(--gds-sys-color-content-neutral-03);
  }

  .rbcb__icon--visible {
    scale: 1;
    opacity: 1;
  }

  .rbcb__perimeter {
    display: flex;
    box-sizing: border-box;
    backface-visibility: hidden;
    transition-property: background-color, scale, outline-color;
    transition-duration: var(--gds-sys-motion-duration-fastest);
    transition-timing-function: var(--gds-sys-motion-easing-linear);
    outline-style: solid;
    outline-offset: calc(-1 * var(--gds-sys-space-4xs));
    outline-width: 0;
    outline-color: var(--gds-sys-color-content-neutral-01);
    border-radius: var(--_perimeter-radius);
    min-width: var(--_perimeter-size, var(--gds-sys-space-2xl));
    min-height: var(--_perimeter-size, var(--gds-sys-space-2xl));
    position: absolute;
    left: calc(1 - calc((var(--_perimeter-size) - var(--_toggle-size)) / 2));
    top: calc(1 - calc((var(--_perimeter-size) - var(--_toggle-size)) / 2));
    scale: 0.8;
  }

  /**
   * Modifiers
   */

  .--checked .rbcb__toggle {
    box-shadow: inset 0 0 0 var(--_toggle-border-width-checked)
      var(--gds-sys-color-l3-neutral-03);
  }

  .--indeterminate .rbcb__toggle {
    box-shadow: inset 0 0 0 var(--_toggle-border-width-checked)
      var(--gds-sys-color-l3-neutral-03);
  }

  .rbcb--radio.--invalid.--indeterminate .rbcb__toggle {
    box-shadow: inset 0 0 0 var(--_toggle-border-width-checked)
      var(--gds-sys-color-border-negative-01);
  }

  .--disabled {
    cursor: default;
  }

  .--disabled .rbcb__toggle {
    box-shadow: none;
    background-color: var(--gds-sys-color-l3-disabled-02);
  }

  .--readonly .rbcb__toggle {
    box-shadow: none;
    background-color: var(--gds-sys-color-l3-disabled-02);
  }

  .--readonly .rbcb__icon {
    /* content-disabled-02 is the readable pairing for an l3-disabled-02 fill */
    color: var(--gds-sys-color-content-disabled-02);
  }

  .rbcb--radio.--readonly.--checked .rbcb__toggle {
    /* Radio is the exception: only the checked ring swaps to a neutral fill with a gray ring; unchecked stays the same gray fill as checkbox/switch */
    background-color: var(--gds-sys-color-l1-neutral-01);
    box-shadow: inset 0 0 0 var(--_toggle-border-width-checked)
      var(--gds-sys-color-l3-disabled-02);
  }

  .--invalid .rbcb__toggle {
    background-color: var(--gds-sys-color-l3-negative-02);
    box-shadow: inset 0 0 0 var(--gds-sys-space-5xs)
      var(--gds-sys-color-border-negative-01);
  }

  .rbcb--radio.--invalid.--checked .rbcb__toggle {
    box-shadow: inset 0 0 0 var(--_toggle-border-width-checked)
      var(--gds-sys-color-l3-negative-01);
  }

  .--invalid .rbcb__perimeter {
    outline-color: var(--gds-sys-color-border-negative-01);
    --_perimeter-bg-mix: color-mix(
      in srgb,
      var(--gds-sys-color-l3-negative-02),
      var(--gds-sys-color-state-negative-03)
    );
    --_perimeter-bg-mix-active: color-mix(
      in srgb,
      var(--gds-sys-color-l3-negative-02),
      var(--gds-sys-color-state-negative-04)
    );
  }

  .--invalid .rbcb__icon {
    color: var(--gds-sys-color-content-negative-01);
  }

  /* Visually hidden checkbox   */
  .visually-hidden-checkbox {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }

  .rbcb-wrapper {
    position: relative;
  }

  /*
   * When using the checkbox in a listbox, we need to remove the outline
   * from the checkbox since it exsist on the list item
   */
  :host([gds-element='gds-option']) .rbcb__perimeter {
    outline: none;
  }

  :host([gds-element='gds-radio']:focus-visible)
    .rbcb:not(.--disabled)
    .rbcb__perimeter,
  :host([gds-element='gds-checkbox']):has(
      .visually-hidden-checkbox:focus-visible
    )
    .rbcb__perimeter,
  .rbcb-wrapper:has(.visually-hidden-checkbox:focus-visible) .rbcb__perimeter,
  :host([readonly]:focus-within) .rbcb:not(.--disabled) .rbcb__perimeter {
    outline-width: var(--gds-sys-space-4xs);
    scale: 1;
  }

  @media (hover: hover) {
    :host([gds-element='gds-checkbox']:hover)
      .rbcb:not(.--disabled)
      .rbcb__perimeter,
    :host([gds-element='gds-option']:hover)
      .rbcb:not(.--disabled)
      .rbcb__perimeter,
    :host([gds-element='gds-radio']:hover)
      .rbcb:not(.--disabled)
      .rbcb__perimeter,
    .rbcb:hover:not(.--disabled) .rbcb__perimeter {
      background-color: var(--_perimeter-bg-mix);
      scale: 1;
    }
  }

  :host([gds-element='gds-checkbox']:active)
    .rbcb:not(.--disabled)
    .rbcb__perimeter,
  :host([gds-element='gds-radio']:active)
    .rbcb:not(.--disabled)
    .rbcb__perimeter,
  .rbcb:active:not(.--disabled) .rbcb__perimeter {
    background-color: var(--_perimeter-bg-mix-active);
    scale: 0.9;
  }

  @media (prefers-reduced-motion: reduce) {
    .rbcb__toggle,
    .rbcb__icon {
      transition: none;
    }
  }
`});var Yo,si,oi,Ba,ri,Wa,Zg,qe,Wc=c(()=>{m();D();Jr();Ve();Zg=class Bc{constructor(){d(this,ri),d(this,Yo,new Map),d(this,si,new Map),d(this,oi,new Map),d(this,Ba,!Uo())}static get instance(){return globalThis.__gdsTransitionalStyles?.[Ye]||(globalThis.__gdsTransitionalStyles={...globalThis.__gdsTransitionalStyles,[Ye]:new Bc}),globalThis.__gdsTransitionalStyles[Ye]}apply(t,s){if(!t.shadowRoot)return;let o=a(this,Yo).get(s);o&&(a(this,si).set(s,t),this.applyToElement(s,o))}applyScoped(t,s,o){if(!t.shadowRoot)return;let r=a(this,Yo).get(s);r&&(a(this,oi).set(s,{element:t,injectKey:o}),this.applyScopedToElement(s,r))}applyScopedToElement(t,s){let o=a(this,oi).get(t);if(!o||!o.element.shadowRoot)return;let{element:r,injectKey:n}=o;g(this,ri,Wa).call(this,r,()=>r._dynamicStylesController.inject(n,fe(s)),()=>r._dynamicStylesController.clear(n))}applyToElement(t,s){let o=a(this,si).get(t);!o||!o.shadowRoot||g(this,ri,Wa).call(this,o,()=>{o._dynamicStylesController.clearInitial(),o._dynamicStylesController.inject("t-styles",fe(s)),o._isUsingTransitionalStyles=!0},()=>{o._isUsingTransitionalStyles=!1,o._dynamicStylesController.clear("t-styles"),o._dynamicStylesController.restoreInitial()})}register(t,s){let o=s;a(this,Ba)&&(o=`@layer reset {
        *:not(style, [gds-element]) {
          all: revert;
        }
      }
      ${s}`),a(this,Yo).set(t,o),this.applyToElement(t,o),this.applyScopedToElement(t,o)}};Yo=new WeakMap;si=new WeakMap;oi=new WeakMap;Ba=new WeakMap;ri=new WeakSet;Wa=function(e,t,s){let o="[gds-element=gds-theme]",r=e.getRootNode(),n=e.closest(o);for(;n===null&&r!==document;)n=r.host?.closest(o),r=r.host?.getRootNode();if(n){let l=n,h=()=>{l.designVersion==="2023"?s():t()};if(l.addEventListener("gds-design-version-changed",h),e.addEventListener("gds-element-disconnected",()=>l.removeEventListener("gds-design-version-changed",h)),l.designVersion==="2023"){s();return}}t()};qe=Zg});var fs=c(()=>{Wc()});function Q(e,t){let s={waitUntilFirstUpdate:!1,...t};return(o,r,n)=>{let{update:l}=o,h=Array.isArray(e)?e:[e];o.update=function(f){h.forEach(v=>{let C=v;if(f.has(C)){let b=f.get(C),S=this[C];b!==S&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&n.value?.call(this,b,S)}}),l.call(this,f)}}}var hs=c(()=>{m()});function ii(e={attributes:!0,childList:!0,subtree:!1,characterData:!0}){return(t,s,o)=>{let r=new WeakMap,n=t.connectedCallback,l=t.disconnectedCallback;t.connectedCallback=function(){n?.call(this);let h=(v,C)=>{o.value?.call(this)},f=new MutationObserver(h);f.observe(this,e),r.set(this,f)},t.disconnectedCallback=function(){l?.call(this),r.get(this)?.disconnect(),r.delete(this)}}}var ja=c(()=>{m()});function jc(e){return(t,s,o)=>{if(Zt)return;let r=window.matchMedia(e),n=t.connectedCallback,l=t.disconnectedCallback;t.connectedCallback=function(){n?.call(this);let h=f=>{o.value?.call(this,f.matches)};r.addEventListener("change",h),this.disconnectedCallback=function(){l?.call(this),r.removeEventListener("change",h)},o.value?.call(this,r.matches)}}}var Nc=c(()=>{m();Zo()});var Vs=c(()=>{hs();ja();Nc()});function Na(e){return e==="light"||e==="dark"||e==="auto"}var lo,ni,gt,Ha,Hc,Ua,Uc,ai,kt,qc=c(()=>{m();D();le();_e();J();we();fs();Vs();kt=class extends I{constructor(){super(...arguments),d(this,gt),this.colorScheme="inherit",this.effectiveColorScheme="light",this.designVersion="2023",d(this,lo,null),d(this,ni,e=>{e.target===a(this,lo)&&g(this,gt,Ha).call(this)})}connectedCallback(){super.connectedCallback(),qe.instance.apply(this,"gds-theme"),this._dynamicStylesController.inject("dark",fe(`:host {${Fs}}`))}disconnectedCallback(){super.disconnectedCallback(),g(this,gt,Ua).call(this)}render(){return _`<slot></slot>`}_onColorSchemeChange(){g(this,gt,Ha).call(this)}_onDesignVersionChange(){this.dispatchCustomEvent("gds-design-version-changed",{detail:{designVersion:this.designVersion}})}};lo=new WeakMap;ni=new WeakMap;gt=new WeakSet;Ha=function(){if(g(this,gt,Ua).call(this),this.colorScheme!=="inherit"){g(this,gt,ai).call(this,this.colorScheme);return}let e=g(this,gt,Uc).call(this);if(!e){g(this,gt,ai).call(this,"light");return}w(this,lo,e),e.addEventListener("gds-color-scheme-changed",a(this,ni)),g(this,gt,ai).call(this,g(this,gt,Hc).call(this,e))};Hc=function(e){let t=e;if(Na(t.effectiveColorScheme))return t.effectiveColorScheme;if(Na(t.colorScheme))return t.colorScheme;let s=e.getAttribute("effective-color-scheme")??e.getAttribute("color-scheme");return Na(s)?s:"light"};Ua=function(){a(this,lo)?.removeEventListener("gds-color-scheme-changed",a(this,ni)),w(this,lo,null)};Uc=function(){let e="[gds-element=gds-theme]",t=this.parentElement?.closest(e)??null,s=this.getRootNode();for(;!t&&s instanceof ShadowRoot;)t=s.host.closest(e),s=s.host.getRootNode();return t};ai=function(e){switch(e){case"dark":this._dynamicStylesController.inject("color-scheme",fe(`:host { ${Fs}}`));break;case"light":default:this._dynamicStylesController.inject("color-scheme",fe(`:host { ${ao}}`));break;case"auto":this._dynamicStylesController.inject("color-scheme",fe(`:host { ${ao}} @media (prefers-color-scheme: dark) { :host { ${Fs} } }`));break}this.effectiveColorScheme=e,this.dispatchCustomEvent("gds-color-scheme-changed",{detail:{colorScheme:e}})};kt.styles=[N,L`
      :host {
        display: contents;
        color: var(--gds-sys-color-content-neutral-01);
        font-family: var(--gds-sys-text-family);
      }
    `];i([p({reflect:!0,attribute:"color-scheme"})],kt.prototype,"colorScheme",2);i([p({reflect:!0,attribute:"effective-color-scheme"})],kt.prototype,"effectiveColorScheme",2);i([p({reflect:!0,attribute:"design-version"})],kt.prototype,"designVersion",2);i([Q("colorScheme")],kt.prototype,"_onColorSchemeChange",1);i([Q("designVersion")],kt.prototype,"_onDesignVersionChange",1);kt=i([$("gds-theme")],kt)});var Zc=c(()=>{m();qc();kt.define()});var Xc=c(()=>{Zc()});var Ie,mt,tt,us=c(()=>{Ie={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},mt=e=>(...t)=>({_$litDirective$:e,values:t}),tt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,s,o){this._$Ct=t,this._$AM=s,this._$Ci=o}_$AS(t,s){return this.update(t,s)}update(t,s){return this.render(...s)}}});var ce,Yc=c(()=>{et();us();ce=mt(class extends tt{constructor(e){if(super(e),e.type!==Ie.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let s=e.element.classList;for(let o of this.st)o in t||(s.remove(o),this.st.delete(o));for(let o in t){let r=!!t[o];r===this.st.has(o)||this.nt?.has(o)||(r?(s.add(o),this.st.add(o)):(s.remove(o),this.st.delete(o)))}return Re}})});var Xt=c(()=>{Yc()});var q,Kc=c(()=>{et();q=e=>e??R});var Is=c(()=>{Kc()});function X(e,t,s){return e?t(e):s?.(e)}var Jc=c(()=>{});var Ct=c(()=>{Jc()});var qa,Xg,Ko,Za,Qc,Xa,co,ey,ty,ed=c(()=>{et();qa=Symbol.for(""),Xg=e=>{if(e?.r===qa)return e?._$litStatic$},Ko=e=>({_$litStatic$:e,r:qa}),Za=(e,...t)=>({_$litStatic$:t.reduce((s,o,r)=>s+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[r+1],e[0]),r:qa}),Qc=new Map,Xa=e=>(t,...s)=>{let o=s.length,r,n,l=[],h=[],f,v=0,C=!1;for(;v<o;){for(f=t[v];v<o&&(n=s[v],(r=Xg(n))!==void 0);)f+=r+t[++v],C=!0;v!==o&&h.push(n),l.push(f),v++}if(v===o&&l.push(t[o]),C){let b=l.join("$$lit$$");(t=Qc.get(b))===void 0&&(l.raw=l,Qc.set(b,t=l)),s=h}return e(t,...s)},co=Xa(xt),ey=Xa(ac),ty=Xa(nc)});var li=c(()=>{ed()});var Yg,td,sd=c(()=>{m();D();Yg=L`
  :host {
    --gds-ripple-motion-name: ripple;
    --gds-ripple-motion: var(--gds-ripple-motion-name) 1.25s
      cubic-bezier(0.16, 1, 0.3, 1) 0s 1 normal none running;
    border-radius: var(--gds-sys-space-max);
    contain: strict;
    display: grid;
    place-content: center;
    height: 100%;
    inset: 0;
    overflow: hidden;
    position: absolute;
    width: 100%;
  }

  div {
    background-color: currentColor;
    border-radius: var(--gds-sys-space-max);
    display: flex;
    height: 100%;
    left: calc((-50% + var(--gds-ripple-left)) / 4);
    opacity: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
    will-change: transform;
  }

  div.gds-ripple-effect {
    animation: var(--gds-ripple-motion);
  }

  @keyframes ripple {
    from {
      opacity: 0.2;
      transform: scale(0.6, 1);
    }

    to {
      opacity: 0;
      transform: scale(1.25);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :host {
      --gds-ripple-motion-name: none !important;
    }
  }
`,td=Yg});var po,od=c(()=>{m();D();le();_e();J();we();sd();po=class extends I{constructor(){super(...arguments),this.onmousedown=e=>{this.triggerRipple(e.clientX,e.clientY)}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","presentation")}render(){return xt`<div></div>`}triggerRipple(e,t){let s=this._rippleEl,o=this.getBoundingClientRect(),r=e!==void 0?e-o.left:o.width/2,n=t!==void 0?t-o.top:o.height/2;s&&(s.classList.remove("gds-ripple-effect"),this.style.setProperty("--gds-ripple-top",`${n}px`),this.style.setProperty("--gds-ripple-left",`${r}px`),setTimeout(()=>{s.classList.add("gds-ripple-effect")},20))}};po.styles=[N,td];i([ee("div")],po.prototype,"_rippleEl",2);po=i([$("gds-ripple")],po)});var rd,id=c(()=>{m();rd=["label"]});function nd(e,t){if(!Object.prototype.hasOwnProperty.call(e,fo)){let r=Object.getPrototypeOf(e)?.[fo];e[fo]=new Map(r)}for(let[r,n]of Object.entries(t))e[fo].set(r,n);if(e[ad])return;e[ad]=!0;let s=Object.getPrototypeOf(e);Object.defineProperty(e,"observedAttributes",{get(){let r=[],n=s;for(;n;){let f=Object.getOwnPropertyDescriptor(n,"observedAttributes");if(f?.get){r=f.get.call(this);break}n=Object.getPrototypeOf(n)}let l=this[fo],h=Array.from(l?.keys()??[]);return[...r,...h]},configurable:!0,enumerable:!0});let o=Object.getPrototypeOf(e.prototype);Object.defineProperty(e.prototype,"attributeChangedCallback",{value:function(r,n,l){let h=this.constructor[fo]?.get(r);if(h){h(this,n,l);return}o.attributeChangedCallback?.call(this,r,n,l)},configurable:!0,writable:!0})}var fo,ad,ld=c(()=>{m();fo=Symbol("observeAttrHandlers"),ad=Symbol("observeAttrPatched")});function Jo(e){let t=e==="activeDescendant",s=e.toLowerCase(),o=t?"Element":"Elements",r=`aria${e.charAt(0).toUpperCase()}${e.slice(1)}${o}`;return{ariaAttr:`aria-${s}`,gdsAriaAttr:`gds-aria-${s}`,property:r,type:t?"single":"list"}}function Kg(e,t){return e.getRootNode().getElementById?.(t)??e.ownerDocument.getElementById(t)}function Ya(e,t,s,o="list"){let r=e;if(s===null){r[t]=null;return}if(o==="single"){r[t]=Array.isArray(s)?s[0]??null:s;return}let n=r[t],l=n===null?[]:Array.isArray(n)?n:[n],h=Array.isArray(s)?s:[s],f=Array.from(new Set([...l,...h]));r[t]=f.length>0?f:null}function Se(e){let t=[],s=[];for(let[o,r]of Object.entries(e))r&&(rd.includes(o)?s.push({key:o,selector:r}):t.push({key:o,selector:r}));return function(o){let r=o.prototype.connectedCallback;class n extends o{connectedCallback(){r?.call(this),h(this)}}let l={};for(let{key:b}of t){let S=Jo(b),A=(M,O,F)=>{f(M,b,F)};l[S.ariaAttr]=A,l[S.gdsAriaAttr]=A}for(let{key:b}of s){let S=`aria-${b}`,A=`gds-aria-${b}`,M=(O,F,U)=>{C(O,b,U)};l[S]=M,l[A]=M}nd(n,l);function h(b){if(!b[cd]){b[cd]=!0,b[Qo]={};for(let{key:S}of t){let M=Jo(S).property;Object.getOwnPropertyDescriptor(n.prototype,M)||Object.defineProperty(n.prototype,M,{get(){return this[Qo]?.[M]??null},set(O){this[Qo]||(this[Qo]={}),this[Qo][M]=O,v(this,S,O)},configurable:!0,enumerable:!0})}b.updateComplete.then(()=>{for(let{key:S}of t){let A=Jo(S),M=b.getAttribute(A.gdsAriaAttr),O=b.getAttribute(A.ariaAttr),F=M??O;F&&f(b,S,F)}for(let{key:S}of s){let A=b.getAttribute(`gds-aria-${S}`),M=b.getAttribute(`aria-${S}`),O=A??M;O&&C(b,S,O)}})}}function f(b,S,A){let M=Jo(S),O=e[S];O&&b.updateComplete.then(()=>{let F=b.shadowRoot?.querySelectorAll(O);if(!F||F.length===0)return;if(!A){F.forEach(te=>Ya(te,M.property,null,M.type));return}let Z=A.trim().split(/\s+/).map(te=>Kg(b,te)).filter(te=>te!==null),de=M.type==="single"?Z[0]??null:Z.length>0?Z:null;F.forEach(te=>Ya(te,M.property,de,M.type))})}function v(b,S,A){let M=e[S];if(!M)return;let O=Jo(S);b.updateComplete.then(()=>{let F=b.shadowRoot?.querySelectorAll(M);!F||F.length===0||F.forEach(U=>Ya(U,O.property,A,O.type))})}function C(b,S,A){let M=e[S];if(!M)return;let O=`aria-${S}`;b.updateComplete.then(()=>{let F=b.shadowRoot?.querySelectorAll(M);!F||F.length===0||F.forEach(U=>{A?U.setAttribute(O,A):U.removeAttribute(O)})})}return n}}var Qo,cd,St=c(()=>{m();id();ld();Qo=Symbol("ariaForwardingStore"),cd=Symbol("ariaForwardingInit")});function hd(e=""){let t=[],s="";for(let o=0;o<e.length;o++){let r=e[o];if(dd.includes(r)||(s+=r),fd.includes(r)){t.push(s.slice(0,-1)),t.push(r),s="";continue}if(dd.includes(r)||o===e.length-1){t.push(s),s="";continue}}return t.filter(o=>o!=="")}function ud(e){let t=[],s={breakpoint:"-",values:[]},o=()=>({sel:"",values:[]}),r=o();for(let n of e){if(!fd.includes(n)){r.values.push(n);continue}if(n==="{"&&(s={breakpoint:r.values.join(","),values:[]},r=o()),n===";"&&(t.length===0&&t.push(s),r.values.length>0&&(s.values.push(r),r=o())),n===":"){let l=r.values.pop()??"";r.sel=l}s&&n==="}"&&(s.values.push(r),r=o(),t.push(s))}return r.values.length>0&&s.values.push(r),t.length===0&&t.push(s),t}function em(e){return e.split(",").map(s=>{let o=s.trim().match(Qg);if(!o)throw new Error(`Invalid breakpoint specifier: ${s}`);return{container:!!o[1],condition:o[2],value:o[3]}})}function pd(e){return e.map(t=>`(${t.condition?.includes("<")?"max-width":"min-width"}: ${Jg[t.value]??t.value})`).join(" and ")}function tm(e,t){let s=e.filter(n=>!n.container),o=e.filter(n=>n.container),r=t;return o.length>0&&(r=`@container ${pd(o)} {${r}}`),s.length>0&&(r=`@media ${pd(s)} {${r}}`),r}function gd(e,t,s,o=n=>n,r=(n,l)=>`${n}: ${l.join(" ")};`){let n="";for(let l of s){let h=l.breakpoint==="-"?[{container:!1,condition:">=",value:"0"}]:em(l.breakpoint),f=l.values.map(v=>{let C=e;v.sel.length>0&&(C=e===":host"?`:host(:${v.sel})`:`${e}:${v.sel}`);let b=r(t,v.values.map(o));return v.sel==="hover"?`@media (hover: hover) {${C}{${b}}}`:`${C}{${b}}`}).join("");n+=tm(h,f)}return n}var Jg,Qg,fd,dd,md=c(()=>{m();Jg={0:"0px","2xs":"320px",xs:"425px",s:"768px",m:"1024px",l:"1280px",xl:"1440px","2xl":"2560px","3xl":"3840px","4xl":"4320px","5xl":"6016px","6xl":"7680px"},Qg=/^(@)?([<|>]=?)?([0-9a-z]+)/,fd=["{","}",";",":",","],dd=[" ","/n"]});function E(e){return(t,s)=>{let o=e?.property??String(s),r=e?.valueTemplate,n=e?.styleTemplate,l=e?.cacheOverrideKey??"0",h=e?.attribute??String(s),f=`__sep_${String(s)}`,v=t.constructor;(v._styleExpressionProps??(v._styleExpressionProps=new Set)).add(String(s)),p({attribute:h,reflect:e?.reflect,noAccessor:!0})(t,s),Object.defineProperty(t,s,{get:function(){return this[f]},set:function(C){C=C?.toString().trim()??"",this[f]=C,e?.reflect&&(C?this.setAttribute(h,String(C)):this.removeAttribute(h));let b=()=>{let S=e?.selector??this.constructor.styleExpressionBaseSelector,A=this.level??"0",M=S+o+C+A+l;if(Ka.has(M)){this._dynamicStylesController.inject(f,Ka.get(M));return}let O=ud(hd(C)),F=gd(S,o,O,r?.bind(this),n?.bind(this)),U=fe(F);Ka.set(M,U),this._dynamicStylesController.inject(f,U)};this.syncFirstRender&&this.shadowRoot?b():this.updateComplete.then(()=>b())}})}}var Ka,Et=c(()=>{m();D();le();md();Ka=new Map});var bd=c(()=>{us()});var er=c(()=>{et()});var Ja,yd,vd=c(()=>{m();bd();er();Ja=class extends tt{constructor(t){if(super(t),t.type!==Ie.ELEMENT)throw new Error("The `forwardAttributes` directive must be used in element bindings")}render(t){return R}update(t,[s]){let o=t.element,r=t.options?.host;Array.from(r.attributes).forEach(n=>{if(s(n)){let l=n.name.replace("gds-","");o.setAttribute(l,n.value),l==="tabindex"&&(o.tabIndex=Number(n.value))}})}},yd=mt(Ja)});var xd=c(()=>{vd()});function wd(e){return(t,...s)=>{let o=_d.get(t);return o||(o=t.map(r=>r.replace(/\n[\s]+</gm,"<")),o.raw=t.raw,_d.set(t,o)),e(o,...s)}}var _d,kd=c(()=>{m();_d=new WeakMap});var Cd=c(()=>{m()});function Qa(e,t,s){if(e==="transparent"||e==="currentColor"||e==="inherit")return e;let[o,r]=e.split("/"),n;return s&&t==="background"?n=`var(--gds-sys-color-l${s}-${o})`:n=`var(--gds-sys-color-${t}-${o})`,r?`color-mix(in srgb, ${n} ${parseFloat(r)*100}%, transparent 0%)`:n}function gs(e){return{valueTemplate:function(t){return Qa(t,e,this.level)}}}function sm(e){return e.replace(/[^a-zA-Z0-9-]/g,"")}var Yt,Sd,Ge,ci,Ed=c(()=>{m();Yt={valueTemplate:e=>`var(--gds-sys-space-${e}, 0)`},Sd={valueTemplate:e=>`var(--gds-sys-radius-${e}, 0)`},Ge={valueTemplate:e=>`var(--gds-sys-space-${sm(e)}, ${e})`},ci={valueTemplate:e=>{let s=(e.startsWith("-")?"neg":"pos")=="pos"?`var(--gds-sys-space-${e})`:`calc(var(--gds-sys-space-${e.substring(1)}) * -1)`;return e==="auto"?"auto":s},styleTemplate:(e,t)=>{let s=r=>r==="auto"?"auto":`${r}`,o=t.map(s).join(" ");return`${e}: ${o};`}}});var ho=c(()=>{Cd();Ed()});function ge(e){class t extends e{}return i([E(Ge)],t.prototype,"width",2),i([E(Ge)],t.prototype,"min-width",2),i([E(Ge)],t.prototype,"max-width",2),i([E(Ge)],t.prototype,"inline-size",2),i([E(Ge)],t.prototype,"min-inline-size",2),i([E(Ge)],t.prototype,"max-inline-size",2),t}function di(e){class t extends e{}return i([E(Ge)],t.prototype,"height",2),i([E(Ge)],t.prototype,"min-height",2),i([E(Ge)],t.prototype,"max-height",2),i([E(Ge)],t.prototype,"block-size",2),i([E(Ge)],t.prototype,"min-block-size",2),i([E(Ge)],t.prototype,"max-block-size",2),t}function me(e){class t extends e{}return i([E(ci)],t.prototype,"margin",2),i([E(ci)],t.prototype,"margin-inline",2),i([E(ci)],t.prototype,"margin-block",2),t}function pi(e){class t extends e{}return i([E(Yt)],t.prototype,"padding",2),i([E(Yt)],t.prototype,"padding-inline",2),i([E(Yt)],t.prototype,"padding-block",2),t}function Ee(e){class t extends e{}return i([E()],t.prototype,"align-self",2),i([E()],t.prototype,"justify-self",2),i([E()],t.prototype,"place-self",2),i([E()],t.prototype,"grid-column",2),i([E()],t.prototype,"grid-row",2),i([E()],t.prototype,"grid-area",2),i([E()],t.prototype,"flex",2),i([E()],t.prototype,"order",2),t}function $d(e){class t extends e{}return i([E()],t.prototype,"position",2),i([E()],t.prototype,"transform",2),i([E()],t.prototype,"inset",2),t}var Ke=c(()=>{m();Et();ho()});var Ad=c(()=>{Zo();Zt||(function(e){if(typeof e.requestSubmit=="function")return;e.requestSubmit=function(o=null){o?(t(o,this),o.click()):(o=document.createElement("input"),o.type="submit",o.hidden=!0,this.appendChild(o),o.click(),this.removeChild(o))};function t(o,r){o instanceof HTMLElement||s(TypeError,"parameter 1 is not of type 'HTMLElement'"),o.type=="submit"||s(TypeError,"The specified element is not a submit button"),o.form==r||s(DOMException,"The specified element is not owned by this form element","NotFoundError")}function s(o,r,n="Error"){throw new o("Failed to execute 'requestSubmit' on 'HTMLFormElement': "+r+".",n)}})(HTMLFormElement.prototype)});var $e,he,tr=c(()=>{m();le();_e();Vs();Ad();he=class extends I{constructor(){super(),d(this,$e),this.required=!1,this.errorMessage="",this.label="",this.name="",this.disabled=!1,this.readonly=!1;try{w(this,$e,this.attachInternals())}catch{w(this,$e,{form:this.closest("form"),setFormValue:s=>{this._internalValue=s},setValidity:(s,o)=>{a(this,$e).validity=s,this.errorMessage=o||""},validationMessage:"",validity:{badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valueMissing:!1,valid:!0},willValidate:!0,checkValidity:this.checkValidity.bind(this),reportValidity:this.reportValidity.bind(this)})}}connectedCallback(){if(super.connectedCallback(),typeof this.attachInternals!="function"){let t=this.closest("form");t&&(t.addEventListener("submit",this._handleFormSubmit.bind(this)),t.addEventListener("reset",this.formResetCallback.bind(this)))}}set invalid(t){let s=this.invalid;a(this,$e).setValidity({...a(this,$e).validity,customError:t,valid:!t},this.errorMessage||this.validationMessage||"   ",this._getValidityAnchor()||void 0),this.requestUpdate("invalid",s),a(this,$e).checkValidity()}get invalid(){return!a(this,$e).validity.valid}get value(){return this._internalValue}set value(t){this._internalValue=t,a(this,$e).setFormValue(t)}get form(){return a(this,$e).form}get validity(){return a(this,$e).validity}get validationMessage(){return a(this,$e).validationMessage}get willValidate(){return a(this,$e).willValidate}checkValidity(){if(!this._getValidityAnchor()||!this.validator)return!0;let s=this.invalid,o=this.validator.validate(this)||[{...this.validity,valid:!0},""];return this.errorMessage=o[1]||this.errorMessage,a(this,$e).setValidity(o[0],o[1],this._getValidityAnchor()),s!==this.invalid&&(this.requestUpdate("invalid",s),this.dispatchCustomEvent("gds-validity-state",{detail:{valid:this.validity.valid,message:this.validationMessage},composed:!0})),a(this,$e).checkValidity()}reportValidity(){return a(this,$e).reportValidity()}__handleValueChange(){this.checkValidity()}formResetCallback(){typeof this.value=="string"?this.value="":Array.isArray(this.value)?this.value=[]:this.value=void 0}formAssociatedCallback(t){t?.addEventListener("submit",this._handleFormSubmit.bind(this))}_handleFormSubmit(t){this.checkValidity(),this.validity.valid||t.preventDefault()}_setFormValue(t){a(this,$e).setFormValue(t)}};$e=new WeakMap;he.formAssociated=!0;i([p({attribute:!1})],he.prototype,"validator",2);i([p({type:Boolean})],he.prototype,"required",2);i([p({attribute:"error-message"})],he.prototype,"errorMessage",2);i([p({type:Boolean,reflect:!0})],he.prototype,"invalid",1);i([p()],he.prototype,"label",2);i([p()],he.prototype,"value",1);i([p({reflect:!0})],he.prototype,"name",2);i([p({type:Boolean,reflect:!0})],he.prototype,"disabled",2);i([p({type:Boolean,reflect:!0})],he.prototype,"readonly",2);i([Q("value",{waitUntilFirstUpdate:!0})],he.prototype,"__handleValueChange",1)});var om,Md,Td=c(()=>{m();D();om=L`
  @layer tokens, core, a11y, ranks, sizes, variants, disabled;

  @layer a11y {
    @media (prefers-reduced-motion: reduce) {
      .button {
        transition: none;
      }
    }
  }

  @layer core {
    :host {
      display: inline-flex;
      max-width: 100%;
    }

    .button {
      --_block-size: var(--gds-sys-space-4xl);
      --_radius: calc((var(--_block-size) + var(--gds-sys-space-xs)) / 1.8);
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border: none;
      cursor: pointer; touch-action: manipulation;
      min-width: 0;
      background-color: var(--gds-sys-color-l3-neutral-03);
      color: var(--gds-sys-color-content-neutral-03);
      border-radius: var(--_radius);
      font-family: inherit;
      font: var(--gds-sys-text-detail-m-book);
      gap: var(--gds-sys-space-xs);
      outline-color: transparent;
      outline-offset: var(--gds-sys-space-4xs);
      outline-style: solid;
      outline-width: var(--gds-sys-space-4xs);
      padding-block: var(--gds-sys-space-s);
      padding-inline: var(--gds-sys-space-xl);
      position: relative;
      text-decoration: none;
      transition-property: color, border-color, background;
      transition-duration: 0s;
      flex: 1;
    }

      .button:focus {
        outline-color: var(--gds-sys-color-content-neutral-01);
      }

        .button:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .button:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-neutral-03),
            var(--gds-sys-color-state-neutral-01)
          );
        }
      }

      .button:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-neutral-03),
          var(--gds-sys-color-state-neutral-02)
        );
      }

      .button:not(.circle,.wrapped) slot:not([name]) {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }

      .button:not(.wrapped) {
        block-size: var(--_block-size);
      }

      .button.wrapped {
        min-block-size: var(--_block-size);
      }
  }

  .button.circle {
    aspect-ratio: 1 / 1;
    padding: 0;
    min-block-size: var(--_block-size);
    min-inline-size: var(--_block-size);
  }

  .button:disabled {
    pointer-events: none;
    background-color: var(--gds-sys-color-l3-disabled-01);
    border-color: transparent;
    color: var(--gds-sys-color-content-disabled-01);
  }

  @layer ranks {
    :host([rank*='secondary']) .button {
      background-color: var(--gds-sys-color-l3-neutral-02);
      color: var(--gds-sys-color-content-neutral-01);
    }

      @media (pointer: fine) {
        :is(:host([rank*='secondary']) .button):hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-neutral-02),
            var(--gds-sys-color-state-neutral-03)
          );
        }
      }

      :is(:host([rank*='secondary']) .button):active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-neutral-02),
          var(--gds-sys-color-state-neutral-04)
        );
      }

    :host([rank*='outlined']) .button {
      background-color: transparent;
      border: var(--gds-sys-space-5xs) solid
        var(--gds-sys-color-border-neutral-01);
      color: var(--gds-sys-color-content-neutral-01);
    }

      @media (pointer: fine) {
        :is(:host([rank*='outlined']) .button):hover {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-neutral-05)
          );
        }
      }

      :is(:host([rank*='outlined']) .button):active {
        background-color: color-mix(
          in srgb,
          transparent,
          var(--gds-sys-color-state-neutral-06)
        );
      }

    :host([rank*='tertiary']) .button {
      background-color: transparent;
      color: var(--gds-sys-color-content-neutral-01);
    }

      @media (pointer: fine) {
        :is(:host([rank*='tertiary']) .button):hover {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-neutral-05)
          );
        }
      }

      :is(:host([rank*='tertiary']) .button):active {
        background-color: color-mix(
          in srgb,
          transparent,
          var(--gds-sys-color-state-neutral-06)
        );
      }
  }

  @layer sizes {
    :host([size='xs']) .button {
      --_block-size: var(--gds-sys-space-xl);
      gap: var(--gds-sys-space-3xs);
      font: var(--gds-sys-text-detail-xs-book);
      padding-inline: var(--gds-sys-space-s);
      padding-block: 0;
    }

    :host([size='small']) .button {
      --_block-size: var(--gds-sys-space-2xl);
      font: var(--gds-sys-text-detail-s-book);
      gap: var(--gds-sys-space-3xs);
      padding-block: var(--gds-sys-space-3xs);
      padding-inline: var(--gds-sys-space-m);
    }

    :host([size='medium']) .button {
      --_block-size: var(--gds-sys-space-3xl);
      gap: var(--gds-sys-space-2xs);
      font: var(--gds-sys-text-detail-m-book);
      padding-inline: var(--gds-sys-space-l);
    }
  }

  @layer variants {
    .brand {
      background-color: var(--gds-sys-color-l3-brand-01);
    }

      .brand:focus {
        outline-color: var(--gds-sys-color-content-brand-01);
      }

        .brand:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .brand:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-brand-01),
            var(--gds-sys-color-state-brand-01)
          );
        }
      }

      .brand:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-brand-01),
          var(--gds-sys-color-state-brand-02)
        );
      }

      .brand.secondary {
        background-color: var(--gds-sys-color-l3-neutral-02);
        color: var(--gds-sys-color-content-neutral-01);
      }

        @media (pointer: fine) {
          .brand.secondary:hover {
            background-color: color-mix(
              in srgb,
              var(--gds-sys-color-l3-neutral-02),
              var(--gds-sys-color-state-brand-03)
            );
          }
        }

        .brand.secondary:active {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-neutral-02),
            var(--gds-sys-color-state-brand-04)
          );
        }

      .brand.outlined {
        background-color: transparent;
        border-color: var(--gds-sys-color-border-neutral-01);
        color: var(--gds-sys-color-content-neutral-01);
      }

        @media (pointer: fine) {
          .brand.outlined:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-brand-05)
            );
          }
        }

        .brand.outlined:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-brand-06)
          );
        }

      .brand.tertiary {
        background-color: transparent;
        color: var(--gds-sys-color-content-neutral-01);
      }

        @media (pointer: fine) {
          .brand.tertiary:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-brand-05)
            );
          }
        }

        .brand.tertiary:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-brand-06)
          );
        }

    .positive {
      background-color: var(--gds-sys-color-l3-positive-01);
      color: var(--gds-sys-color-content-neutral-05);
    }

      .positive:focus {
        outline-color: var(--gds-sys-color-content-positive-01);
      }

        .positive:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .positive:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-positive-01),
            var(--gds-sys-color-state-positive-01)
          );
        }
      }

      .positive:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-positive-01),
          var(--gds-sys-color-state-positive-02)
        );
      }

      .positive.secondary {
        background-color: var(--gds-sys-color-l3-positive-02);
        color: var(--gds-sys-color-content-positive-01);
      }

        @media (pointer: fine) {
          .positive.secondary:hover {
            background-color: color-mix(
              in srgb,
              var(--gds-sys-color-l3-positive-02),
              var(--gds-sys-color-state-positive-03)
            );
          }
        }

        .positive.secondary:active {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-positive-02),
            var(--gds-sys-color-state-positive-04)
          );
        }

      .positive.outlined {
        background-color: transparent;
        border-color: var(--gds-sys-color-border-positive-02);
        color: var(--gds-sys-color-content-positive-01);
      }

        @media (pointer: fine) {
          .positive.outlined:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-positive-05)
            );
          }
        }

        .positive.outlined:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-positive-06)
          );
        }

      .positive.tertiary {
        background-color: transparent;
        color: var(--gds-sys-color-content-positive-01);
      }

        @media (pointer: fine) {
          .positive.tertiary:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-positive-05)
            );
          }
        }

        .positive.tertiary:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-positive-06)
          );
        }

    .negative {
      background-color: var(--gds-sys-color-l3-negative-01);
      color: var(--gds-sys-color-content-neutral-05);
    }

      .negative:focus {
        outline-color: var(--gds-sys-color-content-negative-01);
      }
        .negative:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .negative:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-negative-01),
            var(--gds-sys-color-state-negative-01)
          );
        }
      }

      .negative:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-negative-01),
          var(--gds-sys-color-state-negative-02)
        );
      }

      .negative.secondary {
        background-color: var(--gds-sys-color-l3-negative-02);
        color: var(--gds-sys-color-content-negative-01);
      }

        @media (pointer: fine) {
          .negative.secondary:hover {
            background-color: color-mix(
              in srgb,
              var(--gds-sys-color-l3-negative-02),
              var(--gds-sys-color-state-negative-03)
            );
          }
        }

        .negative.secondary:active {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-negative-02),
            var(--gds-sys-color-state-negative-04)
          );
        }

      .negative.outlined {
        background-color: transparent;
        border-color: var(--gds-sys-color-border-negative-02);
        color: var(--gds-sys-color-content-negative-01);
      }

        @media (pointer: fine) {
          .negative.outlined:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-negative-05)
            );
          }
        }

        .negative.outlined:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-negative-06)
          );
        }

      .negative.tertiary {
        background-color: transparent;
        color: var(--gds-sys-color-content-negative-01);
      }

        @media (pointer: fine) {
          .negative.tertiary:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-negative-05)
            );
          }
        }

        .negative.tertiary:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-negative-06)
          );
        }

    .notice {
      background-color: var(--gds-sys-color-l3-notice-01);
      color: var(--gds-sys-color-content-neutral-05);
    }

      .notice:focus {
        outline-color: var(--gds-sys-color-content-notice-01);
      }
        .notice:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .notice:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-notice-01),
            var(--gds-sys-color-state-notice-01)
          );
        }
      }

      .notice:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-notice-01),
          var(--gds-sys-color-state-notice-02)
        );
      }

      .notice.secondary {
        background-color: var(--gds-sys-color-l3-notice-02);
        color: var(--gds-sys-color-content-notice-01);
      }

        @media (pointer: fine) {
          .notice.secondary:hover {
            background-color: color-mix(
              in srgb,
              var(--gds-sys-color-l3-notice-02),
              var(--gds-sys-color-state-notice-03)
            );
          }
        }

        .notice.secondary:active {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-notice-02),
            var(--gds-sys-color-state-notice-04)
          );
        }

      .notice.outlined {
        background-color: transparent;
        border-color: var(--gds-sys-color-border-notice-02);
        color: var(--gds-sys-color-content-notice-01);
      }

        @media (pointer: fine) {
          .notice.outlined:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-notice-05)
            );
          }
        }

        .notice.outlined:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-notice-06)
          );
        }

      .notice.tertiary {
        background-color: transparent;
        color: var(--gds-sys-color-content-notice-01);
      }

        @media (pointer: fine) {
          .notice.tertiary:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-notice-05)
            );
          }
        }

        .notice.tertiary:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-notice-06)
          );
        }

    .warning {
      background-color: var(--gds-sys-color-l3-warning-01);
      color: var(--gds-sys-color-content-neutral-03);
    }

      .warning:focus {
        outline-color: var(--gds-sys-color-content-warning-01);
      }
        .warning:focus:not(:focus-visible) {
          outline-color: transparent;
        }

      @media (pointer: fine) {
        .warning:hover {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-warning-01),
            var(--gds-sys-color-state-warning-01)
          );
        }
      }

      .warning:active {
        background-color: color-mix(
          in srgb,
          var(--gds-sys-color-l3-warning-01),
          var(--gds-sys-color-state-warning-02)
        );
      }

      .warning.secondary {
        background-color: var(--gds-sys-color-l3-warning-02);
        color: var(--gds-sys-color-content-warning-01);
      }

        @media (pointer: fine) {
          .warning.secondary:hover {
            background-color: color-mix(
              in srgb,
              var(--gds-sys-color-l3-warning-02),
              var(--gds-sys-color-state-warning-03)
            );
          }
        }

        .warning.secondary:active {
          background-color: color-mix(
            in srgb,
            var(--gds-sys-color-l3-warning-02),
            var(--gds-sys-color-state-warning-04)
          );
        }

      .warning.outlined {
        background-color: transparent;
        border-color: var(--gds-sys-color-border-warning-02);
        color: var(--gds-sys-color-content-warning-01);
      }

        @media (pointer: fine) {
          .warning.outlined:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-warning-05)
            );
          }
        }

        .warning.outlined:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-warning-06)
          );
        }

      .warning.tertiary {
        background-color: transparent;
        color: var(--gds-sys-color-content-warning-01);
      }

        @media (pointer: fine) {
          .warning.tertiary:hover {
            background-color: color-mix(
              in srgb,
              transparent,
              var(--gds-sys-color-state-warning-05)
            );
          }
        }

        .warning.tertiary:active {
          background-color: color-mix(
            in srgb,
            transparent,
            var(--gds-sys-color-state-warning-06)
          );
        }
  }
`,Md=om});var sr,$t,ms,Ld,en,tn,sn,rm,im,am,ue,Pe,bs=c(()=>{m();D();le();Xt();Is();Ct();li();od();J();we();fs();Vs();St();Et();xd();kd();Ke();tr();Td();rm=["aria-label","aria-haspopup","aria-expanded"],im=[...rm,"gds-tabindex","gds-aria-selected","gds-aria-expanded"],am=wd(_),ue=class extends he{constructor(){super(...arguments),d(this,$t),this.disabled=!1,this.rank="primary",this.variant="neutral",this.size="medium",this.label="",this.wrapped=!1,this.href="",d(this,sr,!1),d(this,en,()=>{let e=this._mainSlot?.assignedElements()??[];w(this,sr,e.length===1&&(e[0].tagName.toLowerCase().startsWith("gds-icon")||e[0].getAttribute("name")==="icon")),this.requestUpdate()}),d(this,tn,e=>{this.dispatchCustomEvent("gds-click",{bubbles:!0,composed:!0,detail:e}),this.form&&!a(this,$t,ms)&&(this.type==="submit"?this.form.requestSubmit():this.type==="reset"&&this.form.reset())}),d(this,sn,e=>{if(!this.disabled&&(e.code==="Space"||e.key==="Enter")&&!e.repeat){let t=this._ripple;t&&t.triggerRipple()}})}focus(e){this._getValidityAnchor()?.focus(e)}click(){this._getValidityAnchor()?.click()}connectedCallback(){super.connectedCallback(),this.setAttribute("role","none"),qe.instance.apply(this,"gds-button")}render(){let e={button:!0,circle:a(this,sr),icon:a(this,sr),xs:this.size==="xs",small:this.size==="small",large:this.size==="large",brand:this.variant==="brand",positive:this.variant==="positive",negative:this.variant==="negative",notice:this.variant==="notice",warning:this.variant==="warning",primary:this.rank==="primary",secondary:this.rank==="secondary",outlined:this.rank==="outlined",tertiary:this.rank==="tertiary",wrapped:this.wrapped},t=a(this,$t,ms)?Za`a`:Za`button`;return co`
      <${t}
        class=${ce(e)}
        type="${q(a(this,$t,ms)?void 0:this.type)}"
        ?disabled="${this.disabled}"
        aria-label=${this.label||R}
        href=${q(a(this,$t,ms)?this.href:void 0)}
        target=${q(a(this,$t,ms)?this.target:void 0)}
        rel=${q(a(this,$t,ms)?this.rel||a(this,$t,Ld):void 0)}
        download=${q(a(this,$t,ms)?this.download:void 0)}
        part="_button"
        @click="${a(this,tn)}"
        @keydown="${a(this,sn)}"
        ${yd(s=>s.name==="gds-role"||im.includes(s.name))}
      >
        <slot name="lead"></slot>
        <slot @slotchange=${a(this,en)}></slot>
        <slot name="trail"></slot>
        ${X(!this._isUsingTransitionalStyles,()=>am`<gds-ripple part="_ripple"></gds-ripple>`)}
      </${t}>
      `}_getValidityAnchor(){return this._button}_attributeChanged(){this.requestUpdate()}};sr=new WeakMap;$t=new WeakSet;ms=function(){return this.href.length>0};Ld=function(){return this.target==="_blank"?"noreferrer noopener":void 0};en=new WeakMap;tn=new WeakMap;sn=new WeakMap;ue.styles=[N,Md];ue.shadowRootOptions={mode:"open",delegatesFocus:!0};i([p({type:Boolean,reflect:!0})],ue.prototype,"disabled",2);i([E({selector:".button"})],ue.prototype,"justify-content",2);i([p({reflect:!0})],ue.prototype,"type",2);i([p({reflect:!0})],ue.prototype,"rank",2);i([p({reflect:!0})],ue.prototype,"variant",2);i([p({reflect:!0})],ue.prototype,"size",2);i([p()],ue.prototype,"label",2);i([p({attribute:"wrapped",type:Boolean,reflect:!0})],ue.prototype,"wrapped",2);i([p()],ue.prototype,"href",2);i([p()],ue.prototype,"target",2);i([p()],ue.prototype,"rel",2);i([p()],ue.prototype,"download",2);i([ee("slot:not([name])")],ue.prototype,"_mainSlot",2);i([ee(".button")],ue.prototype,"_button",2);i([ee("gds-ripple")],ue.prototype,"_ripple",2);i([ii({attributes:!0,childList:!1,subtree:!1,characterData:!1})],ue.prototype,"_attributeChanged",1);ue=i([Se({labelledBy:".button",describedBy:".button",controls:".button"})],ue);Pe=class extends ge(me(Ee(ue))){};Pe=i([$("gds-button",{dependsOn:[po]})],Pe)});var Rd=c(()=>{m();bs();Pe.define()});var Pd=c(()=>{Rd()});var nm,Od,zd=c(()=>{m();D();nm=L`
  :host {
    display: block;
    box-sizing: border-box;
    border-style: solid;
    border-width: 0;
    border-color: var(--gds-sys-color-border-neutral-02);
  }
`,Od=nm});var V,uo=c(()=>{m();le();_e();we();Et();ho();Ve();Ke();zd();V=class extends ge(di(me(pi(Ee($d(I)))))){constructor(){super(...arguments),this.level="2"}render(){return _`<slot></slot>`}};V.styles=[N,Od];i([E()],V.prototype,"display",2);i([p()],V.prototype,"level",2);i([E(gs("content"))],V.prototype,"color",2);i([E(gs("background"))],V.prototype,"background",2);i([E({styleTemplate:function(e,t){let s=this,[o,r=s["border-style"]||"solid",n=s["border-color"]||"subtle-01"]=t,l=`var(--gds-sys-space-${o})`,h=Qa(n,"border",s.level);return`border: ${l} ${r} ${h};`}})],V.prototype,"border",2);i([E(gs("border"))],V.prototype,"border-color",2);i([E(Yt)],V.prototype,"border-width",2);i([E()],V.prototype,"border-style",2);i([E(Sd)],V.prototype,"border-radius",2);i([E({valueTemplate:e=>`var(--gds-sys-shadow-${e}-01), var(--gds-sys-shadow-${e}-02)`})],V.prototype,"box-shadow",2);i([E()],V.prototype,"opacity",2);i([E()],V.prototype,"overflow",2);i([E()],V.prototype,"box-sizing",2);i([E()],V.prototype,"z-index",2);i([E()],V.prototype,"container-type",2);i([E({styleTemplate:(e,t)=>`font: var(--gds-sys-text-${t[0]});`})],V.prototype,"font",2);i([E({valueTemplate:e=>`var(--gds-sys-text-weight-${e})`})],V.prototype,"font-weight",2);i([E()],V.prototype,"text-align",2);i([E()],V.prototype,"text-wrap",2);i([E()],V.prototype,"overflow-wrap",2);i([E()],V.prototype,"white-space",2);i([E({...Yt,styleTemplate:(e,t)=>{let s=t[0],o=t[1]||s;return`gap: ${s} ${o};`},cacheOverrideKey:"flex"})],V.prototype,"gap",2);i([E()],V.prototype,"align-items",2);i([E()],V.prototype,"align-content",2);i([E()],V.prototype,"justify-content",2);i([E()],V.prototype,"justify-items",2);i([E()],V.prototype,"flex-direction",2);i([E()],V.prototype,"flex-wrap",2);i([E()],V.prototype,"place-items",2);i([E()],V.prototype,"place-content",2);i([E()],V.prototype,"aspect-ratio",2);i([E()],V.prototype,"cursor",2);i([E()],V.prototype,"pointer-events",2);V=i([$("gds-div")],V)});var lm,Fd,Dd=c(()=>{m();D();lm=L`
  :host {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-neutral-01);
    --_color: var(--gds-sys-color-content-neutral-01);
    box-sizing: border-box;
    border-color: var(--_border);
    background-color: var(--_background);
    color: var(--_color);
    border-width: var(--gds-sys-space-5xs);
    border-style: solid;
    display: flex;
    flex-direction: column;
    --gds-card-variant-background: var(--_background);
  }

  :host([variant='neutral-01']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-neutral-01);
    --_color: var(--gds-sys-color-content-neutral-01);
  }

  :host([variant='neutral-01-2']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-neutral-01-2);
    --_color: var(--gds-sys-color-content-neutral-01);
  }

  :host([variant='neutral-02']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-neutral-02);
    --_color: var(--gds-sys-color-content-neutral-01);
  }

  :host([variant='neutral-02-outlined']) {
    --_border: var(--gds-sys-color-border-neutral-02);
    --_background: var(--gds-sys-color-l2-neutral-02);
    --_color: var(--gds-sys-color-content-neutral-01);
  }

  :host([variant='neutral-02-2']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-neutral-02-2);
    --_color: var(--gds-sys-color-content-neutral-01);
  }

  :host([variant='brand-01']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-brand-01);
    --_color: var(--gds-sys-color-content-neutral-05);
  }

  :host([variant='brand-02']) {
    --_border: transparent;
    --_background: var(--gds-sys-color-l2-brand-02);
    --_color: var(--gds-sys-color-content-brand-02);
  }
`,Fd=lm});var st,or=c(()=>{m();le();we();Ve();uo();Dd();st=class extends V{constructor(){super(),this.variant="neutral-01",this.padding="m;m{xl}",this["border-radius"]="s",this.gap="m;m{l}"}render(){return _`<slot></slot>`}};st.styles=[N,Fd];i([p({reflect:!0})],st.prototype,"variant",2);st=i([$("gds-card")],st)});var Vd=c(()=>{m();or();st.define()});var Id=c(()=>{m();Vd()});var cm,Gd,Bd=c(()=>{m();D();cm=L`
  :host {
    display: flex;
    box-sizing: border-box;
    border-style: solid;
    border-width: 0;
    border-color: var(--gds-sys-color-border-neutral-02);
  }
`,Gd=cm});var bt,rr=c(()=>{m();we();Ve();uo();Bd();bt=class extends V{render(){return _`<slot></slot>`}};bt.styles=[N,Gd];bt=i([$("gds-flex")],bt)});var Wd=c(()=>{m();rr();bt.define()});var jd=c(()=>{Wd()});var dm,Nd,Hd=c(()=>{m();D();dm=L`
  :host {
    --_c: 12;
    --_grid-col: repeat(var(--_c), 1fr);
    width: 100%;
    display: grid;
    grid-template-columns: var(--_grid-col);
    grid-column-gap: var(--_gap-column, 0px);
    grid-row-gap: var(--_gap-row, 0px);
    box-sizing: border-box;
  }

  :host([auto-columns]) {
    --_col-count: var(--_c, 0);
    --_gap-count: calc(var(--_col-count) - 1);
    --_total-gap-width: calc(var(--_gap-count) * var(--_gap-column, 0px));
    --_col-width-max: calc(
      (100% - var(--_total-gap-width)) / var(--_col-count)
    );
    grid-template-columns: repeat(
      auto-fill,
      minmax(max(var(--_col-width), var(--_col-width-max)), 1fr)
    );
  }
`,Nd=dm});var ys,Ud=c(()=>{m();we();Et();ho();Ve();uo();Hd();ys=class extends V{render(){return _`<slot></slot>`}};ys.styles=[N,Nd];i([E({property:"--_c"})],ys.prototype,"columns",2);i([E({...Yt,styleTemplate:(e,t)=>{let s=t[0];return`--_gap-column: ${t[1]||s}; --_gap-row: ${s};`}})],ys.prototype,"gap",2);i([E({reflect:!0,property:"--_col-width",valueTemplate:e=>`${isNaN(e)?e:`${e}px`}`})],ys.prototype,"auto-columns",2);ys=i([$("gds-grid")],ys)});var qd=c(()=>{m();Ud();ys.define()});var Zd=c(()=>{qd()});var Xd,Yd=c(()=>{m();D();Xd=L`
  @layer defaults {
    a:link {
      color: currentColor;
      text-underline-offset: 0.1lh;
      font-weight: var(--gds-sys-text-weight-book);
    }

    a:visited {
      color: currentColor;
    }

    h1 {
      font: var(--gds-sys-text-heading-xl);
    }

    h2 {
      font: var(--gds-sys-text-heading-l);
    }

    h3 {
      font: var(--gds-sys-text-heading-m);
    }

    h4 {
      font: var(--gds-sys-text-heading-s);
    }

    h5 {
      font: var(--gds-sys-text-heading-xs);
    }

    h6 {
      font: var(--gds-sys-text-heading-xs);
    }

    p,
    li {
      font: var(--gds-sys-text-body-m-regular);
    }

    strong {
      font-weight: var(--gds-sys-text-weight-medium);
    }
  }
`});var pm,Kd,Jd=c(()=>{m();D();pm=L`
  :host {
    display: block;
  }

  [tag] {
    margin: 0;
    padding: 0;
    text-underline-offset: 0.2lh;
  }
`,Kd=pm});var yt,Qd=c(()=>{m();le();li();we();Et();Ve();uo();Yd();Jd();yt=class extends V{constructor(){super(...arguments),this.tag="span"}render(){let e=Ko(encodeURI(this.tag));return co`<${e} tag><slot></slot></${e}>`}};yt.styles=[N,Xd,Kd];i([p({type:String})],yt.prototype,"tag",2);i([E({selector:":host, [tag]",styleTemplate:(e,t)=>`font: var(--gds-sys-text-${t[0]});`})],yt.prototype,"font",2);i([E({selector:"[tag]",valueTemplate:e=>`var(--gds-sys-text-weight-${e})`})],yt.prototype,"font-weight",2);i([E()],yt.prototype,"text-transform",2);i([E({selector:"[tag]"})],yt.prototype,"text-decoration",2);i([E({selector:"[tag]",styleTemplate:(e,t)=>`overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: ${t[0]};
      -webkit-box-orient: vertical;`})],yt.prototype,"lines",2);yt=i([$("gds-text")],yt)});var ep=c(()=>{m();Qd();yt.define()});var tp=c(()=>{ep()});var ir,fi=c(()=>{ir="lit-localize-status"});var fm,x,sp,hi,ui=c(()=>{fm=(e,...t)=>({strTag:!0,strings:e,values:t}),x=fm,sp=e=>typeof e!="string"&&"strTag"in e,hi=(e,t,s)=>{let o=e[0];for(let r=1;r<e.length;r++)o+=t[s?s[r-1]:r-1],o+=e[r];return o}});var op=c(()=>{});var ar,gi=c(()=>{ui();ar=(e=>sp(e)?hi(e.strings,e.values):e)});function on(e){if(rp)throw new Error("lit-localize can only be configured once");ie=e,rp=!0}var ie,rp,mi=c(()=>{gi();ie=ar,rp=!1});var rn,hm,ip,an=c(()=>{fi();rn=class{constructor(t){this.__litLocalizeEventHandler=s=>{s.detail.status==="ready"&&this.host.requestUpdate()},this.host=t}hostConnected(){window.addEventListener(ir,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(ir,this.__litLocalizeEventHandler)}},hm=e=>e.addController(new rn(e)),ip=hm});var Ae,ap=c(()=>{an();Ae=()=>(e,t)=>(e.addInitializer(ip),e)});var nr,np=c(()=>{nr=class{constructor(){this.settled=!1,this.promise=new Promise((t,s)=>{this._resolve=t,this._reject=s})}resolve(t){this.settled=!0,this._resolve(t)}reject(t){this.settled=!0,this._reject(t)}}});function lp(e){let t=0,s=8997,o=0,r=33826,n=0,l=40164,h=0,f=52210;for(let v=0;v<e.length;v++)s^=e.charCodeAt(v),t=s*435,o=r*435,n=l*435,h=f*435,n+=s<<8,h+=r<<8,o+=t>>>16,s=t&65535,n+=o>>>16,r=o&65535,f=h+(n>>>16)&65535,l=n&65535;return Kt[f>>8]+Kt[f&255]+Kt[l>>8]+Kt[l&255]+Kt[r>>8]+Kt[r&255]+Kt[s>>8]+Kt[s&255]}var Kt,cp=c(()=>{Kt=[];for(let e=0;e<256;e++)Kt[e]=(e>>4&15).toString(16)+(e&15).toString(16)});function dp(e,t){return(t?gm:mm)+lp(typeof e=="string"?e:e.join(um))}var um,gm,mm,pp=c(()=>{cp();um="",gm="h",mm="s"});function up(e,t,s){if(e){let o=s?.id??bm(t),r=e[o];if(r){if(typeof r=="string")return r;if("strTag"in r)return hi(r.strings,t.values,r.values);{let n=fp.get(r);return n===void 0&&(n=r.values,fp.set(r,n)),{...r,values:n.map(l=>t.values[l])}}}}return ar(t)}function bm(e){let t=typeof e=="string"?e:e.strings,s=hp.get(t);return s===void 0&&(s=dp(t,typeof e!="string"&&!("strTag"in e)),hp.set(t,s)),s}var fp,hp,gp=c(()=>{gi();ui();pp();fp=new WeakMap,hp=new Map});function nn(e){window.dispatchEvent(new CustomEvent(ir,{detail:e}))}var yi,ln,mp,vi,cn,bp,Gs,bi,yp,ym,vm,vp=c(()=>{np();fi();gp();mi();yi="",Gs=new nr;Gs.resolve();bi=0,yp=e=>(on(((t,s)=>up(bp,t,s))),yi=mp=e.sourceLocale,vi=new Set(e.targetLocales),vi.add(e.sourceLocale),cn=e.loadLocale,{getLocale:ym,setLocale:vm}),ym=()=>yi,vm=e=>{if(e===(ln??yi))return Gs.promise;if(!vi||!cn)throw new Error("Internal error");if(!vi.has(e))throw new Error("Invalid locale code");bi++;let t=bi;return ln=e,Gs.settled&&(Gs=new nr),nn({status:"loading",loadingLocale:e}),(e===mp?Promise.resolve({templates:void 0}):cn(e)).then(o=>{bi===t&&(yi=e,ln=void 0,bp=o.templates,nn({status:"ready",readyLocale:e}),Gs.resolve())},o=>{bi===t&&(nn({status:"error",errorLocale:e,errorMessage:o.toString()}),Gs.reject(o))}),Gs.promise}});var xp=c(()=>{gi();mi();});var ke=c(()=>{fi();ui();op();mi();an();ap();vp();xp();});var K5,xi,xm,_p,dn=c(()=>{et();({I:K5}=dc),xi=e=>e.strings===void 0,xm={},_p=(e,t=xm)=>e._$AH=t});var wp,kp=c(()=>{et();us();dn();wp=mt(class extends tt{constructor(e){if(super(e),e.type!==Ie.PROPERTY&&e.type!==Ie.ATTRIBUTE&&e.type!==Ie.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!xi(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Re||t===R)return t;let s=e.element,o=e.name;if(e.type===Ie.PROPERTY){if(t===s[o])return Re}else if(e.type===Ie.BOOLEAN_ATTRIBUTE){if(!!t===s.hasAttribute(o))return Re}else if(e.type===Ie.ATTRIBUTE&&s.getAttribute(o)===t+"")return Re;return _p(e),t}})});var Cp=c(()=>{kp()});var lr,_i,Sp=c(()=>{et();us();lr=class extends tt{constructor(t){if(super(t),this.it=R,t.type!==Ie.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===R||t==null)return this._t=void 0,this.it=t;if(t===Re)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let s=[t];return s.raw=s,this._t={_$litType$:this.constructor.resultType,strings:s,values:[]}}};lr.directiveName="unsafeHTML",lr.resultType=1;_i=mt(lr)});var pn=c(()=>{Sp()});var _m,Ep,$p=c(()=>{m();D();_m=L`
  @layer icon;

  @layer icon {
    :host {
      display: inline-block;
    }

    svg {
      display: block;
      height: 1lh;
      width: auto;
    }
  }
`,Ep=_m});var B,Ap=c(()=>{m();D();le();pn();_e();we();Et();ho();Ke();$p();B=class extends me(Ee(I)){constructor(){super(...arguments),this.solid=!1,this.level="2",this.label=""}get svgAttributes(){let s={fill:"none",xmlns:"http://www.w3.org/2000/svg",viewBox:this.constructor._viewBox,part:"icon"};return this.label?{...s,"aria-label":this.label}:{...s,role:"presentation"}}get svgContent(){let t=this.constructor;return this.solid?t._solidSVG:t._regularSVG}applyStroke(t){return this.stroke?t.replace(/<(path|rect|circle|ellipse|line|polyline|polygon)/g,`<$1 stroke-width="${this.stroke}"`):t}generateAttributesString(t){return Object.entries(t).filter(([s,o])=>o!==void 0).map(([s,o])=>`${s}="${o}"`).join(`
      `)}render(){let t=this.svgAttributes,s=this.svgContent||"";this.stroke&&(s=this.applyStroke(s));let o=`
      <svg ${this.generateAttributesString(t)}>
        ${s}
      </svg>
    `;return xt`${_i(o)}`}};B.styles=[N,Ep];i([E({...Ge,property:"height",selector:"svg"})],B.prototype,"size",2);i([p({type:Boolean})],B.prototype,"solid",2);i([p({type:Number})],B.prototype,"stroke",2);i([p()],B.prototype,"level",2);i([E(gs("content"))],B.prototype,"color",2);i([p({type:String})],B.prototype,"label",2)});var Oe=c(()=>{m();Ap()});var At,Mp=c(()=>{m();J();Oe();At=class extends B{};At._regularSVG='<path d="M12 14V17M16.25 9.75V7C16.25 4.65279 14.3472 2.75 12 2.75C9.65279 2.75 7.75 4.65279 7.75 7V9.75M4.75 9.75H19.25V21.25H4.75V9.75Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';At._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C9.23858 2 7 4.23858 7 7V9H4.75C4.33579 9 4 9.33579 4 9.75V21.25C4 21.6642 4.33579 22 4.75 22H19.25C19.6642 22 20 21.6642 20 21.25V9.75C20 9.33579 19.6642 9 19.25 9H17V7C17 4.23858 14.7614 2 12 2ZM15.5 9V7C15.5 5.067 13.933 3.5 12 3.5C10.067 3.5 8.5 5.067 8.5 7V9H15.5ZM12 13.25C12.4142 13.25 12.75 13.5858 12.75 14V17C12.75 17.4142 12.4142 17.75 12 17.75C11.5858 17.75 11.25 17.4142 11.25 17V14C11.25 13.5858 11.5858 13.25 12 13.25Z" fill="currentColor"/>';At._name="lock";At._width=24;At._height=24;At._viewBox="0 0 24 24";At=i([$("gds-icon-lock")],At)});var wm,Tp,Lp=c(()=>{m();D();wm=L`
  @layer base, a11y;

  @layer a11y {
    @media (prefers-reduced-motion: reduce) {
      .field {
        transition: none;
      }
    }
  }

  @layer base {
    * {
      box-sizing: border-box;
    }

    .field {
      display: flex;
      position: relative;
      align-items: center;
      justify-content: space-between;
      gap: var(--gds-sys-space-xs);
      padding-block: var(--gds-sys-space-xs);
      padding-inline: var(
        --_gds-input-padding-inline,
        var(--gds-sys-space-m) var(--gds-sys-space-s)
      );
      min-block-size: var(--_gds-input-block-size, var(--gds-sys-space-4xl));
      block-size: var(--_gds-input-block-size, var(--gds-sys-space-4xl));
      outline-style: solid;
      outline-width: 0;
      border-radius: var(--_gds-input-radius, var(--gds-sys-radius-xs));
      background: var(--gds-sys-color-l3-neutral-02);
      color: var(--gds-sys-color-content-neutral-01);
      outline-offset: 0;
      border: var(--gds-sys-space-5xs) solid
        var(--gds-sys-color-border-neutral-01);
      cursor: text;
      transition-property: background-color, outline-offset;
      backface-visibility: hidden;
      transition-duration: var(--gds-sys-motion-duration-fastest);
      transition-timing-function: var(--gds-sys-motion-easing-linear);
    }

      .field .right {
        display: contents;
      }

      .field .right.as-flex {
        display: flex;
        position: absolute;
        gap: var(--gds-sys-space-xs);
        right: var(--gds-sys-space-xs);
        top: var(--gds-sys-space-xs);
        block-size: max-content;
      }

    .field:focus-within {
      outline-width: var(--gds-sys-space-4xs);
      outline-offset: var(--gds-sys-space-4xs);
      outline-color: currentColor;
      border-color: currentColor;
    }

    .field.small {
      gap: var(--gds-sys-space-3xs);
      padding-block: var(--gds-sys-space-3xs);
      padding-inline: var(--_gds-input-padding-inline, var(--gds-sys-space-xs));
      min-block-size: var(--gds-sys-space-2xl);
      block-size: var(--gds-sys-space-2xl);
      border-radius: var(--_gds-input-radius, var(--gds-sys-radius-2xs));
    }

    .field.multiline {
      align-items: flex-start;
      padding: var(--gds-sys-space-s);
      padding-inline-start: var(--gds-sys-space-m);
      height: max-content;
    }

    .field.disabled {
      background: var(--gds-sys-color-l3-disabled-01);
      color: var(--gds-sys-color-content-disabled-01);
      border-color: transparent;
      pointer-events: none;
    }

    .field.readonly {
      background: var(--gds-sys-color-l3-disabled-01);
      border-color: var(--gds-sys-color-l3-disabled-01);
    }

    .field.invalid {
      background: var(--gds-sys-color-l3-negative-02);
      border-color: var(--gds-sys-color-border-negative-01);
      color: var(--gds-sys-color-content-negative-01);
    }

    .field.lead-slot-occupied {
      padding-inline-start: var(--gds-sys-space-s);
    }

    .field.lead-has-badge {
      padding-inline-start: var(--gds-sys-space-2xs);
    }

    .field.small.lead-has-badge {
      padding-inline-start: var(--gds-sys-space-2xs);
    }

    .field.trail-slot-occupied {
      padding-inline-end: var(--gds-sys-space-xs);
    }

    .field.small.trail-slot-occupied {
      padding-inline-end: var(--gds-sys-space-2xs);
    }

    .field.action-slot-occupied:not(.trail-slot-occupied) {
      padding-inline-end: var(--gds-sys-space-s);
    }

    .field.small.action-slot-occupied:not(.trail-slot-occupied) {
      padding-inline-end: var(--gds-sys-space-2xs);
    }

    slot:not([name])::slotted(*) {
      color: currentColor;
    }

    .main-slot-wrap {
      display: flex;
      gap: var(--gds-sys-space-xs);
      flex: 1;
      align-self: stretch;
    }

    .main-slot-wrap.multiline {
      height: max-content;
    }

    @media (hover: hover) {
      .field:hover:not(.readonly) {
        background: color-mix(
          in srgb,
          var(--gds-sys-color-l3-neutral-02),
          var(--gds-sys-color-state-neutral-03)
        );
      }

      .field.invalid:hover {
        background: color-mix(
          in srgb,
          var(--gds-sys-color-l3-negative-02),
          var(--gds-sys-color-state-negative-03)
        );
      }
    }

    slot[name='lead']::slotted([gds-element^='gds-icon-']) {
      align-items: center;
      justify-content: center;
      display: flex;
      inline-size: var(--gds-sys-space-l);
      block-size: var(--gds-sys-space-l);
    }

    .multiline slot[name='action']::slotted([gds-element]) {
      margin-top: -4px;
    }
  }
`,Tp=wm});var go,Jt,Rp,Pp,Op,zp,Fp,Dp,Vp,be,wi=c(()=>{m();ke();le();Xt();er();Mp();_e();J();fs();hs();Lp();be=class extends I{constructor(){super(),d(this,Jt),this.size="large",this.multiline=!1,this.disabled=!1,this.readonly=!1,this.invalid=!1,this._leadSlotOccupied=!1,this._leadHasBadge=!1,this._trailSlotOccupied=!1,this._actionSlotOccupied=!1,d(this,go,(e,t)=>{let o=t.target.assignedNodes({flatten:!0}),r=o.length>0&&o.some(n=>n.nodeType===Node.ELEMENT_NODE||n.nodeType===Node.TEXT_NODE&&n.textContent?.trim()!=="");e==="lead"?(this._leadSlotOccupied=r,this._leadHasBadge=r&&o.some(n=>n.getAttribute?.("gds-element")==="gds-badge")):e==="trail"?this._trailSlotOccupied=r:e==="action"&&(this._actionSlotOccupied=r)})}connectedCallback(){super.connectedCallback(),qe.instance.apply(this,"gds-field-base")}render(){let e={invalid:this.invalid??!1,multiline:this.multiline,disabled:this.disabled,readonly:this.readonly,"lead-slot-occupied":this._leadSlotOccupied||this.readonly,"lead-has-badge":this._leadHasBadge,"trail-slot-occupied":this._trailSlotOccupied,"action-slot-occupied":this._actionSlotOccupied,small:this.size==="small"};return _`
      <div class="field ${ce(e)}" part="_base">
        ${g(this,Jt,Rp).call(this)}
      </div>
    `}_handleDisabledChange(){this.disabled?this.setAttribute("inert",""):this.removeAttribute("inert")}};go=new WeakMap;Jt=new WeakSet;Rp=function(){return[g(this,Jt,Op).call(this),g(this,Jt,zp).call(this),g(this,Jt,Fp).call(this),g(this,Jt,Pp).call(this)]};Pp=function(){let e={right:!0,"as-flex":this.multiline&&(this._trailSlotOccupied||this._actionSlotOccupied)};return _`
      <div class="${ce(e)}">
        ${g(this,Jt,Dp).call(this)} ${g(this,Jt,Vp).call(this)}
      </div>
    `};Op=function(){return this.readonly?_`
      <gds-icon-lock
        size=${this.size==="small"?"m":"l"}
        color="disabled-01"
        solid
      ></gds-icon-lock>
    `:R};zp=function(){return this.readonly?R:_`
      <span class="lead-slot-content" ?hidden=${!this._leadSlotOccupied}>
        <slot
          name="lead"
          @slotchange=${e=>a(this,go).call(this,"lead",e)}
        ></slot>
      </span>
    `};Fp=function(){return _`<div
      class="main-slot-wrap ${ce({multiline:this.multiline})}"
    >
      <slot
        @slotchange=${e=>a(this,go).call(this,"main",e)}
      ></slot>
    </div>`};Dp=function(){return _`
      <slot
        name="action"
        @slotchange=${e=>a(this,go).call(this,"action",e)}
      ></slot>
    `};Vp=function(){return _`
      <slot
        name="trail"
        @slotchange=${e=>a(this,go).call(this,"trail",e)}
      ></slot>
    `};be.styles=[Tp];i([p()],be.prototype,"size",2);i([p({type:Boolean})],be.prototype,"multiline",2);i([p({type:Boolean,reflect:!0})],be.prototype,"disabled",2);i([p({type:Boolean,reflect:!0})],be.prototype,"readonly",2);i([p({type:Boolean})],be.prototype,"invalid",2);i([ee("slot:not([name])")],be.prototype,"_mainSlotElement",2);i([se()],be.prototype,"_leadSlotOccupied",2);i([se()],be.prototype,"_leadHasBadge",2);i([se()],be.prototype,"_trailSlotOccupied",2);i([se()],be.prototype,"_actionSlotOccupied",2);i([Q("disabled")],be.prototype,"_handleDisabledChange",1);be=i([$("gds-field-base",{dependsOn:[At]}),Ae()],be)});var km,Ip,Gp=c(()=>{m();D();km=L`
  @layer tokens, core, variants, sizes, states, notification;

  @layer core {
    :host {
      display: inline-block;
    }

    .badge {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: var(--gds-sys-space-3xs);
      padding: var(--_padding);
      min-height: var(--_block-size);
      border-radius: var(--_border-radius);
      width: 100%;
      min-width: var(--_inline-size);
      font: var(--_font);
      background-color: var(--_bg);
      color: var(--_color);
      box-sizing: border-box;

      --_padding: var(--gds-sys-space-4xs) var(--gds-sys-space-xs);
      --_block-size: var(--gds-sys-space-xs);
      --_border-radius: var(--gds-sys-space-2xs);
      --_inline-size: var(--gds-sys-space-l);
      --_font: var(--gds-sys-text-detail-s-book);
    }
  }

  @layer variants {
    .badge.information {
      --_bg: var(--gds-sys-color-l3-information-03);
      --_color: var(--gds-sys-color-content-neutral-01);
    }

    .badge.notice {
      --_bg: var(--gds-sys-color-l3-notice-03);
      --_color: var(--gds-sys-color-content-notice-01);
    }

    .badge.positive {
      --_bg: var(--gds-sys-color-l3-positive-03);
      --_color: var(--gds-sys-color-content-positive-03);
    }

    .badge.warning {
      --_bg: var(--gds-sys-color-l3-warning-03);
      --_color: var(--gds-sys-color-content-warning-01);
    }

    .badge.negative {
      --_bg: var(--gds-sys-color-l3-negative-03);
      --_color: var(--gds-sys-color-content-negative-01);
    }

    .badge.disabled {
      --_bg: var(--gds-sys-color-l3-disabled-03);
      --_color: var(--gds-sys-color-content-disabled-01);
    }
  }

  @layer sizes {
    .badge.small {
      --_padding: var(--gds-sys-space-4xs) var(--gds-sys-space-2xs);
      --_block-size: var(--gds-sys-space-m);
      --_border-radius: var(--gds-sys-space-3xs);
      --_font: var(--gds-sys-text-detail-xs-book);
    }
  }

  @layer notification {
    .badge.notification {
      --_padding: var(--gds-sys-space-3xs);
      --_block-size: var(--gds-sys-space-xs);
      --_border-radius: var(--gds-sys-space-max);
      --_inline-size: 0;
      justify-content: center;
      gap: 0;
      --_bg: var(--gds-sys-color-l3-negative-01);
      --_font: var(--gds-sys-text-detail-xs-book);
      --_color: var(--gds-sys-color-content-neutral-05);
    }

    .badge.notification.with-content {
      --_padding: var(--gds-sys-space-4xs) var(--gds-sys-space-2xs);
      --_block-size: var(--gds-sys-space-m);
      --_inline-size: var(--gds-sys-space-l);
    }
  }

  @layer states {
    .badge.rounded {
      --_border-radius: var(--gds-sys-space-max);
      justify-content: center;
    }
  }

  slot[name='lead']::slotted(*) {
    line-height: var(--gds-sys-space-m);
  }

  :host([notification]) slot[name='trail']::slotted(*) {
    line-height: var(--gds-sys-space-s);
  }

  :host([notification]) slot[name='lead']::slotted(*) {
    line-height: var(--gds-sys-space-s);
  }
`,Ip=km});var Bs,fn,Bp,Wp,jp,Je,hn=c(()=>{m();le();Xt();_e();J();we();Ve();Ke();rr();Gp();Je=class extends ge(me(Ee(I))){constructor(){super(...arguments),d(this,Bs),this.variant="information",this.size="default",this.notification=!1,this.rounded=!1,this.mainSlotOccupied=!1,this.leadSlotOccupied=!1}render(){let e=ce({badge:!0,[this.variant]:!0,[this.size]:this.size==="small",notification:this.notification,"with-content":this.notification&&this.mainSlotOccupied,rounded:this.rounded});return _`
      <div class="${e}">
        ${[g(this,Bs,Bp).call(this),g(this,Bs,Wp).call(this),g(this,Bs,jp).call(this)]}
      </div>
    `}};Bs=new WeakSet;fn=function(e,t){let o=e.target.assignedNodes({flatten:!0});this[t]=o.length>0&&o.some(r=>r.nodeType===Node.ELEMENT_NODE||r.nodeType===Node.TEXT_NODE&&r.textContent?.trim()!=="")};Bp=function(){if(this.size!=="small"||!this.notification)return _`<slot
        name="lead"
        @slotchange=${e=>g(this,Bs,fn).call(this,e,"leadSlotOccupied")}
      ></slot>`};Wp=function(){return _`<slot
      @slotchange=${e=>g(this,Bs,fn).call(this,e,"mainSlotOccupied")}
    ></slot>`};jp=function(){return _`<slot name="trail"></slot>`};Je.styles=[N,Ip];i([p()],Je.prototype,"variant",2);i([p({type:String})],Je.prototype,"size",2);i([p({attribute:"notification",type:Boolean,reflect:!0})],Je.prototype,"notification",2);i([p({attribute:"rounded",type:Boolean,reflect:!0})],Je.prototype,"rounded",2);i([se()],Je.prototype,"mainSlotOccupied",2);i([se()],Je.prototype,"leadSlotOccupied",2);Je=i([$("gds-badge",{dependsOn:[bt]})],Je)});var ot,un=c(()=>{m();J();Oe();ot=class extends B{};ot._regularSVG='<path d="M12 8.75V12.75M12 15.5V15.49M12.25 15.5C12.25 15.6381 12.1381 15.75 12 15.75C11.8619 15.75 11.75 15.6381 11.75 15.5C11.75 15.3619 11.8619 15.25 12 15.25C12.1381 15.25 12.25 15.3619 12.25 15.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M2.79693 16.2279L10.2809 3.64118C11.0561 2.33738 12.9438 2.33738 13.719 3.64118L21.203 16.2279C21.9957 17.561 21.035 19.25 19.484 19.25H4.516C2.96497 19.25 2.00424 17.561 2.79693 16.2279Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>';ot._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M9.63618 3.25787C10.7021 1.46515 13.2977 1.46515 14.3636 3.25787L21.8476 15.8446C22.9376 17.6777 21.6165 20 19.4839 20H4.51593C2.38326 20 1.06225 17.6777 2.15221 15.8446L9.63618 3.25787ZM12 8C12.4142 8 12.75 8.33579 12.75 8.75V12.75C12.75 13.1642 12.4142 13.5 12 13.5C11.5858 13.5 11.25 13.1642 11.25 12.75V8.75C11.25 8.33579 11.5858 8 12 8ZM13 15.5C13 16.0523 12.5523 16.5 12 16.5C11.4477 16.5 11 16.0523 11 15.5C11 14.9477 11.4477 14.5 12 14.5C12.5523 14.5 13 14.9477 13 15.5Z" fill="currentColor"/>';ot._name="triangle-exclamation";ot._width=24;ot._height=24;ot._viewBox="0 0 24 24";ot=i([$("gds-icon-triangle-exclamation")],ot)});var Cm,Np,Hp=c(()=>{m();D();Cm=L`
  @layer base, reset, transitional-styles;
  @layer base {
    :host(.visually-hidden) {
      position: absolute;
      clip: rect(0 0 0 0);
      width: 0px;
      height: 0px;
      overflow: hidden;
    }

    :host > *:not(style) {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--gds-sys-space-xl);
    }

    .error-message {
      display: flex;
      align-items: flex-start;
      gap: var(--gds-sys-space-xs);
      margin-top: var(--gds-sys-space-3xs);
      font: var(--gds-sys-text-detail-s-regular);
      color: var(--gds-sys-color-content-negative-01);
    }

    [gds-element^='gds-icon'] {
      width: 18px;
      height: 18px;
    }
      :host(.size-small) .error-message {
        font: var(--gds-sys-text-detail-xs-regular);
        gap: var(--gds-sys-space-3xs);
      }
      :host(.size-small) [gds-element^='gds-icon'] {
        width: 16px;
        height: 16px;
        line-height: 16px;
        margin-right: 2px;
      }
  }
`,Np=Cm});var gn,Up,rt,ki=c(()=>{m();D();le();Ct();hn();un();_e();hs();Ve();Hp();rt=class extends I{constructor(){super(...arguments),d(this,gn)}_handleVisibilityChange(){this.classList.toggle("visually-hidden",!this.errorMessage&&!this.charCounter?.[1])}connectedCallback(){super.connectedCallback(),this._handleVisibilityChange()}render(){return _`<div aria-live="polite">
      <div class="error-message">
        <slot name="message"
          >${X(this.errorMessage,()=>_`
              <gds-icon-triangle-exclamation
                solid
              ></gds-icon-triangle-exclamation>
              ${this.errorMessage}
            `)}</slot
        >
      </div>
      <div class="char-counter" aria-hidden="true">
        ${g(this,gn,Up).call(this)}
      </div>
    </div>`}};gn=new WeakSet;Up=function(){if(!this.charCounter||this.charCounter[1]===!1)return R;let[e,t]=this.charCounter;return _`<gds-badge variant="${t}">${e}</gds-badge>`};rt.styles=[Np];i([p({type:Array})],rt.prototype,"charCounter",2);i([p()],rt.prototype,"errorMessage",2);i([Q("charCounter"),Q("errorMessage")],rt.prototype,"_handleVisibilityChange",1);rt=i([$("gds-form-control-footer",{dependsOn:[Je,ot]})],rt)});var it,mn=c(()=>{m();J();Oe();it=class extends B{};it._regularSVG='<path d="M10.75 11H12L12 16.25M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.375C12.3452 7.375 12.625 7.65482 12.625 8C12.625 8.34518 12.3452 8.625 12 8.625C11.6548 8.625 11.375 8.34518 11.375 8C11.375 7.65482 11.6548 7.375 12 7.375Z" fill="currentColor" stroke="currentColor" stroke-width="0.25"/>';it._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM10 11C10 10.5858 10.3358 10.25 10.75 10.25H12C12.4142 10.25 12.75 10.5858 12.75 11L12.75 16.25C12.75 16.6642 12.4142 17 12 17C11.5858 17 11.25 16.6642 11.25 16.25L11.25 11.75H10.75C10.3358 11.75 10 11.4142 10 11ZM12 7.25C11.5858 7.25 11.25 7.58579 11.25 8C11.25 8.41421 11.5858 8.75 12 8.75C12.4142 8.75 12.75 8.41421 12.75 8C12.75 7.58579 12.4142 7.25 12 7.25Z" fill="currentColor"/>';it._name="circle-info";it._width=24;it._height=24;it._viewBox="0 0 24 24";it=i([$("gds-icon-circle-info")],it)});var Sm,qp,Zp=c(()=>{m();D();Sm=L`
  @layer base, reset, transitional-styles;
  @layer base {
    #label-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--gds-sys-color-content-neutral-01);
    }

    #label-row > div {
      display: flex;
      flex-direction: column;
    }

    slot[name='label']::slotted(*) {
      font: var(--_font-label, var(--gds-sys-text-detail-m-book));
    }

    slot[name='supporting-text']::slotted(*) {
      font: var(--_font-supporting-text, var(--gds-sys-text-detail-s-regular));
    }

    :host(.size-small) slot[name='supporting-text'],
    :host(.size-small) ::slotted(label) {
      font: var(--_font-label, var(--gds-sys-text-detail-s-book));
    }

    #extended-supporting-text {
      opacity: 1;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 368ms;
      transition-property: all;
      font: var(--_font-supporting-text, var(--gds-sys-text-detail-s-regular));
      border-radius: var(--gds-sys-space-xs);
      background-color: var(--gds-sys-color-l3-neutral-02);
      color: var(--gds-sys-color-content-neutral-01);
      max-height: var(--_max-height);
    }

    #extended-supporting-text[aria-hidden='false'] {
      margin: var(--gds-sys-space-3xs) 0 0 0;
      padding: var(--gds-sys-space-s) var(--gds-sys-space-m);
    }

    #extended-supporting-text[aria-hidden='true'] {
      max-height: 0;
      opacity: 0;
      translate: 0 2px;
      padding: 0 var(--gds-sys-space-m);
      margin: 0;
      overflow: hidden;
    }
  }
`,qp=Sm});var Si,Xp,bn,yn,Ci,Yp,at,Ei=c(()=>{m();ke();le();Ct();bs();or();mn();_e();Ve();Zp();at=class extends I{constructor(){super(...arguments),d(this,Si),this.showExtendedSupportingText=!1,this._hasExtendedSupportingText=!1,d(this,bn,()=>_`
      <gds-button
        size="small"
        rank="tertiary"
        margin="-xs 0"
        label="${ie("Show more information")}"
        gds-aria-expanded="${this.showExtendedSupportingText}"
        @click=${a(this,yn)}
      >
        <gds-icon-circle-info ?solid=${this.showExtendedSupportingText} />
      </gds-button>
    `),d(this,yn,()=>{this.dispatchCustomEvent("gds-ui-state",{bubbles:!0,composed:!0,detail:this.showExtendedSupportingText,cancelable:!0})&&(this.showExtendedSupportingText=!this.showExtendedSupportingText,this._extendedSupportingText?.style.setProperty("--_max-height",this.showExtendedSupportingText?`${this._extendedSupportingText.scrollHeight}px`:"0"))}),d(this,Ci,()=>{this.showExtendedSupportingText&&this._extendedSupportingText?.style.setProperty("--_max-height",`${this._extendedSupportingText.scrollHeight}px`)})}render(){return _`
      <div id="label-row">
        <div>
          <slot name="label"></slot>
          <slot name="supporting-text"></slot>
        </div>
        ${X(this._hasExtendedSupportingText,a(this,bn))}
      </div>

      ${g(this,Si,Yp).call(this)}
    `}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",a(this,Ci))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",a(this,Ci))}};Si=new WeakSet;Xp=function(e){this._hasExtendedSupportingText=e.target.assignedElements({flatten:!0}).length>0};bn=new WeakMap;yn=new WeakMap;Ci=new WeakMap;Yp=function(){return _`
      <div
        id="extended-supporting-text"
        aria-hidden="${this.showExtendedSupportingText?"false":"true"}"
        ?inert=${!this.showExtendedSupportingText}
      >
        <slot
          name="extended-supporting-text"
          @slotchange=${g(this,Si,Xp)}
        ></slot>
      </div>
    `};at.styles=[qp];i([p({type:Boolean,reflect:!0})],at.prototype,"showExtendedSupportingText",2);i([se()],at.prototype,"_hasExtendedSupportingText",2);i([ee("#extended-supporting-text")],at.prototype,"_extendedSupportingText",2);at=i([$("gds-form-control-header",{dependsOn:[Pe,st,it]}),Ae()],at)});var mo,$i=c(()=>{m();D();mo=L`
  * {
    box-sizing: border-box;
  }

  :host {
    display: flex;
    flex-direction: column;
    width: 100%;
    contain: layout;
    isolation: isolate;
    gap: var(--gds-sys-space-xs);
  }

  :host([size='small']) {
    gap: var(--gds-sys-space-3xs);
  }

  :host([size='small']) .native-control {
    font: var(--gds-sys-text-detail-s-regular);
  }

  :host([disabled]) {
    color: var(--gds-sys-color-content-disabled-01);
    pointer-events: none;
  }

  .native-control {
    font: var(--gds-sys-text-detail-m-regular);
    align-items: center;
    align-self: center;
    appearance: none;
    background-color: transparent;
    border: 0;
    font-family: inherit;
    margin: unset;
    outline: none;
    overflow: hidden;
    padding: unset;
    width: 100%;
    color: currentColor;
    text-align: left;
  }

  :host([size='small']) slot[name='lead']::slotted(*) {
    line-height: 18px;
    width: var(--gds-sys-space-m);
  }

  :host([size='small']) slot[name='lead']::slotted(*) {
    min-width: var(--gds-sys-space-m);
    max-width: var(--gds-sys-space-m);
    display: flex;
  }

  slot[name='lead']::slotted(*) {
    min-width: var(--gds-sys-space-l);
    display: flex;
  }
`});var ye,Ws=c(()=>{m();J();Oe();ye=class extends B{};ye._regularSVG='<path d="M7.75 7.75L16.25 16.25M16.25 7.75L7.75 16.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';ye._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M7.11612 7.11612C7.60427 6.62796 8.39573 6.62796 8.88388 7.11612L12 10.2322L15.1161 7.11612C15.6043 6.62796 16.3957 6.62796 16.8839 7.11612C17.372 7.60427 17.372 8.39573 16.8839 8.88388L13.7678 12L16.8839 15.1161C17.372 15.6043 17.372 16.3957 16.8839 16.8839C16.3957 17.372 15.6043 17.372 15.1161 16.8839L12 13.7678L8.88388 16.8839C8.39573 17.372 7.60427 17.372 7.11612 16.8839C6.62796 16.3957 6.62796 15.6043 7.11612 15.1161L10.2322 12L7.11612 8.88388C6.62796 8.39573 6.62796 7.60427 7.11612 7.11612Z" fill="currentColor"/>';ye._name="cross-small";ye._width=24;ye._height=24;ye._viewBox="0 0 24 24";ye=i([$("gds-icon-cross-small")],ye)});function Kp({selector:e}={}){return(t,s,o)=>{let r=t.connectedCallback,n=t.disconnectedCallback,{updated:l}=t;function h(){let f=this.__resizeObservers?.[s];if(f){if(!e){f.observe(this);return}f.disconnect(),this.shadowRoot?.querySelectorAll(e).forEach(v=>f.observe(v))}}t.connectedCallback=function(){r?.call(this),this.__resizeObservers=this.__resizeObservers||{},this.__resizeObserver_tids=this.__resizeObserver_tids||{},this.__resizeObservers[s]=new ResizeObserver(()=>{this.__resizeObserver_tids[s]&&clearTimeout(this.__resizeObserver_tids[s]),this.__resizeObserver_tids[s]=setTimeout(()=>{o.value?.call(this)},20)}),h.call(this)},e&&(t.updated=function(f){l?.call(this,f),h.call(this)}),t.disconnectedCallback=function(){n?.call(this),this.__resizeObservers?.[s]?.disconnect()}}}var Jp=c(()=>{m()});var Em,Qp,ef=c(()=>{m();D();Em=L`
  textarea {
    height: calc(1lh * var(--_lines));
    min-height: calc(1lh * 4);
    max-height: calc(1lh * 20);
    min-width: 20ch;
    padding-inline-end: calc(
      var(--gds-sys-space-xs) + var(--padding-inline-end)
    );

    /* Must out-rank the shared .native-control { overflow: hidden } */
  }
textarea.native-control {
      overflow: auto;
    }
textarea.resize-manual {
      resize: vertical;
    }
textarea.resize-auto {
      resize: none;
    }
textarea.resize-false {
      resize: none;
    }
`,Qp=Em});var Ai,vs,sf,xn,_n,wn,vn,kn,of,rf,af,nf,lf,re,tf,Cn,cf=c(()=>{m();ke();le();Is();Ct();er();wi();ki();Ei();J();$i();we();Vs();St();Jp();Et();Ke();bs();tr();Ws();ef();re=class extends he{constructor(){super(),d(this,vs),this._defaultRows=4,this.rows=4,this.supportingText="",this.clearable=!1,this.resizable="auto",this.showExtendedSupportingText=!1,this.maxlength=Number.MAX_SAFE_INTEGER,this.size="large",this.plain=!1,this.autocapitalize="off",this.autocorrect=!1,this.autofocus=!1,this.spellcheck=!0,this.charCounterCallback=Cn,d(this,Ai,this.charCounterCallback(this)),this._handleSlotChange=()=>{requestAnimationFrame(()=>{this._handleResize()})},d(this,xn,e=>{if(this.readonly)return;let t=e.target;this.value=t.value}),d(this,_n,e=>{if(this.readonly)return;let t=e.target;this.value=t.value,this.dispatchStandardEvent("change",{bubbles:!0,composed:!0})}),d(this,wn,e=>{requestAnimationFrame(()=>{this._setAutoHeight()})}),d(this,vn,()=>{this.elTextareaAsync.then(e=>e.focus())}),d(this,kn,()=>{this.value="",this.elTextareaAsync.then(e=>{if(this.resizable==="manual")e.style.height="";else if(this.resizable==="false"){let t=this._initialRows??this._defaultRows;this.rows=t,e.style.setProperty("--_lines",t.toString())}else{let t=this._initialRows??this._defaultRows;this.rows=t,e.style.setProperty("--_lines",t.toString()),e.style.height=""}}),this.dispatchCustomEvent("gds-input-cleared",{bubbles:!0,composed:!0}),this.dispatchStandardEvent("input",{bubbles:!0,composed:!0})}),this.value=""}test_getClearButton(){return this.shadowRoot?.querySelector("#clear-button")}test_getFieldElement(){return this.shadowRoot?.querySelector("#field")}focus(e){this._getValidityAnchor()?.focus(e)}select(){this._getValidityAnchor()?.select()}setRangeText(...e){this._getValidityAnchor()?.setRangeText(...e),this.value=this._getValidityAnchor()?.value||""}setSelectionRange(...e){this._getValidityAnchor()?.setSelectionRange(...e)}get selectionStart(){return this._getValidityAnchor()?.selectionStart}set selectionStart(e){let t=this._getValidityAnchor();t&&(t.selectionStart=e)}get selectionEnd(){return this._getValidityAnchor()?.selectionEnd}set selectionEnd(e){let t=this._getValidityAnchor();t&&(t.selectionEnd=e)}get selectionDirection(){return this._getValidityAnchor()?.selectionDirection}set selectionDirection(e){let t=this._getValidityAnchor();t&&(t.selectionDirection=e)}_handleResize(){this.fieldBase&&Promise.resolve().then(()=>{let e=this.fieldBase?.shadowRoot;if(!e)return;let t=e.querySelector(".right");if(t){let s=t.getBoundingClientRect();this.elTextarea.style.setProperty("--padding-inline-end",`${s.width}px`)}else this.elTextarea.style.removeProperty("--padding-inline-end")})}connectedCallback(){if(super.connectedCallback(),this.hasAttribute("rows")){let e=Number(this.rows);Number.isFinite(e)&&e>0&&(this._initialRows=e)}this._setAutoHeight(),this.addEventListener("slotchange",this._handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("slotchange",this._handleSlotChange)}render(){return _`
      ${X(!this.plain,()=>_`<gds-form-control-header
            class="size-${this.size}"
            .showExtendedSupportingText="${this.showExtendedSupportingText}"
          >
            <label for="input" slot="label">${this.label}</label>
            <span slot="supporting-text" id="supporting-text">
              ${this.supportingText}
            </span>
            <slot
              name="extended-supporting-text"
              slot="extended-supporting-text"
            ></slot>
          </gds-form-control-header>`)}

      <gds-field-base
        id="field"
        .size=${this.size}
        .disabled=${this.disabled}
        .readonly=${this.readonly}
        .invalid=${this.invalid}
        @click=${a(this,vn)}
        multiline
      >
        ${g(this,vs,of).call(this)}
      </gds-field-base>

      ${X(g(this,vs,sf).call(this),()=>_`<gds-form-control-footer
            id="footer"
            class="size-${this.size}"
            .charCounter=${a(this,Ai)}
            .errorMessage=${this.invalid?this.errorMessage:void 0}
          ></gds-form-control-footer>`)}
    `}_handleValueChange(){w(this,Ai,this.charCounterCallback(this))}_getValidityAnchor(){return this.elTextarea}_setAutoHeight(){this.elTextareaAsync.then(e=>{if(this.resizable==="false"){let t=this._initialRows??this._defaultRows;this.rows=t,e.style.setProperty("--_lines",t.toString());return}if(this.resizable!=="manual"&&this.resizable==="auto")if(e.value===""){let t=this._initialRows??this._defaultRows;this.rows=t,e.style.setProperty("--_lines",t.toString())}else{let t=getComputedStyle(e),s=parseFloat(t.lineHeight),o=this._initialRows??this._defaultRows;if(!Number.isFinite(s)||s<=0)this.rows=o,e.style.setProperty("--_lines",o.toString());else{let r=e.scrollHeight,n=Math.ceil(r/s);this.rows=Math.max(o,n),e.style.setProperty("--_lines",this.rows.toString())}}})}_handleRowsChange(){if(this.hasAttribute("rows")){let e=Number(this.rows);Number.isFinite(e)&&e>0&&(this._initialRows=e)}this.elTextareaAsync.then(e=>{this.resizable==="false"&&e.style.setProperty("--_lines",this.rows.toString())})}};Ai=new WeakMap;vs=new WeakSet;sf=function(){return!this.plain};xn=new WeakMap;_n=new WeakMap;wn=new WeakMap;vn=new WeakMap;kn=new WeakMap;of=function(){return[g(this,vs,rf).call(this),g(this,vs,nf).call(this),g(this,vs,lf).call(this),g(this,vs,af).call(this)].map(t=>_`${t}`)};rf=function(){return _`<slot slot="lead" name="lead"></slot>`};af=function(){return _`<slot slot="trail" name="trail"></slot>`};nf=function(){return _`
      <textarea
        @input=${a(this,xn)}
        @change=${a(this,_n)}
        @paste=${a(this,wn)}
        .value=${this.value}
        id="input"
        class="native-control resize-${this.resizable}"
        aria-label=${this.plain&&this.label||R}
        aria-describedby="supporting-text extended-supporting-text sub-label message"
        aria-errormessage="footer"
        placeholder=" "
        ?readonly=${this.readonly}
        autocapitalize=${q(this.autocapitalize)}
        autocomplete=${q(this.autocomplete)}
        autocorrect=${q(this.autocorrect)}
        ?autofocus=${this.autofocus}
        spellcheck=${this.spellcheck}
        enterkeyhint=${q(this.enterkeyhint)}
        inputmode=${q(this.inputmode)}
        wrap=${q(this.wrap)}
        ?required=${this.required}
      ></textarea>
    `};lf=function(){return this.clearable&&!this.readonly&&(this.value?.length||0)>0?_`
        <gds-button
          size="small"
          rank="tertiary"
          variant="${q(this.invalid?"negative":void 0)}"
          ?disabled="${this.disabled}"
          label="${ie("Clear input")}"
          @click=${a(this,kn)}
          slot="action"
          id="clear-button"
        >
          <gds-icon-cross-small></gds-icon-cross-small>
        </gds-button>
      `:R};re.styles=[N,mo,Qp];i([E({valueTemplate:e=>e,selector:"textarea",styleTemplate:(e,t)=>`min-height: calc(1lh * ${t[0]});`})],re.prototype,"rows",2);i([p({attribute:"supporting-text"})],re.prototype,"supportingText",2);i([p({type:Boolean})],re.prototype,"clearable",2);i([p({type:String})],re.prototype,"resizable",2);i([p({attribute:"show-extended-supporting-text",type:Boolean,reflect:!0})],re.prototype,"showExtendedSupportingText",2);i([p({type:Number})],re.prototype,"maxlength",2);i([p({type:String,reflect:!0})],re.prototype,"size",2);i([p({type:Boolean})],re.prototype,"plain",2);i([p()],re.prototype,"autocapitalize",2);i([p({type:Boolean})],re.prototype,"autocorrect",2);i([p()],re.prototype,"autocomplete",2);i([p({type:Boolean})],re.prototype,"autofocus",2);i([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],re.prototype,"spellcheck",2);i([p()],re.prototype,"wrap",2);i([p()],re.prototype,"enterkeyhint",2);i([p()],re.prototype,"inputmode",2);i([p({attribute:!1})],re.prototype,"charCounterCallback",2);i([qr("textarea")],re.prototype,"elTextareaAsync",2);i([ee("textarea")],re.prototype,"elTextarea",2);i([ee("gds-field-base")],re.prototype,"fieldBase",2);i([Kp()],re.prototype,"_handleResize",1);i([Q(["value","maxlength","charCounterCallback"])],re.prototype,"_handleValueChange",1);i([Q("value")],re.prototype,"_setAutoHeight",1);i([Q("rows")],re.prototype,"_handleRowsChange",1);re=i([Se({labelledBy:"textarea",describedBy:"textarea",errorMessage:"textarea"}),Ae()],re);tf=class extends Ee(ge(me(re))){};tf=i([$("gds-textarea",{dependsOn:[at,rt,Pe,be,ye]})],tf);Cn=e=>{let t=(e.value?.length||0)>=e.maxlength?"negative":"positive";return[e.maxlength-(e.value?.length||0),e.maxlength<Number.MAX_SAFE_INTEGER&&t]}});var $m,df,pf=c(()=>{m();D();$m=L`
  /* Specific enough to beat the shared .native-control default. */
  input.native-control {
    text-align: var(--_gds-input-text-align, left);
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: var(--_appearance-spin-button, auto);
  }

  input[type='number'] {
    -moz-appearance: var(--_appearance-spin-button, textfield);
  }

  input[type='file'] {
    color: inherit;
    font: var(--gds-sys-text-detail-xs-book);
  }

  input::file-selector-button {
    color: inherit;
    border: none;
    font: var(--gds-sys-text-detail-xs-book);
    padding-block: var(--gds-sys-space-3xs);
    padding-inline: var(--gds-sys-space-m);
    background-color: var(--gds-sys-color-l3-information-03);
    border-radius: var(--gds-sys-radius-max);
  }

  :host(:invalid) input::file-selector-button {
    color: var(--gds-sys-color-content-negative-01);
    background-color: var(--gds-sys-color-l3-negative-03);
  }
`,df=$m});var Mi,cr,Mt,ff,$n,An,Mn,Sn,En,Tn,hf,uf,gf,mf,bf,ae,Ti,yf=c(()=>{m();ke();le();Is();Cp();Ct();er();wi();ki();Ei();J();$i();we();St();hs();Ke();bs();rr();tr();Ws();cf();pf();ae=class extends he{constructor(){super(),d(this,Mt),this.supportingText="",this.showExtendedSupportingText=!1,this.clearable=!1,this.maxlength=Number.MAX_SAFE_INTEGER,this.size="large",this.plain=!1,this.type="text",this.multiple=!1,this.autocapitalize="off",this.autocorrect=!1,this.autofocus=!1,this.spellcheck=!0,this.charCounterCallback=Cn,d(this,Mi,this.charCounterCallback(this)),d(this,cr,!1),d(this,$n,e=>{if(this.readonly)return;let t=e.target;this.value=t.value}),d(this,An,e=>{if(this.readonly)return;let t=e.target;this.value=t.value,this.dispatchStandardEvent("change",{bubbles:!0,composed:!0})}),d(this,Mn,e=>{if(e.key!=="Enter"||this.disabled||this.readonly||e.isComposing||e.repeat)return;if(this.type==="file"){e.preventDefault(),g(this,Mt,En).call(this);return}let t=this.form??this.closest("form");t&&queueMicrotask(()=>{e.defaultPrevented||this.disabled||t.requestSubmit()})}),d(this,Sn,e=>{if(this.type==="file"){if(this.readonly)return;e.composedPath().includes(this.elInput)||g(this,Mt,En).call(this);return}this.elInput.focus()}),d(this,Tn,()=>{this.value="",this.dispatchCustomEvent("gds-input-cleared",{bubbles:!0,composed:!0}),this.dispatchStandardEvent("input",{bubbles:!0,composed:!0})}),this.value=""}focus(e){this._getValidityAnchor()?.focus(e)}select(){this._getValidityAnchor()?.select()}setRangeText(...e){this._getValidityAnchor()?.setRangeText(...e),this.value=this._getValidityAnchor()?.value||""}setSelectionRange(...e){this._getValidityAnchor()?.setSelectionRange(...e)}showPicker(){this._getValidityAnchor()?.showPicker()}stepDown(e){this._getValidityAnchor()?.stepDown(e)}stepUp(e){this._getValidityAnchor()?.stepUp(e)}get selectionStart(){return this._getValidityAnchor()?.selectionStart}set selectionStart(e){let t=this._getValidityAnchor();t&&(t.selectionStart=e)}get selectionEnd(){return this._getValidityAnchor()?.selectionEnd}set selectionEnd(e){let t=this._getValidityAnchor();t&&(t.selectionEnd=e)}get selectionDirection(){return this._getValidityAnchor()?.selectionDirection}set selectionDirection(e){let t=this._getValidityAnchor();t&&(t.selectionDirection=e)}test_getClearButton(){return this.shadowRoot?.querySelector("#clear-button")}test_getFieldElement(){return this.shadowRoot?.querySelector("#field")}render(){return _`
      ${X(!this.plain,()=>_`<gds-form-control-header
            class="size-${this.size}"
            .showExtendedSupportingText=${this.showExtendedSupportingText}
          >
            <label for="input" slot="label">${this.label}</label>
            <span slot="supporting-text" id="supporting-text">
              ${this.supportingText}
            </span>
            <slot
              name="extended-supporting-text"
              slot="extended-supporting-text"
            ></slot>
          </gds-form-control-header>`)}
      <gds-field-base
        .size=${this.size}
        .disabled=${this.disabled}
        .readonly=${this.readonly}
        .invalid=${this.invalid}
        @click=${a(this,Sn)}
        id="field"
      >
        ${g(this,Mt,hf).call(this)}
      </gds-field-base>
      ${X(g(this,Mt,ff).call(this),()=>_` <gds-form-control-footer
            id="message"
            class="size-${this.size}"
            .charCounter=${a(this,Mi)}
            .errorMessage=${this.invalid?this.errorMessage:void 0}
          ></gds-form-control-footer>`)}
    `}_handleValueChange(){w(this,Mi,this.charCounterCallback(this))}_getValidityAnchor(){return this.elInput}};Mi=new WeakMap;cr=new WeakMap;Mt=new WeakSet;ff=function(){return!this.plain};$n=new WeakMap;An=new WeakMap;Mn=new WeakMap;Sn=new WeakMap;En=function(){a(this,cr)||(w(this,cr,!0),this.elInput.click(),queueMicrotask(()=>{w(this,cr,!1)}))};Tn=new WeakMap;hf=function(){return[g(this,Mt,uf).call(this),g(this,Mt,mf).call(this),g(this,Mt,bf).call(this),g(this,Mt,gf).call(this)].map(t=>_`${t}`)};uf=function(){return _` <slot slot="lead" name="lead"></slot> `};gf=function(){return _`<slot slot="trail" name="trail"></slot>`};mf=function(){return _`
      <input
        class="native-control"
        @input=${a(this,$n)}
        @keydown=${a(this,Mn)}
        @change=${a(this,An)}
        .value=${wp(this.value??"")}
        id="input"
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        aria-describedby="supporting-text extended-supporting-text sub-label message"
        aria-invalid=${this.invalid}
        aria-errormessage="message"
        aria-label=${this.plain&&this.label||R}
        placeholder=" "
        type=${this.type}
        accept=${q(this.accept)}
        min=${q(this.min)}
        max=${q(this.max)}
        step=${q(this.step)}
        autocapitalize=${q(this.autocapitalize)}
        autocomplete=${q(this.autocomplete)}
        autocorrect=${q(this.autocorrect)}
        ?autofocus=${this.autofocus}
        spellcheck=${this.spellcheck}
        enterkeyhint=${q(this.enterkeyhint)}
        inputmode=${q(this.inputmode)}
        ?multiple=${this.multiple}
        ?required=${this.required}
      />
    `};bf=function(){return this.clearable&&!this.readonly&&(this.value?.length||0)>0?_`<gds-button
        size="${this.size==="small"?"xs":"small"}"
        rank="tertiary"
        variant="${q(this.invalid?"negative":void 0)}"
        ?disabled="${this.disabled}"
        label="${ie("Clear input")}"
        @click=${a(this,Tn)}
        id="clear-button"
        slot="action"
      >
        <gds-icon-cross-small></gds-icon-cross-small>
      </gds-button>`:R};ae.styles=[N,mo,df];i([p({attribute:"supporting-text"})],ae.prototype,"supportingText",2);i([p({attribute:"show-extended-supporting-text",type:Boolean,reflect:!0})],ae.prototype,"showExtendedSupportingText",2);i([p({type:Boolean})],ae.prototype,"clearable",2);i([p({type:Number})],ae.prototype,"maxlength",2);i([p({reflect:!0})],ae.prototype,"size",2);i([p({type:Boolean})],ae.prototype,"plain",2);i([p({reflect:!0})],ae.prototype,"type",2);i([p()],ae.prototype,"accept",2);i([p({type:Boolean})],ae.prototype,"multiple",2);i([p()],ae.prototype,"min",2);i([p()],ae.prototype,"max",2);i([p()],ae.prototype,"step",2);i([p()],ae.prototype,"autocapitalize",2);i([p({type:Boolean})],ae.prototype,"autocorrect",2);i([p()],ae.prototype,"autocomplete",2);i([p({type:Boolean})],ae.prototype,"autofocus",2);i([p()],ae.prototype,"enterkeyhint",2);i([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],ae.prototype,"spellcheck",2);i([p()],ae.prototype,"inputmode",2);i([p({attribute:!1})],ae.prototype,"charCounterCallback",2);i([qr("input")],ae.prototype,"elInputAsync",2);i([ee("input")],ae.prototype,"elInput",2);i([Q(["value","maxlength","charCounterCallback"])],ae.prototype,"_handleValueChange",1);ae=i([Se({labelledBy:"input",describedBy:"input",errorMessage:"input"}),Ae()],ae);Ti=class extends ge(me(Ee(ae))){};Ti=i([$("gds-input",{dependsOn:[at,rt,be,bt,Pe,ye]})],Ti)});var vf=c(()=>{m();yf();Ti.define()});var xf=c(()=>{vf()});function Ri(e,t,s){return xs(e,pr(t,s))}function ur(e,t){return typeof e=="function"?e(t):e}function bo(e){return e.split("-")[0]}function gr(e){return e.split("-")[1]}function Ln(e){return e==="x"?"y":"x"}function Pi(e){return e==="y"?"height":"width"}function Tt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Rn(e){return Ln(Tt(e))}function _f(e,t,s){s===void 0&&(s=!1);let o=gr(e),r=Rn(e),n=Pi(r),l=r==="x"?o===(s?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[n]>t.floating[n]&&(l=dr(l)),[l,dr(l)]}function wf(e){let t=dr(e);return[Li(e),t,Li(t)]}function Li(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function Mm(e,t,s){return Tt(e)==="y"?t!==!!s?["left","right"]:["right","left"]:t?["top","bottom"]:["bottom","top"]}function kf(e,t,s,o){let r=gr(e),n=Mm(e,s==="start",o);return r&&(n=n.map(l=>l+"-"+r),t&&(n=n.concat(n.map(Li)))),n}function dr(e){let t=bo(e);return Am[t]+e.slice(t.length)}function Tm(e){var t,s,o,r;return{top:(t=e.top)!=null?t:0,right:(s=e.right)!=null?s:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Cf(e){return typeof e!="number"?Tm(e):{top:e,right:e,bottom:e,left:e}}function js(e){let{x:t,y:s,width:o,height:r}=e;return{width:o,height:r,top:s,left:t,right:t+o,bottom:s+r,x:t,y:s}}var pr,xs,fr,hr,Qt,Am,Oi=c(()=>{pr=Math.min,xs=Math.max,fr=Math.round,hr=Math.floor,Qt=e=>({x:e,y:e}),Am={left:"right",right:"left",bottom:"top",top:"bottom"}});function Sf(e,t,s){let{reference:o,floating:r}=e,n=Tt(t),l=Rn(t),h=Pi(n),f=Pi(l),v=bo(t),C=gr(t),b=o[f]/2-r[f]/2;return{[n]:v==="top"||v==="left"?o[n]-r[h]:o[n]+o[h],[l]:o[l]+o[f]/2-r[f]/2+(C?b*(C==="end"?1:-1)*(s&&n==="y"?-1:1):0)}}async function Ef(e,t){var s;t===void 0&&(t={});let{x:o,y:r,platform:n,rects:l,elements:h,strategy:f}=e,{boundary:v="clippingAncestors",rootBoundary:C="viewport",elementContext:b="floating",altBoundary:S=!1,padding:A=0}=ur(t,e),M=Cf(A),F=h[S?b==="floating"?"reference":"floating":b],U=js(await n.getClippingRect({element:(s=await(n.isElement==null?void 0:n.isElement(F)))==null||s?F:F.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(h.floating)),boundary:v,rootBoundary:C,strategy:f})),Z=b==="floating"?{x:o,y:r,width:l.floating.width,height:l.floating.height}:l.reference,de=await(n.getOffsetParent==null?void 0:n.getOffsetParent(h.floating)),te=js(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:h,rect:Z,offsetParent:de,strategy:f}):Z),pe=Z.width?te.width/Z.width:0,ne=Z.height?te.height/Z.height:0,je=await(n.isElement==null?void 0:n.isElement(de))&&await(n.getScale==null?void 0:n.getScale(de))||{x:pe||ne||1,y:ne||pe||1};return{top:(U.top-te.top+M.top)/je.y,bottom:(te.bottom-U.bottom+M.bottom)/je.y,left:(U.left-te.left+M.left)/je.x,right:(te.right-U.right+M.right)/je.x}}async function Pm(e,t){let{placement:s,platform:o,elements:r}=e,n=await(o.isRTL==null?void 0:o.isRTL(r.floating)),l=bo(s),h=gr(s),f=Tt(s)==="y",v=Rm.has(l)?-1:1,C=n&&f?-1:1,b=ur(t,e),S,A=0,M;return typeof b=="number"?S=b:(S=b.mainAxis||0,A=b.crossAxis||0,M=b.alignmentAxis),h&&typeof M=="number"&&(A=h==="end"?M*-1:M),f?{x:A*C,y:S*v}:{x:S*v,y:A*C}}var Lm,$f,Af,Rm,Mf,Tf,Lf=c(()=>{Oi();Oi();Lm=50,$f=async(e,t,s)=>{let{placement:o="bottom",strategy:r="absolute",middleware:n=[],platform:l}=s,h=l.detectOverflow?l:{...l,detectOverflow:Ef},f=await(l.isRTL==null?void 0:l.isRTL(t)),v=await l.getElementRects({reference:e,floating:t,strategy:r}),{x:C,y:b}=Sf(v,o,f),S=o,A=0,M={};for(let O=0;O<n.length;O++){let F=n[O];if(!F)continue;let{name:U,fn:Z}=F,{x:de,y:te,data:pe,reset:ne}=await Z({x:C,y:b,initialPlacement:o,placement:S,strategy:r,middlewareData:M,rects:v,platform:h,elements:{reference:e,floating:t}});C=de??C,b=te??b,M[U]={...M[U],...pe},ne&&A<Lm&&(A++,typeof ne=="object"&&(ne.placement&&(S=ne.placement),ne.rects&&(v=ne.rects===!0?await l.getElementRects({reference:e,floating:t,strategy:r}):ne.rects),{x:C,y:b}=Sf(v,S,f)),O=-1)}return{x:C,y:b,placement:S,strategy:r,middlewareData:M}},Af=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var s,o;let{placement:r,middlewareData:n,rects:l,initialPlacement:h,platform:f,elements:v}=t,{mainAxis:C=!0,crossAxis:b=!0,fallbackPlacements:S,fallbackStrategy:A="bestFit",fallbackAxisSideDirection:M="none",flipAlignment:O=!0,...F}=ur(e,t);if((s=n.arrow)!=null&&s.alignmentOffset)return{};let U=bo(r),Z=Tt(h),de=bo(h)===h,te=await(f.isRTL==null?void 0:f.isRTL(v.floating)),pe=S||(de||!O?[dr(h)]:wf(h)),ne=M!=="none";!S&&ne&&pe.push(...kf(h,O,M,te));let je=[h,...pe],Xe=await f.detectOverflow(t,F),ft=[],Ne=((o=n.flip)==null?void 0:o.overflows)||[];if(C&&ft.push(Xe[U]),b){let ut=_f(r,l,te);ft.push(Xe[ut[0]],Xe[ut[1]])}if(Ne=[...Ne,{placement:r,overflows:ft}],!ft.every(ut=>ut<=0)){var Ms,ht;let ut=(((Ms=n.flip)==null?void 0:Ms.index)||0)+1,to=je[ut];if(to&&(!(b==="alignment"?Z!==Tt(to):!1)||Ne.every(Ue=>Tt(Ue.placement)===Z?Ue.overflows[0]>0:!0)))return{data:{index:ut,overflows:Ne},reset:{placement:to}};let as=(ht=Ne.filter(He=>He.overflows[0]<=0).sort((He,Ue)=>He.overflows[1]-Ue.overflows[1])[0])==null?void 0:ht.placement;if(!as)if(A==="bestFit"){var zo;as=(zo=Ne.filter(He=>{let Ue=Tt(He.placement);return!ne||Ue===Z||Ue==="y"}).map(He=>[He.placement,He.overflows.reduce((Ue,Fo)=>Ue+(Fo>0?Fo:0),0)]).sort((He,Ue)=>He[1]-Ue[1])[0])==null?void 0:zo[0]}else A==="initialPlacement"&&(as=h);if(r!==as)return{reset:{placement:as}}}return{}}}},Rm=new Set(["left","top"]);Mf=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var s,o;let{x:r,y:n,placement:l,middlewareData:h}=t,f=await Pm(t,e);return l===((s=h.offset)==null?void 0:s.placement)&&(o=h.arrow)!=null&&o.alignmentOffset?{}:{x:r+f.x,y:n+f.y,data:{...f,placement:l}}}}},Tf=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:s,y:o,placement:r,platform:n}=t,{mainAxis:l=!0,crossAxis:h=!1,limiter:f={fn:U=>{let{x:Z,y:de}=U;return{x:Z,y:de}}},...v}=ur(e,t),C=await n.detectOverflow(t,v),b=Tt(r),S=Ln(b),A=t[S],M=t[b],O=(U,Z)=>Ri(Z+C[U==="y"?"top":"left"],Z,Z-C[U==="y"?"bottom":"right"]);l&&(A=O(S,A)),h&&(M=O(b,M));let F=f.fn({...t,[S]:A,[b]:M});return{...F,data:{x:F.x-s,y:F.y-o,enabled:{[S]:l,[b]:h}}}}}}});function zi(){return typeof window<"u"}function yo(e){return Pf(e)?(e.nodeName||"").toLowerCase():"#document"}function Be(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function vt(e){var t;return(t=(Pf(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Pf(e){return zi()?e instanceof Node||e instanceof Be(e).Node:!1}function Qe(e){return zi()?e instanceof Element||e instanceof Be(e).Element:!1}function es(e){return zi()?e instanceof HTMLElement||e instanceof Be(e).HTMLElement:!1}function Rf(e){return!zi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Be(e).ShadowRoot}function mr(e){let{overflow:t,overflowX:s,overflowY:o,display:r}=nt(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+s)&&r!=="inline"&&r!=="contents"}function Of(e){return/^(table|td|th)$/.test(yo(e))}function br(e){if(typeof e.matches!="function")return!1;for(let t=0;t<Pn.length;)try{if(e.matches(Pn[t]))return!0;t++}catch{Pn.splice(t,1)}return!1}function Fi(e){let t=Qe(e)?nt(e):e;return Ns(t.transform)||Ns(t.translate)||Ns(t.scale)||Ns(t.rotate)||Ns(t.perspective)||!Di()&&(Ns(t.backdropFilter)||Ns(t.filter))||Om.test(t.willChange||"")||zm.test(t.contain||"")}function zf(e){let t=_s(e);for(;es(t)&&!Us(t);){if(Fi(t))return t;if(br(t))return null;t=_s(t)}return null}function Di(){return On==null&&(On=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),On}function Us(e){return/^(html|body|#document)$/.test(yo(e))}function nt(e){return Be(e).getComputedStyle(e)}function Vi(e){return Qe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function _s(e){if(yo(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Rf(e)&&e.host||vt(e);return Rf(t)?t.host:t}function Ff(e){let t=_s(e);return Us(t)?(e.ownerDocument||e).body||vt(e):es(t)&&mr(t)?t:Ff(t)}function Hs(e,t,s){var o;t===void 0&&(t=[]),s===void 0&&(s=!0);let r=Ff(e),n=r===((o=e.ownerDocument)==null?void 0:o.body)||r===vt(e),l=Be(r);if(n){let h=Ii(l);return t.concat(l,l.visualViewport||[],r&&mr(r)?r:[],h&&s?Hs(h):[])}else return t.concat(r,Hs(r,[],s))}function Ii(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Pn,Om,zm,Ns,On,Df=c(()=>{Pn=[":popover-open",":modal"];Om=/transform|translate|scale|rotate|perspective|filter/,zm=/paint|layout|strict|content/,Ns=e=>!!e&&e!=="none"});function Gf(e){let t=nt(e),s=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=es(e),n=r?e.offsetWidth:s,l=r?e.offsetHeight:o,h=fr(s)!==n||fr(o)!==l;return h&&(s=n,o=l),{width:s,height:o,$:h}}function Fn(e){return Qe(e)?e:e.contextElement}function yr(e){let t=Fn(e);if(!es(t))return Qt(1);let s=t.getBoundingClientRect(),{width:o,height:r,$:n}=Gf(t),l=(n?fr(s.width):s.width)/o,h=(n?fr(s.height):s.height)/r;return{x:l&&Number.isFinite(l)?l:1,y:h&&Number.isFinite(h)?h:1}}function Bf(e){let t=Be(e);return!Di()||!t.visualViewport?Fm:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Dm(e,t,s){return t===void 0&&(t=!1),!!s&&t&&s===Be(e)}function vr(e,t,s,o){t===void 0&&(t=!1),s===void 0&&(s=!1);let r=e.getBoundingClientRect(),n=Fn(e),l=t&&(!o||Qe(o))?yr(o||e):Qt(1),h=Dm(n,s,o)?Bf(n):Qt(0),f=(r.left+h.x)/l.x,v=(r.top+h.y)/l.y,C=r.width/l.x,b=r.height/l.y;if(n&&o){let S=Be(n),A=Qe(o)?Be(o):o,M=S,O=Ii(M);for(;O&&A!==M;){let F=yr(O),U=O.getBoundingClientRect(),Z=nt(O),de=U.left+(O.clientLeft+parseFloat(Z.paddingLeft))*F.x,te=U.top+(O.clientTop+parseFloat(Z.paddingTop))*F.y;f*=F.x,v*=F.y,C*=F.x,b*=F.y,f+=de,v+=te,M=Be(O),O=Ii(M)}}return js({width:C,height:b,x:f,y:v})}function Gi(e){return e.currentCSSZoom||1}function Bi(e,t){return t===void 0&&(t=e.getBoundingClientRect()),t.left+e.scrollLeft}function Wf(e,t){let s=e.getBoundingClientRect(),o=s.left+t.scrollLeft-Bi(e,s),r=s.top+t.scrollTop;return{x:o,y:r}}function Vm(e){let{elements:t,rect:s,offsetParent:o,strategy:r}=e,n=r==="fixed",l=vt(o);if(o===l)return s;let h={scrollLeft:0,scrollTop:0},f=Qt(1),v=0,C=0,b=es(o);if((b||!n)&&((yo(o)!=="body"||mr(l))&&(h=Vi(o)),b)){let A=vr(o);f=yr(o),v=A.x+o.clientLeft*f.x,C=A.y+o.clientTop*f.y}let S=!b&&!n?Wf(l,h):Qt(0);return!Qe(o)&&t&&(f=Qt(Gi(t.floating))),{width:s.width*f.x,height:s.height*f.y,x:s.x*f.x-h.scrollLeft*(b?f.x:1)+v+S.x,y:s.y*f.y-h.scrollTop*(b?f.y:1)+C+S.y}}function Im(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Gm(e){let t=Vi(e),s=e.ownerDocument.body||e,o=xs(e.scrollWidth,e.clientWidth,s.scrollWidth,s.clientWidth),r=xs(e.scrollHeight,e.clientHeight,s.scrollHeight,s.clientHeight),n=-t.scrollLeft+Bi(e),l=-t.scrollTop;return nt(s).direction==="rtl"&&(n+=xs(e.clientWidth,s.clientWidth)-o),{width:o,height:r,x:n,y:l}}function Wm(e,t,s){s===void 0&&(s="viewport");let o=s==="layoutViewport",r=Be(e),n=vt(e),l=r.visualViewport,h=n.clientWidth,f=n.clientHeight,v=0,C=0;if(l){let M=!Di()||t==="fixed";o?M||(v=-l.offsetLeft,C=-l.offsetTop):(h=l.width,f=l.height,M&&(v=l.offsetLeft,C=l.offsetTop))}let b=n.getBoundingClientRect(),S=Bi(n,b),A=r.document.compatMode==="BackCompat"?h-n.clientWidth:n.clientWidth-n.offsetWidth*Gi(n);if(S<=0&&A>0&&A/Gi(n.ownerDocument.body||n)<=Bm){let M=nt(n).scrollbarGutter;M&&M!=="auto"&&(h-=A)}return{width:h,height:f,x:v,y:C}}function jm(e,t){let s=vr(e,!0,t==="fixed"),o=s.top+e.clientTop,r=s.left+e.clientLeft,n=yr(e),l=e.clientWidth*n.x,h=e.clientHeight*n.y,f=r*n.x,v=o*n.y;return{width:l,height:h,x:f,y:v}}function Vf(e,t,s){let o;if(t==="viewport"||t==="layoutViewport")o=Wm(e,s,t);else if(t==="document")o=Gm(vt(e));else if(Qe(t))o=jm(t,s);else{let r=Bf(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return js(o)}function Nm(e,t){let s=t.get(e);if(s)return s;let o=Hs(e,[],!1).filter(h=>Qe(h)&&!Us(h)),r=null,n=nt(e).position==="fixed",l=n?_s(e):e;for(;Qe(l)&&!Us(l);){let h=nt(l),f=Fi(l),v=r?r.position:n?"fixed":"";if(!f&&(v==="fixed"||v==="absolute"&&h.position==="static")?o=o.filter(b=>b!==l):r=h,br(l)){let b=Hs(l,[],!1);o=o.filter(S=>!b.includes(S));break}l=_s(l)}return t.set(e,o),o}function Hm(e){let{element:t,boundary:s,rootBoundary:o,strategy:r}=e,l=[...s==="clippingAncestors"?br(t)?[]:Nm(t,this._c):[].concat(s),o],h=Vf(t,l[0],r),f=h.top,v=h.right,C=h.bottom,b=h.left;for(let S=1;S<l.length;S++){let A=Vf(t,l[S],r);f=xs(A.top,f),v=pr(A.right,v),C=pr(A.bottom,C),b=xs(A.left,b)}return{width:v-b,height:C-f,x:b,y:f}}function Um(e){let{width:t,height:s}=Gf(e);return{width:t,height:s}}function qm(e,t,s,o){let r=es(t),n=vt(t),l=s==="fixed",h=vr(e,!0,l,t),f={scrollLeft:0,scrollTop:0},v=0,C=0;if((r||!l)&&((yo(t)!=="body"||mr(n))&&(f=Vi(t)),r)){let A=vr(t,!0,l,t);v=A.x+t.clientLeft,C=A.y+t.clientTop}r||(v=Bi(n));let b=!r&&!l?Wf(n,f):Qt(0),S=Qe(t)?1:Gi(o);return{x:(h.left+f.scrollLeft-v-b.x)/S,y:(h.top+f.scrollTop-C-b.y)/S,width:h.width/S,height:h.height/S}}function zn(e){return nt(e).position==="static"}function If(e,t){if(!es(e)||nt(e).position==="fixed")return null;if(t)return t(e);let s=e.offsetParent;return vt(e)===s&&(s=s.ownerDocument.body),s}function jf(e,t){let s=Be(e);if(br(e))return s;if(!es(e)){let r=_s(e);for(;r&&!Us(r);){if(Qe(r)&&!zn(r))return r;r=_s(r)}return s}let o=If(e,t);for(;o&&Of(o)&&zn(o);)o=If(o,t);return o&&Us(o)&&zn(o)&&!Fi(o)?s:o||zf(e)||s}function Xm(e){return nt(e).direction==="rtl"}function Nf(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Km(e,t,s){let o=null,r,n=vt(e);function l(){var C;clearTimeout(r),(C=o)==null||C.disconnect(),o=null}function h(C,b){C===void 0&&(C=!1),b===void 0&&(b=1),l();let S=e.getBoundingClientRect(),{left:A,top:M,width:O,height:F}=S;if(C||t(),!O||!F)return;let U=hr(M),Z=hr(n.clientWidth-(A+O)),de=hr(n.clientHeight-(M+F)),te=hr(A),ne={rootMargin:-U+"px "+-Z+"px "+-de+"px "+-te+"px",threshold:Ri(0,b,1)||1},je=!0;function Xe(ft){let Ne=ft[0].intersectionRatio;if(!Nf(S,e.getBoundingClientRect()))return h();if(Ne!==b){if(!je)return h();Ne?h(!1,Ne):r=setTimeout(()=>{h(!1,1e-7)},1e3)}je=!1}try{o=new IntersectionObserver(Xe,{...ne,root:n.ownerDocument})}catch{o=new IntersectionObserver(Xe,ne)}o.observe(e)}let f=Be(e),v=()=>h(s);return f.addEventListener("resize",v),h(!0),()=>{f.removeEventListener("resize",v),l()}}function Hf(e,t,s,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:l=typeof ResizeObserver=="function",layoutShift:h=typeof IntersectionObserver=="function",animationFrame:f=!1}=o,v=Fn(e),C=r||n?[...v?Hs(v):[],...t?Hs(t):[]]:[];C.forEach(pe=>{r&&pe.addEventListener("scroll",s),n&&pe.addEventListener("resize",s)});let b=v&&h?Km(v,s,n):null,S=-1,A=null,M=-1,O=-1,F=!1;l&&(A=new ResizeObserver(pe=>{let ne=!1,je=!1;pe.forEach(Xe=>{let{target:ft,contentRect:Ne}=Xe;if(ft!==t){ne=!0,je=!0;return}F&&(F=!1,ne=!0);let{width:Ms,height:ht}=Ne;(Ms!==M||ht!==O)&&(ne=!0),M=Ms,O=ht}),ne&&(A&&t&&(A.unobserve(t),cancelAnimationFrame(S),S=requestAnimationFrame(()=>{var Xe;(Xe=A)==null||Xe.observe(t)}),F=je),s())}),v&&!f&&A.observe(v),t&&A.observe(t));let U,Z=null,de=!1;f&&te();function te(){let pe=vr(e);Z&&!Nf(Z,pe)&&s(),Z=pe,de||(U=requestAnimationFrame(te))}return s(),()=>{var pe;C.forEach(ne=>{r&&ne.removeEventListener("scroll",s),n&&ne.removeEventListener("resize",s)}),b?.(),(pe=A)==null||pe.disconnect(),A=null,f&&(de=!0,cancelAnimationFrame(U))}}var Fm,Bm,Zm,Ym,Wi,Uf,qf,Zf,Dn=c(()=>{Lf();Oi();Df();Fm=Qt(0);Bm=25;Zm=async function(e){let t=this.getOffsetParent||jf,s=this.getDimensions,o=await s(e.floating);return{reference:qm(e.reference,await t(e.floating),e.strategy,e.floating),floating:{x:0,y:0,width:o.width,height:o.height}}};Ym={convertOffsetParentRelativeRectToViewportRelativeRect:Vm,getDocumentElement:vt,getClippingRect:Hm,getOffsetParent:jf,getElementRects:Zm,getClientRects:Im,getDimensions:Um,getScale:yr,isElement:Qe,isRTL:Xm};Wi=Mf,Uf=Tf,qf=Af,Zf=(e,t,s)=>{let o=new Map,r=s??{},n={...Ym,...r.platform,_c:o};return $f(e,t,{...r,platform:n})}});var Xf,Yf=c(()=>{m();D();Xf=L`
  @layer base, reset, transitional-styles;

  @layer base {
    .menu-listbox {
      display: flex;
      flex-direction: column;
      overflow: auto;
      overscroll-behavior: contain;
    }
  }
`});var ji,Ni,Kf=c(()=>{m();Ni=class{constructor(t){d(this,ji,s=>{let o=s.composedPath()[0];if(!this.host.navigableItems.includes(o))return;let r=!1;if(s.key==="ArrowDown"){let n=this.host.navigableItems.indexOf(o)+1;this.host.navigableItems[n]?.focus(),r=!0}else if(s.key==="ArrowUp"){let n=this.host.navigableItems.indexOf(o)-1;this.host.navigableItems[n]?.focus(),r=!0}else if(s.key==="Home")this.host.navigableItems[0]?.focus(),r=!0;else if(s.key==="End")this.host.navigableItems[this.host.navigableItems.length-1]?.focus(),r=!0;else{let n=s.key.toLowerCase();if(n.length!==1)return;let l=n>="a"&&n<="z",h=n>="0"&&n<="9";(l||h)&&((this.host.typeaheadItems??this.host.navigableItems).find(v=>v.textContent?.trim().toLowerCase()?.startsWith(n))?.focus(),r=!0)}r&&(s.preventDefault(),s.stopPropagation())}),(this.host=t).addController(this)}hostConnected(){this.host.addEventListener("keydown",a(this,ji))}hostDisconnected(){this.host.removeEventListener("keydown",a(this,ji))}};ji=new WeakMap});var lt,Vn=c(()=>{m();J();Oe();lt=class extends B{};lt._regularSVG='<path d="M2.75 15.0938L9 20.25L21.25 3.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';lt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M21.7426 2.99442C22.2979 3.40452 22.4156 4.18717 22.0055 4.74251L10.0055 20.9925C9.80428 21.2651 9.50102 21.4442 9.16519 21.489C8.82937 21.5338 8.48975 21.4403 8.22412 21.23L2.22412 16.48C1.68285 16.0515 1.59144 15.2654 2.01994 14.7241C2.44845 14.1828 3.23461 14.0914 3.77588 14.5199L8.76236 18.4675L19.9945 3.2574C20.4046 2.70206 21.1872 2.58432 21.7426 2.99442Z" fill="currentColor"/>';lt._name="checkmark";lt._width=24;lt._height=24;lt._viewBox="0 0 24 24";lt=i([$("gds-icon-checkmark")],lt)});var Lt,Jf=c(()=>{m();J();Oe();Lt=class extends B{};Lt._regularSVG='<path d="M20 9L12 17L4 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';Lt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M3.46967 8.46967C3.76256 8.17678 4.23744 8.17678 4.53033 8.46967L12 15.9393L19.4697 8.46967C19.7626 8.17678 20.2374 8.17678 20.5303 8.46967C20.8232 8.76256 20.8232 9.23744 20.5303 9.53033L12.5303 17.5303C12.3897 17.671 12.1989 17.75 12 17.75C11.8011 17.75 11.6103 17.671 11.4697 17.5303L3.46967 9.53033C3.17678 9.23744 3.17678 8.76256 3.46967 8.46967Z" fill="currentColor"/>';Lt._name="chevron-bottom";Lt._width=24;Lt._height=24;Lt._viewBox="0 0 24 24";Lt=i([$("gds-icon-chevron-bottom")],Lt)});var Rt,Qf=c(()=>{m();J();Oe();Rt=class extends B{};Rt._regularSVG='<path d="M20 20L16.1265 16.1265M16.1265 16.1265C17.4385 14.8145 18.25 13.002 18.25 11C18.25 6.99594 15.0041 3.75 11 3.75C6.99594 3.75 3.75 6.99594 3.75 11C3.75 15.0041 6.99594 18.25 11 18.25C13.002 18.25 14.8145 17.4385 16.1265 16.1265Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';Rt._solidSVG='<path d="M11 16C13.7614 16 16 13.7614 16 11C16 8.23858 13.7614 6 11 6C8.23858 6 6 8.23858 6 11C6 13.7614 8.23858 16 11 16Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11 4.5C7.41015 4.5 4.5 7.41015 4.5 11C4.5 14.5899 7.41015 17.5 11 17.5C12.7951 17.5 14.4191 16.7733 15.5962 15.5962C16.7733 14.4191 17.5 12.7951 17.5 11C17.5 7.41015 14.5899 4.5 11 4.5ZM3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11C19 12.9388 18.3096 14.7174 17.1624 16.1017L20.7803 19.7197C21.0732 20.0126 21.0732 20.4874 20.7803 20.7803C20.4874 21.0732 20.0126 21.0732 19.7197 20.7803L16.1017 17.1624C14.7174 18.3096 12.9388 19 11 19C6.58172 19 3 15.4183 3 11Z" fill="currentColor"/>';Rt._name="magnifying-glass";Rt._width=24;Rt._height=24;Rt._viewBox="0 0 24 24";Rt=i([$("gds-icon-magnifying-glass")],Rt)});var Pt,eh=c(()=>{m();J();Oe();Pt=class extends B{};Pt._regularSVG='<path d="M6.75 12H17.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';Pt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M6 12C6 11.5858 6.33579 11.25 6.75 11.25H17.25C17.6642 11.25 18 11.5858 18 12C18 12.4142 17.6642 12.75 17.25 12.75H6.75C6.33579 12.75 6 12.4142 6 12Z" fill="currentColor"/>';Pt._name="minus-small";Pt._width=24;Pt._height=24;Pt._viewBox="0 0 24 24";Pt=i([$("gds-icon-minus-small")],Pt)});var Jm,th,sh=c(()=>{m();D();Jm=L`
  @layer base, reset, transitional-styles;
  @layer base {
    :host {
      display: contents;
    }

    :host > div:not([hidden]) {
      display: contents;
    }

    :host([open]) dialog {
      opacity: 1;
      box-sizing: border-box;
      visibility: visible;

      /* translate rather than transform, since Floating UI positions the dialog with transform */
    }
      @starting-style {

    :host([open]) dialog {
        opacity: 0;
        translate: 0 calc(-1 * var(--gds-sys-space-xs));
    }
      }

    dialog {
      display: flex;
      flex-direction: column;
      inset: auto;
      position: fixed;
      overflow: hidden;
      padding: 0px;
      box-sizing: border-box;
      right: 0;
      margin: 0;
      box-shadow: var(--gds-sys-shadow-l-01);
      border: var(--gds-sys-space-5xs) solid
        var(--gds-sys-color-border-neutral-02);
      border-radius: var(--gds-sys-radius-s);
      overscroll-behavior: contain;
      /* overlay keeps the closed dialog in the top layer until it has faded out */
      transition-property: opacity, translate, overlay;
      transition-behavior: allow-discrete;
      transition-duration: 0ms;
      transition-timing-function: cubic-bezier(
        var(--gds-sys-motion-easing-ease-out)
      );
    }

    dialog.closing {
      opacity: 0;
      translate: 0 calc(-1 * var(--gds-sys-space-xs));
    }

    @media (prefers-reduced-motion: reduce) {
      dialog {
        transition: none;
      }
    }

    :host([nonmodal]) dialog {
      z-index: 1;
    }

    @media (max-width: 576px) {
      dialog.use-modal-in-mobile {
        border-radius: var(--gds-sys-radius-m) var(--gds-sys-radius-m) 0 0;
        transition: transform 0ms ease;
        min-width: 100vw;
        position: fixed;
        bottom: 0;
        left: 0;

        padding-bottom: 0;

        transform: translateY(0);
      }
        @starting-style {
      dialog.use-modal-in-mobile {
          transform: translateY(100%);
      }
        }

        dialog.use-modal-in-mobile::backdrop {
          background-color: rgba(0, 0, 0, 0.3);
          display: block;
          position: fixed;
          opacity: 1;
          transition: opacity 0ms ease;
        }
          @starting-style {

        dialog.use-modal-in-mobile::backdrop {
            opacity: 0;
        }
          }
    }

    @media (min-width: 577px) {
      header {
        display: none;
      }
    }

    header {
      display: none;
    }

    dialog:not(.has-backdrop)::backdrop {
      background-color: transparent;
      display: block;
      position: fixed;
    }
  }
`,th=Jm});function oh(e){let t=window.devicePixelRatio||1;return Math.round(e*t)/t}function Qm(e,t,s){let o=e.nodeName.startsWith("GDS-")?"gds-aria-expanded":"aria-expanded";e.setAttribute(o,String(t));let r=["A","BUTTON","INPUT","TEXTAREA"];e.nodeName.startsWith("GDS-")||r.includes(e.nodeName)||(e.setAttribute("tabindex","0"),e.setAttribute("role","button"));let l=e.nodeName.startsWith("GDS-")?"gds-aria-haspopup":"aria-haspopup";e.getAttribute(l)===null&&e.setAttribute(l,s)}var Me,rh,qs,qi,ks,xo,xr,Zi,Xi,Hi,ih,ah,Yi,_r,ws,In,Gn,nh,Bn,Wn,Ki,Ji,Ui,vo,Qi,wr,j,lh=c(()=>{m();ke();le();Xt();Dn();_e();J();fs();Vs();St();Ws();sh();j=class extends I{constructor(){super(...arguments),d(this,Me),this.open=!1,this.popupRole="dialog",this.label=void 0,this.placement="bottom-start",this.disableMobileStyles=!1,this.disableScrollClose=!1,this.autofocus=!1,this.calcMinWidth=e=>`${e.offsetWidth}px`,this.calcMaxWidth=e=>"auto",this.calcMinHeight=e=>"auto",this.calcMaxHeight=e=>`${window.innerHeight-16}px`,this.nonmodal=!1,this.floatingUIMiddleware=j.DefaultMiddleware,this._trigger=void 0,this._anchor=void 0,this._isVirtKbVisible=!1,this._isClosing=!1,d(this,qs),d(this,qi,!1),d(this,ks),d(this,xo),d(this,xr),d(this,Zi,0),d(this,Xi,()=>{this._isVirtKbVisible=!1}),d(this,_r,()=>{a(this,ws).call(this,"cancel")&&(this.open=!1)}),d(this,ws,e=>{let t=e==="show";return this.dispatchCustomEvent("gds-ui-state",{detail:{open:t,reason:e},bubbles:!1,composed:!1,cancelable:!0})}),d(this,In,e=>{e.stopPropagation(),e.preventDefault(),a(this,ws).call(this,"close")&&(this.open=!1,setTimeout(()=>this._trigger?.focus(),250))}),d(this,Ki,e=>{(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.open=!0,a(this,ws).call(this,"show")),e.key==="Escape"&&this.open&&a(this,_r).call(this)}),d(this,Ji,e=>{e.preventDefault(),a(this,ws).call(this,this.open?"close":"show")&&(this.open=!this.open)}),d(this,Ui,()=>{let e=this._elDefaultSlot?.assignedElements()[0];this.updateComplete.then(()=>{this.open&&e?.focus({preventScroll:!0})})}),d(this,vo,()=>{clearTimeout(a(this,xr)),w(this,xr,void 0)}),d(this,Qi,e=>{let t=e,s=this._elDialog;if((t.clientX>0||t.clientY>0)&&s&&this.open){let r=s.getBoundingClientRect();!(r.top<=t.clientY&&t.clientY<=r.top+r.height&&r.left<=t.clientX&&t.clientX<=r.left+r.width)&&a(this,ws).call(this,"close")&&(this.open=!1)}}),d(this,wr,()=>{this.open&&!this.disableScrollClose&&window.innerWidth>767&&a(this,ws).call(this,"close")&&(this.open=!1)})}_handleTriggerRefChanged(){this.triggerRef?.then(e=>{e&&(this._trigger=e)})}_handleAnchorRefChanged(){this.anchorRef?.then(e=>{e&&(this._anchor=e)})}_handleTriggerChanged(){g(this,Me,Gn).call(this),g(this,Me,Bn).call(this)}_handleAnchorChanged(){g(this,Me,Wn).call(this)}connectedCallback(){super.connectedCallback(),qe.instance.apply(this,"gds-popover"),g(this,Me,Gn).call(this),this._handleOpenChange(),this.addEventListener("keydown",a(this,vo),!0),this.addEventListener("pointerdown",a(this,vo),!0),this.addEventListener("keydown",e=>{e.key==="Escape"&&this.open&&(a(this,_r).call(this),e.stopPropagation(),e.preventDefault())}),this.addEventListener("focusin",e=>{let t=e.target;t!==this&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"?(g(this,Me,Hi).call(this),this._isVirtKbVisible=!0):(g(this,Me,Hi).call(this),window.addEventListener("pointerup",a(this,Xi),{once:!0})))}),this.addEventListener("blurin",e=>{this._isVirtKbVisible=!1})}disconnectedCallback(){super.disconnectedCallback(),g(this,Me,nh).call(this),g(this,Me,Yi).call(this),g(this,Me,Hi).call(this),window.removeEventListener("scroll",a(this,wr))}render(){return _`<slot
        name="trigger"
        @slotchange=${g(this,Me,rh)}
      ></slot>
      <div ?hidden="${!this.open&&!this._isClosing}">
        <dialog
          class="${ce({closing:this._isClosing,"v-kb-visible":this._isVirtKbVisible,"use-modal-in-mobile":!this.disableMobileStyles,"has-backdrop":!!(this.backdrop&&this.backdrop==="true")})}"
          ?inert="${!this.open}"
          @close=${()=>this.open&&a(this,_r).call(this)}
        >
          <header>
            <h2>${this.label}</h2>
            <gds-button
              @click=${a(this,In)}
              class="close"
              label="${ie("Close")}"
              size="small"
              rank="tertiary"
            >
              <gds-icon-cross-small></gds-icon-cross-small>
            </gds-button>
          </header>
          <slot></slot>
        </dialog>
      </div>`}_handleOpenChange(){this._isClosing=!this.open&&!!this._elDialog?.open,this.updateComplete.then(()=>{g(this,Me,Bn).call(this),this.open?(this.nonmodal?this._elDialog?.setAttribute("open","true"):this._elDialog?.showModal(),this.autofocus&&(a(this,Ui).call(this),a(this,vo).call(this),w(this,xr,setTimeout(()=>a(this,Ui).call(this),250))),requestAnimationFrame(()=>{a(this,ks)&&(a(this,ks).show=!0)}),setTimeout(()=>g(this,Me,ah).call(this),0),window.addEventListener("scroll",a(this,wr),{passive:!0})):(a(this,vo).call(this),g(this,Me,ih).call(this),g(this,Me,Yi).call(this),window.removeEventListener("scroll",a(this,wr)),a(this,ks)&&(a(this,ks).show=!1))})}_handleBackdropChange(){let e=this.parentElement?.getRootNode();!this.backdrop||!e||w(this,ks,e.querySelector(this.backdrop))}_handleMobileLayout(e){var t;w(this,qi,e),e&&!this.disableMobileStyles?((t=a(this,qs))==null||t.call(this),this._elDialog?.style.removeProperty("left"),this._elDialog?.style.removeProperty("top"),this._elDialog?.style.removeProperty("right"),this._elDialog?.style.removeProperty("bottom"),this._elDialog?.style.removeProperty("transform"),this._elDialog?.style.removeProperty("minWidth"),this._elDialog?.style.removeProperty("min-width")):this.updateComplete.then(()=>{g(this,Me,Wn).call(this)})}};Me=new WeakSet;rh=function(){this._elTriggerSlot&&this._elTriggerSlot.assignedElements()[0]&&(this._trigger=this._elTriggerSlot.assignedElements()[0],this._anchor=this._elTriggerSlot.assignedElements()[0])};qs=new WeakMap;qi=new WeakMap;ks=new WeakMap;xo=new WeakMap;xr=new WeakMap;Zi=new WeakMap;Xi=new WeakMap;Hi=function(){window.removeEventListener("pointerup",a(this,Xi))};ih=async function(){let e=this._elDialog;if(!e)return;e.close();let t=++jt(this,Zi)._;await Promise.allSettled(e.getAnimations().map(s=>s.finished)),!(this.open||t!==a(this,Zi))&&(this._isClosing=!1)};ah=function(){!this.open||!this.isConnected||(g(this,Me,Yi).call(this),w(this,xo,(this.nonmodal?a(this,ks):this._elDialog)||document),a(this,xo).addEventListener("click",a(this,Qi),!0))};Yi=function(){a(this,xo)?.removeEventListener("click",a(this,Qi),!0),w(this,xo,void 0)};_r=new WeakMap;ws=new WeakMap;In=new WeakMap;Gn=function(){this._trigger?.addEventListener("keydown",a(this,Ki)),this._trigger?.addEventListener("click",a(this,Ji))};nh=function(){var e;this._trigger?.removeEventListener("keydown",a(this,Ki)),this._trigger?.removeEventListener("click",a(this,Ji)),(e=a(this,qs))==null||e.call(this)};Bn=function(){this._trigger&&Qm(this._trigger,this.open,this.popupRole)};Wn=function(){if(!this._anchor||!this._elDialog)return;let e=this._anchor,t=this._elDialog;!e||!t||a(this,qi)&&!this.disableMobileStyles||(a(this,qs)&&a(this,qs).call(this),w(this,qs,Hf(e,t,()=>{Object.assign(t.style,{minWidth:this.calcMinWidth(e),maxWidth:this.calcMaxWidth(e),minHeight:this.calcMinHeight(e),maxHeight:this.calcMaxHeight(e)}),Zf(e,t,{placement:this.placement,middleware:this.floatingUIMiddleware,strategy:"fixed"}).then(({x:s,y:o})=>Object.assign(t.style,{left:"0",top:"0",right:"auto",bottom:"auto",transform:`translate3d(${oh(s)}px, ${oh(o)}px, 0)`}))})))};Ki=new WeakMap;Ji=new WeakMap;Ui=new WeakMap;vo=new WeakMap;Qi=new WeakMap;wr=new WeakMap;j.styles=th;j.DefaultMiddleware=[Wi(8),Uf({crossAxis:!0,padding:8})];i([p({type:Boolean,reflect:!0})],j.prototype,"open",2);i([p({attribute:"popup-role"})],j.prototype,"popupRole",2);i([p({attribute:!1})],j.prototype,"triggerRef",2);i([p({attribute:!1})],j.prototype,"anchorRef",2);i([p()],j.prototype,"label",2);i([p()],j.prototype,"placement",2);i([p({type:Boolean})],j.prototype,"disableMobileStyles",2);i([p({type:Boolean})],j.prototype,"disableScrollClose",2);i([p({type:Boolean})],j.prototype,"autofocus",2);i([p({attribute:!1})],j.prototype,"calcMinWidth",2);i([p({attribute:!1})],j.prototype,"calcMaxWidth",2);i([p({attribute:!1})],j.prototype,"calcMinHeight",2);i([p({attribute:!1})],j.prototype,"calcMaxHeight",2);i([p({type:Boolean,reflect:!0})],j.prototype,"nonmodal",2);i([p()],j.prototype,"backdrop",2);i([p({attribute:!1})],j.prototype,"floatingUIMiddleware",2);i([se()],j.prototype,"_trigger",2);i([se()],j.prototype,"_anchor",2);i([se()],j.prototype,"_isVirtKbVisible",2);i([se()],j.prototype,"_isClosing",2);i([ee("slot:not([name])")],j.prototype,"_elDefaultSlot",2);i([ee('slot[name="trigger"]')],j.prototype,"_elTriggerSlot",2);i([ee("dialog")],j.prototype,"_elDialog",2);i([Q("triggerRef")],j.prototype,"_handleTriggerRefChanged",1);i([Q("anchorRef")],j.prototype,"_handleAnchorRefChanged",1);i([Q("_trigger")],j.prototype,"_handleTriggerChanged",1);i([Q("_anchor")],j.prototype,"_handleAnchorChanged",1);i([Q("open")],j.prototype,"_handleOpenChange",1);i([Q("backdrop")],j.prototype,"_handleBackdropChange",1);i([jc("(max-width: 576px)")],j.prototype,"_handleMobileLayout",1);j=i([$("gds-popover",{dependsOn:[ye]}),Se({labelledBy:"dialog",describedBy:"dialog"}),Ae()],j)});var eb,ch,dh=c(()=>{m();D();eb=L`
  @layer base, reset;

  /* Unlayered, like the rule it overrides in form-control-host.style.ts. An
     unlayered rule always beats a layered one, so this override would never
     apply if it stayed inside @layer base below. See #3300. */
  :host {
    isolation: auto;
    contain: none;
  }

  @layer base {
    #field::part(_base) {
      cursor: pointer;
      block-size: auto;
    }

    #clear-btn {
      margin-top: calc(-1 * var(--gds-sys-space-xs));
      margin-bottom: calc(-1 * var(--gds-sys-space-xs));
    }

    button#trigger {
      flex: 0 1 100%;
      cursor: pointer;

      /* This prevents overflow when the text is too long */
      display: grid;
    }

    #trigger:focus {
      outline: none;
    }

    slot[name='trigger'] > span {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    input[type='text'].native-control::placeholder {
      font-family: inherit;
      font-weight: var(--gds-sys-text-weight-book);
      color: var(--gds-sys-color-content-disabled-01);
    }

    .menu-wrap {
      overflow: auto;
      padding: var(--gds-sys-space-m);
      display: flex;
      flex-direction: column;
      gap: var(--gds-sys-space-xl);
      border-radius: var(--gds-sys-radius-s);
    }

    /* Drawn inside the edge, since the popover clips anything outside it */
    .menu-wrap:focus-visible {
      outline: var(--gds-sys-space-4xs) solid
        var(--gds-sys-color-content-neutral-01);
      outline-offset: calc(-1 * var(--gds-sys-space-4xs));
    }

    .menu-listbox {
      margin: calc(var(--gds-sys-space-s) * -1);
    }

    #no-results {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: var(--gds-sys-space-2xs);
      padding: var(--gds-sys-space-xs) var(--gds-sys-space-m) var(--gds-sys-space-s);
      color: var(--gds-sys-color-content-neutral-01);
    }

    #no-results p {
      margin: 0;
      font: var(--gds-sys-text-detail-m-regular);
    }

    #no-results p.subdued {
      font: var(--gds-sys-text-detail-s-book);
      color: var(--gds-sys-color-content-neutral-02);
    }

    /* Drawn as a pseudo-element, since a listbox can only own options and groups */
    #select-all::after {
      content: '';
      display: block;
      border-top: 1px solid var(--gds-sys-color-border-neutral-02);
      margin: var(--gds-sys-space-2xs) var(--gds-sys-space-s);
    }

    .chevron {
      transition: transform 0ms
        cubic-bezier(var(--gds-sys-motion-easing-ease-out));
    }

    :host([open]) .chevron {
      transform: rotate(180deg);
    }

    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }
  }
`,ch=eb});var tb,ph,fh=c(()=>{m();D();tb=L`
  @layer base, reset;

  @layer base {
    :host .item {
      display: flex;
      align-items: center;
      user-select: none;
      padding-inline: var(--gds-sys-space-s);
      padding-block: var(--gds-sys-space-xs);
      cursor: pointer;
      font: var(--gds-sys-text-detail-m-regular);
      gap: 1ch;
      max-width: 100%;
      box-sizing: border-box;
      position: relative;
      z-index: 0;
    }

      :is(:host .item)::before {
        content: ' ';
        display: flex;
        inset: var(--gds-sys-space-4xs);
        position: absolute;
        border-radius: var(--gds-sys-space-xs);
        opacity: 0;
        pointer-events: none;
        z-index: -1;
      }

    :host(:focus-visible) {
      outline: none;
    }

    :host(:focus-visible) .item::before {
      border: var(--gds-sys-space-4xs) solid currentColor;
      opacity: 1;
    }

    .item__trail.--occupied {
      display: flex;
      align-items: center;
      gap: var(--gds-sys-space-xs);
      flex-shrink: 0;
      margin-inline-start: auto;
    }

    :host([inert]) {
      display: none;
    }
  }
`,ph=tb});var hh,sb,uh=c(()=>{m();J();hh=()=>_`<slot
    name="trail"
    class="item__trail"
    @slotchange=${sb}
  ></slot>`,sb=e=>{let t=e.currentTarget;t.classList.toggle("--occupied",t.assignedElements({flatten:!0}).length>0)}});var gh,ob,mh=c(()=>{m();Xt();Ct();J();gh=e=>ob({...e,type:"checkbox"}),ob=e=>{let{type:t,checked:s,indeterminate:o,disabled:r,readonly:n,invalid:l}=e;return _`
    <div class="rbcb ${ce({"rbcb--checkbox":t==="checkbox","rbcb--radio":t==="radio","--checked":s,"--indeterminate":o,"--disabled":r,"--readonly":n,"--invalid":l})}">
      <div class="rbcb__perimeter"></div>
      <div class="rbcb__toggle">
        ${X(t==="checkbox",()=>_`
            <gds-icon-minus-small
              class=${ce({rbcb__icon:!0,"rbcb__icon--visible":o})}
              stroke="4"
            ></gds-icon-minus-small>
            <gds-icon-checkmark
              class=${ce({rbcb__icon:!0,"rbcb__icon--visible":s})}
              stroke="4"
            ></gds-icon-checkmark>
          `)}
      </div>
    </div>
  `}});var bh,yh=c(()=>{m();bh=e=>{class t extends e{focus(o){this.setAttribute("tabindex","0"),super.focus(o)}connectedCallback(){super.connectedCallback(),this.addEventListener("blur",o=>{this.setAttribute("tabindex","-1"),this.dispatchEvent(new FocusEvent("gds-blur",{bubbles:!1,composed:!0,relatedTarget:o.relatedTarget}))}),this.addEventListener("focus",o=>{this.dispatchEvent(new FocusEvent("gds-focus",{bubbles:!1,composed:!0,relatedTarget:o.relatedTarget}))})}}return t}});var kr,ea,jn,rb,Ze,ta=c(()=>{m();D();le();_e();J();fh();uh();Gc();mh();we();fs();Vs();yh();Vn();rb=L`
  .item { touch-action: manipulation; min-height: 44px; }
  .option-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .selection-mark { display: grid; place-items: center; flex: 0 0 20px; margin-inline-start: auto; color: var(--gds-sys-color-content-neutral-01); pointer-events: none; }
  .item .rbcb {
    flex-shrink: 0;
    margin-inline-end: var(--gds-sys-space-4xs);
    margin-block-start: 2px;
  }
`,Ze=class extends bh(I){constructor(){super(),d(this,ea),d(this,kr,!1),this.selected=!1,this.isPlaceholder=!1,this._forceCheckbox=!1,this._indeterminate=!1,this.addEventListener("click",g(this,ea,jn)),this.addEventListener("keydown",e=>{e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),g(this,ea,jn).call(this,e))})}get hidden(){return a(this,kr)}set hidden(e){let t=e.toString();w(this,kr,t==="true"),a(this,kr)?this.setAttribute("inert",""):this.removeAttribute("inert")}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("tabindex","-1"),this.updateComplete.then(()=>{this.isPlaceholder&&(this.hidden=!0),qe.instance.apply(this,"gds-option")})}get parentElement(){return super.parentElement}_handlePlaceholderStatusChange(){this.isPlaceholder?this.hidden=!0:this.hidden=!1}render(){let e=this._forceCheckbox||this.parentElement?.multiple;e||(this.selected?this.setAttribute("highlighted",""):this.removeAttribute("highlighted"));let t={checked:this.selected,indeterminate:this._indeterminate,disabled:!1,readonly:!1,invalid:!1};return _`<div class="item">
      ${e?gh(t):null}
      <span class="option-label"><slot></slot></span>
      ${e?null:_`<span class="selection-mark" aria-hidden="true">${this.selected?_`<gds-icon-checkmark size="m" stroke="2"></gds-icon-checkmark>`:null}</span>`}
      ${hh()}
    </div>`}};kr=new WeakMap;ea=new WeakSet;jn=function(e){e.stopPropagation(),this.dispatchCustomEvent("gds-select",{bubbles:!0,composed:!0,detail:{value:this.value}})};Ze.styles=[N,Ic,ph,rb];i([p()],Ze.prototype,"value",2);i([p({type:Boolean,reflect:!0})],Ze.prototype,"hidden",1);i([p({attribute:"aria-selected",reflect:!0,converter:{fromAttribute:e=>e==="true",toAttribute:e=>e?"true":"false"}})],Ze.prototype,"selected",2);i([p({type:Boolean,reflect:!0})],Ze.prototype,"isPlaceholder",2);i([p({attribute:!1})],Ze.prototype,"_forceCheckbox",2);i([p({attribute:!1})],Ze.prototype,"_indeterminate",2);i([Q("isPlaceholder")],Ze.prototype,"_handlePlaceholderStatusChange",1);Ze=i([$("gds-option",{dependsOn:[lt]})],Ze)});var Zs,Nn,Cs,sa,oa,ve,vh,Hn,Un,qn,Zn,Xn,ra,Yn,Ss,Kn,Jn,ia,Qn,el,tl,sl,ol,rl,xh,_h,_o,wo,il,al,nl,Cr,Xs,wh,kh,Ch,ko,na,oe,aa,Sh=c(()=>{m();ke();D();le();Is();pn();Ct();Dn();wi();ki();Ei();J();$i();Yf();we();fs();Kf();St();ja();hs();Ke();tr();Vn();Jf();Ws();Qf();eh();lh();dh();ta();ta();oe=class extends he{constructor(){super(),d(this,ve),this.supportingText="",this.open=!1,this.searchable=!1,this.multiple=!1,this.showSelectAll=!1,this.clearable=!1,this.combobox=!1,this.compareWith=(e,t)=>e===t,this.searchFilter=(e,t)=>(t.textContent??"").toLowerCase().includes(e.toLowerCase()),this.syncPopoverWidth=!1,this.maxHeight=500,this.size="medium",this.hideLabel=!1,this.plain=!1,this.disableMobileStyles=!1,this.showExtendedSupportingText=!1,d(this,Zs),d(this,Nn),d(this,Cs,!1),d(this,sa,()=>w(this,Cs,!0)),d(this,oa,()=>w(this,Cs,!1)),this._showNoResults=!1,this._isFiltering=!1,d(this,qn,()=>{let e=g(this,ve,Un).call(this);return _`<gds-option
      id="select-all"
      aria-checked=${e==="some"?"mixed":String(e==="all")}
      .selected=${e==="all"}
      ._forceCheckbox=${!0}
      ._indeterminate=${e==="some"}
      >${ie("Select all")}</gds-option
    >`}),d(this,Zn,()=>_`
      <input
        id="trigger"
        role="combobox"
        class="native-control"
        aria-expanded="${this.open}"
        aria-owns="listbox"
        aria-haspopup="listbox"
        aria-controls="listbox"
        placeholder="${this.placeholder?.innerHTML}"
        name="trigger"
        aria-label="${this.label} ${this.displayValue}"
        aria-describedby="supporting-text extended-supporting-text sub-label message"
        aria-invalid="${this.invalid}"
        aria-required="${this.required}"
        aria-disabled="${this.disabled}"
        .value=${this.value}
        ?readonly=${this.readonly}
        @click=${e=>{e.stopImmediatePropagation()}}
        @input=${e=>{this.readonly||(g(this,ve,Xs).call(this,e.target.value,{emitChange:!1}),a(this,ia).call(this,e),a(this,Ss).call(this,!0,"show")&&(this.open=!0))}}
        @keydown=${e=>{this.readonly||(e.key==="ArrowDown"&&(e.preventDefault(),a(this,Ss).call(this,!0,"show")&&(this.open=!0),this.updateComplete.then(()=>a(this,_o).call(this))),e.key==="Enter"&&g(this,ve,Xs).call(this,this.value,{emitInput:!1}))}}
      />
    `),d(this,Xn,()=>_`
      <button
        id="trigger"
        role="combobox"
        class="native-control"
        aria-expanded="${this.open}"
        aria-owns="listbox"
        aria-haspopup="listbox"
        aria-controls="listbox"
        name="trigger"
        aria-label="${this.label}"
        aria-describedby="supporting-text extended-supporting-text sub-label message"
        aria-invalid="${this.invalid}"
        aria-required="${this.required}"
        aria-disabled="${this.disabled}"
        aria-readonly="${this.readonly}"
      >
        <slot name="trigger">
          <span>${_i(this.displayValue)}</span>
        </slot>
      </button>
    `),d(this,ra,e=>{this.open||this.dispatchCustomEvent("gds-blur",{detail:{relatedTarget:e.relatedTarget},bubbles:!1,composed:!0})}),d(this,Yn,e=>{if(this.combobox){let s=e.getBoundingClientRect(),r=window.innerHeight-s.bottom,n=s.top,l=Math.min(n,this.maxHeight);return r>n&&(l=Math.min(r,this.maxHeight)),`${l-16}px`}return`${Math.min(window.innerHeight,this.maxHeight)-16}px`}),d(this,Ss,(e,t)=>this.dispatchCustomEvent("gds-ui-state",{detail:{reason:t,open:e},bubbles:!1,composed:!1})),d(this,Kn,e=>{if(this.readonly&&e.detail.open){e.preventDefault();return}a(this,Ss).call(this,e.detail.open,e.detail.reason)?this.open=e.detail.open:e.preventDefault()}),d(this,Jn,e=>{e.preventDefault(),e.stopPropagation(),g(this,ve,Xs).call(this,void 0,{beforeDispatch:()=>this.dispatchCustomEvent("gds-input-cleared",{bubbles:!0,composed:!0})})}),d(this,ia,e=>{if(!e.currentTarget)return;e.stopPropagation();let t=e.currentTarget;!this.dispatchCustomEvent("gds-filter-input",{detail:{value:t.value}})||(this.options.forEach(o=>o.hidden=!1),t.value&&this.options.filter(r=>!this.searchFilter(t.value,r)).forEach(r=>r.hidden=!0)),g(this,ve,Qn).call(this,t.value)}),d(this,el,()=>{this._elSearchInput?.focus()}),d(this,tl,e=>{(e.key==="ArrowDown"||e.key==="Tab")&&(e.preventDefault(),a(this,_o).call(this))}),d(this,sl,e=>{if(e.key==="Tab"&&this.searchable){e.preventDefault(),this._elSearchInput?.focus();return}}),d(this,ol,e=>{let t=this._elTriggerBtn;t&&(t.ariaActiveDescendantElement=e.target)}),d(this,rl,e=>{let t=e.target;if(t===this._elSelectAll){g(this,ve,Xs).call(this,g(this,ve,Un).call(this)==="all"?[]:this.options.map(s=>s.value));return}this.options.includes(t)&&(this.multiple?g(this,ve,Xs).call(this,g(this,ve,xh).call(this,t)):g(this,ve,Xs).call(this,t.value,{beforeDispatch:()=>{if(a(this,Ss).call(this,!1,"close")){let s=a(this,Cs);this.open=!1,this.updateComplete.then(async()=>{if(await(this.shadowRoot?.querySelector('[gds-element="gds-popover"]')||this.shadowRoot?.querySelector("gds-popover"))?.updateComplete,this.open||!this.isConnected)return;let r=this.getRootNode().activeElement;r&&r!==this&&r!==document.body&&!this.contains(r)||(s?a(this,Cs)&&this._elTriggerBtn?.blur():this._elTriggerBtn?.focus({preventScroll:!0}))})}}}))}),d(this,_o,()=>{this.updateComplete.then(()=>{let e=this.navigableItems;(e.find(s=>s.selected)||e[0])?.focus(a(this,Cs)?{focusVisible:!1,preventScroll:!0}:{preventScroll:!0})})}),d(this,wo,!1),d(this,il,()=>{w(this,wo,!0),window.addEventListener("pointerup",()=>w(this,wo,!1),{once:!0})}),d(this,al,()=>{a(this,wo)||(this.searchable&&!a(this,Cs)?this._elSearchInput?.focus():a(this,_o).call(this))}),d(this,nl,()=>{a(this,wo)||a(this,_o).call(this)}),d(this,Cr,!1),d(this,ko,e=>{e instanceof FocusEvent&&e.relatedTarget&&!this.contains(e.relatedTarget)&&a(this,Ss).call(this,!1,"close")&&(this.open=!1)}),d(this,na,e=>{e.key==="Tab"&&!this.searchable&&a(this,Ss).call(this,!1,"close")&&(e.preventDefault(),this.open=!1,this._elTriggerBtn?.focus())}),new Ni(this)}get type(){return"gds-dropdown"}get options(){return a(this,Zs)?Array.from(a(this,Zs)).filter(e=>!e.hasAttribute("isplaceholder")):[]}get placeholder(){if(a(this,Zs))return Array.from(a(this,Zs)).find(e=>e.hasAttribute("isplaceholder"))}get displayValue(){if(this.value===void 0)return this.placeholder?.textContent?.trim()||"";let e;return Array.isArray(this.value)?e=this.value.slice(0,5).reduce((t,s)=>t+this.options.find(o=>this.compareWith(o.value,s))?.textContent?.trim()+", ","").slice(0,-2).replace(/(.{25})(.*)/,"$1..."):e=this.options.find(t=>this.compareWith(t.value,this.value))?.textContent?.trim(),e||this.placeholder?.textContent?.trim()||""}focus(){this._getValidityAnchor().focus()}test_getFieldElement(){return this.shadowRoot?.querySelector("#field")}get navigableItems(){let e=this.typeaheadItems;return this._elSelectAll&&g(this,ve,Hn).call(this)?[this._elSelectAll,...e]:e}get typeaheadItems(){return this.options.filter(e=>!e.hidden)}connectedCallback(){super.connectedCallback(),this.addEventListener("blur",a(this,ra)),this.addEventListener("pointerdown",a(this,sa),!0),this.addEventListener("keydown",a(this,oa),!0),qe.instance.applyScoped(this,"gds-dropdown","t-listbox"),this.updateComplete.then(()=>{this._handleLightDOMChange(),this._handleOpenChange()})}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("blur",a(this,ra)),this.removeEventListener("pointerdown",a(this,sa),!0),this.removeEventListener("keydown",a(this,oa),!0),clearTimeout(a(this,Nn))}render(){return _`
      ${X(!this.plain&&!this.hideLabel,()=>_`
          <gds-form-control-header
            class="size-${this.size}"
            .showExtendedSupportingText="${this.showExtendedSupportingText}"
          >
            <label id="label" for="trigger" slot="label">${this.label}</label>
            ${X(this.supportingText.length>0,()=>_`<span slot="supporting-text" id="supporting-text">
                  ${this.supportingText}
                </span>`)}
            <slot
              id="extended-supporting-text"
              name="extended-supporting-text"
              slot="extended-supporting-text"
            ></slot>
            <!-- @deprecated: use 'supporting-text' slot instead. Remove in 2.0 release. -->
            <slot id="sub-label" name="sub-label" slot="supporting-text"></slot>
          </gds-form-control-header>
        `)}
      <gds-popover
        .autofocus=${!this.combobox}
        .label=${this.label}
        .open=${this.open}
        .calcMaxWidth=${e=>this.syncPopoverWidth?`${e.offsetWidth}px`:"auto"}
        .calcMaxHeight=${a(this,Yn)}
        .disableMobileStyles=${!0}
        .disableScrollClose=${!0}
        .nonmodal=${this.combobox}
        .floatingUIMiddleware=${this.combobox?[Wi(8),qf()]:j.DefaultMiddleware}
        @gds-ui-state=${a(this,Kn)}
      >
        <gds-field-base
          .size=${this.size}
          .disabled=${this.disabled}
          .readonly=${this.readonly}
          .invalid=${this.invalid}
          slot="trigger"
          id="field"
        >
          <slot name="lead" slot="lead"></slot>
          ${X(this.value&&this.multiple&&this.value.length>0,()=>_`<gds-badge
                rounded
                size=${this.size==="small"?"small":"default"}
                slot="lead"
                aria-label=${ie(x`${this.value.length} options selected`)}
              >
                ${this.value.length}</gds-badge
              >`)}
          ${X(this.clearable&&!this.disabled&&!this.readonly&&(Array.isArray(this.value)?this.value.length>0:!!this.value),()=>_`<gds-button
                id="clear-btn"
                rank="tertiary"
                size=${this.size==="small"?"xs":"small"}
                label="${ie("Clear selection")}"
                @click=${a(this,Jn)}
                slot="action"
              >
                <gds-icon-cross-small></gds-icon-cross-small>
              </gds-button>`)}
          ${X(this.combobox&&!this.multiple,()=>a(this,Zn).call(this))}
          ${X(!this.combobox||this.multiple,()=>a(this,Xn).call(this))}
          <gds-icon-chevron-bottom
            class="chevron"
            color=${q(this.readonly?"disabled-01":void 0)}
            size=${this.size==="small"?"m":"l"}
            slot="action"
          ></gds-icon-chevron-bottom>
        </gds-field-base>

        <div
          class="menu-wrap"
          tabindex="-1"
          @focus=${a(this,al)}
          @pointerdown=${a(this,il)}
        >
          ${X(this.searchable,()=>_`<gds-field-base
                id="searchfield"
                .size=${this.size}
                @click=${a(this,el)}
              >
                <gds-icon-magnifying-glass
                  slot="lead"
                  size=${this.size==="small"?"m":"l"}
                ></gds-icon-magnifying-glass>
                <input
                  id="searchinput"
                  type="text"
                  class="native-control"
                  aria-label="${ie("Filter available options")}"
                  @keydown=${a(this,tl)}
                  @input=${a(this,ia)}
                />
              </gds-field-base>`)}
          ${X(this._showNoResults,()=>_`
              <div id="no-results" role="status">
                <p>${ie("No results found")}</p>
                <p class="subdued">${ie("Try adjusting your search")}</p>
              </div>
            `)}
          <div
            id="listbox"
            class="menu-listbox"
            role="listbox"
            aria-multiselectable="${this.multiple}"
            tabindex="-1"
            @focus="${a(this,nl)}"
            @gds-select="${a(this,rl)}"
            @gds-focus="${a(this,ol)}"
            @keydown=${a(this,sl)}
          >
            ${X(g(this,ve,Hn).call(this),()=>a(this,qn).call(this))}
            <slot></slot>
          </div>
        </div>
      </gds-popover>

      ${X(g(this,ve,vh).call(this),()=>_`
          <gds-form-control-footer
            class="size-${this.size}"
            .errorMessage=${this.invalid?this.errorMessage:void 0}
          >
            ${""}
            <slot id="message" name="message" slot="message">
              <gds-icon-triangle-exclamation
                solid
              ></gds-icon-triangle-exclamation>
              ${this.invalid?this.errorMessage:R}
            </slot>
          </gds-form-control-footer>
        `)}
    `}_getValidityAnchor(){return this._elTriggerBtn}_handleLightDOMChange(){this.requestUpdate(),w(this,Zs,this.querySelectorAll("[gds-element=gds-option]")),!this.multiple&&(this.options.length===0&&!this.placeholder||(this.value===void 0?this.placeholder?this.value=this.placeholder.value:this.value=this.options[0]?.value:!this.combobox&&!this.placeholder&&this.options.find(e=>this.compareWith(e.value,this.value))===void 0&&(this.value=this.options[0]?.value)))}updated(){g(this,ve,_h).call(this)}_handleMultipleChange(){this.options.forEach(e=>e.requestUpdate())}get value(){return super.value}set value(e){a(this,Cr)||(super.value=e)}_handleOpenChange(){this.open?(this.options.forEach(t=>t.hidden=!1),this._elSearchInput&&(this._elSearchInput.value=""),this.searchable&&g(this,ve,Qn).call(this,""),g(this,ve,kh).call(this)):g(this,ve,Ch).call(this);let e=this.options.find(t=>t.selected);requestAnimationFrame(async()=>{await this.updateComplete,this.open&&g(this,ve,wh).call(this,e)})}};Zs=new WeakMap;Nn=new WeakMap;Cs=new WeakMap;sa=new WeakMap;oa=new WeakMap;ve=new WeakSet;vh=function(){return!this.plain};Hn=function(){return this.multiple&&this.showSelectAll&&!this._isFiltering&&this.options.length>0};Un=function(){let e=Array.isArray(this.value)?this.value:[],t=this.options.filter(s=>e.some(o=>this.compareWith(o,s.value))).length;return t===0?"none":t===this.options.length?"all":"some"};qn=new WeakMap;Zn=new WeakMap;Xn=new WeakMap;ra=new WeakMap;Yn=new WeakMap;Ss=new WeakMap;Kn=new WeakMap;Jn=new WeakMap;ia=new WeakMap;Qn=function(e){let t=Array.from(this.querySelectorAll("[gds-element=gds-menu-heading], [gds-element=gds-option]")),s,o=!1,r=!1,n=()=>{s&&(s.hidden=!o,o&&!r?(s.setAttribute("data-first-visible",""),r=!0):s.removeAttribute("data-first-visible"))};for(let l of t)l.getAttribute("gds-element")==="gds-menu-heading"?(n(),s=l,o=!1):l.hidden||(o=!0);n(),this._isFiltering=e.length>0,this._showNoResults=this.searchable&&e.length>0&&this.navigableItems.length===0};el=new WeakMap;tl=new WeakMap;sl=new WeakMap;ol=new WeakMap;rl=new WeakMap;xh=function(e){let t=Array.isArray(this.value)?this.value:[],s=r=>t.some(n=>this.compareWith(n,r)),o=!s(e.value);return this.options.filter(r=>r===e?o:s(r.value)).map(r=>r.value)};_h=function(){let e=this.multiple?Array.isArray(this.value)?this.value:[]:[this.value];this.options.forEach(t=>{t.selected=e.some(s=>this.compareWith(s,t.value))})};_o=new WeakMap;wo=new WeakMap;il=new WeakMap;al=new WeakMap;nl=new WeakMap;Cr=new WeakMap;Xs=function(e,t={}){let{emitInput:s=!0,emitChange:o=!0,beforeDispatch:r}=t;this.value=e,w(this,Cr,!0);try{r?.(),s&&this.dispatchStandardEvent("input",{bubbles:!0,composed:!0}),o&&this.dispatchCustomEvent("change",{detail:{value:e},bubbles:!0,composed:!0})}finally{w(this,Cr,!1)}};wh=function(e){let t=this._elListbox;if(!t||!e)return;let s=t.getBoundingClientRect(),o=e.getBoundingClientRect(),r=o.top-s.top,n=(s.height-o.height)/2;t.scrollTop+=r-n};kh=function(){this.addEventListener("blur",a(this,ko)),this.addEventListener("gds-blur",a(this,ko)),this.addEventListener("keydown",a(this,na))};Ch=function(){this.removeEventListener("blur",a(this,ko)),this.removeEventListener("gds-blur",a(this,ko)),this.removeEventListener("keydown",a(this,na))};ko=new WeakMap;na=new WeakMap;oe.styles=[N,mo,Xf,ch];i([p({attribute:"supporting-text"})],oe.prototype,"supportingText",2);i([p({type:Boolean,reflect:!0})],oe.prototype,"open",2);i([p({type:Boolean,reflect:!0})],oe.prototype,"searchable",2);i([p({type:Boolean,reflect:!0})],oe.prototype,"multiple",2);i([p({type:Boolean,attribute:"show-select-all"})],oe.prototype,"showSelectAll",2);i([p({type:Boolean,reflect:!0})],oe.prototype,"clearable",2);i([p({type:Boolean,reflect:!0})],oe.prototype,"combobox",2);i([p()],oe.prototype,"compareWith",2);i([p()],oe.prototype,"searchFilter",2);i([p({type:Boolean,attribute:"sync-popover-width"})],oe.prototype,"syncPopoverWidth",2);i([p({type:Number,attribute:"max-height"})],oe.prototype,"maxHeight",2);i([p({reflect:!0})],oe.prototype,"size",2);i([p({type:Boolean,attribute:"hide-label"})],oe.prototype,"hideLabel",2);i([p({type:Boolean})],oe.prototype,"plain",2);i([p({type:Boolean})],oe.prototype,"disableMobileStyles",2);i([p({attribute:"show-extended-supporting-text",type:Boolean,reflect:!0})],oe.prototype,"showExtendedSupportingText",2);i([ee("#trigger")],oe.prototype,"_elTriggerBtn",2);i([ee("#select-all")],oe.prototype,"_elSelectAll",2);i([ee("#searchinput")],oe.prototype,"_elSearchInput",2);i([ee("#listbox")],oe.prototype,"_elListbox",2);i([se()],oe.prototype,"_showNoResults",2);i([se()],oe.prototype,"_isFiltering",2);i([ii({attributes:!0,attributeFilter:["gds-element","value","isplaceholder"],childList:!0,subtree:!0,characterData:!0})],oe.prototype,"_handleLightDOMChange",1);i([Q("multiple")],oe.prototype,"_handleMultipleChange",1);i([Q("open")],oe.prototype,"_handleOpenChange",1);oe=i([Se({labelledBy:"#trigger",describedBy:"#trigger",errorMessage:"#trigger"}),Ae()],oe);aa=class extends ge(me(Ee(oe))){};aa=i([$("gds-dropdown",{dependsOn:[at,rt,be,Ze,j,lt,Lt,ye,Rt,Pt]})],aa)});var Eh=c(()=>{m();Sh();aa.define()});var $h=c(()=>{m();ta();Ze.define()});var ib,Ah,Mh=c(()=>{m();D();ib=L`
  @layer base, reset, transitional-styles;
  @layer base {
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1ch;
      color: var(--gds-sys-color-content-neutral-02);
      font: var(--gds-sys-text-detail-s-regular);
      margin-inline: var(--gds-sys-space-s);
      margin-block: var(--gds-sys-space-s) 0;
      padding-block: var(--gds-sys-space-m) var(--gds-sys-space-xs);
      border-top: 1px solid var(--gds-sys-color-border-neutral-02);
    }

    :host(:first-of-type),
    :host([data-first-visible]) {
      border-top: none;
      margin-block: 0;
    }

    :host([hidden]) {
      display: none;
    }
  }
`,Ah=ib});var Sr,Th=c(()=>{m();D();_e();J();fs();Mh();Sr=class extends I{connectedCallback(){super.connectedCallback(),this.setAttribute("inert","true"),this.updateComplete.then(()=>qe.instance.apply(this,"gds-menu-heading"))}render(){return xt`<slot></slot><slot name="trail"></slot>`}};Sr.styles=Ah;Sr=i([$("gds-menu-heading")],Sr)});var Lh=c(()=>{m();Th();Sr.define()});var Rh=c(()=>{Eh();$h();Lh()});var Ph,Oh=c(()=>{m();D();Ph=L`
  :host {
    display: contents;
  }
`});var Co,zh=c(()=>{m();le();_e();Ve();Oh();Co=class extends I{constructor(){super(...arguments),this.open=!1}render(){return _`
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        id="plus"
      >
        <line x1="4" y1="10" x2="16" y2="10" />
        <line x1="10" y1="4" x2="10" y2="16">
          <animate
            attributeName="y1"
            dur="240ms"
            from="${this.open?"4":"10"}"
            to="${this.open?"10":"4"}"
            begin="plus.toggle"
            fill="freeze"
          />
          <animate
            attributeName="y2"
            dur="240ms"
            from="${this.open?"16":"10"}"
            to="${this.open?"10":"16"}"
            begin="plus.toggle"
            fill="freeze"
          />
        </line>
      </svg>
    `}updated(e){if(e.has("open")){let t=this.shadowRoot?.querySelector("svg");if(t){let s=new CustomEvent("toggle",{bubbles:!0,composed:!0});t.dispatchEvent(s)}}}};Co.styles=[Ph];i([p({type:Boolean,reflect:!0})],Co.prototype,"open",2);Co=i([$("gds-icon-details")],Co)});var ab,Fh,Dh=c(()=>{m();D();ab=L`
  @layer base, reset;
  @layer base {
    .details {
      border-bottom: solid var(--gds-sys-space-5xs)
        var(--gds-sys-color-border-neutral-02);
      font: var(--gds-sys-text-body-m-regular);
      color: var(--gds-sys-color-content-neutral-01);
      transition: border-color 60ms linear;
    }

    .summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      list-style: none;
      user-select: none;
      outline-offset: var(--gds-sys-space-3xs);
      outline-color: currentColor;
      transition: all 60ms;
      color: var(--gds-sys-color-content-neutral-01);
    }

    .summary-icon {
      border-radius: var(--gds-sys-radius-max);
      background-color: transparent;
      transition: all 60ms;
      aspect-ratio: 1;
      width: max-content;
      height: max-content;
      line-height: 1;
      position: relative;
    }

    .summary-icon::after {
      content: '';
      position: absolute;
      border-radius: var(--gds-sys-radius-max);
      transition: all 60ms;
      inset: 0;
      scale: 0.9;
      opacity: 0;
      pointer-events: none;
    }

    .summary:focus {
      outline-color: var(--gds-sys-color-content-neutral-01);
    }

      .summary:focus:not(:focus-visible) {
        outline-color: transparent;
      }

    @media (pointer: fine) {
      .summary:hover .summary-icon::after,
      .summary:focus-visible .summary-icon::after {
        opacity: 1;
        scale: 1;
      }

      .summary:active .summary-icon::after {
        opacity: 1;
        scale: 1;
      }

      .details:hover,
      .details:focus-within {
        border-color: var(--gds-sys-color-border-neutral-04);
      }
    }

    .summary-label {
      font: var(--gds-sys-text-heading-xs);
      padding-block: var(--gds-sys-space-m);
      cursor: pointer;
      flex: 1;
      outline: none;
    }

    .summary-label ::slotted(*) {
      margin: 0;
      font: inherit;
    }

    .details.small .summary-label {
      font: var(--gds-sys-text-heading-xs);
      padding-block: var(--gds-sys-space-s);
    }

    .details.small .content {
      font: var(--gds-sys-text-heading-xs);
    }

    .details:focus-visible {
      border-radius: var(--gds-sys-radius-2xs);
    }

    .details.open .content {
      padding-block-end: var(--gds-sys-space-l);
    }

    .details.small.open .content {
      padding-block-end: var(--gds-sys-space-s);
    }

    .content {
      /* Overrides the UA stylesheet's details:not([open]) > *:not(summary)
         rule (display: none), which would otherwise prevent the
         height-based open/close transition below from running. */
      display: block;
      interpolate-size: allow-keywords;
      height: 0;
      transition:
        height 0.06s ease,
        padding-block-end 0.06s ease;
      overflow: hidden;
      outline: none;
      scrollbar-width: none;
    }

    .content.open {
      height: max-content;
    }

    .content.open:not(.animating) {
      overflow: visible;
    }
  }
`,Fh=[ab,L`@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }`]});function nb(e){let t=e.trim(),s=parseFloat(t);return Number.isNaN(s)?0:t.endsWith("ms")?s:s*1e3}function lb(e){return getComputedStyle(e).transitionDuration.split(",").reduce((t,s)=>Math.max(t,nb(s)),0)}var Ys,ze,la,ll,ca,cl,dl,da,pl,fl,hl,ul,gl,Fe,Vh=c(()=>{m();le();Xt();_e();we();St();hs();Ve();Ke();bs();zh();Dh();Fe=class extends ge(me(Ee(I))){constructor(){super(...arguments),d(this,la),this._isAnimating=!1,this._detailsOpen=!1,this._visualOpen=!1,this.summary="",this.name="",this.open=!1,this.size="large",d(this,Ys,0),d(this,ze),d(this,ca,e=>{e?.preventDefault(),this.open=!this.open,a(this,da).call(this)}),d(this,cl,e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),a(this,ca).call(this))}),d(this,dl,()=>{!this.open||!this.name||document.querySelectorAll('[gds-element="gds-details"]').forEach(e=>{var t;if(e!==this&&e.name===this.name){let s=e;s.open=!1,a(t=s,da).call(t)}})}),d(this,da,()=>{this.dispatchCustomEvent("gds-ui-state",{bubbles:!0,composed:!0,detail:this.open})}),d(this,pl,e=>{e.target!==this._content||e.propertyName!=="height"||(a(this,ze)!==void 0&&(clearTimeout(a(this,ze)),w(this,ze,void 0)),this._isAnimating=!1,this._detailsOpen=this.open)}),d(this,fl,()=>_`
      <summary
        class="summary"
        part="summary"
        @click=${a(this,ca)}
        @keydown=${a(this,cl)}
      >
        ${a(this,hl).call(this)} ${a(this,ul).call(this)}
      </summary>
    `),d(this,hl,()=>_`
      <div id="summary-${this.name||"default"}" class="summary-label">
        <slot name="summary">${this.summary||"Summary"}</slot>
      </div>
    `),d(this,ul,()=>_`
      <div class="summary-icon" inert>
        <gds-button
          rank="tertiary"
          size=${this.size==="small"?"xs":"medium"}
        >
          <gds-icon-details .open=${this.open}></gds-icon-details>
        </gds-button>
      </div>
    `),d(this,gl,()=>_`
      <div
        id="content-${this.name||"default"}"
        class=${ce({content:!0,open:this._visualOpen,animating:this._isAnimating,small:this.size==="small"})}
        aria-hidden="${!this.open}"
        ?inert="${!this.open}"
        @transitionend=${a(this,pl)}
      >
        <slot></slot>
      </div>
    `)}connectedCallback(){super.connectedCallback(),jt(this,Ys)._++,a(this,ze)!==void 0&&(clearTimeout(a(this,ze)),w(this,ze,void 0)),this._isAnimating=!1,this._detailsOpen=this.open,this._visualOpen=this.open}disconnectedCallback(){super.disconnectedCallback(),jt(this,Ys)._++,a(this,ze)!==void 0&&(clearTimeout(a(this,ze)),w(this,ze,void 0))}__handleOpenChange(){if(a(this,dl).call(this),!this.hasUpdated){this._detailsOpen=this.open,this._visualOpen=this.open;return}this._isAnimating=!0;let e=++jt(this,Ys)._;a(this,ze)!==void 0&&(clearTimeout(a(this,ze)),w(this,ze,void 0)),this.open?(this._detailsOpen=!0,this.updateComplete.then(()=>{e!==a(this,Ys)||!this.open||(this._content?.getBoundingClientRect(),this._visualOpen=!0,g(this,la,ll).call(this))})):(this._visualOpen=!1,this.updateComplete.then(()=>{e!==a(this,Ys)||this.open||g(this,la,ll).call(this)}))}render(){return _`
      <details
        class=${ce({details:!0,open:this._visualOpen,small:this.size==="small"})}
        ?open=${this._detailsOpen}
      >
        ${a(this,fl).call(this)} ${a(this,gl).call(this)}
      </details>
    `}};Ys=new WeakMap;ze=new WeakMap;la=new WeakSet;ll=function(){if(!this._content){this._isAnimating=!1,this._detailsOpen=this.open;return}let e=lb(this._content)+100;w(this,ze,setTimeout(()=>{w(this,ze,void 0),this._isAnimating=!1,this._detailsOpen=this.open},e))};ca=new WeakMap;cl=new WeakMap;dl=new WeakMap;da=new WeakMap;pl=new WeakMap;fl=new WeakMap;hl=new WeakMap;ul=new WeakMap;gl=new WeakMap;Fe.styles=[N,Fh];i([se()],Fe.prototype,"_isAnimating",2);i([se()],Fe.prototype,"_detailsOpen",2);i([se()],Fe.prototype,"_visualOpen",2);i([p({type:String})],Fe.prototype,"summary",2);i([p({type:String})],Fe.prototype,"name",2);i([p({type:Boolean,reflect:!0})],Fe.prototype,"open",2);i([p({type:String})],Fe.prototype,"size",2);i([ee(".content")],Fe.prototype,"_content",2);i([ee('slot[name="summary-icon-open"]')],Fe.prototype,"_openIconSlot",2);i([ee('slot[name="summary-icon-closed"]')],Fe.prototype,"_closedIconSlot",2);i([Q("open")],Fe.prototype,"__handleOpenChange",1);Fe=i([$("gds-details",{dependsOn:[Pe,Co]}),Se({labelledBy:".summary",describedBy:".summary"})],Fe)});var Ih=c(()=>{m();Vh();Fe.define()});var Gh=c(()=>{Ih()});var $o,ct,dt,Ao,Mo,ts,ss,So,pa,Eo,Es,Er,Ks,$r,Bh,fa,Wh=c(()=>{m();fa=class{constructor(t){d(this,Ks),d(this,$o),d(this,ct,0),d(this,dt,0),d(this,Ao,0),d(this,Mo,0),d(this,ts,0),d(this,ss),d(this,So),this.handlePointerDown=s=>{if(!a(this,$o)||a(this,ss)||!s.isPrimary||s.button!==0)return;let o=s.currentTarget;if(!g(this,Ks,Bh).call(this,s,o)){s.preventDefault(),w(this,ss,{pointerId:s.pointerId,handle:o,startX:s.clientX,startY:s.clientY,originX:a(this,ct),originY:a(this,dt)});try{o.setPointerCapture(s.pointerId)}catch{}window.addEventListener("pointermove",a(this,pa)),window.addEventListener("pointerup",a(this,Eo)),window.addEventListener("pointercancel",a(this,Es)),window.addEventListener("blur",a(this,Es)),o.addEventListener("lostpointercapture",a(this,Eo))}},d(this,pa,s=>{let o=a(this,ss);!o||s.pointerId!==o.pointerId||(w(this,ct,o.originX+s.clientX-o.startX),w(this,dt,o.originY+s.clientY-o.startY),a(this,ts)||w(this,ts,requestAnimationFrame(()=>{w(this,ts,0),g(this,Ks,$r).call(this)})))}),d(this,Eo,s=>{!a(this,ss)||s.pointerId!==a(this,ss).pointerId||(cancelAnimationFrame(a(this,ts)),w(this,ts,0),g(this,Ks,$r).call(this),a(this,Es).call(this))}),d(this,Es,()=>{let s=a(this,ss);s&&(w(this,ss,void 0),window.removeEventListener("pointermove",a(this,pa)),window.removeEventListener("pointerup",a(this,Eo)),window.removeEventListener("pointercancel",a(this,Es)),window.removeEventListener("blur",a(this,Es)),s.handle.removeEventListener("lostpointercapture",a(this,Eo)),s.handle.hasPointerCapture?.(s.pointerId)&&s.handle.releasePointerCapture(s.pointerId))}),d(this,Er,()=>g(this,Ks,$r).call(this)),this.host=t,this.host.addController(this)}hostDisconnected(){this.detach()}attach(t){this.detach(),w(this,$o,t),w(this,ct,w(this,dt,w(this,Ao,w(this,Mo,0)))),window.addEventListener("resize",a(this,Er)),w(this,So,new ResizeObserver(a(this,Er))),a(this,So).observe(t)}detach(){a(this,Es).call(this),window.removeEventListener("resize",a(this,Er)),a(this,So)?.disconnect(),w(this,So,void 0),cancelAnimationFrame(a(this,ts)),w(this,ts,0),w(this,$o,void 0)}moveBy(t,s){w(this,ct,a(this,ct)+t),w(this,dt,a(this,dt)+s),g(this,Ks,$r).call(this)}};$o=new WeakMap;ct=new WeakMap;dt=new WeakMap;Ao=new WeakMap;Mo=new WeakMap;ts=new WeakMap;ss=new WeakMap;So=new WeakMap;pa=new WeakMap;Eo=new WeakMap;Es=new WeakMap;Er=new WeakMap;Ks=new WeakSet;$r=function(){let e=a(this,$o);if(!e)return;let t=e.getBoundingClientRect(),s=t.left-a(this,Ao),o=t.top-a(this,Mo),r=document.documentElement.clientWidth,n=document.documentElement.clientHeight;w(this,ct,Math.max(Math.min(a(this,ct),r-t.width-s),-s)),w(this,dt,Math.max(Math.min(a(this,dt),n-t.height-o),-o)),!(a(this,ct)===a(this,Ao)&&a(this,dt)===a(this,Mo))&&(w(this,Ao,a(this,ct)),w(this,Mo,a(this,dt)),e.style.translate=`${a(this,ct)}px ${a(this,dt)}px`)};Bh=function(e,t){for(let s of e.composedPath()){if(s===t)return!1;if(s instanceof Element&&s.matches('button, a[href], input, select, textarea, [gds-element="gds-button"]'))return!0}return!1}});var Ot,jh=c(()=>{m();J();Oe();Ot=class extends B{};Ot._regularSVG='<path d="M4.75 4.75L19.25 19.25M19.25 4.75L4.75 19.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';Ot._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M4.11612 4.11612C4.60427 3.62796 5.39573 3.62796 5.88388 4.11612L12 10.2322L18.1161 4.11612C18.6043 3.62796 19.3957 3.62796 19.8839 4.11612C20.372 4.60427 20.372 5.39573 19.8839 5.88388L13.7678 12L19.8839 18.1161C20.372 18.6043 20.372 19.3957 19.8839 19.8839C19.3957 20.372 18.6043 20.372 18.1161 19.8839L12 13.7678L5.88388 19.8839C5.39573 20.372 4.60427 20.372 4.11612 19.8839C3.62796 19.3957 3.62796 18.6043 4.11612 18.1161L10.2322 12L4.11612 5.88388C3.62796 5.39573 3.62796 4.60427 4.11612 4.11612Z" fill="currentColor"/>';Ot._name="cross-large";Ot._width=24;Ot._height=24;Ot._viewBox="0 0 24 24";Ot=i([$("gds-icon-cross-large")],Ot)});var cb,Nh,Hh=c(()=>{m();D();cb=L`
  @layer base, reset, transitional-styles;
  @layer base {
    :host {
      display: contents;

      --_margin: var(--gds-sys-space-l);
    }

    dialog {
      transition: transform 0ms
        cubic-bezier(var(--gds-sys-motion-easing-ease-out));
      background: transparent;
      padding: 0;
      border-width: 0;
      overflow: visible;
      max-width: calc(100dvw - 2 * var(--_margin));
      @media (orientation: landscape) and (min-width: 540px) { max-width: min(560px, calc(100dvw - 2 * var(--_margin) - env(safe-area-inset-left) - env(safe-area-inset-right))); }
      max-height: calc(100dvh - 2 * var(--_margin));
      display: flex;
      width: 400px;
    }

      @starting-style {

    dialog {
        opacity: 0;
        transform: translateY(-16px);
    }
        dialog::backdrop {
          opacity: 0;
        }
      }

      dialog::backdrop {
        transition: all 0ms
          cubic-bezier(var(--gds-sys-motion-easing-ease-out));
        background: rgba(100, 100, 100, 0.4);
      }

      /* Non-modal dialogs are rendered as popovers, which also get a backdrop in the top layer. */
      dialog[popover]::backdrop {
        display: none;
      }

    dialog > * {
      flex-grow: 1;
    }

    /* The dialog is fixed with inset: 0 by the UA stylesheet, so the auto
       margins absorb the free space. The side that should be anchored gets the
       fixed margin, and the opposite side gets auto. */
    dialog.default.placement-initial {
      margin: auto;
    }

    dialog.default.placement-top {
      margin: var(--gds-sys-space-l) auto auto auto;
    }

    dialog.default.placement-bottom {
      margin: auto auto var(--gds-sys-space-l) auto;
    }

    dialog.default.placement-left {
      margin: auto auto auto var(--gds-sys-space-l);
    }
    dialog.default.placement-right {
      margin: auto var(--gds-sys-space-l) auto auto;
    }

    dialog.slide-out {
      --_in: var(--gds-sys-space-m);
      --_margin: var(--_in);

      height: auto;
    }

      dialog.slide-out.placement-initial,dialog.slide-out.placement-right {
        inset: var(--_in);
      }

        @media (min-width: 648px) {

      dialog.slide-out.placement-initial,dialog.slide-out.placement-right {
          --_in: var(--gds-sys-space-l);
          inset: var(--_in) var(--_in) var(--_in) auto;
      }
        }

        @starting-style {

      dialog.slide-out.placement-initial,dialog.slide-out.placement-right {
          transform: translateX(var(--gds-sys-space-6xl));
      }
        }
        @starting-style {

      dialog.slide-out.placement-left {
          transform: translateX(calc(-1 * var(--gds-sys-space-6xl)));
      }
        }

      dialog.slide-out.placement-left {
        inset: var(--_in);
      }

        @media (min-width: 648px) {

      dialog.slide-out.placement-left {
          --_in: var(--gds-sys-space-l);
          inset: var(--_in) auto var(--_in) var(--_in);
      }
        }
        @starting-style {

      dialog.slide-out.placement-top {
          transform: translateY(calc(-1 * var(--gds-sys-space-6xl)));
      }
        }

      dialog.slide-out.placement-top {
        inset: var(--_in) var(--_in) auto var(--_in);
      }
        @starting-style {

      dialog.slide-out.placement-bottom {
          transform: translateY(calc(var(--gds-sys-space-6xl)));
      }
        }

      dialog.slide-out.placement-bottom {
        inset: auto var(--_in) var(--_in) var(--_in);
      }

    dialog:focus {
      outline: none;
    }

    /* Shown only while focused, like a skip link, so keyboard users can find it. It takes the
       place of the heading while visible. */
    #move-handle {
      position: absolute;
      inset-block-start: var(--gds-sys-space-xl);
      inset-inline-start: var(--gds-sys-space-xl);
      max-width: calc(
        100% - 2 * var(--gds-sys-space-xl) - var(--gds-sys-space-4xl)
      );
      z-index: 1;
      box-sizing: border-box;
      padding-block: var(--gds-sys-space-2xs);
      padding-inline: var(--gds-sys-space-m);
      border-radius: var(--gds-sys-space-max);
      background-color: var(--gds-sys-color-l3-neutral-03);
      color: var(--gds-sys-color-content-neutral-03);
      font: var(--gds-sys-text-detail-s-book);
      outline: var(--gds-sys-space-4xs) solid
        var(--gds-sys-color-content-neutral-01);
      outline-offset: var(--gds-sys-space-4xs);
    }

    #move-handle:not(:focus) {
      width: 1px;
      height: 1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    dialog:has(#move-handle:focus) #heading {
      visibility: hidden;
    }

    .drag-handle {
      cursor: move;
      touch-action: none;
      user-select: none;
    }

    .card {
      flex-direction: column;
    }

    slot[name='footer'] > *,
    slot[name='footer']::slotted(*) {
      flex: 1;
    }

    h2 {
      margin: 0;
      padding: 0;
      font: var(--gds-sys-text-heading-s);
      margin-block-start: var(--gds-sys-space-4xs);
    }
  }
`,Nh=cb});function Uh(){return globalThis.__gdsScrollLocks??(globalThis.__gdsScrollLocks=new Set),globalThis.__gdsScrollLocks}function ml(){ti.instance.injectGlobalStyles("dialog-scroll-lock",L`
      /*
   * <html> is matched directly (in addition to <body> below) because locking only <body> relies on
   * the UA propagating body's overflow to the viewport, which requires <html> itself to have no
   * explicit overflow of its own (https://www.w3.org/TR/css-overflow-3/#overflow-propagation). Any
   * consumer page that sets an explicit overflow on <html> (a common reset/layout pattern) breaks
   * that propagation, making <html> the real scrolling element - at which point locking only <body>
   * has no effect and the page keeps scrolling behind the dialog. Matching <html> directly removes
   * the dependency on propagation entirely. No extra width compensation is needed here: <body>'s own
   * padding-right below already keeps its content from shifting in both cases, since it's always
   * <body> (not <html>, which has no content of its own) that visually occupies the reclaimed
   * scrollbar space, regardless of which element's overflow actually controlled the scrollbar.
   */
      .gds-scroll-lock {
        overflow: hidden !important;
      }

      .gds-scroll-lock body {
        padding-right: var(--gds-scroll-lock-size) !important;
        overflow: hidden !important;
      }
    `)}function bl(e){if(Uh().add(e),!document.documentElement.classList.contains("gds-scroll-lock")){let s=db()+pb(),o=getComputedStyle(document.documentElement).scrollbarGutter;(!o||o==="auto")&&(o="stable"),s<2&&(o=""),document.documentElement.style.setProperty("--gds-scroll-lock-gutter",o),document.documentElement.classList.add("gds-scroll-lock"),document.documentElement.style.setProperty("--gds-scroll-lock-size",`${s}px`)}}function ha(e){let t=Uh();t.delete(e),t.size===0&&(document.documentElement.classList.remove("gds-scroll-lock"),document.documentElement.style.removeProperty("--gds-scroll-lock-size"))}function db(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function pb(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}var qh=c(()=>{m();D();Ga()});var Zh=c(()=>{m();qh()});var os,Ar,To,rs,zt,Js,Ro,Mr,$s,yl,Lo,Xh,vl,Yh,Kh,xl,Rr,_l,Tr,ua,ga,Jh,wl,Lr,Te,Qh=c(()=>{m();ke();D();le();Xt();Is();Ct();_e();Wh();St();hs();Ve();Zo();Ke();bs();or();uo();rr();jh();Hh();Zh();ml();Te=class extends ge(di(pi(I))){constructor(){super(...arguments),d(this,Lo),this.open=!1,this.variant="default",this.placement="initial",this.scrollable=!1,this.closedby="closerequest",this.nonmodal=!1,this.disableAutofocus=!1,this.movable=!1,d(this,os),d(this,Ar,!1),d(this,To,0),d(this,rs,!1),d(this,zt,!1),d(this,Js,!1),d(this,Ro,new fa(this)),d(this,Mr,null),d(this,$s,e=>{a(this,Tr).call(this,e)&&(w(this,rs,!0),this.close(e),w(this,rs,!1))}),d(this,yl,e=>{a(this,ua).call(this,e)&&(w(this,rs,!0),this.show(e),w(this,rs,!1))}),d(this,vl,e=>{let t=e.shiftKey?50:10,o={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];o&&(e.preventDefault(),a(this,Ro).moveBy(...o))}),d(this,xl,e=>{e.preventDefault(),a(this,$s).call(this,"native-close")}),d(this,Rr,e=>{e.key==="Escape"&&(e.preventDefault(),a(this,$s).call(this,"native-close"))}),d(this,_l,e=>{this.open?(w(this,rs,!0),this.close("native-close"),w(this,rs,!1),a(this,Tr).call(this,"native-close")):!a(this,rs)&&a(this,os)&&a(this,os)!=="prop-change"&&a(this,Tr).call(this,a(this,os))}),d(this,Tr,e=>a(this,ga).call(this,e)?(this.dispatchCustomEvent("gds-close",{detail:e}),!0):!1),d(this,ua,e=>a(this,ga).call(this,e)?(this.dispatchCustomEvent("gds-show",{detail:e}),!0):!1),d(this,ga,e=>this.dispatchCustomEvent("gds-ui-state",{detail:{reason:e,open:this.open}})),d(this,wl,e=>{a(this,yl).call(this,"slotted-trigger")}),d(this,Lr,e=>{let t=e,s=this._elDialog;if((t.clientX>0||t.clientY>0)&&t.target===this&&s&&this.open){let r=s.getBoundingClientRect();!(r.top<=t.clientY&&t.clientY<=r.top+r.height&&r.left<=t.clientX&&t.clientX<=r.left+r.width)&&!a(this,Ar)&&a(this,$s).call(this,"click-outside")}w(this,Ar,!1)})}focus(e){if(!this.open||!this._elDialog)return;let t=!!this.querySelector(':scope > [slot="dialog"]');(g(this,Lo,Kh).call(this)??(t?null:this.shadowRoot?.querySelector("#close-btn"))??this._elDialog).focus(e)}show(e){this.open=!0,e&&a(this,ua).call(this,e)}close(e){w(this,os,e),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),jt(this,To)._++,ha(this)}render(){return _`<slot
        name="trigger"
        @slotchange=${g(this,Lo,Jh)}
      ></slot>
      ${X(this.open,()=>_`<dialog
            closedby=${a(this,zt)?"none":this.closedby}
            popover=${a(this,zt)?"manual":R}
            tabindex=${a(this,zt)?"-1":R}
            @cancel=${a(this,xl)}
            @close=${a(this,_l)}
            class=${ce({[this.variant]:!0,[`placement-${this.placement}`]:!0})}
            aria-label=${q(this.heading)}
          >
            ${X(a(this,Js),()=>{let e=ie("Move dialog with arrow keys");return _`<div
                id="move-handle"
                role="application"
                tabindex="0"
                aria-label=${e}
                @keydown=${a(this,vl)}
              >
                <span aria-hidden="true">${e}</span>
              </div>`})}
            <gds-card
              class="card"
              padding="0"
              variant="neutral-02"
              box-shadow="xl"
              border-radius="m"
              max-width="100%"
              border-width=${a(this,zt)?"4xs":"0"}
              border-color="neutral-02"
              gap="0"
              @mousedown=${()=>w(this,Ar,!0)}
            >
              <slot name="dialog">
                <gds-flex
                  id="header"
                  class=${ce({"drag-handle":a(this,Js)})}
                  justify-content="space-between"
                  padding="xl xl s xl"
                  @pointerdown=${a(this,Js)?a(this,Ro).handlePointerDown:R}
                >
                  <h2 id="heading">${this.heading}</h2>
                  <gds-button
                    id="close-btn"
                    rank="tertiary"
                    size="small"
                    label=${ie("Close")}
                    @click=${()=>a(this,$s).call(this,"btn-close")}
                  >
                    <gds-icon-cross-large
                      size="m"
                      stroke="2"
                    ></gds-icon-cross-large>
                  </gds-button>
                </gds-flex>
                <gds-div
                  id="content"
                  flex="1"
                  padding="s xl"
                  overflow=${q(this.scrollable)?"auto":R}
                >
                  <slot></slot>
                </gds-div>
                <gds-flex
                  class="footer"
                  justify-content="center"
                  gap="s"
                  padding="s xl xl xl"
                  flex-wrap="wrap"
                >
                  <slot name="footer">
                    <gds-button
                      value="cancel"
                      @click=${()=>a(this,$s).call(this,"btn-cancel")}
                      rank="secondary"
                      >${ie("Cancel")}</gds-button
                    >
                    <gds-button
                      value="ok"
                      @click=${()=>a(this,$s).call(this,"btn-ok")}
                    >
                      Ok
                    </gds-button>
                  </slot>
                </gds-flex>
              </slot>
            </gds-card>
          </dialog>`)}`}_handleOpenChange(){if(this.open){w(this,os,void 0),w(this,zt,this.nonmodal),w(this,Js,this.nonmodal&&this.movable&&this.variant==="default"),w(this,Mr,a(this,zt)?g(this,Lo,Yh).call(this):null);let e=a(this,To);this.updateComplete.then(()=>{if(!(!this.isConnected||e!==a(this,To))){if(a(this,zt)){g(this,Lo,Xh).call(this);return}this._elDialog?.showModal(),bl(this),this.removeEventListener("click",a(this,Lr)),requestAnimationFrame(()=>this.addEventListener("click",a(this,Lr))),this.closedby==="none"&&this._elDialog?.addEventListener("keydown",a(this,Rr)),Oc&&this._elDialog?.focus()}})}else{w(this,os,a(this,os)||"prop-change"),jt(this,To)._++;let e=a(this,zt)&&!!this._elDialog?.matches(":focus-within");this._elDialog?.removeEventListener("keydown",a(this,Rr)),a(this,Ro).detach(),this._elDialog?.matches(":popover-open")&&this._elDialog.hidePopover(),this._elDialog?.close(),ha(this),document.removeEventListener("click",a(this,Lr)),e&&a(this,Mr)?.focus(),w(this,Mr,null),this.requestUpdate("open")}}};os=new WeakMap;Ar=new WeakMap;To=new WeakMap;rs=new WeakMap;zt=new WeakMap;Js=new WeakMap;Ro=new WeakMap;Mr=new WeakMap;$s=new WeakMap;yl=new WeakMap;Lo=new WeakSet;Xh=function(){let e=this._elDialog;e&&(e.setAttribute("open",""),e.inert=!0,e.showPopover(),e.inert=!1,e.addEventListener("keydown",a(this,Rr)),a(this,Js)&&a(this,Ro).attach(e),this.disableAutofocus||this.focus())};vl=new WeakMap;Yh=function(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e};Kh=function(){return Array.from(this.querySelectorAll("[autofocus]")).find(e=>!e.closest('[slot="trigger"]'))};xl=new WeakMap;Rr=new WeakMap;_l=new WeakMap;Tr=new WeakMap;ua=new WeakMap;ga=new WeakMap;Jh=function(){if(this._elTriggerSlot&&this._elTriggerSlot.assignedElements()[0]){let e=this._elTriggerSlot.assignedElements()[0];e?.addEventListener("click",a(this,wl)),e?.setAttribute("aria-haspopup","dialog")}};wl=new WeakMap;Lr=new WeakMap;Te.styles=[Nh];Te.styleExpressionBaseSelector="dialog";i([p({type:Boolean,reflect:!0})],Te.prototype,"open",2);i([p()],Te.prototype,"heading",2);i([p()],Te.prototype,"variant",2);i([p()],Te.prototype,"placement",2);i([p({type:Boolean})],Te.prototype,"scrollable",2);i([p({reflect:!0})],Te.prototype,"closedby",2);i([p({type:Boolean,reflect:!0})],Te.prototype,"nonmodal",2);i([p({type:Boolean})],Te.prototype,"disableAutofocus",2);i([p({type:Boolean,reflect:!0})],Te.prototype,"movable",2);i([ee("dialog")],Te.prototype,"_elDialog",2);i([ee('slot[name="trigger"]')],Te.prototype,"_elTriggerSlot",2);i([Q("open")],Te.prototype,"_handleOpenChange",1);Te=i([$("gds-dialog",{dependsOn:[Pe,st,V,bt,Ot]}),Se({label:"dialog",labelledBy:"dialog",describedBy:"dialog"}),Ae()],Te)});var eu=c(()=>{m();Qh();Te.define()});var tu=c(()=>{eu()});var su,ou,ru=c(()=>{m();su="en",ou=["da","de","fi","fr","it","nl","no","sv"]});var kl={};ls(kl,{templates:()=>fb});var fb,iu=c(()=>{m();ke();fb={s023f114f575b5bd5:"Nuv\xE6rende side",s038b2a0deba58916:"side",s03c44f5a1b0581d4:"valgt",s08915407b53bac15:"dd",s08a95707b550430f:"mm",s08b06007b5567108:"af",s09023907b59c38eb:"G\xE5",s15a16ae9f99f19bf:"Juli",s15a852e9f9a50fa5:"Juni",s16f483b8e5960729:x`Alle ${0} filer fjernes fra listen.`,s1727e353c65eba61:"Ryd valgt dato",s17e3edbe032f79ec:"\xC5bn kalender-popup",s1910f3ebccaec414:x`${0} valgte`,s1a2dda8f763a68bd:"Januar",s1e118319b5202c41:"Man",s1e187019b5262aa6:"Maj",s22237cd4f966764d:"G\xE5 til side",s2411ce3fdf4fd848:"Tr\xE6k og slip eller",s281846ef0421c71f:"November",s2c8189544e3ea679:"Pr\xF8v igen",s2ceb11be2290bb1b:"Annuller",s2e192b19ed15fcf6:"Side",s2fa05f91c1baa29b:x`Fjern ${0}`,s307db9af9905317d:"Formularfejloversigt",s31fc8b3aecbb26e8:"sorteret",s39938ecdae568740:"September",s39943b8a5733f5d2:"Automatisk afvisningstimer",s3a4fdb448f231efc:x`Bekræft fjernelse af ${0}`,s3b8a6245b12fa2ad:"Br\xF8dkrummer",s3d195621e562d805:"V\xE6lg r\xE6kke",s3dc14a4b8129f989:"Paginering",s407a88a592a0987c:"August",s4243b0d0a4ac550e:"Vis oplysninger",s480d27b7a8b69ce5:"Rul til venstre",s49730f3d5751a433:"Indl\xE6ser...",s5033dab8c17f05f2:"Fuldf\xF8rt",s5052d10b539eabf0:"Marts",s5068a6876795d628:"V\xE6lg synlige kolonner",s55cb5df23153f152:"Filnavn",s58c9c24962d27829:"\xE5\xE5\xE5\xE5",s5e72c12b3367ac87:"gennemse",s5e8250fb85d64c23:"Luk",s5f4586bc1e2740e6:"Ryd s\xF8gning",s5febcd9b311c16fe:"Rul til h\xF8jre",s626a661dd5858d8f:"Pr\xF8v at indl\xE6se data igen",s63d040e37887f17e:"I dag",s6a89bb10338369b4:"G\xE5 til forrige side",s6badfcac7ad931f1:"sorterbar",s6bbd58ca1a2eda67:x`Prøv at uploade ${0} igen`,s6c30dc097750c9d7:"For mange filer.",s6c8737bc36f19fb9:x`${0} blev ikke tilføjet. ${1}`,s6cfed919e21ac6ac:"Tor",s6d24cd19e23b8185:"Ti",s6d93e9447a8ff5b6:"1 fil er tilf\xF8jet.",s6e64899983bf7004:"Filtypen underst\xF8ttes ikke.",s6e8a4243bfaaf00e:x`${0} kunne ikke uploades.`,s71d7ea0584a2503e:"Skjul alle r\xE6kker",s7350bb367d5e09ab:"G\xE5 til sidste side",s73f51a3532f29159:"Udvid r\xE6kke",s74aa0319e62b2eb7:"Ons",s7793b811d20184fe:"December",s78e1e4c3066c51c1:"Ryd s\xF8gning for",s7a2891a4a7b21922:"Fjern alle filer?",s7edad99c6b7bfe88:"G\xE5 til n\xE6ste side",s7fd3469f78111589:"\xC5bn kontekstmenu",s803ce7e1a2294d50:"Filer",s830c75820538c7e8:"Filst\xF8rrelse",s83c436ed1bc16dfb:"Vis flere oplysninger",s84d3dbcd121dd01b:"faldende",s88365264d8a05b05:"Skift til n\xE6ste m\xE5ned",s8aa77f708aa0d47e:x`${0} filer blev ikke tilføjet.`,s8ade4e9d5e804d6a:"F\xF8rste tilg\xE6ngelige dato",s8af6c50191c92781:"G\xE5 til f\xF8rste side",s8e68b824b99140a1:"stigende",s8f18916860db5d80:"Ryd valg",s90473693178a7d52:"Startv\xE6rdi",s9094c0cde8fb5058:"Ingen resultater fundet",s909e876731a8febb:"V\xE6lg alle r\xE6kker",s90a641043aa30c1e:"R\xE6kker pr. side",s931c2a4de30035fa:"Filen er for stor.",s979f38023babd06d:"Afvis advarsel",s9836b719fa8ef857:"L\xF8r",s987ac119fac8d621:"S\xF8n",s98dfb7a8cd8ec342:"V\xE6lg dagens dato",sa1d4559f0fcc5219:"Fjern fil",sa26d7a273074cbf9:"Ingen data tilg\xE6ngelige",sa3a7061ff10a8138:"r\xE6kker",sa6f2645578b2d2bc:"\xC5r",sa7cd5c2ff6d266e7:"Oktober",sb0f3327210fe18fc:"Kolonner",sb47daaf9e1c4a905:"M\xE5ned",sb4f1dffbb6be6302:"Ryd",sbae3ce790e7d830e:x`${0} filer er tilføjet.`,sbbea6041f19ec177:"Fejl ved indl\xE6sning af data",sbc083a1dbee9af73:"Februar",sbf71aad33942eda3:x`Flyt fokus til feltet ${0}`,sbf9c5c5a8e5efad4:"Mislykket",sc282eb69908e642e:"Pr\xF8v at justere din s\xF8gning",sc592307ea80f16b9:"Ukendt",sc7cf3e7abf40ed01:"Filoplysninger",sc9ba1c07c319d0ab:"Datatabul med",scab955958b9b783e:x`Der er fejl, der skal rettes, før du kan fortsætte`,scb6b9cb49cf93277:"April",scd1dd6ff53d0d01a:"Pr\xF8v igen",sce83c99eaa1dbdf1:"Filtype",scfe20e6b9fcd18ad:"S\xF8g i tabel",sd0b6082239185272:"V\xE6lg alle",sd186574aa8a68ecb:"Ingen resultater for",sd26f670ca5d5b0c6:"Skjul r\xE6kke",sd81933bb5673249f:"Slutv\xE6rdi",sd898d99fd9c13de6:"Filtrer tilg\xE6ngelige muligheder",sdc42f1da42d6411a:"Ryd inputfelt",se05da6c086901caf:"Flyt dialogboksen med piletasterne",se0955919920ee87d:"Dag",se4129fd6b9d7b4c2:"Sidste tilg\xE6ngelige dato",se682f076f6506f9b:"G\xE5 til side",se922876494171df7:"Udvid alle r\xE6kker",sea4f08110bb8f15d:"Fjern",sf1f100572e888a9d:"Skift til forrige m\xE5ned",sf295af199c723ec8:"Fre",sf59f359396914fa2:"Fjern alle",sfa991acd65f738bf:x`Vis oplysninger om ${0}`}});var Cl={};ls(Cl,{templates:()=>hb});var hb,au=c(()=>{m();ke();hb={s023f114f575b5bd5:"Aktuelle Seite",s038b2a0deba58916:"Seite",s03c44f5a1b0581d4:"ausgew\xE4hlt",s08915407b53bac15:"tt",s08a95707b550430f:"mm",s08b06007b5567108:"von",s09023907b59c38eb:"Gehen",s15a16ae9f99f19bf:"Juli",s15a852e9f9a50fa5:"Juni",s16f483b8e5960729:x`Alle ${0} Dateien werden aus der Liste entfernt.`,s1727e353c65eba61:"Ausgew\xE4hltes Datum l\xF6schen",s17e3edbe032f79ec:"Kalender-Modal \xF6ffnen",s1910f3ebccaec414:x`${0} ausgewählt`,s1a2dda8f763a68bd:"Januar",s1e118319b5202c41:"Mo",s1e187019b5262aa6:"Mai",s22237cd4f966764d:"Zur Seite springen",s2411ce3fdf4fd848:"Per Drag &amp; Drop ablegen oder",s281846ef0421c71f:"November",s2c8189544e3ea679:"Erneut versuchen",s2ceb11be2290bb1b:"Abbrechen",s2e192b19ed15fcf6:"Seite",s2fa05f91c1baa29b:x`${0} entfernen`,s307db9af9905317d:"Formularfehler\xFCbersicht",s31fc8b3aecbb26e8:"sortiert",s39938ecdae568740:"September",s39943b8a5733f5d2:"Automatischer Schlie\xDF-Timer",s3a4fdb448f231efc:x`Entfernen von ${0} bestätigen`,s3b8a6245b12fa2ad:"Brotkr\xFCmelnavigation",s3d195621e562d805:"Zeile ausw\xE4hlen",s3dc14a4b8129f989:"Paginierung",s407a88a592a0987c:"August",s4243b0d0a4ac550e:"Details anzeigen",s480d27b7a8b69ce5:"Nach links scrollen",s49730f3d5751a433:"Laden...",s5033dab8c17f05f2:"Abgeschlossen",s5052d10b539eabf0:"M\xE4rz",s5068a6876795d628:"Sichtbare Spalten ausw\xE4hlen",s55cb5df23153f152:"Dateiname",s58c9c24962d27829:"JJJJ",s5e72c12b3367ac87:"durchsuchen",s5e8250fb85d64c23:"Schlie\xDFen",s5f4586bc1e2740e6:"Suche l\xF6schen",s5febcd9b311c16fe:"Nach rechts scrollen",s626a661dd5858d8f:"Versuch zu laden Daten erneut",s63d040e37887f17e:"Heute",s6a89bb10338369b4:"Zur vorherigen Seite gehen",s6badfcac7ad931f1:"sortierbar",s6bbd58ca1a2eda67:x`${0} erneut hochladen`,s6c30dc097750c9d7:"Zu viele Dateien.",s6c8737bc36f19fb9:x`${0} wurde nicht hinzugefügt. ${1}`,s6cfed919e21ac6ac:"Do",s6d24cd19e23b8185:"Di",s6d93e9447a8ff5b6:"1 Datei hinzugef\xFCgt.",s6e64899983bf7004:"Dateityp wird nicht unterst\xFCtzt.",s6e8a4243bfaaf00e:x`${0} konnte nicht hochgeladen werden.`,s71d7ea0584a2503e:"Alle Zeilen einklappen",s7350bb367d5e09ab:"Zur letzten Seite gehen",s73f51a3532f29159:"Zeile ausklappen",s74aa0319e62b2eb7:"Mi",s7793b811d20184fe:"Dezember",s78e1e4c3066c51c1:"Suche l\xF6schen f\xFCr",s7a2891a4a7b21922:"Alle Dateien entfernen?",s7edad99c6b7bfe88:"Zur n\xE4chsten Seite gehen",s7fd3469f78111589:"Kontextmen\xFC \xF6ffnen",s803ce7e1a2294d50:"Dateien",s830c75820538c7e8:"Dateigr\xF6\xDFe",s83c436ed1bc16dfb:"Weitere Informationen anzeigen",s84d3dbcd121dd01b:"absteigend",s88365264d8a05b05:"Zum n\xE4chsten Monat wechseln",s8aa77f708aa0d47e:x`${0} Dateien wurden nicht hinzugefügt.`,s8ade4e9d5e804d6a:"Erstes verf\xFCgbares Datum",s8af6c50191c92781:"Zur ersten Seite gehen",s8e68b824b99140a1:"aufsteigend",s8f18916860db5d80:"Auswahl l\xF6schen",s90473693178a7d52:"Startwert",s9094c0cde8fb5058:"Keine Ergebnisse gefunden",s909e876731a8febb:"Alle Zeilen ausw\xE4hlen",s90a641043aa30c1e:"Zeilen pro Seite",s931c2a4de30035fa:"Datei ist zu gro\xDF.",s979f38023babd06d:"Benachrichtigung schlie\xDFen",s9836b719fa8ef857:"Sa",s987ac119fac8d621:"So",s98dfb7a8cd8ec342:"W\xE4hlen Sie das heutige Datum",sa1d4559f0fcc5219:"Datei entfernen",sa26d7a273074cbf9:"Keine Daten verf\xFCgbar",sa3a7061ff10a8138:"Zeilen",sa6f2645578b2d2bc:"Jahr",sa7cd5c2ff6d266e7:"Oktober",sb0f3327210fe18fc:"Spalten",sb47daaf9e1c4a905:"Monat",sb4f1dffbb6be6302:"L\xF6schen",sbae3ce790e7d830e:x`${0} Dateien hinzugefügt.`,sbbea6041f19ec177:"Fehler beim Laden von Daten",sbc083a1dbee9af73:"Februar",sbf71aad33942eda3:x`Fokus auf das Feld ${0} verschieben`,sbf9c5c5a8e5efad4:"Fehlgeschlagen",sc282eb69908e642e:"Versuchen Sie, Ihre Suche anzupassen",sc592307ea80f16b9:"Unbekannt",sc7cf3e7abf40ed01:"Dateidetails",sc9ba1c07c319d0ab:"Datentabelle mit",scab955958b9b783e:x`Es gibt Fehler, die korrigiert werden müssen, bevor Sie fortfahren können`,scb6b9cb49cf93277:"April",scd1dd6ff53d0d01a:"Erneut versuchen",sce83c99eaa1dbdf1:"Dateityp",scfe20e6b9fcd18ad:"Tabelle durchsuchen",sd0b6082239185272:"Alle ausw\xE4hlen",sd186574aa8a68ecb:"Keine Ergebnisse f\xFCr",sd26f670ca5d5b0c6:"Zeile einklappen",sd81933bb5673249f:"Endwert",sd898d99fd9c13de6:"Verf\xFCgbare Optionen filtern",sdc42f1da42d6411a:"Feld l\xF6schen",se05da6c086901caf:"Dialogfenster mit den Pfeiltasten verschieben",se0955919920ee87d:"Tag",se4129fd6b9d7b4c2:"Letztes verf\xFCgbares Datum",se682f076f6506f9b:"Zur Seite gehen",se922876494171df7:"Alle Zeilen ausklappen",sea4f08110bb8f15d:"Entfernen",sf1f100572e888a9d:"Zum vorherigen Monat wechseln",sf295af199c723ec8:"Fr",sf59f359396914fa2:"Alle entfernen",sfa991acd65f738bf:x`Details zu ${0} anzeigen`}});var Sl={};ls(Sl,{templates:()=>ub});var ub,nu=c(()=>{m();ke();ub={s023f114f575b5bd5:"Nykyinen sivu",s038b2a0deba58916:"sivu",s03c44f5a1b0581d4:"valittu",s08915407b53bac15:"pp",s08a95707b550430f:"kk",s08b06007b5567108:"/ ",s09023907b59c38eb:"Siirry",s15a16ae9f99f19bf:"Hein\xE4",s15a852e9f9a50fa5:"Kes\xE4",s16f483b8e5960729:x`Kaikki ${0} tiedostoa poistetaan luettelosta.`,s1727e353c65eba61:"Tyhjenn\xE4 valittu p\xE4iv\xE4m\xE4\xE4r\xE4",s17e3edbe032f79ec:"Avaa kalenteri-modal",s1910f3ebccaec414:x`${0} valittu`,s1a2dda8f763a68bd:"Tammikuu",s1e118319b5202c41:"Ma",s1e187019b5262aa6:"Touko",s22237cd4f966764d:"Siirry sivulle",s2411ce3fdf4fd848:"Ved\xE4 ja pudota tai",s281846ef0421c71f:"Marraskuu",s2c8189544e3ea679:"Yrit\xE4 uudelleen",s2ceb11be2290bb1b:"Peruuta",s2e192b19ed15fcf6:"Sivu",s2fa05f91c1baa29b:x`Poista ${0}`,s307db9af9905317d:"Lomakkeen virheiden yhteenveto",s31fc8b3aecbb26e8:"lajiteltu",s39938ecdae568740:"Syys",s39943b8a5733f5d2:"Automaattinen sulkeutumisaika",s3a4fdb448f231efc:x`Vahvista tiedoston ${0} poistaminen`,s3b8a6245b12fa2ad:"Murupolku",s3d195621e562d805:"Valitse rivi",s3dc14a4b8129f989:"Sivutus",s407a88a592a0987c:"Elokuu",s4243b0d0a4ac550e:"N\xE4yt\xE4 tiedot",s480d27b7a8b69ce5:"Vierit\xE4 vasemmalle",s49730f3d5751a433:"Ladataan...",s5033dab8c17f05f2:"Valmis",s5052d10b539eabf0:"Maalis",s5068a6876795d628:"Valitse n\xE4kyv\xE4t sarakkeet",s55cb5df23153f152:"Tiedoston nimi",s58c9c24962d27829:"yyyy",s5e72c12b3367ac87:"selaa",s5e8250fb85d64c23:"Sulje",s5f4586bc1e2740e6:"Tyhjenn\xE4 haku",s5febcd9b311c16fe:"Vierit\xE4 oikealle",s626a661dd5858d8f:"Yrit\xE4 ladata tiedot uudelleen",s63d040e37887f17e:"T\xE4n\xE4\xE4n",s6a89bb10338369b4:"Siirry edelliselle sivulle",s6badfcac7ad931f1:"lajiteltavissa",s6bbd58ca1a2eda67:x`Yritä ladata ${0} uudelleen`,s6c30dc097750c9d7:"Liian monta tiedostoa.",s6c8737bc36f19fb9:x`Tiedostoa ${0} ei lisätty. ${1}`,s6cfed919e21ac6ac:"To",s6d24cd19e23b8185:"Ti",s6d93e9447a8ff5b6:"1 tiedosto lis\xE4tty.",s6e64899983bf7004:"Tiedostotyyppi\xE4 ei tueta.",s6e8a4243bfaaf00e:x`Tiedoston ${0} lataus epäonnistui.`,s71d7ea0584a2503e:"Supista kaikki rivit",s7350bb367d5e09ab:"Siirry viimeiselle sivulle",s73f51a3532f29159:"Laajenna rivi",s74aa0319e62b2eb7:"Ke",s7793b811d20184fe:"Joulukuu",s78e1e4c3066c51c1:"Tyhjenn\xE4 haku kohteelle",s7a2891a4a7b21922:"Poistetaanko kaikki tiedostot?",s7edad99c6b7bfe88:"Siirry seuraavalle sivulle",s7fd3469f78111589:"Avaa pikavalikko",s803ce7e1a2294d50:"Tiedostot",s830c75820538c7e8:"Tiedoston koko",s83c436ed1bc16dfb:"N\xE4yt\xE4 lis\xE4\xE4 tietoja",s84d3dbcd121dd01b:"laskeva",s88365264d8a05b05:"Vaihda seuraavaan kuukauteen",s8aa77f708aa0d47e:x`${0} tiedostoa jäi lisäämättä.`,s8ade4e9d5e804d6a:"Ensimm\xE4inen saatavilla oleva p\xE4iv\xE4m\xE4\xE4r\xE4",s8af6c50191c92781:"Siirry ensimm\xE4iselle sivulle",s8e68b824b99140a1:"nouseva",s8f18916860db5d80:"Tyhjenn\xE4 valinta",s90473693178a7d52:"Alkuarvo",s9094c0cde8fb5058:"Tuloksia ei l\xF6ytynyt",s909e876731a8febb:"Valitse kaikki rivit",s90a641043aa30c1e:"Rivit sivulla",s931c2a4de30035fa:"Tiedosto on liian suuri.",s979f38023babd06d:"Ohita h\xE4lytys",s9836b719fa8ef857:"La",s987ac119fac8d621:"Su",s98dfb7a8cd8ec342:"Valitse t\xE4m\xE4n p\xE4iv\xE4n p\xE4iv\xE4m\xE4\xE4r\xE4",sa1d4559f0fcc5219:"Poista tiedosto",sa26d7a273074cbf9:"Ei tietoja saatavilla",sa3a7061ff10a8138:"rivit",sa6f2645578b2d2bc:"Vuosi",sa7cd5c2ff6d266e7:"Lokakuu",sb0f3327210fe18fc:"Sarakkeet",sb47daaf9e1c4a905:"Kuukausi",sb4f1dffbb6be6302:"Tyhjenn\xE4",sbae3ce790e7d830e:x`${0} tiedostoa lisätty.`,sbbea6041f19ec177:"Virhe tietojen lataamisessa",sbc083a1dbee9af73:"Helmikuu",sbf71aad33942eda3:x`Siirrä kohdistus kenttään ${0}`,sbf9c5c5a8e5efad4:"Ep\xE4onnistunut",sc282eb69908e642e:"Kokeile muuttaa hakuasi",sc592307ea80f16b9:"Tuntematon",sc7cf3e7abf40ed01:"Tiedoston tiedot",sc9ba1c07c319d0ab:"Tietojen taulukko, jossa on",scab955958b9b783e:x`Korjattavia virheitä ennen kuin voit jatkaa`,scb6b9cb49cf93277:"Huhti",scd1dd6ff53d0d01a:"Yrit\xE4 uudelleen",sce83c99eaa1dbdf1:"Tiedostotyyppi",scfe20e6b9fcd18ad:"Etsi taulukosta",sd0b6082239185272:"Valitse kaikki",sd186574aa8a68ecb:"Ei tuloksia kohteelle",sd26f670ca5d5b0c6:"Supista rivi",sd81933bb5673249f:"Loppuarvo",sd898d99fd9c13de6:"Suodata saatavilla olevia vaihtoehtoja",sdc42f1da42d6411a:"Tyhjenn\xE4 sy\xF6te",se05da6c086901caf:"Siirr\xE4 valintaikkunaa nuolin\xE4pp\xE4imill\xE4",se0955919920ee87d:"P\xE4iv\xE4",se4129fd6b9d7b4c2:"Viimeinen saatavilla oleva p\xE4iv\xE4m\xE4\xE4r\xE4",se682f076f6506f9b:"Siirry sivulle",se922876494171df7:"Laajenna kaikki rivit",sea4f08110bb8f15d:"Poista",sf1f100572e888a9d:"Vaihda edelliseen kuukauteen",sf295af199c723ec8:"Pe",sf59f359396914fa2:"Poista kaikki",sfa991acd65f738bf:x`Näytä tiedoston ${0} tiedot`}});var El={};ls(El,{templates:()=>gb});var gb,lu=c(()=>{m();ke();gb={s023f114f575b5bd5:"Page actuelle",s038b2a0deba58916:"page",s03c44f5a1b0581d4:"s\xE9lectionn\xE9",s08915407b53bac15:"jj",s08a95707b550430f:"mm",s08b06007b5567108:"sur",s09023907b59c38eb:"Aller",s15a16ae9f99f19bf:"Juillet",s15a852e9f9a50fa5:"Juin",s16f483b8e5960729:x`Les ${0} fichiers seront retirés de la liste.`,s1727e353c65eba61:"Effacer la date s\xE9lectionn\xE9e",s17e3edbe032f79ec:"Ouvrir le calendrier modal",s1910f3ebccaec414:x`${0} options sélectionnés`,s1a2dda8f763a68bd:"Janvier",s1e118319b5202c41:"Lun",s1e187019b5262aa6:"Mai",s22237cd4f966764d:"Acc\xE9der \xE0 la page",s2411ce3fdf4fd848:"Glissez-d\xE9posez ou",s281846ef0421c71f:"Novembre",s2c8189544e3ea679:"R\xE9essayer",s2ceb11be2290bb1b:"Annuler",s2e192b19ed15fcf6:"Page",s2fa05f91c1baa29b:x`Supprimer ${0}`,s307db9af9905317d:"R\xE9sum\xE9 des erreurs du formulaire",s31fc8b3aecbb26e8:"tri\xE9",s39938ecdae568740:"Septembre",s39943b8a5733f5d2:"Minuterie de fermeture automatique",s3a4fdb448f231efc:x`Confirmer la suppression de ${0}`,s3b8a6245b12fa2ad:"Fil d'Ariane",s3d195621e562d805:"S\xE9lectionner la ligne",s3dc14a4b8129f989:"Pagination",s407a88a592a0987c:"Ao\xFBt",s4243b0d0a4ac550e:"Afficher les d\xE9tails",s480d27b7a8b69ce5:"Faire d\xE9filer \xE0 gauche",s49730f3d5751a433:"Chargement...",s5033dab8c17f05f2:"Termin\xE9",s5052d10b539eabf0:"Mars",s5068a6876795d628:"S\xE9lectionner les colonnes visibles",s55cb5df23153f152:"Nom du fichier",s58c9c24962d27829:"aaaa",s5e72c12b3367ac87:"parcourez",s5e8250fb85d64c23:"Fermer",s5f4586bc1e2740e6:"Effacer la recherche",s5febcd9b311c16fe:"Faire d\xE9filer \xE0 droite",s626a661dd5858d8f:"R\xE9essayer de charger les donn\xE9es",s63d040e37887f17e:"Aujourd'hui",s6a89bb10338369b4:"Aller \xE0 la page pr\xE9c\xE9dente",s6badfcac7ad931f1:"triable",s6bbd58ca1a2eda67:x`Réessayer d’importer ${0}`,s6c30dc097750c9d7:"Trop de fichiers.",s6c8737bc36f19fb9:x`${0} n’a pas été ajouté. ${1}`,s6cfed919e21ac6ac:"Jeu",s6d24cd19e23b8185:"Mar",s6d93e9447a8ff5b6:"1 fichier ajout\xE9.",s6e64899983bf7004:"Type de fichier non pris en charge.",s6e8a4243bfaaf00e:x`Échec de l’importation de ${0}.`,s71d7ea0584a2503e:"R\xE9duire toutes les lignes",s7350bb367d5e09ab:"Aller \xE0 la derni\xE8re page",s73f51a3532f29159:"D\xE9velopper la ligne",s74aa0319e62b2eb7:"Mer",s7793b811d20184fe:"D\xE9cembre",s78e1e4c3066c51c1:"Effacer la recherche pour",s7a2891a4a7b21922:"Supprimer tous les fichiers ?",s7edad99c6b7bfe88:"Aller \xE0 la page suivante",s7fd3469f78111589:"Ouvrir le menu contextuel",s803ce7e1a2294d50:"Fichiers",s830c75820538c7e8:"Taille du fichier",s83c436ed1bc16dfb:"Afficher plus d'informations",s84d3dbcd121dd01b:"descendant",s88365264d8a05b05:"Passer au mois suivant",s8aa77f708aa0d47e:x`${0} fichiers n’ont pas été ajoutés.`,s8ade4e9d5e804d6a:"Premi\xE8re date disponible",s8af6c50191c92781:"Aller \xE0 la premi\xE8re page",s8e68b824b99140a1:"ascendant",s8f18916860db5d80:"Effacer la s\xE9lection",s90473693178a7d52:"Valeur de d\xE9but",s9094c0cde8fb5058:"Aucun r\xE9sultat trouv\xE9",s909e876731a8febb:"S\xE9lectionner toutes les lignes",s90a641043aa30c1e:"Lignes par page",s931c2a4de30035fa:"Le fichier est trop volumineux.",s979f38023babd06d:"Fermer l'alerte",s9836b719fa8ef857:"Sam",s987ac119fac8d621:"Dim",s98dfb7a8cd8ec342:"S\xE9lectionnez la date du jour",sa1d4559f0fcc5219:"Supprimer le fichier",sa26d7a273074cbf9:"Aucune donn\xE9e disponible",sa3a7061ff10a8138:"lignes",sa6f2645578b2d2bc:"Ann\xE9e",sa7cd5c2ff6d266e7:"Octobre",sb0f3327210fe18fc:"Colonnes",sb47daaf9e1c4a905:"Mois",sb4f1dffbb6be6302:"Effacer",sbae3ce790e7d830e:x`${0} fichiers ajoutés.`,sbbea6041f19ec177:"Erreur lors du chargement des donn\xE9es",sbc083a1dbee9af73:"F\xE9vrier",sbf71aad33942eda3:x`Déplacer le focus vers le champ ${0}`,sbf9c5c5a8e5efad4:"\xC9chou\xE9",sc282eb69908e642e:"Essayez d'ajuster votre recherche",sc592307ea80f16b9:"Inconnu",sc7cf3e7abf40ed01:"D\xE9tails du fichier",sc9ba1c07c319d0ab:"Tableau de donn\xE9es avec",scab955958b9b783e:x`Il y a des erreurs à corriger avant de pouvoir continuer`,scb6b9cb49cf93277:"Avril",scd1dd6ff53d0d01a:"R\xE9essayer",sce83c99eaa1dbdf1:"Type de fichier",scfe20e6b9fcd18ad:"Rechercher dans le tableau",sd0b6082239185272:"Tout s\xE9lectionner",sd186574aa8a68ecb:"Aucun r\xE9sultat pour",sd26f670ca5d5b0c6:"R\xE9duire la ligne",sd81933bb5673249f:"Valeur de fin",sd898d99fd9c13de6:"Filtrer les options disponibles",sdc42f1da42d6411a:"Effacer la saisie",se05da6c086901caf:"D\xE9placer la bo\xEEte de dialogue avec les touches fl\xE9ch\xE9es",se0955919920ee87d:"Jour",se4129fd6b9d7b4c2:"Derni\xE8re date disponible",se682f076f6506f9b:"Aller \xE0 la page",se922876494171df7:"D\xE9velopper toutes les lignes",sea4f08110bb8f15d:"Supprimer",sf1f100572e888a9d:"Passer au mois pr\xE9c\xE9dent",sf295af199c723ec8:"Ven",sf59f359396914fa2:"Tout supprimer",sfa991acd65f738bf:x`Afficher les détails de ${0}`}});var $l={};ls($l,{templates:()=>mb});var mb,cu=c(()=>{m();ke();mb={s023f114f575b5bd5:"Pagina corrente",s038b2a0deba58916:"pagina",s03c44f5a1b0581d4:"selezionato",s08915407b53bac15:"gg",s08a95707b550430f:"mm",s08b06007b5567108:"di",s09023907b59c38eb:"Vai",s15a16ae9f99f19bf:"Luglio",s15a852e9f9a50fa5:"Giugno",s16f483b8e5960729:x`Tutti i ${0} file verranno rimossi dall'elenco.`,s1727e353c65eba61:"Pulisci la data selezionata",s17e3edbe032f79ec:"Apri la finestra del calendario",s1910f3ebccaec414:x`${0} opzioni selezionate`,s1a2dda8f763a68bd:"Gennaio",s1e118319b5202c41:"Lun",s1e187019b5262aa6:"Maggio",s22237cd4f966764d:"Vai a pagina",s2411ce3fdf4fd848:"Trascina e rilascia oppure",s281846ef0421c71f:"Novembre",s2c8189544e3ea679:"Riprova",s2ceb11be2290bb1b:"Annulla",s2e192b19ed15fcf6:"Pagina",s2fa05f91c1baa29b:x`Rimuovi ${0}`,s307db9af9905317d:"Riepilogo degli errori del modulo",s31fc8b3aecbb26e8:"ordinato",s39938ecdae568740:"Settembre",s39943b8a5733f5d2:"Timer di chiusura automatica",s3a4fdb448f231efc:x`Conferma la rimozione di ${0}`,s3b8a6245b12fa2ad:"Percorso di navigazione",s3d195621e562d805:"Seleziona riga",s3dc14a4b8129f989:"Paginazione",s407a88a592a0987c:"Agosto",s4243b0d0a4ac550e:"Visualizza dettagli",s480d27b7a8b69ce5:"Scorri a sinistra",s49730f3d5751a433:"Caricamento...",s5033dab8c17f05f2:"Completato",s5052d10b539eabf0:"Marzo",s5068a6876795d628:"Seleziona colonne visibili",s55cb5df23153f152:"Nome file",s58c9c24962d27829:"aaaa",s5e72c12b3367ac87:"sfoglia",s5e8250fb85d64c23:"Chiudi",s5f4586bc1e2740e6:"Cancella ricerca",s5febcd9b311c16fe:"Scorri a destra",s626a661dd5858d8f:"Riprova a caricare i dati",s63d040e37887f17e:"Oggi",s6a89bb10338369b4:"Vai alla pagina precedente",s6badfcac7ad931f1:"ordinabile",s6bbd58ca1a2eda67:x`Riprova a caricare ${0}`,s6c30dc097750c9d7:"Troppi file.",s6c8737bc36f19fb9:x`${0} non è stato aggiunto. ${1}`,s6cfed919e21ac6ac:"Gio",s6d24cd19e23b8185:"Mar",s6d93e9447a8ff5b6:"1 file aggiunto.",s6e64899983bf7004:"Tipo di file non supportato.",s6e8a4243bfaaf00e:x`Caricamento di ${0} non riuscito.`,s71d7ea0584a2503e:"Comprimi tutte le righe",s7350bb367d5e09ab:"Vai all'ultima pagina",s73f51a3532f29159:"Espandi riga",s74aa0319e62b2eb7:"Mer",s7793b811d20184fe:"Dicembre",s78e1e4c3066c51c1:"Cancella la ricerca per",s7a2891a4a7b21922:"Rimuovere tutti i file?",s7edad99c6b7bfe88:"Vai alla pagina successiva",s7fd3469f78111589:"Apri il menu contestuale",s803ce7e1a2294d50:"File",s830c75820538c7e8:"Dimensione file",s83c436ed1bc16dfb:"Mostra pi\xF9 informazioni",s84d3dbcd121dd01b:"discendente",s88365264d8a05b05:"Passa al mese successivo",s8aa77f708aa0d47e:x`${0} file non sono stati aggiunti.`,s8ade4e9d5e804d6a:"Prima data disponibile",s8af6c50191c92781:"Vai alla prima pagina",s8e68b824b99140a1:"ascendente",s8f18916860db5d80:"Rimuovi selezione",s90473693178a7d52:"Valore iniziale",s9094c0cde8fb5058:"Nessun risultato trovato",s909e876731a8febb:"Seleziona tutte le righe",s90a641043aa30c1e:"Righe per pagina",s931c2a4de30035fa:"Il file \xE8 troppo grande.",s979f38023babd06d:"Chiudi avviso",s9836b719fa8ef857:"Sab",s987ac119fac8d621:"Dom",s98dfb7a8cd8ec342:"Seleziona la data odierna",sa1d4559f0fcc5219:"Rimuovi file",sa26d7a273074cbf9:"Nessun dato disponibile",sa3a7061ff10a8138:"righe",sa6f2645578b2d2bc:"Anno",sa7cd5c2ff6d266e7:"Ottobre",sb0f3327210fe18fc:"Colonne",sb47daaf9e1c4a905:"Mese",sb4f1dffbb6be6302:"Pulisci",sbae3ce790e7d830e:x`${0} file aggiunti.`,sbbea6041f19ec177:"Errore nel caricamento dei dati",sbc083a1dbee9af73:"Febbraio",sbf71aad33942eda3:x`Sposta il focus sul campo ${0}`,sbf9c5c5a8e5efad4:"Non riuscito",sc282eb69908e642e:"Prova a modificare la tua ricerca",sc592307ea80f16b9:"Sconosciuto",sc7cf3e7abf40ed01:"Dettagli file",sc9ba1c07c319d0ab:"Tabella dati con",scab955958b9b783e:x`Ci sono errori da correggere prima di poter continuare`,scb6b9cb49cf93277:"Aprile",scd1dd6ff53d0d01a:"Riprova",sce83c99eaa1dbdf1:"Tipo di file",scfe20e6b9fcd18ad:"Cerca nella tabella",sd0b6082239185272:"Seleziona tutto",sd186574aa8a68ecb:"Nessun risultato per",sd26f670ca5d5b0c6:"Comprimi riga",sd81933bb5673249f:"Valore finale",sd898d99fd9c13de6:"Filtra le opzioni disponibili",sdc42f1da42d6411a:"Pulisci il campo di input",se05da6c086901caf:"Sposta la finestra di dialogo con i tasti freccia",se0955919920ee87d:"Giorno",se4129fd6b9d7b4c2:"Ultima data disponibile",se682f076f6506f9b:"Vai a pagina",se922876494171df7:"Espandi tutte le righe",sea4f08110bb8f15d:"Rimuovi",sf1f100572e888a9d:"Passa al mese precedente",sf295af199c723ec8:"Ven",sf59f359396914fa2:"Rimuovi tutto",sfa991acd65f738bf:x`Visualizza dettagli di ${0}`}});var Al={};ls(Al,{templates:()=>bb});var bb,du=c(()=>{m();ke();bb={s023f114f575b5bd5:"Huidige pagina",s038b2a0deba58916:"pagina",s03c44f5a1b0581d4:"geselecteerd",s08915407b53bac15:"dd",s08a95707b550430f:"mm",s08b06007b5567108:"van",s09023907b59c38eb:"Gaan",s15a16ae9f99f19bf:"Juli",s15a852e9f9a50fa5:"Juni",s16f483b8e5960729:x`Alle ${0} bestanden worden uit de lijst verwijderd.`,s1727e353c65eba61:"Wis geselecteerde datum",s17e3edbe032f79ec:"Open kalenderpop-up",s1910f3ebccaec414:x`${0} geselecteerd`,s1a2dda8f763a68bd:"Januari",s1e118319b5202c41:"Ma",s1e187019b5262aa6:"Mei",s22237cd4f966764d:"Ga naar pagina",s2411ce3fdf4fd848:"Sleep en zet neer of",s281846ef0421c71f:"November",s2c8189544e3ea679:"Opnieuw proberen",s2ceb11be2290bb1b:"Annuleren",s2e192b19ed15fcf6:"Pagina",s2fa05f91c1baa29b:x`${0} verwijderen`,s307db9af9905317d:"Formulierfoutoverzicht",s31fc8b3aecbb26e8:"gesorteerd",s39938ecdae568740:"September",s39943b8a5733f5d2:"Automatisch sluiten timer",s3a4fdb448f231efc:x`Verwijderen van ${0} bevestigen`,s3b8a6245b12fa2ad:"Kruimelpad",s3d195621e562d805:"Selecteer rij",s3dc14a4b8129f989:"Paginering",s407a88a592a0987c:"Augustus",s4243b0d0a4ac550e:"Details bekijken",s480d27b7a8b69ce5:"Scroll links",s49730f3d5751a433:"Laden...",s5033dab8c17f05f2:"Voltooid",s5052d10b539eabf0:"Maart",s5068a6876795d628:"Selecteer zichtbare kolommen",s55cb5df23153f152:"Bestandsnaam",s58c9c24962d27829:"jjjj",s5e72c12b3367ac87:"blader",s5e8250fb85d64c23:"Sluiten",s5f4586bc1e2740e6:"Zoekopdracht wissen",s5febcd9b311c16fe:"Scroll rechts",s626a661dd5858d8f:"Probeer gegevens opnieuw in te laden",s63d040e37887f17e:"Vandaag",s6a89bb10338369b4:"Ga naar vorige pagina",s6badfcac7ad931f1:"sorteerbaar",s6bbd58ca1a2eda67:x`Probeer ${0} opnieuw te uploaden`,s6c30dc097750c9d7:"Te veel bestanden.",s6c8737bc36f19fb9:x`${0} is niet toegevoegd. ${1}`,s6cfed919e21ac6ac:"Do",s6d24cd19e23b8185:"Di",s6d93e9447a8ff5b6:"1 bestand toegevoegd.",s6e64899983bf7004:"Bestandstype wordt niet ondersteund.",s6e8a4243bfaaf00e:x`${0} kon niet worden geüpload.`,s71d7ea0584a2503e:"Alle rijen inklappen",s7350bb367d5e09ab:"Ga naar laatste pagina",s73f51a3532f29159:"Rij uitklappen",s74aa0319e62b2eb7:"Wo",s7793b811d20184fe:"December",s78e1e4c3066c51c1:"Zoekopdracht voor wissen",s7a2891a4a7b21922:"Alle bestanden verwijderen?",s7edad99c6b7bfe88:"Ga naar volgende pagina",s7fd3469f78111589:"Open contextmenu",s803ce7e1a2294d50:"Bestanden",s830c75820538c7e8:"Bestandsgrootte",s83c436ed1bc16dfb:"Toon meer informatie",s84d3dbcd121dd01b:"aflopend",s88365264d8a05b05:"Schakel naar volgende maand",s8aa77f708aa0d47e:x`${0} bestanden zijn niet toegevoegd.`,s8ade4e9d5e804d6a:"Eerste beschikbare datum",s8af6c50191c92781:"Ga naar eerste pagina",s8e68b824b99140a1:"oplopend",s8f18916860db5d80:"Wis selectie",s90473693178a7d52:"Startwaarde",s9094c0cde8fb5058:"Geen resultaten gevonden",s909e876731a8febb:"Selecteer alle rijen",s90a641043aa30c1e:"Rijen per pagina",s931c2a4de30035fa:"Bestand is te groot.",s979f38023babd06d:"Waarschuwing sluiten",s9836b719fa8ef857:"Za",s987ac119fac8d621:"Zo",s98dfb7a8cd8ec342:"Selecteer de datum van vandaag",sa1d4559f0fcc5219:"Bestand verwijderen",sa26d7a273074cbf9:"Geen gegevens beschikbaar",sa3a7061ff10a8138:"rijen",sa6f2645578b2d2bc:"Jaar",sa7cd5c2ff6d266e7:"Oktober",sb0f3327210fe18fc:"Kolommen",sb47daaf9e1c4a905:"Maand",sb4f1dffbb6be6302:"Wis",sbae3ce790e7d830e:x`${0} bestanden toegevoegd.`,sbbea6041f19ec177:"Fout bij het laden van gegevens",sbc083a1dbee9af73:"Februari",sbf71aad33942eda3:x`Verplaats focus naar veld ${0}`,sbf9c5c5a8e5efad4:"Mislukt",sc282eb69908e642e:"Probeer uw zoekopdracht aan te passen",sc592307ea80f16b9:"Onbekend",sc7cf3e7abf40ed01:"Bestandsdetails",sc9ba1c07c319d0ab:"Gegevenstabel met",scab955958b9b783e:x`Er zijn fouten die gecorrigeerd moeten worden voordat u kunt doorgaan`,scb6b9cb49cf93277:"April",scd1dd6ff53d0d01a:"Opnieuw proberen",sce83c99eaa1dbdf1:"Bestandstype",scfe20e6b9fcd18ad:"Zoek tabel",sd0b6082239185272:"Alles selecteren",sd186574aa8a68ecb:"Geen resultaten voor",sd26f670ca5d5b0c6:"Rij inklappen",sd81933bb5673249f:"Eindwaarde",sd898d99fd9c13de6:"Filter beschikbare opties",sdc42f1da42d6411a:"Wis invoer",se05da6c086901caf:"Dialoogvenster verplaatsen met de pijltoetsen",se0955919920ee87d:"Dag",se4129fd6b9d7b4c2:"Laatste beschikbare datum",se682f076f6506f9b:"Ga naar pagina",se922876494171df7:"Alle rijen uitklappen",sea4f08110bb8f15d:"Verwijderen",sf1f100572e888a9d:"Schakel naar vorige maand",sf295af199c723ec8:"Vr",sf59f359396914fa2:"Alles verwijderen",sfa991acd65f738bf:x`Details van ${0} bekijken`}});var Ml={};ls(Ml,{templates:()=>yb});var yb,pu=c(()=>{m();ke();yb={s023f114f575b5bd5:"Gjeldende side",s038b2a0deba58916:"side",s03c44f5a1b0581d4:"valgt",s08915407b53bac15:"dd",s08a95707b550430f:"mm",s08b06007b5567108:"av",s09023907b59c38eb:"G\xE5",s15a16ae9f99f19bf:"Juli",s15a852e9f9a50fa5:"Juni",s16f483b8e5960729:x`Alle ${0} filene fjernes fra listen.`,s1727e353c65eba61:"Rens valgt dato",s17e3edbe032f79ec:"\xC5pne kalendermodal",s1910f3ebccaec414:x`${0} alternativer valgt`,s1a2dda8f763a68bd:"Januar",s1e118319b5202c41:"Man",s1e187019b5262aa6:"Mai",s22237cd4f966764d:"G\xE5 til side",s2411ce3fdf4fd848:"Dra og slipp eller",s281846ef0421c71f:"November",s2c8189544e3ea679:"Pr\xF8v igjen",s2ceb11be2290bb1b:"Avbryt",s2e192b19ed15fcf6:"Side",s2fa05f91c1baa29b:x`Fjern ${0}`,s307db9af9905317d:"Skjema feil oppsummering",s31fc8b3aecbb26e8:"sortert",s39938ecdae568740:"September",s39943b8a5733f5d2:"Automatisk lukk-timer",s3a4fdb448f231efc:x`Bekreft fjerning av ${0}`,s3b8a6245b12fa2ad:"Br\xF8dsmuler",s3d195621e562d805:"Velg rad",s3dc14a4b8129f989:"Paginering",s407a88a592a0987c:"August",s4243b0d0a4ac550e:"Vis detaljer",s480d27b7a8b69ce5:"Rull til venstre",s49730f3d5751a433:"Laster...",s5033dab8c17f05f2:"Fullf\xF8rt",s5052d10b539eabf0:"Mars",s5068a6876795d628:"Velg synlige kolonner",s55cb5df23153f152:"Filnavn",s58c9c24962d27829:"\xE5\xE5\xE5\xE5",s5e72c12b3367ac87:"bla gjennom",s5e8250fb85d64c23:"Lukk",s5f4586bc1e2740e6:"Fjern s\xF8k",s5febcd9b311c16fe:"Rull til h\xF8yre",s626a661dd5858d8f:"Pr\xF8v \xE5 laste data p\xE5 nytt",s63d040e37887f17e:"I dag",s6a89bb10338369b4:"G\xE5 til forrige side",s6badfcac7ad931f1:"sorterbar",s6bbd58ca1a2eda67:x`Prøv å laste opp ${0} på nytt`,s6c30dc097750c9d7:"For mange filer.",s6c8737bc36f19fb9:x`${0} ble ikke lagt til. ${1}`,s6cfed919e21ac6ac:"Tor",s6d24cd19e23b8185:"Tir",s6d93e9447a8ff5b6:"1 fil er lagt til.",s6e64899983bf7004:"Filtypen st\xF8ttes ikke.",s6e8a4243bfaaf00e:x`${0} kunne ikke lastes opp.`,s71d7ea0584a2503e:"Trekk sammen alle rader",s7350bb367d5e09ab:"G\xE5 til siste side",s73f51a3532f29159:"Utvid rad",s74aa0319e62b2eb7:"Ons",s7793b811d20184fe:"Desember",s78e1e4c3066c51c1:"Fjern s\xF8k for",s7a2891a4a7b21922:"Fjerne alle filer?",s7edad99c6b7bfe88:"G\xE5 til neste side",s7fd3469f78111589:"\xC5pne kontekstmeny",s803ce7e1a2294d50:"Filer",s830c75820538c7e8:"Filst\xF8rrelse",s83c436ed1bc16dfb:"Vis mer informasjon",s84d3dbcd121dd01b:"synkende",s88365264d8a05b05:"Bytt til neste m\xE5ned",s8aa77f708aa0d47e:x`${0} filer ble ikke lagt til.`,s8ade4e9d5e804d6a:"F\xF8rste tilgjengelige dato",s8af6c50191c92781:"G\xE5 til f\xF8rste side",s8e68b824b99140a1:"stigende",s8f18916860db5d80:"Ryd valg",s90473693178a7d52:"Startverdi",s9094c0cde8fb5058:"Ingen resultater funnet",s909e876731a8febb:"Velg alle rader",s90a641043aa30c1e:"Rader per side",s931c2a4de30035fa:"Filen er for stor.",s979f38023babd06d:"Lukk varsel",s9836b719fa8ef857:"L\xF8r",s987ac119fac8d621:"S\xF8n",s98dfb7a8cd8ec342:"Velg dagens dato",sa1d4559f0fcc5219:"Fjern fil",sa26d7a273074cbf9:"Ingen data tilgjengelig",sa3a7061ff10a8138:"rader",sa6f2645578b2d2bc:"\xC5r",sa7cd5c2ff6d266e7:"Oktober",sb0f3327210fe18fc:"Kolonner",sb47daaf9e1c4a905:"M\xE5ned",sb4f1dffbb6be6302:"Rens",sbae3ce790e7d830e:x`${0} filer er lagt til.`,sbbea6041f19ec177:"Feil ved lasting av data",sbc083a1dbee9af73:"Februar",sbf71aad33942eda3:x`Flytt fokus til feltet ${0}`,sbf9c5c5a8e5efad4:"Mislykket",sc282eb69908e642e:"Pr\xF8v \xE5 justere s\xF8ket ditt",sc592307ea80f16b9:"Ukjent",sc7cf3e7abf40ed01:"Fildetaljer",sc9ba1c07c319d0ab:"Datatabell med",scab955958b9b783e:x`Det er feil som må rettes før du kan fortsette`,scb6b9cb49cf93277:"April",scd1dd6ff53d0d01a:"Pr\xF8v igjen",sce83c99eaa1dbdf1:"Filtype",scfe20e6b9fcd18ad:"S\xF8k i tabell",sd0b6082239185272:"Velg alle",sd186574aa8a68ecb:"Ingen resultater for",sd26f670ca5d5b0c6:"Trekk sammen rad",sd81933bb5673249f:"Sluttverdi",sd898d99fd9c13de6:"Filtrer tilgjengelige alternativer",sdc42f1da42d6411a:"Rens inputfelt",se05da6c086901caf:"Flytt dialogboksen med piltastene",se0955919920ee87d:"Dag",se4129fd6b9d7b4c2:"Siste tilgjengelige dato",se682f076f6506f9b:"G\xE5 til side",se922876494171df7:"Utvid alle rader",sea4f08110bb8f15d:"Fjern",sf1f100572e888a9d:"Bytt til forrige m\xE5ned",sf295af199c723ec8:"Fre",sf59f359396914fa2:"Fjern alle",sfa991acd65f738bf:x`Vis detaljer for ${0}`}});var Tl={};ls(Tl,{templates:()=>vb});var vb,fu=c(()=>{m();ke();vb={s023f114f575b5bd5:"Nuvarande sida",s038b2a0deba58916:"sida",s03c44f5a1b0581d4:"vald",s08915407b53bac15:"dd",s08a95707b550430f:"mm",s08b06007b5567108:"av",s09023907b59c38eb:"G\xE5",s15a16ae9f99f19bf:"Juli",s15a852e9f9a50fa5:"Juni",s16f483b8e5960729:x`Alla ${0} filer tas bort från listan.`,s1727e353c65eba61:"Rensa valt datum",s17e3edbe032f79ec:"\xD6ppna kalender",s1910f3ebccaec414:x`${0} valda alternativ`,s1a2dda8f763a68bd:"Januari",s1e118319b5202c41:"M\xE5n",s1e187019b5262aa6:"Maj",s22237cd4f966764d:"G\xE5 till sida",s2411ce3fdf4fd848:"Dra och sl\xE4pp eller",s281846ef0421c71f:"November",s2c8189544e3ea679:"F\xF6rs\xF6k igen",s2ceb11be2290bb1b:"Avbryt",s2e192b19ed15fcf6:"Sida",s2fa05f91c1baa29b:x`Ta bort ${0}`,s307db9af9905317d:"Sammanfattning av formul\xE4rfel",s31fc8b3aecbb26e8:"sorterad",s39938ecdae568740:"September",s39943b8a5733f5d2:"Automatisk st\xE4ngningstimer",s3a4fdb448f231efc:x`Bekräfta borttagning av ${0}`,s3b8a6245b12fa2ad:"Br\xF6dsmulor",s3d195621e562d805:"V\xE4lj rad",s3dc14a4b8129f989:"Paginering",s407a88a592a0987c:"Augusti",s4243b0d0a4ac550e:"Visa information",s480d27b7a8b69ce5:"Scrolla v\xE4nster",s49730f3d5751a433:"Laddar...",s5033dab8c17f05f2:"Slutf\xF6rd",s5052d10b539eabf0:"Mars",s5068a6876795d628:"V\xE4lj synliga kolumner",s55cb5df23153f152:"Filnamn",s58c9c24962d27829:"\xC5\xC5\xC5\xC5",s5e72c12b3367ac87:"bl\xE4ddra",s5e8250fb85d64c23:"St\xE4ng",s5f4586bc1e2740e6:"Rensa s\xF6kning",s5febcd9b311c16fe:"Scrolla h\xF6ger",s626a661dd5858d8f:"F\xF6rs\xF6k att ladda data igen",s63d040e37887f17e:"Idag",s6a89bb10338369b4:"G\xE5 till f\xF6reg\xE5ende sida",s6badfcac7ad931f1:"sorterbar",s6bbd58ca1a2eda67:x`Försök ladda upp ${0} igen`,s6c30dc097750c9d7:"F\xF6r m\xE5nga filer.",s6c8737bc36f19fb9:x`${0} lades inte till. ${1}`,s6cfed919e21ac6ac:"Tor",s6d24cd19e23b8185:"Tis",s6d93e9447a8ff5b6:"1 fil har lagts till.",s6e64899983bf7004:"Filtypen st\xF6ds inte",s6e8a4243bfaaf00e:x`${0} kunde inte laddas upp.`,s71d7ea0584a2503e:"F\xE4ll ihop alla rader",s7350bb367d5e09ab:"G\xE5 till sista sidan",s73f51a3532f29159:"Expandera rad",s74aa0319e62b2eb7:"Ons",s7793b811d20184fe:"December",s78e1e4c3066c51c1:"Rensa s\xF6kning f\xF6r",s7a2891a4a7b21922:"Ta bort alla filer?",s7edad99c6b7bfe88:"G\xE5 till n\xE4sta sida",s7fd3469f78111589:"\xD6ppna meny",s803ce7e1a2294d50:"Filer",s830c75820538c7e8:"Filstorlek",s83c436ed1bc16dfb:"Visa mer information",s84d3dbcd121dd01b:"fallande",s88365264d8a05b05:"V\xE4xla till n\xE4sta m\xE5nad",s8aa77f708aa0d47e:x`${0} filer lades inte till.`,s8ade4e9d5e804d6a:"F\xF6rsta tillg\xE4ngliga datum",s8af6c50191c92781:"G\xE5 till f\xF6rsta sidan",s8e68b824b99140a1:"stigande",s8f18916860db5d80:"Rensa val",s90473693178a7d52:"Startv\xE4rde",s9094c0cde8fb5058:"Inga resultat hittades",s909e876731a8febb:"V\xE4lj alla rader",s90a641043aa30c1e:"Rader per sida",s931c2a4de30035fa:"Filen \xE4r f\xF6r stor.",s979f38023babd06d:"St\xE4ng varning",s9836b719fa8ef857:"L\xF6r",s987ac119fac8d621:"S\xF6n",s98dfb7a8cd8ec342:"V\xE4lj dagens datum",sa1d4559f0fcc5219:"Ta bort fil",sa26d7a273074cbf9:"Inga data tillg\xE4ngliga",sa3a7061ff10a8138:"rader",sa6f2645578b2d2bc:"\xC5r",sa7cd5c2ff6d266e7:"Oktober",sb0f3327210fe18fc:"Kolumner",sb47daaf9e1c4a905:"M\xE5nad",sb4f1dffbb6be6302:"Rensa",sbae3ce790e7d830e:x`${0} filer har lagts till.`,sbbea6041f19ec177:"Fel vid inladdning av data",sbc083a1dbee9af73:"Februari",sbf71aad33942eda3:x`Flytta fokus till fältet ${0}`,sbf9c5c5a8e5efad4:"Misslyckad",sc282eb69908e642e:"Prova att justera din s\xF6kning",sc592307ea80f16b9:"Ok\xE4nd",sc7cf3e7abf40ed01:"Filinformation",sc9ba1c07c319d0ab:"Datatabell med",scab955958b9b783e:x`Det finns fel att rätta innan du kan fortsätta`,scb6b9cb49cf93277:"April",scd1dd6ff53d0d01a:"F\xF6rs\xF6k igen",sce83c99eaa1dbdf1:"Filtyp",scfe20e6b9fcd18ad:"S\xF6ktabell",sd0b6082239185272:"V\xE4lj alla",sd186574aa8a68ecb:"Inga resultat f\xF6r",sd26f670ca5d5b0c6:"F\xE4ll ihop rad",sd81933bb5673249f:"Slutv\xE4rde",sd898d99fd9c13de6:"S\xF6k i listan av val",sdc42f1da42d6411a:"Rensa text",se05da6c086901caf:"Flytta dialogrutan med piltangenterna",se0955919920ee87d:"Dag",se4129fd6b9d7b4c2:"Sista tillg\xE4ngliga datum",se682f076f6506f9b:"G\xE5 till sida",se922876494171df7:"Expandera alla rader",sea4f08110bb8f15d:"Ta bort",sf1f100572e888a9d:"V\xE4xla till f\xF6reg\xE5ende m\xE5nad",sf295af199c723ec8:"Fre",sf59f359396914fa2:"Ta bort alla",sfa991acd65f738bf:x`Visa information om ${0}`}});var hu,uu,gu,mu,Ll=c(()=>{m();ke();ru();iu();au();nu();lu();cu();du();pu();fu();hu=new Map([["sv",Tl],["no",Ml],["nl",Al],["it",$l],["fr",El],["fi",Sl],["de",Cl],["da",kl]]),gu=({extraLocales:e,extraTemplates:t}={extraLocales:[],extraTemplates:new Map})=>{let s=[...ou];for(let[r,n]of t)hu.set(r,n);for(let r of e)s.push(r);let o=yp({sourceLocale:su,targetLocales:s,loadLocale:async r=>{let n=hu.get(r);return n||Promise.reject(new Error(`Locale ${r} not found`))}});return uu=o.getLocale,o},mu=()=>uu?.()??navigator.language});var pt,Rl=c(()=>{m();J();Oe();pt=class extends B{};pt._regularSVG='<path d="M15 9.5L10.5 15L8.5 13M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';pt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM15.5805 9.97493C15.8428 9.65434 15.7955 9.18183 15.4749 8.91953C15.1543 8.65724 14.6818 8.70449 14.4195 9.02507L10.4443 13.8837L9.03033 12.4697C8.73744 12.1768 8.26256 12.1768 7.96967 12.4697C7.67678 12.7626 7.67678 13.2374 7.96967 13.5303L9.96967 15.5303C10.1195 15.6802 10.3257 15.7596 10.5374 15.7491C10.749 15.7385 10.9463 15.6389 11.0805 15.4749L15.5805 9.97493Z" fill="currentColor"/>';pt._name="circle-check";pt._width=24;pt._height=24;pt._viewBox="0 0 24 24";pt=i([$("gds-icon-circle-check")],pt)});var Ft,bu=c(()=>{m();J();Oe();Ft=class extends B{};Ft._regularSVG='<path d="M15 9L9 15M15 15L9 9M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';Ft._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM9.53033 8.46967C9.23744 8.17678 8.76256 8.17678 8.46967 8.46967C8.17678 8.76256 8.17678 9.23744 8.46967 9.53033L10.9393 12L8.46967 14.4697C8.17678 14.7626 8.17678 15.2374 8.46967 15.5303C8.76256 15.8232 9.23744 15.8232 9.53033 15.5303L12 13.0607L14.4697 15.5303C14.7626 15.8232 15.2374 15.8232 15.5303 15.5303C15.8232 15.2374 15.8232 14.7626 15.5303 14.4697L13.0607 12L15.5303 9.53033C15.8232 9.23744 15.8232 8.76256 15.5303 8.46967C15.2374 8.17678 14.7626 8.17678 14.4697 8.46967L12 10.9393L9.53033 8.46967Z" fill="currentColor"/>';Ft._name="circle-x";Ft._width=24;Ft._height=24;Ft._viewBox="0 0 24 24";Ft=i([$("gds-icon-circle-x")],Ft)});var xb,yu,vu=c(()=>{m();D();xb=L`
  :host {
    --_track-bg: var(--gds-sys-color-l3-neutral-02);
    --_fill-color: var(--gds-sys-color-l3-neutral-03);
    --_label-color: var(--gds-sys-color-content-neutral-01);
    --_track-height: var(--gds-sys-space-3xs);
    --_font: var(--gds-sys-text-detail-s-book);
    --_icon-size: var(--gds-sys-space-m);
    --_row-gap: var(--gds-sys-space-xs);
    --_label-gap: var(--gds-sys-space-s);
    --_indeterminate-inset: 88%;
    --_indeterminate-duration: 2.1s;
    --_indeterminate-easing-lead: cubic-bezier(0.2, 0, 0.3, 1);
    --_indeterminate-easing-trail: cubic-bezier(0.7, 0, 0.8, 1);
    --_t-easing-out: cubic-bezier(var(--gds-sys-motion-easing-ease-out));
    --_t-duration: var(--gds-sys-motion-duration-fast);

    display: flex;
    flex-direction: column;
    gap: var(--_row-gap);
  }

  :host([size='small']) {
    --_font: var(--gds-sys-text-detail-xs-book);
    --_icon-size: var(--gds-sys-space-s);
    --_row-gap: var(--gds-sys-space-2xs);
    --_label-gap: var(--gds-sys-space-xs);
  }

  :host([variant='positive']) {
    --_fill-color: var(--gds-sys-color-content-positive-01);
  }

  :host([variant='negative']) {
    --_fill-color: var(--gds-sys-color-content-negative-01);
  }

  .visually-hidden {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
  }

  #label-row {
    align-items: center;
    display: flex;
    font: var(--_font);
    gap: var(--_label-gap);
    justify-content: space-between;
    min-height: var(--_icon-size);
  }

  #label {
    color: var(--_label-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  #trail {
    color: var(--_label-color);
    flex: none;
    white-space: nowrap;
  }

  .status-icon {
    display: block;
    flex: none;
  }

  :host([variant='positive']) .status-icon {
    color: var(--gds-sys-color-content-positive-01);
  }

  :host([variant='negative']) .status-icon {
    color: var(--gds-sys-color-content-negative-01);
  }

  #track {
    border-radius: var(--gds-sys-radius-max);
    overflow: hidden;
    position: relative;
  }

  progress {
    -webkit-appearance: none;
    appearance: none;
    background: var(--_track-bg);
    border: none;
    border-radius: var(--gds-sys-radius-max);
    display: block;
    height: var(--_track-height);
    overflow: hidden;
    width: 100%;
  }

  progress::-webkit-progress-bar {
    background: var(--_track-bg);
    border-radius: var(--gds-sys-radius-max);
  }

  progress::-webkit-progress-value {
    background: var(--_fill-color);
    border-radius: var(--gds-sys-radius-max);
    transition: inline-size var(--_t-duration) var(--_t-easing-out);
  }

  progress::-moz-progress-bar {
    background: var(--_fill-color);
    border-radius: var(--gds-sys-radius-max);
  }

  /* Painted as a sibling of the native element rather than on it: an indeterminate
     <progress> exposes no value pseudo-element in Chromium. Insets are animated
     rather than transforms so the pill radius isn't squashed by scaling.

     The two edges run as separate animations over the same span, so neither is ever
     parked while the other catches up. The leading edge pulls away while the trailing
     edge lags, which stretches the bar mid-track and collapses it against each end.

     Both curves are shaped y1=0 / y2=1, so each edge starts and ends at zero velocity.
     That matters because alternating mirrors the curve: any residual speed at the
     turnaround would flip sign instantly and read as a hard bounce. The difference
     between the curves is where the motion happens, not how it starts or stops. */
  #indeterminate-fill {
    animation:
      gds-progress-indeterminate-head var(--_indeterminate-duration) infinite
        alternate var(--_indeterminate-easing-lead),
      gds-progress-indeterminate-tail var(--_indeterminate-duration) infinite
        alternate var(--_indeterminate-easing-trail);
    background: var(--_fill-color);
    border-radius: var(--gds-sys-radius-max);
    inset-block: 0;
    position: absolute;
  }

  @keyframes gds-progress-indeterminate-head {
    from {
      inset-inline-end: var(--_indeterminate-inset);
    }
    to {
      inset-inline-end: 0%;
    }
  }

  @keyframes gds-progress-indeterminate-tail {
    from {
      inset-inline-start: 0%;
    }
    to {
      inset-inline-start: var(--_indeterminate-inset);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    progress::-webkit-progress-value {
      transition: none;
    }

    :host {
      --_indeterminate-duration: 4s;
    }
  }
`,yu=xb});var ma,Qs,Pl,Ol,xu,We,ba,_u=c(()=>{m();ke();le();Is();Ct();_e();J();we();St();Et();Ll();Ke();Rl();bu();vu();We=class extends I{constructor(){super(...arguments),d(this,Qs),this.label="",this.value=0,this.max=100,this.variant="information",this.size="large",this.indeterminate=!1,this.plain=!1,this.hideValue=!1,this._currentLocale=navigator.language,d(this,ma,e=>{let t=e.detail;t?.status==="ready"&&(this._currentLocale=t.readyLocale)})}connectedCallback(){super.connectedCallback(),this._currentLocale=mu(),window.addEventListener("lit-localize-status",a(this,ma))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("lit-localize-status",a(this,ma))}render(){let e=g(this,Qs,Pl).call(this);return _`
      ${X(this.plain,()=>_`<span id="label" class="visually-hidden">${this.label}</span>`,()=>_`
          <div id="label-row">
            <span id="label">${this.label}</span>
            ${g(this,Qs,xu).call(this)}
          </div>
        `)}

      <div id="track">
        <progress
          id="control"
          max=${e.max}
          value=${q(this.indeterminate?void 0:e.value)}
          aria-labelledby=${q(this.label?"label":void 0)}
          aria-valuetext=${q(g(this,Qs,Ol).call(this))}
        ></progress>
        ${X(this.indeterminate,()=>_`<div id="indeterminate-fill" aria-hidden="true"></div>`)}
      </div>
    `}};ma=new WeakMap;Qs=new WeakSet;Pl=function(){let e=this.max>0?this.max:100,t=Math.max(0,Math.min(e,this.value));return{value:t,max:e,ratio:t/e}};Ol=function(){if(this.trail)return this.trail;if(!this.indeterminate)return new Intl.NumberFormat(this._currentLocale,{style:"percent"}).format(g(this,Qs,Pl).call(this).ratio)};xu=function(){if(this.hideValue)return null;if(this.trail)return _`<span id="trail">${this.trail}</span>`;if(this.indeterminate)return null;let e=this.size==="small"?"s":"m";return X(this.variant==="positive",()=>_`<gds-icon-circle-check
          class="status-icon"
          solid
          size=${e}
          label=${ie("Completed")}
        ></gds-icon-circle-check>`,()=>X(this.variant==="negative",()=>_`<gds-icon-circle-x
              class="status-icon"
              solid
              size=${e}
              label=${ie("Failed")}
            ></gds-icon-circle-x>`,()=>_`<span id="trail">${g(this,Qs,Ol).call(this)}</span>`))};We.styles=[N,yu];i([p()],We.prototype,"label",2);i([p({type:Number})],We.prototype,"value",2);i([p({type:Number})],We.prototype,"max",2);i([p({reflect:!0})],We.prototype,"variant",2);i([p({reflect:!0})],We.prototype,"size",2);i([E()],We.prototype,"flex-direction",2);i([p({type:Boolean,reflect:!0})],We.prototype,"indeterminate",2);i([p({type:Boolean,reflect:!0})],We.prototype,"plain",2);i([p({type:Boolean,reflect:!0,attribute:"hide-value"})],We.prototype,"hideValue",2);i([p()],We.prototype,"trail",2);i([se()],We.prototype,"_currentLocale",2);We=i([Ae(),Se({labelledBy:"#control"})],We);ba=class extends ge(me(Ee(We))){};ba=i([$("gds-progress",{dependsOn:[pt,Ft]})],ba)});var wu=c(()=>{m();_u();ba.define()});var ku=c(()=>{wu()});function _b(e){this._$AN!==void 0?(ya(this),this._$AM=e,Cu(this)):this._$AM=e}function wb(e,t=!1,s=0){let o=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(t)if(Array.isArray(o))for(let n=s;n<o.length;n++)Pr(o[n],!1),ya(o[n]);else o!=null&&(Pr(o,!1),ya(o));else Pr(this,e)}var Pr,ya,Cu,kb,va,Su=c(()=>{dn();us();us();Pr=(e,t)=>{let s=e._$AN;if(s===void 0)return!1;for(let o of s)o._$AO?.(t,!1),Pr(o,t);return!0},ya=e=>{let t,s;do{if((t=e._$AM)===void 0)break;s=t._$AN,s.delete(e),e=t}while(s?.size===0)},Cu=e=>{for(let t;t=e._$AM;e=t){let s=t._$AN;if(s===void 0)t._$AN=s=new Set;else if(s.has(e))break;s.add(e),kb(t)}};kb=e=>{e.type==Ie.CHILD&&(e._$AP??=wb,e._$AQ??=_b)},va=class extends tt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,s,o){super._$AT(t,s,o),Cu(this),this.isConnected=t._$AU}_$AO(t,s=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),s&&(Pr(this,t),ya(this))}setValue(t){if(xi(this._$Ct))this._$Ct._$AI(t,this);else{let s=[...this._$Ct._$AH];s[this._$Ci]=t,this._$Ct._$AI(s,this,0)}}disconnected(){}reconnected(){}}});var Eu,Fl,zl,$u,Au=c(()=>{et();Su();us();Eu=()=>new Fl,Fl=class{},zl=new WeakMap,$u=mt(class extends va{render(e){return R}update(e,[t]){let s=t!==this.G;return s&&this.rt(void 0),(s||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),R}rt(e){if(this.G!==void 0)if(this.isConnected||(e=void 0),typeof this.G=="function"){let t=this.ht??globalThis,s=zl.get(t);s===void 0&&(s=new WeakMap,zl.set(t,s)),s.get(this.G)!==void 0&&this.G.call(this.ht,void 0),s.set(this.G,e),e!==void 0&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return typeof this.G=="function"?zl.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}})});var Mu=c(()=>{Au()});var Cb,Tu,Lu=c(()=>{m();D();Cb=L`
  :host {
    box-sizing: border-box;
    display: block;
    max-width: 100%;
    container-type: inline-size;
  }

  #alert-message {
    --grid-areas: 'wrapper cta close';
  }

  #alert-message.timeout {
      --grid-areas: 'wrapper cta close' 'progress-bar progress-bar progress-bar';
    }

  #alert-message {

    display: grid;
    grid-template-columns: 1fr auto auto;
    grid-template-areas: var(--grid-areas);
    min-width: fit-content;
    position: relative;
    transition:
      opacity 0.3s ease-out,
      transform 0.3s ease-out;
    gap: 0;
  }

  /* Animation */
  @media (prefers-reduced-motion: no-preference) {
    #alert-message {
      animation: slideIn 0.3s ease-out;
    }
  }

  #alert-message.dismissing {
    opacity: 0;
    transform: translateY(-1rem);
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    #alert-message.dismissing {
      transform: none;
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-0.5rem);
    }
  }

  /* Focus styles */
  #alert-message:focus {
    outline: 2px solid var(--gds-focus-color, #000);
    outline-offset: 2px;
  }

  .wrapper {
    grid-area: wrapper;
    display: flex;
    gap: var(--gds-sys-space-xs);
  }

  .wrapper .message {
      max-width: 80ch;
    }

  .dismissible .wrapper {
    margin-top: var(--gds-sys-space-3xs);
  }

  .has-action {
    padding: var(--gds-sys-space-s) var(--gds-sys-space-m);
  }

  .has-action .wrapper {
    margin-top: var(--gds-sys-space-xs);
  }

  .has-action.dismissible .close {
    margin-top: var(--gds-sys-space-3xs);
  }

  .message {
    font: var(--gds-sys-text-body-m-regular);
    display: flex;
    justify-content: flex-start;
    text-align: left;
    margin-inline-end: auto;
  }

  .message-text {
    display: inline;
    white-space: normal;
    padding-inline-end: var(--gds-sys-space-xs);
  }

  .message-text ::slotted(strong) {
    font-weight: var(--gds-sys-text-weight-book, 450);
  }

  .progress-container {
    --_fill-color: var(--gds-sys-color-border-neutral-04);
    --_container-color: var(--gds-sys-color-l3-information-03);
  }

  .progress-container.notice {
      --_fill-color: var(--gds-sys-color-content-notice-01);
      --_container-color: var(--gds-sys-color-l3-notice-03);
    }

  .progress-container.warning {
      --_fill-color: var(--gds-sys-color-content-warning-01);
      --_container-color: var(--gds-sys-color-l3-warning-03);
    }

  .progress-container.positive {
      --_fill-color: var(--gds-sys-color-content-positive-01);
      --_container-color: var(--gds-sys-color-l3-positive-03);
    }

  .progress-container.negative {
      --_fill-color: var(--gds-sys-color-content-negative-01);
      --_container-color: var(--gds-sys-color-l3-negative-03);
    }

  .progress-container {

    grid-area: progress-bar;
    margin-top: var(--gds-sys-space-m);
    inset: auto var(--gds-sys-space-m) var(--gds-sys-space-m);
    height: 0.25rem;
    background: var(--_container-color);
    border-radius: var(--gds-sys-radius-max);
    overflow: hidden;
  }

  .timer-progress {
    height: 100%;
    transition: width 0.1s linear;
    background: var(--_fill-color);
    will-change: width;
  }

  @media (prefers-reduced-motion: reduce) {
    .timer-progress {
      transition: none;
    }
  }

  @container (max-width: 600px) {
    #alert-message {
      --grid-areas: 'wrapper close' 'cta cta';
    }

      #alert-message.timeout {
        --grid-areas: 'wrapper close' 'progress-bar progress-bar';
      }

      #alert-message .action {
        grid-area: cta;
        margin-top: var(--gds-sys-space-xs);
      }
  }

  /* Medium: inline */
  @container (min-width: 601px) and (max-width: 1024px) {
      #alert-message .close {
        margin-left: var(--gds-sys-space-xs);
      }
  }

  /* Large: centered */
  @container (min-width: 1025px) {
    #alert-message {
      grid-template-columns: auto auto min-content;
    }

      #alert-message.dismissible:not(.has-action) {
        grid-template-columns: 1fr auto;
      }

      #alert-message.dismissible:not(.has-action) .wrapper {
        margin-inline-start: 0;
      }

      #alert-message .close {
        margin-left: var(--gds-sys-space-xs);
      }

      #alert-message .icon {
        margin-inline-start: auto;
      }

      #alert-message .wrapper {
        margin-left: auto;
      }

      #alert-message .action {
        margin-right: auto;
      }
  }

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    .icon {
      forced-color-adjust: none;
    }
  }
`,Tu=Cb});var Fr,Oo,Dl,As,Dt,Or,Vl,H,Il,zr,Ru,Pu,Ou,Po,xa,zu,Gl,Fu,Du,eo,Vu,Iu,Gu,Bu,Wu,ju,Sb,Eb,$b,De,Nu=c(()=>{m();ke();D();le();Xt();Mu();li();_e();J();we();St();Ke();bs();or();Rl();mn();Ws();un();Lu();Sb={positive:{icon:"circle-check",button:"positive",border:"positive-01",background:"positive-01",color:"positive-01"},warning:{icon:"circle-info",button:"warning",border:"warning-01",background:"warning-01",color:"warning-01"},negative:{icon:"triangle-exclamation",button:"negative",border:"negative-01",background:"negative-01",color:"negative-01"},information:{icon:"circle-info",button:"neutral",border:"information-01",background:"information-01",color:"information-01"},notice:{icon:"circle-info",button:"notice",border:"notice-01",background:"notice-01",color:"notice-01"}},Eb=300,$b=100,De=class extends me(I){constructor(){super(),d(this,H),this.variant="information",this.label="",this.role="alert",this.closed=!1,this.dismissible=!1,this.timeout=0,this.buttonLabel="",this._progress=100,this._isClosing=!1,d(this,Fr),d(this,Oo),d(this,Dl,Eu()),d(this,As),d(this,Dt,0),d(this,Or,0),d(this,Vl,{hostConnected:()=>{!this.closed&&this.timeout>0&&g(this,H,Il).call(this)},hostDisconnected:()=>{g(this,H,zr).call(this),g(this,H,Po).call(this)}}),this.addController(a(this,Vl))}connectedCallback(){super.connectedCallback(),g(this,H,Gl).call(this)}updated(e){this.hasAttribute("role")&&g(this,H,Gl).call(this),e.has("closed")&&this.closed&&(g(this,H,zr).call(this),g(this,H,Po).call(this)),(e.has("timeout")||e.has("closed")&&!this.closed)&&(g(this,H,zr).call(this),g(this,H,Po).call(this),w(this,Dt,Math.max(0,this.timeout)),this._progress=100,!this.closed&&this.timeout>0&&g(this,H,Il).call(this))}render(){let e={dismissing:this._isClosing,dismissible:this.dismissible,"has-action":this.buttonLabel,timeout:this.timeout>0};return _`
      <div
        id="alert-region"
        role=${a(this,H,Vu)}
        aria-label=${!this.closed||this._isClosing?this.label||R:R}
      >
        ${!this.closed||this._isClosing?_`
              <gds-card
                ${$u(a(this,Dl))}
                border=${`5xs solid ${a(this,H,eo).border}`}
                background=${a(this,H,eo).background}
                color=${a(this,H,eo).color}
                class=${ce(e)}
                @keydown=${g(this,H,Du)}
                id="alert-message"
                padding="m"
              >
                <div class="wrapper">
                  ${g(this,H,Iu).call(this)} ${g(this,H,Gu).call(this)}
                </div>
                ${!this.timeout&&this.buttonLabel?g(this,H,Bu).call(this,this.buttonLabel):R}
                ${g(this,H,Wu).call(this)} ${g(this,H,ju).call(this)}
              </gds-card>
            `:R}
      </div>
    `}};Fr=new WeakMap;Oo=new WeakMap;Dl=new WeakMap;As=new WeakMap;Dt=new WeakMap;Or=new WeakMap;Vl=new WeakMap;H=new WeakSet;Il=function(){a(this,As)||(a(this,Dt)||w(this,Dt,Math.max(0,this.timeout)),w(this,As,new IntersectionObserver(e=>{(e[0]?.intersectionRatio??0)>=.1?g(this,H,Pu).call(this):g(this,H,Ou).call(this)},{root:null,threshold:[0,.1,1]})),a(this,As).observe(this))};zr=function(){a(this,As)&&(a(this,As).disconnect(),w(this,As,void 0))};Ru=function(){w(this,Or,Date.now()),w(this,Oo,window.setInterval(()=>{let e=Date.now(),t=e-a(this,Or);w(this,Or,e),w(this,Dt,Math.max(0,a(this,Dt)-t)),this._progress=this.timeout>0?Math.max(0,a(this,Dt)/this.timeout*100):0,a(this,Dt)<=0&&g(this,H,xa).call(this,"timeout")},$b))};Pu=function(){a(this,Dt)<=0||a(this,Fr)||a(this,Oo)||g(this,H,Ru).call(this)};Ou=function(){g(this,H,Po).call(this)};Po=function(){clearTimeout(a(this,Fr)),clearInterval(a(this,Oo)),w(this,Fr,w(this,Oo,void 0))};xa=async function(e){this.closed||this._isClosing||(this._isClosing=!0,this.closed=!0,g(this,H,zu).call(this,e),g(this,H,zr).call(this),g(this,H,Po).call(this),await this.updateComplete,this.dispatchCustomEvent("gds-close",{detail:{source:e},bubbles:!0,composed:!0}),await new Promise(t=>setTimeout(t,Eb)),this._isClosing=!1)};zu=function(e){this.dispatchCustomEvent("gds-ui-state",{detail:{closed:this.closed,open:!this.closed,reason:e},bubbles:!1,composed:!1})};Gl=function(){let e=this.getAttribute("role");(e==="alert"||e==="status")&&(this.removeAttribute("role"),this.role=e)};Fu=function(e){this.dispatchCustomEvent("gds-action",{detail:{source:"button",event:e},bubbles:!0,composed:!0})};Du=function(e){e.key==="Escape"&&this.dismissible&&(e.preventDefault(),g(this,H,xa).call(this,"escape"))};eo=function(){return Sb[this.variant]};Vu=function(){return this.alertRole??this.role??"alert"};Iu=function(){let e=`gds-icon-${a(this,H,eo).icon}`;return _`${co`<${Ko(Da(e))} class="icon" solid aria-hidden="true" size="24px"></${Ko(Da(e))}>`}`};Gu=function(){return _`<div class="message">
      <span class="message-text">
        <slot></slot>
      </span>
    </div>`};Bu=function(e){return _`
      <gds-button
        class="action"
        .variant=${a(this,H,eo).button}
        rank="secondary"
        @click=${g(this,H,Fu)}
        aria-describedby="alert-message"
      >
        ${e.trim()}
      </gds-button>
    `};Wu=function(){return this.dismissible?_`
          <gds-button
            class="close"
            .variant=${a(this,H,eo).button}
            rank="secondary"
            size="small"
            aria-label=${ie("Dismiss alert")}
            @click=${()=>g(this,H,xa).call(this,"close")}
          >
            <gds-icon-cross-small size="20px"></gds-icon-cross-small>
          </gds-button>
        `:R};ju=function(){return this.timeout>0?_`
          <div
            class=${ce({"progress-container":!0,[this.variant]:!0})}
            role="timer"
            aria-label=${ie("Auto-dismiss timer")}
            aria-valuenow=${this._progress}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div class="timer-progress" style="width: ${this._progress}%"></div>
          </div>
        `:R};De.styles=[N,Tu];De.styleExpressionBaseSelector="#alert-message";i([p({type:String,reflect:!0})],De.prototype,"variant",2);i([p({type:String})],De.prototype,"label",2);i([p({attribute:"alert-role"})],De.prototype,"alertRole",2);i([p({type:String})],De.prototype,"role",2);i([p({type:Boolean,reflect:!0})],De.prototype,"closed",2);i([p({type:Boolean})],De.prototype,"dismissible",2);i([p({type:Number})],De.prototype,"timeout",2);i([p({type:String,attribute:"button-label"})],De.prototype,"buttonLabel",2);i([se()],De.prototype,"_progress",2);i([se()],De.prototype,"_isClosing",2);De=i([$("gds-alert",{dependsOn:[Pe,st,pt,ot,it,ye]}),Se({labelledBy:"#alert-region",describedBy:"#alert-region"}),Ae()],De)});var Hu=c(()=>{m();Nu();De.define()});var Uu=c(()=>{Hu()});var qu=c(()=>{m();hn();Je.define()});var Zu=c(()=>{qu()});var Ab,Xu,Yu=c(()=>{m();D();Ab=L`
  :host {
    display: flex;
    align-items: center;
    width: 100%;
    height: var(--_size);
  }

  hr {
    width: 100%;
    height: 1px;
    min-height: 1px;
    max-height: 1px;
    border: 0;
    margin: 0;
    padding: 0;
    background: var(--_color, currentColor);
    box-sizing: border-box;
  }
`,Xu=Ab});var is,Ku=c(()=>{m();D();le();_e();we();Et();ho();Ve();Ke();Yu();is=class extends ge(I){constructor(){super(...arguments),this.role=null}render(){return _`<hr role=${this.role||R} />`}};is.styles=[N,Xu];i([E({...gs("border"),property:"--_color"})],is.prototype,"color",2);i([E({property:"--_size",valueTemplate:e=>`var(--gds-sys-space-${e})`})],is.prototype,"size",2);i([E()],is.prototype,"opacity",2);i([p()],is.prototype,"role",2);is=i([$("gds-divider")],is)});var Ju=c(()=>{m();Ku();is.define()});var Qu=c(()=>{Ju()});var Vt,eg=c(()=>{m();J();Oe();Vt=class extends B{};Vt._regularSVG='<path d="M21.25 20.25L17.25 3.75H6.75L2.75 20.25M17.25 3.75L13.25 20.25M4 16.75H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';Vt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M6.0211 3.5733C6.10266 3.23689 6.40384 3 6.74999 3H17.25C17.5961 3 17.8973 3.23689 17.9789 3.5733L21.9789 20.0733C22.0765 20.4759 21.8292 20.8813 21.4267 20.9789C21.0241 21.0765 20.6187 20.8293 20.5211 20.4267L19.8116 17.5H14.6884L13.9789 20.4267C13.8813 20.8293 13.4758 21.0765 13.0733 20.9789C12.6707 20.8813 12.4235 20.4759 12.5211 20.0733L13.1449 17.5H4.18838L3.47888 20.4267C3.38129 20.8293 2.97584 21.0765 2.57329 20.9789C2.17074 20.8813 1.92351 20.4759 2.0211 20.0733L6.0211 3.5733ZM17.25 6.93336L15.052 16H19.448L17.25 6.93336Z" fill="currentColor"/>';Vt._name="warning-sign";Vt._width=24;Vt._height=24;Vt._viewBox="0 0 24 24";Vt=i([$("gds-icon-warning-sign")],Vt)});var tg=c(()=>{m();eg();Vt.define()});var sg=c(()=>{m();Ws();ye.define()});var og=c(()=>{Ll()});var It,rg=c(()=>{m();J();Oe();It=class extends B{};It._regularSVG='<path d="M21.25 12L5.75 2.75V21.25L21.25 12Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>';It._solidSVG='<path d="M6.13434 2.10597C5.90259 1.96766 5.6144 1.96454 5.3797 2.09779C5.145 2.23104 5 2.48011 5 2.75V21.25C5 21.5199 5.145 21.769 5.3797 21.9022C5.6144 22.0355 5.90259 22.0323 6.13434 21.894L21.6343 12.644C21.8611 12.5087 22 12.2641 22 12C22 11.7359 21.8611 11.4913 21.6343 11.356L6.13434 2.10597Z" fill="currentColor"/>';It._name="play";It._width=24;It._height=24;It._viewBox="0 0 24 24";It=i([$("gds-icon-play")],It)});var ig=c(()=>{m();rg();It.define()});var Gt,ag=c(()=>{m();J();Oe();Gt=class extends B{};Gt._regularSVG='<path d="M4.24023 14.75C5.37278 17.9543 8.42869 20.25 12.0208 20.25C16.5771 20.25 20.2708 16.5563 20.2708 12C20.2708 7.44365 16.5771 3.75 12.0208 3.75C8.82811 3.75 6.83534 5.29688 4.77284 7.875M4.7498 4V8H8.7498" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';Gt._solidSVG='<path d="M19.5215 12C19.5215 7.85786 16.1636 4.5 12.0215 4.5C10.5588 4.5 9.39898 4.85088 8.36602 5.4849C7.64586 5.92693 6.97194 6.51595 6.29372 7.25H8.75C9.16422 7.25 9.5 7.58579 9.5 8C9.5 8.41421 9.16422 8.75 8.75 8.75H4.75C4.33579 8.75 4 8.41421 4 8V4C4 3.58579 4.33579 3.25 4.75 3.25C5.16422 3.25 5.5 3.58579 5.5 4V5.90758C6.15142 5.24074 6.83402 4.66521 7.58136 4.20651C8.85858 3.42256 10.2915 3 12.0215 3C16.9921 3 21.0215 7.02944 21.0215 12C21.0215 16.9706 16.9921 21 12.0215 21C8.10166 21 4.76895 18.4945 3.5338 14.9999C3.39576 14.6094 3.60046 14.1809 3.99099 14.0429C4.38153 13.9048 4.81002 14.1095 4.94806 14.5001C5.97801 17.4141 8.75711 19.5 12.0215 19.5C16.1636 19.5 19.5215 16.1421 19.5215 12Z" fill="currentColor"/>';Gt._name="arrow-rotate-counter-clockwise";Gt._width=24;Gt._height=24;Gt._viewBox="0 0 24 24";Gt=i([$("gds-icon-arrow-rotate-counter-clockwise")],Gt)});var ng=c(()=>{m();ag();Gt.define()});var Bt,lg=c(()=>{m();J();Oe();Bt=class extends B{};Bt._regularSVG='<path d="M5.75 5.75V21.25H18.25V5.75M5.75 5.75H18.25M5.75 5.75H3.75M18.25 5.75H20.25M14 10.75V16.25M10 10.75V16.25M9 5.75C9 4.09315 10.3431 2.75 12 2.75C13.6569 2.75 15 4.09315 15 5.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';Bt._solidSVG='<path fill-rule="evenodd" clip-rule="evenodd" d="M8.32501 5C8.67247 3.28832 10.1858 2 12 2C13.8142 2 15.3275 3.28832 15.675 5H20.25C20.6642 5 21 5.33579 21 5.75C21 6.16421 20.6642 6.5 20.25 6.5H19V21.25C19 21.6642 18.6642 22 18.25 22H5.75C5.33579 22 5 21.6642 5 21.25V6.5H3.75C3.33579 6.5 3 6.16421 3 5.75C3 5.33579 3.33579 5 3.75 5H8.32501ZM9.87803 5C10.1869 4.12611 11.0203 3.5 12 3.5C12.9797 3.5 13.8131 4.12611 14.122 5H9.87803ZM10 10C10.4142 10 10.75 10.3358 10.75 10.75V16.25C10.75 16.6642 10.4142 17 10 17C9.58579 17 9.25 16.6642 9.25 16.25V10.75C9.25 10.3358 9.58579 10 10 10ZM14 10C14.4142 10 14.75 10.3358 14.75 10.75V16.25C14.75 16.6642 14.4142 17 14 17C13.5858 17 13.25 16.6642 13.25 16.25V10.75C13.25 10.3358 13.5858 10 14 10Z" fill="currentColor"/>';Bt._name="trash-can";Bt._width=24;Bt._height=24;Bt._viewBox="0 0 24 24";Bt=i([$("gds-icon-trash-can")],Bt)});var cg=c(()=>{m();lg();Bt.define()});var Mb=Cg(()=>{Xc();Pd();Id();jd();Zd();tp();xf();Rh();Gh();tu();ku();Uu();Zu();Qu();tg();sg();og();ig();ng();cg();gu().setLocale("sv").catch(console.warn)});Mb();})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
lit-html/async-directive.js:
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

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/when.js:
@lit/localize/internal/locale-status-event.js:
@lit/localize/internal/str-tag.js:
@lit/localize/internal/types.js:
@lit/localize/internal/default-msg.js:
@lit/localize/internal/localized-controller.js:
@lit/localize/internal/localized-decorator.js:
@lit/localize/internal/runtime-msg.js:
@lit/localize/init/runtime.js:
@lit/localize/init/transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

reflect-metadata/Reflect.js:
  (*! *****************************************************************************
  Copyright (C) Microsoft. All rights reserved.
  Licensed under the Apache License, Version 2.0 (the "License"); you may not use
  this file except in compliance with the License. You may obtain a copy of the
  License at http://www.apache.org/licenses/LICENSE-2.0
  
  THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
  WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
  MERCHANTABLITY OR NON-INFRINGEMENT.
  
  See the Apache Version 2.0 License for specific language governing permissions
  and limitations under the License.
  ***************************************************************************** *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/static.js:
@lit/localize/internal/deferred.js:
@lit/localize/internal/id-generation.js:
@lit/localize/lit-localize.js:
lit-html/directive-helpers.js:
lit-html/directives/live.js:
lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/localize/internal/fnv1a64.js:
  (**
   * @license
   * Copyright 2014 Travis Webb
   * SPDX-License-Identifier: MIT
   *)
*/

import{i as Be,a as ue,t as o,r as ae,b as te,A as X,c as ct,S as It,W as Pt,d as ea,O as hn,s as ta,R as na,l as aa,e as oa,f as ia,g as sa,D as ra,V as la,B as fn,p as F,h as ca,m as da,j as gn,k as pa,n as dt,o as re,C as St,q as ua}from"./fundamentalsUi-BEr6zU22.js";import"./three-BAJumNYc.js";const ma={rnc:["rear naked choke","mata leao","mata-leão","rnc"],slx:["single leg x","ashi garami","slx"],dlr:["de la riva","dlr"],rdlr:["reverse de la riva","rdlr"],411:["honey hole","saddle","411","inside sankaku"],saddle:["honey hole","411","saddle","inside sankaku"],"honey hole":["honey hole","saddle","411"],armbar:["arm bar","armbar","arm lock","juji"],juji:["arm bar","armbar","arm lock"],triangle:["triangle","sankaku"],sankaku:["triangle","sankaku"],kob:["knee on belly","kob"],side:["side control","cross side","100 kilos"],mount:["mount","montada"],back:["back","back control","rear mount"],guard:["closed guard","full guard","guard"],half:["half guard","deep half"],kimura:["kimura","double wrist lock"],guillotine:["guillotine","front headlock"],darce:["darce","d'arce","brabo"],anaconda:["anaconda"],heel:["heel hook","outside ashi","50/50"],omoplata:["omoplata"],bolo:["berimbolo"]};function ha(e){const t=e.trim().toLowerCase();if(!t)return[];const n=new Set([t]);for(const[a,i]of Object.entries(ma))if(t===a||i.some(r=>r===t)){n.add(a);for(const r of i)n.add(r)}return[...n]}function Ot(e,t,n=12){const a=ha(t);if(!a.length)return e.file.positions.map((r,l)=>({index:l,name:r.name})).filter(r=>!Be(r.name)&&!ue(r.name)).slice(0,n);const i=[];return e.file.positions.forEach((r,l)=>{if(Be(r.name)||ue(r.name))return;const p=r.name.toLowerCase();let u=0;for(const h of a)p===h?u=Math.max(u,100):p.startsWith(h)?u=Math.max(u,70):p.includes(h)&&(u=Math.max(u,40));u>0&&i.push({index:l,name:r.name,score:u})}),i.sort((r,l)=>l.score-r.score||r.name.length-l.name.length).slice(0,n).map(({index:r,name:l})=>({index:r,name:l}))}function fa(e,t){if(t.type!=="t")return!1;const a=e.file.transitions[t.i].name.trim().toLowerCase(),{from:i,to:r}=e.ends(t),l=i!==null?e.file.positions[i]?.name.trim().toLowerCase()??"":"",p=r!==null?e.file.positions[r]?.name.trim().toLowerCase()??"":"";return!!(/\b(tap|begin|reset|restart)\b/.test(a)||a==="finish"&&(p==="staredown"||l==="staredown")||p==="staredown"||l==="staredown")}function ga(e,t,n,a=12,i={}){const r=i.allowRestarts??!1,l=i.perspective??"any",p=i.includeWip??!1;if(t===n)return{positions:[t],steps:[],usedRestarts:!1};const u=new Set([t]),h=new Map,b=[{pos:t,depth:0}];for(;b.length;){const{pos:x,depth:T}=b.shift();if(!(T>=a))for(const m of e.outgoing[x]??[]){const w=e.file.transitions[m.i];if(!p&&Be(w.name)||w.sequence)continue;const g=fa(e,m);if(!(!r&&g)){if(l!=="any"){const f=e.role(m);if(f&&f!==l)continue}for(const f of[e.ends(m).to,...w.stops??[]])if(!(f===null||u.has(f))){if(u.add(f),h.set(f,{from:x,ref:m,isRestart:g}),f===n){const v=[],z=[n];let q=!1,C=n;for(;C!==t;){const $=h.get(C);$.isRestart&&(q=!0);const j=e.file.transitions[$.ref.i];v.unshift({from:$.from,to:C,ref:$.ref,name:e.name($.ref),kind:j.kind??null,role:e.role($.ref),isRestart:$.isRestart}),z.unshift($.from),C=$.from}return{positions:z,steps:v,usedRestarts:q}}b.push({pos:f,depth:T+1})}}}}return null}function s(e,t={},...n){const a=document.createElement(e);for(const[i,r]of Object.entries(t))r!==void 0&&(i==="style"||i.startsWith("aria-")||i.startsWith("data-")||i==="role"?a.setAttribute(i,String(r)):a[i]=r);return a.append(...n.filter(i=>i!=null&&i!==!1)),a}const bn=e=>s("span",{className:"kind"},e),ba={chip:"chip-btn",float:"float-btn",icon:"icon-btn",primary:"primary"};function P(e){const t=[ba[e.kind??"chip"],e.round?"round":"",e.className??""].filter(Boolean).join(" "),n=s("button",{type:"button",className:t,id:e.id,title:e.title,"aria-pressed":e.pressed===void 0?void 0:String(e.pressed)},e.label);return e.ariaLabel?n.setAttribute("aria-label",e.ariaLabel):e.round&&n.setAttribute("aria-label",e.label),e.onClick&&(n.onclick=e.onClick),n}const Xt=(e,t=!1)=>s("span",{className:"dot",style:`background:${e}${t?";margin-inline-end:6px":""}`}),fe=e=>s("p",{className:"eyebrow"},e),xa=e=>s("span",{className:"swatch",style:`background:${e}`});function ya(e){const t=s("input",{type:"checkbox",id:e.id});t.onchange=()=>e.set(t.checked);const n=()=>{t.checked=e.get()};return n(),{element:s("label",{className:"option"},t,s("div",{},s("b",{},e.label),s("span",{},e.hint))),refresh:n}}function va(e){const t=s("a",{href:e.href},s("span",{className:"pic"},e.picture),s("span",{className:"text"},s("span",{className:"main"},e.title,e.chain?s("span",{className:"go"},"→"):null),e.kind?bn(e.kind):null,e.sub?s("span",{className:"sub"},e.sub):null));return e.here&&t.classList.add("here"),e.onClick&&(t.onclick=e.onClick),s("li",{},t)}const He=(e,t="rows")=>s("ul",{className:t},...e);function wa(e){const t=s("div",{className:["seg",e.className].filter(Boolean).join(" "),id:e.id}),n=e.items.map(([i,r,l])=>{const p=s("button",{type:"button",dir:"auto","aria-pressed":"false","data-value":String(i)},...l?[s("img",{src:l,alt:"",width:240,height:180,loading:"lazy"})]:[],r);return p.onclick=()=>e.set(i),[i,p]});t.append(...n.map(([,i])=>i));const a=()=>n.forEach(([i,r])=>r.setAttribute("aria-pressed",String(i===e.get())));return a(),{element:t,refresh:a}}function ka(e){const t=s("input",{type:"range",min:String(e.min),max:String(e.max),step:String(e.step),value:String(e.value)});return e.onFocus&&(t.onpointerdown=t.onfocus=e.onFocus),t.oninput=()=>e.onInput(Number(t.value)),s("div",{className:"slider"},s("label",{},e.label),s("output",{}),t,s("div",{className:"ends"},s("span",{},e.ends[0]),s("span",{},e.ends[1])))}function Sa(e){return s("div",{className:"choices"},...e.items.map(t=>{const n=s("button",{type:"button","aria-pressed":String(t.value===e.value)},xa(t.color),t.label);return n.onclick=()=>e.onPick(t.value),n}))}function xn(e){return s("div",{className:"tabs",role:"tablist",id:e.id},...e.items.map(t=>{const n=s("button",{type:"button",role:"tab","aria-selected":String(t.value===e.value)},t.color?Xt(t.color,!0):null,t.label);return n.onclick=()=>e.onPick(t.value),n}))}const Ca=(e,t)=>s("button",{type:"button",className:"thumb","data-i":String(e)},s("img",{src:t,alt:"",draggable:!1}),s("span",{className:"n"},String(e+1)),s("span",{className:"fill"}));function Ea(){const e=s("span",{id:"kind",className:"kind"}),t=s("h1",{id:"title"}),n=s("span",{id:"you"}),a=s("p",{id:"ends"}),i=s("p",{id:"unreviewed"});return{element:s("div",{id:"title-card",className:"glass"},e,s("div",{className:"name"},t,n),a,i),set(r){e.textContent=r.kind,t.textContent=r.title,a.textContent=r.ends,i.textContent=r.warning??"",n.replaceChildren(...r.you?[Xt(r.you.color),r.you.text]:[])}}}function La(){const e=s("span",{id:"angle"}),t=s("div",{id:"attention"},e);return{element:t,set(n,a,i){t.classList.toggle("on",!!n),n&&(t.style.left=`${n.x}px`,t.style.top=`${n.y}px`),t.classList.toggle("hot",a),e.classList.toggle("on",!!n&&i!==null),n&&i!==null&&(e.textContent=i)},pulse(n,a){const i=s("span",{className:"pulse",style:`left:${a.x}px;top:${a.y}px`});n.append(i),i.addEventListener("animationend",()=>i.remove())}}}function Na(e){const t=s("div",{className:"tabs",id:"cz-tabs"}),n=s("div",{id:"cz-body",className:"cz-body"});return{element:s("aside",{id:"customizer",className:"customizer",hidden:!0},s("div",{className:"cz-head"},s("h2",{id:"cz-title"},e.title),P({label:e.done,id:"cz-done",onClick:e.onDone})),t,n),tabs:t,body:n}}function Ta(e){const t=P({label:"▶",kind:"icon",id:"play",className:"play",onClick:e.onPlay}),n=s("div",{id:"thumbs"}),a=s("a",{id:"next-chip",className:"next-chip",hidden:!0}),i=s("p",{id:"caption"}),r=s("p",{id:"risk"});let l=[],p=0;function u(m){for(const[w,g]of Array.from(n.querySelectorAll(".thumb")).entries()){const f=g.getBoundingClientRect();if(m>=f.left&&m<=f.right){const v=l[w],z=l[w+1]??p,q=document.documentElement.dir==="rtl"?f.right-m:m-f.left;return v+q/f.width*(z-v)}}return null}let h=-1,b=!1,x=!1;n.addEventListener("click",m=>{const w=m.target.closest(".thumb");w&&(!x||m.detail===0)&&e.onPick(+w.dataset.i),x=!1,m.detail>0&&n.querySelector(":focus")?.blur()}),n.addEventListener("pointerdown",m=>{const w=m.target.closest(".thumb");x=!1,!(!w||m.pointerType==="touch")&&(x=!0,b=!0,n.setPointerCapture(m.pointerId),e.onPick(+w.dataset.i))}),n.addEventListener("pointermove",m=>{if(!b)return;const w=u(m.clientX);w!==null&&e.onScrub(w)});const T=()=>{b=!1};return n.addEventListener("pointerup",T),n.addEventListener("pointercancel",T),{element:s("div",{className:"player"},r,i,s("div",{className:"strip glass"},t,n,a)),play:t,thumbs:n,setSteps(m,w,g){h=-1,l=m,p=g,n.replaceChildren(...m.map((f,v)=>Ca(v,w[v])))},setNext(m){if(a.hidden=!m,!m)return;a.href=m.href,a.onclick=m.onClick;const w=document.documentElement.dir==="rtl"?"←":"→";if(a.replaceChildren(s("span",{},`${m.label} ${w}`),s("b",{},m.title)),m.more){const g=s("span",{className:"muted",style:"cursor:pointer"},m.more);g.onclick=f=>{f.preventDefault(),f.stopPropagation(),m.onMore()},a.append(g)}},setTime(m,w,g){const f=Math.max(0,l.findLastIndex(C=>C<=m+.001)),v=n.children;if(f!==h&&v.length){const C=v[h];C?.classList.remove("now"),C?.removeAttribute("aria-current"),h=f;const $=v[f];$.classList.add("now"),$.setAttribute("aria-current","step"),!b&&n.scrollWidth>n.clientWidth&&$.scrollIntoView({block:"nearest",inline:"center"})}for(let C=0;C<v.length;C++){const $=v[C],j=l[C],R=l[C+1]??p,_=$.querySelector(".fill");_.style.width=C===f&&R>j?`${Math.min(1,(m-j)/(R-j))*100}%`:C<f?"100%":"0"}const z=w?"❚❚":"▶";t.textContent!==z&&(t.textContent=z);const q=w?g.pause:g.play;t.title=q,t.setAttribute("aria-label",q)},setCaption(m){return i.textContent===m?!1:(i.textContent=m,!0)},setRisk(m,w){m!==null&&(r.textContent=m),r.classList.toggle("on",w)}}}function $a(e){return s("div",{id:"help",className:"help",hidden:e.hidden??!1},s("h2",{id:"help-title"},e.title),s("ol",{id:"help-steps"},...e.steps.map(t=>s("li",{},t))),s("p",{className:"help-video"},s("a",{id:"help-video",href:e.video.href,target:"_blank",rel:"noopener"},e.video.label)),P({label:e.ok,kind:"primary",id:"help-ok",onClick:e.onOk}))}function Aa(e){return s("section",{className:"now"},s("div",{className:"pic"},s("img",{id:"now-pic",alt:"",draggable:!1}),e.kind?bn(e.kind):null),s("div",{className:"body"},s("h2",{},e.title),s("p",{className:"what"},e.what),e.mover?s("p",{className:"mover"},Xt(e.mover.color),e.mover.text):null,e.steps?s("ol",{className:"steps"},...e.steps.map(t=>{const n=s("li",{},t.text,...(t.more??[]).map(([a,i])=>s("p",{className:"more"},s("b",{},a)," ",i)));return n.onclick=t.onClick,n})):null,...(e.notes??[]).map(t=>s("p",{className:"muted note"},t))))}function za(){const e=s("div",{id:"oss",hidden:!0},s("span",{className:"ring"}),s("span",{className:"ring"}),s("span",{className:"word"},"Oss!"));let t=null;const n=()=>{t&&clearTimeout(t),t=null,e.hidden=!0};return{element:e,cancel:n,get running(){return t!==null},start(a,i){n(),e.hidden=!1;for(const r of Array.from(e.children))r.style.animation="none",r.offsetWidth,r.style.animation="";t=setTimeout(()=>{t=null,e.hidden=!0,i()},a)}}}function Ba(e){const t=s("input",{id:"search",type:"search",autocomplete:"off",spellcheck:!1,placeholder:e.searchPlaceholder});t.oninput=()=>e.onSearch(t.value);const n=s("select",{id:"lang",title:e.languageTitle},...e.languages.map(l=>s("option",{value:l.value,textContent:l.label})));n.value=e.language,n.onchange=()=>e.onLanguage(n.value);const a=P({label:"",id:"theme",round:!0,onClick:e.onTheme}),i=s("div",{id:"panel-body"});return{element:s("aside",{id:"panel"},s("div",{className:"top"},s("div",{className:"top-row"},s("a",{className:"name",href:"#"},s("img",{src:e.icon,alt:"",width:26,height:26}),e.name),P({label:"✕",id:"panel-close",round:!0,ariaLabel:e.closeLabel,onClick:e.onClose})),t),i,s("div",{className:"foot"},s("p",{id:"about",className:"muted"},e.about),s("div",{className:"prefs"},n,a))),body:i,search:t,setTheme(l,p){a.textContent=l,a.title=p,a.setAttribute("aria-label",p)}}}const Mt=(e,...t)=>s("section",{},s("h3",{},e),...t),yn=(e,t,...n)=>s("details",{id:e},s("summary",{},t),...n);function nt(e,t,n){return n.setAttribute("role","group"),n.setAttribute("aria-labelledby",`${e}-label`),s("div",{className:"setting"},s("span",{className:"label",id:`${e}-label`},t),n)}function Pa(e){const t=s("div",{className:"actions"},...e.actions),n=P({label:"✕",id:"settings-close",kind:"icon",ariaLabel:e.closeLabel}),a=s("div",{className:"groups"},...e.sections,t),i=s("div",{id:"settings",className:"popover settings",hidden:!0},s("header",{},s("h2",{},e.title),n),a);i.setAttribute("role","dialog"),i.setAttribute("aria-label",e.title);const r=P({label:"⚙",kind:"float",id:"settings-btn",title:e.title});r.setAttribute("aria-expanded","false");const l=u=>{i.hidden!==!u&&(i.hidden=!u,r.setAttribute("aria-expanded",String(u)),u&&(a.scrollTop=0,n.focus()),e.onToggle?.(u))},p=()=>l(!1);return r.onclick=()=>l(i.hidden),n.onclick=()=>{p(),r.focus()},addEventListener("click",u=>{!i.contains(u.target)&&!r.contains(u.target)&&p()}),{button:r,panel:i,actions:t,close:p}}function Oa(e){const t=s("canvas",{id:"view",role:"img"}),n=s("main",{id:"stage"},t,s("div",{className:"top-left"},P({label:e.menuLabel,kind:"float",id:"menu",onClick:e.onMenu}),e.titleCard),s("div",{className:"top-right"},e.camChip,e.settingsButton,e.settings),s("div",{id:"vignette"}),e.oss,e.attention,e.customizer,e.help,e.player);return{stage:n,canvas:t,nodes:[e.panel,n]}}const Ma={22:[{player:0,side:"Left",from:3,to:4.9,offsetX:0,direction:[.98,.34,-.17]},{player:0,side:"Left",part:"Toe",from:6,to:7.9,offsetX:0,distance:.8,direction:[.35,.4,1]},{player:0,side:"Left",part:"Hip",from:8,to:10.6,offsetX:.1,distance:1.25,direction:[1,.12,.1]},{player:0,side:"Left",from:17,to:21,offsetX:0,distance:.95,direction:[.75,.75,-.7]}],314:{player:1,side:"Left",from:0,to:2,offsetX:.036,direction:[1,.75,.22]},389:{player:1,side:"Left",from:0,to:1,offsetX:0,direction:[-.3,1,.5]},101:{player:1,side:"Right",from:2,to:3,offsetX:-.051,direction:[-1,.3,1]},458:{player:0,side:"Right",from:7.36,to:8,offsetX:0,direction:[-1,.86,.92]},92:{player:1,side:"Left",from:2.1,to:4,offsetX:0,direction:[.3,1,.5]}};function Ra(e,t,n,a){let i=-1,r,l=[],p=[],u=!1;const h=L=>o("stepCount",{n:String(L+1),total:String(p.length)}),b=t.element.querySelector("#caption"),x=document.querySelector("#ends"),T=P({id:"repeat-step",label:"↻ "+o("repeatSlow")}),m=P({id:"grip-view",label:o("gripView"),pressed:!1}),w=P({id:"recall-step",label:o("recall")}),g=P({id:"ask-question",label:a.label,onClick:()=>{e.playing=!1,a.open(i)}});g.hidden=!0;const f=s("div",{className:"practice-actions",hidden:!0},T,m,w,g),v=s("div",{className:"lesson"}),z=(L,N)=>{const H=s("span",{});return{row:s("p",{id:L,hidden:!0},s("b",{},N)," ",H),text:H}},q=z("cue-why",o("why")),C=z("cue-check",o("check")),$=s("div",{className:"words"});b.before(v),$.append(b,q.row,C.row),v.append($,f);const j=(L,N)=>{L.row.hidden=!N,N&&L.text.textContent!==N&&(L.text.textContent=N)};function R(){e.repeatUntil=null,e.gripShot=null}T.onclick=()=>{n();const L=e.repeatUntil??e.time,N=Math.max(1,p.findLastIndex(H=>H<=L+.001));e.time=e.gripShot?.from??p[N-1],e.repeatUntil=e.gripShot?.to??p[N],e.playing=!0},m.onclick=()=>{if(n(),e.playing=!1,e.repeatUntil=null,e.gripShot)e.gripShot=null;else{e.gripShot=r;const{from:L,to:N}=r,H=e.time>N?L:Math.max(L,e.time);e.time=p.find(W=>W>=H&&W<N)??N}},w.onclick=()=>{n(),e.playing=!1,e.repeatUntil=null,u=!u,b.setAttribute("aria-live","polite"),t.thumbs.querySelectorAll("button").forEach((L,N)=>_(L,N,L.dataset.cue)),w.textContent=u?o("reveal"):o("recall")};function _(L,N,H){L.dataset.cue=H,L.title=u?h(N):H,L.setAttribute("aria-label",L.title)}return{cancel:R,labelThumb:_,reset(L,N){i=L,R(),u=!1,b.removeAttribute("aria-live"),w.textContent=o("recall"),p=N,l=[Ma[i]??[]].flat(),f.hidden=!N.length,v.classList.toggle("guided",!f.hidden)},update(L,N,H,W){if(j(q,u?void 0:H),j(C,u?void 0:W),f.hidden)return N;const oe=L===p.length-1&&a.has(i);g.hidden===oe&&(g.hidden=!oe);const le=p[L],he=p[L+1]??1/0;r=l.length>1?l.find(k=>k.to>le&&k.to<=he):l[0];const K=!r||!["solid","real"].includes(e.look)||!e.visible.every(Boolean)||e.cameraMode.startsWith("eyes");m.hidden!==K&&(m.hidden=K),(K||e.gripShot!==r)&&(e.gripShot=null);const B=!!e.gripShot;m.getAttribute("aria-pressed")!==String(B)&&(m.setAttribute("aria-pressed",String(B)),m.textContent=B?o("overview"):o("gripView")),T.classList.toggle("repeating",e.repeatUntil!==null);const U=h(L),Oe=o("transition")+" · "+U;return x.textContent!==Oe&&(x.textContent=Oe),u?o("recallPrompt"):N}}}function cn(e){const t=ct(e);return t==="ar"?{title:`⇄ ${X} · مخطط المسار (⁨A → B⁩)`,aliasHelp:"اختصارات: RNC, SLX, DLR, 411, Honey Hole, Armbar, Triangle",fromLabel:"نقطة البداية",toLabel:"الهدف",fromPh:"مثال: closed guard, side, slx…",toPh:"مثال: rnc, armbar, triangle…",swap:"⇄ تبديل",playAll:"▶ تشغيل المسار بالكامل",allowRestarts:"السماح بإعادة البدء من الوقوف (tap / begin)",perspectiveLabel:"المنظور:",pAny:"الكل",pTop:"الأعلى",pBottom:"الأسفل",copyLink:"نسخ الرابط",copied:"تم النسخ ✓",pickHint:"اختر نقطة بداية وهدفاً لعرض أقصر سلسلة انتقالات حقيقية.",noPath:"لم يتم العثور على مسار مباشر ضمن 12 خطوة دون إعادة بدء.",noPathTips:"جرّب تبديل البداية والهدف، تغيير المنظور إلى «الكل»، أو تفعيل خيار إعادة البدء من الوقوف.",samePos:"البداية والهدف متطابقان.",found:n=>`أقصر مسار (${n} ${n===1?"خطوة":"خطوات"})`,restartWarn:"يتضمن هذا المسار إعادة بدء للمباراة (tap / begin).",neutralNote:"تم الحساب آلياً من رسم الانتقالات الموجود — وليس توصية من مدرب.",estimateNote:"ملاحظة: مؤشر المفاصل تقدير هندسي فقط، وليس قياساً للقوة أو ضماناً للسلامة.",transitionFallback:"انتقال",close:"إغلاق"}:t==="en"?{title:`⇄ ${X} · Path Finder (A → B)`,aliasHelp:"Aliases: RNC, SLX, DLR, 411, Honey Hole, Armbar, Triangle",fromLabel:"Start position",toLabel:"Goal position",fromPh:"e.g. closed guard, side, slx…",toPh:"e.g. rnc, armbar, triangle…",swap:"⇄ Swap",playAll:"▶ Play full path",allowRestarts:"Allow restarts via standing (tap / begin)",perspectiveLabel:"Perspective:",pAny:"Any",pTop:"Top",pBottom:"Bottom",copyLink:"Copy link",copied:"Copied ✓",pickHint:"Choose a start and goal position to see the shortest real transition chain.",noPath:"No direct path found within 12 steps without resetting the match.",noPathTips:"Try swapping start and goal, switching perspective to “Any”, or enabling standing restarts.",samePos:"Start and goal are identical.",found:n=>`Shortest path (${n} step${n===1?"":"s"})`,restartWarn:"Warning: this path includes a match reset (tap / begin).",neutralNote:"Computed automatically from the existing transition graph — not a coach recommendation.",estimateNote:"Note: The joint readout is a geometric estimate, not a force measurement and not a safety guarantee.",transitionFallback:"Transition",close:"Close"}:{title:`⇄ ${X} · Pfadfinder (A → B)`,aliasHelp:"Kurzbezeichnungen: RNC, SLX, DLR, 411, Honey Hole, Armbar, Triangle",fromLabel:"Startposition",toLabel:"Zielposition",fromPh:"z. B. closed guard, side, slx…",toPh:"z. B. rnc, armbar, triangle…",swap:"⇄ Tauschen",playAll:"▶ Ganzen Pfad abspielen",allowRestarts:"Auch Neustart über Stand erlauben (tap / begin)",perspectiveLabel:"Perspektive:",pAny:"Alle",pTop:"Oben",pBottom:"Unten",copyLink:"Link kopieren",copied:"Kopiert ✓",pickHint:"Wähle Start und Ziel, um einen realistischen Übergangsweg ohne Match-Reset zu berechnen.",noPath:"Kein realistischer Pfad innerhalb von 12 Schritten (ohne Tap/Neustart) gefunden.",noPathTips:"Tipp: Start und Ziel tauschen, Perspektive auf „Alle“ stellen, eine allgemeinere Position wählen oder „Neustart über Stand“ aktivieren.",samePos:"Start und Ziel sind identisch.",found:n=>`Kürzester Weg (${n} Schritt${n===1?"":"e"})`,restartWarn:"Hinweis: Dieser Pfad enthält einen Match-Neustart (tap / begin).",neutralNote:"Automatisch aus dem bestehenden Übergangsgraphen berechnet – keine Trainerempfehlung.",estimateNote:"Hinweis: Die Gelenkanzeige ist eine geometrische Schätzung, keine Kraftmessung und keine Sicherheitsgarantie.",transitionFallback:"Übergang",close:"Schließen"}}function qa(e){const t=document.createElement("aside");t.id="pathfinder-panel",t.className="atlas-overlay atlas-side-panel",t.setAttribute("role","dialog"),t.style.display="none";let n=null,a=null,i=!1,r="any";const l=document.createElement("div");l.className="atlas-panel-head";const p=document.createElement("div"),u=document.createElement("div");u.style.cssText="font-size:13.5px;font-weight:800;";const h=document.createElement("div");h.style.cssText="font-size:11px;color:var(--atlas-muted);line-height:1.35;",p.append(u,h);const b=document.createElement("button");b.type="button",b.className="atlas-close-btn",b.textContent="×",b.addEventListener("click",()=>U(!0)),l.append(p,b);const x=document.createElement("div");x.style.cssText="display:flex;flex-direction:column;gap:4px;";const T=document.createElement("label");T.htmlFor="pf-from-input",T.style.cssText="font-size:11px;color:var(--atlas-muted);font-weight:700;";const m=document.createElement("input");m.id="pf-from-input",m.type="search",m.className="atlas-input";const w=document.createElement("div");w.id="pf-from-list",w.style.cssText="display:flex;flex-wrap:wrap;gap:4px;",x.append(T,m,w);const g=document.createElement("div");g.style.cssText="display:flex;flex-direction:column;gap:4px;";const f=document.createElement("label");f.htmlFor="pf-to-input",f.style.cssText="font-size:11px;color:var(--atlas-muted);font-weight:700;";const v=document.createElement("input");v.id="pf-to-input",v.type="search",v.className="atlas-input";const z=document.createElement("div");z.id="pf-to-list",z.style.cssText="display:flex;flex-wrap:wrap;gap:4px;",g.append(f,v,z);const q=document.createElement("div");q.className="atlas-card",q.style.cssText="padding:8px 10px;border-radius:10px;display:flex;flex-direction:column;gap:7px;font-size:11.5px;";const C=document.createElement("div");C.style.cssText="display:flex;align-items:center;gap:6px;flex-wrap:wrap;";const $=document.createElement("span");$.style.cssText="font-weight:700;color:var(--atlas-muted);";const j=document.createElement("div");j.style.cssText="display:flex;gap:4px;flex-wrap:wrap;",C.append($,j);const R=document.createElement("label");R.style.cssText="display:flex;align-items:center;gap:7px;cursor:pointer;line-height:1.3;";const _=document.createElement("input");_.id="pf-allow-restarts",_.type="checkbox",_.checked=!1,_.onchange=()=>{i=_.checked,K()};const L=document.createElement("span");R.append(_,L),q.append(C,R);const N=document.createElement("div");N.style.cssText="display:flex;gap:6px;flex-wrap:wrap;";const H=document.createElement("button");H.type="button",H.className="atlas-btn-secondary",H.style.cssText="padding:6px 10px;min-height:36px;font-size:11.5px;",H.addEventListener("click",()=>{const k=n;n=a,a=k;const D=m.value;m.value=v.value,v.value=D,B(),K()}),N.append(H);const W=document.createElement("div");W.id="pf-result",W.style.cssText="display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--atlas-border);padding-top:10px;font-size:12px;";const oe=document.createElement("div");oe.style.cssText="font-size:11px;line-height:1.4;color:var(--atlas-muted);border-top:1px solid var(--atlas-border);padding-top:8px;display:flex;flex-direction:column;gap:4px;",t.append(l,x,g,q,N,W,oe);function le(){const k=cn(e.getLang());u.textContent=k.title,t.setAttribute("aria-label",k.title.replace("⇄ ","")),h.textContent=k.aliasHelp,b.setAttribute("aria-label",k.close),b.title=k.close,T.textContent=k.fromLabel,f.textContent=k.toLabel,m.placeholder=k.fromPh,v.placeholder=k.toPh,H.textContent=k.swap,$.textContent=k.perspectiveLabel,L.textContent=k.allowRestarts,oe.replaceChildren(Object.assign(document.createElement("span"),{textContent:k.neutralNote}),Object.assign(document.createElement("span"),{textContent:k.estimateNote})),j.innerHTML="";const D=[["any",k.pAny],["top",k.pTop],["bottom",k.pBottom]];for(const[Te,Ze]of D){const ce=document.createElement("button");ce.type="button",ce.textContent=Ze,ce.className=r===Te?"atlas-pill active":"atlas-pill",ce.setAttribute("aria-pressed",String(r===Te)),ce.onclick=()=>{r=Te,le(),K()},j.append(ce)}}function he(k,D,Te,Ze){const ce=e.getDb(),et=Ot(ce,D,5);k.innerHTML="";for(const $e of et){const ee=document.createElement("button");ee.type="button";const Me=$e.index===Te;ee.textContent=te($e.name),ee.className=Me?"atlas-pill active":"atlas-pill",ee.addEventListener("click",()=>Ze($e.index,$e.name)),k.appendChild(ee)}}function K(){const k=cn(e.getLang()),D=e.getDb(),Te=e.getLang();if(W.innerHTML="",n===null||a===null){const E=document.createElement("span");E.style.cssText="color:var(--atlas-muted);font-size:11.5px;line-height:1.4;",E.textContent=k.pickHint,W.append(E);return}const Ze=D.file.positions[n].name,ce=D.file.positions[a].name,et=document.createElement("div");et.style.cssText="display:flex;flex-wrap:wrap;gap:6px;font-size:11px;";const $e=(E,ve,de)=>{const ie=document.createElement("a");return ie.href=`#p/${E}`,ie.textContent=`${de}: ${te(ve)}`,ie.className="atlas-pill active",ie.style.textDecoration="none",ie.addEventListener("click",tt=>{tt.preventDefault(),location.hash=`#p/${E}`,e.onJump({type:"p",i:E})}),ie};et.append($e(n,Ze,"A"),$e(a,ce,"B")),W.append(et);const ee=ga(D,n,a,12,{allowRestarts:i,perspective:r});if(!ee){const E=document.createElement("div");E.className="atlas-quiz-feedback is-err";const ve=document.createElement("strong");ve.textContent=k.noPath;const de=document.createElement("div");de.style.marginTop="4px",de.textContent=k.noPathTips,E.append(ve,de),W.append(E);return}if(ee.steps.length===0){const E=document.createElement("span");E.style.cssText="color:var(--atlas-ok-fg);font-size:12px;font-weight:700;",E.textContent=k.samePos,W.append(E);return}const Me=document.createElement("div");Me.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:2px;";const Lt=document.createElement("div");if(Lt.style.cssText="font-size:11.5px;font-weight:800;color:var(--atlas-accent-info);",Lt.textContent=k.found(ee.steps.length),Me.append(Lt),e.onPlayPath){const E=document.createElement("button");E.type="button",E.className="atlas-btn-primary",E.style.cssText="padding:5px 10px;min-height:32px;font-size:11px;",E.textContent=k.playAll,E.onclick=()=>{e.onPlayPath?.(ee.steps.map(ve=>ve.ref)),U(!1)},Me.append(E)}if(W.append(Me),ee.usedRestarts){const E=document.createElement("div");E.className="atlas-badge-warn",E.textContent=k.restartWarn,W.append(E)}const Yn=document.documentElement.dir==="rtl"?"←":"→";ee.steps.forEach((E,ve)=>{const de=ae(E.ref),ie=D.file.positions[E.to].name,tt=D.file.positions[E.from].name,Nt=D.technique(E.ref),Tt=Nt?Nt.names[Te]??Nt.names.en:null,$t=E.name.trim(),At=!$t||/^(\.{2,}|…)$/.test($t)?tt&&ie?`${tt} → ${ie}`:ie||tt||k.transitionFallback:$t,zt=document.createElement("div");zt.className="atlas-card pf-step";const Re=document.createElement("a");Re.href=`#${de}`;const Bt=document.createElement("span");if(Bt.style.cssText="font-size:12px;font-weight:700;word-break:break-word;color:var(--atlas-text);",Bt.textContent=`${ve+1}. ${te(Tt??At)}`,Re.append(Bt),Tt&&Tt.toLowerCase()!==At.toLowerCase()){const se=document.createElement("span");se.style.cssText="font-size:10.5px;color:var(--atlas-muted);",se.textContent=te(At),Re.append(se)}const ht=document.createElement("div");if(ht.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:5px;font-size:10.5px;color:var(--atlas-muted);",ht.textContent=`${Yn} ${te(ie)} · ${te(`#${de}`)}`,E.kind){const se=document.createElement("span");se.className="kind",se.textContent=e.getKindLabel?.(E.kind)??E.kind,ht.append(se)}Re.append(ht),Re.addEventListener("click",se=>{se.preventDefault(),location.hash=`#${de}`,U(!1)});const Ae=document.createElement("button");Ae.type="button",Ae.className="atlas-pill",Ae.textContent=k.copyLink,Ae.addEventListener("click",async se=>{se.stopPropagation();const Zn=`${location.origin}${location.pathname}#${de}`;try{await navigator.clipboard.writeText(Zn)}catch{}Ae.textContent=k.copied,setTimeout(()=>{Ae.textContent=k.copyLink},1400)}),zt.append(Re,Ae),W.append(zt)})}function B(){he(w,m.value,n,(k,D)=>{n=k,m.value=D,B(),K()}),he(z,v.value,a,(k,D)=>{a=k,v.value=D,B(),K()})}m.addEventListener("input",()=>{n=null,B(),K()}),v.addEventListener("input",()=>{a=null,B(),K()}),le();function U(k){const D=t.style.display!=="none";t.style.display="none",D&&k&&e.onClose?.()}function Oe(){if(t.style.display==="none"){e.onBeforeOpen?.(),t.style.display="flex",le(),m.value||(m.value="distance closed guard w/ 2-on-1"),v.value||(v.value="seated rnc w/ trapped arm");const D=e.getDb();n===null&&(n=Ot(D,m.value,1)[0]?.index??null),a===null&&(a=Ot(D,v.value,1)[0]?.index??null),B(),K(),b.focus()}else U(!0)}return{element:t,toggle:Oe,close:()=>U(!1),isOpen:()=>t.style.display!=="none",refresh:()=>{le(),B(),K()}}}function ja(e){const t=document.createElement("div");t.id="studio-gallery-panel",t.className="atlas-overlay atlas-modal-overlay",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label",`${X} Studio`),t.style.display="none";const n=document.createElement("div");n.className="atlas-panel-head";const a=document.createElement("div"),i=document.createElement("div");i.style.cssText="font-size:15px;font-weight:800;";const r=document.createElement("div");r.style.cssText="font-size:12px;color:var(--atlas-muted);",a.append(i,r);const l=document.createElement("button");l.type="button",l.id="studio-close-btn",l.className="atlas-close-btn",l.textContent="×",l.addEventListener("click",()=>m(!0)),n.append(a,l),t.append(n);const p=document.createElement("a");p.href="motion/index.html",p.target="_blank",p.rel="noopener",p.hidden=!0,p.style.cssText="color:var(--atlas-accent-info);font-size:14px;font-weight:700;padding:10px 0;",p.onclick=()=>h.pause(),t.append(p);const u=document.createElement("div");u.className="atlas-card",u.style.cssText="flex-shrink:0;border-radius:12px;overflow:hidden;",u.innerHTML=`
    <video id="studio-demo-video" src="${It[92].video}" poster="bilder/armlock-from-closed-guard.webp" preload="none" controls loop playsinline muted style="width:100%;max-height:360px;display:block;background:#020617;"></video>
    <div id="studio-video-fallback" hidden style="padding:14px;text-align:center;font-size:12.5px;color:var(--atlas-muted);">Demo-Video derzeit nicht verfügbar.</div>
    <div style="padding:8px 12px;font-size:12px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
      <span><strong>Armbar · Closed Guard</strong></span>
      <span style="color:var(--atlas-accent-info);font-weight:700;">7 s · 60 fps</span>
    </div>
  `;const h=u.querySelector("#studio-demo-video"),b=u.querySelector("#studio-video-fallback");h.addEventListener("error",()=>{h.hidden=!0,b.hidden=!1}),t.append(u);const x=document.createElement("div");x.style.cssText="flex-shrink:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;";for(const g of Pt){const f=document.createElement("button");f.type="button",f.className="atlas-card",f.style.cssText="padding:0;overflow:hidden;border-radius:12px;cursor:pointer;text-align:start;display:flex;flex-direction:column;",f.innerHTML=`
      <img src="${It[g.ref.i].image}" alt="" width="1440" height="810" loading="lazy" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;display:block;" />
      <div style="padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
        <span class="studio-name" style="font-size:13px;font-weight:700;white-space:normal;"></span>
        <span style="font-size:11px;color:var(--atlas-accent-info);font-weight:700;white-space:nowrap;">3D →</span>
      </div>
    `,f.addEventListener("click",()=>{e.onJump(g.ref),m(!0)}),x.append(f)}t.append(x);function T(){const g=ct(e.getLang?.()??"de");p.textContent={de:"Bewegungsanalyse öffnen ↗",en:"Open motion analysis (DE) ↗",ar:"فتح تحليل الحركة (بالألمانية) ↗"}[g],x.querySelectorAll(".studio-name").forEach((f,v)=>{f.textContent=Pt[v].title[g]}),b.textContent={de:"Das Video ist derzeit nicht verfügbar.",en:"Video currently unavailable.",ar:"الفيديو غير متاح حالياً."}[g],h.setAttribute("aria-label",Pt.find(f=>f.ref.i===92).title[g]),g==="ar"?(i.textContent=`🎬 ${X} Studio`,r.textContent="اضغط على أي بطاقة لفتح التقنية مباشرة في العرض ثلاثي الأبعاد.",l.setAttribute("aria-label","إغلاق الأستوديو"),l.title="إغلاق"):g==="en"?(i.textContent=`🎬 ${X} Studio`,r.textContent="Click a card to jump straight into the interactive 3D view.",l.setAttribute("aria-label","Close Studio"),l.title="Close"):(i.textContent=`🎬 ${X} Studio`,r.textContent="Klicke auf eine Karte, um die Technik direkt interaktiv in 3D zu öffnen.",l.setAttribute("aria-label","Studio schließen"),l.title="Schließen")}T();function m(g){const f=t.style.display!=="none";h.pause(),t.style.display="none",f&&g&&e.onClose?.()}function w(){t.style.display==="none"?(e.onBeforeOpen?.(),T(),t.style.display="flex",l.focus()):m(!0)}return{element:t,toggle:w,close:()=>m(!1),isOpen:()=>t.style.display!=="none"}}const qe=(e,t)=>e.toLocaleString(t),Ha={de:{eyebrow:`${X} · Wien`,heroTitle:"Eine Runde mehr in Wien",heroLead:e=>`Interaktive 3D-Lernplattform für Brazilian Jiu-Jitsu: ${e?`${qe(e.positions,"de")} Positionen, ${qe(e.transitions,"de")} Übergänge, `:""}dazu ein Grundkurs in kleinen Schritten und ein Quiz. Ohne Konto, ohne Werbung.`,beta:"Beta: Alle Techniken sind Entwürfe und noch von keinem Trainer geprüft. Übe Hebel und Würger nur mit Anleitung.",ctaCourse:"Grundkurs starten",ctaExplore:"Techniken entdecken",ctaAbout:"Über das Projekt",ctaViewer:"Direkt zur 3D-Ansicht",ctaGuided:"Kurs im Großbild",legal:"Impressum, Datenschutz und Lizenzen",legalAnchor:"de",heroImgAlt:"Eine Runde mehr in Wien – Porträt von Kamal mit zwei Jiu-Jitsu-Kämpfern im Standkampf",aboutEyebrow:"Über das Projekt",aboutTitle:"Standhaft lernen, Positionen verstehen",aboutP1:"BJJ Atlas verbindet interaktive Bewegungsdaten mit klaren Erklärungen, um Übergänge, Hebel und Balance verständlich vor- und nachzubereiten. Es ersetzt kein Live-Drillen auf der Matte, hilft aber gezielt zwischen den Einheiten.",aboutP2:"Der Fokus liegt auf Struktur statt Datenflut: vom gefilterten 12-Techniken-Grundkurs über den Pfadfinder bis zu hochauflösenden Studio-Renders und Direktlinks für einzelne Techniken.",disclaimerTitle:"Hinweis zur Biomechanik",disclaimerBody:"Die Gelenk-, Schwerpunkt- und Basis-Anzeigen sind rein geometrische Schätzungen aus Pose-Daten – keine Kraftmessung, keine medizinische Bewertung und keine Sicherheitsgarantie.",creditsTitle:"Quellen & Lizenzen",creditsList:["3D-Basis & Oberfläche: bjj3d (MIT / Apache-2.0)","Bewegungsdaten: GrappleMap (Public Domain)","3D-Charaktere im Studio: MPFB2 (CC0)","Realistische Figuren: abgeleitet vom MakeHuman Base Mesh (CC0)"],aboutImgAlt:"Sumi-e-Porträt eines Jiu-Jitsu-Kämpfers mit roter Sonne und dem Schriftzug Thabat (Standhaftigkeit)",closeAbout:"Schließen"},en:{eyebrow:`${X} · Vienna`,heroTitle:"One More Round in Vienna",heroLead:e=>`Interactive 3D learning platform for Brazilian Jiu-Jitsu: ${e?`${qe(e.positions,"en")} positions, ${qe(e.transitions,"en")} transitions, `:""}plus a fundamentals course in small steps and a quiz. No account, no ads.`,beta:"Beta: all techniques are drafts that no coach has checked yet. Practise locks and chokes only under supervision.",ctaCourse:"Start Fundamentals",ctaExplore:"Explore Techniques",ctaAbout:"About the Project",ctaViewer:"Go to 3D Viewer",ctaGuided:"Full-screen course",legal:"Legal notice, privacy and licenses",legalAnchor:"en",heroImgAlt:"One More Round in Vienna — portrait of Kamal with two Jiu-Jitsu grapplers standing",aboutEyebrow:"About the Project",aboutTitle:"Steadfast Learning, Clear Positions",aboutP1:"BJJ Atlas combines interactive movement data with concise explanations to prepare and review transitions, leverage, and balance. It does not replace live mat drilling, but supports focused study between sessions.",aboutP2:"Built for structure instead of overload: from the curated 12-technique fundamentals course to the pathfinder, high-resolution studio renders, and shareable direct links.",disclaimerTitle:"Biomechanics Notice",disclaimerBody:"Joint, center-of-gravity, and support-base overlays are purely geometric estimates from pose data — not force measurements, not medical advice, and not a safety guarantee.",creditsTitle:"Sources & Licenses",creditsList:["3D base & UI: bjj3d (MIT / Apache-2.0)","Movement data: GrappleMap (Public Domain)","Studio 3D characters: MPFB2 (CC0)","Realistic fighters: derived from the MakeHuman base mesh (CC0)"],aboutImgAlt:"Sumi-e portrait of a Jiu-Jitsu fighter with a red sun and the calligraphy Thabat (steadfastness)",closeAbout:"Close"},ar:{eyebrow:`${X} · فيينا`,heroTitle:"جولة كمان في فيينا",heroLead:e=>`منصة تفاعلية ثلاثية الأبعاد لتعلّم الجيو جيتسو البرازيلية: ${e?`${qe(e.positions,"en")} وضعية و${qe(e.transitions,"en")} انتقالًا، `:""}مع دورة أساسيات بخطوات صغيرة واختبار. بلا حساب وبلا إعلانات.`,beta:"نسخة تجريبية: كل التقنيات مسودات لم يراجعها مدرّب بعد. لا تتدرّب على أقفال المفاصل والخنق إلا بإشراف.",ctaCourse:"ابدأ دورة الأساسيات",ctaExplore:"اكتشف التقنيات",ctaAbout:"عن المشروع",ctaViewer:"إلى العرض ثلاثي الأبعاد",ctaGuided:"الدورة بملء الشاشة",legal:"بيانات الناشر والخصوصية والتراخيص",legalAnchor:"ar",heroImgAlt:"جولة كمان في فيينا — بورتريه كمال مع مقاتلين في وضعية وقوف",aboutEyebrow:"عن المشروع",aboutTitle:"ثبات في التعلّم وفهم للوضعيات",aboutP1:"يجمع أطلس BJJ بين بيانات الحركة التفاعلية والشروحات الواضحة لمراجعة الانتقالات والروافع والتوازن. لا يُغني عن التدريب الحي على البساط، لكنه يدعم التحضير والمراجعة بين الحصص.",aboutP2:"يركز على التنظيم بدل التشتّت: من دورة الأساسيات المكونة من 12 تقنية إلى باحث المسارات وصور الاستوديو والروابط المباشرة لكل تقنية.",disclaimerTitle:"ملاحظة بيوميكانيكية",disclaimerBody:"مؤشرات المفاصل ومركز الثقل وقاعدة الارتكاز تقديرات هندسية بحتة من بيانات الوضعية — وليست قياس قوة أو ضمان سلامة.",creditsTitle:"المصادر والتراخيص",creditsList:["الأساس والواجهة: bjj3d (MIT / Apache-2.0)","بيانات الحركة: GrappleMap (ملكية عامة)","شخصيات الاستوديو: MPFB2 (CC0)","المجسّمات الواقعية: مشتقة من MakeHuman Base Mesh (CC0)"],aboutImgAlt:"بورتريه سومي-إي لمقاتل جيو جيتسو مع شمس حمراء وكلمة ثبات",closeAbout:"إغلاق"}};function dn(e,t){const n=document.createElement("section");n.className="atlas-about-grid",n.id=`${t}-section`;const a=document.createElement("div");a.className="atlas-about-media";const i=document.createElement("img");i.src="images/about-sumi-e-800.webp",i.srcset="images/about-sumi-e-480.webp 480w, images/about-sumi-e-800.webp 800w, images/about-sumi-e-1024.webp 1024w",i.sizes="(max-width: 779px) 92vw, 380px",i.width=1024,i.height=1536,i.alt=e.aboutImgAlt,i.loading="lazy",i.decoding="async",a.appendChild(i);const r=document.createElement("div");r.className="atlas-about-copy";const l=document.createElement("div");l.className="atlas-eyebrow",l.textContent=e.aboutEyebrow;const p=document.createElement("h2");p.className="atlas-about-title",p.textContent=e.aboutTitle;const u=document.createElement("p");u.className="atlas-landing-p",u.textContent=e.aboutP1;const h=document.createElement("p");h.className="atlas-landing-p",h.textContent=e.aboutP2;const b=document.createElement("div");b.className="atlas-about-note";const x=document.createElement("strong");x.textContent=e.disclaimerTitle;const T=document.createElement("p");T.textContent=e.disclaimerBody,b.append(x,T);const m=document.createElement("div");m.className="atlas-about-credits";const w=document.createElement("strong");w.textContent=e.creditsTitle;const g=document.createElement("ul");for(const v of e.creditsList){const z=document.createElement("li");z.textContent=v,g.appendChild(z)}const f=document.createElement("a");return f.className="atlas-hero-textlink",f.href=`rechtliches.html#${e.legalAnchor}`,f.textContent=e.legal,m.append(w,g,f),r.append(l,p,u,h,b,m),n.append(a,r),n}function Da(e){const t="atlas-landing-style";if(!document.getElementById(t)){const B=document.createElement("style");B.id=t,B.textContent=`
      #landing-hero {
        position: fixed;
        inset: 0;
        z-index: 20;
        overflow-y: auto;
        overflow-x: hidden;
        background:
          radial-gradient(circle at 18% 12%, rgba(245, 158, 11, 0.14), transparent 42%),
          radial-gradient(circle at 86% 24%, rgba(56, 189, 248, 0.12), transparent 45%),
          #070b14;
        color: #f8fafc;
        font-family: inherit;
        -webkit-font-smoothing: antialiased;
      }
      [data-theme="light"] #landing-hero {
        background:
          radial-gradient(circle at 18% 12%, rgba(217, 119, 6, 0.08), transparent 42%),
          radial-gradient(circle at 86% 24%, rgba(2, 132, 199, 0.08), transparent 45%),
          #f8fafc;
        color: #0f172a;
      }
      #landing-hero[hidden], #about-project-overlay[hidden] {
        display: none !important;
      }
      .atlas-landing-inner {
        max-width: 1120px;
        margin: 0 auto;
        padding: 28px 20px 56px;
        display: flex;
        flex-direction: column;
        gap: 44px;
        box-sizing: border-box;
      }
      .atlas-hero-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 400px);
        gap: 36px;
        align-items: center;
        min-height: min(760px, calc(100vh - 56px));
      }
      .atlas-hero-copy {
        display: flex;
        flex-direction: column;
        gap: 18px;
        min-width: 0;
      }
      .atlas-eyebrow {
        display: inline-flex;
        align-self: flex-start;
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #fbbf24;
        padding: 5px 11px;
        border-radius: 999px;
        background: rgba(245, 158, 11, 0.12);
        border: 1px solid rgba(251, 191, 36, 0.34);
      }
      [data-theme="light"] .atlas-eyebrow {
        color: #b45309;
        background: rgba(245, 158, 11, 0.14);
        border-color: rgba(180, 83, 9, 0.28);
      }
      .atlas-hero-title {
        margin: 0;
        font-size: clamp(2rem, 4.4vw, 3.4rem);
        line-height: 1.08;
        font-weight: 800;
        letter-spacing: -0.025em;
        color: inherit;
      }
      .atlas-hero-lead {
        margin: 0;
        font-size: clamp(0.98rem, 1.35vw, 1.12rem);
        line-height: 1.6;
        color: rgba(226, 232, 240, 0.9);
        max-width: 56ch;
      }
      [data-theme="light"] .atlas-hero-lead {
        color: #334155;
      }
      .atlas-hero-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        padding-top: 4px;
      }
      .atlas-btn-primary, .atlas-btn-secondary, .atlas-btn-ghost {
        font: inherit;
        font-weight: 700;
        font-size: 14.5px;
        padding: 12px 20px;
        border-radius: 12px;
        cursor: pointer;
        border: 1px solid transparent;
        transition: transform 0.12s ease, opacity 0.12s ease, background 0.12s ease;
        min-height: 44px;
      }
      .atlas-btn-primary {
        background: linear-gradient(135deg, #f59e0b, #ea580c);
        color: #0b0f19;
        box-shadow: 0 10px 26px rgba(234, 88, 12, 0.28);
      }
      .atlas-btn-primary:hover { transform: translateY(-1px); }
      .atlas-btn-secondary {
        background: rgba(30, 41, 59, 0.72);
        color: #f8fafc;
        border-color: rgba(148, 163, 184, 0.35);
      }
      [data-theme="light"] .atlas-btn-secondary {
        background: #ffffff;
        color: #0f172a;
        border-color: rgba(15, 23, 42, 0.2);
      }
      .atlas-btn-ghost {
        background: transparent;
        color: rgba(203, 213, 225, 0.9);
        border-color: rgba(148, 163, 184, 0.24);
      }
      [data-theme="light"] .atlas-btn-ghost {
        color: #475569;
        border-color: rgba(15, 23, 42, 0.16);
      }
      .atlas-hero-media, .atlas-about-media {
        border-radius: 18px;
        overflow: hidden;
        background: linear-gradient(160deg, #0f172a, #1e293b);
        border: 1px solid rgba(148, 163, 184, 0.24);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        width: 100%;
        aspect-ratio: 2 / 3;
        box-sizing: border-box;
      }
      .atlas-hero-media img, .atlas-about-media img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
      }
      .atlas-hero-beta { margin: 0 0 20px; font-size: 14px; line-height: 1.5; color: var(--atlas-text); border-inline-start: 3px solid var(--atlas-accent-info); padding-inline-start: 10px; }
      .atlas-hero-textlink {
        background: none;
        border: none;
        color: var(--atlas-muted, #94a3b8);
        font: inherit;
        font-size: 13.5px;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 3px;
        padding: 8px 4px;
        cursor: pointer;
        align-self: center;
      }
      .atlas-hero-textlink:hover { color: inherit; }
      .atlas-about-divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.32), transparent);
      }
      .atlas-about-grid {
        display: grid;
        grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
        gap: 32px;
        align-items: start;
      }
      .atlas-about-copy {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .atlas-about-title {
        margin: 0;
        font-size: clamp(1.45rem, 2.8vw, 2.15rem);
        line-height: 1.18;
        font-weight: 800;
      }
      .atlas-landing-p {
        margin: 0;
        font-size: 15px;
        line-height: 1.65;
        color: rgba(226, 232, 240, 0.88);
      }
      [data-theme="light"] .atlas-landing-p {
        color: #334155;
      }
      .atlas-about-note, .atlas-about-credits {
        padding: 13px 15px;
        border-radius: 12px;
        background: rgba(30, 41, 59, 0.56);
        border: 1px solid rgba(148, 163, 184, 0.24);
        font-size: 13px;
        line-height: 1.5;
      }
      [data-theme="light"] .atlas-about-note,
      [data-theme="light"] .atlas-about-credits {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.14);
      }
      .atlas-about-note p { margin: 5px 0 0; opacity: 0.9; }
      .atlas-about-credits ul { margin: 6px 0 0; padding-inline-start: 18px; opacity: 0.9; }
      .atlas-about-credits li { margin-bottom: 3px; }
      #about-project-overlay {
        position: fixed;
        inset: 0;
        z-index: 25;
        background: rgba(2, 6, 23, 0.78);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
        box-sizing: border-box;
      }
      .atlas-about-modal {
        width: min(920px, 100%);
        max-height: min(88vh, 820px);
        overflow-y: auto;
        border-radius: 18px;
        padding: 24px;
        background: var(--atlas-bg, rgba(12, 18, 30, 0.97));
        color: var(--atlas-text, #f1f5f9);
        border: 1px solid var(--atlas-border, rgba(148, 163, 184, 0.28));
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
        position: relative;
        box-sizing: border-box;
      }
      .atlas-about-modal-head {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 12px;
      }
      @media (max-width: 779px) {
        .atlas-landing-inner {
          padding: 16px 14px 40px;
          gap: 28px;
        }
        .atlas-hero-grid {
          grid-template-columns: minmax(0, 1fr);
          gap: 18px;
          min-height: auto;
        }
        .atlas-hero-media {
          max-width: min(300px, 30svh);
          margin: 0 auto;
        }
        .atlas-hero-actions {
          flex-direction: column;
        }
        .atlas-hero-actions button.atlas-btn-primary,
        .atlas-hero-actions button.atlas-btn-secondary {
          width: 100%;
          justify-content: center;
        }
        .atlas-hero-textlink { align-self: flex-start; }
        .atlas-about-grid {
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
        }
        .atlas-about-media {
          max-width: 280px;
          margin: 0 auto;
        }
        .atlas-about-modal {
          padding: 16px;
        }
      }
    `,document.head.appendChild(B)}const n=e.getLang(),a=Ha[ct(n)],i=e.getLang()==="ar",r=document.createElement("div");r.id="landing-hero",r.dir=i?"rtl":"ltr",r.hidden=!0;const l=document.createElement("div");l.className="atlas-landing-inner";const p=document.createElement("div");p.className="atlas-hero-grid";const u=document.createElement("div");u.className="atlas-hero-copy";const h=document.createElement("div");h.className="atlas-eyebrow",h.textContent=a.eyebrow;const b=document.createElement("h1");b.className="atlas-hero-title",b.textContent=a.heroTitle;const x=document.createElement("p");x.className="atlas-hero-lead",x.textContent=a.heroLead(null);const T=document.createElement("p");T.className="atlas-hero-beta",T.textContent=a.beta;const m=document.createElement("div");m.className="atlas-hero-actions";const w=document.createElement("button");w.type="button",w.id="landing-course-btn",w.className="atlas-btn-primary",w.textContent=a.ctaCourse,w.onclick=()=>{oe(),e.onStartCourse()};const g=document.createElement("button");g.type="button",g.id="landing-explore-btn",g.className="atlas-btn-secondary",g.textContent=a.ctaExplore,g.onclick=()=>{oe(),e.onExploreTechniques()};const f=document.createElement("button");f.type="button",f.id="landing-about-btn",f.className="atlas-hero-textlink",f.textContent=a.ctaAbout,f.onclick=()=>{const B=document.getElementById("landing-about-section");B?B.scrollIntoView({behavior:"smooth",block:"start"}):le()};const v=document.createElement("button");v.type="button",v.id="landing-viewer-btn",v.className="atlas-hero-textlink",v.textContent=a.ctaViewer,v.onclick=()=>{oe(),e.onDismissToViewer()};const z=document.createElement("a");z.id="landing-guided-link",z.className="atlas-hero-textlink",z.href="neu.html",z.textContent=a.ctaGuided,m.append(w,g,z,v,f),u.append(h,b,x,T,m);const q=document.createElement("div");q.className="atlas-hero-media";const C=document.createElement("img");C.src="images/hero-eine-runde-mehr-800.webp",C.srcset="images/hero-eine-runde-mehr-480.webp 480w, images/hero-eine-runde-mehr-800.webp 800w, images/hero-eine-runde-mehr-1024.webp 1024w",C.sizes="(max-width: 779px) min(300px, 30svh), 400px",C.width=1024,C.height=1536,C.alt=a.heroImgAlt,C.decoding="async",C.fetchPriority="high",q.appendChild(C),p.append(u,q);const $=document.createElement("div");$.className="atlas-about-divider";const j=dn(a,"landing-about");l.append(p,$,j),r.appendChild(l);const R=document.createElement("div");R.id="about-project-overlay",R.dir=i?"rtl":"ltr",R.hidden=!0,R.onclick=B=>{B.target===R&&he()};const _=document.createElement("div");_.className="atlas-about-modal";const L=document.createElement("div");L.className="atlas-about-modal-head";const N=document.createElement("button");N.type="button",N.id="about-close-btn",N.className="atlas-btn-secondary",N.textContent=`✕ ${a.closeAbout}`,N.onclick=()=>he(),L.appendChild(N),_.append(L,dn(a,"modal-about")),R.appendChild(_);function H(B){for(const U of Array.from(r.parentElement?.children??[]).filter(Oe=>Oe instanceof HTMLElement))B&&U!==r&&U!==R&&!U.inert?(U.inert=!0,U.dataset.behindLanding=""):!B&&U.dataset.behindLanding!==void 0&&(U.inert=!1,delete U.dataset.behindLanding)}function W(){r.hidden=!1,document.body.classList.add("landing-visible"),H(!0)}function oe(){r.hidden=!0,document.body.classList.remove("landing-visible"),H(!1);try{localStorage.setItem("bjjatlas.started.v1","1")}catch{}}function le(){e.onBeforeOpenAbout?.(),R.hidden=!1}function he(){R.hidden=!0}function K(){R.hidden?le():he()}return{heroElement:r,aboutOverlayElement:R,showHero:W,hideHero:oe,openAbout:le,closeAbout:he,toggleAbout:K,isHeroVisible:()=>!r.hidden,isAboutOpen:()=>!R.hidden,setCounts:B=>{x.textContent=a.heroLead(B)}}}const Ia=[...["Left","Right"].flatMap(e=>[[`${e}Heel`,`${e}Toe`,.05],[`${e}Ankle`,`${e}Heel`,.05],[`${e}Ankle`,`${e}Knee`,.09],[`${e}Knee`,`${e}Hip`,.12],[`${e}Hip`,"Core",.2],["Core",`${e}Shoulder`,.2],[`${e}Shoulder`,`${e}Elbow`,.08],[`${e}Elbow`,`${e}Wrist`,.07],[`${e}Wrist`,`${e}Hand`,.06]]),["LeftShoulder","RightShoulder",.15],["LeftHip","RightHip",.16],["Neck","Head",.09]];function Fa(e,t,n=.6){const a=e[Math.round((e.length-1)*n)],[i,r]=[e[0][0].Core,e[0][1].Core],l=Math.atan2(r[2]-i[2],r[0]-i[0])+.6,p=Math.cos(l),u=Math.sin(l),h=g=>[p*g[0]+u*g[2],-g[1],p*g[2]-u*g[0]],b=[],x=[],T=[];a.forEach((g,f)=>{for(const[z,q,C]of Ia){const $=h(g[z]),j=h(g[q]);x.push($[0],j[0]),T.push($[1],j[1]),b.push({z:$[2]+j[2],svg:`<path d="M${$[0].toFixed(2)} ${$[1].toFixed(2)}L${j[0].toFixed(2)} ${j[1].toFixed(2)}" stroke="${t[f]}" stroke-width="${C}"/>`})}const v=h(g.Head);T.push(v[1]-.12),b.push({z:2*v[2]+.02,svg:`<circle cx="${v[0].toFixed(2)}" cy="${v[1].toFixed(2)}" r="0.11" fill="${t[f]}" stroke="#0008" stroke-width="0.02"/>`})});const m=Math.max(Math.max(...x)-Math.min(...x)+.3,(.2-Math.min(...T))*4/3,1.7);return`<svg viewBox="${((Math.min(...x)+Math.max(...x)-m)/2).toFixed(2)} ${(.12-m*.75).toFixed(2)} ${m.toFixed(2)} ${(m*.75).toFixed(2)}" stroke-linecap="round" aria-hidden="true">${b.sort((g,f)=>g.z-f.z).map(g=>g.svg).join("")}</svg>`}const vn={de:"de-DE",en:"en-US",ar:"ar-SA","pt-BR":"pt-BR",es:"es-ES",fr:"fr-FR",it:"it-IT",ru:"ru-RU",zh:"zh-CN",ja:"ja-JP",ko:"ko-KR",hi:"hi-IN",id:"id-ID",tr:"tr-TR",nl:"nl-NL",pl:"pl-PL"},Wa={de:["premium","enhanced","natural","neural","google deutsch","petra","markus","yannick","anna","marlene","vicki"],en:["premium","enhanced","natural","neural","google us english","google uk english","samantha","daniel","ava","allison"],ar:["premium","enhanced","natural","neural","google","majed","laila","tarik","maged","hoda"]};function Qt(){return typeof window<"u"&&"speechSynthesis"in window&&typeof SpeechSynthesisUtterance<"u"}function Va(e,t,n){const a=(e.lang||"").toLowerCase(),i=(e.name||"").toLowerCase();if(a!==t.toLowerCase()&&!a.startsWith(n+"-"))return-1;let r=a===t.toLowerCase()?40:25;/\b(premium|neural|natural|online)\b/.test(i)&&(r+=60),/\b(enhanced|siri)\b/.test(i)&&(r+=45),i.includes("google")&&(r+=35),(i.includes("compact")||i.includes("espeak")||i.includes("eloquence"))&&(r-=40);const p=(Wa[n]??[]).findIndex(u=>i.includes(u));return p>=0&&(r+=Math.max(5,25-p*2)),e.localService&&(r+=2),r}function Ga(e,t){if(!e.length)return null;const n=vn[t]??"en-US",a=n.split("-")[0].toLowerCase();let i=null,r=-1;for(const l of e){const p=Va(l,n,a);p>r&&(r=p,i=l)}return i}function wn(){if(Qt())try{window.speechSynthesis.cancel()}catch{}}function kn(e,t){if(!Qt())return;const n=e.trim();if(n)try{const a=window.speechSynthesis;a.cancel();const i=new SpeechSynthesisUtterance(n);i.lang=vn[t]??"en-US",i.rate=.94,i.pitch=1;const r=typeof a.getVoices=="function"?a.getVoices():[],l=Ga(r,t);l&&(i.voice=l),a.speak(i)}catch{}}const Sn={reload:location.reload.bind(location)},Cn="bjj3d.settings.v2",Ua="bjj-3d.settings.v2",Ja=typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches,c={lang:ea(),theme:Ja?"dark":"light",place:"gym",look:"real",realStyle:"clay",styleVersion:1,outfit:"nogi",camera:"directed",eyesOf:"1",speed:1,show:"both",pauses:!1,loop:!1,mirror:!1,degrees:!1,impact:!0,oss:!0,balance:!1,voice:!1,helpSeen:!1,fighters:[]},_a={...c};try{Object.assign(c,JSON.parse(localStorage.getItem(Cn)??localStorage.getItem(Ua)??"{}"))}catch{}const Ka=.09,En=[[.25,"¼×"],[.5,"½×"],[1,"1×"],[1.5,"1½×"],[2,"2×"]];En.some(([e])=>e===c.speed)||(c.speed=1);const Ct=()=>{try{localStorage.setItem(Cn,JSON.stringify(c))}catch{}};hn.includes(c.lang)||(c.lang="en");ta(c.lang);document.documentElement.dataset.theme=c.theme;const bt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ft="bjjatlas.restore.v1";let pe=null;try{const e=sessionStorage.getItem(Ft);e&&(pe=JSON.parse(e),sessionStorage.removeItem(Ft))}catch{}const Ln=(()=>{try{return localStorage.getItem("bjjatlas.started.v1")==="1"}catch{return!1}})(),Ee=new URLSearchParams(location.search),pt=Ee.get("wip")==="1",Le=[];function De(e,t,n,a,i){const r=wa({items:e,get:t,set:l=>{n(l),ye()},id:a,className:i});return Le.push(r.refresh),r.element}const I=(e,t,n)=>({de:e,en:t,ar:n})[ct(re())],Ve={clay:{look:"real",realStyle:"clay",label:I("Skulptur","Sculpture","منحوتة")},fresh:{look:"real",realStyle:"fresh",label:o("coach.nogi")},mirror:{look:"real",realStyle:"mirror",label:o("coach.gi")},nogi:{look:"real",realStyle:"nogi",label:I("Shorts","Shorts","شورت")},glow:{look:"real",realStyle:"glow",label:I("Gi leuchtend","Glowing gi","Gi مضيء")},classic:{look:"solid",outfit:"nogi",label:I("Klassisch","Classic","كلاسيكي")},"classic-gi":{look:"solid",outfit:"gi",label:I("Klassisch Gi","Classic gi","Gi كلاسيكي")},wood:{look:"wood",label:o("lookWood")},hologram:{look:"hologram",label:o("lookHologram")}},Yt=["clay","fresh","mirror"],Nn=()=>Object.keys(Ve).find(e=>{const t=Ve[e];return t.look===c.look&&(!t.realStyle||t.realStyle===c.realStyle)&&(!t.outfit||t.outfit===c.outfit)}),Tn=(e,t)=>De(t.map(n=>[n,Ve[n].label,`bilder/figur-${n}.webp`]),Nn,n=>{const{label:a,...i}=Ve[n];Object.assign(c,i)},e,"pictures");(c.styleVersion<4||!na.includes(c.realStyle)||!Object.values(Ve).some(e=>e.look===c.look))&&(c.look="real",c.realStyle="clay");c.styleVersion<5&&(c.pauses=!1);c.styleVersion=5;c.outfit!=="nogi"&&c.outfit!=="gi"&&(c.outfit="nogi");["directed","free","side","top","eyes"].includes(c.camera)||(c.camera="directed");const Xa=[["mat",o("envMat")],["gym",o("envGym")],["studio",o("envStudio")],["night",o("envNight")]],$n=[["directed",o("camDirected")],["free",o("camFree")],["side",o("camSide")],["top",o("camTop")],["eyes0",I("Rots Augen","Red's eyes","عينا الأحمر")],["eyes1",I("Blaus Augen","Blue's eyes","عينا الأزرق")]],Zt=()=>c.camera==="eyes"?`eyes${c.eyesOf==="0"?0:1}`:c.camera;function Qa(e){e.startsWith("eyes")?(c.camera="eyes",c.eyesOf=e.slice(4)):c.camera=e}function we(e,t,n){const a=ya({id:`opt-${e}`,label:t,hint:n,get:()=>c[e],set:i=>{c[e]=i,ye()}});return Le.push(a.refresh),a.element}const rt=P({label:`🧍 ${o("fighters")}`,id:"fighters-btn"}),Wt=P({label:`ⓘ ${o("nav.about")}`,id:"about-project-btn"}),An=P({label:"?",id:"help-btn",round:!0,ariaLabel:o("helpTitle"),title:o("helpTitle")}),Ya=P({label:`↺ ${I("Zurücksetzen","Reset","إعادة الضبط")}`,id:"settings-reset",onClick:()=>{const{lang:e,theme:t,helpSeen:n,fighters:a,styleVersion:i}=c;Object.assign(c,_a,{lang:e,theme:t,helpSeen:n,fighters:a,styleVersion:i}),ye()}}),zn=s("div",{},nt("place",o("environment"),De(Xa,()=>c.place,e=>c.place=e,"place")),s("div",{className:"actions"},rt));Le.push(()=>{zn.hidden=c.look==="real"});const Bn=yn("more-figures",I("Weitere Figuren","More figures","مجسّمات أخرى"),Tn("figure-more",Object.keys(Ve).filter(e=>!Yt.includes(e))),zn);Bn.open=!Yt.includes(Nn());const Za=De([["light",o("themeLight")],["dark",o("themeDark")]],()=>c.theme,e=>c.theme=e,"theme-choice"),ge=Pa({title:o("settings"),closeLabel:o("close"),sections:[Mt(I("Figuren","Figures","المجسّمات"),Tn("figure",Yt),Bn,nt("theme-choice",I("Helligkeit","Brightness","السطوع"),Za)),Mt(I("Abspielen","Playback","التشغيل"),nt("speed",o("speed"),De(En,()=>c.speed,e=>c.speed=e,"speed")),we("pauses",I("Lesepause","Reading pause","وقفة للقراءة"),I("Hält bei jedem Schritt kurz an, damit du den Text lesen kannst.","Stops briefly at every step so you can read it.","يتوقف قليلاً عند كل خطوة لتقرأ النص.")),we("loop",o("optLoop"),o("optLoopHint")),we("voice",o("optVoice"),o("optVoiceHint"))),Mt(I("Ansicht","View","العرض"),nt("camera",o("camera"),De($n,Zt,Qa,"camera")),nt("show",I("Wen zeigen?","Who to show?","من يظهر؟"),De([["both",o("both")],["0",o("red")],["1",o("blue")]],()=>c.show,e=>c.show=e,"show")),we("mirror",o("optMirror"),o("optMirrorHint"))),yn("more-options",I("Für Fortgeschrittene","Advanced","للمتقدّمين"),we("degrees",o("optDegrees"),o("optDegreesHint")),we("balance",o("optBalance"),o("optBalanceHint")),we("impact",o("optImpact"),o("optImpactHint")),we("oss",o("optOss"),o("optOssHint")))],actions:[Ya,Wt,An],onToggle:e=>{window.innerWidth<=768&&Pe.hidden&&d?.setViewShift(0,e?window.innerHeight*.03:0)}}),Pn=ge.panel,Ne=Ba({icon:"favicon.svg",name:X,closeLabel:o("close"),searchPlaceholder:o("search"),about:o("about"),languages:hn.map(e=>({value:e,label:aa(e)})),language:c.lang,languageTitle:o("language"),onSearch:()=>Ye(),onLanguage:e=>{c.lang=e,Ct();try{sessionStorage.setItem(Ft,JSON.stringify({ref:location.hash?location.hash.slice(1):ae(S),panelOpen:document.body.classList.contains("open"),time:d?.time,skipLanding:!0}))}catch{}Sn.reload()},onTheme:()=>{c.theme=c.theme==="dark"?"light":"dark",ye()},onClose:()=>{document.body.classList.remove("open"),O(),G?.focus()}}),_e=Ea(),A=Ta({onPlay:()=>{if(!(!d||A.play.hidden||d.last===0)){if(Qe?.cancel(),Ke.running){xe(),d.playing=!0;return}d.time>=d.last&&(d.time=0),d.playing=!d.playing}},onPick:e=>{xe(),d.playing=!1,d.time=ne[e]},onScrub:e=>{d.time=e}}),Ke=za(),xt=La(),Ie=Na({title:o("customize"),done:o("done"),onDone:()=>on(!1)}),en=location.hash.length>1,Xe=$a({title:o("helpTitle"),steps:["help1","help2","help3","help4"].map(e=>o(e)),video:{label:`▶ ${o("demoVideo")}`,href:"https://youtu.be/yeQPuzHseZg"},ok:o("helpOk"),onOk:()=>{Xe.hidden=!0,c.helpSeen=!0,Ct(),d&&d.last>0&&c.oss&&_n(d)},hidden:c.helpSeen||en});An.onclick=()=>{ge.close(),Xe.hidden=!1};const Fe=P({label:`◎ ${o("nav.cog")}`,id:"cog-quick-btn",className:"glass",onClick:()=>{c.balance=!c.balance,ye()}});Le.push(()=>{Fe.setAttribute("aria-pressed",String(c.balance)),Fe.title=c.balance?`${o("optBalance")} ✓`:o("optBalance")});let G=null,be=[],at="";function On(e){at=`#${ae(e)}`,Ue=!0,location.hash===at?Et():location.hash=at}function tn(e){be=[],V.hideHero();const t=`#${ae(e)}`;location.hash===t?Et():location.hash=t,queueMicrotask(O)}function ut(){document.body.classList.add("open"),Ne.body.scrollTop=0}function O(){const e=document.body.classList.contains("open"),t=Y.isOpen(),n=Ce.isOpen();document.body.classList.toggle("fund-open",t),document.body.classList.toggle("pf-open",n),d&&window.innerWidth>768&&requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")));const a=e||t||n;a||document.body.classList.remove("fund-open","pf-open");const i=a&&window.innerWidth<=768;d&&Pe.hidden&&d.setViewShift(0,i?window.innerHeight*Ka:0),i&&!history.state?.sheet?history.pushState({sheet:!0},""):!a&&history.state?.sheet&&history.back()}addEventListener("popstate",()=>{window.innerWidth>768||history.state?.sheet||(Q(),O())});function Q(e){e!=="sidebar"&&document.body.classList.remove("open"),e!=="fund"&&Y.close(),e!=="pf"&&Ce.close(),e!=="studio"&&me.close(),e!=="about"&&V.closeAbout()}const V=Da({getLang:()=>re(),onStartCourse:()=>{Q("fund"),Y.open("course"),O()},onExploreTechniques:()=>{Q("sidebar"),ut(),O()},onDismissToViewer:()=>{Q(),O(),d&&d.last>0&&(d.playing=!0)},onBeforeOpenAbout:()=>{Q("about"),O()}});Wt.onclick=()=>{G=Wt,V.openAbout()};function Mn(e){V.hideHero(),be=e.slice(1),On(e[0]),queueMicrotask(O)}const Ce=qa({getDb:()=>y,getLang:()=>re(),getKindLabel:e=>dt(e),onJump:tn,onPlayPath:Mn,onBeforeOpen:()=>{Q("pf")},onClose:()=>{O(),G?.focus()}}),Rn=P({label:`⇄ ${o("nav.path")}`,id:"pf-quick-btn",className:"glass",ariaLabel:o("nav.path"),title:`${o("nav.path")} (${te("A → B")})`,onClick:()=>{G=Rn,Ce.toggle(),O()}});let qn=0,jn=e=>!1;const Y=oa({getLang:()=>re(),getPositionCount:()=>qn,onJump:tn,isReviewed:e=>jn(e),findTechnique:e=>rn.find(t=>y.technique(t)?.id===e),getSketch:e=>`${Fa(y.poses(e),St)}<img src="bilder/${y.technique(e).id}.webp" width="960" height="540" loading="lazy" alt="" onload="this.previousElementSibling?.remove()" onerror="this.remove()">`,onPlayChain:Mn,onBeforeOpen:()=>{Q("fund")},onClose:()=>{O(),G?.focus()}}),Hn=P({label:`★ ${o("nav.fundamentals")}`,id:"fund-quick-btn",className:"atlas-toolbar-primary",ariaLabel:o("nav.fundamentals"),title:`${X} · ${o("nav.fundamentals")}`,onClick:()=>{G=Hn,Y.toggle(),O()}}),me=ja({getLang:()=>re(),onJump:tn,onBeforeOpen:()=>{Q("studio")},onClose:()=>{G?.focus()}});addEventListener("click",e=>{const t=e.target;!me.isOpen()||me.element.contains(t)||nn.contains(t)||J.contains(t)||Z.contains(t)||(me.close(),G?.focus())});const nn=P({label:`🎬 ${o("nav.studio")}`,id:"studio-quick-btn",className:"glass",ariaLabel:o("nav.studio"),title:`${X} · ${o("nav.studio")}`,onClick:()=>{G=nn,me.toggle()}}),J=document.createElement("div");J.id="atlas-more-menu";J.className="popover atlas-overlay";J.setAttribute("role","menu");J.hidden=!0;J.style.cssText="min-width:168px;display:flex;flex-direction:column;gap:6px;padding:8px;z-index:48;";const Vt=(e,t)=>{const n=document.createElement("button");return n.type="button",n.setAttribute("role","menuitem"),n.className="atlas-btn-secondary",n.style.cssText="width:100%;text-align:start;padding:8px 12px;min-height:42px;font-size:13px;",n.textContent=e,n.onclick=()=>{J.hidden=!0,Z.setAttribute("aria-expanded","false"),t()},n},yt=Vt("",()=>{c.balance=!c.balance,ye()});yt.setAttribute("role","menuitemcheckbox");Le.push(()=>{yt.textContent=`◎ ${o("nav.cog")}${c.balance?" ✓":""}`,yt.setAttribute("aria-checked",String(c.balance))});J.append(Vt(`⇄ ${o("nav.path")}`,()=>{G=Z,Ce.toggle(),O()}),Vt(`🎬 ${o("nav.studio")}`,()=>{G=Z,me.toggle()}),yt);const Z=P({label:"⋯",id:"atlas-more-btn",className:"glass",ariaLabel:o("nav.more"),title:o("nav.more"),onClick:e=>{e.stopPropagation();const t=J.hidden;J.hidden=!t,Z.setAttribute("aria-expanded",String(t))}});Z.setAttribute("aria-haspopup","menu");Z.setAttribute("aria-controls","atlas-more-menu");Z.setAttribute("aria-expanded","false");addEventListener("click",e=>{!J.hidden&&!J.contains(e.target)&&e.target!==Z&&(J.hidden=!0,Z.setAttribute("aria-expanded","false"))});const an=document.createElement("div");an.className="atlas-topbar-chip";an.append(Hn,Rn,nn,Fe,Z,J);ge.button.setAttribute("aria-label",o("settings"));ge.button.title=o("settings");const Se=Oa({panel:Ne.element,menuLabel:`☰ ${o("menu")}`,onMenu:()=>{!document.body.classList.contains("open")?(G=document.getElementById("menu"),Q("sidebar"),ut()):document.body.classList.remove("open"),O()},titleCard:_e.element,camChip:an,settingsButton:ge.button,settings:Pn,oss:Ke.element,attention:xt.element,customizer:Ie.element,help:Xe,player:A.element});document.body.replaceChildren(...Se.nodes,...Array.from(document.body.querySelectorAll("script")));const Ge=ia({getLang:()=>re(),onOpenDetails:()=>{Q("sidebar"),ut(),O()},onOpenPath:()=>{Ce.toggle(),O()},onOpenValid:()=>{location.hash="#t/94"}}),vt=sa({getLang:()=>re(),onOpenHelp:()=>{Xe.hidden=!1}});document.body.appendChild(Ce.element);document.body.appendChild(Y.element);document.body.appendChild(me.element);document.body.appendChild(vt.element);document.body.appendChild(V.heroElement);document.body.appendChild(V.aboutOverlayElement);const eo=Ee.get("landing")!=="1"&&(en||Ln||!!pe?.skipLanding);eo||(Xe.hidden=!0,V.showHero());Se.stage.appendChild(Ge.element);Ge.showLoading();_e.set({kind:"",title:o("loading"),ends:""});const Dn=document.createElement("style");Dn.textContent=`
  :root {
    --atlas-bg: rgba(12, 18, 30, 0.96);
    --atlas-card-bg: rgba(24, 37, 59, 0.85);
    --atlas-text: #f1f5f9;
    --atlas-muted: #9eb1c8;
    --atlas-border: rgba(148, 163, 184, 0.28);
    --atlas-track: rgba(148, 163, 184, 0.24);
    --atlas-accent-info: #7dd3fc;
    --atlas-accent-ok: #6ee7b7;
    --atlas-ok-bg: rgba(16, 185, 129, 0.2);
    --atlas-ok-fg: #a7f3d0;
    --atlas-ok-border: #34d399;
    --atlas-err-bg: rgba(239, 68, 68, 0.22);
    --atlas-err-fg: #fecaca;
    --atlas-err-border: #f87171;
    --atlas-warn-bg: rgba(245, 158, 11, 0.2);
    --atlas-warn-fg: #fde68a;
    --atlas-warn-border: #fbbf24;
    --atlas-radius: 14px;
    --atlas-shadow: 0 18px 44px rgba(0, 0, 0, 0.42);
  }
  [data-theme="light"] {
    --atlas-bg: rgba(255, 255, 255, 0.98);
    --atlas-card-bg: #f1f5f9;
    --atlas-text: #0f172a;
    --atlas-muted: #475569;
    --atlas-border: rgba(15, 23, 42, 0.18);
    --atlas-track: rgba(15, 23, 42, 0.12);
    --atlas-accent-info: #0369a1;
    --atlas-accent-ok: #047857;
    --atlas-ok-bg: #d1fae5;
    --atlas-ok-fg: #064e3b;
    --atlas-ok-border: #059669;
    --atlas-err-bg: #fee2e2;
    --atlas-err-fg: #7f1d1d;
    --atlas-err-border: #dc2626;
    --atlas-warn-bg: #fef3c7;
    --atlas-warn-fg: #78350f;
    --atlas-warn-border: #d97706;
    --atlas-shadow: 0 18px 42px rgba(15, 23, 42, 0.16);
  }
  :focus-visible { outline: 2px solid #38bdf8 !important; outline-offset: 2px !important; }
  .atlas-overlay {
    background: var(--atlas-bg) !important;
    color: var(--atlas-text) !important;
    border: 1px solid var(--atlas-border) !important;
    box-shadow: var(--atlas-shadow) !important;
  }
  .atlas-card {
    background: var(--atlas-card-bg);
    border: 1px solid var(--atlas-border);
    color: var(--atlas-text);
  }
  .atlas-side-panel {
    position: fixed;
    top: 0;
    bottom: 0;
    width: 360px;
    max-width: 94vw;
    overflow-y: auto;
    overflow-x: hidden;
    z-index: 41;
    padding: 14px;
    backdrop-filter: blur(16px);
    font-family: inherit;
    display: flex;
    flex-direction: column;
    gap: 10px;
    box-sizing: border-box;
    text-align: start;
  }
  #fundamentals-panel { inset-inline-start: 0; border-inline-end: 1px solid var(--atlas-border); }
  .course-technique {
    display: grid;
    grid-template-columns: min(32%, 88px) minmax(0, 1fr);
    gap: 10px;
    align-items: center;
    flex: 1;
    min-width: 0;
    padding: 0;
    background: transparent;
    border: 0;
    color: var(--atlas-muted);
    text-align: start;
    font-size: 12px;
    line-height: 1.35;
    white-space: normal;
    overflow-wrap: anywhere;
    cursor: pointer;
  }
  .course-technique strong { display: block; font-size: 13px; margin-bottom: 3px; color: var(--atlas-text); }
  .course-technique:hover strong { color: var(--atlas-accent-info); }
  .course-picture { text-align: center; font-size: 10.5px; font-weight: 600; }
  .course-group { margin: 6px 0 0; font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--atlas-accent-info); }
  .course-sketch { display: block; border-radius: 6px; background: var(--atlas-track); overflow: hidden; }
  .course-sketch { display: grid; }
  .course-sketch > * { grid-area: 1 / 1; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
  .course-picture img { width: 100%; height: auto; display: block; border-radius: 6px; margin-bottom: 2px; }
  #fundamentals-panel button[aria-pressed] { min-width: 36px; min-height: 36px; }
  @media (pointer: coarse) {
    #fundamentals-panel button[aria-pressed] { min-width: 44px; min-height: 44px; }
  }
  #pathfinder-panel { inset-inline-end: 0; border-inline-start: 1px solid var(--atlas-border); }
  .atlas-modal-overlay {
    position: fixed;
    inset: 28px 20px;
    max-width: 980px;
    margin: 0 auto;
    overflow: auto;
    z-index: 45;
    border-radius: 16px;
    padding: 18px;
    backdrop-filter: blur(18px);
    flex-direction: column;
    gap: 14px;
  }
  .atlas-panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-shrink: 0; }
  .atlas-close-btn {
    border: 1px solid var(--atlas-border);
    background: var(--atlas-card-bg);
    color: var(--atlas-text);
    border-radius: 9px;
    width: 36px;
    height: 36px;
    min-width: 36px;
    min-height: 36px;
    flex-shrink: 0;
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
    display: grid;
    place-items: center;
  }
  .atlas-tab-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
  .atlas-tab-row > * { grid-column: span 3; }
  .atlas-tab-row > :nth-child(n + 3) { grid-column: span 2; }
  .atlas-tab {
    padding: 8px 10px;
    border-radius: 9px;
    border: 1px solid var(--atlas-border);
    background: transparent;
    color: var(--atlas-muted);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    min-height: 38px;
  }
  .atlas-tab.active {
    border-color: var(--atlas-accent-info);
    background: var(--atlas-card-bg);
    color: var(--atlas-text);
  }
  .atlas-input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border-radius: 9px;
    border: 1px solid var(--atlas-border);
    background: var(--navy);
    color: var(--atlas-text);
    font-size: 13px;
  }
  .atlas-pill {
    font-size: 11px;
    font-weight: 600;
    padding: 5px 9px;
    border-radius: 999px;
    border: 1px solid var(--atlas-border);
    background: var(--atlas-card-bg);
    color: var(--atlas-text);
    cursor: pointer;
    min-height: 28px;
  }
  .atlas-pill.active {
    border-color: var(--atlas-accent-info);
    background: rgba(56, 189, 248, 0.22);
    font-weight: 800;
  }
  [data-theme="light"] .atlas-pill.active { background: #e0f2fe; color: #0c4a6e; }
  /* One step of a found path: the whole card leads to the move, only "Copy link" stands apart. */
  .pf-step { display: flex; align-items: center; gap: 6px; padding-inline-end: 9px; border-radius: 10px; }
  .pf-step a { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 9px; border-radius: 10px; text-decoration: none; color: inherit; }
  .pf-step:has(a:hover) { border-color: var(--atlas-accent-info); }
  .atlas-quiz-opt {
    text-align: start;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--atlas-border);
    background: var(--atlas-card-bg);
    color: var(--atlas-text);
    font-size: 12.5px;
    line-height: 1.4;
    font-weight: 600;
    cursor: pointer;
    min-height: 44px;
    white-space: normal !important;
  }
  .atlas-quiz-opt:disabled { cursor: default; }
  .atlas-quiz-opt.is-correct { background: var(--atlas-ok-bg) !important; border-color: var(--atlas-ok-border) !important; color: var(--atlas-ok-fg) !important; }
  .atlas-quiz-opt.is-wrong { background: var(--atlas-err-bg) !important; border-color: var(--atlas-err-border) !important; color: var(--atlas-err-fg) !important; }
  .atlas-quiz-opt.is-dim { opacity: 0.6; }
  .atlas-quiz-feedback {
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 12px;
    line-height: 1.45;
    border: 1px solid var(--atlas-border);
  }
  .atlas-quiz-feedback.is-ok { background: var(--atlas-ok-bg); border-color: var(--atlas-ok-border); color: var(--atlas-ok-fg); }
  .atlas-quiz-feedback.is-err { background: var(--atlas-err-bg); border-color: var(--atlas-err-border); color: var(--atlas-err-fg); }
  .atlas-badge-warn {
    padding: 7px 10px;
    border-radius: 9px;
    background: var(--atlas-warn-bg);
    border: 1px solid var(--atlas-warn-border);
    color: var(--atlas-warn-fg);
    font-size: 11.5px;
    line-height: 1.4;
  }
  .atlas-status-badge {
    display: inline-flex;
    align-items: center;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
    border: 1px solid var(--atlas-border);
    color: var(--atlas-muted);
  }
  .atlas-status-badge.is-reviewed { color: var(--atlas-ok-fg); background: var(--atlas-ok-bg); border-color: var(--atlas-ok-border); }
  .atlas-topbar-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: calc(100vw - 170px);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .atlas-topbar-chip::-webkit-scrollbar { display: none; }
  .atlas-toolbar-primary {
    background: linear-gradient(135deg, #f59e0b, #ea580c) !important;
    color: #0b0f19 !important;
    border: 1px solid rgba(251, 191, 36, 0.7) !important;
    font-weight: 800 !important;
    height: 36px;
    border-radius: 10px;
    padding-inline: 12px;
  }
  .atlas-accordion {
    border: 1px solid var(--atlas-border);
    border-radius: 10px;
    background: var(--atlas-card-bg);
    padding: 0 11px;
    margin-top: 8px;
  }
  .atlas-accordion summary {
    cursor: pointer;
    font-size: 12px;
    font-weight: 700;
    padding: 9px 0;
    color: var(--atlas-text);
  }
  .atlas-accordion-body { padding: 0 0 10px; font-size: 12px; line-height: 1.45; display: flex; flex-direction: column; gap: 6px; }
  .coach-card {
    background: var(--atlas-card-bg) !important;
    color: var(--atlas-text) !important;
    border: 1px solid var(--atlas-border) !important;
  }
  html, body { max-width: 100vw; overflow-x: hidden; }
  button, .glass button { white-space: nowrap; }
  #menu, #menu-btn, [aria-controls="panel"] { white-space: nowrap !important; width: auto !important; flex-shrink: 0 !important; padding-inline: 14px !important; }
  /* Desktop layout push (> 768px): open side panels shrink #stage instead of covering captions/fighters. */
  #stage { transition: inset-inline-start 0.2s ease, inset-inline-end 0.2s ease; }
  #atlas-more-btn { display: none; }
  @media (min-width: 769px) {
    body.open #stage { inset-inline-start: 380px; }
    body.fund-open #stage { inset-inline-start: 360px; }
    body.pf-open #stage { inset-inline-end: 360px; }
  }
  #oss .word { direction: ltr; unicode-bidi: isolate; }
  [data-theme="light"] .atlas-topbar-chip .glass,
  [data-theme="light"] .float-btn,
  [data-theme="light"] #settings-btn {
    background: rgba(255, 255, 255, 0.94) !important;
    color: #0f172a !important;
    border-color: rgba(15, 23, 42, 0.24) !important;
  }
  .atlas-topbar-chip #cog-quick-btn[aria-pressed="true"] { background: #0b63ce !important; border-color: #0b63ce !important; color: #fff !important; font-weight: 700; }
  /* Narrow desktop (769..1320px) + open drawer: move title card cleanly below toolbar so zero collision. */
  @media (min-width: 769px) and (max-width: 1320px) {
    body.open .top-left #title-card,
    body.fund-open .top-left #title-card,
    body.pf-open .top-left #title-card {
      position: fixed;
      top: 56px;
      inset-inline-start: 392px;
      max-width: calc(100vw - 416px);
    }
    body.pf-open .top-left #title-card {
      inset-inline-start: 12px;
      max-width: calc(100vw - 384px);
    }
  }
  /* Never let the direct-link toast cover content inside an open sidebar or bottom sheet */
  body.open #direct-link-hint,
  body.fund-open #direct-link-hint,
  body.pf-open #direct-link-hint { display: none !important; }
  /* Mobile bottom-sheets, zero horizontal toolbar scrolling & 44px touch targets */
  @media (max-width: 768px) {
    .top-left { top: 58px !important; max-width: calc(100vw - 24px) !important; }
    #menu { position: fixed !important; top: 10px !important; inset-inline-start: 10px !important; height: 44px !important; z-index: 4; padding-inline: 11px !important; font-size: 13px !important; }
    #title-card { margin-top: 0 !important; max-width: calc(100vw - 24px) !important; }
    #title-card h1 { white-space: normal !important; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .top-right { top: 10px !important; inset-inline-start: auto !important; inset-inline-end: 10px !important; max-width: calc(100vw - 140px) !important; gap: 5px !important; }
    .atlas-topbar-chip { gap: 5px !important; max-width: none !important; overflow: visible !important; }
    #pf-quick-btn, #studio-quick-btn, #cog-quick-btn { display: none !important; }
    #atlas-more-btn { display: inline-flex !important; align-items: center; justify-content: center; min-width: 44px; height: 44px; padding-inline: 10px !important; font-size: 18px !important; }
    .atlas-topbar-chip .glass, .atlas-toolbar-primary { padding-inline: 10px !important; font-size: 12px !important; min-height: 44px; height: 44px; }
    .atlas-side-panel {
      top: auto !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      width: 100vw !important;
      max-width: 100vw !important;
      height: 52dvh !important;
      max-height: 75vh !important;
      border-radius: 18px 18px 0 0 !important;
      border-inline: none !important;
      border-top: 1px solid var(--atlas-border) !important;
    }
    #panel {
      top: auto !important;
      inset-inline-start: 0 !important;
      inset-inline-end: 0 !important;
      width: 100vw !important;
      height: 52dvh !important;
      border-radius: 18px 18px 0 0 !important;
      border-inline-end: none !important;
      border-top: 1px solid var(--atlas-border) !important;
      transform: translateY(105%) !important;
    }
    body.open #panel { transform: none !important; }
    /* A sheet leaves little room for the fighters: the title keeps its name and the warning only. */
    body:is(.open, .fund-open, .pf-open) #title-card p:not(#unreviewed) { display: none; }
    .icon-btn.play, .icon-btn, #panel-close, #settings-btn { min-width: 44px; min-height: 44px; }
    .thumb { min-height: 44px; flex: 0 0 88px; }
    :is(.atlas-side-panel, .atlas-modal-overlay, .settings, #panel, #landing-hero, #stage-fallback) :is(button, select, input:not([type="checkbox"]), summary) { min-width: 44px; min-height: 44px !important; }
    .atlas-modal-overlay { inset: 12px 8px !important; padding: 12px !important; }
    #stage-fallback { padding-top: 116px !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    #oss { display: none !important; }
  }
`;document.head.appendChild(Dn);const In=()=>{Ne.element.inert=!document.body.classList.contains("open")};new MutationObserver(In).observe(document.body,{attributes:!0,attributeFilter:["class"]});In();addEventListener("keydown",e=>{if(e.key==="Escape"){if(!Ie.element.hidden){on(!1),ge.button.focus();return}if(!J.hidden){J.hidden=!0,Z.setAttribute("aria-expanded","false"),Z.focus();return}if(V.isAboutOpen()){V.closeAbout(),G?.focus();return}if(me.isOpen()){me.close(),G?.focus();return}if(!Pn.hidden){ge.close(),ge.button.focus();return}if(Ce.isOpen()){Ce.close(),O(),G?.focus();return}if(Y.isOpen()){Y.close(),O(),G?.focus();return}document.body.classList.contains("open")&&(document.body.classList.remove("open"),O(),G?.focus())}});const Fn=document.querySelectorAll("button:enabled");Fn.forEach(e=>{e.disabled=!0});let y;try{y=await ra.load(Ee.get("graph")??"graph.json"),V.setCounts({positions:y.file.positions.length,transitions:y.file.transitions.length})}catch(e){throw console.error("Failed to load graph data:",e),V.heroElement.hidden=!0,document.body.classList.remove("landing-visible"),_e.element.hidden=!0,A.element.hidden=!0,Ge.showLoadError(Sn.reload),e}Fn.forEach(e=>{e.disabled=!1});const M=y.file;qn=M.positions.length;jn=e=>{const t=y.technique(e);return!!t&&ln(t)};Y.refresh();let d=null;const to=Ee.get("nowebgl")==="1";if(to)console.warn("3D viewer disabled via ?nowebgl=1 test flag.");else try{d=new la(Se.canvas),d.onGrab=()=>{Qe?.cancel(),c.camera="free",ye()},d.onAthletesReady=sn,Se.stage.addEventListener("transitionend",e=>{e.target===Se.stage&&window.dispatchEvent(new Event("resize"))})}catch(e){console.warn("3D viewer unavailable (WebGL failed):",e),d=null}d||(Fe.disabled=!0,Fe.style.opacity="0.42",Fe.title=I("3D nicht verfügbar (WebGL fehlt)","3D unavailable (no WebGL)","العرض ثلاثي الأبعاد غير متاح (WebGL غير موجود)"),rt.disabled=!0,rt.title="3D nicht verfügbar (WebGL fehlt)",A.element.style.display="none");let pn="",Rt="",Gt="",qt=!1;const no=e=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="${e?"M15.5 9a4.5 4.5 0 0 1 0 6M18 6a8.5 8.5 0 0 1 0 12":"m16 9.5 5 5m0-5-5 5"}"/></svg>`,ot=P({label:"",id:"voice-quick-btn",kind:"icon",ariaLabel:o("optVoice"),title:o("optVoiceHint"),pressed:c.voice,onClick:()=>{c.voice=!c.voice,ye()}});ot.hidden=!Qt();A.play.after(ot);const Ut=P({label:"",id:"eyes-reset",className:"glass",onClick:()=>{c.camera="directed",ye()}});A.element.prepend(Ut);Le.push(()=>{Ut.hidden=!d||c.camera!=="eyes",Ut.textContent=`${o("camera")}: ${$n.find(([e])=>e===Zt())[1]} · ${I("Zurücksetzen","Reset","إعادة الضبط")}`});Le.push(()=>{ot.innerHTML=no(c.voice),ot.setAttribute("aria-pressed",String(c.voice)),ot.title=o("optVoice")});function Wn(){if(Le.forEach(e=>e()),!c.voice&&qt?wn():c.voice&&!qt&&Gt&&!V.isHeroVisible()&&kn(Gt,re()),qt=c.voice,document.documentElement.dataset.theme=c.theme,document.documentElement.dataset.place=c.look!=="real"?c.place:c.realStyle==="clay"?"mat":"night",Ne.setTheme(c.theme==="dark"?"☾":"☀",`${o("theme")}: ${c.theme==="dark"?o("themeDark"):o("themeLight")}`),d){pn!==c.place+c.theme&&(d.setEnvironment(c.place,c.theme),pn=c.place+c.theme),d.look!==c.look&&d.setLook(c.look),d.realStyle!==c.realStyle&&d.setRealStyle(c.realStyle),d.outfit!==c.outfit&&d.setOutfit(c.outfit),d.speed=c.speed,Jn(),d.loop=c.loop&&!be.length,d.impactEffect=c.impact&&!bt,d.setShowBalance(c.balance),d.visible=[c.show!=="1",c.show!=="0"],d.setMirrored(c.mirror);const e=Zt();d.cameraMode!==e&&d.setCamera(e),Rt&&Rt!==c.look+c.realStyle+c.place+c.theme+c.mirror&&sn()}Rt=c.look+c.realStyle+c.place+c.theme+c.mirror}function ye(){Ct(),Wn()}const wt=[.85,1.2],ao=()=>({build:1,belt:"white"}),lt=[0,1].map(e=>{const t=c.fighters[e]??{},n=typeof t.build=="number"?Math.min(wt[1],Math.max(wt[0],t.build)):1,a=fn.includes(t.belt)?t.belt:"white";return{build:n,belt:a}});function ft(e){d?.setStyle(e,lt[e]),c.fighters[e]=lt[e],Ct()}lt.forEach((e,t)=>ft(t));const Jt=M.positions.findIndex(e=>e.name==="staredown");d&&Jt>=0&&(d.studioPose=y.poses({type:"p",i:Jt})[0]);const Pe=Ie.element;rt.hidden=Jt<0||!d;let un=!1,it=!1;const Vn=()=>d?.setViewShift(!Pe.hidden&&window.innerWidth>760?-Pe.offsetWidth/2:0);addEventListener("resize",()=>{Pe.hidden||Vn()});const on=e=>{d&&(document.body.classList.toggle("studio",e),Pe.hidden=!e,e&&(ge.close(),un=d.playing||Ke.running,xe(),d.playing=!1,gt()),Vn(),d.setStudio(e?ke:null),e||(d.playing=un,it&&sn(),it=!1))};rt.onclick=()=>on(Pe.hidden);let ke=0;function gt(){const e=lt[ke];Ie.tabs.replaceWith(Ie.tabs=xn({id:"cz-tabs",items:[0,1].map(a=>({value:a,label:a===0?o("red"):o("blue"),color:St[a]})),value:ke,onPick:a=>{ke=a,d?.setStudio(a),gt()}}));const t={white:"beltWhite",blue:"beltBlue",purple:"beltPurple",brown:"beltBrown",black:"beltBlack"},n=P({label:o("reset"),onClick:()=>{lt[ke]=ao(),ft(ke),it=!0,gt(),d?.focusStudio("body")}});Ie.body.replaceChildren(s("h3",{},o("body")),ka({label:o("thickness"),min:wt[0],max:wt[1],step:.01,value:e.build,ends:[o("buildThin"),o("buildStrong")],onFocus:()=>d?.focusStudio("body"),onInput:a=>{d?.focusStudio("body"),e.build=a,ft(ke),it=!0}}),s("h3",{},o("belt")),Sa({items:fn.map(a=>({value:a,label:o(t[a]),color:ua[a]})),value:e.belt,onPick:a=>{d?.focusStudio("belt"),e.belt=a,ft(ke),it=!0,gt()}}),s("div",{className:"cz-actions"},n),s("p",{className:"muted"},o("fitNote")))}let ne=[],Gn=!1;const Un=e=>[e.text,e.why,e.check].flatMap(t=>t?[F(t)]:[]).join(" ");function Jn(){const e=y.technique(S);d.holds=c.pauses&&!Gn&&e?e.steps.filter(t=>t.frame<d.last).map(t=>({at:t.frame,seconds:t.why?Math.min(5,Un(t).length/26):Math.min(3,Math.max(1.4,F(t.text).length/20))})):[]}const Qe=d&&Ra(d,A,()=>Ke.cancel(),{label:I("Quiz","Quiz","اختبار"),has:Y.hasQuestion,open:e=>{Q("fund"),Y.askAbout(e),O()}}),xe=()=>{Ke.cancel(),Qe?.cancel()};function _n(e){if(bt){e.playing=!0;return}e.playing=!1,Ke.start(1050,()=>{e.playing=!0})}const oo=()=>{d&&(xe(),d.playing=!1,d.time=[...ne].reverse().find(e=>e<d.time-.001)??0)},io=()=>{d&&(xe(),d.playing=!1,d.time=ne.find(e=>e>d.time+.001)??d.last)};addEventListener("keydown",e=>{const t=e.target,n=t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable;if(V.isHeroVisible())return;if(e.key==="/"&&!n){e.preventDefault(),Q("sidebar"),ut(),O(),setTimeout(()=>Ne.search.focus(),40);return}if(n||A.play.hidden||document.body.classList.contains("studio")||me.isOpen()||V.isAboutOpen()||e.key===" "&&t.closest("button, a, summary, video"))return;e.key===" "&&(e.preventDefault(),A.play.click());const a=document.documentElement.dir==="rtl"?"ArrowLeft":"ArrowRight";(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.key===a?io:oo)()});let st=[];function sn(){_t.clear(),d&&!A.play.hidden&&(Kn(d),Ye())}function Kn(e){st=e.thumbnails(y.technique(S)?.steps.map(r=>r.image??r.frame)??ne),A.setSteps(ne,st,e.last);const t=y.technique(S)?.steps;A.thumbs.querySelectorAll("button").forEach((r,l)=>{const p=t?F(t[l].text):ze(S);Qe.labelThumb(r,l,`${l+1}. ${p}`)});const n=y.technique(S)?.source.sequence||S.type==="t"&&M.transitions[S.i].fps?Y.getNextTechnique(S.i):null;if(n){const r=()=>{};A.setNext({href:`#${ae(n.ref)}`,label:o("nextShort"),title:ze(n.ref),onMore:r,onClick:r});return}const a=S.type==="p"?S.i:y.ends(S).to,i=(a===null?[]:y.outgoing[a]).filter(r=>pt||!Be(y.name(r)));i.sort((r,l)=>+!!y.technique(l)-+!!y.technique(r)),A.setNext(i.length?{href:`#${ae(i[0])}`,label:o("nextShort"),title:ze(i[0]),more:i.length>1?o("moreMoves",{n:String(i.length-1)}):void 0,onMore:()=>{Q("sidebar"),ut(),O()},onClick:()=>{Ue=!0}}:null)}let S={type:"p",i:0},Ue=!1,je=new Set;const mt=e=>e.type==="t"?M.transitions[e.i].kind:null,kt=e=>e===null||ue(M.positions[e].name)?o("unlinked"):te(M.positions[e].name);function so(e){const t=y.name(e).trim(),n=y.ends(e),a=n.from!==null&&!ue(M.positions[n.from].name)?M.positions[n.from].name:"",i=n.to!==null&&!ue(M.positions[n.to].name)?M.positions[n.to].name:"";return ue(t)?a&&i?`${a} → ${i}`:a||i||o("transition"):/^(tap|finish)$/i.test(t)&&a?`${a}: ${t}`:t}function ze(e){const t=y.technique(e);return t?F(t.names):e.type==="p"?ue(y.name(e))?`${o("position")} ${e.i} (${I("ohne Namen","unnamed","بلا اسم")})`:te(y.name(e)):e.reversed&&M.techniques[e.i]?`${F(M.techniques[e.i].names)} (${o("reversed")})`:te(so(e))}function Je(e){const t=y.ends(e),n=`${o("transition")} · ${o("fromTo",{a:kt(t.from),b:kt(t.to)})}`;return e.reversed?`${n} (${o("reversed")})`:n}const ro=e=>e?.steps.flatMap(({frame:t,view:n})=>n?[{at:t,from:n.from,near:n.near&&{...n.near,player:n.near.player==="red"?0:1}}]:[]);function mn(e){const t=Ue;Ue=!1,S=e,je=new Set;const n=mt(e),a=y.technique(e),i=e.type==="p"?o("stillAt"):Je(e),r=ze(e);if(A.play.hidden=!1,A.element.hidden=!1,A.play.disabled=e.type==="p",d){Ge.hide(),d.loop=c.loop&&!be.length;const u=e.type==="t"?M.transitions[e.i]:null;d.show({poses:y.poses(e),substeps:y.substeps(e),corrected:!!(u?.sequence||u?.corrected),unhurried:u?.corrected,fps:u?.fps,bones:u?.bones,shots:ro(a),watch:a?.watch&&{...a.watch,player:a.watch.player==="red"?0:1},kind:n,chain:t}),xe();const h=Array.from({length:d.last+1},(b,x)=>x);ne=a?a.steps.map(b=>b.frame):h,Qe.reset(e.i,a?ne:[]),bt&&!t&&(d.playing=!1),Gn=t||be.length>0,Jn(),Kn(d),V.isHeroVisible()?d.playing=!1:!t&&d.last>0&&c.oss&&Xe.hidden&&!bt&&_n(d)}else ne=a?a.steps.map(u=>u.frame):[],Ge.showNoWebGL({transitionIndex:e.type==="t"?e.i:null,title:r,endsText:i});const l=a?y.mover(e):null,p=l===null?null:d?.swapped?1-l:l;_e.set({kind:n?dt(n):"",title:r,ends:i,you:p===null?null:{color:St[p],text:o("you",{who:o(p===0?"red":"blue")})},warning:a&&!ln(a)?`⚠ ${o("coach.unreviewed")}`:""}),document.title=`${r} · ${X}`,Se.canvas.setAttribute("aria-label",`3D: ${r}. ${i}`),Ye(),pe?.panelOpen||(document.body.classList.remove("open"),O())}if(d){const e=d;e.onFrame=t=>{if(A.play.hidden)return;A.setTime(t.time,e.playing,{play:o("play"),pause:o("pause")});const n=Math.max(0,ne.findLastIndex(x=>x<=t.time+.001));if(S.type==="t"){const x=t.ended&&e.loop?ne.length-1:n;x===0&&e.playing&&je.size===ne.length&&je.clear(),je.has(x)||(je.add(x),je.size===ne.length&&Y.markSeen(S.i))}if(be.length&&t.ended){On(be.shift());return}const a=document.querySelector("#now-pic");a&&st[n]&&a.src!==st[n]&&(a.src=st[n]);const i=y.technique(S),r=e.gripShot?t.time:e.repeatUntil??t.time,l=i?[...i.steps].reverse().find(x=>x.frame<=r+.001):void 0,p=l&&i?i.steps.indexOf(l):n,u=Qe.update(p,l?`${p+1}. ${F(l.text)}`:ze(S),l?.why&&F(l.why),l?.check&&F(l.check));Gt=u,A.setCaption(u)&&(document.querySelectorAll("ol.steps li").forEach((x,T)=>x.classList.toggle("now-step",i?.steps[T]===l)),c.voice&&!V.isHeroVisible()&&kn(l&&u!==o("recallPrompt")?Un(l):u,re()));const h=mt(S);h&&t.reading?A.setRisk(i?.risk?F(i.risk):ca(h),t.reading.danger):A.setRisk(null,!1);const b=!!(h&&t.reading&&t.reading.value>.05&&t.joint);xt.set(b?t.joint:null,t.impact>.2,b&&c.degrees?da(h,t.reading.measure):null),Se.stage.style.setProperty("--impact",t.impact.toFixed(3)),t.impactStart&&t.joint&&xt.pulse(Se.stage,t.joint)}}const _t=new Map;function lo(e,t){const n=ae(t);let a=_t.get(n);if(!a){const i=y.poses(t),r=t.type==="t"&&/^(tap|finish)$/i.test(y.name(t).trim()),l=i[r&&!t.reversed?0:i.length-1];a=e.snapshot(l,mt(t)),_t.set(n,a)}return a}const Xn=new IntersectionObserver(e=>{for(const t of e){if(!t.isIntersecting)continue;const n=t.target,a=gn(n.dataset.snap);a&&(n.src=lo(d,a)),Xn.unobserve(n)}},{root:Ne.body,rootMargin:"200px"});function co(e){if(!d){const n=e.type==="t"?It[e.i]:void 0;if(n?.image)return s("img",{alt:"",draggable:!1,src:n.image});const a=s("span",{},"·");return a.style.cssText="display:grid;place-items:center;width:100%;height:100%;color:var(--atlas-muted);font-size:18px;",a}const t=s("img",{alt:"",draggable:!1,"data-snap":ae(e)});return Xn.observe(t),t}function We(e,t){const n=mt(e),a=y.technique(e),i=e.type==="p"?M.positions[e.i].name:M.transitions[e.i].name,r=e.type==="t"&&ue(i)?"":i,l=ze(e),p=a&&r&&r.toLowerCase()!==l.toLowerCase()?[te(r),t.sub].filter(Boolean).join(" · "):t.sub,u=n?dt(n):a?.defensive?o("kind.defense"):null;return va({href:`#${ae(e)}`,title:l,picture:co(e),kind:u,sub:p,chain:t.chain,here:ae(e)===ae(S),onClick:t.chain?()=>{Ue=!0}:void 0})}function po(){const e=mt(S),t=y.mover(S),n=t===null?null:d?.swapped?1-t:t,a=y.technique(S),i=e?dt(e):a?.defensive?o("kind.defense"):null,r=S.type==="p"?M.positions[S.i].name:M.transitions[S.i].name,l=S.type==="t"&&ue(r)?"":r,p=ze(S),u=S.type==="p"?o("stillAt"):Je(S),h=a&&l&&l.toLowerCase()!==p.toLowerCase()?`${te(l)} · ${u}`:u;return Aa({kind:i,title:p,what:h,mover:n===null?void 0:{color:St[n],text:o("mover",{who:n===0?o("red"):o("blue")})},steps:a?.steps.map(b=>({text:F(b.text),more:[[o("why"),b.why],[o("check"),b.check]].flatMap(([x,T])=>T?[[x,F(T)]]:[]),onClick:()=>{d&&(xe(),d.time=b.frame,d.playing=!1)}})),notes:a?.note?[F(a.note)]:[]})}function uo(){const e=S.type==="p"?S.i:y.ends(S).to,t=(e===null?[]:y.outgoing[e]).filter(n=>pt||!Be(y.name(n)));return t.sort((n,a)=>+!!y.technique(a)-+!!y.technique(n)),t.length?[fe(o("next")),He(t.map(n=>We(n,{chain:!0,sub:o("fromTo",{a:kt(y.ends(n).from),b:kt(y.ends(n).to)})})),"rows moves"),s("p",{className:"muted"},o("nextHint"))]:[fe(o("next")),s("p",{className:"empty"},o("noNext"))]}const Qn=e=>({type:"t",i:e,reversed:!1}),rn=Object.keys(M.techniques).map(e=>Qn(+e)),mo=M.transitions.flatMap((e,t)=>e.kind&&/tap|finish|submit/i.test(e.name)&&(pt||!Be(e.name))?[Qn(t)]:[]),ho=M.positions.map((e,t)=>({type:"p",i:t})).filter(e=>pt||!(Be(y.name(e))||ue(y.name(e)))).sort((e,t)=>y.name(e).localeCompare(y.name(t))),jt={techniques:{label:o("tabTechniques"),hint:o("hintTechniques"),refs:rn},submissions:{label:o("tabSubmissions"),hint:o("hintSubmissions"),refs:mo},positions:{label:o("tabPositions"),hint:o("hintPositions"),refs:ho}};let Ht="techniques";function fo(){const{hint:e,refs:t}=jt[Ht];return[fe(o("explore")),xn({items:Object.keys(jt).map(n=>({value:n,label:jt[n].label})),value:Ht,onPick:n=>{Ht=n,Ye()}}),s("p",{className:"muted tab-hint"},e),He(t.map(n=>We(n,{sub:n.type==="t"?Je(n):void 0})))]}function go(){const e=S.type==="p"?M.positions[S.i]:M.transitions[S.i],t=s("div",{className:"chips"},...e.tags.map(i=>{const r=s("button",{type:"button"},i.replaceAll("_"," "));return r.onclick=()=>{Kt.value=i.replaceAll("_"," "),Ye()},r})),n=s("div",{className:"refs"},...e.refs.map(i=>{const r=/https?:\/\/\S+/.exec(i)?.[0],l=i.replace(/\s*@?\s*https?:\/\/\S+/,"").trim();return s("p",{},r?s("a",{href:r,target:"_blank",rel:"noopener"},l||r):l)})),a=S.type==="p"?y.incoming[S.i]:[];return s("details",{className:"more"},s("summary",{},o("details")),e.description.length?s("p",{className:"muted"},e.description.join(" ")):null,e.tags.length?t:null,e.refs.length?n:null,a.length?fe(o("into")):null,a.length?He(a.map(i=>We(i,{sub:Je(i)}))):null,s("p",{className:"muted"},o("source",{n:String(e.line)})))}function ln(e){return e.status==="geprüft"||e.reviewed}function bo(){const e=y.technique(S);if(!e)return null;const t=s("div",{});t.style.cssText="display:flex;flex-direction:column;gap:6px;margin:8px 0 10px;";const n=s("div",{});if(n.style.cssText="display:flex;flex-wrap:wrap;gap:6px;align-items:center;",e.belt){const p=s("span",{className:"atlas-pill active"},o(`coach.belt.${e.belt}`));n.append(p)}if(e.giMode?.length){const p=e.giMode.map(h=>h==="gi"?o("coach.gi"):o("coach.nogi")).join(" / "),u=s("span",{className:"atlas-pill"},p);n.append(u)}const a=ln(e),i=s("span",{className:`atlas-status-badge${a?" is-reviewed":""}`,title:a?`${e.geprueftVon??""} ${e.datum??""}`.trim():o("coach.statusDraftHint")},a?`✓ ${o("coach.statusReviewed")}`:o("coach.statusDraft"));if(n.append(i),t.append(n),e.variantNote){const p=s("div",{className:"atlas-badge-warn"},F(e.variantNote));t.append(p)}if(e.perspective?.bottom||e.perspective?.top||e.prerequisites?.length||e.grip||e.timing||e.pressure){const p=s("details",{className:"atlas-accordion"});p.append(s("summary",{},o("coach.accDetails")));const u=s("div",{className:"atlas-accordion-body"});if(e.perspective?.bottom){const h=s("div",{});h.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.bottom")}: `}),document.createTextNode(F(e.perspective.bottom))),u.append(h)}if(e.perspective?.top){const h=s("div",{});h.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.top")}: `}),document.createTextNode(F(e.perspective.top))),u.append(h)}if(e.prerequisites?.length){const h=s("div",{style:"font-weight:700;font-size:11px;text-transform:uppercase;color:var(--atlas-accent-ok);margin-top:4px;"},o("coach.prerequisites"));u.append(h);const b=s("ul",{style:"margin:0;padding-inline-start:16px;display:flex;flex-direction:column;gap:3px;"});for(const x of e.prerequisites)b.append(s("li",{},F(x)));u.append(b)}if(e.grip){const h=s("div",{});h.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.grip")}: `}),document.createTextNode(F(e.grip))),u.append(h)}if(e.timing){const h=s("div",{});h.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.timing")}: `}),document.createTextNode(F(e.timing))),u.append(h)}if(e.pressure){const h=s("div",{});h.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.pressure")}: `}),document.createTextNode(F(e.pressure))),u.append(h)}p.append(u),t.append(p)}const r=s("details",{className:"atlas-accordion"});if(r.append(s("summary",{},o("coach.accBiomechanics")),s("div",{className:"atlas-accordion-body",style:"color:var(--atlas-muted);"},o("coach.bioNote"))),t.append(r),e.rules){const p=s("details",{className:"atlas-accordion"});p.append(s("summary",{},o("coach.accRules")));const u=s("div",{className:"atlas-accordion-body"}),h=e.rules.whiteBeltGi?`✓ ${o("coach.gi")}`:`✗ ${o("coach.gi")}`,b=e.rules.whiteBeltNoGi?`✓ ${o("coach.nogi")}`:`✗ ${o("coach.nogi")}`,x=s("div",{style:"display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;"});x.append(Object.assign(document.createElement("strong"),{textContent:`${o("coach.rulesCheck")}: ${h} · ${b}`}),s("span",{style:"font-size:10.5px;color:var(--atlas-muted);"},e.rules.asOf||o("coach.rulesRef"))),u.append(x,s("div",{},F(e.rules.note))),p.append(u),t.append(p)}const l=Y.getNextTechnique(S.i);if(l){const p=ct(re()),u=s("button",{type:"button",className:"atlas-btn-primary",style:"width:100%;min-height:42px;margin-top:4px;font-size:12.5px;"},o("course.nextWith",{title:l.title[p]}));u.onclick=()=>{be=[],location.hash=`#${ae(l.ref)}`},t.append(u)}return t}const Kt=Ne.search,xo=["Würger","Armbar","Hip Bump","Side Control"];function Ye(){const e=Ne.body,t=Kt.value.trim();if(t){const n=pa(y,t,{lang:re(),includeWip:pt,limitPerGroup:30,kindLabel:r=>dt(r)});if(!(n.course.length+n.moves.length+n.positions.length)){const r=s("div",{className:"chips",style:"margin-top:8px;gap:6px;"},s("span",{className:"muted",style:"align-self:center;"},o("search.tryChips")),...xo.map(l=>{const p=s("button",{type:"button",className:"atlas-pill"},l);return p.onclick=()=>{Kt.value=l,Ye()},p}));e.replaceChildren(fe(o("results")),s("p",{className:"empty"},o("noResults")),r);return}const i=[];n.course.length&&i.push(fe(o("search.groupCourse")),He(n.course.map(r=>We(r,{sub:Je(r)})))),n.moves.length&&i.push(fe(o("search.groupMoves")),He(n.moves.map(r=>We(r,{sub:Je(r)})))),n.positions.length&&i.push(fe(o("search.groupPositions")),He(n.positions.map(r=>We(r,{})))),e.replaceChildren(...i)}else{const n=bo();e.replaceChildren(fe(o("now")),po(),...n?[n]:[],...uo(),...fo(),go())}}function Et(){location.hash!==at&&(be=[]),at="";const e=location.hash.slice(1);if(!e){if(pe?.ref){const i=pe.ref;pe={panelOpen:pe.panelOpen,time:pe.time},location.hash=`#${i}`;return}(Ee.get("landing")==="1"||!Ln)&&V.showHero(),mn(rn[0]??{type:"p",i:0});return}V.hideHero();const t=gn(e);if(!(t&&(t.type==="p"?t.i>=0&&t.i<M.positions.length:t.i>=0&&t.i<M.transitions.length))){const i=o("invalidLink");_e.set({kind:"",title:i,ends:location.hash}),document.title=`${i} · ${X}`,Ge.showInvalid(location.hash),xe(),wn(),Ue=!1,d&&(d.playing=!1),A.element.hidden=!0,xt.set(null,!1,null),A.setSteps([],[],0),A.setNext(null),A.play.hidden=!0;return}const a=pe;mn(t),pe=null,d&&a?.time&&(d.time=a.time),a?.panelOpen&&(document.body.classList.add("open"),O())}addEventListener("hashchange",Et);new ResizeObserver(()=>{if(vt.place(),!d)return;const e=window.innerHeight,t=window.innerWidth<861?_e.element.getBoundingClientRect().bottom:56;d.covered={top:t/e,bottom:1-A.element.getBoundingClientRect().top/e}}).observe(A.element);Wn();Et();en&&!c.helpSeen&&!vt.isDismissed()&&vt.show();d?.showSticks(Ee.get("debug")==="1");d&&Ee.get("debug")==="1"&&Object.assign(window,{viewer:d});const Dt=Ee.get("frame");d&&Dt!==null&&Number.isFinite(Number(Dt))&&(xe(),d.time=Math.max(0,Math.min(Number(Dt),d.last)),d.playing=!1);

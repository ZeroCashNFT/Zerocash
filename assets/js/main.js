/* Zerocash ($ZEC) — main script
   Extracted from the original single-file index-live.html (inline <script> block).
   Behaviour is unchanged, except the audit fixes noted in README.md.
   NOTE: the WebP images (LOGO, NFT[], IMG) live as separate files in
   assets/img/ (logo.webp, nft-01.webp ... nft-14.webp, hero.webp) and are
   referenced by path — they were extracted from the original base64 data
   URIs byte-for-byte, so the artwork is identical.
   Project values (supply, fees, mint status, contract address) come from
   assets/js/config.js (window.ZEROCASH_CONFIG), loaded before this file. */

const LOGO="assets/img/logo.webp";document.querySelectorAll(".lg").forEach(i=>i.src=LOGO);
const NFT=["assets/img/nft-01.webp", "assets/img/nft-02.webp", "assets/img/nft-03.webp", "assets/img/nft-04.webp", "assets/img/nft-05.webp", "assets/img/nft-06.webp", "assets/img/nft-07.webp", "assets/img/nft-08.webp", "assets/img/nft-09.webp", "assets/img/nft-10.webp", "assets/img/nft-11.webp", "assets/img/nft-12.webp", "assets/img/nft-13.webp", "assets/img/nft-14.webp"];document.getElementById("st").innerHTML=[...NFT,...NFT].map((u,i)=>`<img src="${u}" alt="ZeroCash character artwork #${i%NFT.length+1}" width="340" height="340" loading="lazy" decoding="async">`).join("");
const IMG="assets/img/hero.webp";document.querySelectorAll(".ch").forEach(i=>i.src=IMG);
const t="BUY $ZEC, MINT, ENJOY THE REWARD, AND REPEAT ✦ ";document.getElementById("tk").textContent=t.repeat(8);
const _mintCfg=(window.ZEROCASH_CONFIG&&window.ZEROCASH_CONFIG.mint)||{};
const _nftCfg=(window.ZEROCASH_CONFIG&&window.ZEROCASH_CONFIG.nft)||{};
const MINT={url:_mintCfg.url||"",price:_mintCfg.price!=null?_mintCfg.price:null,currency:_mintCfg.currency||"",supply:_nftCfg.supply||2222,minted:_mintCfg.minted||0,max:_nftCfg.maxPerWallet||5,start:_mintCfg.start||null};
(()=>{const $=i=>document.getElementById(i),f=x=>x.toLocaleString("en-US");let q=1,k=0;
const pv=$("pv");pv.src=NFT[0];setInterval(()=>{k=(k+1)%NFT.length;pv.src=NFT[k]},1800);
$("m-sup").textContent=f(MINT.supply);$("m-price").textContent=MINT.price==null?"TBA":MINT.price+" "+MINT.currency;$("m-max").textContent=MINT.max||"TBA";
$("m-bar").style.width=MINT.minted/MINT.supply*100+"%";$("m-count").textContent=f(MINT.minted)+" / "+f(MINT.supply)+" minted";
$("m-stat").textContent=MINT.url?"Live":"COMING SOON";
const mb=$("mb");
const qMinus=$("q-"),qPlus=$("q+");if(!MINT.url){qMinus.disabled=true;qPlus.disabled=true;}
function upd(){$("q").textContent=q;if(MINT.url){mb.disabled=false;mb.classList.remove("off");mb.textContent="Mint "+q+(MINT.price!=null?" · "+(+(MINT.price*q).toFixed(4))+" "+MINT.currency:"")}}
mb.onclick=()=>{if(MINT.url)window.open(MINT.url,"_blank","noopener")};
$("q-").onclick=()=>{q=Math.max(1,q-1);upd()};$("q+").onclick=()=>{q=Math.min(MINT.max||10,q+1);upd()};
function tick(){if(!MINT.start)return;const d=new Date(MINT.start)-Date.now();if(d<=0){$("m-cd").textContent="Mint is open";return}
const s=Math.floor(d/1e3),p=x=>String(x).padStart(2,"0");$("m-cd").textContent=`Opens in ${Math.floor(s/86400)}d ${p(Math.floor(s%86400/3600))}h ${p(Math.floor(s%3600/60))}m ${p(s%60)}s`}
tick();setInterval(tick,1000);upd();})();
const HD=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#111" stroke-width="3"/>`;
const PR={
cash:()=>`<g transform="rotate(-18 50 140)"><rect x="22" y="112" width="44" height="26" rx="2" fill="#6fbf7b" stroke="#111" stroke-width="2.5"/><rect x="30" y="118" width="44" height="26" rx="2" fill="#86d391" stroke="#111" stroke-width="2.5"/><circle cx="52" cy="131" r="6" fill="none" stroke="#111" stroke-width="2"/></g>`+HD(50,152),
bar:()=>`<path d="M138 148l8-20h38l8 20z" fill="#f5bd3f" stroke="#111" stroke-width="3"/><path d="M152 136h26" stroke="#111" stroke-width="2"/>`+HD(160,152),
coffee:()=>`<path d="M140 136h30l-4 28h-22z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M170 142q12 4 0 14" fill="none" stroke="#111" stroke-width="3"/><path d="M148 128q-4-8 0-14M160 128q-4-8 0-14" stroke="#aaa" stroke-width="3" fill="none"/>`+HD(155,150),
trophy:()=>`<path d="M138 118h34v14q0 18-17 18t-17-18z" fill="#f5bd3f" stroke="#111" stroke-width="3"/><rect x="150" y="150" width="10" height="10" fill="#c99a2e" stroke="#111" stroke-width="2"/><rect x="142" y="160" width="26" height="8" rx="2" fill="#111"/>`+HD(155,156),
laptop:()=>`<rect x="58" y="150" width="84" height="46" rx="4" fill="#2b2b2b" stroke="#111" stroke-width="3"/><text x="100" y="180" text-anchor="middle" font-size="16" font-weight="800" fill="#f5bd3f" font-family="sans-serif">$ZEC</text>`+HD(52,178)+HD(148,178),
bag:()=>`<path d="M140 136l7-10h16l7 10q18 14 8 34h-48q-10-20 10-34z" fill="#c99a2e" stroke="#111" stroke-width="3"/><text x="155" y="160" text-anchor="middle" font-size="20" font-weight="800" fill="#111" font-family="sans-serif">$</text>`+HD(138,158),
thumb:()=>`<rect x="152" y="128" width="9" height="18" rx="4" fill="#fff" stroke="#111" stroke-width="3"/>`+HD(158,152),
gem:()=>`<path d="M140 140l10-12h20l10 12-20 26z" fill="#7fd6f5" stroke="#111" stroke-width="3"/>`+HD(156,160),
phones:()=>`<path d="M54 80Q54 14 100 14Q146 14 146 80" fill="none" stroke="#111" stroke-width="7"/><rect x="47" y="70" width="14" height="30" rx="6" fill="#f5bd3f" stroke="#111" stroke-width="3"/><rect x="139" y="70" width="14" height="30" rx="6" fill="#f5bd3f" stroke="#111" stroke-width="3"/>`,
crown:()=>`<path d="M62 30l8-24 15 14 15-20 15 20 15-14 8 24z" fill="#f5bd3f" stroke="#111" stroke-width="3"/>`,
cap:()=>`<path d="M56 40Q60 4 100 4Q140 4 144 40z" fill="#c0392b" stroke="#111" stroke-width="3"/><path d="M128 38h42q0 9-42 9z" fill="#c0392b" stroke="#111" stroke-width="3"/>`,
hat:()=>`<path d="M76 30L100 2 124 30z" fill="#e0457b" stroke="#111" stroke-width="3"/><circle cx="100" cy="5" r="5" fill="#f5bd3f" stroke="#111" stroke-width="2"/>`,
cigar:()=>`<rect x="104" y="116" width="28" height="6" rx="3" fill="#6b3f1d" stroke="#111" stroke-width="2"/><path d="M136 112q-6-8 2-16" stroke="#bbb" stroke-width="3" fill="none"/>`,
zzz:()=>`<g font-family="sans-serif" font-weight="800" fill="#fff" stroke="#111" stroke-width="1"><text x="140" y="34" font-size="26">Z</text><text x="158" y="20" font-size="18">z</text></g>`,
rocket:()=>`<g transform="rotate(35 150 50)"><path d="M150 14q14 18 8 48h-16q-6-30 8-48z" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="150" cy="40" r="5" fill="#7fd6f5" stroke="#111" stroke-width="2"/><path d="M142 56l-8 10 8-2zM158 56l8 10-8-2z" fill="#e0457b" stroke="#111" stroke-width="2"/><path d="M146 64q4 16 8 0z" fill="#f5bd3f" stroke="#111" stroke-width="2"/></g>`};
const DC={
coins:()=>[[20,30],[172,24],[26,104],[178,100],[100,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#f5bd3f" stroke="#111" stroke-width="2.5"/><path d="M${x-4} ${y}h8" stroke="#111" stroke-width="2"/>`).join(""),
stars:()=>[[20,20],[60,40],[170,30],[184,90],[16,90],[120,12],[40,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join(""),
city:()=>`<g fill="rgba(0,0,0,.35)">${[[8,110,26],[36,90,24],[62,120,20],[130,100,26],[158,80,22],[182,118,18]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="100"/>`).join("")}</g><g fill="#f5bd3f">${[[16,122],[44,104],[140,114],[166,96]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4"/>`).join("")}</g>`,
rays:()=>`<g stroke="rgba(255,255,255,.4)" stroke-width="12">${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<line x1="100" y1="100" x2="${100+200*Math.cos(a)}" y2="${100+200*Math.sin(a)}"/>`}).join("")}</g>`,
confetti:()=>[[20,24],[56,12],[150,16],[184,40],[14,80],[186,96],[40,50],[166,66]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="9" height="5" fill="${["#e0457b","#7fd6f5","#f5bd3f","#6fbf7b"][i%4]}" transform="rotate(${i*40} ${x} ${y})"/>`).join("")};
function sc(o){const h=o.h||["#161616","#fff"],M={smile:"M82 118Q100 128 118 118",smirk:"M84 122Q104 127 118 114",flat:"M88 122h24",open:""}[o.m||"smile"];
return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="${o.bg}"/>${DC[o.d]?DC[o.d]():""}
<path d="M22 200Q26 138 100 138Q174 138 178 200Z" fill="${h[0]}" stroke="#111" stroke-width="3"/><path d="M78 140Q100 168 122 140" fill="none" stroke="#111" stroke-width="3"/>
${o.ch===0?`<text x="100" y="190" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="18" fill="${h[1]}">0</text>`:`<path d="M70 146Q100 186 130 146" fill="none" stroke="#f5bd3f" stroke-width="4"/><circle cx="100" cy="171" r="6" fill="#f5bd3f"/>`}
<rect x="55" y="22" width="90" height="120" rx="45" fill="#f6f6f6" stroke="#111" stroke-width="4"/><ellipse cx="100" cy="84" rx="14" ry="32" fill="#111"/><ellipse cx="100" cy="84" rx="6" ry="23" fill="#f6f6f6"/>
<g fill="${o.sh||"#111"}" stroke="#111" stroke-width="2"><rect x="58" y="66" width="38" height="20"/><rect x="104" y="66" width="38" height="20"/><rect x="94" y="68" width="12" height="6"/></g><g fill="#fff"><rect x="63" y="70" width="6" height="4"/><rect x="109" y="70" width="6" height="4"/></g>
${M?`<path d="${M}" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>`:`<ellipse cx="100" cy="122" rx="8" ry="6" fill="#111"/>`}
${(o.p||[]).map(k=>PR[k]()).join("")}</svg>`}
const G=[
{t:"Cash Flex",bg:"#fff4d6",d:"coins",p:["cash"],m:"smirk"},
{t:"Gold Bar",bg:"#1f2f4d",d:"city",p:["bar"]},
{t:"Boss Mode",bg:"#f5bd3f",d:"rays",p:["crown","cigar"],m:"smirk"},
{t:"Morning Brew",bg:"#d6e6d3",p:["coffee"],h:["#3f5d46","#fff"]},
{t:"To The Moon",bg:"#14213d",d:"stars",p:["rocket","thumb"],m:"open"},
{t:"Studio Chill",bg:"#e8d5d5",p:["phones"],h:["#8a2b2b","#fff"]},
{t:"HODL Cap",bg:"#d9e4ea",p:["cap","gem"],h:["#1f2f4d","#fff"],sh:"#f5bd3f"},
{t:"Champion",bg:"#fff4d6",d:"confetti",p:["trophy"],m:"open"},
{t:"Night Shift",bg:"#0f0f14",d:"city",p:["laptop"],h:["#f5bd3f","#161616"],ch:0,sh:"#c0392b"},
{t:"Nap Time",bg:"#3f5d46",d:"stars",p:["zzz"],m:"flat"},
{t:"Party ZeroCash",bg:"#e8d5d5",d:"confetti",p:["hat","thumb"],m:"open"},
{t:"Rich Vibes",bg:"#fff4d6",d:"coins",p:["bag"],h:["#1f2f4d","#fff"],sh:"#2c6fbb"}];
document.getElementById("gal").innerHTML=G.map(o=>`<figure class="gc"><div role="img" aria-label="ZeroCash NFT artwork — ${o.t}">${sc(o)}</div><figcaption class="f">${o.t}</figcaption></figure>`).join("");
document.querySelectorAll("[data-s]").forEach(e=>e.innerHTML=sc(G[+e.dataset.s]));
(()=>{const cpBtn=document.getElementById("cp"),ca=(window.ZEROCASH_CONFIG&&window.ZEROCASH_CONFIG.token&&window.ZEROCASH_CONFIG.token.contractAddress)||"";if(!cpBtn)return;if(!ca){cpBtn.disabled=true;cpBtn.classList.add("off");cpBtn.setAttribute("aria-disabled","true");return}cpBtn.onclick=async e=>{try{await navigator.clipboard.writeText(ca)}catch(_){}e.target.textContent="Copied!";setTimeout(()=>e.target.textContent="Copy",1200)};})();

(()=>{const q=x=>[...document.querySelectorAll(x)],rm=matchMedia("(prefers-reduced-motion:reduce)").matches,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const prog=document.getElementById("prog"),word=document.querySelector(".word"),tick=document.querySelector(".tick"),strip=document.querySelector(".strip"),mq=[document.getElementById("tk"),document.getElementById("st")];
const P=[[".star.a",-.14,0],[".star.b",.2,0],[".stage img",.08,.004],[".hero h1",.06,0],[".hero p",.04,0],[".pv",-.05,.004],[".army .two-fig",-.05,.003]].map(([s,sp,r])=>[q(s),sp,r]),G=q(".gc"),ST=q(".star");
function par(e,sp,rot,vh){const r=e.getBoundingClientRect();if(r.bottom<-250||r.top>vh+250)return;const off=r.top+r.height/2-(e._t||0)-vh/2;e._t=-off*sp;e.style.translate="0 "+e._t+"px";if(rot)e.style.rotate=(off*rot)+"deg"}
let last=scrollY,v=0,run=false;
function frame(){const y=scrollY,vh=innerHeight,h=document.documentElement.scrollHeight-vh;v+=((y-last)-v)*.18;last=y;
prog.style.transform="scaleX("+(h>0?clamp(y/h,0,1):0)+")";
if(!rm){if(word){word.style.translate="0 "+Math.min(y*.3,260)+"px";word.style.scale=clamp(1-y/1800,.65,1);word.style.opacity=clamp(1-y/800,0,1)}
P.forEach(([els,sp,r])=>els.forEach(e=>par(e,sp,r,vh)));G.forEach((e,i)=>par(e,i%2?.06:-.035,0,vh));ST.forEach(e=>e.style.rotate=(y*.25)+"deg");
const sk=clamp(-v*.22,-7,7);[tick,strip].forEach(e=>e&&(e.style.transform=Math.abs(sk)>.05?"skewX("+sk+"deg)":""));
const rate=1+clamp(v*.1,-4,8);mq.forEach(e=>e&&e.getAnimations().forEach(a=>a.playbackRate=rate))}
if(Math.abs(v)>.03)requestAnimationFrame(frame);else{run=false;v=0}}
const go=()=>{if(!run){run=true;requestAnimationFrame(frame)}};addEventListener("scroll",go,{passive:true});addEventListener("resize",go);go();
if(rm)return;
if(word){const t=word.textContent;word.setAttribute("aria-label",t);word.innerHTML=[...t].map((c,i)=>`<span aria-hidden="true" style="--i:${i}">${c}</span>`).join("")}
const add=(els,cls,step)=>els.forEach((e,i)=>{e.classList.add("rv");if(cls)e.classList.add(cls);e.style.setProperty("--d",(step?step(i):i*.1)+"s")});
add(q(".hero > *:not(.word)"));add(q("#collection > *"));add(q(".strip"));
add(q("#gallery > span,#gallery > h2,#gallery > p"));add(q(".gc"),"",i=>(i%4)*.09);
add(q(".mint > .pv"),"l");add(q(".mint > div:not(.pv)"),"r");
add(q("#utility > span,#utility > h2,#utility > p"));add(q(".step"),"",i=>i*.12);add(q("#token > *"));add(q("#roadmap > span,#roadmap > h2,#roadmap > p"));add(q("#roadmap .step"),"",i=>i*.12);add(q(".army .two > div:not(.two-fig)"),"l");add(q(".army .two-fig"),"r");add(q("footer .wrap"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("in");io.unobserve(el);
setTimeout(()=>el.classList.remove("rv","in","l","r"),1600+parseFloat(el.style.getPropertyValue("--d"))*1000)}),{threshold:.1,rootMargin:"0px 0px -6% 0px"});
q(".rv").forEach(e=>io.observe(e))})();

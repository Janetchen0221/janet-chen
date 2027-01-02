/* Ink-wash landscape treatment; all life-event coordinates stay unchanged. */
const inkUi=document.createElement('style');
inkUi.textContent=`.life-scroll-card{background:#eee7d5!important;border-color:#b2a489!important;box-shadow:0 14px 55px #0004}.scroll-intro{background:linear-gradient(110deg,#f3eddd,#eae2cd)}.scroll-kicker{color:#77664d;letter-spacing:4px}.scroll-title{color:#33312b;font-family:'Songti SC','SimSun',Georgia,serif;letter-spacing:6px}.scroll-caption{color:#6e6a5f}.scroll-seal{color:#a44637;border:2px solid #a4463799;background:#f0e8d522}.scroll-viewport{background:#eae6d8;border-color:#897f6633;scrollbar-color:#8b7a59 #e6dfcc}.scroll-art svg{filter:none!important}.scroll-art::after{box-shadow:inset 9px 0 18px #6c645526,inset -9px 0 18px #6c645526}.scroll-story{background:#ece5d3;border-color:#9c907933}.scroll-story-age{color:#8f4034}.scroll-story-stage{color:#7b7768}.scroll-story-text{color:#403d36}.scroll-controls{background:#eee7d5}.scroll-controls button{background:#3d3a33;color:#f2ebd8}.scroll-controls button.secondary,.scroll-controls .extra-control{background:transparent;color:#4e4b42;border-color:#897f6655}.scroll-controls input{accent-color:#8e4236}.scroll-controls output{color:#716852}.scroll-footer{color:#777565}.scroll-edge{background:linear-gradient(90deg,transparent,#ece6d876,transparent);box-shadow:0 0 14px #887f4925}.scroll-scene.scene-current{filter:drop-shadow(0 0 7px #a8493766)}.is-immersive .scroll-intro,.is-immersive .scroll-controls{background:#eee7d5f8}.life-scroll-card.is-immersive{box-shadow:0 0 0 30px #1b1915dd}`;
document.head.append(inkUi);
function inkLandscape(horizon,H){
 const scale=horizon/452;let art=`<g class="ink-mountains" transform="scale(1,${scale})"><g filter="url(#inkWash)"><path d="M0 259Q90 155 164 206L248 128 344 210 438 145 554 246 663 177 790 254 898 202 1019 267 1143 186 1276 252 1384 167 1518 244 1647 191 1800 266V455H0Z" fill="#b6bbae" opacity=".5"/><path d="M0 298L66 235 139 259 225 161 284 234 346 188 421 280 535 244 644 303 756 259 891 326 1020 271 1135 312 1258 236 1380 279 1501 204 1626 279 1800 227V456H0Z" fill="#606b60" opacity=".52"/><path d="M0 241L70 217 132 144 187 222 241 191 309 273 365 241 451 346 565 372 661 420H0Z" fill="#29352e" opacity=".76"/><path d="M1105 408L1214 353 1288 252 1374 286 1449 132 1516 214 1569 190 1635 302 1700 214 1800 324V456H1105Z" fill="#303c34" opacity=".73"/><path d="M0 414Q228 369 419 405T850 411Q1040 355 1220 403T1600 407Q1700 382 1800 399V${H}H0Z" fill="#afb6a5" opacity=".22"/></g><path d="M275 364Q495 319 713 344T1090 350Q1382 321 1650 358" fill="none" stroke="#f4efdf" stroke-width="32" opacity=".64"/><path d="M0 416Q220 381 415 406T890 413Q1090 377 1312 407T1800 417" stroke="#ebe9dc" stroke-width="29" fill="none" opacity=".86"/><path d="M0 437Q218 391 423 427T900 432Q1290 398 1800 426" stroke="#7f8776" stroke-width="2" fill="none" opacity=".55"/>`;
 for(let i=0;i<18;i++){const x=35+i*17;art+=`<path d="M${x} ${260+i%4*7}q17-35 22-76m-17 48q18-21 29-41" fill="none" stroke="#dde0d0" opacity=".36" stroke-width="1.6"/>`;}
 for(let i=0;i<20;i++){const x=1270+i*23;art+=`<path d="M${x} ${336-i%4*16}q20-43 28-69m-21 38q14-21 31-37" fill="none" stroke="#dce0d2" opacity=".35" stroke-width="1.7"/>`;}
 for(let i=0;i<31;i++){const x=18+i*58,y=410+(i%3)*7,s=i%4===0?1.4:.75;art+=`<g transform="translate(${x},${y}) scale(${s})" stroke="#26362a" stroke-linecap="round" opacity=".85"><path d="M0 0V-41" stroke-width="2"/><path d="M0-38L-7-29M0-34L9-26M0-28L-12-20M0-23L15-15M0-18L-18-9" stroke-width="3.2"/></g>`;}
 art+='</g>';
 art+=`<circle cx="1520" cy="137" r="36" fill="#b56c56" opacity=".58"/><path d="M913 175q8-8 16 0q8-8 16 0M964 160q7-7 14 0q7-7 14 0" fill="none" stroke="#5c6558" stroke-width="2" opacity=".65"/><g transform="translate(1703,62)"><rect width="42" height="72" rx="2" fill="#a84937" opacity=".84"/><text x="21" y="28" text-anchor="middle" fill="#f0e8d7" font-family="SimSun,serif" font-size="19">人</text><text x="21" y="55" text-anchor="middle" fill="#f0e8d7" font-family="SimSun,serif" font-size="19">生</text></g>`;
 return art;
}
const colorToInk={
 '#122b3e':'#f5efdf','#485e69':'#e9e6d9','#a39578':'#d5d5c5',
 '#698a89':'#c5cbbc','#233c47':'#d8ddcb','#365b57':'#a8b1a0','#142d3c':'#dadbcd',
 '#efdfbb':'#40483d','#d0c5ac':'#787563','#f6ebd2':'#293328','#d1c4a7':'#737665','#eee0bd':'#4c5547',
 '#b9b8a3':'#7c7c6b','#e6d8b1':'#aaa98c','#d8bd85':'#6f7867','#ead7a4':'#354432',
 '#c6946e':'#8a8f79','#647b7d':'#c4c8b7','#bfa176':'#aaa88b','#f5dca1':'#ebe4c7',
 '#6c8b7a':'#69765f','#8d8091':'#959682','#506477':'#757f6b','#e9ddbd':'#e9e4d3','#bb785c':'#94765a',
 '#d9ba79':'#a69c76','#dfc797':'#b8ac87','#efe1c2':'#ebe7d7','#b7a17e':'#928c72',
 '#c7d7d5':'#bcc5b4','#7bafa9':'#7e947a','#729b88':'#60785c','#747977':'#a2ac95',
 '#be8a68':'#938d73','#e6cd9b':'#e8e1c8','#c2cbd0':'#c9cdbd','#768d9a':'#7e8974',
 '#a57c65':'#958d70','#d5af71':'#c3b98a','#8fa5b0':'#9ca78e','#d4b97d':'#c7b992',
 '#688c7a':'#60755a','#c5af7d':'#afa47b','#7b9a96':'#80937b','#152f3b':'#78806b','#d9c9a8':'#394732',
 '#d4af37':'#927845','#e06c9f':'#91626a','#6cb4a0':'#5a7961','#8b9dc3':'#617566','#c88bb8':'#88706c',
 '#62a6d6':'#627a83','#d89e62':'#92794d','#aa8ed0':'#83718b'
};
/* Unified inkification: every color becomes warm ink gray by luminance;
   only cinnabar reds survive; light tones snap to xuan paper. */
function inkify(hex){const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);if(r>110&&r-g>45&&r-b>55)return hex;const L=Math.round(.299*r+.587*g+.114*b);if(L>=236)return '#f2ecdc';const f=v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0');return '#'+f(L+7)+f(L+3)+f(L-9);}
const beforeInkSvg=buildScrollSvg;
buildScrollSvg=function(events,members,start){let svg=beforeInkSvg(events,members,start);const H=Number(svg.match(/viewBox="0 0 1800 ([\d.]+)"/)?.[1]||800),horizon=H-620-members.length*48+452;
 svg=svg.replace('</defs>','<filter id="inkWash" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" result="inkNoise"/><feDisplacementMap in="SourceGraphic" in2="inkNoise" scale="7" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".22"/></filter></defs>');
 svg=svg.replace(/<circle\b[^>]*r="(?:0\.9|1\.8)"[^>]*\/>/g,'');
 svg=svg.replace('<circle cx="1540" cy="130" r="65" fill="url(#scrollSun)"/>','');
 svg=svg.replace(/<g transform="scale\(1,[^)]+\)">[\s\S]*?<\/g>/,inkLandscape(horizon,H));
 svg=svg.replace(/#[0-9a-fA-F]{6}/g,c=>inkify(colorToInk[c.toLowerCase()]||c));
 svg=svg.replace('每一件大事，都是未来的一道风景','人生如山水，缓缓入画');
 return svg;
};
const beforeInkGenerate=genResult;
genResult=function(){beforeInkGenerate();const card=scrollCard();if(!card)return;card.classList.add('ink-life-scroll');const kicker=card.querySelector('.scroll-kicker');if(kicker)kicker.textContent='墨染流年 · INK & TIME';};

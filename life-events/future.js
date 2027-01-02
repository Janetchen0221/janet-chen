/* Family member lanes, future-only age axis, five core tags + user tags. */
const coreTags=[
 {name:'结婚',icon:'💍',cost:'中',need:'储蓄',duration:1},
 {name:'买房',icon:'🏠',cost:'大',need:'负债',duration:1},
 {name:'创业',icon:'🚀',cost:'中',need:'投资',duration:3},
 {name:'梦想',icon:'✨',cost:'中',need:'储蓄',duration:1},
 {name:'退休',icon:'🌅',cost:'大',need:'养老',until100:true},
 {name:'大学',icon:'🎓',cost:'大',need:'教育金',duration:4},
 {name:'旅行',icon:'✈️',cost:'中',need:'储蓄',duration:1},
 {name:'开店',icon:'🏪',cost:'中',need:'投资',duration:3},
 {name:'旅居',icon:'🌴',cost:'中',need:'储蓄',duration:3}
];
let customTags=Array.isArray(profile.customTags)?profile.customTags.filter(t=>t&&typeof t.name==='string').map(t=>({name:t.name.slice(0,24),icon:'🏷️',cost:'待定',need:'待规划',duration:Math.max(1,Math.min(100,parseInt(t.duration)||1))})):[];
coreTags.forEach(t=>{const d=Number(profile.tagDurations?.[t.name]);if(!t.until100&&Number.isInteger(d)&&d>0&&d<=100)t.duration=d;});
CATEGORIES.splice(0,CATEGORIES.length,{id:'events',name:'人生大事',icon:'🏷️',events:[]});
function syncTags(){CATEGORIES[0].events=[...coreTags,...customTags].map(t=>({...t,age:currentAge()??0}));profile.customTags=customTags;}
const futureStyle=document.createElement('style');futureStyle.textContent=`#catGrid{display:block}.cat-head{display:none}.ev-grid{padding:12px;gap:12px}.ev{font-size:14px;padding:12px 18px}.tl{min-width:0!important}.tl-lane .lane-label{font-size:13px!important}.custom-add{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}.custom-add input{min-width:180px;flex:1;padding:12px;background:var(--bg2);border:1px solid var(--border);border-radius:10px;color:var(--text)}.custom-add label,.custom-add span{font-size:13px}.empty-future{padding:28px;color:var(--text2)}.ev-dot{max-width:145px}.now-label{transform:none!important}.tl-ticks{overflow:visible}.tl-lane{min-height:58px}`;document.head.append(futureStyle);
renderCategories=function(){syncTags();$('catGrid').innerHTML=`<div class="cat"><div class="ev-grid">${CATEGORIES[0].events.map(t=>`<div class="ev" data-name="${esc(t.name)}" onclick="selectEvent('events',this.dataset.name)">${t.icon} ${esc(t.name)}<span class="years-badge">${t.until100?'至100岁':t.duration+'年'}</span></div>`).join('')}</div></div>`;};
function addCustomTag(){const input=$('customLabel');const name=input.value.trim();if(!name){$('customStatus').textContent='请先填写标签名称。';return;}if([...coreTags,...customTags].some(t=>t.name===name)){$('customStatus').textContent='已有同名标签，请直接拖入表格。';return;}const duration=Number($('customYears').value);if(!Number.isInteger(duration)||duration<1||duration>100){$('customStatus').textContent='年期请输入1–100之间的整数。';return;}customTags.push({name,icon:'🏷️',cost:'待定',need:'待规划',duration});syncTags();save();renderCategories();input.value='';$('customStatus').textContent=`已添加「${name}」，可以长按拖入任一成员行。`;}
$('customLabel').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addCustomTag();}});
function eventSpec(p){return {...(coreTags.find(t=>t.name===p.name)||customTags.find(t=>t.name===p.name)||{}),...p};}
function eventEnd(p){const s=eventSpec(p);return s.until100?100:Math.min(100,p.age+Math.max(1,Number(s.duration)||1));}
function rangeText(p){const s=eventSpec(p);return s.until100?`${p.age}岁起至100岁`:`${p.age}岁起 · ${Math.max(1,Number(s.duration)||1)}年${eventEnd(p)<p.age+(Number(s.duration)||1)?'（超过100岁的部分不显示）':''}`;}
function shownMembers(){if(!Array.isArray(profile.rowIds))return MEMBERS;return profile.rowIds.map(id=>MEMBERS.find(m=>m.id===id)).filter(Boolean);}
function futurePlaced(){const start=currentAge();const ids=shownMembers().map(m=>m.id);return start===null?[]:placed.filter(p=>(eventEnd(p)>start||p.age===start)&&p.age<=100&&ids.includes(p.memberId));}
getWarnAges=function(){const map={};futurePlaced().forEach(p=>{for(let a=Math.max(currentAge(),p.age);a<eventEnd(p);a++)map[a]=(map[a]||0)+1;});return Object.keys(map).filter(a=>map[a]>=3).map(a=>({age:+a,count:map[a]}));};
renderTimeline=function(){
 const start=currentAge();const tl=$('tl');if(start===null){tl.innerHTML='<div class="empty-future">请先填写你的当前年龄，时间轴会从这一岁开始展示未来。</div>';return;}
 const width=G+(101-start)*W;const x=a=>G+(a-start)*W;let html=`<div class="tl-ticks" style="width:${width}px">`;
 for(let a=start;a<=100;a++){if(a===start||a%5===0)html+=`<div class="tl-tick major" style="left:${x(a)}px">${a}岁</div>`;}
 html+='</div><div class="tl-bands" style="width:'+width+'px">';
 BANDS.forEach(b=>{const s=Math.max(start,b.s),end=Math.min(101,b.e);if(end>s)html+=`<div class="tl-band" style="left:${x(s)}px;width:${(end-s)*W}px;background:${b.color}">${b.name}</div>`;});html+='</div>';
 const shown=futurePlaced();const rowIndex={};const visibleMembers=shownMembers();const rowCounts=visibleMembers.map(m=>{const ends=[];shown.filter(p=>p.memberId===m.id).sort((a,b)=>a.age-b.age).forEach(p=>{const s=Math.max(start,p.age);let r=ends.findIndex(end=>end<=s);if(r<0)r=ends.length;ends[r]=Math.max(eventEnd(p),s+8);rowIndex[p.id]=r;});return ends.length;});const laneHeights=rowCounts.map(n=>Math.max(58,n*36+10));
 const tops=[];let top=56;visibleMembers.forEach((m,i)=>{tops.push(top);top+=laneHeights[i];html+=`<div class="tl-lane" data-member="${m.id}" data-ci="${i}" style="width:${width}px;height:${laneHeights[i]}px" onclick="onLaneClick(event,${i})"><div class="lane-label" style="color:${m.color}">${esc(m.name)}<button class="row-remove" type="button" data-remove-member="${esc(m.id)}" aria-label="移出${esc(m.name)}">×</button></div></div>`;});
 shown.forEach(p=>{const i=visibleMembers.findIndex(m=>m.id===p.memberId);if(i<0)return;const m=visibleMembers[i],s=Math.max(start,p.age),length=eventEnd(p)-s;html+=`<div class="ev-dot duration-bar" data-placed="${esc(p.id)}" style="left:${x(s)}px;top:${tops[i]+5+(rowIndex[p.id]||0)*36}px;width:${Math.max(1,length*W)}px;background:${m.color}44;border-color:${m.color}" title="${esc(m.name)}·${esc(p.name)}·${rangeText(p)} ${ageDetail(p)} · ${moneyText(p)}"><span>${p.icon} ${esc(p.name)} · ${eventSpec(p).until100?'至100岁':(eventSpec(p).duration||1)+'年'} · ${moneyText(p)}</span></div>`;});
 getWarnAges().forEach(w=>{html+=`<div class="warn-marker" style="left:${x(w.age)}px;top:30px" title="${w.count}件大事重叠">⚠️</div>`;});
 html+=`<div class="now-line" style="left:${G}px"></div><div class="now-label" style="left:${G}px">现在 ${start}岁</div>`;tl.innerHTML=html;tl.style.width=width+'px';
 const past=placed.filter(p=>eventEnd(p)<=start).length;$('profileSummary').textContent=`从你当前${start}岁开始，向右看未来。其他成员的大事按你的年龄统一安排。${past?'有'+past+'件过去的大事已隐藏，但仍保留在浏览器中。':''} 信息不上传。`;
};
dropInfo=function(x,y,data){const start=currentAge();if(start===null)return null;const lane=document.elementsFromPoint(x,y).find(el=>el.classList?.contains('tl-lane'));if(!lane?.dataset.member)return null;const local=x-lane.getBoundingClientRect().left-G;if(local<0)return null;const age=start+Math.round(local/W);if(age<start||age>100)return null;return {lane,age,memberId:lane.dataset.member};};
placeAt=function(data,age,id,memberId){const start=currentAge();if(start===null||age<start||age>100)return;const owner=memberId||activeMember;if(id){const p=placed.find(p=>p.id===id);if(p){p.age=age;p.memberId=owner;}}else placed.push({...data,age,memberId:owner,id:'p'+Date.now()+Math.random().toString(36).slice(2,7)});save();renderTimeline();renderMembers();$('result').classList.remove('show');};
onLaneClick=function(e,i){if(!selectedEvent){$('hint').className='hint show';$('hint').textContent=`${shownMembers()[i].name}的未来：长按上方标签，直接拖入这一行。`;return;}const target=dropInfo(e.clientX,e.clientY,selectedEvent);if(target)placeAt(selectedEvent,target.age,null,target.memberId);};
updateHint=function(){$('hint').className='hint show';$('hint').textContent='长按标签，直接拖到对应家庭成员的行和未来年龄；已有大事可拖动改期或换成员。横轴始终是你自己的年龄。';};
drawDrag=function(){if(!drag?.active)return;const d=dropInfo(drag.x,drag.y,drag.data);document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'));if(d)d.lane.classList.add('drop-target');const member=d?MEMBERS.find(m=>m.id===d.memberId):null;drag.ghost.textContent=drag.data.icon+' '+drag.data.name+(d?' · '+member.name+' · 你'+d.age+'岁':' · 拖入家庭成员行');drag.ghost.style.left=(drag.x+12)+'px';drag.ghost.style.top=(drag.y-35)+'px';};
const earlierResult=genResult;
genResult=function(){const all=placed;const future=futurePlaced();if(!future.length){$('hint').textContent='请先填写当前年龄，并在未来时间轴上放入至少一件大事。';return;}try{placed=future;earlierResult();document.querySelectorAll('#needSum .nb-a').forEach(el=>{if(!el.textContent)el.textContent='自定义大事：金额与规划方式由你自行确定。';});}finally{placed=all;}};
const durationStyle=document.createElement('style');durationStyle.textContent='.years-badge{font-size:12px;color:var(--text2);margin-left:8px}.duration-bar{transform:none!important;min-width:0!important;max-width:none!important;justify-content:flex-start!important;height:30px!important;box-sizing:border-box;padding:3px!important;overflow:visible}.duration-bar:hover{transform:none!important}.duration-bar>span{white-space:nowrap;pointer-events:none;text-shadow:0 1px 3px #000;position:relative;z-index:1}.ev-grid{gap:16px}';document.head.append(durationStyle);
selectEvent=function(catId,name){const t=CATEGORIES[0].events.find(t=>t.name===name);if(t)selectedEvent={...t,catId};updateHint();};
const resultWithRanges=genResult;genResult=function(){resultWithRanges();const arr=futurePlaced().sort((a,b)=>a.age-b.age);document.querySelectorAll('#eventList li .age').forEach((el,i)=>{if(arr[i])el.textContent=rangeText(arr[i]);});};
syncTags();renderCategories();renderTimeline();updateHint();

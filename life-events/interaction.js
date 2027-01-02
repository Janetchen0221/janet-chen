/* Pointer-based drag works with mouse, pen and touch; old v1 data preserved. */
const profileIds=['playerName','playerAge','familyStatus','spouseAge','kidAge','parentAge'];
const G=100;
const style=document.createElement('style');
style.textContent=`.profile-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.profile-grid label{font-size:.8rem;color:var(--text2)}.profile-grid input,.profile-grid select{display:block;width:100%;margin-top:5px;padding:10px;border:1px solid var(--border);border-radius:9px;background:var(--bg2);color:var(--text);font:inherit}.ev,.ev-dot{touch-action:none;user-select:none;cursor:grab}.drag-ghost{position:fixed;z-index:10000;pointer-events:none;background:#d4af37;color:#181510;padding:9px 14px;border-radius:10px;box-shadow:0 8px 30px #0008}.tl-lane.drop-target{background:#d4af3722;outline:2px solid #d4af37;outline-offset:-2px}.now-line{position:absolute;top:30px;bottom:0;width:2px;background:#f0d060;pointer-events:none;z-index:3}.now-label{position:absolute;top:0;transform:translateX(-50%);background:#d4af37;color:#17130b;font-size:.65rem;padding:2px 6px;border-radius:5px}.ev-dot{width:auto;min-width:36px;max-width:110px;height:27px;border-radius:8px;font-size:.65rem;padding:2px 5px;white-space:nowrap}.lane-label{width:100px;z-index:9!important}.tl{min-width:1918px}.tl-lane{background-image:repeating-linear-gradient(to right,transparent 0,transparent 89px,#ffffff08 89px,#ffffff08 90px);background-position:100px 0}.hint{position:relative}.remove-event{border:0;background:transparent;color:var(--text2);cursor:pointer;font-size:.8rem;margin-left:8px}@media(max-width:640px){.profile-grid{grid-template-columns:1fr 1fr}}`;
style.textContent+='.member .mname+div,.member>div:nth-child(2),.legend,.ev .tag,.tl-tick,.tl-tick.major,.tl-band,.ev-dot,.now-label{font-size:12px!important}';
document.head.append(style);
let profile={};
try{profile=JSON.parse(localStorage.getItem('life_events_v1')||'{}').profile||{};}catch(e){}
profileIds.forEach(id=>{$(id).value=profile[id]??'';$(id).addEventListener('input',updateProfile);});
const baseSave=save;
save=function(){try{localStorage.setItem('life_events_v1',JSON.stringify({placed,activeMember,profile}));}catch(e){}};
function currentAge(){const raw=profile.playerAge;return raw!==''&&raw!==undefined&&Number.isFinite(+raw)&&+raw>=0&&+raw<=100?+raw:null;}
function updateProfile(){
 profileIds.forEach(id=>{profile[id]=$(id).value;});
 MEMBERS[0].name=profile.playerName.trim()||'自己';
 const age=currentAge();
 $('profileSummary').textContent=age===null?'请填写0–100岁的当前年龄；时间轴以你的年龄为基准，信息只保存在此浏览器。':`${MEMBERS[0].name} · 当前${age}岁 · ${getStage(age).name}。黄色线为现在；其他成员年龄会按同一家庭时间线换算。`;
 save();renderMembers();renderTimeline();
 $('result').classList.remove('show');
}
function ageDetail(p){const a=currentAge();const key={spouse:'spouseAge',kid:'kidAge',parent:'parentAge'}[p.memberId];if(a===null||!key||!profile[key])return '';const n=+profile[key]+p.age-a;return n<0?'（尚未出生）':`（该成员${n}岁）`;}
renderTimeline=function(){
 const width=G+(AGE_MAX+1)*W;
 let html=`<div class="tl-ticks" style="width:${width}px">`;
 for(let a=0;a<=100;a+=5)html+=`<div class="tl-tick ${a%10===0?'major':''}" style="left:${G+a*W}px">${a}</div>`;
 html+='</div><div class="tl-bands" style="width:'+width+'px">';
 BANDS.forEach(b=>{html+=`<div class="tl-band" style="left:${G+b.s*W}px;width:${(b.e-b.s)*W}px;background:${b.color}">${b.name}</div>`;});
 html+='</div>';
 CATEGORIES.forEach((c,ci)=>{html+=`<div class="tl-lane" data-ci="${ci}" style="width:${width}px" onclick="onLaneClick(event,${ci})"><div class="lane-label">${c.icon} ${c.name}</div></div>`;});
 const slots={};
 placed.forEach(p=>{
  const ci=CATEGORIES.findIndex(c=>c.id===p.catId);const m=MEMBERS.find(m=>m.id===p.memberId);if(ci<0||!m)return;
  const k=p.catId+':'+p.age;const slot=(slots[k]||0);slots[k]=slot+1;
  html+=`<div class="ev-dot" data-placed="${esc(p.id)}" style="left:${G+p.age*W}px;top:${58+ci*58+(slot%2)*27}px;background:${m.color}22;border-color:${m.color}" title="${esc(m.name)}·${esc(p.name)}·你的${p.age}岁 ${ageDetail(p)}">${p.icon} ${esc(p.name)}</div>`;
 });
 getWarnAges().forEach(w=>{html+=`<div class="warn-marker" style="left:${G+w.age*W}px;top:30px" title="${w.count}件大事重叠">⚠️</div>`;});
 const age=currentAge();if(age!==null)html+=`<div class="now-line" style="left:${G+age*W}px"></div><div class="now-label" style="left:${G+age*W}px">现在 ${age}岁</div>`;
 $('tl').innerHTML=html;
};
function dropInfo(x,y,data){
 const lane=document.elementsFromPoint(x,y).find(el=>el.classList?.contains('tl-lane'));
 if(!lane||CATEGORIES[+lane.dataset.ci].id!==data.catId)return null;
 const age=Math.round((x-lane.getBoundingClientRect().left-G)/W);
 if(age<0||age>100)return null;
 return {lane,age};
}
function placeAt(data,age,id){
 if(id){const item=placed.find(p=>p.id===id);if(item)item.age=age;}
 else placed.push({...data,age,memberId:activeMember,id:'p'+Date.now()+Math.random().toString(36).slice(2,7)});
 save();renderTimeline();renderMembers();$('result').classList.remove('show');
}
onLaneClick=function(e,ci){if(!selectedEvent){$('hint').className='hint show';$('hint').textContent=`「${CATEGORIES[ci].name}」这一行：请先选择家庭成员，再从上方长按大事标签拖入。`;return;}const target=dropInfo(e.clientX,e.clientY,selectedEvent);if(target)placeAt(selectedEvent,target.age,null,target.memberId);else{$('hint').textContent='请将标签放入它所属的类别行，并避开左侧标题栏。';}};
updateHint=function(){const m=MEMBERS.find(m=>m.id===activeMember);$('hint').className='hint show';$('hint').textContent=selectedEvent?`已选「${selectedEvent.name}」：按住并拖入对应类别行（当前成员：${m.name}）。`:`先选家庭成员，按住大事标签约0.3秒，拖入对应行后松手；拖到屏幕边缘可自动滚动。`;};
let drag=null, suppressUntil=0;
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.ev,.ev-dot');if(!el||e.button!==0)return;
 const id=el.dataset.placed;let data;
 if(id)data={...placed.find(p=>p.id===id)};
 else {const c=CATEGORIES[[...$('catGrid').children].indexOf(el.closest('.cat'))];const i=[...el.parentElement.children].indexOf(el);data={...c.events[i],catId:c.id};}
 if(!data)return;
 drag={el,id,data,pointerId:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,active:false};
 try{el.setPointerCapture(e.pointerId);}catch(err){/* Synthetic events or capture unavailable: document listeners still work. */}
 drag.timer=setTimeout(()=>{if(!drag)return;drag.active=true;drag.ghost=document.createElement('div');drag.ghost.className='drag-ghost';document.body.append(drag.ghost);drawDrag();drag.frame=requestAnimationFrame(scrollDrag);},e.pointerType==='mouse'?120:300);
});
function drawDrag(){
 if(!drag?.active)return;
 const d=dropInfo(drag.x,drag.y,drag.data);
 document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'));
 if(d)d.lane.classList.add('drop-target');
 drag.ghost.textContent=drag.data.icon+' '+drag.data.name+(d?' · '+d.age+'岁':' · 拖入对应类别行');
 drag.ghost.style.left=(drag.x+12)+'px';drag.ghost.style.top=(drag.y-35)+'px';
}
function scrollDrag(){
 if(!drag?.active)return;
 const r=$('tlScroll').getBoundingClientRect();
 if(drag.y>r.top&&drag.y<r.bottom){if(drag.x>r.right-45)$('tlScroll').scrollLeft+=12;else if(drag.x<r.left+45)$('tlScroll').scrollLeft-=12;}
 if(drag.y>innerHeight-65)window.scrollBy(0,12);else if(drag.y<65)window.scrollBy(0,-12);
 drawDrag();drag.frame=requestAnimationFrame(scrollDrag);
}
document.addEventListener('pointermove',e=>{if(!drag||drag.pointerId!==e.pointerId)return;drag.x=e.clientX;drag.y=e.clientY;if(!drag.active&&Math.hypot(drag.x-drag.startX,drag.y-drag.startY)>6){clearTimeout(drag.timer);drag.active=true;drag.ghost=document.createElement('div');drag.ghost.className='drag-ghost';document.body.append(drag.ghost);drag.frame=requestAnimationFrame(scrollDrag);}if(drag.active){e.preventDefault();drawDrag();}},{passive:false});
function endDrag(e,cancel){if(!drag||e.pointerId!==drag.pointerId)return;const d=drag;clearTimeout(d.timer);cancelAnimationFrame(d.frame);if(d.active){suppressUntil=Date.now()+600;const target=cancel?null:dropInfo(e.clientX,e.clientY,d.data);if(target)placeAt(d.data,target.age,d.id,target.memberId);d.ghost?.remove();}drag=null;document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'));}
document.addEventListener('pointerup',e=>endDrag(e,false));document.addEventListener('pointercancel',e=>endDrag(e,true));
document.addEventListener('click',e=>{if(Date.now()<suppressUntil){e.stopImmediatePropagation();e.preventDefault();}else if(e.target.closest('.ev-dot')){e.stopImmediatePropagation();const p=placed.find(p=>p.id===e.target.closest('.ev-dot').dataset.placed);if(p&&confirm(`删除「${p.name}」？（长按可移动）`))removeEvent(p.id);} },true);
const originalGen=genResult;
genResult=function(){originalGen();if(!placed.length)return;const big=placed.filter(p=>p.cost==='大').length;$('scoreVal').textContent='大事分布概览';$('scoreDesc').textContent=`共${placed.length}件大事，${big}件标记为大额，${getWarnAges().length}个年龄出现3件以上重叠。这只是时间安排提示，不能据此判断真实财务压力或准备度。`;};
updateProfile();updateHint();

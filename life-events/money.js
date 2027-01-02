/* Per-event budget (万元): editable popover + display helpers.
   Loaded before future.js so moneyText is available at first render. */
const BUDGET_DEFAULT={结婚:30,买房:200,创业:50,梦想:10,退休:150,大学:25,旅行:5,开店:30,旅居:20};
function budgetOf(p){const v=Number(p.budget);if(Number.isFinite(v)&&v>0)return v;const d=Number(BUDGET_DEFAULT[p.name]);return Number.isFinite(d)&&d>0?d:0;}
function moneyText(p){const b=budgetOf(p);return b>0?'约'+b+'万':'预算待填';}
const moneyStyle=document.createElement('style');
moneyStyle.textContent=`.ev-pop{position:fixed;z-index:12000;width:270px;background:var(--surface2,#20242a);color:var(--text,#eee);border:1px solid var(--border,#3a3f47);border-radius:14px;box-shadow:0 16px 50px #000a;padding:16px;font-size:13px}.ev-pop h4{margin:0 0 10px;font-size:15px;display:flex;align-items:center;gap:8px}.ev-pop h4 .who{font-size:12px;color:var(--text2,#aaa);font-weight:400}.ev-pop label{display:block;margin:8px 0 3px;color:var(--text2,#aaa);font-size:12px}.ev-pop input{width:100%;box-sizing:border-box;padding:8px 10px;background:var(--bg2,#171a1f);border:1px solid var(--border,#3a3f47);border-radius:8px;color:var(--text,#eee);font:inherit}.ev-pop input:disabled{opacity:.5}.ev-pop .row{display:flex;gap:8px}.ev-pop .row>div{flex:1}.ev-pop .btns{display:flex;gap:8px;margin-top:14px}.ev-pop button{flex:1;padding:9px 0;border:0;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700}.ev-pop .save{background:#d4af37;color:#181510}.ev-pop .del{background:transparent;color:#e08585;border:1px solid #e0858555}.ev-pop .cancel{background:transparent;color:var(--text2,#aaa);border:1px solid var(--border,#3a3f47)}.ev-pop .note{margin-top:10px;font-size:11px;color:var(--text2,#999);line-height:1.6}.ev-pop-mask{position:fixed;inset:0;z-index:11999;background:#0006}`;
document.head.append(moneyStyle);
let evPop=null,evPopMask=null;
function closeEventEditor(){evPop?.remove();evPopMask?.remove();evPop=null;evPopMask=null;document.removeEventListener('keydown',evPopKey,true);}
function evPopKey(e){if(e.key==='Escape'){e.preventDefault();closeEventEditor();}}
function openEventEditor(p,x,y){
 closeEventEditor();
 const spec=eventSpec(p);const m=MEMBERS.find(mm=>mm.id===p.memberId);
 evPopMask=document.createElement('div');evPopMask.className='ev-pop-mask';evPopMask.addEventListener('pointerdown',closeEventEditor);document.body.append(evPopMask);
 evPop=document.createElement('div');evPop.className='ev-pop';evPop.setAttribute('role','dialog');evPop.setAttribute('aria-label','编辑人生大事');
 evPop.innerHTML=`<h4>${p.icon||'🏷️'} ${esc(p.name)} <span class="who">${esc(m?.name||'')}</span></h4>
 <div class="row"><div><label>你的年龄（岁）</label><input id="epAge" type="number" min="0" max="100" value="${p.age}"></div>
 <div><label>年期（年）</label><input id="epYears" type="number" min="1" max="100" value="${spec.until100?'':(spec.duration||1)}" ${spec.until100?'disabled':''}></div></div>
 <label>需要多少钱 · 预算（万元）</label><input id="epBudget" type="number" min="0" step="1" value="${budgetOf(p)||''}" placeholder="填写预估金额">
 <div class="btns"><button class="save" type="button">保存</button><button class="del" type="button">删除</button><button class="cancel" type="button">取消</button></div>
 <div class="note">${spec.until100?'退休固定延续至100岁。':''}预算为预估、可随时修改；只保存在此浏览器，不上传。</div>`;
 document.body.append(evPop);
 const w=270,h=evPop.offsetHeight||300;
 let left=Math.min(Math.max(8,(x||innerWidth/2)-w/2),innerWidth-w-8);
 let top=Math.min(Math.max(8,(y||innerHeight/2)+14),innerHeight-h-8);
 if(innerWidth<640){left=(innerWidth-w)/2;top=Math.max(8,(innerHeight-h)/2);}
 evPop.style.left=left+'px';evPop.style.top=top+'px';
 evPop.querySelector('.save').addEventListener('click',()=>{
  const a=Number(evPop.querySelector('#epAge').value);
  if(!Number.isInteger(a)||a<0||a>100){evPop.querySelector('#epAge').focus();return;}
  p.age=a;
  if(!spec.until100){const d=Number(evPop.querySelector('#epYears').value);if(Number.isInteger(d)&&d>=1&&d<=100)p.duration=d;}
  const b=Number(evPop.querySelector('#epBudget').value);p.budget=Number.isFinite(b)&&b>0?b:0;
  save();renderTimeline();renderMembers();$('result').classList.remove('show');closeEventEditor();
 });
 evPop.querySelector('.del').addEventListener('click',()=>{removeEvent(p.id);closeEventEditor();});
 evPop.querySelector('.cancel').addEventListener('click',closeEventEditor);
 document.addEventListener('keydown',evPopKey,true);
 evPop.querySelector('#epBudget').focus();
}

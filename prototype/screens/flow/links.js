const DEFAULT_FLOW_LINKS = {
 'node-1794480036107-430-536':{uc:['UC-01','UC-02','UC-03','UC-17','UC-34','UC-46'],screen:['SCR-CASE-LIST','SCR-CASE-DETAIL']},
 'node-1794480036107-431-87':{uc:['UC-05','UC-06','UC-19','UC-21','UC-47','UC-48'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-432-807':{uc:['UC-07','UC-08','UC-39','UC-40'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-433-62':{uc:['UC-09','UC-41'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-434-638':{uc:['UC-09','UC-10','UC-11','UC-37'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-435-442':{uc:['UC-14','UC-38','UC-42'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-436-483':{uc:['UC-14'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-437-27':{uc:['UC-12','UC-13','UC-28'],screen:['SCR-CASE-DETAIL']},
 'node-1794480036107-440-882':{uc:['UC-12','UC-13','UC-28'],screen:['SCR-CASE-DETAIL']},
 'node-1794480402180':{uc:['UC-16','UC-25'],screen:['SCR-CUSTOMER-NOTIFY']},

 'node-m-1':{uc:['UC-01','UC-02','UC-03',],screen:['SCR-CASE-LIST','SCR-CASE-DETAIL']},
 'node-m-2':{uc:['UC-04','UC-05','UC-06','UC-35'],screen:['SCR-CASE-DETAIL']},
 'node-m-3':{uc:['UC-07','UC-08','UC-39','UC-40'],screen:['SCR-CASE-DETAIL']},
 'node-m-4':{uc:['UC-09','UC-10','UC-11','UC-37','UC-41','UC-42',],screen:['SCR-CASE-DETAIL']},
 'node-m-5':{uc:['UC-14','UC-38'],screen:['SCR-CASE-DETAIL']},
 'node-m-6':{uc:['UC-14'],screen:['SCR-CASE-DETAIL']},
 'node-m-7':{uc:['UC-14'],screen:['SCR-CASE-DETAIL']},
 'node-m-8':{uc:['UC-12','UC-13','UC-16','UC-25','UC-28'],screen:['SCR-CASE-DETAIL','SCR-CUSTOMER-NOTIFY']},
 'node-m-9':{uc:['UC-16'],screen:['SCR-CUSTOMER-NOTIFY']},
 'node-m-10':{uc:['UC-17','UC-18'],screen:['SCR-CASE-DETAIL','SCR-ACTIVITY-LOG']},
 'node-m-11':{uc:['UC-17','UC-24','UC-36'],screen:['SCR-CASE-DETAIL']},
 'node-1':{uc:['UC-01','UC-34'],screen:['SCR-CASE-DETAIL']},
 'node-2':{uc:['UC-02','UC-03','UC-29'],screen:['SCR-CASE-DETAIL']},
 'node-3':{uc:[],screen:['SCR-CASE-DETAIL']},'node-4':{uc:['UC-03',],screen:['SCR-CASE-DETAIL']},
 'node-5':{uc:['UC-05'],screen:['SCR-CASE-DETAIL']},'node-6':{uc:['UC-05'],screen:['SCR-CASE-DETAIL']},
 'node-7':{uc:['UC-05'],screen:['SCR-CASE-DETAIL']},'node-8':{uc:['UC-05','UC-06','UC-35'],screen:['SCR-CASE-DETAIL']},
 'node-10':{uc:['UC-06'],screen:['SCR-CASE-DETAIL']},
 'node-s2-2':{uc:['UC-05','UC-07'],screen:['SCR-CASE-DETAIL']},'node-s2-2-ex':{uc:['UC-06'],screen:['SCR-CASE-DETAIL']},
 'node-s2-3':{uc:['UC-07','UC-08','UC-39'],screen:['SCR-CASE-DETAIL']},'node-s2-5':{uc:['UC-07','UC-40'],screen:['SCR-CASE-DETAIL']},
 'node-s2-6':{uc:['UC-07'],screen:['SCR-CASE-DETAIL']},'node-s2-7':{uc:['UC-08','UC-09','UC-41'],screen:['SCR-CASE-DETAIL']},
 'node-s3-2':{uc:['UC-04','UC-09','UC-37'],screen:['SCR-CASE-DETAIL']},'node-s3-3':{uc:['UC-10','UC-11',],screen:['SCR-CASE-DETAIL']},
 'node-s3-4':{uc:['UC-10','UC-11'],screen:['SCR-CASE-DETAIL']},'node-s3-5':{uc:['UC-09'],screen:['SCR-CASE-DETAIL']},
 'node-s3-7':{uc:['UC-09'],screen:['SCR-CASE-DETAIL']},'node-s3-8':{uc:['UC-42'],screen:['SCR-CASE-DETAIL']},
 'node-s4-2':{uc:['UC-14','UC-38'],screen:['SCR-CASE-DETAIL']},'node-s4-3':{uc:['UC-14'],screen:['SCR-CASE-DETAIL']},
 'node-s4-4':{uc:['UC-14','UC-23'],screen:['SCR-CASE-DETAIL']},'node-s4-5':{uc:['UC-14'],screen:['SCR-CASE-DETAIL']},
 'node-s4-7':{uc:[],screen:['SCR-CASE-DETAIL']},
 'node-s5-2':{uc:['UC-12'],screen:['SCR-CASE-DETAIL']},'node-s5-3':{uc:['UC-12'],screen:['SCR-CASE-DETAIL']},
 'node-s5-5':{uc:['UC-13','UC-25','UC-28'],screen:['SCR-CASE-DETAIL']},
 'node-s5-6':{uc:['UC-16'],screen:['SCR-CUSTOMER-NOTIFY']},'node-s5-7':{uc:['UC-16'],screen:['SCR-CUSTOMER-NOTIFY']},
 'node-s5-9':{uc:['UC-17','UC-18'],screen:['SCR-CASE-DETAIL']}
};
const SCREEN_NAMES={'SCR-CASE-DETAIL':'Chi tiết vụ việc','SCR-CASE-LIST':'Danh sách vụ việc','SCR-CUSTOMER-NOTIFY':'Thông báo khách hàng','SCR-ACTIVITY-LOG':'Lịch sử hoạt động'};
const LINK_KEY='business-hub-node-links-v1';
let flowOverrides={}; try{flowOverrides=JSON.parse(localStorage.getItem(LINK_KEY)||'{}')}catch(e){}
let selectedFlowNode=null;
function getLinks(id){
 if(typeof FLOW_NODE_NAMES!=='undefined'&&!FLOW_NODE_NAMES[id])return {uc:[],screen:[]};
 return flowOverrides[id]||DEFAULT_FLOW_LINKS[id]||{uc:[],screen:[]}
}
function saveLinks(){try{localStorage.setItem(LINK_KEY,JSON.stringify(flowOverrides))}catch(e){} hubStore.save('flow-links',flowOverrides)}
function setLinks(id,links){flowOverrides[id]=links;saveLinks();renderFlowLinks();refreshFlowMarkers()}
function renderFlowLinks(){
 if(!selectedFlowNode)return;
 const {el:uiEl,button:uiBtn,iconButton:uiIconBtn}=window.HubUI;
 document.getElementById('flow-links').hidden=false;
 document.getElementById('flow-selected').hidden=true;
 const links=getLinks(selectedFlowNode.id);
 const flowLinksEl=document.getElementById('flow-links');
 let crWrap=flowLinksEl.querySelector('.flow-cr-action');
 if(!crWrap){crWrap=uiEl('div','flow-cr-action');crWrap.style.marginTop='12px';flowLinksEl.append(crWrap)}
 crWrap.replaceChildren(uiBtn('+ Tạo CR từ node này',()=>window.crApi?.openCreateModal({title:'Cập nhật từ flow node '+selectedFlowNode.id,source:'Tự phát hiện',items:[{artefact_type:'Flow node',artefact_id:selectedFlowNode.id}]})));
 for(const [kind,container] of [['uc','linked-usecases'],['screen','linked-screens']]){
  const host=document.getElementById(container);host.replaceChildren();
  if(!links[kind].length){host.append(uiEl('div','flow-link-empty','Chưa liên kết'))}
  links[kind].forEach(id=>{
   const row=uiEl('div','flow-link-item');
   const remove=uiIconBtn('×','Bỏ liên kết '+id,async()=>{const ok=await window.HubUI.confirmDialog({title:'Xác nhận bỏ liên kết',message:'Bỏ liên kết '+id+' khỏi node này?',confirmLabel:'Bỏ liên kết'});if(!ok)return;setLinks(selectedFlowNode.id,{...getLinks(selectedFlowNode.id),[kind]:getLinks(selectedFlowNode.id)[kind].filter(x=>x!==id)})},'');
   const label=kind==='uc'?id+' · '+(UC_DATA[id]?.title||'Không tìm thấy'):SCREEN_NAMES[id];
   const open=uiBtn(label,()=>kind==='uc'?showFlowUseCase(id):openScreen(id),'flow-open');open.title=label;
   const insert=uiIconBtn('+','Thêm '+(kind==='uc'?'use case':'màn hình'),()=>openFlowPicker(kind),'flow-link-insert');
   row.append(remove,open,insert);host.append(row);
  });
  if(!links[kind].length){host.append(uiBtn('+ Thêm '+(kind==='uc'?'use case':'màn hình'),()=>openFlowPicker(kind),'flow-link-empty-add'))}
 }
}
function openFlowPicker(kind){
 const nodeId=selectedFlowNode?.id;if(!nodeId)return;
 window.HubUI.openPickerDialog({
  title:'Thêm '+(kind==='uc'?'use case':'màn hình'),
  className:'flow-picker',
  listClassName:'flow-picker-list',
  items:()=>{
   const catalog=kind==='uc'?Object.fromEntries(Object.entries(UC_DATA).map(([id,x])=>[id,x.title])):SCREEN_NAMES;
   return Object.entries(catalog).filter(([id])=>!getLinks(nodeId)[kind].includes(id)).map(([id,label])=>({id,label}));
  },
  onSelect:(item)=>{const links=getLinks(nodeId);setLinks(nodeId,{...links,[kind]:[...links[kind],item.id]})}
 });
}
function addFlowLink(kind){if(!selectedFlowNode)return;const input=document.getElementById(kind==='uc'?'add-uc-search':'add-screen-search');const id=input.value.split(' · ')[0].trim();if(!(kind==='uc'?UC_DATA[id]:SCREEN_NAMES[id]))return;const links=getLinks(selectedFlowNode.id);if(!links[kind].includes(id))setLinks(selectedFlowNode.id,{...links,[kind]:[...links[kind],id]});input.value=''}
function openUseCase(id,navigate=true){
 const uc=UC_DATA[id];if(!uc)return;if(navigate)showView('usecase');
 const {el:uiEl,button:uiBtn}=window.HubUI;
 document.querySelectorAll('.uc-list .uc-item').forEach(x=>x.classList.toggle('active',x.dataset.uc===id));
 const detail=document.querySelector('.uc-detail');detail.replaceChildren(uiEl('h2','',id+' · '+uc.title));
 let section=null, list=null;
 uc.body.split('\n').forEach(line=>{
  const field=line.match(/^- \*\*(.+?):\*\*\s*(.*)$/);
  const step=line.match(/^\s+\d+\.\s*(.*)$/);
  if(field){section=uiEl('section','detail-section');section.append(uiEl('h3','',field[1]));if(field[2])section.append(uiEl('p','',field[2]));detail.append(section);list=null}
  else if(step&&section){if(!list){list=uiEl('ol','flow-list');section.append(list)}list.append(uiEl('li','',step[1]))}
  else if(line.trim()&&section){section.append(uiEl('p','',line.trim().replace(/\*\*/g,'')))}
 });
 if(selectedFlowNode)detail.append(uiBtn('← Về node flow',()=>showView('flow')));
}
function openScreen(id){showView('prototype');const frame=document.querySelector('.prototype-frame');let attempts=0;const go=()=>{try{const doc=frame.contentDocument,ctrl=frame.contentWindow?.SMT_WORKFLOW_CTRL;if(!ctrl&&attempts++<40){setTimeout(go,100);return}if(id==='SCR-CASE-LIST')ctrl?.setActiveNavView('home');else if(id==='SCR-ACTIVITY-LOG')ctrl?.setActiveNavView('history');else if(id==='SCR-CASE-DETAIL'){const row=doc.querySelector('tr[data-case-row], [data-case-card]');const caseId=row?.dataset.caseId||row?.querySelector('code')?.textContent?.trim();if(caseId&&ctrl?.openCaseWorkbench)ctrl.openCaseWorkbench(caseId);else console.warn('Chưa tìm thấy vụ việc mẫu')}else console.warn('Chưa có liên kết màn hình:',id)}catch(e){console.warn('Không chuyển được màn prototype',e)}};go()}

function showFlowUseCase(id){if(!UC_DATA[id])return;document.getElementById('flow-list-view').hidden=true;const target=document.getElementById('flow-uc-detail');target.hidden=false;target.replaceChildren(window.HubUI.compactUC(id,{onBack:()=>{target.hidden=true;document.getElementById('flow-list-view').hidden=false}}))}

function refreshFlowMarkers(){
 const doc=document.querySelector('#flow iframe')?.contentDocument;if(!doc)return;
 doc.querySelectorAll('.react-flow__node-swimNode[data-id]').forEach(node=>{
  const links=getLinks(node.dataset.id), hasLinks=!!(links.uc?.length||links.screen?.length);
  node.classList.toggle('hub-has-links',hasLinks);
  if(hasLinks){const color=node.querySelector('svg [stroke]')?.getAttribute('stroke')||'#64748b';if(node.style.getPropertyValue('--hub-node-dot-color')!==color)node.style.setProperty('--hub-node-dot-color',color)}
 });
}
// Theo dõi node trực tiếp trong trình vẽ của prototype cùng nguồn.
function connectPrototypeFlow(){
 const frame=document.querySelector('#flow iframe');let observer;
 const attach=()=>{try{
  const doc=frame.contentDocument;if(!doc?.body)return;observer?.disconnect();
  if(!doc.getElementById('hub-flow-markers')){const style=doc.createElement('style');style.id='hub-flow-markers';style.textContent='.react-flow__node-swimNode.hub-has-links::after{content:"";position:absolute;top:-3px;right:10px;width:10px;height:10px;border-radius:50%;background:var(--hub-node-dot-color);pointer-events:none;z-index:20}';doc.head.append(style)}
  let scheduled=false;observer=new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;refreshFlowMarkers()})}});
  observer.observe(doc.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','stroke']});refreshFlowMarkers();
  doc.addEventListener('click',event=>{const node=event.target.closest('.react-flow__node[data-id]');if(!node||!node.classList.contains('react-flow__node-swimNode'))return;selectedFlowNode={id:node.dataset.id,label:node.innerText.trim()};renderFlowLinks()},true)
 }catch(e){console.warn('Không kết nối được trình vẽ flow',e)}};
 frame.addEventListener('load',attach);if(frame.contentDocument?.readyState==='complete')attach()
}
document.addEventListener('DOMContentLoaded',()=>{const layout=document.querySelector('.flow-linked'),frame=layout.querySelector('iframe'),grip=window.HubUI.el('div','flow-resizer');grip.tabIndex=0;grip.setAttribute('role','separator');grip.setAttribute('aria-label','Điều chỉnh độ rộng hai vùng');grip.setAttribute('aria-orientation','vertical');frame.after(grip);const resize=x=>{const bounds=layout.getBoundingClientRect(),w=Math.max(240,Math.min(bounds.width-248,x-bounds.left));layout.style.gridTemplateColumns=w+'px 8px minmax(240px,1fr)'};grip.onpointerdown=e=>{e.preventDefault();grip.setPointerCapture(e.pointerId);layout.classList.add('resizing');grip.onpointermove=ev=>resize(ev.clientX);grip.onpointerup=grip.onpointercancel=()=>{grip.onpointermove=null;layout.classList.remove('resizing')}};grip.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();resize(grip.getBoundingClientRect().left+(e.key==='ArrowLeft'?-20:20))}}});
document.addEventListener('DOMContentLoaded',connectPrototypeFlow);
window.addEventListener('message',event=>{if(event.source!==document.querySelector('#flow iframe').contentWindow||event.data?.type!=='business-hub-node')return;selectedFlowNode={id:event.data.id,label:event.data.label};renderFlowLinks()});
document.addEventListener('DOMContentLoaded',()=>{hubStore.load('flow-links',flowOverrides).then(data=>{
 flowOverrides=data||{};
 // Additive migration: preserve user-edited links while bringing persisted state
 // up to the current UC catalog. Do not invent links for UCs without a matching node.
 const additions={'node-1794480036107-431-87':['UC-19','UC-21']}; let changed=false;
 Object.entries(additions).forEach(([nodeId,ids])=>{const current=flowOverrides[nodeId]||{};const uc=[...(current.uc||DEFAULT_FLOW_LINKS[nodeId]?.uc||[])];ids.forEach(id=>{if(!uc.includes(id)){uc.push(id);changed=true}});flowOverrides[nodeId]={...current,uc,screen:current.screen||DEFAULT_FLOW_LINKS[nodeId]?.screen||[]}});
 const intake=flowOverrides['node-1794480036107-430-536']; if(intake?.uc){const cleaned=intake.uc.filter(id=>!['UC-24','UC-36'].includes(id)); if(cleaned.length!==intake.uc.length){flowOverrides['node-1794480036107-430-536']={...intake,uc:cleaned,screen:intake.screen||['SCR-CASE-LIST','SCR-CASE-DETAIL']};changed=true}}
 if(typeof FLOW_NODE_NAMES!=='undefined'){Object.keys(flowOverrides).filter(id=>!FLOW_NODE_NAMES[id]).forEach(id=>{delete flowOverrides[id];changed=true})}
 if(changed)saveLinks();
 if(selectedFlowNode)renderFlowLinks();refreshFlowMarkers()
})});
document.addEventListener('DOMContentLoaded',()=>{
 const {el:uiEl,button:uiBtn}=window.HubUI;
 const groups=[['Tài khoản và truy cập',[22,33]],['Quản lý vụ việc',[1,2,3,17,24,26,27,34,36]],['Phân tích và chọn chart',[4,5,6,7,8,23,29,30,31,32,39,40,41,42,44]],['Chứng cứ và căn cứ tham khảo',[9,10,11,37]],['Báo cáo và thương lượng',[12,13,14,15,16,25,28,38,43]],['Theo dõi và chất lượng',[18,19,20,21,35]]];
 const list=document.querySelector('.uc-list'), input=list.querySelector('input');list.replaceChildren(input);
 groups.forEach(([title,ids])=>{list.append(uiEl('div','uc-group',title));ids.forEach(n=>{const id='UC-'+String(n).padStart(2,'0');const uc=UC_DATA[id];if(!uc)return;const b=uiBtn(id+' · '+uc.title,()=>{list.querySelectorAll('.uc-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');openUseCase(id)},'uc-item');b.dataset.uc=id;list.append(b)})});
 openUseCase('UC-05',false);
});

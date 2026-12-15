(async()=>{
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s,frame=$('frame'),dialog=document.querySelector('dialog');
const storage='fw19.v1',copy=x=>({...x}),undo=[],inputs={};
let live;
try{live=await (await fetch('/api/studio19',{cache:'no-store'})).json();if(!live.defaults)throw Error()}catch{status('无法读取线上设置，请刷新重试');return}
const {defaults,bounds}=live;
function valid(obj){
 return obj&&Object.entries(defaults).every(([k,d])=>{
  const v=obj[k],r=bounds[k];
  return typeof v===typeof d&&(r?v>=r[0]&&v<=r[1]:typeof d!=='string'||(k==='title'?v.trim()&&v.length<=24:/^#[0-9a-f]{6}$/i.test(v)))
 })
}
let local={};
try{local=JSON.parse(localStorage.getItem(storage))||{}}catch{}
let draft=copy(valid(local.draft)?local.draft:live.settings),saved=local.saved||[],compare=false;
const groups=[
 ['开合与旋转',['opened','默认展开'],['rotate','展开后自动旋转'],['period','每圈时间','秒'],['duration','开合用时','秒',.05],['opening','展开角度','°'],['sound','动作音效']],
 ['视角与构图',['azimuth','水平角度','°'],['elevation','展开俯角','°'],['closed','封面俯角','°'],['size','整体大小','%'],['height','上下位置'],['depth','纸雕厚度','%']],
 ['纸张与灯光',['paper','纸雕颜色'],['foil','烫金颜色'],['background','背景渐变'],['ink','文字颜色'],['brightness','主灯亮度','',.05],['lightX','灯光左右','',.5]],
 ['标题',['title','英文标题'],['font','标题大小','%']]
];
function preview(initial=false){
 const w=frame.contentWindow;
 if(!w.preview19)return;
 w.preview19(compare?live.settings:draft,initial)
}
function save(text='草稿已保存到本机'){
 try{localStorage.setItem(storage,JSON.stringify({saved,draft}));status(text)}catch{status('本机保存失败，请导出设计文件')}
}
function render(initial=true){
 $('compare').textContent=compare?'返回草稿':'查看线上版';
 $('compare').classList.toggle('on',compare);
 for(const [k,{input,out,unit}] of Object.entries(inputs)){
  const v=draft[k];if(input.type==='checkbox')input.checked=v;else if(document.activeElement!==input||initial)input.value=v;
  if(out)out.textContent=v+unit;
  input.disabled=compare
 }
 $('publish').disabled=compare||!valid(draft);
 preview(initial)
}
function remember(){undo.push(copy(draft));if(undo.length>80)undo.shift()}
function replace(v){
 if(!valid(v))return status('设计参数无效');
 remember();compare=false;draft=copy(v);render();save()
}
for(const [title,...entries] of groups){
 const d=document.createElement('details');d.open=true;d.innerHTML='<summary>'+title+'</summary>';$('fields').append(d);
 for(const [k,name,unit='',step=1] of entries){
  const l=document.createElement('label'),input=document.createElement('input');input.id=k;
  l.append(name,input);d.append(l);
  let out;
  if(bounds[k]){
   Object.assign(input,{type:'range',min:bounds[k][0],max:bounds[k][1],step});
   out=document.createElement('output');l.append(out)
  }else input.type=typeof defaults[k]==='boolean'?'checkbox':k==='title'?'text':'color';
  if(k==='title')input.maxLength=24;
  inputs[k]={input,out,unit};
  let editing=false;
  input.oninput=()=>{
   if(!editing)remember();editing=true;
   draft[k]=input.type==='checkbox'?input.checked:bounds[k]?+input.value:input.value;
   render(false);if(valid(draft))save();else status('请填写标题')
  };
  input.onchange=()=>editing=false
 }
}
function versions(){
 const list=$('versions');list.replaceChildren(new Option('恢复历史版本',''));
 for(const [label,items] of [['本机',saved],['曾发布',live.history]]){
  items.forEach(({settings,version})=>{
   const opt=new Option(label+' · '+(version?new Date(version).toLocaleString():'初始版'));opt.settings=settings;list.add(opt)
  })
 }
 list.onchange=()=>{if(list.selectedIndex)replace(list.selectedOptions[0].settings);list.selectedIndex=0}
}
function snapshot(){saved.unshift({version:Date.now(),settings:copy(draft)});saved=saved.slice(0,20);versions();save('版本已保存到本机')}
$('save').onclick=()=>valid(draft)?snapshot():status('请填写标题');
$('undo').onclick=()=>{if(!undo.length)return status('没有更早的操作');draft=undo.pop();compare=false;render();save()};
$('restore').onclick=()=>replace(live.settings);
$('compare').onclick=()=>{compare=!compare;render();status(compare?'正在查看线上参数':'正在查看草稿')};
$('wide').onclick=()=>{$('wide').textContent=frame.classList.toggle('wide')?'手机预览':'宽屏预览'};
$('capture').onclick=()=>{if(frame.contentWindow.view19)replace({...draft,...frame.contentWindow.view19()})};
const styles=[defaults,{paper:'#fff4ed',foil:'#c77864',background:'#f5d7d2',ink:'#7f3938'},{paper:'#ffffef',foil:'#b99235',background:'#92b5a3',ink:'#1c4236'}];
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>replace({...draft,...styles[b.dataset.p]}));
$('export').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));a.download='first-wish-19.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{try{replace(JSON.parse(await e.target.files[0].text()))}catch{status('文件读取失败')}e.target.value=''};
$('publish').onclick=()=>{$('msg').textContent='';dialog.showModal()};
$('cancel').onclick=()=>dialog.close();dialog.onclose=()=>$('key').value='';
$('confirm').onclick=async()=>{
 const token=$('key').value.trim();$('key').value='';$('confirm').disabled=true;
 try{
  const r=await fetch('/api/studio19',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({settings:draft,version:live.version})});
  if(!r.ok)throw Error(({403:'密钥不正确',409:'线上版本已变化，请刷新后重新对比'})[r.status]||'发布失败，请稍后重试');
  live=await r.json();versions();dialog.close();save('已发布，全球同步约需一分钟')
 }catch(e){$('msg').textContent=e.message}finally{$('confirm').disabled=false}
};
frame.onload=()=>preview(true);versions();render();status(valid(local.draft)?'已恢复本机草稿':'已载入线上参数')
})()
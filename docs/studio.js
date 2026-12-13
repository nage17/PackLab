const studio=(()=>{
const P=project,rail=$('rail'),desk=$('desk'),modes={general:'一般アイテム',sword:'剣・武器',food:'食べ物',tool:'道具'}
const effects={'':'なし',speed:'スピード',strength:'攻撃力上昇',regeneration:'再生',jump_boost:'跳躍力上昇',night_vision:'暗視'}
let current=P.entries()[0]??'base',pending=false
const txt=v=>esc(v??''),select=(obj,x)=>Object.entries(obj).map(([k,v])=>'<option value="'+txt(k)+'" '+(String(x)===k?'selected':'')+'>'+txt(v)+'</option>').join('')
const symbols={
 base:'<path d="M3 5h18M3 12h18M3 19h18"/><circle cx="8" cy="5" r="2.5"/><circle cx="16" cy="12" r="2.5"/><circle cx="9" cy="19" r="2.5"/>',
 items:'<path d="M12 2 22 7v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10M7 5l10 5"/>',
 events:'<path d="M14 2 4 14h7l-1 8 10-13h-7z"/>'
}
const svg=id=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">'+symbols[id]+'</svg>'
function info(i){
 const d=P.read(i)?.['minecraft:item'],c=d?.components||{},id=d?.description?.identifier||''
 const kind=c['minecraft:food']?'food':(c['minecraft:damage']||c['minecraft:hand_equipped'])&&!c['minecraft:digger']?'sword':c['minecraft:digger']?'tool':'general'
 return {d,c,id,kind,name:c['minecraft:display_name']?.value||c['minecraft:display_name']||id.split(':').pop()}
}
function navigation(){
 const list=P.entries()
 rail.innerHTML='<small>作りたいもの</small><button data-page="base">'+svg('base')+'基本設定</button><button data-page="items">'+svg('items')+'アイテム作成 <span>'+list.length+'</span></button><div id=itemList>'+list.map(i=>'<button data-page="'+i+'">'+thumb(i)+'<span>'+txt(info(i).name)+'</span></button>').join('')+'</div><button id=newItem>＋ 新しいアイテム</button><button data-page="events">'+svg('events')+'イベント・動き</button><div id=projectName><small>編集中のアドオン</small><b>'+txt(p.name)+'</b><div id=state></div></div>'
 rail.querySelectorAll('[data-page]').forEach(btn=>{
  const k=btn.dataset.page
  btn.classList.toggle('selected',k===String(current))
  btn.onclick=()=>{if(!ready())return;open(k==='items'?list[0]??'items':/^\d+$/.test(k)?+k:k);draw()}
 })
 $('newItem').onclick=()=>{if(ready())addItem()}
 state()
}
function state(){if($('state'))$('state').textContent=$('status').textContent.replace('●　同期済み　','✓ ')}
function thumb(i){let img=P.icon(i);return img?'<img alt="" src="'+img+'">':'<span class=blank>◇</span>'}
function open(id){current=id;desk.scrollTop=0}
function ready(){
 if(!document.body.classList.contains('simple'))return true
 if(pending){desk.querySelector(':invalid')?.reportValidity();return false}
 return true
}
function mode(advanced){
 if(!ready())return
 if(advanced&&typeof current==='number'&&P.entries().includes(current))cur=current
 if(advanced&&current==='events')cur=0
 if(!advanced&&P.entries().includes(cur))current=cur
 if(!P.active(cur))cur=P.entries()[0]??2
 document.body.classList.toggle('simple',!advanced)
 $('begin').setAttribute('aria-pressed',String(!advanced));$('expert').setAttribute('aria-pressed',String(advanced))
 if(!advanced)$('type').value='both'
 show()
}
$('begin').onclick=()=>mode(false);$('expert').onclick=()=>mode(true)
function heading(k,title,desc){return '<div class=pageTitle><div><small>'+k+'</small><h1>'+txt(title)+'</h1></div><span>'+desc+'</span></div>'}
function draw(){
 pending=false
 if(typeof current==='number'&&!P.entries().includes(current))current=P.entries()[0]??'base'
 navigation()
 if(current==='base')settings()
 else if(current==='events'){
  desk.innerHTML=heading('イベント・動き','アイテムに動きをつける','')+'<div class=sheet><h2>イベントを編集する</h2><p>今は上級者モードのブロックで編集できます。かんたんモードでの組み立ては次の更新で追加予定です。</p><button id=goEvents>上級者モードで開く →</button></div>'
  $('goEvents').onclick=()=>{if(!P.active(0)){remember();P.ensureScript(p);p.docs[0]='import { world, system } from "@minecraft/server";\n'}mode(true)}
 }else if(current==='items'){
  desk.innerHTML='<div class=sheet><h2>最初のアイテムを作ろう</h2><button id=first>＋ 新しいアイテム</button></div>'
  $('first').onclick=addItem
 }else form(current)
}
function commit(m){p=m;P.setup();pending=false;check();state()}
function change(){const m={...p,files:[...paths],docs:[...p.docs],binary:{...p.binary},effects:{...p.effects},omit:[...p.omit]};return m}
function settings(){
 const b=P.read(2),r=P.read(4)
 if(!b?.header||!r?.header){desk.textContent='基本設定が読み込めません。上級者モードで内容を確認してください。';return}
 desk.innerHTML=heading('基本設定','アドオンの設定','')+'<div class="sheet settings"><h2>名前と紹介</h2><div class="art"><img src="'+(P.image('BP/pack_icon.png')||P.image('RP/pack_icon.png')||starterBase.pic)+'" alt="アドオンのアイコン"><div><b>アイコン画像</b><p>正方形の画像がおすすめです。</p><button id=choose>PNG を選ぶ</button><input hidden type=file accept="image/png" id=art></div></div><label>アドオン名<input id=packName required maxlength=80 value="'+txt(p.name)+'"></label><label>説明文<textarea id=about maxlength=500 placeholder="どんな世界で遊べる？">'+txt(b.header.description)+'</textarea></label><button id=clean>新しいアドオンを作成</button></div>'
 $('choose').onclick=()=>$('art').click();$('art').onchange=e=>picture(e.target,'base')
 $('clean').onclick=()=>$('createProject').click()
 for(const el of [$('packName'),$('about')]){
  el.onfocus=()=>el.dataset.saved=''
  el.oninput=()=>{
   const name=$('packName').value.trim()
   $('packName').setCustomValidity(name?'':'名前を入力してください')
   if(!name){pending=true;$('save').disabled=true;return}
   if(!el.dataset.saved){remember();el.dataset.saved='1'}
   p.name=name;names()
   for(let i of [2,4]){let m=P.read(i);m.header.description=$('about').value;p.docs[i]=fmt(m)}
   if(P.active(3)&&P.read(3))p.docs[3]=fmt({...P.read(3),resource_pack_name:name})
   $('projectName').querySelector('b').textContent=name;commit(p)
  }
 }
}
function newTexture(m,i,image){
 const obj=P.read(i,m),item=obj['minecraft:item'],atlas=P.read(3,m)
 if(!item||!atlas?.texture_data)throw Error('画像の設定を読み込めません。')
 const id=item.description.identifier
 let key=P.key(item),path=P.picture(i,m)
 const shared=P.entries(m).some(j=>j!==i&&(P.key(P.read(j,m)['minecraft:item'])===key||P.picture(j,m)===path))
 if(!key||!path||shared||!/^RP\/textures\/[a-z0-9_./-]+\.png$/i.test(path)||path.includes('..')){
  const base=id.replace(/[^a-z0-9_]/gi,'_').toLowerCase()
  key=base;let n=1
  while(Object.hasOwn(atlas.texture_data,key)||m.binary['RP/textures/items/'+key+'.png'])key=base+'_'+n++
  path='RP/textures/items/'+key+'.png'
  atlas.texture_data[key]={textures:path.slice(3,-4)}
  item.components??={};item.components['minecraft:icon']=key
 }
 m.docs[3]=fmt(atlas);P.use(3,m);m.docs[i]=fmt(obj)
 m.binary[path]=image.split(',')[1];if(i===1)m.pic=image
 P.wire(m)
}
async function picture(input,i){
 const file=input.files[0];input.value='';if(!file)return
 const prev=p
 try{
  if(file.type!=='image/png')throw Error('PNG 画像を選んでください')
  const img=await createImageBitmap(file),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  if(prev!==p){img.close();return}
  const size=i==='base'?256:16;canvas.width=canvas.height=size
  ctx.imageSmoothingEnabled=false;ctx.drawImage(img,0,0,size,size);img.close()
  const url=canvas.toDataURL(),m=change()
  if(i==='base')for(let pack of ['BP','RP'])m.binary[pack+'/pack_icon.png']=url.split(',')[1]
  else newTexture(m,i,url)
  remember();p=m;show()
 }catch(e){alert(e.message)}
}
function addItem(){
 try{
  const m=change(),all=P.entries(m).map(i=>info(i).id)
  let num=1
  while(all.includes('lab:item_'+num)||m.files.includes('BP/items/item_'+num+'.json')||m.binary['BP/items/item_'+num+'.json'])num++
  const obj=P.read(1,starterBase),d=obj['minecraft:item']
  d.description.identifier='lab:item_'+num;d.components['minecraft:display_name'].value='新しいアイテム '+num
  delete d.components['minecraft:icon']
  const i=P.addDoc(m,'BP/items/item_'+num+'.json',fmt(obj))
  newTexture(m,i,starterBase.pic);remember();p=m;open(i);show();$('itemName').select()
 }catch(e){alert(e.message)}
}
function form(i){
 const {id,name,c,kind}=info(i),ns=id.includes(':')?id.split(':')[0]:'lab'
 const damage=c['minecraft:damage']?.value??c['minecraft:damage']??0
 const dur=c['minecraft:durability']?.max_durability||0
 const food=c['minecraft:food']?.nutrition??4
 const stack=c['minecraft:max_stack_size']??(dur?1:64)
 const itemId=id.split(':').at(-1)
 const img=P.icon(i)||starterBase.pic
 desk.innerHTML=heading('アイテム作成',name,'')+`
 <div class="layout">
 <form id="details" class=sheet novalidate>
  <h2>アイテムの基本情報</h2>
  <div class=pair>
  <label>アイテム名<input id=itemName required maxlength=80 placeholder="クリスタルの剣" value="${txt(name)}"></label>
  <label>アイテムID<input id=itemId required maxlength=80 pattern="[a-z0-9_]+" placeholder="crystal_sword" value="${txt(itemId)}"><small>半角小文字・数字・アンダースコア</small></label>
  </div>
  <div class=art><img src="${img}" alt="見た目"><div><b>見た目</b><p>${P.icon(i)?'16 × 16 のドット絵がおすすめです。':'仮の見た目です。画像を選んでください。'}</p><button type=button id=choose>PNG を選ぶ</button><input id=art type=file accept="image/png" hidden></div></div>
  <hr>
  <h2>種類と性能</h2>
  <div class=pair>
  <label>種類<select id=kind>${select(modes,kind)}</select></label>
  <label>最大スタック数<select id=stack>${select(Object.fromEntries([...new Set([1,16,64,stack])].map(x=>[x,x+' 個'])),stack)}</select></label>
  </div>
  <div class=pair>
  <label>オフハンド（反対の手）に持てる<select id=offHand>${select({false:'いいえ',true:'はい'},c['minecraft:allow_off_hand']?.value??c['minecraft:allow_off_hand']??false)}</select></label>
  <label>レア度<select id=rarity>${select({common:'普通',uncommon:'少し珍しい',rare:'レア',epic:'とても珍しい'},c['minecraft:rarity']?.value??c['minecraft:rarity']??'common')}</select></label>
  </div>
  <div id=gear>
  <div class=pair><label>攻撃力（追加ダメージ）<input id=damage type=number min=0 max=127 required value="${txt(damage)}"><input type=range aria-label="攻撃力" id=strength min=0 max=127 value="${txt(damage)}"></label>
  <label>耐久値<input id=durability type=number required min=0 max=32767 value="${txt(dur)}"><small>0 で壊れない設定になります。</small></label></div>
  </div>
  <div id=edible><div class=pair>
  <label>満腹度回復量<input id=nutrition type=number min=1 max=20 required value="${txt(food)}"><small>2 で満腹度のマーク 1 個分</small></label>
  <label>食べたときの効果<select id=effect>${select(effects,p.effects[id]||'')}</select><small>効果は 10 秒間続きます。</small></label>
  </div></div>
  <div role=alert id=issue></div>
 </form>
 <div class=preview><small>プレビュー</small><div class=stage><img alt="" src="${img}"></div><div class=caption><b id=caption></b><div id=summary></div></div>
 <div class=obtain><b>ゲームで手に入れる</b><p>チートを有効にしたワールドで、チャットに貼り付けてください。</p><button id=give>入手コマンドをコピー</button></div></div>
 </div>`
 $('details').onsubmit=e=>e.preventDefault()
 $('choose').onclick=()=>{if(ready())$('art').click()}
 $('art').onchange=e=>picture(e.target,i)
 $('give').onclick=async()=>{const cmd='/give @s '+info(i).id+' 1';try{await navigator.clipboard.writeText(cmd);$('give').textContent='コピーしました'}catch{prompt('入手コマンド',cmd)}}
 function preview(){
  const kind=$('kind').value,food=kind==='food',gear=['sword','tool'].includes(kind)
  $('edible').hidden=!food;$('gear').hidden=!gear
  $('nutrition').disabled=!food
  for(let k of ['damage','durability','strength'])$(k).disabled=!gear
  $('stack').disabled=gear&&+$('durability').value>0
  if($('stack').disabled)$('stack').value='1'
  $('caption').textContent=$('itemName').value;desk.querySelector('h1').textContent=$('itemName').value
  $('summary').textContent=modes[kind]+'　·　'+$('stack').value+' 個'+(gear?'　·　攻撃力 +'+$('damage').value:food?'　·　満腹度 +'+$('nutrition').value:'')
 }
 let edited=new Set(),last
 function apply(e){
  const el=e.target,k=el.id
  if(k==='art')return
  edited.add(k)
  if(k==='kind'){
   const g=['tool','sword'].includes(el.value)
   $('damage').value=el.value==='sword'?6:el.value==='tool'?2:0
   $('durability').value=g?250:0;$('stack').value=g?'1':'64'
  }
  if(k==='strength')$('damage').value=el.value
  else $('strength').value=$('damage').value
  preview()
  const local=$('itemId').value,full=ns+':'+local,n=$('itemName').value.trim()
  $('itemId').setCustomValidity(!/^[a-z0-9_]+$/.test(local)?'ID には半角小文字・数字・アンダースコアを使ってください。':P.entries().some(j=>j!==i&&info(j).id===full)?'同じ ID のアイテムがあります。':'')
  $('itemName').setCustomValidity(n?'':'アイテム名を入力してください。')
  const bad=$('details').querySelector(':invalid')
  function fail(msg){pending=true;$('issue').textContent=msg;$('save').disabled=true;$('state').textContent='入力を確認してください'}
  if(bad)return fail(bad.validationMessage)
  try{
   const m=change(),obj=P.read(i,m),item=obj['minecraft:item'],c=item.components??={},old=item.description.identifier
   const kind=$('kind').value,changed=edited.has('kind')
   if(edited.has('offHand'))c['minecraft:allow_off_hand']=$('offHand').value==='true'
   if(edited.has('rarity'))c['minecraft:rarity']=$('rarity').value
   if(edited.has('itemName'))c['minecraft:display_name']={value:n}
   if(edited.has('itemId')&&old!==full){
    item.description.identifier=full
    m.docs[0]=m.docs[0].replaceAll('give @s '+old+' ',()=> 'give @s '+full+' ').replaceAll(q(old),()=>q(full))
   }
   if(changed||edited.has('stack')||edited.has('durability'))c['minecraft:max_stack_size']=+$('stack').value
   if(changed){
    for(let key of ['food','use_modifiers','use_animation','hand_equipped','digger','damage','durability'])delete c['minecraft:'+key]
    if(['tool','sword'].includes(kind))c['minecraft:hand_equipped']=true
    if(kind==='tool')c['minecraft:digger']={use_efficiency:true,destroy_speeds:[{block:'minecraft:stone',speed:6}]}
   }
   if(['sword','tool'].includes(kind)){
    const attack=+$('damage').value,dur=+$('durability').value
    if(changed||edited.has('strength')||edited.has('damage')){
     if(attack)c['minecraft:damage']=attack
     else delete c['minecraft:damage']
    }
    if(changed||edited.has('durability')){
     if(dur)c['minecraft:durability']={...c['minecraft:durability'],max_durability:dur}
     else delete c['minecraft:durability']
    }
   }
   if(kind==='food'&&(changed||edited.has('nutrition'))){
    c['minecraft:food']={saturation_modifier:0.6,...c['minecraft:food'],nutrition:+$('nutrition').value}
    c['minecraft:use_animation']='eat'
    c['minecraft:use_modifiers']={use_duration:1.6,movement_modifier:0.35,...c['minecraft:use_modifiers']}
   }
   const effect=kind==='food'?$('effect').value:''
   if(effect!==(m.effects[old]||'')||old!==full&&m.effects[old]){
    delete m.effects[old];if(effect)m.effects[full]=effect;P.effects(m)
   }
   m.docs[i]=fmt(obj)
   if(last!==el||el.tagName==='SELECT')remember()
   last=el;edited.clear();$('issue').textContent='';commit(m)
   navigation()
  }catch(e){fail(e.message)}
 }
 $('details').addEventListener('input',apply)
 $('details').addEventListener('focusout',()=>last=null)
 preview()
}
return {newTexture,draw,mode,picture,open,ready}
})()


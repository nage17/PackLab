const bedrockFields=(()=>{
 const labels={
 allow_off_hand:'オフハンド（反対の手）に持てる',can_destroy_in_creative:'クリエイティブでブロックを壊せる',should_despawn:'時間がたつと消える',stacked_by_data:'同じデータのものだけ重ねる',liquid_clipped:'液体を対象にできる',hover_text_color:'名前の文字色',rarity:'レア度',max_stack_size:'一度に持てる数',hand_equipped:'道具のように手に持つ',glint:'キラキラ光らせる',use_animation:'使うときの動作',enchantable:'エンチャントの設定',wearable:'装備の設定',slot:'装備する場所',protection:'防御力',hides_player_location:'プレイヤーの位置を隠す',damage_chance:'耐久値が減る確率',min:'最小値',max:'最大値',cooldown:'再び使えるまでの時間',duration:'続く時間（秒）',repairable:'修理の設定',repair_items:'修理に使う材料',repair_amount:'修理で回復する量',projectile:'飛んでいくもの',projectile_entity:'飛ばすものの ID',shooter:'発射の設定',ammunition:'使う弾',throwable:'投げ方の設定',launch_power_scale:'投げる強さ',max_draw_duration:'最大のため時間',scale_power_by_draw_duration:'ためた時間で強さを変える',use_ammo:'弾を消費する',use_offhand:'反対の手の弾を使う',use_in_creative:'クリエイティブでも消費する',block_placer:'ブロックを置く',entity_placer:'生き物を出す',use_on:'使えるブロック',dispense_on:'発射装置で使えるブロック',dyeable:'染色できる',default_color:'初期の色',fuel:'燃料の設定',bundle_interaction:'まとめて収納する',storage_item:'収納の設定',storage_weight_limit:'収納できる重さの上限',custom_components:'追加した機能',interact_button:'操作ボタンを表示',record:'レコード',sound_event:'再生する音',comparator_signal:'出力する信号の強さ',allow_offhand:'オフハンド（反対の手）に持てる',can_always_eat:'満腹でも食べられる',using_converts_to:'使用後に残るもの',effects:'追加する効果',amplifier:'効果の強さ',chance:'発動する確率',remove_effects:'取り除く効果',is_hidden_in_commands:'コマンドの候補に表示しない',is_experimental:'実験機能を使う',is_spawnable:'スポーンエッグで出現できる',is_summonable:'コマンドで呼び出せる',collision_box:'ぶつかる範囲',selection_box:'選択できる範囲',light_emission:'放つ光の強さ',light_dampening:'光を弱める強さ',friction:'滑りにくさ',destructible_by_mining:'採掘で壊せる',seconds_to_destroy:'壊すのにかかる秒数',destructible_by_explosion:'爆発で壊せる',explosion_resistance:'爆発への強さ',material_instances:'面ごとの見た目',render_method:'描画方法',texture:'画像',ambient_occlusion:'隅を暗くする',face_dimming:'面に陰影をつける',transformations:'形の変更',transformation:'形の変更',translation:'位置の移動',scale:'大きさの倍率',states:'状態',permutations:'状態に応じた変化',condition:'適用する条件',traits:'ブロックの特性',map_color:'地図上の色',flammable:'燃えやすさ',health:'体力',movement:'移動速度',physics:'物理の設定',has_gravity:'重力を受ける',has_collision:'ほかのものとぶつかる',type_family:'生き物の仲間',family:'仲間の名前',attack:'攻撃',attack_damage:'攻撃力',damage:'ダメージ',priority:'優先度',follow_range:'追いかける距離',target:'対象',subject:'判定する相手',operator:'比べ方',test:'調べること',event:'きっかけ',entity:'生き物',sound:'音',pitch:'音の高さ',volume:'音量',loop:'繰り返す',animation_length:'再生時間（秒）',position:'位置',visible_bounds_width:'表示範囲の幅',visible_bounds_height:'表示範囲の高さ',visible_bounds_offset:'表示範囲のずれ',mirror:'左右を反転',inflate:'ふくらみ',render_controllers:'見た目の切り替え',capabilities:'利用する機能',scope:'適用範囲',pack_scope:'使える範囲',product_type:'パックの種類',enabled:'有効にする',description:'説明',input:'材料',output:'完成品',unlock:'レシピを覚える条件',recipe_furnace:'かまどのレシピ',recipe_brewing_mix:'醸造のレシピ',recipe_smithing_transform:'鍛冶台のレシピ',base:'元のアイテム',addition:'追加の材料',template:'型紙',off_hand:'反対の手',main_hand:'利き手'
 }
 const meaning={'minecraft:allow_off_hand':'「はい」にすると、利き手とは反対の手の装備枠にも入れられます。','minecraft:rarity':'レア度によってアイテム名の色が変わります。'}
 const enums={
  rarity:{common:'普通',uncommon:'少し珍しい',rare:'レア',epic:'とても珍しい'},
  use_animation:{none:'動作なし',eat:'食べる',drink:'飲む',bow:'弓を引く',crossbow:'クロスボウを構える',spear:'投げる構え',block:'防ぐ',spyglass:'のぞく',brush:'ブラシを使う'},
  category:{items:'アイテム',equipment:'装備',construction:'建築',nature:'自然',none:'表示しない'},
  render_method:{opaque:'不透明',alpha_test:'透明な部分を切り抜く',blend:'半透明',double_sided:'両面を表示'},
  pack_scope:{world:'ワールド',global:'全体',any:'どちらでも'},
  language:{javascript:'JavaScript（動きのプログラム）'},
  hover_text_color:{black:'黒',dark_blue:'紺',dark_green:'深緑',dark_aqua:'青緑',dark_red:'深紅',dark_purple:'濃い紫',gold:'金',gray:'灰色',dark_gray:'濃い灰色',blue:'青',green:'緑',aqua:'水色',red:'赤',light_purple:'明るい紫',yellow:'黄',white:'白'},
  max_stack_size:Object.fromEntries(Array.from({length:64},(_,i)=>[i+1,(i+1)+' 個'])),
  light_emission:Object.fromEntries(Array.from({length:16},(_,i)=>[i,i+' 段階'])),
  light_dampening:Object.fromEntries(Array.from({length:16},(_,i)=>[i,i+' 段階']))
 }
 const equipment={'slot.armor.head':'頭','slot.armor.chest':'胸','slot.armor.legs':'脚','slot.armor.feet':'足','slot.armor.body':'体','slot.weapon.offhand':'オフハンド（反対の手）'}
 const enchant={sword:'剣',bow:'弓',pickaxe:'つるはし',armor_head:'ヘルメット',armor_torso:'胸当て',armor_legs:'レギンス',armor_feet:'ブーツ'}
 const short=k=>(k||'').replace(/^minecraft:/,'')
 function choices(key,parent,box){
  let pk=short(parent?.dataset.key),k=key==='value'?pk:short(key)
  if(k==='category'&&pk!=='menu_category')return
  if(k==='type'&&box.closest('[data-key="modules"]'))return {data:'動き・ルール',resources:'画像・音声',script:'プログラム',world_template:'ワールドのひな形'}
  if(k==='slot')return pk==='wearable'?equipment:pk==='enchantable'?enchant:null
  if(k==='icon'||pk==='textures'&&box.closest('[data-key="minecraft:icon"]'))return Object.fromEntries(Object.keys(project.read(3)?.texture_data||{}).map(v=>[v,'画像：'+v]))
  if(k==='entry'&&box.closest('[data-key="modules"]'))return Object.fromEntries(paths.filter((x,i)=>project.active(i)&&project.script(i)&&x.startsWith('BP/')).map(v=>[v.slice(3),v.slice(3)]))
  if(k==='item'&&project.entries().length)return Object.fromEntries(project.entries().map(i=>{const def=project.read(i)['minecraft:item'];return [def.description.identifier,def.components?.['minecraft:display_name']?.value||def.description.identifier]}))
  if(Object.hasOwn(enums,k))return enums[k]
 }
 function title(key,parent){
  const k=short(key),pk=short(parent?.dataset.key)
  if(k==='value'&&Object.hasOwn(labels,pk))return labels[pk]
  if(k==='category'&&pk==='cooldown')return '待ち時間を共有するグループ'
  if(k==='slot'&&pk==='enchantable')return 'エンチャントの種類'
  if(k==='type'&&parent?.closest('[data-key="modules"]'))return '機能の種類'
  if(Object.hasOwn(labels,k))return labels[k]
 }
 return {title,meaning,choices}
})()
const additions=(()=>{
 const dlg=$('addFileDialog'),kind=$('fileKind'),name=$('addName'),group=$('filePlace'),upload=$('localFiles')
 const kinds={
  item:['アイテム','BP/items/','crystal','.json'],
  script:['動き・イベント（JavaScript）','BP/scripts/','main','.js'],
  recipe:['作業台のレシピ','BP/recipes/','recipe','.json'],
  bp:['動きの設定（JSON）','BP/','settings','.json'],
  rp:['見た目の設定（JSON）','RP/','settings','.json'],
  import:['端末からファイルを追加','','','']
 }
 for(const [v,[label]] of Object.entries(kinds))kind.add(new Option(label,v))
 const folders={'BP/scripts/':'動き・イベント','BP/items/':'アイテム','BP/recipes/':'レシピ','BP/entities/':'生き物','BP/blocks/':'ブロック','BP/':'動きのパック直下','RP/textures/items/':'アイテム画像','RP/textures/':'画像','RP/models/':'モデル','RP/entity/':'生き物の見た目','RP/animations/':'アニメーション','RP/sounds/':'サウンド','RP/':'見た目のパック直下'}
 for(const [v,label] of Object.entries(folders))group.add(new Option(label,v))
 const exists=(m,path)=>m.files.some((file,i)=>project.active(i,m)&&file.toLowerCase()===path.toLowerCase())||Object.keys(m.binary).some(file=>file.toLowerCase()===path.toLowerCase())
 function path(){
  const [,dir,,ext]=kinds[kind.value]
  let val=name.value.trim()
  return dir+val+(val.endsWith(ext)?'':ext)
 }
 function preview(){
  $('addError').textContent=''
  $('pathHint').textContent=kind.value==='import'?group.value+(upload.files.length?Array.from(upload.files,f=>f.name).join('、'):''):path()
 }
 function change(){
  const type=kind.value,importing=type==='import'
  $('uploadArea').hidden=!importing;$('filenameArea').hidden=importing
  name.disabled=importing;upload.disabled=!importing
  let [,dir,base,ext]=kinds[type]
  if(type==='script'&&project.active(0))base='event'
  let i=1,val=base
  while(!importing&&exists(p,dir+val+ext))val=base+'_'+i++
  name.value=val;upload.value='';preview()
 }
 kind.onchange=change;group.onchange=preview;name.oninput=preview
 upload.onchange=()=>{
  const f=upload.files[0]
  if(f&&/\.m?js$/i.test(f.name))group.value='BP/scripts/'
  if(f&&/\.png$/i.test(f.name))group.value='RP/textures/items/'
  preview()
 }
 function launch(){
  if(!studio.ready())return
  kind.value='script';change();dlg.showModal();name.select()
 }
 $('appendFile').onclick=launch;$('addFromTree').onclick=launch
 $('cancelFile').onclick=()=>dlg.close()
 $('fileCreator').onsubmit=async e=>{
  e.preventDefault()
  const m=structuredClone(p),indices=[],type=kind.value
  $('doAdd').disabled=true
  try{
   function put(file,source){
    project.checkPath(file)
    if(exists(m,file))throw Error(file+' は既にあります。別のファイル名にしてください。')
    if(source.length>150000)throw Error('編集用のファイルは15万文字までです。')
    const js=/\.m?js$/i.test(file)
    if(!js){
     const obj=JSON.parse(source)
     if(file.startsWith('BP/items/')){
      const id=obj?.['minecraft:item']?.description?.identifier
      if(!id||project.entries(m).some(i=>project.read(i,m)['minecraft:item'].description.identifier===id))throw Error('アイテム ID が未入力か、すでに使われています。')
     }
    }
    const i=project.addDoc(m,file,source)
    indices.push(i)
    if(js&&file.startsWith('BP/scripts/')){
     if(!project.active(0,m)&&i!==0){
      ;[m.files[0],m.files[i]]=[m.files[i],m.files[0]]
      ;[m.docs[0],m.docs[i]]=[m.docs[i],m.docs[0]]
      m.omit.push(i);indices[indices.length-1]=0
     }
     project.ensureScript(m)
    }
    return i
   }
   if(type==='import'){
    const files=[...upload.files],dir=group.value
    if(!files.length)throw Error('追加するファイルを選んでください。')
    if(files.reduce((n,f)=>n+f.size,0)>24*1024*1024)throw Error('合計24MB以内で選んでください。')
    for(const file of files){
     const dest=dir+file.name
     project.checkPath(dest)
     if(exists(m,dest))throw Error(dest+' は既にあります。')
     if(/\.(json|m?js)$/i.test(dest))put(dest,await file.text())
     else m.binary[dest]=project.encode(new Uint8Array(await file.arrayBuffer()))
    }
   }else{
    const file=path(),base=file.slice(kinds[type][1].length,-kinds[type][3].length)
    if(!/^[a-z0-9_][a-z0-9_./-]*$/i.test(base)||base.includes('..')||base.endsWith('/'))throw Error('ファイル名は半角英数字・_・- などで入力してください。')
    const slug=base.toLowerCase().replace(/[^a-z0-9_]/g,'_')
    if(type==='item'){
     const obj=project.read(1,starterBase),item=obj['minecraft:item']
     item.description.identifier='lab:'+slug
     item.components['minecraft:display_name'].value=base
     item.components['minecraft:allow_off_hand']=false
     delete item.components['minecraft:icon']
     const i=put(file,fmt(obj))
     studio.newTexture(m,i,starterBase.pic)
    }else if(type==='script')put(file,'import { world, system } from "@minecraft/server";\n')
    else if(type==='recipe')put(file,fmt({format_version:'1.20.10','minecraft:recipe_shapeless':{description:{identifier:'lab:'+slug},tags:['crafting_table'],ingredients:[{item:'minecraft:stone'}],result:{item:'minecraft:cobblestone',count:1}}}))
    else put(file,'{}')
   }
   if(!dlg.open)return
   remember();p=m;project.setup();dlg.close()
   if(indices.length){
    cur=indices[0];studio.open('base');blocks.scrollTop=0;studio.mode(true)
   }else show()
   notice('追加しました：'+(type==='import'?upload.files.length+' ファイル':paths[cur]))
  }catch(err){$('addError').textContent=err.message}
  finally{$('doAdd').disabled=false}
 }
 let timeout
 function notice(text){
  $('fileNotice').textContent=text;$('fileNotice').hidden=false;clearTimeout(timeout)
  timeout=setTimeout(()=>$('fileNotice').hidden=true,4000)
 }
 return {launch,notice}
})()
const blockMove=(()=>{
 const selector='.piece,[data-order]'
 let state=null,skip=false
 const containers=()=>[...blocks.querySelectorAll(':scope > .piece,:scope > .jsonRoot')]
 function render(){
  blocks.querySelectorAll('.grip,.jsonGrip').forEach(el=>el.draggable=false)
  const offsets=p.positions?.[paths[cur]]||[]
  containers().forEach((el,i)=>{
   if(offsets[i]){
    const [x,y]=offsets[i]
    el.style.translate=x+'px '+y+'px'
    el.classList.add('placed')
   }
  })
 }
 function savePositions(items){
  p.positions??={}
  p.positions[paths[cur]]=items
  storage.save()
 }
 $('arrange').onclick=()=>{
  containers().forEach(el=>{el.style.translate='';el.classList.remove('placed')})
  savePositions([]);blocks.scrollTo(0,0)
 }
 function clear(){
  if(!state)return
  state.el.classList.remove('movingBlock')
  state.ghost?.remove()
  blocks.querySelectorAll('.target,.insertBefore,.insertAfter').forEach(x=>x.classList.remove('target','insertBefore','insertAfter'))
  document.body.classList.remove('moving','dragBlock')
  state=null
 }
 blocks.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||blocks.inert||e.target.closest('input,button,select,textarea,summary,.termHelp,.jsonHint'))return
  const el=e.target.closest(selector)
  if(!el)return
  const r=el.getBoundingClientRect()
  state={el,id:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,rect:r,zoom:parseFloat(getComputedStyle(blocks).zoom)||1}
 })
 function point(e){
  const s=state
  if(!s||s.id!==e.pointerId)return
  if(!s.el.isConnected||blocks.inert){clear();return}
  if(!s.ghost){
   if(Math.hypot(e.clientX-s.x,e.clientY-s.y)<5)return
   blocks.setPointerCapture(s.id)
   s.ghost=document.createElement('div')
   s.ghost.classList.add('carry')
   s.ghost.inert=true
   s.ghost.style.cssText='width:'+s.rect.width+'px'
   const name=s.el.querySelector('.jsonLabel')?.textContent||s.el.querySelector('.tile>.row')?.innerText.split('\n').filter(v=>/[ぁ-んァ-ヶ一-龠a-zA-Z]/.test(v))[0]||'ブロック'
   s.ghost.textContent='⠿　'+name
   s.ghost.style.background=s.el.querySelector('.tile')?getComputedStyle(s.el.querySelector('.tile')).backgroundColor:getComputedStyle(s.el).backgroundColor
   document.body.append(s.ghost)
   s.el.classList.add('movingBlock')
   document.body.classList.add('dragBlock')
   if(project.script())document.body.classList.add('moving')
  }
  e.preventDefault()
  s.ghost.style.left=e.clientX+12+'px';s.ghost.style.top=e.clientY+6+'px'
  const b=blocks.getBoundingClientRect()
  const inside=e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom
  s.target?.classList.remove('target','insertBefore','insertAfter')
  s.target=null;s.free=false
  if(!inside)return
  if(e.clientY<b.top+24)blocks.scrollTop-=12
  if(e.clientY>b.bottom-24)blocks.scrollTop+=12
  let hit=document.elementFromPoint(e.clientX,e.clientY)
  const blank=hit===blocks||hit?.closest('.movingBlock')
  if(s.el.parentElement===blocks&&(blank||e.altKey)){
   s.free=true
   return
  }
  if(project.script()){
   const sibling=hit?.closest('.piece')
   if(sibling&&sibling!==s.el&&sibling.parentElement===s.el.parentElement){
    const slot=+sibling.dataset.start>+s.el.dataset.start?sibling.nextElementSibling:sibling.previousElementSibling
    if(slot?.matches('.slot')){
     s.target=slot;slot.classList.add('target');return
    }
   }
   let best=Infinity
   for(const slot of blocks.querySelectorAll('.slot')){
    if(s.el.contains(slot)||!slot.getClientRects().length)continue
    const r=slot.getBoundingClientRect()
    const dist=Math.abs(e.clientY-(r.top+r.bottom)/2)+Math.max(0,r.left-e.clientX,e.clientX-r.right)
    if(dist<best){best=dist;s.target=slot}
   }
   s.target?.classList.add('target')
  }else{
   let to=hit?.closest('[data-order]')
   while(to&&to.parentElement!==s.el.parentElement)to=to.parentElement.closest('[data-order]')
   if(!to||to===s.el)return
   const siblings=[...to.parentElement.querySelectorAll(':scope > [data-order]')]
   s.index=siblings.indexOf(to);s.target=to
   to.classList.add(s.index>siblings.indexOf(s.el)?'insertAfter':'insertBefore')
  }
 }
 window.addEventListener('pointermove',point,{passive:false})
 window.addEventListener('pointerup',e=>{
  if(!state||state.id!==e.pointerId)return
  if(!state.ghost){clear();return}
  point(e)
  const s=state
  if(!s)return
  skip=true;setTimeout(()=>skip=false,50)
  clear()
  if(s.free){
   const i=containers().indexOf(s.el)
   if(i<0)return
   const positions=[...(p.positions?.[paths[cur]]||[])]
   s.el.style.translate='none'
   const base=s.el.getBoundingClientRect(),rect=blocks.getBoundingClientRect()
   const x=Math.max(rect.left+3-blocks.scrollLeft*s.zoom,e.clientX-s.dx)-base.left
   const y=Math.max(rect.top+3-blocks.scrollTop*s.zoom,e.clientY-s.dy)-base.top
   positions[i]=[Math.round(x/s.zoom),Math.round(y/s.zoom)]
   savePositions(positions);render()
  }else if(s.target){
   if(project.script()){
    const {pos,depth,player}=s.target.dataset
    savePositions([])
    request('drop',{pos:+pos,depth:+depth,player:player==='true',start:+s.el.dataset.start,end:+s.el.dataset.end})
   }else actions[+s.el.dataset.order](s.index)
  }else if(s.el.parentElement!==blocks)additions.notice(project.script()?'つなぎたい場所の黄色い線に重ねてください':'同じまとまりの中のブロックに重ねてください')
 })
 window.addEventListener('pointercancel',clear)
 window.addEventListener('blur',clear)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')clear()})
 blocks.addEventListener('click',e=>{if(skip){e.stopImmediatePropagation();e.preventDefault()}},true)
 return {render}
})()


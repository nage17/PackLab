const workspace=(()=>{
 let size=85
 try{size=Number(localStorage.packlabScale)||85}catch{}
 function scale(n){
  size=Math.max(60,Math.min(130,n))
  blocks.style.zoom=size+'%'
  $('scaleValue').textContent=size+'%'
  $('smaller').disabled=size<=60;$('bigger').disabled=size>=130
  try{localStorage.packlabScale=String(size)}catch{}
 }
 $('smaller').onclick=()=>scale(size-5)
 $('bigger').onclick=()=>scale(size+5)
 $('scaleValue').onclick=()=>scale(85)
 scale(size)
 const dialog=$('newDialog')
 $('createProject').onclick=()=>{
  $('newName').value='新しいアドオン';$('newDescription').value=''
  $('newName').setCustomValidity('');dialog.showModal();$('newName').select()
 }
 $('cancelCreate').onclick=()=>dialog.close()
 $('newName').oninput=()=>$('newName').setCustomValidity('')
 $('newForm').onsubmit=e=>{
  e.preventDefault()
  const name=$('newName').value.trim()
  if(!name){$('newName').setCustomValidity('名前を入力してください');$('newName').reportValidity();return}
  const next=project.blank()
  next.name=name
  for(const i of [2,4]){
   const m=project.read(i,next)
   m.header.name=name+(i===2?' BP':' RP')
   m.header.description=$('newDescription').value.trim()||name
   next.docs[i]=fmt(m)
  }
  remember();p=next;cur=2;project.setup()
  dialog.close();studio.open('base');document.body.classList.remove('visual')
  $('mode').textContent='コードを隠す'
  studio.draw();studio.mode(false)
  $('newItem').focus()
 }
 const main=document.querySelector('main'),handle=$('split')
 let ratio=0.52
 function resize(value){
  ratio=Math.max(.2,Math.min(.80,value))
  main.style.setProperty('--a',ratio+'fr')
  main.style.setProperty('--b',(1-ratio)+'fr')
  handle.setAttribute('aria-valuenow',Math.round(ratio*100))
 }
 resize(ratio)
 handle.onpointerdown=e=>{
  handle.setPointerCapture(e.pointerId)
  main.classList.add('resizing')
 }
 handle.onpointermove=e=>{
  if(!handle.hasPointerCapture(e.pointerId))return
  const a=handle.previousElementSibling.getBoundingClientRect(),b=handle.nextElementSibling.getBoundingClientRect()
  resize((e.clientX-a.left-handle.offsetWidth/2)/(a.width+b.width))
 }
 handle.onlostpointercapture=()=>main.classList.remove('resizing')
 handle.ondblclick=()=>resize(.52)
 handle.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();resize(ratio+(e.key==='ArrowLeft'?-.04:.04))}
 }
 function shift(dir){
  const text=code.value,lines=text.split('\n'),start=code.selectionStart,end=code.selectionEnd
  const a=text.slice(0,start).split('\n').length-1
  const trailing=end>start&&text[end-1]==='\n'
  const b=text.slice(0,end-(trailing?1:0)).split('\n').length-1
  const backward=code.selectionDirection
  const offset=i=>i?lines.slice(0,i).join('\n').length+1:0
  let lo=start,hi=end
  code.focus({preventScroll:true})
  if(dir==='up'||dir==='down'){
   const up=dir==='up'
   if(up?a===0:b===lines.length-1)return
   const delta=up?-(lines[a-1].length+1):lines[b+1].length+1
   if(up)lines.splice(b,0,lines.splice(a-1,1)[0])
   else lines.splice(a,0,lines.splice(b+1,1)[0])
   lo+=delta;hi+=delta
  }else{
   const from=offset(a),to=offset(b)
   let delta=0
   for(let i=a;i<=b;i++){
    const change=dir==='right'?2:-(lines[i].match(/^(?:\t| {1,2})/)?.[0].length||0)
    lines[i]=change>0?'  '+lines[i]:lines[i].slice(-change)
    if(i===a)lo=Math.max(from,start+change)
    hi=trailing?end+delta+change:Math.max(to+delta,end+delta+change)
    delta+=change
   }
  }
  let result=lines.join('\n')
  if(!project.script()&&(dir==='up'||dir==='down')){
   try{JSON.parse(result)}catch{
    try{
     JSON.parse(text)
     const top=dir==='up'?a-1:a, bottom=dir==='up'?b:b+1
     const missing=dir==='up'?bottom-1:top
     if(!lines[missing].trimEnd().endsWith(',')&&lines[bottom].trimEnd().endsWith(',')){
      lines[missing]=lines[missing].trimEnd()+','
      lines[bottom]=lines[bottom].trimEnd().slice(0,-1)
      let fixed=lines.join('\n')
      JSON.parse(fixed);result=fixed
      if(dir==='down'){lo++;hi++}else if(trailing)hi++
     }
    }catch{}
   }
  }
  if(result===text)return
  assist.unselect()
  code.value=result
  code.setSelectionRange(lo,hi,backward)
  update(result)
  const line=a+(dir==='up'?-1:dir==='down'?1:0),y=line*25+20
  if(y<code.scrollTop||y+25>code.scrollTop+code.clientHeight)code.scrollTop=Math.max(0,y-40)
  sync()
 }
 for(const btn of $('lineTools').querySelectorAll('button')){
  btn.onmousedown=e=>e.preventDefault()
  btn.onclick=()=>shift(btn.dataset.shift)
 }
 code.addEventListener('keydown',e=>{
  if(e.isComposing||e.ctrlKey||e.metaKey)return
  let dir=e.altKey?({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'})[e.key]:e.key==='Tab'?(e.shiftKey?'left':'right'):null
  if(e.key==='Escape')$('copy').focus()
  if(dir){e.preventDefault();shift(dir)}
 })
 const names={
 'format_version':'データの対応バージョン','minecraft:item':'アイテムの設定','minecraft:block':'ブロックの設定','minecraft:entity':'生き物の設定','minecraft:client_entity':'生き物の見た目',
 'identifier':'ゲーム内の ID','menu_category':'クリエイティブでの分類','category':'表示する場所','group':'分類の名前','components':'見た目と性能','component_groups':'切り替える性質','events':'きっかけと動き','conditions':'実行する条件','filters':'条件を絞り込む',
 'minecraft:display_name':'表示する名前','minecraft:icon':'アイテムの画像','minecraft:max_stack_size':'一度に持てる数','minecraft:damage':'攻撃力を追加','minecraft:durability':'壊れるまでの強さ','max_durability':'耐久値','minecraft:hand_equipped':'道具のように手に持つ','minecraft:food':'食べたとき','nutrition':'満腹度を回復','saturation_modifier':'満腹が続く度合い','can_always_eat':'満腹でも食べられる','minecraft:use_modifiers':'使い方','use_duration':'使う時間（秒）','movement_modifier':'使用中の移動速度','minecraft:use_animation':'使うときの動作','minecraft:digger':'ブロックを掘る','destroy_speeds':'壊す速さの設定','speed':'速さ','block':'対象のブロック','use_efficiency':'効率強化を使う','minecraft:glint':'キラキラ光らせる',
 'header':'アドオンの基本設定','name':'名前','description':'説明文','uuid':'パックを見分ける番号','version':'バージョン','min_engine_version':'遊べる最小バージョン','modules':'使う機能','dependencies':'一緒に使うパックや機能','type':'種類','entry':'最初に動かすファイル','language':'使用する言語','module_name':'機能の名前','metadata':'作者と配布情報','authors':'作者','license':'利用条件','resource_pack_name':'画像パックの名前','texture_name':'画像のまとめ方','texture_data':'画像の一覧','textures':'画像の場所','texture_width':'画像の幅','texture_height':'画像の高さ','default':'通常の見た目','minecraft:geometry':'立体モデル','bones':'体のパーツ','cubes':'形を作る箱','pivot':'回転の中心','origin':'開始位置','rotation':'回転角度','size':'大きさ','uv':'画像の切り取り位置','parent':'つながるパーツ','animations':'アニメーション','geometry':'モデル','materials':'材質','value':'設定する値','items':'アイテム一覧','result':'できあがるもの','count':'個数','item':'アイテム','tags':'目印','pattern':'材料の並べ方','ingredients':'材料','key':'材料の記号','minecraft:recipe_shaped':'作業台のレシピ','minecraft:recipe_shapeless':'順番自由のレシピ'
 }
 const meanings={
  format_version:'このデータを読むための形式です。通常はそのままで大丈夫です。',
  identifier:'例：lab:crystal。ほかのアイテムと重ならない名前にします。',
  'minecraft:max_stack_size':'1 マスにまとめられる個数です。1〜64 で指定します。',
  uuid:'別のパックとのつながりに使うので、普段は変更しません。',
  'minecraft:icon':'画像一覧で付けた名前をここで選びます。',
  textures:'画像の場所を拡張子なしで指定します。',nutrition:'2 で満腹度マーク 1 個分です。',bones:'パーツごとに位置や回転を決めます。',pivot:'この位置を中心にパーツが回転します。'
 }
 const keys=$('rawKeys'),fold=$('foldAll')
 let detailed=false
 keys.onclick=()=>{
  detailed=!detailed;blocks.classList.toggle('withKeys',detailed)
  keys.textContent=detailed?'キーと型を隠す':'キーと型を表示'
 }
 fold.onclick=()=>{
  const groups=[...blocks.querySelectorAll('.group')]
  let open=!groups.some(g=>g.open&&(!g.parentElement.classList.contains('jsonRoot')||groups.length===1))
  groups.forEach(g=>g.open=open||(groups.length>1&&g.parentElement.classList.contains('jsonRoot')))
  fold.textContent=open?'折りたたむ':'すべて開く'
 }
 function button(label,fn,title){
  let el=document.createElement('button');el.textContent=label;el.type='button';el.onclick=fn;el.title=title||label;el.setAttribute('aria-label',el.title);return el
 }
 function titleFor(box,parent){
  const key=box.dataset.key,pk=parent?.dataset.key
  if(!parent)return cur===2?'動きのパック':cur===4?'見た目のパック':cur===3?'アイテムと画像をつなぐ':project.entries().includes(cur)?'アイテムを作る':'ファイルの設定'
  if(parent.classList.contains('jarr')){
   const i=Number(key)
   if(['pivot','origin','rotation','size'].includes(pk))return ['横（X）','高さ（Y）','奥行き（Z）'][i]||'位置 '+(i+1)
   if(['version','min_engine_version'].includes(pk))return ['大きな変更','小さな変更','修正番号'][i]||'番号 '+(i+1)
   return (({bones:'パーツ',cubes:'箱',modules:'機能',dependencies:'必要なもの'})[pk]||'項目')+' '+(i+1)
  }
  if(key==='description'&&box.classList.contains('jobj'))return '名前と分類'
  if(key==='value'&&pk==='minecraft:display_name')return 'ゲームに表示する名前'
  if(key==='value'&&pk==='minecraft:damage')return '追加ダメージ'
  if(pk==='texture_data')return '画像：'+key
  return Object.hasOwn(names,key)?names[key]:key.replace(/^minecraft:/,'').replaceAll('_',' ')
 }
 let moving=null,hover=null
 function clearDrag(){
  moving?.classList.remove('picked');hover?.classList.remove('insertBefore','insertAfter')
  moving=hover=null
 }
 function siblings(box){return [...box.parentElement.children].filter(el=>el.hasAttribute('data-order'))}
 function move(box,idx){
  let cells=siblings(box)
  if(idx<0||idx>=cells.length||idx===cells.indexOf(box))return
  actions[+box.dataset.order](idx)
 }
 blocks.addEventListener('dragover',e=>{
  if(!moving)return
  let target=e.target.closest('[data-order]')
  while(target&&target.parentElement!==moving.parentElement)target=target.parentElement.closest('[data-order]')
  hover?.classList.remove('insertBefore','insertAfter');hover=null
  if(!target||target===moving)return
  e.preventDefault();e.dataTransfer.dropEffect='move';hover=target
  const cells=siblings(target)
  hover.classList.add(cells.indexOf(target)>cells.indexOf(moving)?'insertAfter':'insertBefore')
 })
 blocks.addEventListener('drop',e=>{
  if(!moving)return
  e.preventDefault()
  if(hover)move(moving,siblings(hover).indexOf(hover))
  clearDrag()
 })
 document.addEventListener('dragend',clearDrag)
 function decorate(){
  const json=!project.script()
  for(const file of $('files').querySelectorAll('button')){
   const filePath=file.lastChild.textContent
   file.title=filePath
   const friendly={'scripts/main.js':'イベント・動き','manifest.json':'パックの設定','textures/item_texture.json':'画像の一覧'}
   if(Object.hasOwn(friendly,filePath))file.lastChild.textContent=friendly[filePath]
   else if(filePath.startsWith('items/')){
    const i=paths.indexOf('BP/'+filePath)
    const label=project.read(i)?.['minecraft:item']?.components?.['minecraft:display_name']?.value
    if(label)file.lastChild.textContent=label
   }
  }
  blocks.classList.toggle('recipes',json)
  if(!json){
   for(const piece of blocks.querySelectorAll('.piece')){
    const text=doc().slice(+piece.dataset.start,+piece.dataset.end)
    if(/^(world|system)\.(beforeEvents|afterEvents)\.\w+\.subscribe|^system\.run(Interval|Timeout)\(/.test(text))piece.classList.add('hat')
    if(piece.querySelector(':scope > .tile > .inside'))piece.classList.add('wraps')
   }
   return
  }
  for(const box of blocks.querySelectorAll('[data-order]')){
   let parent=box.parentElement.closest('[data-order]'),key=box.dataset.key
   let group=box.querySelector(':scope > .group'),row=box.firstElementChild
   let label=document.createElement('span');label.className='jsonLabel'
   label.textContent=titleFor(box,parent)
   label.title=Object.hasOwn(meanings,key)?meanings[key]:key
   if(!parent)box.classList.add('jsonRoot')
   const field=row.querySelector('input,textarea')
   if(field)field.classList.add('jsonKey')
   for(const c of [...row.childNodes]){
    if(c.nodeType===3)c.remove()
    else if(c.tagName==='BUTTON'&&c.textContent!=='×')c.remove()
    else c.classList.add('jsonDetail')
   }
   const before=document.createDocumentFragment()
   if(parent){
    const grip=document.createElement('span')
    grip.textContent='⠿';grip.className='jsonGrip';grip.draggable=true;grip.title='同じまとまりの中で移動'
    grip.ondragstart=e=>{moving=box;box.classList.add('picked');e.dataTransfer.setData('text/plain','');e.dataTransfer.effectAllowed='move'}
    before.append(grip)
   }
   if(group){
    const toggle=button(group.open?'▾':'▸',()=>group.open=!group.open,'中を開く・閉じる')
    toggle.className='foldNode';before.append(toggle)
    group.ontoggle=()=>{toggle.textContent=group.open?'▾':'▸';toggle.setAttribute('aria-expanded',String(group.open))}
    label.onclick=toggle.onclick
    group.querySelector('summary').hidden=true
   }
   before.append(label)
   if(parent){
    const btn=button('⋯',()=>{box.classList.toggle('showOptions')},'項目名・型・削除・並べ替え')
    btn.className='moreNode';before.append(btn)
    for(const step of [-1,1]){
     let b=button(step<0?'↑':'↓',()=>move(box,siblings(box).indexOf(box)+step),step<0?'上に移動':'下に移動')
     b.className='jsonDetail';row.append(b)
    }
   }
   if(group){
    const add=group.querySelector(':scope > select')
    add.classList.add('jsonPlus')
    add.title=add.getAttribute('aria-label')
    add.addEventListener('change',()=>group.open=true,true)
    before.insertBefore(add,before.querySelector('.moreNode'))
   }
   row.prepend(before)
   if(field&&/^新しい項目$|^項目\d+$/.test(key))box.classList.add('showOptions')
   const value=box.querySelector(':scope > .row:nth-child(2)')
   if(value)for(const node of [...value.childNodes])if(node.nodeType===3)node.remove()
   const choices={
    category:{items:'アイテム',equipment:'装備',construction:'建築',nature:'自然',none:'表示しない'},
    'minecraft:use_animation':{eat:'食べる',drink:'飲む',none:'動作なし'},
    'minecraft:icon':Object.fromEntries(Object.keys(project.read(3)?.texture_data||{}).map(k=>[k,'画像：'+k]))
   }
   const input=value?.querySelector('input')
   if(input&&Object.hasOwn(choices,key)&&Object.hasOwn(choices[key],input.value)){
    const menu=document.createElement('select')
    menu.ariaLabel=label.textContent
    for(const [v,title] of Object.entries(choices[key]))menu.add(new Option(title,v))
    menu.value=input.value;menu.className='friendlyChoice'
    menu.onchange=()=>{input.value=menu.value;input.dispatchEvent(new Event('change',{bubbles:true}))}
    input.classList.add('rawChoice');value.append(menu)
   }
   if(Object.hasOwn(meanings,key)){
    let hint=document.createElement('span');hint.className='jsonHint';hint.textContent=meanings[key];hint.hidden=true;box.append(hint)
    const question=button('?',()=>{hint.hidden=!hint.hidden},meanings[key])
    question.className='why';label.after(question)
   }
  }
  fold.textContent='折りたたむ'
 }
 return {decorate}
})()

(()=>{
const palette=$('palette')
palette.innerHTML='<small>ドラッグで配置 ・ ⠿ で移動 ・ クリックで追加</small>'
let payload=null,target=null
function finish(){
  document.body.classList.remove('moving')
  document.querySelectorAll('.origin,.target').forEach(x=>x.classList.remove('origin','target'))
  payload=target=null
}
function place(slot,data){
  if(!slot||blocks.inert||cur)return
  request('drop',{...data,pos:+slot.dataset.pos,depth:+slot.dataset.depth,player:slot.dataset.player==='true'})
}
const tools=['スポーン時','定期実行','全員に伝える','変数','もし','くり返す','非同期関数','クラス','例外処理','アイテム使用時','本人に伝える','コマンド']
tools.push('変数を作る','値を増やす','条件の間','回数を指定','関数定義','呼び出す','値を返す','抜ける','次へ','値で分岐','リスト','オブジェクト','遅らせる','ブロック破壊時','ワールドのコマンド','時刻を変更','音楽を再生','ログ','もし・それ以外','倒された時','ダメージ時','次の tick','埋め込み文字列','マップ','エラーを投げる','リストを変換','関数を公開','モジュール読込')
const groups={'Minecraft API':[],'よく使う':[0,1,2,10,11,4,5,3,9,6,7,8],'イベント':[0,1,9,24,25,31,32,33],'ワールド':[2,10,11,26,27,28,29],'制御':[4,30,5,14,15,19,20,21,8,36],'データ':[3,12,13,22,23,34,35,37],'関数・クラス':[6,7,16,17,18,38,39]}
const group=document.createElement('select')
group.setAttribute('aria-label','ブロックの分類')
for(let name of Object.keys(groups))group.add(new Option(name,name))
group.value='よく使う';palette.prepend(group)
const shelf=document.createElement('div');palette.append(shelf)
function draw(){
shelf.replaceChildren()
if(group.value==='Minecraft API'){
  const panel=document.createElement('div');panel.className='catalog'
  const kind=document.createElement('select'),method=document.createElement('select'),button=document.createElement('button'),note=document.createElement('span')
  kind.ariaLabel='API の分類';method.ariaLabel='API 名'
  const names=['ワールド・実行後','ワールド・実行前','システム・実行後','システム・実行前','ワールド','システム','ディメンション','エンティティ','プレイヤー']
  Object.keys(apiCatalog).forEach((k,i)=>kind.add(new Option(names[i],k)))
  function updateAPI(){
    const k=kind.value,m=method.value,values=apiCatalog[k][m]
    const target={Player:'player',Entity:'player',World:'world',System:'system',Dimension:'world.getDimension("overworld")'}[k]
    let js=target?target+'.'+m+'('+values.join(', ')+');':(k.startsWith('System')?'system':'world')+(k.includes('Before')?'.beforeEvents.':'.afterEvents.')+m+'.subscribe((event) => {\n});'
    if(target==='player')js='for (const player of world.getAllPlayers()) {\n  '+js+'\n}'
    button.dataset.snippet=js
    note.textContent='2.12.0 用 ・ '+(target==='player'?'全プレイヤーが対象 ・ ':'')+'引数は例です。追加後に確認してください。'
  }
  kind.onchange=()=>{method.replaceChildren();for(const m of Object.keys(apiCatalog[kind.value]))method.add(new Option(m,m));updateAPI()}
  method.onchange=updateAPI
  button.draggable=true;button.textContent='＋ 追加'
  button.onclick=()=>place([...blocks.querySelectorAll('.slot[data-depth="0"]')].at(-1),{snippet:button.dataset.snippet})
  panel.append(kind,method,button,note);shelf.append(panel);kind.onchange();return
}
for(const index of groups[group.value]){
  let b=document.createElement('button')
  b.dataset.index=index;b.textContent=tools[index];b.draggable=true
  b.style.background=[0,1,9].includes(index)?'#098974':[2,10].includes(index)?'#2676cc':[4,5].includes(index)?'#b55d15':'#7851ba'
  b.onclick=()=>{
    let slots=blocks.querySelectorAll([10,11].includes(index)?'.slot[data-player=true]':'.slot[data-depth="0"]')
    if(!slots.length)return alert('先にスポーン時のブロックを追加してください')
    place(slots[slots.length-1],{index})
  }
  shelf.append(b)
}}
group.onchange=()=>{draw();assist.labels()};draw()
document.addEventListener('dragstart',e=>{
  let tool=e.target.closest('#palette button'),grip=e.target.closest('.grip')
  if((!tool&&!grip)||blocks.inert||cur)return
  if(tool)payload=tool.dataset.snippet?{snippet:tool.dataset.snippet}:{index:+tool.dataset.index}
  else{
    let piece=grip.closest('.piece')
    payload={start:+piece.dataset.start,end:+piece.dataset.end}
    piece.classList.add('origin')
  }
  e.dataTransfer.setData('text/plain','')
  e.dataTransfer.effectAllowed=tool?'copy':'move'
  document.body.classList.add('moving')
})
blocks.ondragover=e=>{
  if(!payload)return
  e.preventDefault()
  let box=blocks.getBoundingClientRect()
  if(e.clientY<box.top+30)blocks.scrollTop-=12
  if(e.clientY>box.bottom-30)blocks.scrollTop+=12
  target?.classList.remove('target');target=null
  let best=Infinity
  for(let s of blocks.querySelectorAll('.slot')){
    if(s.closest('.origin')||([10,11].includes(payload.index)&&s.dataset.player!=='true'))continue
    let r=s.getBoundingClientRect(),d=Math.abs(e.clientY-(r.top+r.bottom)/2)
    if(d<best){target=s;best=d}
  }
  target?.classList.add('target')
}
blocks.ondrop=e=>{
  if(!payload)return
  e.preventDefault();place(target,payload);finish()
}
document.addEventListener('dragend',finish)
$('single').onclick=()=>{
  let a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([doc()],{type:'text/plain;charset=utf-8'}))
  a.download=paths[cur].split('/').pop();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const input=$('sourceFile'),png='RP/textures/items/crystal.png'
$('loadFile').onclick=()=>input.click()
function archive(bytes,next){
  let size=0,names=new Set()
  const entries=fflate.unzipSync(bytes,{filter:f=>{
    if(f.name.endsWith('/'))return false
    if(names.has(f.name)||names.size>=6||(size+=f.originalSize)>2800000)throw Error('PackLab の標準構成のみ対応しています')
    names.add(f.name);return true
  }})
  const read=x=>JSON.parse(fflate.strFromU8(x))
  let prefix='',kind='both'
  if(Object.hasOwn(entries,'manifest.json')){
    let modules=read(entries['manifest.json']).modules
    kind=modules.some(m=>m.type==='resources')?'RP':'BP';prefix=kind+'/'
  }
  let expected=[...paths,png].filter(x=>x.startsWith(prefix))
  if(names.size!==expected.length||!expected.every(x=>names.has(x.slice(prefix.length))))
    throw Error('PackLab の標準構成と異なるため、読み込みを中止しました。JS・JSON は個別に読み込めます。')
  for(let path of expected){
    let data=entries[path.slice(prefix.length)]
    if(path===png){
      if(data.length>1048576||data[0]!==137||fflate.strFromU8(data.slice(1,4))!=='PNG')throw Error('PNG を確認してください')
      let bin=''
      for(let i=0;i<data.length;i+=8192)bin+=String.fromCharCode(...data.subarray(i,i+8192))
      next.pic='data:image/png;base64,'+btoa(bin)
    }else{
      let i=paths.indexOf(path),text=fflate.strFromU8(data)
      if(text.length>150000)throw Error('1ファイル15万文字までです')
      if(i)JSON.parse(text)
      next.docs[i]=text
    }
  }
  let header=JSON.parse(next.docs[kind==='RP'?4:2]).header
  next.name=header.name.replace(/ (BP|RP)$/,'')
  return kind==='RP'?3:0
}
input.onchange=async()=>{
  let file=input.files[0];input.value=''
  if(!file)return
  try{
    if(file.size>3000000)throw Error('3 MB まで読み込めます')
    let bytes=new Uint8Array(await file.arrayBuffer()),next=structuredClone(p),index=0
    if(/\.(m?js|json)$/i.test(file.name)){
      let text=new TextDecoder('utf-8',{fatal:true}).decode(bytes)
      if(text.length>150000)throw Error('15万文字まで読み込めます')
      if(/\.json$/i.test(file.name)){
        let obj=JSON.parse(text)
        index=obj?.modules?.some?.(x=>x.type==='resources')?4:obj?.header&&obj?.modules?2:obj?.texture_data?3:obj?.['minecraft:item']?1:cur||1
      }
      if(!confirm(paths[index]+' を '+file.name+' の内容で置き換えますか？\n元に戻すボタンで復元できます。'))return
      next.docs[index]=text
    }else{
      index=archive(bytes,next)
      if(!confirm(file.name+' を読み込み、該当するパックを置き換えますか？'))return
    }
    remember();p=next;cur=index;blocks.scrollTop=0;show()
  }catch(e){alert('読み込めませんでした。'+e.message)}
}
})()


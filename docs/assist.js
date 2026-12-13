const assist=(()=>{
const terms={
 '非同期関数':['待機処理','結果を待つ間にも、ほかの処理を進められる関数です。'],
 '仮引数':['受け取る名前','関数が受け取ったデータに付ける名前です。'],
 '引数':['渡すデータ','命令に渡す情報です。例えばメッセージを送る命令には、表示する文を渡します。'],
 '添字':['位置の番号','リストの何番目を見るかを指定します。先頭は 0、次は 1 です。'],
 '式':['値の作り方','計算や比較など、結果がひとつの値になる組み合わせです。例：2 + 3 の結果は 5 です。'],
 '変数':['値の入れ物','数字や文字を名前で覚えておき、あとから取り出せます。'],
 '定数':['固定の名前','最初に入れた値を別の値に入れ替えられない名前です。'],
 '戻り値':['返す結果','呼び出した側が受け取る計算結果などです。'],
 '演算子':['計算の記号','足し算の + や、大きさを比べる > などの記号です。'],
 'オブジェクト':['項目のまとまり','名前と値をひと組にしてまとめます。例：座標の x・y・z。'],
 '配列':['リスト','値を順番に並べたものです。先頭の番号は 0 です。'],
 '関数':['まとめた処理','何度も使いたい手順をひとまとめにしたものです。'],
 'プロパティ':['項目','対象が持っている情報です。例えばプレイヤーの名前です。'],
 'メソッド':['対象への命令','プレイヤーなど特定の対象に対して使える操作です。'],
 'クラス':['設計図','同じ種類のデータや動きをまとめて作るための設計図です。'],
 '例外処理':['失敗への備え','処理が失敗したときに、代わりに何をするか決めます。'],
 '非同期':['待機できる処理','ほかの処理を止めずに結果を待てます。'],
 'tick':['ゲーム内の時間単位','通常の速さでは 20 tick が約 1 秒です。'],
 'モジュール':['機能のセット','ほかの場所で用意された機能をまとめて読み込みます。']
}
const pattern=new RegExp(Object.keys(terms).sort((a,b)=>b.length-a.length).join('|'),'g')
const originals=new WeakMap()
let easy=true,selected=null,activeFile=-1
try{easy=localStorage.packlabEasy!=='false'}catch{}
const tip=document.createElement('div')
tip.id='explain';tip.role='tooltip';tip.hidden=true;document.body.append(tip)
function explain(el){
 const words=el.dataset.help.split('|')
 tip.textContent=words.map(k=>terms[k][0]+'（'+k+'） '+terms[k][1]).join('\n')
 tip.hidden=false
 const r=el.getBoundingClientRect()
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,r.left-14))+'px'
 tip.style.top=(r.bottom+tip.offsetHeight+12>innerHeight?Math.max(4,r.top-tip.offsetHeight-8):r.bottom+6)+'px'
}
function labels(){
 $('language').textContent=easy?'やさしい表記':'標準表記'
 $('language').setAttribute('aria-checked',String(easy))
 $('language').title=easy?'標準表記に切り替える':'やさしい表記に切り替える'
 tip.hidden=true
 for(let root of [blocks,$('palette'),add]){
  root.querySelectorAll('.termHelp').forEach(x=>x.remove())
  let walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,help=new Map()
  while(n=walker.nextNode()){
   const el=n.parentElement
   if(el.closest('textarea,.catalog,.grip,.jsonLabel,.jsonGrip,.jsonDetail,.jsonHint'))continue
   let raw=originals.get(n)??n.data
   if(!raw.match(pattern))continue
   originals.set(n,raw)
   n.data=easy?raw.replace(pattern,k=>terms[k][0]):raw
   const anchor=el.closest('select,button')||el
   if(anchor===add)continue
   const keys=help.get(anchor)||new Set()
   for(let key of raw.match(pattern))keys.add(key)
   help.set(anchor,keys)
  }
  root.querySelectorAll('select[aria-label="演算子"]').forEach(e=>help.set(e,new Set(['演算子'])))
  for(let [el,words] of help){
   if(el.classList.contains("warning"))continue
   let icon=document.createElement('span')
   icon.className='termHelp';icon.tabIndex=0;icon.role='button';icon.textContent='?'
   icon.dataset.help=[...words].join('|')
   icon.setAttribute('aria-label',[...words].map(k=>k+'の説明').join('、'))
   icon.setAttribute('aria-describedby','explain')
   icon.onfocus=icon.onmouseenter=()=>explain(icon)
   icon.onblur=icon.onmouseleave=()=>tip.hidden=true
   icon.onclick=e=>{e.stopPropagation();explain(icon)}
   icon.onkeydown=e=>{if(e.key==='Escape')tip.hidden=true}
   if(el.matches('select,button,b'))el.after(icon)
   else el.append(icon)
  }
 }
}
$('language').onclick=()=>{
 easy=!easy;try{localStorage.packlabEasy=String(easy)}catch{}
 labels()
}
document.addEventListener('scroll',()=>tip.hidden=true,true)
const region='.node[data-start],.piece[data-start]'
function reveal(){
 if(!selected?.isConnected||activeFile!==cur||blocks.inert)return
 const start=+selected.dataset.start,end=+selected.dataset.end
 const count=s=>(s.match(/\n/g)||[]).length
 const row=count(doc().slice(0,start)),lines=1+count(doc().slice(start,end))
 const band=$('band');band.hidden=false;band.dataset.row=row
 band.style.height=25*lines+'px'
 band.dataset.lines=(row+1)+'–'+(row+lines)
 if(!document.body.classList.contains('visual')){
  let top=20+25*row,bottom=top+25*lines
  if(top<code.scrollTop+12||bottom>code.scrollTop+code.clientHeight-12)code.scrollTop=Math.max(0,top-48)
  const first=doc().slice(doc().lastIndexOf('\n',start-1)+1,start)
  code.scrollLeft=first.length*8.4>code.clientWidth-80?Math.max(0,first.length*8.4-65):0
 }
 sync()
}
function select(e){
 let box=e.target.closest(region)
 if(!box)return
 selected?.classList.remove('chosen');selected=box;activeFile=cur
 box.classList.add('chosen');reveal()
}
blocks.addEventListener('click',select,true)
blocks.addEventListener('focusin',select)
function list(id,values){
 let l=$(id)
 if(!l){l=document.createElement('datalist');l.id=id;document.body.append(l)}
 l.replaceChildren(...[...new Set(values)].map(v=>new Option(v,v)))
}
list('entities',vanillaIds.entities)
list('items',vanillaIds.items)
let itemId=''
function candidates(symbols){
 if(symbols?.length||!cur)list('symbols',[...symbols,'world','system','event','player','score','button'])
 let id=''
 try{id=JSON.parse(p.docs[1])['minecraft:item'].description.identifier}catch{}
 if(typeof id==='string'&&id!==itemId){
  itemId=id;list('items',[id,...vanillaIds.items].filter(Boolean))
 }
}
const snippet=el=>el?doc().slice(+el.dataset.start,+el.dataset.end):''
function context(input){
 const box=input.closest(region),js=box.dataset.kind,key=box.dataset.key
 const text=snippet(box),raw=input.value,call=snippet(box.closest('[data-kind="CallExpression"],[data-kind="NewExpression"],.piece'))
 const binding=snippet(box.closest('[data-kind="VariableDeclarator"],[data-kind="Property"],[data-kind="AssignmentExpression"]')).split(/[=:]/)[0].trim()
 const hint=key||binding
 const firstArg=box.dataset.role==='引数 1'
 let type='',example='こんにちは！',title='値',values=''
 if(key!=null&&(input.classList.contains('jsonKey')||input.parentElement===box.firstElementChild)){type='key';example='button';title='項目名'}
 else if(js==='Identifier'||js==='PrivateIdentifier'){
  type='name';title='名前';values='symbols';example='button'
 }else if(box.classList.contains('jnum')||js==='Literal'&&/^\d/.test(text)){
  type='number';title='数値';example='20'
  if(box.dataset.role==='引数 2'&&/system\.run(Interval|Timeout)/.test(call)){type='ticks';title='間隔'}
  if(key==='minecraft:max_stack_size'){type='stack';title='最大スタック数';example='64'}
 }else if(key==='identifier'&&!box.closest('[data-key="minecraft:entity"]')||/^(item_?id|itemtype|item)$/i.test(hint)||firstArg&&/ItemStack\(/.test(call.slice(0,90))||box.dataset.role==='右側'&&/itemStack\.typeId/.test(snippet(box.parentElement.closest(region)))||vanillaIds.items.includes(raw)||itemId&&raw===itemId){
  type='item';example='minecraft:diamond';title='アイテム ID';values='items'
 }else if(key==='identifier'||/^(entity|mob)(_?id|type)?$/i.test(hint)||firstArg&&/spawnEntity\(|summonEntity\(/.test(call.slice(0,80))||vanillaIds.entities.includes(raw)){
  type='entity';example='minecraft:zombie';title='エンティティ ID';values='entities'
 }else if(key==='uuid'){type='uuid';title='UUID';example='12345678-1234-4567-89ab-123456789abc'}
 else if(key==='name'||key==='value'){type='required';title='表示名';example='星のクリスタル'}
 else if(key==='minecraft:icon'||key==='textures'){type='required';title='画像名';example=key==='textures'?'textures/items/crystal':'crystal'}
 else if(/runCommand\(/.test(call.slice(0,60))){type='command';title='コマンド';example='give @s minecraft:diamond 1'}
 else if(/sendMessage\(/.test(call.slice(0,60))){type='required';title='メッセージ'}
 else if(/Interval\(|Timeout\(/.test(text)&&box.matches('.piece')){type='ticks';title='間隔';example='20'}
 else if(js==='Literal'&&box.dataset.role==='読込元'){type='required';title='モジュール名';example='@minecraft/server'}
 else if(key==='format_version'){example='1.21.90';type='required';title='形式のバージョン'}
 else if(raw.startsWith('minecraft:')){values='items';example='minecraft:stone'}
 input.placeholder='例: '+example;input.setAttribute('aria-label',title)
 if(values&&input.tagName==='INPUT')input.setAttribute('list',values)
 input.dataset.rule=type;input.dataset.title=title
 if(type==='command')commands(input)
}
function commands(el){
 if(el.tagName!=='INPUT')return
 let prefix=el.value.match(/^\/?(?:give\s+\S+\s+|summon\s+)/)?.[0]
 if(!prefix){el.removeAttribute('list');delete el.dataset.prefix;return}
 const entity=prefix.includes('summon')
 if(el.dataset.prefix===prefix&&$(el.getAttribute('list')))return
 el.dataset.prefix=prefix
 const id=entity?'summonCommands':'giveCommands'
 list(id,(entity?vanillaIds.entities:[itemId,...vanillaIds.items]).filter(Boolean).map(v=>prefix+v))
 el.setAttribute('list',id)
}
function problem(el){
 const v=el.value.trim(),type=el.dataset.rule
 if(!type)return ''
 if(!v)return el.dataset.title+'を入力してください'
 if(type==='name'&&!/^[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*$/u.test(v))return '名前は文字で始め、空白を含めないでください'
 if(type==='number'&&!Number.isFinite(Number(v)))return '数値を入力してください'
 if(type==='stack'&&(!/^\d+$/.test(v)||+v<1||+v>64))return '最大スタック数は 1〜64 の整数です'
 if(type==='ticks'&&(!/^\d+$/.test(v)||+v<1))return '間隔は 1 以上の整数にしてください'
 if(type==='item'||type==='entity'){
  if(!/^[a-z0-9_.-]+:[a-z0-9_./-]+$/.test(el.value))return 'ID は半角小文字で「名前:種類」の形にしてください'
 }
 if(type==='uuid'&&!/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(v))return 'UUID は 8-4-4-4-12 桁の形式です'
 if(type==='command'&&/^\/?give$/.test(v))return '対象とアイテム ID を入力してください（例: give @s minecraft:apple）'
 if(type==='command'&&/^\/?(give\s+\S+|summon)$/.test(v))return 'コマンドの後ろに ID を入力してください'
 return ''
}
function warn(box,message,owner){
 let badge=box.querySelector(':scope > .warning[data-owner="'+owner+'"]')
 if(!message)badge?.remove()
 else{
  if(!badge){badge=document.createElement('div');badge.className='warning';badge.dataset.owner=owner;badge.role='alert';box.append(badge)}
  badge.textContent='⚠ '+message
 }
 box.classList.toggle('invalid',!!box.querySelector(':scope > .warning'))
}
function validate(el){
 const msg=problem(el)
 el.setAttribute('aria-invalid',String(!!msg))
 warn(el.closest(region),msg,el.dataset.assistId)
 return msg
}
function missing(box){
 let text=snippet(box),key=box.dataset.key
 if(key==='minecraft:item'&&!box.querySelector('[data-key="identifier"]'))return 'description に identifier（アイテム ID）を追加してください'
 if(key==='header'&&!box.querySelector('[data-key="uuid"]'))return 'uuid を追加してください'
 if(!box.matches('[data-kind="CallExpression"]'))return ''
 let method=text.match(/^(?:world|system|event\.player|event\.source|player|world\.getDimension\([^)]*\))\.(\w+)\(/)?.[1]
 if(!method)return ''
 let group=text.startsWith('system.')?'System':text.startsWith('world.getDimension(')&&method!=='getDimension'?'Dimension':text.startsWith('world.')?'World':Object.hasOwn(apiCatalog.Player,method)?'Player':'Entity'
 let required=apiCatalog[group]?.[method]
 if(!Array.isArray(required))return ''
 let count=box.querySelectorAll(':scope > [data-role^="引数 "]').length
 if(count<required.length){
  const field={sendMessage:['メッセージ'],spawnEntity:['エンティティ ID','出現する座標'],runCommand:['コマンド'],getDimension:['ディメンション名'],addEffect:['効果の名前','効果が続く時間'],runInterval:['繰り返す処理'],runTimeout:['実行する処理']}[method]?.[count]
  return '「＋ 引数」から'+(field||((count+1)+' 番目のデータ'))+'を追加してください（必要数 '+required.length+'）'
 }
 return ''
}
blocks.addEventListener('input',e=>{
 let el=e.target
 if(!el.dataset.assistId)return
 if(el.dataset.rule==='command')commands(el)
 validate(el)
})
blocks.addEventListener('change',e=>{
 let el=e.target
 if(!el.dataset.assistId)return
 if(validate(el)&&['number','ticks','name','stack','key'].includes(el.dataset.rule))e.stopImmediatePropagation()
},true)
function decorate(symbols){
 candidates(symbols)
 const boxes=blocks.querySelectorAll(region)
 for(let box of boxes){
  let parent=box.parentElement.closest(region)
  let d=parent?Number(parent.dataset.depthLevel)+1:0
  box.dataset.depthLevel=d
  const hue=[209,165,264,32,191,330][d%6]
  box.style.setProperty('--edge','hsl('+hue+' 57% '+(42+Math.min(d,6))+'%)')
  box.style.setProperty('--wash','hsl('+hue+' 62% '+(98-Math.min(9,d*1.5))+'%)')
  const msg=missing(box);if(msg)warn(box,msg,'missing')
 }
 blocks.querySelectorAll('input,textarea').forEach((input,i)=>{
  input.dataset.assistId='f'+i;context(input);validate(input)
 })
 if(activeFile===cur&&selected){
  let match=[...boxes].find(b=>b.dataset.start===selected.dataset.start&&b.dataset.kind===selected.dataset.kind&&b.dataset.key===selected.dataset.key)
  if(match){selected=match;match.classList.add('chosen');reveal()}
 }else selected=null
 labels()
}
$('starter').onchange=e=>{
 let kind=e.target.value;e.target.value=''
 if(!kind||!confirm('現在のプロジェクトをテンプレートで置き換えます。直後に ↶ で元に戻せます。続けますか？'))return
 const next=structuredClone(starterBase),item=JSON.parse(next.docs[1])
 next.name=kind==='effect'?'雪玉でダッシュ':'星のクリスタル'
 const bp=JSON.parse(next.docs[2]),rp=JSON.parse(next.docs[4])
 for(const m of [bp,rp]){m.header.uuid=uid();m.modules.forEach(x=>x.uuid=uid())}
 bp.dependencies.find(x=>x.uuid).uuid=rp.header.uuid
 next.docs[2]=fmt(bp);next.docs[4]=fmt(rp)
 if(kind==='effect'){
 next.docs[0]=`import { world, system } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe((event) => {
  event.player.sendMessage("雪玉を投げると、10秒間足が速くなります！");
  event.player.runCommand("give @s minecraft:snowball 8");
});

world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack.typeId === "minecraft:snowball") {
    event.source.addEffect("speed", 200, { amplifier: 1 });
    event.source.sendMessage("ダッシュ開始！");
  }
});`
 }else{
  const def=item['minecraft:item']
  def.description.identifier='lab:star_crystal'
  def.components['minecraft:display_name'].value=next.name
  def.components['minecraft:max_stack_size']=16
  next.docs[1]=fmt(item)
  next.docs[0]=next.docs[0].replace('lab:crystal','lab:star_crystal').replace('ようこそ！','星のクリスタルをプレゼント！')
 }
 remember();p=next;names();cur=0;selected=null;full=false;$('full').textContent='詳細'
 blocks.scrollTop=0;code.scrollTop=0;show()
}
return {labels,decorate,reveal,unselect(){selected?.classList.remove('chosen');selected=null;$('band').hidden=true}}
})()


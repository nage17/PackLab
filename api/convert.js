const acorn=require('../acorn.js')
const q=JSON.stringify,fmt=x=>q(x,null,2),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function parse(s,i){return i?JSON.parse(s):acorn.parse(s,{ecmaVersion:'latest',sourceType:'module'})}

const templates=[
  "world.afterEvents.playerSpawn.subscribe((event) => {\n});",
  "system.runInterval(() => {\n  world.sendMessage(\"こんにちは！\");\n}, 200);",
  "world.sendMessage(\"こんにちは！\");",
  "const score = 0;",
  "if (true) {\n  world.sendMessage(\"OK\");\n}",
  "for (const player of world.getAllPlayers()) {\n  player.sendMessage(\"こんにちは！\");\n}",
  "async function start() {\n  await system.waitTicks(20);\n}",
  "class Example {\n  #value = 0;\n}",
  "try {\n  world.sendMessage(\"OK\");\n} catch (error) {\n  console.warn(error);\n}",
  "world.afterEvents.itemUse.subscribe((event) => {\n  event.source.sendMessage(event.itemStack.typeId);\n});"
]
templates.push('event.player.sendMessage("こんにちは！");','event.player.runCommand("say Hello");','let count = 0;','count += 1;','while (false) {\n  break;\n}', 'for (let i = 0; i < 10; i++) {\n}', 'function start() {\n}', 'start();', 'return 0;', 'break;', 'continue;', 'switch (score) {\n  case 1: break;\n}', 'const items = [];','const data = {};','system.runTimeout(() => {\n  world.sendMessage("開始");\n}, 20);','world.afterEvents.playerBreakBlock.subscribe((event) => {\n  event.player.sendMessage("ブロックを壊しました");\n});','world.getDimension("overworld").runCommand("say Hello");','world.setTimeOfDay(1000);','world.playMusic("music.game");','console.warn("確認");','if (true) {\n} else {\n}', 'world.afterEvents.entityDie.subscribe((event) => {\n});','world.afterEvents.entityHurt.subscribe((event) => {\n});','system.run(() => {\n});','const message = `こんにちは`;','const values = new Map();','throw new Error("エラー");','const doubled = items.map((value) => value * 2);','export function example() {}','import { ItemStack } from "@minecraft/server";')
const titles={IfStatement:'条件分岐',ForStatement:'繰り返し',ForOfStatement:'順番に取り出す',WhileStatement:'条件付きループ',FunctionDeclaration:'関数',ClassDeclaration:'クラス',VariableDeclaration:'変数・定数',BlockStatement:'処理',ExpressionStatement:'式',CallExpression:'呼び出し',Identifier:'名前',Literal:'値',ReturnStatement:'戻り値',TryStatement:'例外処理',ArrowFunctionExpression:'アロー関数',AwaitExpression:'完了を待つ',MemberExpression:'プロパティ',BinaryExpression:'演算',AssignmentExpression:'代入',ObjectExpression:'オブジェクト',ArrayExpression:'配列'}
const label=n=>titles[n.type]||esc(n.type)
function convert({source,cur,action,value,full=false}){
if(typeof source!=='string'||source.length>150000||!Number.isInteger(cur)||cur<0||cur>4)throw Error('ファイル形式またはサイズを確認してください')
let symbols=new Set(),actions=[],doc=()=>source,result=source,set=s=>result=s,show=()=>{}
function bind(fn){return actions.push(fn)-1}
function field(val,fn){if(typeof val==='string'&&/[\r\n]/.test(val))return '<textarea class=multiline onchange="actions['+bind(fn)+'](this.value)">'+esc(val)+'</textarea>';return '<input aria-label="値" value="'+esc(val)+'" onchange="actions['+bind(fn)+'](this.value)">'}
function btn(t,f){return '<button onclick="actions['+bind(f)+']()">'+t+'</button>'}
function menu(items,fn){return '<select onchange="if(this.selectedIndex)actions['+bind(fn)+'](this.selectedIndex-1)"><option>＋ 命令を追加</option>'+items.map(x=>'<option>'+x+'</option>').join('')+'</select>'}
function tile(c,h,body=''){return '<div class=tile style="--c:'+c+'"><div class=row>'+h+'</div>'+body+'</div>'}
const labels=['全員に伝える','本人に伝える','コマンドを実行'],calls=['world.sendMessage','event.player.sendMessage','event.player.runCommand']
function js(ast){
function collect(n,pattern=false){
 if(!n||!n.type)return
 if(n.type==='Identifier'&&pattern)symbols.add(n.name)
 if(n.id)collect(n.id,true)
 if(n.local)collect(n.local,true)
 if(n.param)collect(n.param,true)
 if(n.params)n.params.forEach(x=>collect(x,true))
 for(const [k,v] of Object.entries(n)){
  if(['id','param','local','params'].includes(k))continue
  let pass=pattern&&['properties','elements','argument','value','left'].includes(k)
  if(Array.isArray(v))v.forEach(x=>collect(x,pass))
  else if(v?.type)collect(v,pass)
 }
}
collect(ast)
let s=doc(),cut=(n,t)=>set(s.slice(0,n.start)+t+s.slice(n.end)),src=n=>s.slice(n.start,n.end)
const names={...titles,ImportDeclaration:'モジュール読込',ImportSpecifier:'読み込む名前',ImportDefaultSpecifier:'既定の読込',ImportNamespaceSpecifier:'まとめて読込',ClassBody:'クラスの中身',MethodDefinition:'メソッド',PropertyDefinition:'フィールド',VariableDeclarator:'変数',Property:'項目',PrivateIdentifier:'非公開名',FunctionExpression:'関数',AssignmentPattern:'既定値',NewExpression:'作成',ConditionalExpression:'条件で選ぶ',LogicalExpression:'論理演算',UnaryExpression:'単項演算',UpdateExpression:'増減',ChainExpression:'省略可能な参照',TemplateLiteral:'埋め込み文字列',TemplateElement:'文字部分',SpreadElement:'展開',RestElement:'残り',ArrayPattern:'配列から取得',ObjectPattern:'項目から取得',ThrowStatement:'エラーを投げる',CatchClause:'エラー時',BreakStatement:'抜ける',ContinueStatement:'次へ',SwitchStatement:'値で分岐',SwitchCase:'場合',ForInStatement:'キーを反復',DoWhileStatement:'実行後に判定',ThisExpression:'自分自身',Super:'親クラス',StaticBlock:'静的処理',YieldExpression:'値を渡す',SequenceExpression:'連続した式',ExportNamedDeclaration:'名前付き公開',ExportDefaultDeclaration:'既定の公開',ExportAllDeclaration:'全て公開',TaggedTemplateExpression:'タグ付き文字列',ImportExpression:'動的読込',EmptyStatement:'空の命令',DebuggerStatement:'デバッグ',MetaProperty:'メタ情報',LabeledStatement:'ラベル付き処理',ExportSpecifier:'公開する名前',ImportAttribute:'読込設定'}
const roles={id:'名前',init:'初期値',left:'左側',right:'右側',test:'条件',consequent:'成立時',alternate:'それ以外',expression:'式',expressions:'式',callee:'呼ぶ関数',arguments:'引数',argument:'対象',params:'仮引数',object:'対象',property:'参照先',properties:'項目',key:'キー',value:'値',elements:'要素',body:'処理',declarations:'定義',source:'読込元',specifiers:'名前',local:'使用名',imported:'元の名前',block:'試す',handler:'失敗時',finalizer:'最後に',param:'受取名',update:'更新',discriminant:'判定値',cases:'場合',superClass:'親クラス',quasis:'文字列',declaration:'定義',label:'ラベル',exported:'公開名'}
const types={str:['文字列','"こんにちは"'],num:['数値','1'],bool:['真偽','true'],variable:['変数','score'],math:['計算','(1 + 2)'],compare:['比較','(score > 0)'],logical:['かつ・または','(true && false)'],not:['否定','(!true)'],condition:['条件で選択','(true ? 1 : 0)'],member:['プロパティ','player.name'],index:['リスト参照','items[0]'],call:['関数を呼ぶ','start()'],method:['メソッド','world.getAllPlayers()'],array:['配列','[]'],obj:['オブジェクト','({})'],fn:['関数','(() => {})'],create:['新規作成','new Map()'],wait:['待機','(await system.waitTicks(20))'],nil:['空の値','null'],random:['乱数','Math.random()'],players:['全プレイヤー','world.getAllPlayers()'],time:['ワールド時刻','world.getTimeOfDay()'],player:['参加者','event.player'],coords:['座標','({x: 0, y: 64, z: 0})']}
const exprOptions=Object.fromEntries(Object.entries(types).map(([k,v])=>[k,v[0]]))
function node(n,depth,player,role='',canReplace=false){
 const t=n.type
 if(t==='CallExpression'&&['world.afterEvents.playerSpawn.subscribe','world.afterEvents.playerBreakBlock.subscribe'].includes(src(n.callee)))player=true
 if(depth>70)throw SyntaxError('入れ子が深すぎます')
 if(t==='BlockStatement')return '<div class="nest">'+esc(role)+'<div class=inside>'+list(n.body,n.end-1,depth,player)+'</div></div>'
 const replace=x=>cut(n,x)
 let head=esc(role)+' <b>'+esc(names[t]||t)+'</b>',content=''
 if(canReplace)head+=choose(exprOptions,k=>replace(types[k][1]),'','式を変更')
 if(t==='Identifier'||t==='PrivateIdentifier')content=field(n.name,x=>replace((t==='PrivateIdentifier'?'#':'')+x))
 else if(t==='Literal'){
   if(n.regex)content=field(n.regex.pattern,x=>replace('/'+x+'/'+n.regex.flags))+field(n.regex.flags,x=>replace('/'+n.regex.pattern+'/'+x))
   else if(typeof n.value==='boolean')content=choose({true:'はい',false:'いいえ'},x=>replace(x),String(n.value),'真偽')
   else if(n.value!==null)content=field(n.value,x=>{
     if(typeof n.value==='number'&&(!x.trim()||!Number.isFinite(+x)))throw SyntaxError('数値を指定してください')
     replace(typeof n.value==='string'?q(x):typeof n.value==='bigint'?BigInt(x)+'n':String(+x))
   })
 }else if(t==='TemplateElement')content=field(n.value.raw,replace)
 else{
   if(n.operator){
    const ops=t==='AssignmentExpression'?['=','+=','-=','*=','/=','%=','**=','??=','&&=','||=','&=','|=','^=','<<=','>>=','>>>=']:t==='UpdateExpression'?['++','--']:t==='UnaryExpression'?['!','-','+','~','typeof','void','delete']:['+','-','*','/','%','**','===','!==','==','!=','<','<=','>','>=','&&','||','??','&','|','^','<<','>>','>>>','in','instanceof']
    const start=n.left?n.left.end:n.prefix?n.start:n.argument.end
    const end=n.right?n.right.start:n.prefix?n.argument.start:n.end
    head+=choose(options(ops),x=>{
      let gap=s.slice(start,end),i=gap.indexOf(n.operator)
      if(i<0)throw SyntaxError('演算子を変更できません')
      set(s.slice(0,start+i)+' '+x+' '+s.slice(start+i+n.operator.length))
    },n.operator,'演算子')
   }
   if(t==='VariableDeclaration')head+=choose({const:'定数',let:'変数',var:'var'},x=>replace(x+src(n).slice(n.kind.length)),n.kind,'宣言')
   if(t==='IfStatement'){
    if(!n.alternate)head+=btn('＋ それ以外',()=>replace(src(n)+' else {\n}'))
    else head+=btn('分岐を外す',()=>replace(s.slice(n.start,n.consequent.end)))
   }
   if(t==='ReturnStatement'&&!n.argument)head+=btn('＋ 戻り値',()=>replace('return 0;'))
   if(t==='VariableDeclarator'&&!n.init)head+=btn('＋ 初期値',()=>replace(src(n)+' = 0'))
   if(['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression'].includes(t)&&!n.generator){
     head+=btn(n.async?'同期にする':'非同期にする',()=>replace(n.async?src(n).replace(/^async\s*/,''):'async '+src(n)))
   }
   if(t==='MemberExpression'&&!n.computed&&n.property.type==='Identifier')head+=btn('添字にする',()=>replace(src(n.object)+(n.optional?'?.':'')+'['+q(n.property.name)+']'))
   if(t==='SwitchCase')head+=btn('＋ 処理',()=>replace(src(n)+'\nworld.sendMessage("OK");'))
   if(t==='TryStatement'&&!n.finalizer)head+=btn('＋ 最後に',()=>replace(src(n)+' finally {}'))
   if(t==='ClassBody')head+=btn('＋ メソッド',()=>set(s.slice(0,n.end-1)+'\n  run() {}\n'+s.slice(n.end-1)))+btn('＋ フィールド',()=>set(s.slice(0,n.end-1)+'\n  value = 0;\n'+s.slice(n.end-1)))
   if(t==='SwitchStatement')head+=btn('＋ 場合',()=>set(s.slice(0,n.end-1)+'\ncase 0: break;\n'+s.slice(n.end-1)))
   if(t==='TemplateLiteral')head+=btn('＋ 埋め込み',()=>set(s.slice(0,n.end-1)+'${score}'+s.slice(n.end-1)))
   for(const [key,v] of Object.entries(n)){
    if(key==='key'&&n.shorthand||key==='imported'&&n.local?.start===v?.start||key==='exported'&&n.local?.start===v?.start)continue
    let array=Array.isArray(v),children=array?v:[v]
    if(t==='StaticBlock'&&key==='body'){content+='<div class=inside>'+list(v,n.end-1,depth+1,player)+'</div>';continue}
    const multi=array&&['arguments','elements','properties','params','specifiers','declarations'].includes(key)
    for(let i=0;i<children.length;i++){
      let child=children[i]
      if(!child?.type)continue
      let can=['test','init','right','arguments','elements','object','discriminant','update','expressions'].includes(key)||key==='value'&&!n.shorthand&&!n.method&&t!=='MethodDefinition'||key==='argument'&&t!=='RestElement'||key==='property'&&n.computed||key==='expression'&&t==='ExpressionStatement'||t==='ConditionalExpression'||key==='left'&&['BinaryExpression','LogicalExpression'].includes(t)
      if(child.type.endsWith('Statement')||child.type.endsWith('Declaration')||child.type.endsWith('Pattern'))can=false
      if(t==='ArrowFunctionExpression'&&key==='body'&&child.type!=='BlockStatement')can=true
      let title=(roles[key]||key)+(array?' '+(i+1):'')
      content+=node(child,depth+1,player,title,can)
      if(multi&&(!['specifiers','declarations'].includes(key)||v.length>1)){
        const swap=j=>{const a=v[Math.min(i,j)],b=v[Math.max(i,j)];set(s.slice(0,a.start)+src(b)+s.slice(a.end,b.start)+src(a)+s.slice(b.end))}
        content+='<div class=ops>'+(v[i-1]?btn('↑',()=>swap(i-1)):'')+(v[i+1]?btn('↓',()=>swap(i+1)):'')+btn('− '+esc(title),()=>{
          let a=child.start,b=child.end
          if(v[i+1])b=v[i+1].start
          else if(v[i-1])a=v[i-1].end
          else if(s[b]===',')b++
          set(s.slice(0,a)+s.slice(b))
        })+'</div>'
      }
    }
    if(multi){
      let text={arguments:'0',elements:'0',properties:'key: 0',params:'arg'+(v.length+1),declarations:'value'+(v.length+1)+' = 0',specifiers:'ItemStack'}[key]
      if(key==='specifiers'&&(!n.source||!src(n).includes('{')))continue
      if(key==='params'&&t==='ArrowFunctionExpression'&&v.length===1&&!s.slice(n.start,v[0].start).includes('(')){
        content+=btn('＋ 仮引数',()=>cut(v[0],'('+src(v[0])+', '+text+')'));continue
      }
      let last=v.at(-1)
      let at=last?.end??(key==='params'?s.indexOf('(',n.start)+1:key==='specifiers'?s.indexOf('{',n.start)+1:n.end-1)
      if(key==='arguments'&&t==='NewExpression'&&!src(n).endsWith(')')){content+=btn('＋ 引数',()=>replace(src(n)+'(0)'));continue}
      let append=x=>set(s.slice(0,at)+(last?', ':'')+x+s.slice(at))
      content+=['arguments','elements'].includes(key)?choose(exprOptions,k=>append(types[k][1]),'','＋ '+roles[key]):btn('＋ '+roles[key],()=>append(text))
    }
   }
 }
 return '<div class="node jsnode" data-start="'+n.start+'" data-end="'+n.end+'" data-kind="'+t+'" data-role="'+esc(role)+'"><div class=row>'+head+'</div>'+content+'</div>'
}


function list(ns,end,depth=0,player=false){
const slot=pos=>'<div class="slot" data-pos="'+pos+'" data-depth="'+depth+'" data-player="'+player+'"></div>'
return ns.map((n,i)=>{
const render=()=>{
let swap=j=>{let a=ns[Math.min(i,j)],b=ns[Math.max(i,j)];set(s.slice(0,a.start)+src(b)+s.slice(a.end,b.start)+src(a)+s.slice(b.end))}
let ctl='<span class=push></span>'+(i?btn('↑',()=>swap(i-1)):'')+(i+1<ns.length?btn('↓',()=>swap(i+1)):'')+btn('×',()=>cut(n,''))
let e=n.expression
if(full||n.type==='ImportDeclaration')return tile('#51617c',esc(names[n.type]||n.type)+ctl,'<details '+(n.type==='ImportDeclaration'?'':'open')+'><summary>組み立て</summary>'+node(n,depth,player)+'</details>')
if(e?.type==='CallExpression'){
let key=src(e.callee),k=calls.indexOf(key),a=e.arguments[0]
if(k>=0&&e.arguments.length===1&&typeof a?.value==='string'&&a.type==='Literal')return tile(k===2?'#8760cd':'#2676cc',labels[k]+ctl,'<div class=row style="margin-top:7px">'+field(a.value,x=>cut(a,q(x)))+'</div>')
let spawn=key==='world.afterEvents.playerSpawn.subscribe'||key==='world.afterEvents.playerBreakBlock.subscribe',timer=key==='system.runInterval'||key==='system.runTimeout'
let eventName=key.match(/^(world|system)\.(beforeEvents|afterEvents)\.(\w+)\.subscribe$/)
if(eventName&&!spawn&&a?.type==='ArrowFunctionExpression'&&a.body.type==='BlockStatement'&&a.params[0]?.name==='event'){
  let b=a.body
  return tile('#088574',esc(eventName[3])+' ・ '+(eventName[2]==='beforeEvents'?'前':'後')+ctl,'<div class=inside>'+list(b.body,b.end-1,depth+1,player)+'</div>')
}
if((spawn||timer)&&a?.body?.type==='BlockStatement'&&a.type==='ArrowFunctionExpression'&&(timer||a.params[0]?.name==='event')){
let b=a.body,t=e.arguments[1]
return tile('#098974',(spawn?(key.includes('BreakBlock')?'⚑ ブロックを壊したとき':'⚑ スポーンしたとき'):(key.includes('Timeout')?'◷ 遅らせる':'◷ 定期実行'))+ctl,'<div class=inside>'+list(b.body,b.end-1,depth+1,spawn||player)+menu(spawn?labels:[labels[0]],j=>{let pos=b.end-1;set(s.slice(0,pos).trimEnd()+'\n  '+calls[j]+'('+q(j===2?'say Hello':'こんにちは！')+');\n'+s.slice(pos))})+'</div>'+(timer&&t?.type==='Literal'&&typeof t.value==='number'?'<div class=row>間隔 '+field(t.value,x=>/^\d+$/.test(x)&&+x>0?cut(t,x):show())+' tick</div>':''))
}}
return tile(/Statement$/.test(n.type)?'#a95c16':'#526396',esc(names[n.type]||n.type)+ctl,node(n,depth,player))
}
return slot(n.start)+'<div class="piece" data-start="'+n.start+'" data-end="'+n.end+'">'+render().replace('<div class=row>','<div class=row><span class="grip" draggable="true" title="ドラッグして移動">⠿</span>')+'</div>'
}).join('')+slot(end)}
return list(ast.body,s.length)}
function choose(items,fn,current='',title='種類を選択'){
  return '<select aria-label="'+esc(title)+'" onchange="if(this.value)actions['+bind(fn)+'](this.value)"><option value="">'+esc(title)+'</option>'+Object.entries(items).map(([k,v])=>'<option value="'+esc(k)+'" '+(k===current?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
}
function options(arr){return Object.fromEntries(arr.map(v=>[v,v]))}
function json(root){
 const kinds={str:'文字列',num:'数値',bool:'真偽',obj:'グループ',arr:'リスト',nil:'空の値'}
 const initial=k=>({str:'',num:0,bool:true,obj:{},arr:[],nil:null})[k]
 const jp={identifier:'アイテム ID',value:'表示名','minecraft:icon':'画像キー','minecraft:max_stack_size':'最大スタック数',category:'カテゴリー',textures:'画像のパス',name:'名前',description:'説明'}
 const holder={root},save=()=>set(fmt(holder.root))
 // Use token offsets so whitespace and numeric object keys keep their source locations.
 const tok=acorn.tokenizer(source,{ecmaVersion:'latest'})
 function range(token=tok.getToken()){
   const r={start:token.start,end:token.end,kids:new Map()}
   if(token.value==='-'&&token.type.label==='+/-'){r.end=tok.getToken().end;return r}
   const object=token.type.label==='{'
   if(!object&&token.type.label!=='[')return r
   let t=tok.getToken()
   while(t.type.label!=='}'&&t.type.label!==']'){
     if(t.type.label==='eof')throw SyntaxError('JSON が途中で終わっています')
     let key=object?t.value:String(r.kids.size)
     if(object)tok.getToken()
     let child=object?range():range(t)
     child.start=t.start;r.kids.set(key,child)
     t=tok.getToken()
     if(t.type.label===',')t=tok.getToken()
   }
   r.end=t.end;return r
 }
 function walk(o,k,d,span=range()){
  if(d>75)throw SyntaxError('入れ子が深すぎます')
  const v=o[k],arr=Array.isArray(o),kind=v===null?'nil':Array.isArray(v)?'arr':({string:'str',number:'num',boolean:'bool',object:'obj'})[typeof v]
  const change=x=>{o[k]=x;save()}
  const reorder=d?bind(target=>{
    const keys=Object.keys(o),i=keys.indexOf(String(k))
    if(!Number.isInteger(target)||target<0||target>=keys.length||target===i)return
    if(arr)o.splice(target,0,...o.splice(i,1))
    else{
      const values=Object.entries(o)
      values.splice(target,0,...values.splice(i,1))
      if(Object.keys(Object.fromEntries(values)).join('\n')===keys.join('\n'))throw SyntaxError('数字のキーは番号順に並びます')
      for(const key of keys)delete o[key]
      for(const [key,value] of values)Object.defineProperty(o,key,{value,enumerable:true,configurable:true,writable:true})
    }
    save()
  }):-1
  let head=d?(arr?'#'+(+k+1):field(k,x=>{
    if(x===k)return
    if(Object.hasOwn(o,x))throw SyntaxError('同じ名前があります')
    Object.defineProperty(o,x,{value:v,enumerable:true,configurable:true,writable:true});delete o[k];save()
  })):'JSON'
  head+=choose(kinds,x=>change(initial(x)),kind,'型')
  if(d){
    if(arr){
      const move=j=>{[o[k],o[j]]=[o[j],o[k]];save()}
      if(+k)head+=btn('↑',()=>move(+k-1))
      if(+k<o.length-1)head+=btn('↓',()=>move(+k+1))
    }
    head+=btn('×',()=>{if(arr)o.splice(+k,1);else delete o[k];save()})
  }
  let body=''
  if(kind==='arr'||kind==='obj'){
    const presets={off:['反対の手に持てる','minecraft:allow_off_hand',true],rarity:['レア度','minecraft:rarity','common'],shine:['キラキラ光らせる','minecraft:glint',true],equip:['道具のように持つ','minecraft:hand_equipped',true],wear:['装備する場所','minecraft:wearable',{slot:'slot.armor.head'}],enchant:['エンチャント','minecraft:enchantable',{slot:'sword',value:5}],action:['使うときの動作','minecraft:use_animation','eat'],stack:['一度に持てる数','minecraft:max_stack_size',64],color:['名前の文字色','minecraft:hover_text_color','gold']}
    const choices={...kinds}
    if(k==='components'&&root?.['minecraft:item']===o&&kind==='obj')for(const [id,[label,key]] of Object.entries(presets))if(!Object.hasOwn(v,key))choices[id]=label
    let add=choose(choices,x=>{
      if(!Object.hasOwn(choices,x))return
      if(Object.hasOwn(presets,x)){const [,key,val]=presets[x];v[key]=val;save();return}
      if(kind==='arr')v.push(initial(x))
      else{let name='新しい項目',i=1;while(Object.hasOwn(v,name))name='項目'+i++;v[name]=initial(x)}
      save()
    },'',kind==='arr'?'＋ 要素':'＋ 項目')
    body='<details class="group" open><summary>'+Object.keys(v).length+' 件</summary>'+Object.keys(v).map(key=>walk(v,key,d+1,span.kids.get(key))).join('')+add+'</details>'
  }else if(kind==='bool')body=choose({true:'はい',false:'いいえ'},x=>change(x==='true'),String(v),'真偽')
  else if(kind!=='nil')body='<div class=row>'+(Object.hasOwn(jp,k)?jp[k]:'')+field(v,x=>{
    if(kind==='num'&&(!x.trim()||!Number.isFinite(+x)))throw SyntaxError('数値を指定してください')
    change(kind==='num'?+x:x)
  })+'</div>'
  return '<div class="node j'+kind+'" data-order="'+reorder+'" data-key="'+esc(k)+'" data-start="'+span.start+'" data-end="'+span.end+'"><div class=row>'+head+'</div>'+body+'</div>'
 }
 return walk(holder,'root',0)
}


let root=parse(source,cur),html=cur?json(root):js(root)
if(html.length>3000000)throw Error('ブロック数が多すぎます')
if(action==='drop'&&!cur){
let {pos,depth,player,start,end,index,snippet}=value
if(!Number.isInteger(pos)||pos<0||pos>source.length||!Number.isInteger(depth)||depth<0||depth>60)throw SyntaxError('挿入位置が不正です')
let text=typeof snippet==='string'?snippet:Number.isInteger(index)?templates[index]:source.slice(start,end)
if(!text||(!player&&text.includes('event.player.')&&!text.includes('.subscribe(')))throw SyntaxError('本人向けの命令はスポーン時の中に置いてください')
let base=source
if(index==null&&snippet==null){
if(start<=pos&&pos<=end)return {source}
const bol=source.lastIndexOf('\n',start-1)+1
if(!source.slice(bol,start).trim()&&/^\s*\n/.test(source.slice(end))){
 start=bol
 end+=source.slice(end).match(/^[ \t]*\r?\n/)?.[0].length||0
}
base=source.slice(0,start)+source.slice(end)
if(end<=pos)pos-=end-start
}
let pad='  '.repeat(depth),before=base.slice(0,pos),after=base.slice(pos)
if(index!=null||snippet!=null)text=text.replaceAll('\n','\n'+pad)
let insertion=before.trimEnd()+(before.trimEnd()?'\n':'')+pad+text+(after?'\n'+'  '.repeat(after.startsWith('}')?Math.max(0,depth-1):depth):'')
let next=insertion+after
parse(next,0);set(next)
}
else if(action==='add'&&!cur&&Number.isInteger(value)&&templates[value])set(source+'\n\n'+templates[value])
else if(Number.isInteger(action)&&Object.hasOwn(actions,action))actions[action](value)
if(action!=null){if(result.length>150000)throw SyntaxError('15万文字までです');parse(result,cur)}
return action==null?{html,count:actions.length,symbols:[...symbols]}:{source:result}
}
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store')
res.setHeader('Content-Type','application/json; charset=utf-8')
if(req.method!=='POST'){res.statusCode=405;return res.end('{}')}
try{let data=req.body
if(!data){let chunks=[],size=0;for await(let c of req){if((size+=c.length)>1000000)throw Error('容量超過');chunks.push(c)}data=JSON.parse(Buffer.concat(chunks))}
res.end(q(convert(data)))}catch(e){res.end(q({error:e instanceof SyntaxError?e.message:'構文またはファイルサイズを確認してください'}))}
}
module.exports.convert=convert


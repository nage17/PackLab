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
const titles={IfStatement:'条件分岐',ForStatement:'繰り返し',ForOfStatement:'順番に取り出す',WhileStatement:'条件付きループ',FunctionDeclaration:'関数',ClassDeclaration:'クラス',VariableDeclaration:'変数・定数',BlockStatement:'処理',ExpressionStatement:'式',CallExpression:'呼び出し',Identifier:'名前',Literal:'値',ReturnStatement:'戻り値',TryStatement:'例外処理',ArrowFunctionExpression:'アロー関数',AwaitExpression:'完了を待つ',MemberExpression:'プロパティ',BinaryExpression:'演算',AssignmentExpression:'代入',ObjectExpression:'オブジェクト',ArrayExpression:'配列'}
const label=n=>titles[n.type]||esc(n.type)
function convert({source,cur,action,value}){
if(typeof source!=='string'||source.length>150000||!Number.isInteger(cur)||cur<0||cur>4)throw Error('ファイル形式またはサイズを確認してください')
let actions=[],doc=()=>source,result=source,set=s=>result=s,show=()=>{}
function tree(n,d){
if(d>60)throw Error('入れ子が深すぎます')
let children=[]
for(let [key,v] of Object.entries(n))for(let child of Array.isArray(v)?v:[v])if(child&&typeof child.type==='string'&&Number.isInteger(child.start))children.push([key,child])
let raw=source.slice(n.start,n.end)
let edit=()=>'<textarea class="fragment" rows="'+Math.min(10,raw.split('\n').length)+'" onchange="actions['+bind(x=>set(source.slice(0,n.start)+x+source.slice(n.end)))+'](this.value)">'+esc(raw)+'</textarea>'
let body=edit()
for(let [key,c] of children)body+='<details '+(d<1?'open':'')+'><summary>'+esc(key)+' · '+label(c)+'</summary>'+tree(c,d+1)+'</details>'
return body}
function bind(fn){return actions.push(fn)-1}
function field(val,fn){return '<input aria-label="値" value="'+esc(val)+'" onchange="actions['+bind(fn)+'](this.value)">'}
function btn(t,f){return '<button onclick="actions['+bind(f)+']()">'+t+'</button>'}
function menu(items,fn){return '<select onchange="if(this.selectedIndex)actions['+bind(fn)+'](this.selectedIndex-1)"><option>＋ 命令を追加</option>'+items.map(x=>'<option>'+x+'</option>').join('')+'</select>'}
function tile(c,h,body=''){return '<div class=tile style="--c:'+c+'"><div class=row>'+h+'</div>'+body+'</div>'}
const labels=['全員に伝える','本人に伝える','コマンドを実行'],calls=['world.sendMessage','event.player.sendMessage','event.player.runCommand']
function js(ast){
let s=doc(),cut=(n,t)=>set(s.slice(0,n.start)+t+s.slice(n.end)),src=n=>s.slice(n.start,n.end)
function list(ns,end,depth=0,player=false){
const slot=pos=>'<div class="slot" data-pos="'+pos+'" data-depth="'+depth+'" data-player="'+player+'"></div>'
return ns.map((n,i)=>{
const render=()=>{
let swap=j=>{let a=ns[Math.min(i,j)],b=ns[Math.max(i,j)];set(s.slice(0,a.start)+src(b)+s.slice(a.end,b.start)+src(a)+s.slice(b.end))}
let ctl='<span class=push></span>'+(i?btn('↑',()=>swap(i-1)):'')+(i+1<ns.length?btn('↓',()=>swap(i+1)):'')+btn('×',()=>cut(n,''))
let e=n.expression
if(n.type==='ImportDeclaration')return tile('#51617c','▣　モジュールを読み込む'+ctl,'<div class=raw>'+esc(src(n))+'</div>')
if(e?.type==='CallExpression'){
let key=src(e.callee),k=calls.indexOf(key),a=e.arguments[0]
if(k>=0&&e.arguments.length===1&&typeof a?.value==='string'&&a.type==='Literal')return tile(k===2?'#8760cd':'#2676cc',labels[k]+ctl,'<div class=row style="margin-top:7px">'+field(a.value,x=>cut(a,q(x)))+'</div>')
let spawn=key==='world.afterEvents.playerSpawn.subscribe',timer=key==='system.runInterval'
if((spawn||timer)&&a?.body?.type==='BlockStatement'&&a.type==='ArrowFunctionExpression'&&(timer||a.params[0]?.name==='event')){
let b=a.body,t=e.arguments[1]
return tile('#098974',(spawn?'⚑　スポーンしたとき':'◷　定期実行')+ctl,'<div class=inside>'+list(b.body,b.end-1,depth+1,spawn||player)+menu(spawn?labels:[labels[0]],j=>{let pos=b.end-1;set(s.slice(0,pos).trimEnd()+'\n  '+calls[j]+'('+q(j===2?'say Hello':'こんにちは！')+');\n'+s.slice(pos))})+'</div>'+(timer&&t?.type==='Literal'&&typeof t.value==='number'?'<div class=row>間隔 '+field(t.value,x=>/^\d+$/.test(x)&&+x>0?cut(t,x):show())+' tick</div>':''))
}}
let body=n.type==='IfStatement'&&!n.alternate?n.consequent:n.body
if(body?.type==='BlockStatement'&&['IfStatement','ForOfStatement','ForStatement','WhileStatement','FunctionDeclaration'].includes(n.type)){
let test=n.type==='IfStatement'||n.type==='WhileStatement'?field(src(n.test),x=>cut(n.test,x)):''
return tile('#ba681d',label(n)+ctl,'<div class=row>'+ (test||esc(s.slice(n.start,body.start)))+'</div><div class=inside>'+list(body.body,body.end-1,depth+1,player)+'</div><details><summary>構文を編集</summary>'+tree(n,0)+'</details>')
}
return tile('#536281',label(n)+ctl,tree(n,0))
}
return slot(n.start)+'<div class="piece" data-start="'+n.start+'" data-end="'+n.end+'">'+render().replace('<div class=row>','<div class=row><span class="grip" draggable="true" title="ドラッグして移動">⠿</span>')+'</div>'
}).join('')+slot(end)}
return list(ast.body,s.length)}
function json(root){
let jp={identifier:'アイテム ID',value:'表示名','minecraft:icon':'画像キー','minecraft:max_stack_size':'最大スタック数',category:'カテゴリー',textures:'画像のパス',name:'名前',description:'説明'}
function walk(val,path,parent,key){
if(val!==null&&typeof val==='object')return '<h3 style="margin:14px 0 7px;overflow-wrap:anywhere">'+esc(path||'JSON')+'</h3>'+Object.keys(val).map(k=>walk(val[k],path?path+' / '+k:k,val,k)).join('')
return tile(typeof val==='string'?'#2676bb':'#8058bd',esc(jp[key]||key)+field(typeof val==='string'?val:q(val),x=>{try{parent[key]=typeof val==='string'?x:JSON.parse(x);set(fmt(root))}catch{show()}})+btn('×',()=>{Array.isArray(parent)?parent.splice(key,1):delete parent[key];set(fmt(root))}))}
return root&&typeof root==='object'?walk(root,''):tile('#51617c',esc(q(root)))}

let root=parse(source,cur),html=cur?json(root):js(root)
if(html.length>3000000)throw Error('ブロック数が多すぎます')
if(action==='drop'&&!cur){
let {pos,depth,player,start,end,index}=value
if(!Number.isInteger(pos)||pos<0||pos>source.length||!Number.isInteger(depth)||depth<0||depth>60)throw SyntaxError('挿入位置が不正です')
let text=Number.isInteger(index)?[...templates,'event.player.sendMessage("こんにちは！");','event.player.runCommand("say Hello");'][index]:source.slice(start,end)
if(!text||(!player&&text.includes('event.player.')&&!text.includes('playerSpawn.subscribe')))throw SyntaxError('本人向けの命令はスポーン時の中に置いてください')
let base=source
if(index==null){
if(start<=pos&&pos<=end)return {source}
base=source.slice(0,start)+source.slice(end)
if(end<pos)pos-=end-start
}
let pad='  '.repeat(depth),before=base.slice(0,pos),after=base.slice(pos)
if(index!=null)text=text.replaceAll('\n','\n'+pad)
let insertion=before.trimEnd()+(before.trimEnd()?'\n':'')+pad+text+(after?'\n'+'  '.repeat(after.startsWith('}')?Math.max(0,depth-1):depth):'')
let next=insertion+after
parse(next,0);set(next)
}
else if(action==='add'&&!cur&&Number.isInteger(value)&&templates[value])set(source+'\n\n'+templates[value])
else if(Number.isInteger(action)&&Object.hasOwn(actions,action))actions[action](value)
return action==null?{html,count:actions.length}:{source:result}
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

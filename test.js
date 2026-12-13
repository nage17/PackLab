const assert=require('node:assert/strict')
const {convert}=require('./api/convert')
const examples=[
'class A { #private = 1; static { this.x = 42 } }',
'const n = data?.list?.[0] ?? 42;',
'async function* stream(){ yield await Promise.resolve(1) }',
'const { a, ...rest } = obj;',
'import data from "./data.json" with { type: "json" };',
'const n = 9_000n; const f = (x = 1) => x ** 2;',
'try { await import("./lib.js") } catch {}',
'using resource = open();',
'const regex = /[a-z]/v;',
'const p = Promise.withResolvers();'
]
for(const source of examples)assert.ok(convert({source,cur:0}).html)
const source='world.sendMessage("hi");'
assert.equal(convert({source,cur:0,action:1,value:'OK'}).source,'world.sendMessage("OK");')
assert.throws(()=>convert({source:'const =',cur:0}))
assert.ok(!convert({source:'const x = "</textarea><img onerror=1>";',cur:0}).html.includes('<img'))
console.log('OK')
const move=convert({cur:0,source:'if(true){}',action:'drop',value:{index:2,pos:9,depth:1}})
assert.match(move.source,/world.sendMessage/)
assert.match(convert({cur:0,source:move.source}).html,/data-depth="1"/)
assert.throws(()=>convert({cur:0,source:'',action:'drop',value:{index:11,pos:0,depth:0}}))
for(const example of examples){
 const tree=convert({source:example,cur:0,full:true}).html
 assert.ok(tree.includes('class="node jsnode"'))
 assert.ok(!tree.includes('class="fragment"'))
}
for(const data of [null,1,"text",[],{},[true,null,{"a":"b"}]]){
 assert.ok(convert({source:JSON.stringify(data),cur:1}).html.includes('aria-label="型"'))
}
for(let index=0;index<40;index++){
 let input=index===18?'function startHere() {\n}':index===19||index===20?'while(false){\n}':''
 let pos=input?input.length-1:0
 const {source}=convert({source:input,cur:0,action:'drop',value:{index,pos,depth:0,player:true}})
 assert.ok(convert({source,cur:0,full:true}).html)
}
console.log('Visual blocks tested')
const suggestions=convert({source:'const button = 1; function launch(item) { const { key } = item; }',cur:0})
for(const k of ['button','launch','item','key'])assert.ok(suggestions.symbols.includes(k))
const text=' { "list" : [ -12, true ], "4" : "value" } '
const view=convert({source:text,cur:1}).html
assert.ok(view.includes('data-start="'+text.indexOf('-12')+'" data-end="'+(text.indexOf('-12')+3)+'"'))
assert.ok(view.includes('data-start="'+text.indexOf('"4"')+'" data-end="'+(text.indexOf('"value"')+7)+'"'))
console.log('Assist metadata tested')
const jsonOrder=(source,key,index)=>{
 const html=convert({source,cur:1}).html
 const action=Number(html.match(new RegExp('data-order="(\\d+)" data-key="'+key+'"'))[1])
 return JSON.parse(convert({source,cur:1,action,value:index}).source)
}
assert.deepEqual(jsonOrder('["a","b","c"]','0',2),['b','c','a'])
assert.deepEqual(Object.keys(jsonOrder('{"one":1,"two":2}','two',0)),['two','one'])
const itemSource='{"minecraft:item":{"components":{}}}'
const componentMenu=convert({source:itemSource,cur:1}).html
const actionsWithPreset=[...componentMenu.matchAll(/<select[^>]*actions\[(\d+)\][^>]*>([^<]*(?:<option[^>]*>[^<]*<\/option>)*)<\/select>/g)]
const presetIndex=Number(actionsWithPreset.find(m=>m[2].includes('value="off"'))[1])
assert.equal(JSON.parse(convert({source:itemSource,cur:1,action:presetIndex,value:'off'}).source)['minecraft:item'].components['minecraft:allow_off_hand'],true)
const dragSource='const x = 1;\nconst y = 2;'
assert.equal(convert({source:dragSource,cur:0,action:'drop',value:{pos:dragSource.length,start:0,end:12,depth:0}}).source,'const y = 2;\nconst x = 1;')

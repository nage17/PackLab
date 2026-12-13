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

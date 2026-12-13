const fs = require('node:fs')
fs.mkdirSync('docs',{recursive:true})
for (const name of ['acorn.js','acorn.txt','public/extras.js','public/extras.css','public/workspace.css','public/workspace.js','public/studio.css','public/studio.js','public/project.js','public/ids.js','public/assist.js','public/assist.css','public/catalog.js','public/tools.js','public/zip.js','public/fflate.txt']) {
  fs.copyFileSync(name,'docs/'+name.split('/').pop())
}
const core = fs.readFileSync('api/convert.js','utf8').split('module.exports=')[0]
  .replace("const acorn=require('../acorn.js')",'')
fs.writeFileSync('docs/convert.js','window.convertPack = (()=>{\n'+core+'\nreturn convert;\n})();')
const html = fs.readFileSync('public/index.html','utf8')
  .replace('<script src=zip.js>', '<script src="acorn.js"></script><script src="convert.js"></script><script src=zip.js>')
  .replace(/let r=await fetch[^\n]*\r?\nlet data=await r.json\(\)/,'let data=window.convertPack({source:doc(),cur:project.script()?0:1,action,value,full})')
  .replace('同期時にこのファイルを変換サーバーへ送信します','変換と自動保存はこのブラウザ内で行います')
  .replace('コードとサーバー接続を確認してください','コードを確認してください')
if(html.includes('fetch(')||!html.includes('window.convertPack'))throw Error('Static build failed')
fs.writeFileSync('docs/index.html',html)
fs.writeFileSync('docs/.nojekyll','')


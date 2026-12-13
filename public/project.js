const project=(()=>{
 const standard=[...paths],text=bytes=>new TextDecoder('utf-8',{fatal:true}).decode(bytes)
 const decode=str=>Uint8Array.from(atob(str),ch=>ch.charCodeAt(0))
 function encode(buf){
  let s=''
  for(let i=0;i<buf.length;i+=16384)s+=String.fromCharCode(...buf.subarray(i,i+16384))
  return btoa(s)
 }
 function read(i,model=p){try{return JSON.parse(model.docs[i])}catch{return null}}
 function setup(m=p){
  m.files??=[...standard]
  m.binary??={'RP/textures/items/crystal.png':m.pic.split(',')[1]}
  m.omit??=[]
  m.effects??={}
  if(m===p){paths=m.files;if(!paths[cur]||!active(cur,m))cur=active(0,m)?0:entries(m)[0]??2}
  return m
 }
 function active(i,m=p){return !m.omit.includes(i)}
 function use(i,m=p){m.omit=m.omit.filter(x=>x!==i)}
 function script(i=cur){return /\.m?js$/i.test(paths[i])}
 function entries(m=p){return m.files.map((f,i)=>i).filter(i=>active(i,m)&&/^BP\/items\/.*\.json$/i.test(m.files[i])&&read(i,m)?.['minecraft:item'])}
 function key(def){
  const x=def?.components?.['minecraft:icon']
  return typeof x==='string'?x:x?.textures?.default||x?.texture
 }
 function picture(i,m=p){
  let d=read(i,m)?.['minecraft:item'],k=key(d),path=read(3,m)?.texture_data?.[k]?.textures
  if(Array.isArray(path))path=path[0]
  if(typeof path!=='string')return ''
  return 'RP/'+path.replace(/\.png$/i,'')+'.png'
 }
 function image(path,m=p){return m.binary[path]?'data:image/png;base64,'+m.binary[path]:''}
 function icon(i){return image(picture(i))}
 function addDoc(m,path,source){
  let i=m.files.indexOf(path)
  if(i<0)i=m.files.push(path)-1
  m.docs[i]=source;use(i,m);delete m.binary[path];return i
 }
 function checkPath(path){
  if(!path||path.length>512||path.split('/').some(k=>!k||['..','.','__proto__','constructor','prototype'].includes(k))||/[\x00-\x1f:\\]/.test(path))throw Error('保存できないファイル名があります。')
 }
 function validate(){
  for(let i of [2,4])if(!read(i)?.header?.uuid)throw Error('パックの基本設定を確認してください')
  if(active(3)&&!read(3)?.texture_data)throw Error('画像の設定を確認してください')
  let ids=new Set()
  paths.forEach((path,i)=>{
   if(!active(i))return
   if(script(i)){
    if(window.acorn)try{acorn.parse(p.docs[i],{ecmaVersion:'latest',sourceType:'module'})}catch{throw Error(path.split('/').pop()+' の構文を確認してください')}
   }else{
    const data=JSON.parse(p.docs[i])
    if(/^BP\/items\//.test(path)){
     let id=data?.['minecraft:item']?.description?.identifier
     if(!id||ids.has(id))throw Error('アイテムIDの重複や空欄を確認してください')
     ids.add(id)
    }
   }
  })
 }
 function pack(type){
  validate()
  const out=Object.create(null)
  function put(path,bytes){
   checkPath(path)
   if(type==='both'||path.startsWith(type+'/'))out[type==='both'?path:path.slice(3)]=bytes
  }
  for(let [path,b64] of Object.entries(p.binary))put(path,decode(b64))
  paths.forEach((path,i)=>{if(active(i))put(path,fflate.strToU8(p.docs[i]))})
  return fflate.zipSync(out)
 }
 function blank(){
  let m=setup(structuredClone(starterBase))
  m.binary={};m.omit=[0,1,3];m.docs[0]='';m.docs[1]='{}'
  m.docs[3]=fmt({resource_pack_name:'PackLab',texture_name:'atlas.items',texture_data:{}})
  let b=manifest(true),r=manifest(false)
  m.name='新しいアドオン'
  b.header.name=m.name+' BP';r.header.name=m.name+' RP'
  b.dependencies=[{uuid:r.header.uuid,version:r.header.version}]
  m.docs[2]=fmt(b);m.docs[4]=fmt(r)
  return m
 }
 function wire(m){
  const bp=read(2,m),rp=read(4,m)
  if(!bp||!rp)throw Error('基本設定を確認してください')
  bp.dependencies??=[]
  if(!bp.dependencies.some(d=>d.uuid===rp.header.uuid))bp.dependencies.push({uuid:rp.header.uuid,version:rp.header.version})
  m.docs[2]=fmt(bp)
 }
 function ensureScript(m){
  const bp=read(2,m)
  if(!bp.modules.some(x=>x.type==='script'))bp.modules.push({type:'script',language:'javascript',entry:m.files[0].slice(3),uuid:uid(),version:[1,0,0]})
  bp.dependencies??=[]
  if(!bp.dependencies.some(d=>d.module_name==='@minecraft/server'))bp.dependencies.push({module_name:'@minecraft/server',version:'2.12.0'})
  m.docs[2]=fmt(bp);use(0,m)
 }
 function restoreEffects(m){
  m.effects={}
  let data=m.docs[0].match(/^\/\/ PackLab food: (.+)$/m)
  if(data)try{let obj=JSON.parse(data[1]);if(obj&&typeof obj==='object'&&!Array.isArray(obj))m.effects=obj}catch{}
 }
 function effects(m){
  const mark='// PackLab food: ',end='// PackLab food end'
  let source=m.docs[0]
  if(source.includes(mark)&&!source.includes(end))throw Error('食べ物の効果の設定が途中で切れています。上級者モードで確認してください。')
  source=source.replace(/^\/\/ PackLab food: .*\n[\s\S]*?^\/\/ PackLab food end[^\n]*/m,'')
  if(Object.keys(m.effects).length){
   ensureScript(m)
   source=source.trimEnd()+'\n\n'+mark+q(m.effects)+'\n'+
   'import { world as packLabFoodWorld } from "@minecraft/server";\n'+
   'packLabFoodWorld.afterEvents.itemCompleteUse.subscribe(({itemStack,source}) => {\n'+
   '  const effect = '+q(m.effects)+'[itemStack.typeId];\n'+
   '  if (effect) source.addEffect(effect, 200, {amplifier: 0});\n});\n'+end+'\n'
  }
  m.docs[0]=source
 }
 function importPacks(files){
  const manifests=[...files.keys()].filter(x=>/(^|\/)manifest\.json$/i.test(x))
  if(!manifests.length)throw Error('パックの情報が見つかりません。パックのフォルダ全体を選んでください。')
  const roots=new Map(),mapped=new Map()
  for(let file of manifests){
   let data=JSON.parse(text(files.get(file))),kind=data.modules?.some(x=>x.type==='resources')?'RP':data.modules?.some(x=>['script','data'].includes(x.type))?'BP':''
   if(!kind||!data.header?.uuid||roots.has(kind))throw Error('ビヘイビアとリソースを各1パックまで選んでください。')
   roots.set(kind,{prefix:file.slice(0,-13),data})
  }
  for(let [file,bytes] of files){
   let root=[...roots].sort((a,b)=>b[1].prefix.length-a[1].prefix.length).find(([,r])=>file.startsWith(r.prefix))
   if(!root)throw Error('パックの外にファイルがあります。パックだけを選んでください。')
   let path=root[0]+'/'+file.slice(root[1].prefix.length)
   if(mapped.has(path))throw Error('同名のファイルがあります。')
   mapped.set(path,bytes)
  }
  const m=blank()
  if(roots.size===1){
   const keep=roots.has('BP')?'RP/':'BP/'
   if(p.loaded?.includes(keep.slice(0,2))){
    for(let [file,b64] of Object.entries(p.binary))if(file.startsWith(keep))mapped.set(file,decode(b64))
    paths.forEach((f,i)=>{if(f.startsWith(keep)&&active(i))mapped.set(f,fflate.strToU8(p.docs[i]))})
   }
  }
  m.loaded=['BP','RP'].filter(k=>mapped.has(k+'/manifest.json'))
  for(const i of [2,4])if(mapped.has(m.files[i]))m.docs[i]=text(mapped.get(m.files[i]))
  const bp=read(2,m),rp=read(4,m)
  m.name=(roots.get('BP')||roots.get('RP')).data.header.name.replace(/ (BP|RP)$/,'')
  const entry=bp.modules.find(x=>x.type==='script')?.entry
  if(entry){checkPath(entry);m.files[0]='BP/'+entry}
  const first=[...mapped.keys()].find(x=>/^BP\/items\/.+\.json$/i.test(x))
  if(first)m.files[1]=first
  for(const [path,bytes] of mapped){
   const known=m.files.indexOf(path)
   if(known>=0||(/\.(json|m?js)$/i.test(path)&&bytes.length<150000)){
    try{
     const source=text(bytes)
     if(source.length>150000)throw Error('編集できる文字数を超えています')
     if(/\.json$/i.test(path))JSON.parse(source)
     addDoc(m,path,source);continue
    }catch(e){if(known>=0||path.startsWith('BP/items/'))throw Error(path+' を読み込めません。'+e.message)}
   }
   m.binary[path]=encode(bytes)
  }
  if(!roots.has('BP')&&!mapped.has('BP/manifest.json')){bp.dependencies=[];m.docs[2]=fmt(bp);wire(m)}
  if(mapped.has('BP/manifest.json')&&!mapped.has('RP/manifest.json')){const ref=bp.dependencies?.find(x=>x.uuid);if(ref){rp.header.uuid=ref.uuid;rp.header.version=ref.version;m.docs[4]=fmt(rp)}}
  restoreEffects(m)
  m.pic=image(picture(1,m),m)||starterBase.pic
  return m
 }
 async function load(input){
  let selected=[...input.files];input.value=''
  if(!selected.length)return
  try{
   const files=new Map(),limit=24*1024*1024
   let size=0,total=0
   function put(name,bytes){
    checkPath(name)
    if(files.has(name))throw Error('同じ名前のファイルを複数選択しています。')
    if(files.size>=2000||(size+=bytes.length)>limit)throw Error('展開後24MB、2,000ファイルまでです。')
    files.set(name,bytes)
   }
   function unzip(bytes,prefix='',level=0){
    const names=new Set()
    const zip=fflate.unzipSync(bytes,{filter:f=>{
     if(f.name.endsWith('/'))return false
     checkPath(f.name)
     if(names.has(f.name)||names.size>=2000||(total+=f.originalSize)>limit*2)throw Error('アーカイブのサイズや重複を確認してください。')
     names.add(f.name);return true
    }})
    for(let [name,data] of Object.entries(zip)){
     if(!level&&/\.mcpack$/i.test(name))unzip(data,prefix+name+'/',1)
     else put(prefix+name,data)
    }
   }
   if(selected.reduce((a,b)=>a+b.size,0)>limit)throw Error('合計24MBまでのファイルを選択してください。')
   for(let f of selected){
    let bytes=new Uint8Array(await f.arrayBuffer())
    if(!f.webkitRelativePath&&/\.(mcaddon|mcpack|zip)$/i.test(f.name))unzip(bytes,f.name+'/')
    else put(f.webkitRelativePath||f.name,bytes)
   }
   let next,index=0,isPack=[...files.keys()].some(k=>k.includes('/'))
   if(isPack){
    next=importPacks(files)
    let n=entries(next).length
    if(!confirm(files.size+' ファイル（アイテム '+n+' 件）を読み込み、現在のプロジェクトを置き換えますか？'))return
    index=active(0,next)?0:entries(next)[0]??2
   }else{
    next=structuredClone(p)
    let first=true
    for(let [name,bytes] of files){
     const source=text(bytes)
     if(source.length>150000)throw Error('1ファイル15万文字までです')
     let i
     if(/\.m?js$/i.test(name)){
      i=selected.length===1||name==='main.js'?0:addDoc(next,'BP/scripts/'+name,source)
      if(!i)ensureScript(next)
     }else{
      const obj=JSON.parse(source)
      if(obj['minecraft:item']){
       const id=obj['minecraft:item'].description.identifier
       i=entries(next).find(j=>read(j,next)['minecraft:item'].description.identifier===id)
       if(i==null){let path='BP/items/'+name;if(next.files.includes(path))path='BP/items/'+uid()+'.json';i=addDoc(next,path,source)}
      }else i=obj.modules?.some?.(x=>x.type==='resources')?4:obj.header&&obj.modules?2:obj.texture_data?3:addDoc(next,'BP/'+name,source)
     }
     next.docs[i]=source;use(i,next);if(first){index=i;first=false}
    }
    restoreEffects(next)
    if(!confirm(files.size+' ファイルを読み込みますか？ 同じ名前やIDのデータは置き換えます。'))return
   }
   remember();p=next;cur=index;setup()
   if(!isPack&&!entries().includes(cur)){studio.open('base');studio.mode(true);return}
   studio.open(entries().includes(cur)?cur:entries()[0]??'base');show()
  }catch(e){alert('読み込めませんでした。'+e.message)}
 }
 return {checkPath,encode,setup,read,entries,icon,key,picture,active,use,validate,pack,addDoc,script,wire,ensureScript,effects,restoreEffects,load,image,blank}
})()
project.setup()

const storage=(()=>{
 let db,seq=0
 const connect=()=>db??=new Promise((resolve,reject)=>{
  const req=indexedDB.open('packlab-device',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('projects')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>resolve(req.result)
 })
 async function large(value){
  const base=await connect()
  return new Promise((resolve,reject)=>{
   const tx=base.transaction('projects',value?'readwrite':'readonly')
   const table=tx.objectStore('projects')
   const req=value?table.put(value,'work'):table.get('work')
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }
 function save(){
  const ticket=++seq
  try{localStorage.packlab1=q(p);return '自動保存済み'}catch{}
  large(p).then(()=>{
   if(ticket!==seq)return
   localStorage.packlab1='@large'
   if($('state'))$('state').textContent='✓ 自動保存済み'
   $('status').textContent=$('status').textContent.replace('端末に保存中','自動保存済み')
  }).catch(()=>{
   if(ticket!==seq)return
   const error='⚠ 保存できません。書き出して保管してください。'
   $('status').textContent=error;if($('state'))$('state').textContent=error
  })
  return '端末に保存中'
 }
 async function start(){
  let big=false
  try{big=localStorage.packlab1==='@large'}catch{}
  if(big){
   document.body.inert=true
   try{
    const m=await large()
    if(!m?.files)throw Error()
    p=m;project.setup();studio.open(project.entries()[0]??'base')
   }catch{alert('保存済みのプロジェクトを開けませんでした。ページを再読み込みしてください。');return}
   document.body.inert=false
  }
  studio.mode(false)
 }
 return {save,start}
})()

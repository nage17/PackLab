const http=require('node:http'),fs=require('node:fs'),convert=require('./api/convert')
const routes={'/extras.js':['extras.js','text/javascript'],'/extras.css':['extras.css','text/css'],'/workspace.js':['workspace.js','text/javascript'],'/workspace.css':['workspace.css','text/css'],'/studio.js':['studio.js','text/javascript'],'/studio.css':['studio.css','text/css'],'/project.js':['project.js','text/javascript'],'/ids.js':['ids.js','text/javascript'],'/assist.js':['assist.js','text/javascript'],'/assist.css':['assist.css','text/css'],'/catalog.js':['catalog.js','text/javascript'],'/tools.js':['tools.js','text/javascript'],'/':['index.html','text/html; charset=utf-8'],'/zip.js':['zip.js','text/javascript'],'/fflate.txt':['fflate.txt','text/plain']}
http.createServer((req,res)=>{
  if(req.url==='/api/convert')return convert(req,res)
  if(!Object.hasOwn(routes,req.url)){res.writeHead(404);return res.end()}
  const [file,type]=routes[req.url]
  res.setHeader('Content-Type',type)
  res.end(fs.readFileSync(__dirname+'/public/'+file))
}).listen(process.env.PORT||3217,'127.0.0.1')


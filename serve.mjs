import { createServer } from 'node:http';
import { createReadStream, statSync, realpathSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep, extname } from 'node:path';
const root = realpathSync(resolve('out'));
const port = Number(process.env.PORT || 4176);
const basePath = '/official-leizcine-web';
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json', '.txt':'text/plain; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.webp':'image/webp', '.mp4':'video/mp4', '.woff2':'font/woff2', '.ico':'image/x-icon' };
const within=(file)=>{const rel=relative(root,file);return rel!=='..'&&!rel.startsWith('..'+sep)&&!isAbsolute(rel)};
createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  try {
    let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname==='/'||pathname===basePath){res.writeHead(302,{Location:basePath+'/'}).end();return;}
    if(!pathname.startsWith(basePath+'/')){res.writeHead(404).end();return;}
    pathname=pathname.slice(basePath.length);
    if(pathname.includes('\\')||pathname.includes(':')||pathname.includes('\0'))throw Error('bad path');
    let file=resolve(root,'.'+pathname);if(!within(file))throw Error('bad path');
    try{if(statSync(file).isDirectory())file=resolve(file,'index.html')}catch{if(!extname(file))file+='.html'}
    file=realpathSync(file);if(!within(file))throw Error('bad path');const info=statSync(file);if(!info.isFile())throw Error('not file');
    const headers={'Content-Type':mime[extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
    let start=0,end=info.size-1,status=200;
    if(req.headers.range){const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);if(!match){res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();return;}start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),end):end;if(start>end){res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();return;}status=206;headers['Content-Range']=`bytes ${start}-${end}/${info.size}`;}
    headers['Content-Length']=String(end-start+1);res.writeHead(status,headers);if(req.method==='HEAD')res.end();else createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(404,{'Content-Type':'text/plain'}).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`LeizCine static preview: http://127.0.0.1:${port}${basePath}/`));

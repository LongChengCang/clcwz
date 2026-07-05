import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 8766;

function safeFile(v) {
  return v && !v.includes('..') && !v.includes('/') && !v.includes('\\') ? v : null;
}
function today() { return new Date().toISOString().slice(0,10); }

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

function parseMd(c) {
  var m=c.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if(!m) return null;
  var f={};
  m[1].split('\n').forEach(function(l){
    var kv=l.match(/^(\w+):\s*(.+)$/);
    if(kv){
      var v=kv[2].trim();
      if((v.startsWith("'")&&v.endsWith("'"))||(v.startsWith('"')&&v.endsWith('"'))) v=v.slice(1,-1);
      if(kv[1]==='tags') f.tags=v.replace(/^\[|\]$/g,'').split(',').map(function(t){return t.trim().replace(/^['"]|['"]$/g,'')}).filter(Boolean);
      else f[kv[1]]=v;
    }
  });
  return {fm:f,body:m[2].trim()};
}

var CSS='*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}'+
'body{font-family:"Inter",-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC",sans-serif;background:#fefcf6;color:#1e293b;line-height:1.6}'+
'.nav{background:rgba(255,255,255,.88);backdrop-filter:blur(12px);border-bottom:1px solid #f0ebe3;position:sticky;top:0;z-index:100;padding:0 24px;background:rgba(254,252,246,.92);backdrop-filter:blur(12px)}'+
'.nav-inner{max-width:860px;margin:0 auto;display:flex;align-items:center;height:56px;gap:12px}'+
'.nav-logo{font-weight:700;font-size:18px;color:#0f172a;display:flex;align-items:center;gap:8px}'+
'.nav-logo .mark{width:26px;height:26px;background:#2B7FD8;border-radius:7px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700}'+
'.nav-links{margin-left:auto;display:flex;gap:4px}'+
'.nav-links a{color:#64748b;font-size:13px;padding:6px 12px;border-radius:6px;text-decoration:none;transition:all .2s}'+
'.nav-links a:hover,.nav-links a.active{color:#0f172a;background:#eef2ff}'+
'.container{max-width:720px;margin:32px auto;padding:0 24px}'+
'.card{background:#fff;border-radius:12px;padding:28px;border:1px solid #f0ebe3}'+
'.card h1{font-size:22px;font-weight:700;color:#0f172a;margin-bottom:4px}'+
'.card .sub{color:#94a3b8;font-size:13px;margin-bottom:24px}'+
'.msg{padding:12px 16px;border-radius:8px;margin-bottom:20px;font-size:14px}'+
'.msg.ok{background:#f0fdf4;color:#16a34a;border:1px solid #bbf7d0}'+
'.msg.err{background:#fef2f2;color:#dc2626;border:1px solid #fecaca}'+
'.form-group{margin-bottom:18px}'+
'.form-group label{display:block;font-size:13px;font-weight:600;color:#334155;margin-bottom:4px}'+
'.form-group input,.form-group textarea,.form-group select{width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:8px;font-size:14px;font-family:inherit}'+
'.form-group input:focus,.form-group textarea:focus{outline:none;border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.1)}'+
'.form-group textarea{resize:vertical;min-height:120px}'+
'.form-row{display:flex;gap:12px}'+
'.form-row>*{flex:1}'+
'.type-group{display:flex;gap:16px;margin-bottom:18px}'+
'.type-group label{display:flex;align-items:center;gap:8px;padding:10px 16px;border:2px solid #e2e8f0;border-radius:10px;cursor:pointer;transition:all .2s;font-size:14px;font-weight:500}'+
'.type-group label:hover{border-color:#94a3b8}'+
'.type-group label:has(input:checked){border-color:#2B7FD8;background:#e8f4f8}'+
'.btn{padding:10px 24px;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s}'+
'.btn-primary{background:#1e293b;color:#fff}'+
'.btn-primary:hover{background:#0f172a}'+
'.btn-primary:disabled{opacity:.5}'+
'.btn-secondary{background:#f1f5f9;color:#64748b;display:inline-block;text-decoration:none;line-height:1.4}'+
'.btn-secondary:hover{background:#e2e8f0}'+
'.form-actions{display:flex;gap:12px;margin-top:24px;padding-top:20px;border-top:1px solid #f1f3f5}'+
'.tag-hint{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}'+
'.tag-hint span{background:#f1f5f9;padding:2px 10px;border-radius:10px;font-size:11px;color:#64748b;cursor:pointer;transition:all .2s}'+
'.tag-hint span:hover{background:#e2e8f0}'+
'table{width:100%;border-collapse:collapse;font-size:14px}'+
'th{text-align:left;padding:10px 12px;color:#64748b;font-weight:600;font-size:12px;border-bottom:1px solid #f1f3f5}'+
'td{padding:10px 12px;border-bottom:1px solid #f8fafc}'+
'.badge{display:inline-block;padding:1px 8px;border-radius:8px;font-size:11px;font-weight:600}'+
'.badge-self{background:#eef2ff;color:#3b82f6}'+
'.badge-external{background:#f0fdf4;color:#16a34a}'+
'.actions a,.actions button{color:#94a3b8;font-size:12px;margin-right:8px;transition:color .2s;background:none;border:none;cursor:pointer;padding:0;font-family:inherit;text-decoration:none}'+
'.actions a:hover{color:#3b82f6}'+
'.actions button:hover{color:#dc2626}'+
'.empty{text-align:center;padding:40px;color:#94a3b8;font-size:14px}'+
'@media(max-width:640px){.form-row{flex-direction:column}.card{padding:20px}}';

function nav(pos){
  var items=[['/','写文章'],['/list','已发布'],['http://127.0.0.1:4321','查看站点']];
  return '<nav class="nav"><div class="nav-inner"><div class="nav-logo"><span class="mark">C</span>管理后台</div><div class="nav-links">'
    +items.map(function(a,i){return '<a href="'+a[0]+'"'+(i===pos?' class="active"':'')+(a[0].startsWith('http')?' target="_blank"':'')+'>'+a[1]+'</a>'}).join('')
    +'</div></div></nav>';
}

function writePage(msg){
  return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">'
    +'<title>写文章 - 管理后台</title><style>'+CSS+'</style></head><body>'
    +nav(0)
    +'<div class="container"><div class="card">'
    +(msg||'')
    +'<h1>写文章</h1><p class="sub">添加一篇新文章到个人站点</p>'
    +'<form method="POST" action="/save" onsubmit="document.getElementById(\'sb\').disabled=true">'
    +'<div class="type-group">'
    +'<label><input type="radio" name="type" value="self" checked onchange="tt()"><span>✍️ 本站文章</span></label>'
    +'<label><input type="radio" name="type" value="external" onchange="tt()"><span>📎 公众号文章</span></label>'
    +'</div>'
    +'<div class="form-group"><label>文章标题 *</label><input type="text" name="title" required placeholder="输入文章标题"></div>'
    +'<div class="form-row">'
    +'<div class="form-group"><label>日期</label><input type="date" name="date" value="'+today()+'"></div>'
    +'<div class="form-group"><label>分类标签</label><input type="text" name="tags" id="tg" placeholder="逗号分隔" value="随笔">'
    +'<div class="tag-hint">'
    +['技术','生活','读书','随笔','项目','摄影'].map(function(t){return '<span onclick="at(\''+t+'\')">'+t+'</span>'}).join('')
    +'</div></div>'
    +'<div class="form-group"><label>封面图标</label><input type="text" name="emoji" placeholder="如 📷 🐍" value="📝"></div>'
    +'</div>'
    +'<div class="form-group"><label>摘要</label><textarea name="summary" rows="2" placeholder="文章简短介绍"></textarea></div>'
    +'<div class="form-group" id="ug" style="display:none"><label>公众号文章链接 *</label><input type="url" name="url" placeholder="https://mp.weixin.qq.com/s/..."></div>'
    +'<div class="form-group" id="cg"><label>正文（Markdown 格式）</label><textarea name="content" rows="12" placeholder="支持 Markdown 语法"></textarea></div>'
    +'<div class="form-group" style="padding:16px;background:#f8fafc;border:1px dashed #d0d5dd;border-radius:8px">'
    +'<label style="font-size:13px">插入图片</label>'
    +'<p style="font-size:12px;color:#94a3b8;margin:4px 0">把图片放到 <code>public/images/</code> 目录，然后在正文里写：</p>'
    +'<code style="display:block;padding:6px 10px;background:#f1f5f9;border-radius:4px;font-size:13px">![描述](/images/图片名.jpg)</code>'
    +'</div>'
    +'<div class="form-actions">'
    +'<button type="submit" class="btn btn-primary" id="sb">发布文章</button>'
    +'<button type="reset" class="btn btn-secondary" onclick="return confirm(\'清空所有输入？\')">重置</button>'
    +'</div></form></div></div>'
    +'<script>function tt(){var e=document.querySelector(\'input[name="type"]:checked\').value==="external";'
    +'document.getElementById("ug").style.display=e?"":"none";document.getElementById("cg").style.display=e?"none":""}'
    +'function at(t){var i=document.getElementById("tg");var x=i.value.split(/[,，]/).map(function(t){return t.trim()}).filter(Boolean);'
    +'if(x.indexOf(t)===-1){x.push(t);i.value=x.join(", ")}}</script>'
    +'</body></html>';
}

function listPage(msg){
  var postsDir=path.join(DIR,'src','content','posts');
  var extPath=path.join(DIR,'src','data','external.json');
  var files=fs.existsSync(postsDir)?fs.readdirSync(postsDir).filter(function(f){return f.endsWith('.md')}):[];
  var posts=files.map(function(f){
    var c=fs.readFileSync(path.join(postsDir,f),'utf-8');
    var t=(c.match(/^title:\s*['"](.+?)['"]/m)||[])[1]||f;
    var d=(c.match(/^date:\s*(.+?)$/m)||[])[1]||'';d=d.replace(/'/g,'').trim();
    return {file:f,title:t,date:d,type:'self'};
  });
  var ext=[];
  if(fs.existsSync(extPath)){
    try{var ed=JSON.parse(fs.readFileSync(extPath,'utf-8'));ext=ed.map(function(e,i){return{file:'ext_'+i,title:e.title,date:e.date,type:'external'}})}catch(e){}
  }
  var all=posts.concat(ext).sort(function(a,b){return b.date.localeCompare(a.date)});
  var rows=all.map(function(a){
    var badge=a.type==='self'?'<span class="badge badge-self">本站</span>':'<span class="badge badge-external">公众号</span>';
    var editLink=a.type==='self'?'<a href="/edit?file='+encodeURIComponent(a.file)+'">编辑</a>':'';
    var delForm='<form method="POST" action="/delete" style="display:inline" onsubmit="return confirm(\'确定删除？\')">'
      +'<input type="hidden" name="file" value="'+(a.type==='self'?encodeURIComponent(a.file):'')+'">'
      +'<input type="hidden" name="title" value="'+encodeURIComponent(a.title)+'">'
      +'<input type="hidden" name="type" value="'+a.type+'">'
      +'<button type="submit">删除</button></form>';
    return '<tr><td style="color:#94a3b8;font-size:13px">'+a.date+'</td><td style="font-weight:500">'+esc(a.title)
      +'</td><td>'+badge+'</td><td class="actions">'+editLink+delForm+'</td></tr>';
  }).join('');
  return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">'
    +'<title>已发布 - 管理后台</title><style>'+CSS+'</style></head><body>'
    +nav(1)
    +'<div class="container"><div class="card">'
    +(msg||'')
    +'<h1>已发布</h1><p class="sub">共 '+all.length+' 篇文章</p>'
    +(all.length===0?'<div class="empty">还没有文章</div>':'<table><tr><th>日期</th><th>标题</th><th>类型</th><th>操作</th></tr>'+rows+'</table>')
    +'</div></div></body></html>';
}

function editPage(title,file,fm,body,msg){
  var d=fm.date||today();
  var tg=(fm.tags||[]).join(', ');
  return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">'
    +'<title>编辑文章 - 管理后台</title><style>'+CSS+'</style></head><body>'
    +nav(1)
    +'<div class="container"><div class="card">'
    +(msg||'')
    +'<h1>编辑文章</h1><p class="sub">'+esc(file)+'</p>'
    +'<form method="POST" action="/update" onsubmit="document.getElementById(\'ub\').disabled=true">'
    +'<input type="hidden" name="file" value="'+encodeURIComponent(file)+'">'
    +'<div class="form-group"><label>文章标题 *</label><input type="text" name="title" required value="'+esc(title)+'"></div>'
    +'<div class="form-row">'
    +'<div class="form-group"><label>日期</label><input type="date" name="date" value="'+d+'"></div>'
    +'<div class="form-group"><label>分类标签</label><input type="text" name="tags" id="tg" value="'+esc(tg)+'">'
    +'<div class="tag-hint">'
    +['技术','生活','读书','随笔','项目','摄影'].map(function(t){return '<span onclick="at(\''+t+'\')">'+t+'</span>'}).join('')
    +'</div></div>'
    +'<div class="form-group"><label>封面图标</label><input type="text" name="emoji" value="📝"></div>'
    +'</div>'
    +'<div class="form-group"><label>摘要</label><textarea name="summary" rows="2">'+esc(fm.summary||'')+'</textarea></div>'
    +'<div class="form-group"><label>正文</label><textarea name="content" rows="14">'+((body||'').replace(/</g,'&lt;').replace(/>/g,'&gt;'))+'</textarea></div>'
    +'<div class="form-actions">'
    +'<button type="submit" class="btn btn-primary" id="ub">保存修改</button>'
    +'<a href="/list" class="btn btn-secondary">取消</a>'
    +'</div></form></div></div>'
    +'<script>function at(t){var i=document.getElementById("tg");var x=i.value.split(/[,，]/).map(function(t){return t.trim()}).filter(Boolean);if(x.indexOf(t)===-1){x.push(t);i.value=x.join(", ")}}</script>'
    +'</body></html>';
}

function parseBody(req,cb){
  var b='';
  req.on('data',function(c){b+=c});
  req.on('end',function(){cb(new URLSearchParams(b))});
}

var server=http.createServer(function(req,res){
  var url=new URL(req.url,'http://localhost:'+PORT);
  var pn=url.pathname;
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET,POST');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}

  function h(code,str){res.writeHead(code,{'Content-Type':'text/html; charset=utf-8'});res.end(str);}

  if(pn==='/'&&req.method==='GET') return h(200,writePage());
  if(pn==='/list'&&req.method==='GET') return h(200,listPage());

  if(pn==='/edit'&&req.method==='GET'){
    var file=decodeURIComponent(url.searchParams.get('file')||'');
    var mdPath=path.join(DIR,'src','content','posts',file);
    if(!safeFile(file)||!fs.existsSync(mdPath)) return h(200,listPage('<div class="msg err">文件不存在</div>'));
    var c=fs.readFileSync(mdPath,'utf-8');
    var p=parseMd(c);
    if(!p) return h(200,listPage('<div class="msg err">格式解析失败</div>'));
    return h(200,editPage(p.fm.title,file,p.fm,p.body));
  }

  if(pn==='/save'&&req.method==='POST') return parseBody(req,function(params){
    var title=params.get('title')?.trim();
    var date=params.get('date')||today();
    var tags=(params.get('tags')?.split(/[,，]/).map(function(t){return t.trim()}).filter(Boolean))||['随笔'];
    var summary=params.get('summary')?.trim()||'';
    var type=params.get('type')||'self';
    var extUrl=params.get('url')?.trim()||'';
    var content=params.get('content')?.trim()||'';
    if(!title) return h(200,writePage('<div class="msg err">请输入标题</div>'));
    try{
      if(type==='external'){
        if(!extUrl) return h(200,writePage('<div class="msg err">公众号文章需要填写链接</div>'));
        var ep=path.join(DIR,'src','data','external.json');
        var ex=fs.existsSync(ep)?JSON.parse(fs.readFileSync(ep,'utf-8')):[];
        ex.push({title:title,date:date,tags:tags,summary:summary,url:extUrl});
        fs.writeFileSync(ep,JSON.stringify(ex,null,2),'utf-8');
        h(200,writePage('<div class="msg ok">✅ 公众号文章已添加</div>'));
      }else{
        var slug=title.toLowerCase()
          .replace(/[^a-z0-9\u4e00-\u9fff\s-]/g,'').trim()
          .replace(/[\s]+/g,'-')
          .replace(/-+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)||'post';
        var mdPath=path.join(DIR,'src','content','posts',slug+'.md');
        if(fs.existsSync(mdPath)) return h(200,writePage('<div class="msg err">文章已存在，请修改标题</div>'));
        var fm='---\ntitle: \''+title.replace(/'/g,"\\'")+'\'\ndate: '+date+'\ntags: ['+tags.map(function(t){return "'"+t+"'"}).join(', ')+']\nsummary: \''+summary.replace(/'/g,"\\'")+'\'\n---\n\n'+(content||'（正文待补充）')+'\n';
        fs.writeFileSync(mdPath,fm,'utf-8');
        h(200,writePage('<div class="msg ok">✅ 文章已发布</div>'));
      }
    }catch(e){h(200,writePage('<div class="msg err">保存失败：'+esc(e.message)+'</div>'));}
  });

  if(pn==='/update'&&req.method==='POST') return parseBody(req,function(params){
    var file=decodeURIComponent(params.get('file')||'');
    var title=params.get('title')?.trim();
    var date=params.get('date')||today();
    var tags=(params.get('tags')?.split(/[,，]/).map(function(t){return t.trim()}).filter(Boolean))||['随笔'];
    var summary=params.get('summary')?.trim()||'';
    var content=params.get('content')?.trim()||'';
    var mdPath=path.join(DIR,'src','content','posts',file);
    if(!safeFile(file)||!title) return h(200,listPage('<div class="msg err">参数错误</div>'));
    var fm='---\ntitle: \''+title.replace(/'/g,"\\'")+'\'\ndate: '+date+'\ntags: ['+tags.map(function(t){return "'"+t+"'"}).join(', ')+']\nsummary: \''+summary.replace(/'/g,"\\'")+'\'\n---\n\n'+content+'\n';
    try{fs.writeFileSync(mdPath,fm,'utf-8');h(200,listPage('<div class="msg ok">✅ 文章已更新</div>'));}
    catch(e){h(200,listPage('<div class="msg err">保存失败：'+esc(e.message)+'</div>'));}
  });

  if(pn==='/delete'&&req.method==='POST') return parseBody(req,function(params){
    var type=params.get('type');
    var title=decodeURIComponent(params.get('title')||'');
    try{
      if(type==='self'){
        var file=decodeURIComponent(params.get('file')||'');
        var mdPath=path.join(DIR,'src','content','posts',file);
        if(safeFile(file)&&fs.existsSync(mdPath)){fs.unlinkSync(mdPath);h(200,listPage('<div class="msg ok">🗑️ 已删除</div>'));}
        else h(200,listPage('<div class="msg err">文件不存在</div>'));
      }else{
        var ep=path.join(DIR,'src','data','external.json');
        if(fs.existsSync(ep)){var ex=JSON.parse(fs.readFileSync(ep,'utf-8'));ex=ex.filter(function(e){return e.title!==title});fs.writeFileSync(ep,JSON.stringify(ex,null,2),'utf-8');h(200,listPage('<div class="msg ok">🗑️ 已删除</div>'));}
        else h(200,listPage('<div class="msg err">文件不存在</div>'));
      }
    }catch(e){h(200,listPage('<div class="msg err">删除失败：'+esc(e.message)+'</div>'));}
  });

  res.writeHead(404);res.end('Not Found');
});

server.listen(PORT,'127.0.0.1',function(){
  console.log('\n  📝 管理后台运行中');
  console.log('  ┃ http://127.0.0.1:'+PORT+'/\n');
});

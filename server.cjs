const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib');
const password=process.env.GAME_PASSWORD;if(!password||password.length<12)throw new Error('GAME_PASSWORD required');
const token=crypto.createHmac('sha256',password).update('challenge-v3-auth-v1').digest('hex');
function eq(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&crypto.timingSafeEqual(x,y)}
const attempts=new Map();
const page=(bad=false)=>'<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101a2e"><title>بطولة التحدي — دخول خاص</title><style>body{background:#101a2e;color:#fff;font:18px system-ui;text-align:center;padding:40px 20px}main{max-width:400px;margin:auto;background:#1b2942;padding:24px;border-radius:20px}input,button{box-sizing:border-box;width:100%;font:inherit;padding:14px;border-radius:12px;border:0;margin:8px 0}button{background:#f8cb70;color:#101a2e;font-weight:bold}</style><main><h1>🏆 بطولة التحدي</h1><p>النسخة الخاصة</p><form action="/login" method="post"><label for="pass">رمز الدخول</label><input id="pass" name="password" type="password" autocomplete="current-password" required><button>دخول اللعبة</button></form>'+(bad?'<p>رمز الدخول غير صحيح، أو حاول لاحقاً.</p>':'')+'</main></html>';
function crc(b){let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function chunk(t,data){const type=Buffer.from(t),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([type,data])));return Buffer.concat([n,type,data,c])}
function icon(n){const raw=Buffer.alloc(n*(1+n*3));for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=x/n,v=y/n;let gold=(v>=.19&&v<=.55&&Math.abs(u-.5)<(.22-(v-.19)*.36))||(v>.53&&v<.74&&Math.abs(u-.5)<.035)||(v>=.74&&v<.81&&Math.abs(u-.5)<.19)|| (v>.24&&v<.47&&((u>.19&&u<.30)||(u>.70&&u<.81))&&(v<.28||v>.43||u<.23||u>.77));let i=y*(1+3*n)+1+3*x;raw[i]=gold?248:16;raw[i+1]=gold?203:26;raw[i+2]=gold?112:46}const h=Buffer.alloc(13);h.writeUInt32BE(n,0);h.writeUInt32BE(n,4);h[8]=8;h[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))])}
const icons={'/icon-192.png':icon(192),'/icon-512.png':icon(512)};
const files={'/':'index.html','/index.html':'index.html','/manifest.webmanifest':'manifest.webmanifest','/sw.js':'sw.js'};
http.createServer((req,res)=>{
res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','private, no-store');
const p=new URL(req.url,'http://localhost').pathname;const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',')[0].trim();
if(p==='/healthz'){res.end('OK');return}
if(p==='/robots.txt'){res.setHeader('Content-Type','text/plain');res.end('User-agent: *\nDisallow: /');return}
if(p==='/login'&&req.method==='POST'){let body='';req.on('data',c=>{body+=c;if(body.length>4096)req.destroy()});req.on('end',()=>{let a=attempts.get(ip)||{n:0,time:Date.now()};if(Date.now()-a.time>900000)a={n:0,time:Date.now()};if(a.n>=12){res.writeHead(429,{'Content-Type':'text/html; charset=utf-8'});res.end(page(true));return}if(!eq(new URLSearchParams(body).get('password'),password)){a.n++;attempts.set(ip,a);res.writeHead(403,{'Content-Type':'text/html; charset=utf-8'});res.end(page(true));return}attempts.delete(ip);res.writeHead(303,{'Set-Cookie':'challenge_auth='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000','Location':'/index.html'});res.end()});return}
const cookie=(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith('challenge_auth='))?.slice(15);
if(!eq(cookie,token)){if(p==='/'||p==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page())}else{res.writeHead(401);res.end('Unauthorized')}return}
if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return}
res.setHeader('X-Challenge-Auth','yes');
if(icons[p]){res.setHeader('Content-Type','image/png');res.end(icons[p]);return}
if(!files[p]){res.writeHead(404);res.end();return}
const type=p.endsWith('.js')?'text/javascript; charset=utf-8':p.endsWith('.webmanifest')?'application/manifest+json; charset=utf-8':'text/html; charset=utf-8';res.setHeader('Content-Type',type);fs.createReadStream(path.join(__dirname,files[p])).pipe(res)
}).listen(Number(process.env.PORT)||10000,'0.0.0.0');
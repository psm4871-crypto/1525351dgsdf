// 부기마을 앱: 늘 최신 버전을 인터넷에서 받아 와요 (저장해 두지 않아서 선생님이 바꾼 내용이 바로 보여요)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><body style="font:20px sans-serif;text-align:center;padding:40px">인터넷에 연결되면 부기마을이 열려요 🌱</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));});

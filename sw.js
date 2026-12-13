const C='pk-v4',A=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api'))return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
// Уведомление: текст или фото, кнопка «Ответить» прямо в шторке
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
 const o={body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'chat-'+(d.from||'pk'),renotify:true,data:d};
 if(d.k==='call'){o.tag='call-'+(d.from||'x');o.requireInteraction=true;o.vibrate=[300,150,300];o.actions=[{action:'accept',title:'Ответить'},{action:'decline',title:'Отклонить'}]}else if(d.rt)o.actions=[{action:'reply',type:'text',title:'Ответить',placeholder:'Сообщение…'},{action:'open',title:'Открыть'}];
 if(d.m)o.image=location.origin+'/api?op=mimg&n='+encodeURIComponent(d.m);
 e.waitUntil(self.registration.showNotification(d.title||'Перекупщик б/у',o))});
self.addEventListener('notificationclick',e=>{const d=e.notification.data||{};e.notification.close();if(e.action==='decline')return;
 if(e.action==='reply'&&e.reply&&d.rt){e.waitUntil(fetch('/api',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({op:'rsend',me:d.me,from:d.from,rt:d.rt,t:e.reply})}).then(()=>self.registration.showNotification('Ответ отправлен',{body:e.reply,tag:'chat-'+d.from,icon:'icon-192.png',silent:true})).catch(()=>{}));return}
 e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});

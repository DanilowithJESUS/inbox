self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Inbox',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Inbox',{body:d.body||'',icon:'icone.png',badge:'icone.png',tag:'lead-'+(d.f||Date.now()),data:{f:d.f||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const f=(e.notification.data||{}).f||'';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){c.postMessage({f});return c.focus()}return self.clients.openWindow('./?f='+encodeURIComponent(f))}))});

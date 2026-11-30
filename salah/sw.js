self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){var d={title:'تنبيه',body:''};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.tag||'salah',icon:'icon-192.png',badge:'icon-192.png',lang:'ar',dir:'rtl',renotify:true}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}return self.clients.openWindow('./')}))});

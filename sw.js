/* SoonNote — Service Worker (오프라인 지원)
   v6.1 수정: HTML은 네트워크 우선(network-first) → 새 버전 배포 시 즉시 반영.
   나머지 정적 파일만 캐시 우선(cache-first).
   v8.3: preview typography and home overflow menu; cache version raised to retire prior assets.
   v8.4: security patches in index.html; cache version raised so the new index.html is precached.
   v8.5: GitHub Pages ready — static assets are precached with ?v=<version> URLs, because GitHub Pages
         sends Cache-Control: max-age=600 for every file. */
const VERSION = "8.7.6r3";   /* (r3) 깨진 캐시 자동 복구 — sw.js 만 사용 */
const CACHE = 'SoonNote-v' + VERSION;
const ASSETS = ['./', './index.html'];
/* (v8.5) 정적 파일은 버전 쿼리(?v=…)를 붙여 precache 한다. GitHub Pages 는 모든 파일에 Cache-Control: max-age=600 을 주므로,
   같은 URL 로 다시 받으면 CDN·브라우저 캐시가 최대 10분 동안 옛 파일을 돌려줄 수 있다. URL 이 바뀌면 그런 일이 없다.
   실행 중에는 caches.match(…, {ignoreSearch:true}) 로 버전이 없는 요청과도 그대로 매칭된다. */
const VERSIONED = [
  './manifest.webmanifest',
  './vendor/supabase.min.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];

/* ═══ (v8.7.6-r2) 깨진 캐시 자동 복구 ═══
   배포/다운로드가 중간에 끊기면 캐시에 '잘린 index.html'이 들어갈 수 있다.
   그 상태로는 앱이 아예 실행되지 않아(먹통) 사용자가 스스로 빠져나올 수 없다.
   → 설치될 때 캐시를 확인해서 깨져 있으면 즉시 비우고, 새 워커를 바로 활성화한다. */
async function htmlLooksValid(resp){
  try{
    if(!resp)return false;
    const t=await resp.clone().text();
    return t.length>200000 && t.indexOf('APP_VER')!==-1 && /<\/html>\s*$/i.test(t);
  }catch(_){ return false; }
}
self.addEventListener('install', e => {
  e.waitUntil((async()=>{
    try{
      const keys=await caches.keys();
      for(const k of keys){
        if(!k.startsWith('SoonNote-v'))continue;
        const c=await caches.open(k);
        const hit=await c.match('./index.html');
        if(hit && !(await htmlLooksValid(hit))){
          /* 깨진 캐시 발견 → 캐시 비우고 즉시 새 워커 활성화 (사용자 확인 없이) */
          await caches.delete(k);
          await self.skipWaiting();
          return;
        }
      }
    }catch(_){}
    await DEEP_INSTALL();
  })());
});
async function DEEP_INSTALL(){
  /* 하나가 404여도 나머지는 캐시되도록 개별 처리.
     설치 때는 브라우저 HTTP 캐시를 건너뛰고(cache:'reload') 서버에서 새 파일을 받는다. */
  const c = await caches.open(CACHE);
  await Promise.all(
    ASSETS.concat(VERSIONED.map(u => u + (u.includes('?') ? '&' : '?') + 'v=' + VERSION))
      .map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))
  );
  /* Updates wait for an explicit Upgrade action in Settings. */
}

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      /* (v8.4) 같은 오리진의 다른 앱이 쓰는 캐시까지 지우지 않도록 SoonNote 캐시만 지운다. */
      .then(keys => Promise.all(keys.filter(k => k.startsWith('SoonNote-v') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* (v7.5.8 요청4) 앱이 '고정 해제'로 알림을 닫기 직전에 태그를 알려 준다 → 그 닫힘은 재게시하지 않는다. */
const UNPIN = new Set();
self.addEventListener('message', e => {
  /* Ignore the legacy string sent by older pages; only the explicit, confirmed action may activate. */
  if (e.data && e.data.type === 'SKIP_WAITING' && e.data.confirmed === true) { e.waitUntil(self.skipWaiting()); return; }
  if (e.data && e.data.type === 'SK_UNPIN' && e.data.tag) {
    UNPIN.add(e.data.tag);
    setTimeout(() => UNPIN.delete(e.data.tag), 15000);
  }
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  let url;
  try { url = new URL(e.request.url); } catch (_) { return; }
  if (url.origin !== location.origin) return;   // 외부(동기화) 요청은 건드리지 않음

  const isDoc = e.request.mode === 'navigate' ||
                url.pathname === '/' ||
                url.pathname.endsWith('.html');

  if (isDoc) {
    /* ── (v7.8.2) HTML: 캐시 먼저 즉시 응답 + 뒤에서 네트워크로 갱신(stale-while-revalidate) ──
       이전(네트워크 우선)에는 앱을 켤 때마다 네트워크 응답을 기다린 뒤에야 첫 화면을 그려
       Android PWA 스플래시(큰 아이콘)가 1초 이상 떠 있었다. 이제 첫 화면은 캐시에서 즉시 뜨고,
       새 버전은 다음 실행(또는 앱이 백그라운드로 갈 때 swApplyUpdate)에 반영된다. */
    e.respondWith(
      caches.match('./index.html').then(async hit => {
        /* (r2) 캐시가 깨졌으면 버리고 네트워크에서 새로 받아 캐시를 고친다 */
        if(hit && !(await htmlLooksValid(hit))){
          try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('SoonNote-v')).map(k=>caches.delete(k)))}catch(_){}
          hit=null;
        }
        const net = fetch(e.request, { cache: 'no-cache' }).then(res => {   /* (v7.8.4) 서버에 항상 재확인 */
          if (res && res.ok) {
            const c1 = res.clone(), c2 = res.clone();
            caches.open(CACHE).then(c => Promise.all([c.put('./index.html', c1), c.put('./', c2)])).catch(() => {});
          }
          return res;
        }).catch(() => hit || caches.match('./'));
        if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
        return net;
      })
    );
    return;
  }

  // ── 그 외 정적 파일: 캐시 먼저, 없으면 네트워크(받으면 캐시) ──
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit =>
      hit || fetch(e.request, { cache: 'no-cache' }).then(res => {   /* (v8.5) 캐시에 없을 때는 브라우저 HTTP 캐시도 건너뛰고 서버에 확인한다 */
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit)
    )
  );
});


/* Local pinned-note notifications are best-effort; no server Push or note plaintext is stored here. */
/* (v7.5.8 요청4) 고정 알림(sk-pinned-*)은 스와이프/OS 정리로 사라져도 조용히 다시 띄운다.
   '고정 해제'(SK_UNPIN 통보 후 닫힘)일 때만 그대로 사라진다. 노트 평문은 알림 data 안의 제목/요약뿐이며 저장하지 않는다. */
self.addEventListener('notificationclose', event => {
  const n = event.notification;
  const tag = n && n.tag;
  if (!tag || !String(tag).startsWith('sk-pinned-')) return;
  if (UNPIN.has(tag)) return;
  const d = n.data || {};
  if (!d.pinned) return;
  // The browser may not deliver notificationclose after Clear all. When it does,
  // retry a transient posting failure once, and never repost after an explicit unpin.
  const retry = async () => {
    for (const delay of [400, 2000]) {
      await new Promise(r => setTimeout(r, delay));
      if (UNPIN.has(tag)) return;
      try {
        await self.registration.showNotification(d.title || n.title || '📌', {
          body: d.body || n.body || '', icon: n.icon || './icons/icon-192.png',
          tag, requireInteraction: true, silent: true, data: d
        });
        return;
      } catch (_) { /* A revoked permission / OS policy can still prevent restoration. */ }
    }
  };
  event.waitUntil(retry());
});
self.addEventListener('notificationclick', event => {
  const pinned = event.notification && String(event.notification.tag||'').startsWith('sk-pinned-');
  if (!pinned) event.notification.close();   /* 고정 알림은 탭해도 닫지 않는다(고정 해제 전까지 유지) */
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list => {
    const open=list.find(c => 'focus' in c);
    return open ? open.focus() : clients.openWindow('./');
  }));
});

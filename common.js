// 여러 화면에서 같이 쓰는 도우미
(function () {
  var q = new URLSearchParams(location.search);
  window.findWork = function () {
    return WORKS.filter(function (w) { return w.id === q.get('id'); })[0] || WORKS[0];
  };
  window.param = function (k) { return q.get(k); };
  window.badge = function (w) {
    return '<span class="badge ' + w.type + '">' + w.badge + '</span>';
  };
  window.cut = function (w, ep, i) {
    return 'assets/ep/' + w.id + '-' + ep + '/' + String(i).padStart(3, '0') + '.jpg';
  };
  window.episodes = function (w) { return Object.keys(CUTS[w.id]).map(Number); };
})();

// 방문자 집계(GoatCounter) + 주인 전용 "오늘 방문자" 표시
(function () {
  var GC = 'https://seonyang.goatcounter.com';
  // 주인 등록: 주소 끝에 #owner 를 붙여 한 번 접속하면 이 브라우저는 "주인"으로 기억됩니다.
  if (location.hash === '#owner') {
    localStorage.setItem('owner', '1');
    var t = prompt('GoatCounter 토큰을 붙여넣어 주세요 (비워두면 숫자 없이 방문 집계만 제외됩니다)');
    if (t) localStorage.setItem('gcToken', t.trim());
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (location.hash === '#owner-off') {
    localStorage.removeItem('owner'); localStorage.removeItem('gcToken');
    history.replaceState(null, '', location.pathname + location.search);
  }
  var owner = localStorage.getItem('owner') === '1';
  if (!owner) {
    window.goatcounter = { allow_local: false };
    var sc = document.createElement('script');
    sc.async = true; sc.src = '//gc.zgo.at/count.js'; sc.setAttribute('data-goatcounter', GC + '/count');
    document.head.appendChild(sc);
    return;
  }
  var token = localStorage.getItem('gcToken');
  if (!token) return;
  addEventListener('DOMContentLoaded', function () {
    var foot = document.querySelector('footer'); if (!foot) return;
    var p = document.createElement('p'); p.style.cssText = 'font-size:11px;color:#b9a8b0;margin-top:6px';
    foot.appendChild(p);
    var d = new Date(), start = new Date(d.getFullYear(), d.getMonth(), d.getDate()), end = new Date(start.getTime() + 864e5 - 1000);
    var url = GC + '/api/v0/stats/total?start=' + encodeURIComponent(start.toISOString()) + '&end=' + encodeURIComponent(end.toISOString());
    fetch(url, { headers: { Authorization: 'Bearer ' + token } }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.json();
    }).then(function (j) { p.textContent = '오늘 방문 ' + j.total + '명 (나 제외)'; })
      .catch(function () { p.textContent = '방문자 수를 불러오지 못했어요 (토큰 확인)'; });
  });
})();

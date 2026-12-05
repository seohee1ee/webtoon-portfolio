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

// 试玩版限制（tools/build_demo.py 生成）：只开放教学和前两关，其余关卡提示「完整版开放」。
(function () {
  var ALLOW = {"index": 1, "title": 1, "valley": 1, "learn": 1, "level1": 1, "lake": 1, "cloud": 1, "forest": 1, "song": 1, "leaf": 1, "epilogue": 1, "moon": 1, "snow": 1, "challenge": 1, "pixel": 1}, LOCK = {};
  var page = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  var V = window.VALLEY;
  if (V) { var go = V.go; V.go = function (p) { if (!ALLOW[p]) p = 'valley'; return go.call(this, p); }; }
  addEventListener('DOMContentLoaded', function () {
    if (page === 'valley' && typeof window.choose === 'function') {
      var choose0 = window.choose;
      window.choose = function () {
        try { var it = ITEMS[S.sel]; if (it && LOCK[it.id]) { if (typeof DAY !== 'undefined' && DAY.cancelNext) DAY.cancelNext(); flash('「' + it.name + '」在完整版开放。试玩版可以玩：送面包的早晨、倒流湖', 4); return; } } catch (e) {}
        return choose0.apply(this, arguments);
      };
    }
  });
  // v176：首次说明卡。卡片在的时候游戏先不开始（片头不在背后偷偷播完）；「开始」默认获得焦点，回车 / 空格 / ↑ 都能确认
  if (page === 'index' && window.top === window) {
    var seen = false; try { seen = sessionStorage.mm_demo_intro === '1'; } catch (e) {}
    if (!seen) {
      var f = document.getElementById('game'), target = f ? f.src : '', open = true;
      if (f) f.src = 'about:blank';
      var d = document.createElement('div');
      d.id = 'demointro';
      d.innerHTML = '<div class="box"><h1>慢慢谷物语 · 完整版</h1>'
        + '<p>完整第一季：六个世界、尾声、哄月亮睡觉，以及小游戏和运动挑战。</p>'
        + '<p><b>用身体玩</b>：电脑或电视接上摄像头，点左下角「📷 体感」→「开启摄像头」，站到屏幕前 2–3 米，全身入镜。画面只在这台电脑上处理，不录制、不上传。</p>'
        + '<p><b>用键盘玩</b>：方向键、空格、回车；按住 ↑ 等于双臂举高（开始 / 继续）；Esc 回地图。</p>'
        + '<p class="s">建议使用电脑版 Chrome 或 Edge，打开声音。</p>'
        + '<button type="button">开始</button></div>';
      var st = document.createElement('style');
      st.textContent = '#demointro{position:fixed;inset:0;z-index:50;background:rgba(247,239,223,.97);display:flex;align-items:center;justify-content:center;font-family:"PingFang SC","Microsoft YaHei",sans-serif;color:#5a4535}'
        + '#demointro .box{max-width:640px;padding:36px 44px;background:#fffaf0;border:3px solid #e2cfae;border-radius:28px;box-shadow:0 8px 0 rgba(70,48,28,.12)}'
        + '#demointro h1{margin:0 0 16px;font-size:30px}#demointro p{font-size:17px;line-height:1.7;margin:0 0 12px}#demointro .s{font-size:14px;color:#9b7f62}'
        + '#demointro button{margin-top:8px;font:800 20px "PingFang SC","Microsoft YaHei",sans-serif;padding:10px 40px;border-radius:16px;border:0;background:#9db577;color:#fff;cursor:pointer}'
        + '#demointro button:focus{outline:4px solid #e2a65a;outline-offset:3px}';
      document.head.appendChild(st); document.body.appendChild(d);
      var btn = d.querySelector('button'), focusBtn = function () { if (open) try { btn.focus(); } catch (e) {} };
      var keyDown = function (e) { if (!open) return; e.stopImmediatePropagation(); if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); close(); } };
      var keyUp = function (e) { if (open) e.stopImmediatePropagation(); };
      var close = function () { if (!open) return; open = false; d.remove(); try { sessionStorage.mm_demo_intro = '1'; } catch (e) {}
        setTimeout(function () { removeEventListener('keydown', keyDown, true); removeEventListener('keyup', keyUp, true); }, 0);
        if (f && target) f.src = target; };
      addEventListener('keydown', keyDown, true); addEventListener('keyup', keyUp, true);
      if (f) f.addEventListener('load', function () { setTimeout(focusBtn, 0); });   // 壳页面在 iframe 载入时会把焦点给游戏，这里拿回来
      btn.onclick = close; focusBtn(); setTimeout(focusBtn, 50);
    }
  }
})();

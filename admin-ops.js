// 어드민 「챙길 일 · 사고」: 사고(처리함 표시) + 다가올 일(완료 표시, 직접 추가) + 회원 수 이정표 + 최근 소식
// admin.html이 #app을 보여 주는 순간(어드민 확인 뒤) 스스로 불러온다.
(() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const when = t => new Date(t).toLocaleString('ko-KR', { timeZone: 'America/Los_Angeles', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const ymd = d => { const [y, m, dd] = d.split('-').map(Number); return `${y}. ${m}. ${dd}.`; };
  const dday = n => n > 0 ? `D-${n}` : n === 0 ? '오늘' : `${-n}일 지남`;
  const KIND = { security: '보안', missed: '브리핑 누락', spike: '가입 급증', capacity: '정원', send_fail: '발송 실패', welcome_fail: '환영 메일 실패',
    gmail_auth: '메일 로그인 실패', gmail_limit: '발송 한도', unsub: '수신거부 급증', ses_bounce: '반송', ses_complaint: '스팸 신고',
    milestone: '이정표', feedback: '독자 의견', language: '언어', deleted: '탈퇴', report: '주간 리포트', upcoming: '다가올 일', threads_fail: 'Threads 실패' };
  const kindName = k => KIND[k] || k;
  let busy = false;

  async function load() {
    if (busy) return; busy = true;
    const { data: o, error } = await sb.rpc('admin_ops', { p_days: 30 });
    busy = false;
    if (error || !o) { $('opsTop').innerHTML = '<p>챙길 일을 못 불러왔어요.</p>'; return; }

    const open = o.incidents.filter(i => !i.resolved);
    const soon = o.upcoming.filter(u => u.soon);
    $('opsTop').className = 'opstop ' + (open.length ? 'bad' : soon.length ? 'warn' : 'ok');
    $('opsTop').textContent = open.length ? `처리 안 한 사고 ${open.length}건이 있어요.`
      : soon.length ? `곧 챙길 일이 ${soon.length}건 있어요.` : '지금은 사고도, 급한 일도 없어요.';

    const incCard = i => `<div class="opsi ${i.resolved ? 'done' : i.level === 'critical' ? 'crit' : ''}">
        <div class="sub">${esc(when(i.at))} · <span class="tag">${esc(kindName(i.kind))}</span>${i.level === 'critical' ? '<span class="tag crit">긴급</span>' : ''}</div>
        <p>${esc(i.message)}</p>
        <label class="check"><input type="checkbox" data-inc="${i.id}" ${i.resolved ? 'checked' : ''}> 처리함</label></div>`;
    const fixed = o.incidents.filter(i => i.resolved);
    $('opsInc').innerHTML = (open.length ? `<div class="opscards">${open.map(incCard).join('')}</div>`
        : '<p class="fine" style="margin:0">처리 안 한 사고가 없어요.</p>') +
      (fixed.length ? `<details class="opsd"><summary>처리한 사고 (최근 30일 ${fixed.length}건)</summary><div class="opscards">${fixed.map(incCard).join('')}</div></details>` : '');

    $('opsUp').innerHTML = !o.upcoming.length ? '<p class="fine" style="margin:0">남은 일이 없어요.</p>' :
      o.upcoming.map(u => `<div class="opsi ${u.soon ? 'soon' : ''}">
        <div class="sub">${esc(ymd(u.due))} · <b>${esc(dday(u.days))}</b> · <span class="tag">${u.kind === 'todo' ? '할 일' : '알아 둘 일'}</span></div>
        <p><b>${esc(u.title)}</b>${u.detail ? `<br><span class="det">${esc(u.detail)}</span>` : ''}</p>
        ${u.kind === 'todo' ? `<label class="check"><input type="checkbox" data-up="${u.id}"> 다 했어요</label>` : ''}</div>`).join('');
    $('opsDone').innerHTML = o.done.length ? `<p class="fine" style="margin:8px 0 0">끝낸 일: ${o.done.map(d => `${esc(d.title)} <button type="button" class="linkbtn" data-undo="${d.id}">되돌리기</button>`).join(' · ')}</p>` : '';

    const ms = o.milestones;
    $('opsNow').textContent = `· 지금 받는 회원 ${Number(ms.now).toLocaleString()}명`;
    $('opsMs').innerHTML = ms.next.map(x => `<div class="opsms"><div class="sub"><b>${Number(x.at).toLocaleString()}명</b>까지 ${Number(x.at - ms.now).toLocaleString()}명</div>
        <div class="opsbar" role="img" aria-label="${Math.floor(ms.now * 100 / x.at)}%"><i style="width:${Math.min(100, ms.now * 100 / x.at)}%"></i></div>
        <p>${esc(x.title)}</p></div>`).join('');

    $('opsNews').innerHTML = !o.news.length ? '<p class="fine" style="margin:0">최근 30일 소식이 없어요.</p>' :
      '<ul class="opsnews">' + o.news.map(n => `<li><span class="sub">${esc(when(n.at))} · ${esc(kindName(n.kind))}</span><br>${esc(n.message)}</li>`).join('') + '</ul>';
    $('opsNewsN').textContent = o.news.length ? `(${o.news.length})` : '';
  }

  document.addEventListener('change', async e => {
    const t = e.target;
    if (t.dataset.inc) { t.disabled = true; await sb.rpc('admin_ops_resolve', { p_id: Number(t.dataset.inc), p_resolved: t.checked }); load(); }
    if (t.dataset.up) { t.disabled = true; await sb.rpc('admin_ops_done', { p_id: Number(t.dataset.up), p_done: true }); load(); }
  });
  document.addEventListener('click', async e => {
    const t = e.target;
    if (t.dataset && t.dataset.undo) { t.disabled = true; await sb.rpc('admin_ops_done', { p_id: Number(t.dataset.undo), p_done: false }); load(); }
    if (t.id === 'opsAddBtn') {
      const due = $('opsDue').value, title = $('opsTitle').value.trim();
      if (!due || !title) { say($('opsMsg'), '날짜와 할 일을 둘 다 적어 주세요.', 'err'); return; }
      t.disabled = true;
      const { error } = await sb.rpc('admin_ops_add', { p_due: due, p_title: title, p_detail: null });
      t.disabled = false;
      if (error) { say($('opsMsg'), '추가하지 못했어요.', 'err'); return; }
      $('opsTitle').value = ''; $('opsDue').value = ''; say($('opsMsg'), '추가했어요. 기한 7일 전부터 저녁 요약 메일에도 들어가요.', 'ok'); load();
    }
  });

  // 어드민 확인이 끝나 #app이 보이면 불러온다
  const app = document.getElementById('app');
  const start = () => { if (!app.classList.contains('hidden')) { obs.disconnect(); load(); } };
  const obs = new MutationObserver(start);
  obs.observe(app, { attributes: true, attributeFilter: ['class'] });
  start();
})();

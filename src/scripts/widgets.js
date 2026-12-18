// 모든 페이지에서 쓰는 작은 상호 작용 모음. 외부 라이브러리 없이 동작한다.
import { TRACK_URL, SID_PATTERN } from '../data/config.js';
import { authConfig } from './tauth.js';

const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const store = {
  get(key) {
    try { return localStorage.getItem('aipc:' + key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem('aipc:' + key, value); } catch { /* 저장이 막힌 환경에서도 그대로 동작 */ }
  },
  json(key, fallback) {
    try { return JSON.parse(this.get(key)) ?? fallback; } catch { return fallback; }
  },
};

function setFb(el, ok, okText, noText) {
  if (!el) return;
  el.textContent = ok ? okText : noText;
  el.dataset.state = ok ? 'ok' : 'no';
  el.hidden = false;
}

/* ------------------------------------------------------------------
   접속(학교 + 학번)과 채점 기록
   - 수업 쪽(body[data-page])에서만 동작한다.
   - 문제를 확인할 때마다 결과를 이 기기에 저장하고, TRACK_URL이 있으면 선생님 쪽으로 보낸다.
   - 한 번 맞힌 문제는 그 뒤로 다시 기록하지 않는다(첫 시도 결과와 시도 횟수가 남는다).
------------------------------------------------------------------- */
const page = document.body.dataset.page || '';
if (document.body.dataset.teacher) store.set('teacher', '1'); // 교사용 쪽을 연 기기
const isTeacher = store.get('teacher') === '1';
let who = store.json('who', null);
if (who && !(typeof who.school === 'string' && SID_PATTERN.test(String(who.sid)))) who = null;

const progKey = () => `prog:${who.school}:${who.sid}`;
let prog = who ? store.json(progKey(), {}) : {};
let queue = store.json('queue', []);
let sendState = 'idle'; // idle | ok | fail
let sending = false;
let flushTimer = 0;

// 코드 블록의 빈칸 판([data-codefill])은 쪽의 어디에 있든 맨 뒤 번호를 받는다(빈칸 판을 더해도 앞 문항의 번호가 밀리지 않게).
const scored = page ? [...$$('[data-quiz], [data-classify], [data-order], [data-fill], [data-short]'), ...$$('[data-codefill]')] : [];
scored.forEach((w, i) => { w.dataset.qid = `${page}-${i + 1}`; });

const isCode = (w) => 'codefill' in w.dataset;
const kindOf = (w) => ('quiz' in w.dataset ? '선택' : 'classify' in w.dataset ? '분류' : 'order' in w.dataset ? '순서' : 'short' in w.dataset ? '단답' : isCode(w) ? '코드 빈칸' : '빈칸');
const labelOf = (w) => (isCode(w)
  ? '코드 빈칸: ' + (w.closest('.code')?.querySelector('.code__bar span')?.textContent || '')
  : w.querySelector('.widget__q')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
// 코드의 빈칸 판은 교사가 그 코드를 숨긴 동안에만 학생에게 보인다. 보이지 않고 푼 적도 없으면 "내 풀이 현황"에서 뺀다.
const inMine = (w) => !isCode(w) || !!prog[w.dataset.qid] || w.closest('.code')?.dataset.codeState === 'closed';

function enqueue(ev) {
  queue = store.json('queue', []);
  queue.push({ ...ev, school: who.school, sid: String(who.sid), ts: Date.now() });
  if (queue.length > 400) queue = queue.slice(-400);
  store.set('queue', JSON.stringify(queue));
  clearTimeout(flushTimer);
  flushTimer = setTimeout(() => flush(), 1200 + Math.random() * 1500);
}

// 차시 끝 "더 해 보기"(components/Extras.astro)의 기록 통로. 채점 문항이 아니어서 내 풀이(prog)에는 넣지 않는다.
window.addEventListener('extra-log', (e) => { if (page && who && !isTeacher) enqueue({ ...e.detail, page }); });
window.addEventListener('extra-submit', async (e) => {
  const { title, text, done } = e.detail || {};
  if (isTeacher) { done({ ok: false, error: 'teacher' }); return; }
  if (!who) { done({ ok: false, error: 'no-who' }); return; }
  if (!TRACK_URL) { done({ ok: false, error: 'no-url' }); return; }
  try {
    const res = await fetch(TRACK_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'challenge-submit', school: who.school, sid: String(who.sid), page, title, text }) });
    done(await res.json());
  } catch { done({ ok: false, error: 'network' }); }
});

async function flush(keepalive = false) {
  if (!TRACK_URL || sending || queue.length === 0) return;
  sending = true;
  const batch = queue.slice(0, 40);
  try {
    // Content-Type을 text/plain으로 보내야 사전 요청(preflight) 없이 Apps Script에 닿는다.
    const res = await fetch(TRACK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'log', events: batch }),
      keepalive,
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'rejected');
    const sent = new Set(batch.map((e) => `${e.sid}|${e.item}|${e.try}|${e.ts}`));
    queue = store.json('queue', []).filter((e) => !sent.has(`${e.sid}|${e.item}|${e.try}|${e.ts}`));
    store.set('queue', JSON.stringify(queue));
    sendState = 'ok';
  } catch {
    sendState = 'fail';
  }
  sending = false;
  renderMine();
  if (queue.length && sendState === 'ok') flushTimer = setTimeout(() => flush(), 800);
}

/** 문제 하나의 채점 결과를 기록한다. right/total은 부분 점수(분류·순서·빈칸)에 쓴다. */
// hints: 이번 확인 때까지 그 문항에서 연 힌트 수(힌트가 없는 문항은 0). 학생별 분석에서 힌트에 기댄 정도를 본다.
function record(w, ok, right = ok ? 1 : 0, total = 1, hints = 0) {
  if (!page || !who || isTeacher) return;
  const id = w.dataset.qid;
  const p = prog[id] || { tries: 0, ok: false, first: null, right: 0, total };
  if (p.ok) return; // 이미 맞힌 문제
  p.tries += 1;
  if (p.first === null) p.first = ok;
  p.ok = ok;
  p.right = right;
  p.total = total;
  prog[id] = p;
  store.set(progKey(), JSON.stringify(prog));
  enqueue({ page, item: id, kind: kindOf(w), label: labelOf(w), ok, right, total, try: p.tries, hints });
  renderStatus(w);
  renderMine();
}

function renderStatus(w) {
  const p = prog[w.dataset.qid];
  let el = w.querySelector('[data-status]');
  if (!p) { el?.remove(); return; }
  if (!el) {
    el = document.createElement('p');
    el.className = 'widget__status';
    el.dataset.status = '';
    (w.querySelector('.code__fill') || w).appendChild(el);
  }
  el.dataset.state = p.ok ? 'ok' : 'no';
  el.textContent = p.ok
    ? (p.tries === 1 ? '기록됨 · 한 번에 맞혔어요' : `기록됨 · ${p.tries}번째 시도에 맞혔어요`)
    : `기록됨 · ${p.tries}번 시도, 아직 못 맞혔어요`;
}

function renderMine() {
  const box = document.querySelector('[data-mywork]');
  if (!box) return;
  if (scored.length === 0) { box.hidden = true; return; }
  box.hidden = false;
  const body = box.querySelector('[data-mywork-body]');
  if (isTeacher) {
    body.innerHTML = '<p>교사용 기기로 표시되어 있어 이 기기의 풀이는 기록하지 않아요.</p>';
    return;
  }
  if (!who) { body.innerHTML = '<p>학번을 입력하면 풀이 결과가 기록돼요.</p>'; return; }
  const rows = scored.map((w, i) => ({ w, n: i + 1, id: w.dataset.qid, p: prog[w.dataset.qid] })).filter((r) => inMine(r.w));
  const tried = rows.filter((r) => r.p).length;
  const right = rows.filter((r) => r.p?.ok).length;
  const first = rows.filter((r) => r.p?.ok && r.p.tries === 1).length;
  const pending = queue.length;
  let send;
  if (!TRACK_URL) send = '지금은 이 기기에만 저장돼요. (선생님 화면 연결 전)';
  else if (pending === 0) send = tried ? '선생님 화면에 모두 전송했어요.' : '문제를 풀면 선생님 화면에 전송돼요.';
  else if (sendState === 'fail') send = `전송하지 못한 기록이 ${pending}건 있어요. 인터넷이 연결되면 다시 보내요.`;
  else send = `전송 중… (${pending}건)`;
  body.innerHTML = `
    <p class="mywork__sum">문제 <b>${rows.length}</b>개 가운데 <b>${tried}</b>개를 풀었고, <b>${right}</b>개를 맞혔어요. 한 번에 맞힌 문제는 <b>${first}</b>개예요.</p>
    <ol class="mywork__dots">${rows.map((r) => {
      const st = !r.p ? 'none' : r.p.ok ? (r.p.tries === 1 ? 'first' : 'retry') : 'no';
      const txt = { none: '아직 안 풀었어요', first: '한 번에 맞힘', retry: `${r.p?.tries}번째에 맞힘`, no: `${r.p?.tries}번 시도, 아직 오답` }[st];
      return `<li><a href="#q-${r.n}" data-st="${st}" title="${r.n}번: ${txt}"><span class="sr-only">${r.n}번 ${txt}</span><span aria-hidden="true">${r.n}</span></a></li>`;
    }).join('')}</ol>
    <p class="mywork__legend"><span data-st="first"></span>한 번에 맞힘 <span data-st="retry"></span>다시 풀어 맞힘 <span data-st="no"></span>아직 오답 <span data-st="none"></span>안 풂</p>
    <p class="mywork__send" data-send="${!TRACK_URL ? 'off' : pending === 0 ? 'ok' : sendState === 'fail' ? 'fail' : 'busy'}">${send}</p>`;
}

/* 접속 창 */
const login = document.querySelector('[data-login]');
const whoBtn = document.querySelector('[data-who]');
if (whoBtn) {
  if (isTeacher) { whoBtn.textContent = '교사용 기기'; whoBtn.dataset.role = 'teacher'; whoBtn.title = '이 쪽에 맞는 교사용 쪽으로 가기'; whoBtn.hidden = false; }
  else if (who) { whoBtn.textContent = `학번 ${who.sid}`; whoBtn.title = '학번 바꾸기'; whoBtn.hidden = false; }
}
/* 교사용 기기 단추: 열쇠를 확인하고, 지금 보는 쪽에 맞는 교사용 쪽으로 간다.
   열쇠는 이 탭에만(sessionStorage) 남고, 교사용 쪽의 열쇠 칸에 미리 채워진다. */
const tgate = document.querySelector('[data-tgate]');
if (whoBtn && isTeacher && tgate) {
  const KEY = 'aipc:monkey';
  const href = whoBtn.dataset.teacherHref;
  const form = tgate.querySelector('form');
  const err = tgate.querySelector('[data-tgate-err]');
  const input = form.elements.key;
  const submit = form.querySelector('[type="submit"]');
  const go = () => {
    // 같은 쪽 안의 다른 자리(#…)로만 바뀌는 주소는 다시 불러와야 열쇠 칸이 채워진다.
    const same = href.split('#')[0] === location.pathname;
    location.href = href;
    if (same) location.reload();
  };
  const fail = (text) => { err.textContent = text; err.hidden = false; submit.disabled = false; submit.textContent = '열기'; };
  whoBtn.addEventListener('click', async () => {
    // 구글 모드: 열쇠를 묻지 않고 교사용 쪽으로 간다(그 쪽에서 구글 로그인).
    if ((await authConfig())?.mode === 'google') { go(); return; }
    let known = '';
    try { known = sessionStorage.getItem(KEY) || ''; } catch { /* 무시 */ }
    if (known) { go(); return; }
    err.hidden = true;
    input.value = '';
    tgate.showModal();
    input.focus();
  });
  tgate.querySelector('[data-tgate-cancel]').addEventListener('click', () => tgate.close());
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = input.value;
    if (!key) { fail('교사용 열쇠를 넣어 주세요.'); return; }
    if (!TRACK_URL) { fail('기록 서버 주소가 없어 열쇠를 확인할 수 없어요.'); return; }
    err.hidden = true;
    submit.disabled = true;
    submit.textContent = '확인하는 중…';
    try {
      const res = await fetch(TRACK_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'forms-read', key }) });
      const data = await res.json();
      if (!data.ok) {
        fail(data.error === 'bad-key' ? '열쇠가 맞지 않아요.'
          : data.error === 'google-only' ? '이 기록 서버는 구글 로그인으로만 열려요. 쪽을 새로 고친 뒤 다시 눌러 주세요.'
          : data.error === 'key-not-set' ? '기록 서버의 스크립트에 교사용 열쇠(TEACHER_KEY)가 아직 정해지지 않았어요.'
          : `열쇠를 확인하지 못했어요. (${data.error})`);
        input.select();
        return;
      }
      try { sessionStorage.setItem(KEY, key); } catch { /* 무시 */ }
      go();
    } catch { fail('기록 서버에 연결하지 못했어요. 잠시 뒤에 다시 해 보세요.'); }
  });
}

if (login) {
  const form = login.querySelector('form');
  const err = login.querySelector('[data-login-err]');
  const cancel = login.querySelector('[data-login-cancel]');
  const sidInput = form.elements.sid;
  const wipeBox = login.querySelector('[data-login-wipe]');
  const open = (canCancel) => {
    cancel.hidden = !canCancel;
    if (wipeBox) wipeBox.hidden = !who;
    if (who) {
      sidInput.value = who.sid;
      const r = $$('input[name="school"]', form).find((x) => x.value === who.school);
      if (r) r.checked = true;
    }
    err.hidden = true;
    login.showModal();
  };
  // 학번을 넣기 전에는 Esc로 닫을 수 없다.
  login.addEventListener('cancel', (e) => { if (cancel.hidden) e.preventDefault(); });
  cancel.addEventListener('click', () => login.close());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const school = form.elements.school.value;
    const sid = sidInput.value.trim();
    if (!school) { err.textContent = '학교를 골라 주세요.'; err.hidden = false; return; }
    if (!SID_PATTERN.test(sid)) { err.textContent = '학번은 숫자 5자리로 적어 주세요. 예: 20315'; err.hidden = false; sidInput.focus(); return; }
    store.set('who', JSON.stringify({ school, sid }));
    location.reload();
  });
  whoBtn?.addEventListener('click', () => open(true));
  if (page && !who && !isTeacher) open(false);
}

/* ------------------------------------------------------------------
   이 PC에서 내 기록 지우기 (공용 PC)
   - 학번, 풀이 기록, 메모, 활동지, 실험실·리모컨·그림판 설정을 지운다.
   - 남기는 것: 수업 일정(aipc:site), 교사용 기기 표시와 점검표.
   - 아직 선생님에게 보내지 못한 풀이 기록이 있으면 먼저 보내 보고, 그래도 남으면 묻는다.
------------------------------------------------------------------- */
const KEEP = new Set(['aipc:site', 'aipc:teacher', 'aipc:teacher-check']);
async function wipeMine() {
  if (!window.confirm('이 PC에 남은 내 기록(학번, 풀이 기록, 메모, 활동지)을 모두 지울까요?\n\nPDF로 저장해 클래스룸에 올렸는지 먼저 확인해요. 지운 기록은 되살릴 수 없어요.')) return;
  queue = store.json('queue', []);
  if (queue.length && TRACK_URL) { await flush(); queue = store.json('queue', []); }
  if (queue.length && !window.confirm(`선생님에게 아직 보내지 못한 풀이 기록이 ${queue.length}건 있어요. 인터넷 연결을 확인하고 다시 해 보는 것이 좋아요.\n\n그래도 지울까요?`)) return;
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i += 1) keys.push(localStorage.key(i));
    keys.filter((k) => k && k.startsWith('aipc:') && !KEEP.has(k)).forEach((k) => localStorage.removeItem(k));
    const skeys = [];
    for (let i = 0; i < sessionStorage.length; i += 1) skeys.push(sessionStorage.key(i));
    skeys.filter((k) => k && k.startsWith('visit:')).forEach((k) => sessionStorage.removeItem(k));
  } catch { /* 저장이 막힌 환경 */ }
  window.alert('지웠어요. 다음 사람이 써도 돼요.');
  location.reload();
}
$$('[data-wipe]').forEach((b) => {
  if (isTeacher) { b.closest('[data-wipe-box]')?.setAttribute('hidden', ''); return; }
  b.addEventListener('click', wipeMine);
});

if (page && who && !isTeacher) {
  scored.forEach((w, i) => { w.id ||= `q-${i + 1}`; renderStatus(w); });
  // 접속 기록: 쪽마다 한 번. 이 쪽의 문제 수를 함께 보내 모니터링 화면이 열을 미리 만들 수 있게 한다.
  const vkey = `visit:${page}:${who.school}:${who.sid}`;
  let seen = false;
  try { seen = sessionStorage.getItem(vkey) === '1'; sessionStorage.setItem(vkey, '1'); } catch { /* 무시 */ }
  if (!seen) enqueue({ page, item: '_visit', kind: '접속', label: '', ok: true, right: 0, total: scored.length, try: 0 });
  else if (queue.length) flushTimer = setTimeout(() => flush(), 1500);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
  setInterval(() => { if (queue.length) flush(); }, 30000);
} else {
  scored.forEach((w, i) => { w.id ||= `q-${i + 1}`; });
}
renderMine();

/* 단원 목록 서랍 (좁은 화면) */
const toggle = document.querySelector('[data-drawer-toggle]');
function setDrawer(open) {
  document.body.dataset.drawer = open ? 'open' : 'closed';
  if (toggle) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? '수업 목록 닫기' : '수업 목록 열기';
  }
}
toggle?.addEventListener('click', () => setDrawer(document.body.dataset.drawer !== 'open'));
document.querySelector('[data-scrim]')?.addEventListener('click', () => setDrawer(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });

/* 이 페이지의 목차 */
$$('[data-toc]').forEach((toc) => {
  const heads = $$('main h2[id]:not(#goals-h):not(#mywork-h)');
  if (heads.length < 3) { toc.closest('.toc')?.remove(); return; }
  toc.innerHTML = heads.map((h) => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join('');
});

/* 객관식·OX */
$$('[data-quiz]').forEach((quiz) => {
  const opts = $$('[data-opt]', quiz);
  const fb = quiz.querySelector('[data-fb]');
  const explain = quiz.querySelector('[data-explain]');
  opts.forEach((btn) => btn.addEventListener('click', () => {
    const ok = btn.dataset.opt === quiz.dataset.answer;
    opts.forEach((o) => { o.classList.remove('is-right', 'is-wrong'); o.setAttribute('aria-pressed', 'false'); });
    btn.classList.add(ok ? 'is-right' : 'is-wrong');
    btn.setAttribute('aria-pressed', 'true');
    setFb(fb, ok, '맞았어요.', '아니에요. 다시 골라 보세요.');
    if (explain) explain.hidden = !ok;
    record(quiz, ok);
  }));
});

/* 분류하기 */
$$('[data-classify]').forEach((box) => {
  const rows = $$('[data-item]', box);
  const fb = box.querySelector('[data-fb]');
  const explain = box.querySelector('[data-explain]');
  rows.forEach((row) => {
    const bins = $$('[data-bin]', row);
    bins.forEach((b) => b.addEventListener('click', () => {
      bins.forEach((o) => o.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      delete row.dataset.state;
    }));
  });
  box.querySelector('[data-check]')?.addEventListener('click', () => {
    let right = 0;
    let picked = 0;
    rows.forEach((row) => {
      const sel = row.querySelector('[data-bin][aria-pressed="true"]');
      if (!sel) { delete row.dataset.state; return; }
      picked += 1;
      const ok = sel.dataset.bin === row.dataset.answer;
      row.dataset.state = ok ? 'ok' : 'no';
      if (ok) right += 1;
    });
    if (picked < rows.length) {
      setFb(fb, false, '', `아직 고르지 않은 것이 ${rows.length - picked}개 있어요.`);
      return;
    }
    const all = right === rows.length;
    setFb(fb, all, '모두 맞았어요.', `${rows.length}개 중 ${right}개 맞았어요. ✗ 표시를 다시 생각해 보세요.`);
    if (explain) explain.hidden = !all;
    record(box, all, right, rows.length);
  });
  box.querySelector('[data-reset]')?.addEventListener('click', () => {
    rows.forEach((row) => {
      delete row.dataset.state;
      $$('[data-bin]', row).forEach((o) => o.setAttribute('aria-pressed', 'false'));
    });
    if (fb) fb.hidden = true;
    if (explain) explain.hidden = true;
  });
});

/* 순서 맞추기 */
$$('[data-order]').forEach((box) => {
  const list = box.querySelector('ol');
  const fb = box.querySelector('[data-fb]');
  const explain = box.querySelector('[data-explain]');
  const clear = () => {
    $$('li', list).forEach((li) => delete li.dataset.state);
    if (fb) fb.hidden = true;
  };
  const shuffle = () => {
    const items = $$('li', list);
    if (items.length < 2) return;
    let order;
    do {
      order = items.map((li) => li).sort(() => Math.random() - 0.5);
    } while (order.every((li, i) => Number(li.dataset.idx) === i));
    order.forEach((li) => list.appendChild(li));
    clear();
    if (explain) explain.hidden = true;
  };
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-move]');
    if (!btn) return;
    const li = btn.closest('li');
    if (btn.dataset.move === 'up' && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
    if (btn.dataset.move === 'down' && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
    clear();
    btn.focus();
  });
  box.querySelector('[data-check]')?.addEventListener('click', () => {
    let right = 0;
    const items = $$('li', list);
    items.forEach((li, i) => {
      const ok = Number(li.dataset.idx) === i;
      li.dataset.state = ok ? 'ok' : 'no';
      if (ok) right += 1;
    });
    const all = right === items.length;
    setFb(fb, all, '순서가 맞았어요.', '아직 순서가 달라요. 붉게 표시된 칸을 옮겨 보세요.');
    if (explain) explain.hidden = !all;
    record(box, all, right, items.length);
  });
  box.querySelector('[data-reset]')?.addEventListener('click', shuffle);
  shuffle();
});

/* 빈칸 채우기 */
// 띄어쓰기, 대소문자, 전각 문자(ＰＷＭ), 앞뒤에 붙은 문장 부호와 괄호는 구분하지 않는다
// 다만 수 안의 소수점은 남기고(2.25와 22.5를 가른다), 수와 수 사이의 띄어쓰기·쉼표는 한 칸으로 남긴다(81 4와 814를 가른다). 정보 사이트와 같은 규칙.
const norm = (s) => s.normalize('NFKC').toLowerCase()
  .replace(/(\d),(?=\d{3}(?!\d))/g, '$1') // 1,000 → 1000
  .replace(/(\d)\s*[,\s]\s*(?=\d)/g, '$1\u0001') // 수와 수 사이의 띄어쓰기·쉼표
  .replace(/(\d)\.(?=\d)/g, '$1\u0002') // 수 안의 소수점
  .replace(/[\s.,!?~'"`()\[\]·:;]+/g, '')
  .replace(/\u0001/g, ' ').replace(/\u0002/g, '.');
// 힌트: 답을 적었는데 틀린 칸은 "확인"을 누를 때마다 한 단계씩, 셋까지 열린다. 비워 둔 칸은 열리지 않는다.
// 수업 쪽에서 <Blank hints={[…]} /> 로 적은 힌트를 쓰고, 없으면 정답에서 글자 수 → 첫 글자 → 첫 글자와 끝 글자를 만든다.
const HINT_MAX = 3;
function hintsOf(inp) {
  try {
    const own = JSON.parse(inp.dataset.hints || '[]');
    if (Array.isArray(own) && own.length) return own.slice(0, HINT_MAX).map(String);
  } catch { /* 저절로 만든다 */ }
  const chars = [...inp.dataset.answer.split('|')[0].replace(/\s+/g, '')];
  const n = chars.length;
  const list = [/^\d+$/.test(chars.join('')) ? `${n}자리 숫자예요.` : `${n}글자예요.`];
  if (n >= 2) list.push(`첫 글자: ${chars[0]}`);
  if (n >= 4) list.push(`첫 글자와 끝 글자: ${chars[0]}${'○'.repeat(n - 2)}${chars[n - 1]}`);
  return list;
}
// 코드 블록의 빈칸 판([data-codefill])도 같은 방식으로 채점하고 풀이 기록에 넣는다.
document.addEventListener('aipc:codes', () => renderMine()); // 교사가 코드를 숨기거나 보이게 하면 "내 풀이 현황"의 문항 수가 달라진다
$$('[data-fill], [data-codefill]').forEach((box) => {
  const inputs = $$('input[data-answer]', box);
  const fb = box.querySelector('[data-fb]');
  const hintBox = box.querySelector('[data-hints-box]');
  const level = new Map(); // 칸마다 지금까지 연 힌트의 수
  // 코드의 빈칸은 띄어쓰기만 봐준다. 파이썬은 대소문자(True, None)와 부호(!=, ==)가 다르면 다른 코드다.
  const same = isCode(box) ? (s) => s.normalize('NFKC').replace(/\s+/g, '') : norm;
  const nameOf = (inp, i) => {
    const label = inp.getAttribute('aria-label') || '';
    return label && label !== '빈칸' ? label : (inputs.length > 1 ? `${i + 1}번째 빈칸` : '빈칸');
  };
  function renderHints() {
    if (!hintBox) return;
    hintBox.textContent = '';
    inputs.forEach((inp, i) => {
      const lv = level.get(inp) || 0;
      if (!lv || inp.dataset.state === 'ok') return; // 맞힌 칸의 힌트는 치운다
      const all = hintsOf(inp);
      const li = document.createElement('li');
      const head = document.createElement('b');
      head.textContent = `${nameOf(inp, i)} · 힌트 ${lv}/${all.length}`;
      li.appendChild(head);
      const ol = document.createElement('ol');
      all.slice(0, lv).forEach((t) => { const x = document.createElement('li'); x.textContent = t; ol.appendChild(x); });
      li.appendChild(ol);
      hintBox.appendChild(li);
    });
    hintBox.hidden = hintBox.children.length === 0;
  }
  box.querySelector('[data-check]')?.addEventListener('click', () => {
    let right = 0, opened = 0, empty = 0, spent = 0;
    inputs.forEach((inp) => {
      const answers = inp.dataset.answer.split('|').map(same);
      const ok = answers.includes(same(inp.value));
      inp.dataset.state = ok ? 'ok' : 'no';
      if (ok) { right += 1; return; }
      if (!same(inp.value)) { empty += 1; return; }
      const lv = level.get(inp) || 0;
      if (lv < hintsOf(inp).length) { level.set(inp, lv + 1); opened += 1; } else spent += 1;
    });
    const all = right === inputs.length;
    let more = '';
    if (opened) more = ' 틀린 칸의 힌트를 아래에 열었어요.';
    else if (spent) more = ' 힌트는 여기까지예요. 위의 설명을 다시 읽어 보세요.';
    else if (empty) more = ' 답을 적고 확인하면, 틀린 칸의 힌트가 열려요.';
    setFb(fb, all, '모두 맞았어요.', `${inputs.length}칸 중 ${right}칸 맞았어요.${more}`);
    renderHints();
    record(box, all, right, inputs.length, inputs.reduce((a, inp) => a + (level.get(inp) || 0), 0));
  });
  box.querySelector('[data-reset]')?.addEventListener('click', () => {
    inputs.forEach((inp) => { inp.value = ''; delete inp.dataset.state; });
    if (fb) fb.hidden = true;
    renderHints(); // 이미 연 힌트는 남겨 둔다
  });
});

/* 단답형: 틀린 답을 낼 때마다 힌트가 한 단계씩 열린다(최대 3단계) */
$$('[data-short]').forEach((box) => {
  const inp = box.querySelector('input[data-answer]');
  const fb = box.querySelector('[data-fb]');
  const hintBox = box.querySelector('[data-hints]');
  const hints = $$('[data-hint]', box);
  const explain = box.querySelector('[data-explain]');
  const answers = inp.dataset.answer.split('|').map(norm);
  const wrong = new Set(); // 이번에 낸 오답(같은 오답을 되풀이해 힌트를 여는 것을 막는다)
  let open = 0;
  const showHints = () => {
    hints.forEach((h, i) => { h.hidden = i >= open; });
    if (hintBox) hintBox.hidden = open === 0;
  };
  const say = (ok, text) => { fb.textContent = text; fb.dataset.state = ok ? 'ok' : 'no'; fb.hidden = false; };
  const btn = box.querySelector('[data-check]');
  // 맞힌 뒤에는 답 칸을 잠근다(힌트와 해설은 그대로 보인다).
  const solved = () => { inp.dataset.state = 'ok'; inp.readOnly = true; btn.disabled = true; if (explain) explain.hidden = false; };
  // 앞서 푼 기록이 있으면 그때까지 열린 힌트를 다시 연다(틀린 횟수만큼).
  const p = prog[box.dataset.qid];
  if (p) {
    open = Math.min(hints.length, p.ok ? p.tries - 1 : p.tries);
    showHints();
    if (p.ok) { solved(); say(true, '앞서 맞힌 문제예요.'); }
  }
  const check = () => {
    if (btn.disabled) return;
    const v = norm(inp.value);
    if (!v) { delete inp.dataset.state; say(false, '답을 적고 확인을 눌러요.'); return; }
    if (answers.includes(v)) {
      solved();
      say(true, open === 0 ? '맞았어요. 힌트 없이 풀었어요.' : `맞았어요. (힌트 ${open}개를 보고 풀었어요.)`);
      record(box, true, 1, 1, open);
      return;
    }
    inp.dataset.state = 'no';
    if (wrong.has(v)) { say(false, '앞에서 낸 답과 같아요. 다른 답을 적어 보세요.'); return; }
    wrong.add(v);
    if (open < hints.length) {
      open += 1;
      showHints();
      say(false, `아직 아니에요. 힌트 ${open}번을 열었어요.${open === hints.length ? ' 마지막 힌트예요.' : ''}`);
    } else {
      say(false, hints.length ? '아직 아니에요. 힌트를 다시 읽고 한 번 더 생각해 봐요.' : '아직 아니에요. 다시 생각해 봐요.');
    }
    record(box, false, 0, 1, open);
  };
  btn.addEventListener('click', check);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); check(); } });
});

/* 체크리스트 (이 기기에 저장) */
$$('[data-checklist]').forEach((box) => {
  const key = 'check:' + box.dataset.checklist;
  const inputs = $$('input[type="checkbox"]', box);
  const count = box.querySelector('[data-count]');
  let saved = [];
  try { saved = JSON.parse(store.get(key) || '[]'); } catch { saved = []; }
  const render = () => {
    const done = inputs.filter((i) => i.checked).length;
    if (count) count.textContent = done === inputs.length ? '모두 끝났어요. 옆 친구 것도 확인해 주세요.' : `${inputs.length}개 중 ${done}개 완료`;
  };
  inputs.forEach((inp, i) => {
    inp.checked = Boolean(saved[i]);
    inp.addEventListener('change', () => {
      store.set(key, JSON.stringify(inputs.map((x) => x.checked)));
      render();
    });
  });
  render();
});

/* 메모 (이 기기에 저장) */
$$('textarea[data-memo]').forEach((ta) => {
  const key = 'memo:' + ta.dataset.memo;
  ta.value = store.get(key) || '';
  ta.addEventListener('input', () => store.set(key, ta.value));
});

/* 코드 복사 */
$$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
  const code = btn.closest('.code')?.querySelector('pre')?.innerText ?? '';
  try {
    await navigator.clipboard.writeText(code);
    btn.textContent = '복사했어요';
  } catch {
    btn.textContent = '복사하지 못했어요';
  }
  setTimeout(() => { btn.textContent = '코드 복사'; }, 1600);
}));

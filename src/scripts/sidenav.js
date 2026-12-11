// 왼쪽 수업 목록: 중단원 묶음을 접고 펼친다.
// 소단원 쪽에서는 그 소단원이 든 묶음이 쪽을 만들 때 이미 펼쳐져 있다.
// 그 밖의 쪽에서는 이 기기에서 마지막으로 본 소단원의 묶음을, 없으면 자료가 올라온 첫 묶음을 펼친다.
const groups = [...document.querySelectorAll('[data-side-month]')];
const pinned = groups.find((g) => g.open);
const KEY = 'aipc:last';

if (pinned) {
  const day = document.body.dataset.day;
  if (day) { try { localStorage.setItem(KEY, day); } catch { /* 저장이 막힌 환경 */ } }
} else if (groups.length) {
  let last = '';
  try { last = localStorage.getItem(KEY) || ''; } catch { /* 무시 */ }
  const has = (g, n) => g.dataset.sideDays.split(',').includes(String(n));
  const g = (last && groups.find((x) => has(x, last))) || groups.find((x) => x.dataset.sideReady === '1') || groups[0];
  g.open = true;
}

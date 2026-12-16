// 저장된 수업 일정(주마다 시수)을 읽어 화면의 평가 시기와 진도 계획표를 고쳐 쓴다.
// - 기록 서버가 있으면 서버의 것(모든 학생에게 같게 보인다), 없으면 이 기기에 저장한 것(교사 기기에서만 보인다).
// - 저장한 일정이 없으면 아무것도 바꾸지 않는다(빌드할 때 넣은 기본값이 그대로 보인다).
// 「정보」 사이트(info-site)의 같은 파일에서 가져왔다. 이 과목은 한 학기뿐이라 학기 구분이 없다.
import { TRACK_URL } from '../data/config.js';
import { siteData, lastSiteData } from './sitedata.js';
import { plan, whenOfHour, clean } from '../lib/schedule.js';

export const LOCAL_KEY = 'aipc:sched';

// 서버에 저장된 것이 이 사이트의 모양({ start, weeks, notes })일 때만 쓴다.
const fromServer = (s) => (s && typeof s === 'object' && Array.isArray(s.weeks) ? clean(s) : null);

export function localSchedule() {
  try { const s = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null'); return s ? clean(s) : null; } catch { return null; }
}

/** 서버에 저장된 일정. 없으면 이 기기의 것. */
export async function loadSchedule(force = false) {
  if (TRACK_URL) {
    const d = await siteData(force);
    const s = fromServer(d && d.schedule);
    if (s) return s;
  }
  return localSchedule();
}

function early() {
  const d = TRACK_URL ? lastSiteData() : null;
  return fromServer(d && d.schedule) || localSchedule();
}

export function apply(sched) {
  const meta = document.querySelector('[data-sched-meta]');
  if (!sched || !meta) return;
  const total = Number(meta.dataset.total), perWeek = Number(meta.dataset.perweek);
  const p = plan(sched, total, perWeek);
  document.querySelectorAll('[data-when]').forEach((el) => {
    const label = whenOfHour(p, Number(el.dataset.hour));
    if (label) el.textContent = label;
  });
  window.__sched = { sched, plan: p };   // 이 알림보다 늦게 준비된 쪽(진도 계획표)이 읽어 간다
  document.dispatchEvent(new CustomEvent('sched:ready', { detail: window.__sched }));
}

const first = early();
if (first) apply(first);
loadSchedule().then((s) => { if (s && JSON.stringify(s) !== JSON.stringify(first)) apply(s); });

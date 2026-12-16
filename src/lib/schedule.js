// 학사 일정(주별 시수)에서 진도 계획과 평가 시기를 계산한다. 빌드할 때와 브라우저에서 함께 쓴다.
//
// 일정 한 벌(학기 하나):
//   { start: '2027-03-01',        // 1주차의 월요일(다른 요일을 넣으면 그 주의 월요일로 맞춘다). 비우면 날짜 없이 "N주차"로만 보인다.
//     weeks: [3, 3, 3, 2, 0, …],   // 주마다 실제 수업 시수. 적지 않은 주는 주당 시수(perWeek)로 본다.
//     notes: ['', '', '', '1차 정기시험', …],   // 주마다 메모(학생에게도 보인다)
//     exam: '7월 1주' }            // 정기시험 시기(글). 비우면 course.js 의 기본 글을 쓴다.
// 교사용 "일정 고치기" 쪽에서 고쳐 기록 서버(또는 그 기기)에 저장한다. 저장한 것이 없으면 기본값(매주 perWeek 시간)이다.

export const MAX_WEEKS = 30;

export function clean(s) {
  const o = s && typeof s === 'object' ? s : {};
  const start = /^\d{4}-\d{2}-\d{2}$/.test(o.start || '') ? o.start : '';
  const weeks = (Array.isArray(o.weeks) ? o.weeks : []).slice(0, MAX_WEEKS).map((v) => Math.max(0, Math.min(9, Math.round(Number(v)) || 0)));
  const notes = (Array.isArray(o.notes) ? o.notes : []).slice(0, MAX_WEEKS).map((v) => String(v == null ? '' : v).slice(0, 40));
  return { start, weeks, notes, exam: String(o.exam || '').slice(0, 20) };
}

const toDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);

/** 그 날짜가 든 주의 월요일 */
export function mondayOf(iso) {
  const d = toDate(iso);
  return addDays(d, -((d.getDay() + 6) % 7));
}

/** "4월 1주": 그 주의 목요일이 든 달과, 그 달의 몇째 목요일인지로 센다(주가 두 달에 걸칠 때 날이 더 많은 쪽). */
export function monthWeek(monday) {
  const th = addDays(monday, 3);
  return `${th.getMonth() + 1}월 ${Math.ceil(th.getDate() / 7)}주`;
}

const md = (d) => `${d.getMonth() + 1}/${d.getDate()}`;

/** 주별 계획. total = 전체 차시, perWeek = 기본 주당 시수. */
export function plan(sched, total, perWeek) {
  const s = clean(sched);
  const base = s.start ? mondayOf(s.start) : null;
  const out = [];
  let acc = 0;
  for (let i = 0; i < MAX_WEEKS && acc < total; i += 1) {
    const h = i < s.weeks.length ? s.weeks[i] : perWeek;
    const from = h > 0 ? acc + 1 : 0;
    const to = h > 0 ? Math.min(acc + h, total) : 0;
    if (h > 0) acc = to;
    const mon = base ? addDays(base, 7 * i) : null;
    out.push({
      i, n: i + 1, hours: h, from, to, note: s.notes[i] || '',
      label: mon ? monthWeek(mon) : `${i + 1}주차`,
      dates: mon ? `${md(mon)}~${md(addDays(mon, 4))}` : '',
    });
  }
  return { weeks: out, done: acc >= total, covered: acc, hasDates: !!base, exam: s.exam };
}

/** 그 차시가 든 주의 이름("4월 1주" 또는 "5주차"). 계획 안에 없으면 ''. */
export function whenOfHour(p, hour) {
  const w = p.weeks.find((x) => x.hours > 0 && x.from <= hour && hour <= x.to);
  return w ? w.label : '';
}

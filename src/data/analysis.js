// 교사용 "학생별 분석"의 설정(학생별 활동 분석 설계안 1단계).
// - 차시(쪽)마다 대표 성취기준 하나를 정한다. 소단원에 성취기준이 하나뿐이면 그것을, 여럿이면 그 차시의 활동 내용과
//   가장 가까운 것을 PICK 에 직접 적는다 [사용자 2026-12-16: "활동 내용과 가장 유사한 성취기준을 골라서 제시"].
// - 성취기준이 없는 차시(시작, 마무리)는 '' → 성취기준별 표에는 들어가지 않고 "그 밖의 차시"로 센다.
import { days, standards } from './course.js';
import { pad } from '../lib/url.js';

const PICK = {
  d25p1: '12인피03-02', // 선으로 이어 글자 보내기: 유선(시리얼) 통신으로 출력 장치 제어
  d25p2: '12인피03-03', // 얼굴 감지 결과·손가락 수를 보내고 보드에서 받기
  d26p1: '12인피03-02', // 블루투스로 잇고 글자로 색 바꾸기: 무선 통신으로 출력 장치 제어
  d26p2: '12인피03-03', // 머리말과 쉼표로 데이터 형식 만들기, 나누고 숫자로 바꾸기
  d29p1: '12인피04-02', // 누구를 위한 무엇을 만드나: 해결할 문제 발견과 정의
  d32p1: '12인피04-04', // 시험하고 기록하기, 만드는 사람의 책임: 평가와 개선, 사회적 영향
  d34p1: '12인피03-03', // 마우스 상태를 DATA 형식으로 보드에 보내기
};

export const MAIN_STD = {};
for (const d of days) {
  for (const p of d.periods || []) {
    const id = `d${pad(d.n)}p${p.n}`;
    const list = d.std || [];
    if (list.length > 1 && !PICK[id]) throw new Error(`analysis.js: ${id}(${d.code})는 성취기준이 ${list.length}개예요. PICK 에 대표 성취기준을 정해 주세요.`);
    const s = PICK[id] || list[0] || '';
    if (s && !standards[s]) throw new Error(`analysis.js: ${id}의 성취기준 ${s} 가 standards 에 없어요.`);
    MAIN_STD[id] = s;
  }
}

/** 성취기준 목록(차례대로)과 문장 */
export const STD_LIST = Object.keys(standards).filter((s) => Object.values(MAIN_STD).includes(s));
export const stdText = (s) => standards[s] || '';
/** 표의 머리에 쓰는 짧은 이름: '12인피02-01' → '02-01' */
export const stdShort = (s) => s.replace(/^12인피/, '');
/** 화면에 보일 이름 */
export const stdLabel = (s) => `[${s}]`;

/** 참고용으로만 볼 차시(정답률을 피드백 근거로 쓰지 않음). 이 과목은 없다. */
export const REF_PAGES = [];

/**
 * 학생의 반. 선택 과목이라 수업 반(편성반)이 원래 반과 다르다 → 기록 서버 "명단" 시트의 "편성반" 열로 나눈다 [사용자 2026-12-16].
 * roster: "명단" 시트의 그 학생 줄({ school, sid, name, group }, 없으면 null).
 */
export function groupOf(sid, roster) {
  const g = roster && String(roster.group || '').trim();
  return g ? (/반$/.test(g) ? g : `${g}반`) : '편성반 미지정';
}

/** 반 이름 앞에 학교를 붙일지. 이 과목은 한 학교뿐이라 붙이지 않는다. */
export const GROUP_BY_SCHOOL = false;

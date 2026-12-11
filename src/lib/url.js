// 사이트가 하위 경로(/저장소 이름/)에 올라가도 링크가 깨지지 않게 한다.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function u(path = '/') {
  return base + '/' + String(path).replace(/^\//, '');
}

export const pad = (n) => String(n).padStart(2, '0');
// day = 소단원의 차례 번호, period = 그 소단원 안의 차시 (course.js 머리말 참고)
export const dayUrl = (d) => u(`lesson/${pad(d)}/`);
export const periodUrl = (d, p) => u(`lesson/${pad(d)}/${p}/`);

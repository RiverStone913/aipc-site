// 차시 쪽의 예제 코드(<CodeBlock … title="…" />)를 빌드할 때 모은다.
// 교사용 쪽에서 코드마다 학생 화면에 보일지 숨길지 고르려면 코드마다 이름표(id)가 필요하다.
// id 는 "쪽 이름-제목의 해시"(예: d05p2-1k3x9af)다. 쪽 안의 순서가 아니라 제목으로 만들기 때문에
// 코드를 끼워 넣거나 순서를 바꿔도 다른 코드의 id 는 그대로다. 제목을 고치면 그 코드의 id 만 바뀐다(다시 '보임'이 된다).
// day = 소단원의 차례 번호, period = 그 소단원 안의 차시 (course.js 머리말 참고)
const raw = import.meta.glob('../pages/lesson/*/*.astro', { query: '?raw', import: 'default', eager: true });

export const DEFAULT_TITLE = '예제 코드'; // CodeBlock 에 title 을 쓰지 않았을 때의 제목(한 쪽에 하나만 쓸 수 있다)

function hash(text) { // FNV-1a 32비트
  let h = 0x811c9dc5;
  for (const ch of new TextEncoder().encode(text)) {
    h ^= ch;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

export const codeId = (page, title) => `${page}-${hash(title || DEFAULT_TITLE)}`;

/** '/aipc-site/lesson/05/2/' → 'd05p2'. 차시 쪽이 아니면 ''. */
export function pageOf(pathname) {
  const m = String(pathname).match(/lesson\/(\d\d)\/(\d)\/?(?:index\.html)?$/);
  return m ? `d${m[1]}p${m[2]}` : '';
}

/**
 * <CodeBlock 뒤부터 태그가 끝나는 > 까지 읽어, 속성 부분만 돌려준다. code={`…`} 처럼 중괄호 안에 든 것은 {} 로 줄인다.
 * (이 과목의 코드에는 `>>> tilt.rotate(80)` 처럼 > 가 들어 있어서 "> 가 나올 때까지"로는 읽을 수 없다.)
 */
function tagAttrs(src, from) {
  const stack = ['tag']; // 'tag' | 'expr' | 'tpl' | 따옴표 글자
  let top = '';
  for (let i = from; i < src.length; i++) {
    const ch = src[i];
    const mode = stack[stack.length - 1];
    const outer = stack.length === 1 || (stack.length === 2 && stack[0] === 'tag' && (mode === '"' || mode === "'"));
    if (mode === 'tag') {
      if (ch === '>') return top;
      if (ch === '{') { stack.push('expr'); top += '{}'; continue; }
      if (ch === '"' || ch === "'") stack.push(ch);
      top += ch;
    } else if (mode === 'expr') {
      if (ch === '{') stack.push('expr');
      else if (ch === '}') stack.pop();
      else if (ch === '"' || ch === "'") stack.push(ch);
      else if (ch === '`') stack.push('tpl');
    } else if (mode === 'tpl') {
      if (ch === '\\') i++;
      else if (ch === '`') stack.pop();
      else if (ch === '$' && src[i + 1] === '{') { stack.push('expr'); i++; }
    } else { // 따옴표 안
      if (outer) top += ch; // 속성값(title="…")은 그대로 담는다
      else if (ch === '\\') { i++; continue; }
      if (ch === mode) stack.pop();
    }
  }
  return top;
}

export const codes = [];
for (const [path, src] of Object.entries(raw)) {
  const m = path.match(/lesson\/(\d\d)\/(\d)\.astro$/);
  if (!m) continue;
  const page = `d${m[1]}p${m[2]}`;
  const seen = new Set();
  for (const x of src.matchAll(/<CodeBlock\b/g)) {
    const attrs = tagAttrs(src, x.index + x[0].length);
    if (/\btitle=\{/.test(attrs)) throw new Error(`${path}: <CodeBlock> 의 title 은 따옴표로 쓴 글자여야 해요(교사용 "예제 코드 공개" 목록이 제목을 읽어요).`);
    const t = attrs.match(/\btitle="([^"]*)"/) || attrs.match(/\btitle='([^']*)'/);
    const title = t ? t[1] : DEFAULT_TITLE;
    const id = codeId(page, title);
    if (seen.has(id)) throw new Error(`${path}: 한 쪽 안에 제목이 같은 <CodeBlock> 이 둘 있어요("${title}"). 제목을 다르게 해 주세요.`);
    seen.add(id);
    codes.push({ id, page, day: Number(m[1]), period: Number(m[2]), title, text: /\blang="text"/.test(attrs), blanks: /(^|\s)blanks(?=[\s=/]|$)/.test(attrs), python: /\blang="python"/.test(attrs) });
  }
}
// 같은 차시 안에서는 쪽에 나온 차례 그대로 둔다(정렬은 안정적이다).
codes.sort((a, b) => a.day - b.day || a.period - b.period);

export const codesOf = (day = null) => codes.filter((x) => day === null || x.day === day);

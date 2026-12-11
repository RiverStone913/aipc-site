// 과목 전체 목차. 교과서 소단원 하나가 항목 하나이고, 소단원마다 1~2차시로 나뉜다.
// 새 소단원을 만들면 이 파일의 해당 항목에 periods 를 채우고 ready: true 로 바꾼다.
//
// 이름에 대하여: 이 사이트의 틀은 「사물 인터넷과 자동화」(N일차 N교시)에서 가져왔다.
// 코드 안의 day 는 "소단원", period 는 "차시"를 뜻한다. 쪽 이름(d05p2)과 저장 이름도 그대로 쓴다.
export const course = {
  title: '인공지능과 피지컬 컴퓨팅',
  sub: '웹 교과서',
  term: '2027학년도 1학기',
  school: '와우고',
  textbook: '『인공지능과 피지컬 컴퓨팅』(2022 개정, 금성출판사)',
  perWeek: 3, // 주당 시수. 학사일정에 따라 줄거나 늘 수 있다.
};

// 수행평가 네 영역(2027 가안). 과제는 2026과 겹치지 않게 새로 만든다. 문항과 채점 기준은 사이트에 넣지 않는다.
export const assessments = {
  1: { no: '①', name: '인공지능 프로그래밍하기', type: '실기', when: 'Ⅰ단원을 마친 뒤 (6주차쯤)' },
  2: { no: '②', name: '피지컬 컴퓨팅 장치 분석하기', type: '논술', when: 'Ⅱ단원을 마친 뒤 (10주차쯤)' },
  3: { no: '③', name: '인공지능 피지컬 컴퓨팅 프로그래밍하기', type: '실기', when: 'Ⅳ단원 가운데 (15주차쯤)' },
  4: { no: '④', name: '시스템 검증과 성능 개선 방안 제안하기', type: '논술', when: 'Ⅳ단원을 마친 뒤 (16주차쯤)' },
};

// 왼쪽 목차의 묶음(교과서 중단원)
export const months = [
  { key: '시작', label: '시작하기' },
  { key: 'Ⅰ-1', label: 'Ⅰ-1 인공지능과 인식' },
  { key: 'Ⅰ-2', label: 'Ⅰ-2 핸드 트래킹' },
  { key: 'Ⅰ-3', label: 'Ⅰ-3 페이스 메시' },
  { key: 'Ⅰ-4', label: 'Ⅰ-4 포즈 트래킹과 음성 인식' },
  { key: 'Ⅱ-1', label: 'Ⅱ-1 디스플레이 장치 제어' },
  { key: 'Ⅱ-2', label: 'Ⅱ-2 출력 장치 제어' },
  { key: 'Ⅲ-1', label: 'Ⅲ-1 인공지능 피지컬 통신 방법' },
  { key: 'Ⅳ-1', label: 'Ⅳ-1 비접촉 마우스 컨트롤러 개발' },
  { key: 'Ⅳ-2', label: 'Ⅳ-2 물리적 피드백 시스템 제작' },
  { key: '마무리', label: '마무리' },
];

export const bigUnits = {
  'Ⅰ': '영상 처리 인공지능',
  'Ⅱ': '피지컬 컴퓨팅',
  'Ⅲ': '인공지능과 피지컬 컴퓨팅',
  'Ⅳ': '지능화 사물 개발 프로젝트',
};

const PC = ['PC(파이썬, Thonny)', '웹캠'];
const BOARD = ['ESP32 보드', 'USB 케이블', 'PC(Thonny)'];

// hours: 계획한 차시 수. periods 는 만든 소단원에만 있다.
const list = [
  {
    month: '시작', code: '시작', title: '수업을 시작하며', hours: 1, textbook: '',
    topics: ['과목과 평가 안내', '이 사이트 쓰는 법', '실습 환경 확인: 파이썬, Thonny, 웹캠', '첫 시간 설문'],
    kit: PC,
  },

  // Ⅰ 영상 처리 인공지능
  {
    month: 'Ⅰ-1', code: 'Ⅰ-1-①', title: '인공지능 응용 프로그램과 에이전트', hours: 1, textbook: '9~12쪽',
    topics: ['인공지능의 뜻, 인식·학습·추론', '기존 응용 프로그램과 인공지능 응용 프로그램의 차이', '에이전트와 다섯 가지 구성 요소'],
    kit: ['PC'],
    ready: true,
    periods: [
      { n: 1, title: '인공지능 응용 프로그램과 에이전트', desc: '인공지능의 뜻과 세 가지 핵심 요소, 규칙으로 움직이는 프로그램과 배워서 움직이는 프로그램, 에이전트의 다섯 가지 구성 요소' },
    ],
  },
  {
    month: 'Ⅰ-1', code: 'Ⅰ-1-②', title: '인공지능 영상 인식 기술의 원리', hours: 1, textbook: '13~18쪽',
    topics: ['영상 인식의 원리와 과정', '합성곱 신경망이 이미지를 분석하는 과정', 'MediaPipe의 구조와 쓰임'],
    kit: ['PC'],
  },
  {
    month: 'Ⅰ-1', code: 'Ⅰ-1-③', title: '인공지능 인식 개발 환경', hours: 1, textbook: '19~24쪽',
    topics: ['개발 환경의 특징', 'Thonny와 라이브러리 설치', '웹캠과 마이크 확인'],
    kit: PC,
  },
  {
    month: 'Ⅰ-2', code: 'Ⅰ-2-①', title: '컴퓨터의 눈, 인간을 바라보다', hours: 2, textbook: '25~32쪽',
    topics: ['OpenCV와 MediaPipe의 쓰임', '웹캠 영상 띄우기, 뒤집기, 색 바꾸기', '손 랜드마크 21개 표시하기'],
    kit: PC,
  },
  {
    month: 'Ⅰ-2', code: 'Ⅰ-2-②', title: '검지로 여는 디지털 스케치', hours: 2, textbook: '33~41쪽',
    topics: ['검지 끝 좌표로 선 그리기', '키보드와 손 모양으로 그리기 켜고 끄기', '색, 굵기 바꾸기와 저장'],
    kit: PC,
  },
  {
    month: 'Ⅰ-2', code: 'Ⅰ-2-③', title: '손끝 사이의 거리, 컴퓨터가 알아채다', hours: 1, textbook: '42~52쪽',
    topics: ['두 손끝 좌표 사이의 거리 계산', '거리로 원의 크기 조절하기', '거리 조건으로 동작 만들기'],
    kit: PC,
  },
  {
    month: 'Ⅰ-3', code: 'Ⅰ-3-①', title: '방향을 감지하는 인공지능', hours: 2, textbook: '53~62쪽',
    topics: ['페이스 메시와 얼굴 랜드마크', '얼굴 중심 좌표로 왼쪽·오른쪽 판단하기', '방향을 세는 카운터'],
    kit: PC,
  },
  {
    month: 'Ⅰ-3', code: 'Ⅰ-3-②', title: '하품의 순간을 포착하는 인공지능', hours: 1, textbook: '63~72쪽',
    topics: ['입 주변 랜드마크', 'MAR로 입 벌림 판단하기', '하품 횟수 세기'],
    kit: PC,
  },
  {
    month: 'Ⅰ-3', code: 'Ⅰ-3-③', title: '인공지능 필터로 바꾸는 내 얼굴', hours: 1, textbook: '73~82쪽',
    topics: ['얼굴의 경계 상자 그리기', '얼굴 위치에 맞춰 그림 합성하기'],
    kit: PC,
  },
  {
    month: 'Ⅰ-4', code: 'Ⅰ-4-①', title: '몸으로 말해요! 동작 감지 인공지능', hours: 1, textbook: '83~92쪽',
    topics: ['포즈 모델과 관절 랜드마크', '자세를 화면에 표시하기', '손 들기 동작 알아채기'],
    kit: PC,
  },
  {
    month: 'Ⅰ-4', code: 'Ⅰ-4-②', title: '균형 잡힌 자세를 도와주는 인공지능', hours: 2, textbook: '93~102쪽',
    topics: ['양쪽 어깨 높이 견주기', '기준을 정해 자세 판단하기', '판단 결과를 글과 소리로 알리기'],
    kit: [...PC, '스피커나 이어폰'],
  },
  {
    month: 'Ⅰ-4', code: 'Ⅰ-4-③', title: '말을 글로 바꾸는 기술', hours: 1, textbook: '103~114쪽',
    topics: ['음성을 글로 바꾸기', '키워드로 프로그램 제어하기'],
    kit: ['PC(파이썬, Thonny)', '마이크'],
  },
  {
    month: 'Ⅰ-4', code: '수행 ①', title: '수행평가 ① 인공지능 프로그래밍하기', hours: 1, textbook: '', assess: 1, exam: true,
    topics: ['Ⅰ단원에서 배운 영상 인식 프로그래밍을 실기로 평가'],
    kit: PC,
  },

  // Ⅱ 피지컬 컴퓨팅
  {
    month: 'Ⅱ-1', code: 'Ⅱ-1-①', title: '피지컬 컴퓨팅 및 개발 환경의 이해', hours: 2, textbook: '117~123쪽',
    topics: ['피지컬 컴퓨팅의 뜻과 작동 원리', 'ESP32의 구성과 핀 배치', '마이크로파이썬 개발 환경 만들기'],
    kit: BOARD,
  },
  {
    month: 'Ⅱ-1', code: 'Ⅱ-1-②', title: 'LCD 제어하기', hours: 1, textbook: '124~131쪽',
    topics: ['I2C 통신의 원리', 'LCD에 글자 내보내기와 화면 제어'],
    kit: [...BOARD, 'I2C LCD(1602)', '점퍼선'],
  },
  {
    month: 'Ⅱ-1', code: 'Ⅱ-1-③', title: 'OLED 제어하기', hours: 1, textbook: '132~141쪽',
    topics: ['OLED와 I2C 통신', '글자와 도형 그리기, 좌표'],
    kit: [...BOARD, 'OLED(128×64)', '점퍼선'],
  },
  {
    month: 'Ⅱ-1', code: 'Ⅱ-1-④', title: 'RGB LED와 레이저 제어하기', hours: 1, textbook: '142~147쪽',
    topics: ['RGB LED의 원리와 회로', 'PWM으로 색 만들기', '레이저 모듈 켜고 끄기'],
    kit: [...BOARD, 'RGB LED', '레이저 모듈', '점퍼선'],
  },
  {
    month: 'Ⅱ-1', code: 'Ⅱ-1-⑤', title: '네오픽셀 제어하기', hours: 1, textbook: '148~154쪽',
    topics: ['네오픽셀의 연결과 제어 원리', '색과 밝기 바꾸기', '입력에 따라 바뀌는 빛'],
    kit: [...BOARD, '네오픽셀 링(12 LED)', '점퍼선'],
  },
  {
    month: 'Ⅱ-2', code: 'Ⅱ-2-①', title: '버저 제어하기', hours: 1, textbook: '155~160쪽',
    topics: ['버저의 연결과 제어 원리', '여러 가지 소리 내기'],
    kit: [...BOARD, '버저', '점퍼선'],
  },
  {
    month: 'Ⅱ-2', code: 'Ⅱ-2-②', title: 'MP3 플레이어 제어하기', hours: 1, textbook: '161~166쪽',
    topics: ['MP3 플레이어 모듈의 연결', '재생, 멈춤, 소리 크기 조절'],
    kit: [...BOARD, 'MP3 플레이어 모듈', '스피커', '점퍼선'],
  },
  {
    month: 'Ⅱ-2', code: 'Ⅱ-2-③', title: '팬 모터 제어하기', hours: 1, textbook: '167~172쪽',
    topics: ['팬 모터의 구조와 원리', '도는 방향과 빠르기 조절'],
    kit: [...BOARD, '팬 모터 모듈', '점퍼선'],
  },
  {
    month: 'Ⅱ-2', code: 'Ⅱ-2-④', title: '서보모터 제어하기', hours: 1, textbook: '173~182쪽',
    topics: ['서보모터의 작동 원리와 특징', '조건에 따라 각도 바꾸기'],
    kit: [...BOARD, '서보모터(SG90)', '점퍼선'],
  },
  {
    month: 'Ⅱ-2', code: '수행 ②', title: '수행평가 ② 피지컬 컴퓨팅 장치 분석하기', hours: 1, textbook: '', assess: 2, exam: true,
    topics: ['Ⅱ단원에서 다룬 장치를 논술형으로 평가'],
    kit: ['필기구'],
  },

  // Ⅲ 인공지능과 피지컬 컴퓨팅
  {
    month: 'Ⅲ-1', code: 'Ⅲ-1-①', title: '인공지능과 하드웨어 통신의 이해', hours: 1, textbook: '185~188쪽',
    topics: ['데이터의 단위와 표현', '통신 방식에 따른 연결 구조'],
    kit: ['PC'],
  },
  {
    month: 'Ⅲ-1', code: 'Ⅲ-1-②', title: '인공지능 모델과 시리얼 통신', hours: 2, textbook: '189~194쪽',
    topics: ['얼굴 인식 결과를 글자로 보내기', '보드에서 받아 출력 장치 움직이기'],
    kit: [...BOARD, '웹캠', '출력 장치(RGB LED 등)'],
  },
  {
    month: 'Ⅲ-1', code: 'Ⅲ-1-③', title: '인공지능과 블루투스 통신', hours: 2, textbook: '195~200쪽',
    topics: ['BLE로 좌표 보내기', '받은 글자를 값으로 바꿔 장치 제어하기'],
    kit: [...BOARD, '웹캠', '출력 장치(RGB LED 등)'],
  },
  {
    month: 'Ⅲ-1', code: 'Ⅲ-1-④', title: '손과 동작으로 컴퓨터 제어하기', hours: 1, textbook: '201~210쪽',
    topics: ['손가락 동작 알아채기', '손가락 좌표를 화면 좌표로 바꿔 마우스 커서 움직이기'],
    kit: PC,
  },

  // Ⅳ 지능화 사물 개발 프로젝트
  {
    month: 'Ⅳ-1', code: 'Ⅳ-1-①', title: '내 얼굴을 인식하는 인공지능의 눈', hours: 1, textbook: '213~222쪽',
    topics: ['시스템 구성도 그리기', '보조공학 기술의 뜻', '눈과 콧등 랜드마크 표시하기'],
    kit: PC,
  },
  {
    month: 'Ⅳ-1', code: 'Ⅳ-1-②', title: '눈길 따라 움직이는 마우스 커서', hours: 2, textbook: '223~231쪽',
    topics: ['두 눈의 가운데 좌표 구하기', '화면 좌표로 옮기기', '마우스 커서 움직이기'],
    kit: PC,
  },
  {
    month: 'Ⅳ-1', code: 'Ⅳ-1-③', title: '윙크 한 번으로 더블 클릭!', hours: 1, textbook: '232~247쪽',
    topics: ['EAR로 눈 깜빡임 알아채기', '한쪽 눈과 두 눈 가르기', '잘못 알아채는 일 줄이기'],
    kit: PC,
  },
  {
    month: 'Ⅳ-1', code: 'Ⅳ-1-④', title: '블루투스로 데이터 전송하기', hours: 1, textbook: '248~258쪽',
    topics: ['보낼 데이터의 꼴 정하기', 'BLE로 ESP32에 안정적으로 보내기', '예외 처리'],
    kit: [...BOARD, '웹캠'],
  },
  {
    month: 'Ⅳ-2', code: 'Ⅳ-2-①', title: '얼굴을 따라 움직이는 서보모터', hours: 2, textbook: '259~275쪽',
    topics: ['받은 글자에서 좌푯값 꺼내기', '서보모터 두 개로 얼굴 따라가기'],
    kit: [...BOARD, '웹캠', '서보모터 2개', 'I2C LCD'],
  },
  {
    month: 'Ⅳ-2', code: 'Ⅳ-2-②', title: '소리와 빛으로 상태를 알려 줘', hours: 1, textbook: '276~285쪽',
    topics: ['클릭 신호로 RGB LED 색 바꾸기', '버저, 레이저와 함께 움직이기'],
    kit: [...BOARD, '웹캠', 'RGB LED', '버저', '레이저 모듈'],
  },
  {
    month: 'Ⅳ-2', code: '수행 ③', title: '수행평가 ③ 인공지능 피지컬 컴퓨팅 프로그래밍하기', hours: 1, textbook: '', assess: 3, exam: true,
    topics: ['인공지능 인식 결과로 보드의 장치를 움직이는 프로그래밍을 실기로 평가'],
    kit: [...BOARD, '웹캠'],
  },
  {
    month: 'Ⅳ-2', code: 'Ⅳ-2-③', title: '세상과 나를 잇는 인공지능 보조기구', hours: 2, textbook: '286~295쪽',
    topics: ['실제로 써 보며 시험하기', '문제를 찾아 고치기', '개발자의 윤리와 책임', '결과 정리와 발표'],
    kit: [...BOARD, '웹캠', '만든 장치'],
  },
  {
    month: '마무리', code: '수행 ④', title: '수행평가 ④ 시스템 검증과 성능 개선 방안 제안하기', hours: 1, textbook: '', assess: 4, exam: true,
    topics: ['직접 써 본 시스템의 문제와 개선 방안을 논술형으로 평가'],
    kit: ['필기구'],
  },
  {
    month: '마무리', code: '마무리', title: '한 학기 돌아보기', hours: 1, textbook: '',
    topics: ['한 학기에 배운 것 한눈에 보기', '키트 정리와 반납'],
    kit: ['ESP32 보드와 키트(끝나고 반납)'],
  },
];

// 차례 번호(n)와 누적 차시(from~to)를 붙인다.
let acc = 0;
export const days = list.map((d, i) => {
  const from = acc + 1;
  acc += d.hours;
  return { ready: false, ...d, n: i + 1, from, to: acc };
});

export const TOTAL_HOURS = acc;
export const WEEKS = Math.ceil(TOTAL_HOURS / course.perWeek);

export const getDay = (n) => days.find((d) => d.n === Number(n));

/** 소단원의 차시 이름. 한 차시짜리는 소단원 이름만, 두 차시부터는 '… 1차시'. */
export const periodLabel = (d, p) => (d.hours > 1 ? `${d.code} ${p}차시` : d.code);

/** 그 차시가 한 학기 전체에서 몇 번째 시간인지. */
export const hourNo = (d, p) => d.from + Number(p) - 1;

// 만들어진 차시만 순서대로 이어 붙인 목록 (이전/다음 이동에 쓴다)
export const lessons = days.flatMap((d) =>
  (d.periods || []).map((p) => ({ day: d.n, period: p.n, title: p.title, label: periodLabel(d, p.n) })),
);

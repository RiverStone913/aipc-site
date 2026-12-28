// 차시 끝 "더 해 보기"의 내용(인공지능과 피지컬 컴퓨팅). 학생이 차시마다 스스로 고른다 [사용자 2026-12-17].
// - 기본 다지기: 구문 카드(설명 + 예시 코드 + 바로 풀어 보는 작은 연습). 코드 문제 옆 "구문 도움말" 단추도 이 차시의 카드를 연다.
// - 심화 도전: 수업 내용을 넓히는 과제 하나. 학생이 사이트에 글·코드로 내면 기록 서버의 "심화제출" 시트에 쌓인다.
// 내용은 Claude 초안(2026-12-18) → 선생님 검토. 카드의 연습은 채점 문항 수(questions.json)에 들어가지 않는다.
// Ⅰ단원은 노트북 파이썬(OpenCV·MediaPipe), Ⅱ단원부터는 ESP32 마이크로파이썬이 섞인다.
//
// SYNTAX[id] = { title, body(HTML 조금), code, q, answer(여러 답은 |), explain }
// PAGE_SYNTAX[쪽] = [카드 id…]   CHALLENGE[쪽] = { title, task(HTML), starter?(코드), check(교사용 볼 점) }

// 심화 도전 입력 칸 위의 안내(과목마다 실행 환경이 달라서 여기에 둔다)
export const CH_NOTE = 'Thonny에서 실행해 본 코드와 결과(화면에서 본 것)를 붙여 넣어도 돼요.';

export const SYNTAX = {
  'loop-cam': {
    title: '되풀이: while True 와 break',
    body: "<code>while True:</code>는 <b>끝없이 되풀이</b>해요. 영상은 사진을 한 장씩 계속 읽어 보여 주는 것이라 이 모양을 써요. 멈출 때는 <code>break</code>로 되풀이를 빠져나가요.",
    code: `n = 0
while True:
    n = n + 1
    if n == 3:
        break          # 여기서 되풀이를 빠져나간다
print(n)`,
    q: "위 코드를 실행하면 무엇이 출력될까요?", answer: "3",
    explain: "n이 1, 2, 3으로 늘다가 3이 되는 순간 break로 빠져나와요.",
  },
  'waitkey': {
    title: "키 누르기: cv2.waitKey() 와 ord()",
    body: "<code>cv2.waitKey(1)</code>은 1밀리초 동안 키를 기다리고, 눌린 키의 <b>번호</b>를 돌려줘요(없으면 -1). 글자를 번호로 바꾸는 것이 <code>ord()</code>예요.",
    code: `print(ord('q'))     # 113
print(ord('a'))     # 97
# if cv2.waitKey(1) == ord('q'):  →  q를 누르면 참`,
    q: "print(ord('b')) 의 출력은? (a는 97)", answer: "98",
    explain: "알파벳은 차례대로 번호가 하나씩 커져요. a가 97이면 b는 98이에요.",
  },
  'tuple-color': {
    title: 'OpenCV의 색: (B, G, R)',
    body: "OpenCV는 색을 <b>파랑, 초록, 빨강</b> 순서의 묶음(튜플)으로 적어요. 각 값은 0~255예요. 우리가 흔히 말하는 RGB와 순서가 거꾸로예요.",
    code: `green = (0, 255, 0)
red = (0, 0, 255)       # 빨강은 맨 뒤
white = (255, 255, 255)
# cv2.circle(frame, (100, 100), 30, red, 3)`,
    q: "OpenCV에서 파랑을 나타내는 묶음은? (예: (0,0,0))", answer: "(255,0,0)|255,0,0",
    explain: "첫 자리가 B(파랑)예요. 그래서 (255, 0, 0)이 파랑이에요.",
  },
  'coord': {
    title: '화면 좌표: (x, y)',
    body: "화면의 <b>왼쪽 위가 (0, 0)</b>이에요. x는 오른쪽으로, y는 <b>아래로</b> 갈수록 커져요. 가로 w, 세로 h인 화면의 한가운데는 <code>(w // 2, h // 2)</code>예요.",
    code: `w, h = 640, 480
center = (w // 2, h // 2)
print(center)            # (320, 240)
right_bottom = (w - 1, h - 1)`,
    q: "가로 1280, 세로 720인 화면의 한가운데 좌표는? (예: (1,2))", answer: "(640,360)|640,360",
    explain: "1280 // 2 = 640, 720 // 2 = 360이에요.",
  },
  'unpack': {
    title: '여러 값을 한 번에 받기: h, w, _ = frame.shape',
    body: "묶음에 든 값을 <b>차례대로 여러 변수에</b> 나눠 담을 수 있어요. 쓰지 않을 값은 이름 대신 <code>_</code>로 받아요. <code>frame.shape</code>는 (세로, 가로, 색의 개수)예요.",
    code: `shape = (480, 640, 3)
h, w, _ = shape
print(w)        # 640
a, b = 3, 5
a, b = b, a     # 두 값 맞바꾸기`,
    q: "x, y = 10, 20 다음에 x, y = y, x 를 하면 print(x) 의 출력은?", answer: "20",
    explain: "오른쪽(y, x) = (20, 10)을 먼저 만든 뒤 차례로 넣어서 x가 20이 돼요.",
  },
  'ratio-pixel': {
    title: '비율을 픽셀로: int(tip.x * w)',
    body: "MediaPipe의 랜드마크 좌표는 화면 크기와 상관없는 <b>0~1 사이의 비율</b>이에요. 화면의 가로 w, 세로 h를 곱하고 <code>int()</code>로 소수점을 버리면 픽셀 좌표가 돼요.",
    code: `w, h = 640, 480
tip_x, tip_y = 0.5, 0.25        # 비율
x, y = int(tip_x * w), int(tip_y * h)
print(x, y)                      # 320 120`,
    q: "tip.x 가 0.75, 화면 가로 w 가 640이면 int(tip.x * w) 는?", answer: "480",
    explain: "0.75 × 640 = 480이에요.",
  },
  'if-none': {
    title: '아직 없음: None 과 is not None',
    body: "<code>None</code>은 <b>아직 값이 없다</b>는 뜻이에요. 있는지 볼 때는 <code>is None</code> / <code>is not None</code>을 써요. 손을 못 찾으면 <code>result.multi_hand_landmarks</code>도 None이라 <code>if result.multi_hand_landmarks:</code>는 거짓이 돼요.",
    code: `prev = None
if prev is not None:
    print('앞 위치가 있어요')
else:
    print('처음이에요')      # 이쪽이 실행된다`,
    q: "prev = (10, 20) 일 때 print(prev is None) 의 출력은?", answer: "False",
    explain: "prev에 값이 들어 있으니 None이 아니에요. 그래서 False예요.",
  },
  'list-index': {
    title: '리스트에서 꺼내기: lm[8], landmarks[0]',
    body: "리스트의 칸 번호는 <b>0부터</b> 세요. <code>lm[8]</code>은 9번째 칸, 손 랜드마크로는 검지 끝이에요. 번호에 계산을 넣어 <code>lm[tip - 2]</code>처럼 쓸 수도 있어요.",
    code: `nums = [10, 20, 30, 40]
print(nums[0])     # 10
print(nums[3])     # 40
tip = 3
print(nums[tip - 2])   # nums[1] → 20`,
    q: "nums = [5, 15, 25, 35] 일 때 print(nums[2]) 의 출력은?", answer: "25",
    explain: "0번 5, 1번 15, 2번 25예요.",
  },
  'for-list': {
    title: '하나씩 꺼내 되풀이: for i in 리스트',
    body: "<code>for 변수 in 리스트:</code>는 리스트의 값을 <b>하나씩 차례로</b> 변수에 넣고 되풀이해요. 랜드마크 여러 개에 점을 찍을 때 써요.",
    code: `SHOW = [1, 33, 263]
for i in SHOW:
    print('번호', i)
total = 0
for n in [2, 4, 6]:
    total += n
print(total)       # 12`,
    q: "total = 0; for n in [1, 2, 3, 4]: total += n 다음 print(total) 의 출력은?", answer: "10",
    explain: "1 + 2 + 3 + 4 = 10이에요.",
  },
  'def-return': {
    title: '함수 만들기: def 와 return',
    body: "자주 쓰는 계산을 <code>def 이름(재료):</code>로 묶어 두면 이름만 불러 쓸 수 있어요. <code>return</code> 뒤의 값이 함수를 부른 자리로 돌아가요.",
    code: `def is_up(tip_y, joint_y):
    return tip_y < joint_y      # 참/거짓을 돌려준다

print(is_up(0.3, 0.5))      # True
print(is_up(0.6, 0.5))      # False`,
    q: "def double(n): return n * 2 일 때 print(double(7)) 의 출력은?", answer: "14",
    explain: "7이 n에 들어가 7 × 2 = 14를 돌려줘요.",
  },
  'bool-ops': {
    title: '참과 거짓 묶기: and, or, not',
    body: "<code>and</code>는 둘 다 참일 때만 참, <code>or</code>는 하나만 참이어도 참, <code>not</code>은 참과 거짓을 뒤집어요. <code>drawing = not drawing</code>은 켜짐과 꺼짐을 맞바꾸는 줄이에요.",
    code: `index_up = True
middle_up = False
print(index_up and not middle_up)   # True: 검지만 폈다
drawing = False
drawing = not drawing               # True`,
    q: "a = True, b = False 일 때 print(a and b) 의 출력은?", answer: "False",
    explain: "and는 둘 다 참이어야 참이에요. b가 거짓이라 False예요.",
  },
  'hypot': {
    title: '두 점 사이의 거리: math.hypot()',
    body: "두 점의 가로 차이와 세로 차이를 넣으면 <b>곧은 거리</b>를 구해 줘요(피타고라스 정리). 맨 위에 <code>import math</code>가 있어야 해요.",
    code: `import math
x1, y1 = 0, 0
x2, y2 = 6, 8
d = math.hypot(x2 - x1, y2 - y1)
print(d)            # 10.0`,
    q: "print(math.hypot(3, 4)) 의 출력은?", answer: "5.0|5",
    explain: "3² + 4² = 25, 그 제곱근이 5예요. 실수라서 5.0으로 나와요.",
  },
  'clamp': {
    title: '범위 안에 가두기: max(0, min(100, v))',
    body: "<code>min(100, v)</code>는 100을 넘지 않게, <code>max(0, ...)</code>는 0보다 작지 않게 해요. 둘을 겹치면 값이 <b>0~100 안에</b> 머물러요. 모터 각도처럼 넘으면 위험한 값에 꼭 써요.",
    code: `v = 130
print(max(0, min(100, v)))    # 100
v = -20
print(max(0, min(100, v)))    # 0`,
    q: "print(max(20, min(160, 175))) 의 출력은?", answer: "160",
    explain: "min(160, 175) = 160, max(20, 160) = 160이에요.",
  },
  'scale': {
    title: '범위 바꾸기: 0~100으로',
    body: "값이 <code>MIN</code>~<code>MAX</code> 사이 어디쯤인지 <b>비율</b>로 바꾼 뒤 100을 곱하면 0~100이 돼요. <code>(d - MIN) / (MAX - MIN) * 100</code>",
    code: `D_MIN, D_MAX = 30, 230
d = 80
level = int((d - D_MIN) / (D_MAX - D_MIN) * 100)
print(level)        # 25`,
    q: "D_MIN = 30, D_MAX = 230, d = 130 일 때 level 은?", answer: "50",
    explain: "(130 - 30) / 200 = 0.5, × 100 = 50이에요.",
  },
  'edge': {
    title: '바뀐 순간에만: 앞 상태를 기억하기',
    body: "같은 상태가 여러 프레임 이어져도 <b>한 번만</b> 세려면, 지난 프레임의 상태를 변수에 기억해 두고 <code>if 지금 and not 전:</code>처럼 <b>바뀐 순간</b>만 골라요. 마지막에 <code>전 = 지금</code>을 잊지 않아요.",
    code: `frames = [False, True, True, False, True]
was = False
count = 0
for now in frames:
    if now and not was:     # 방금 참이 되었다
        count += 1
    was = now
print(count)        # 2`,
    q: "frames = [True, True, False, True, False, True] 이고 was = False 로 시작하면 count 는?", answer: "3",
    explain: "참이 '새로' 시작된 때가 0번, 3번, 5번 자리로 세 번이에요.",
  },
  'counter': {
    title: '세기: += 와 0으로 되돌리기',
    body: "<code>n += 1</code>은 <code>n = n + 1</code>을 줄인 것이에요. 상태가 <b>이어지는 프레임 수</b>를 셀 때는, 조건이 깨지면 <code>n = 0</code>으로 처음부터 다시 세요.",
    code: `open_frames = 0
for mouth_open in [True, True, True, False]:
    if mouth_open:
        open_frames += 1
    else:
        print('이어진 프레임:', open_frames)   # 3
        open_frames = 0`,
    q: "n = 4 다음에 n += 3 을 하면 print(n) 의 출력은?", answer: "7",
    explain: "n = n + 3이라 4 + 3 = 7이에요.",
  },
  'fstring': {
    title: "글자 속에 값 넣기: f'{값:.2f}'",
    body: "글자 앞에 <code>f</code>를 붙이면 <code>{ }</code> 안에 변수를 넣을 수 있어요. <code>:.2f</code>는 소수점 아래 둘째 자리까지, <code>:+.2f</code>는 부호(+, -)까지 보여 줘요.",
    code: `ratio = 0.1234
print(f'ratio {ratio:.2f}')     # ratio 0.12
print(f'{-0.3:+.2f}')           # -0.30
w, h = 640, 480
print(f'{w} x {h}')             # 640 x 480`,
    q: "r = 0.456 일 때 print(f'{r:.2f}') 의 출력은?", answer: "0.46",
    explain: "소수점 아래 셋째 자리에서 반올림해 0.46이에요.",
  },
  'abs-ratio': {
    title: '차이의 크기: abs() 와 비율',
    body: "<code>abs()</code>는 부호를 떼고 <b>크기만</b> 남겨요. 픽셀 차이를 그대로 쓰면 카메라에서 멀어질 때 값이 작아지므로, 얼굴 너비 같은 길이로 <b>나눈 비율</b>로 판단하면 거리와 상관없어져요.",
    code: `diff = abs(200 - 230)         # 30
width = 150
tilt = diff / width            # 0.2
print(diff, tilt)`,
    q: "print(abs(12 - 40)) 의 출력은?", answer: "28",
    explain: "12 - 40 = -28, 부호를 떼면 28이에요.",
  },
  'time-gap': {
    title: '시간 간격 재기: time.time()',
    body: "<code>time.time()</code>은 지금 시각을 초로 알려 줘요. 마지막으로 한 시각을 기억해 두고 <code>now - last >= GAP</code>일 때만 다시 하면, 알림이나 전송이 너무 자주 일어나지 않아요.",
    code: `import time
GAP = 2.0
last = 0
now = time.time()
if now - last >= GAP:
    print('알림!')
    last = now`,
    q: "last = 10.0, now = 10.3, GAP = 0.5 일 때 now - last >= GAP 은 True 일까 False 일까?", answer: "False",
    explain: "10.3 - 10.0 = 0.3초로 0.5초가 아직 안 지났어요.",
  },
  'try-except': {
    title: '오류를 잡아 멈추지 않기: try / except',
    body: "오류가 날 수 있는 줄을 <code>try:</code> 안에 넣고, 오류가 나면 할 일을 <code>except 오류이름:</code> 아래에 적어요. 프로그램이 멈추지 않고 이어 가요.",
    code: `for text in ['12', 'abc', '7']:
    try:
        n = int(text)
        print('숫자', n)
    except ValueError:
        print('숫자가 아님:', text)`,
    q: "try: n = int('3a') / except ValueError: n = 0 다음 print(n) 의 출력은?", answer: "0",
    explain: "'3a'는 숫자로 바꿀 수 없어 ValueError가 나고, except 쪽에서 n = 0이 돼요.",
  },
  'in-str': {
    title: '들어 있나: in',
    body: "<code>'켜' in text</code>는 text 안에 '켜'라는 글자가 <b>들어 있으면</b> 참이에요. 리스트나 딕셔너리에도 써서 약속한 값인지 확인해요.",
    code: `text = '불 좀 켜 줘'
print('켜' in text)        # True
print('꺼' in text)        # False
COLORS = {'r': 1, 'g': 2}
print('g' in COLORS)       # True`,
    q: "print('밝게' in '조금 더 밝게 해 줘') 의 출력은?", answer: "True",
    explain: "'밝게'라는 글자가 문장 안에 있어요.",
  },
  'mp-pin': {
    title: "보드의 핀: Pin(번호, Pin.OUT)",
    body: "ESP32에서는 <code>Pin(2, Pin.OUT)</code>으로 2번 핀을 <b>내보내는 핀</b>으로 정하고 <code>on()</code>, <code>off()</code>로 켜고 꺼요. <code>sleep(초)</code>로 기다려요.",
    code: `from machine import Pin
from time import sleep
led = Pin(2, Pin.OUT)
led.on()
sleep(0.5)       # 0.5초
led.off()`,
    q: "sleep(0.2) 는 몇 밀리초를 기다릴까요?", answer: "200",
    explain: "1초는 1000밀리초라 0.2초는 200밀리초예요.",
  },
  'for-range': {
    title: '정한 횟수: range(시작, 끝, 간격)',
    body: "<code>range(5)</code>는 0~4, <code>range(0, 101, 5)</code>는 0, 5, 10, ..., 100이에요. <b>끝 값은 들어가지 않아요.</b> 거꾸로 셀 때는 간격을 음수로 해요.",
    code: `print(list(range(4)))            # [0, 1, 2, 3]
print(list(range(0, 10, 3)))     # [0, 3, 6, 9]
print(list(range(10, -1, -5)))   # [10, 5, 0]`,
    q: "for i in range(2, 8, 2): 에서 i 는 몇 번 되풀이될까요?", answer: "3",
    explain: "2, 4, 6 세 번이에요. 8은 끝 값이라 들어가지 않아요.",
  },
  'str-num': {
    title: '글자와 숫자: str(), int()',
    body: "화면(LCD)에는 글자만 쓸 수 있어서 숫자는 <code>str()</code>로 바꿔 이어 붙여요. 거꾸로 받은 글자 '120'을 계산하려면 <code>int()</code>로 바꿔요.",
    code: `n = 42
print('Count ' + str(n))     # Count 42
print('3' + '4')             # 34 (이어 붙이기)
print(int('3') + int('4'))   # 7`,
    q: "print(str(5) + '0') 의 출력은?", answer: "50",
    explain: "둘 다 글자라 '5'와 '0'을 이어 붙여 50이 돼요.",
  },
  'i2c-hex': {
    title: '16진수 주소: hex() 와 0x',
    body: "I2C 장치의 주소는 흔히 <b>16진수</b>로 적어요. <code>0x20</code>은 10진수로 32예요. <code>hex(32)</code>는 '0x20'을 돌려줘요.",
    code: `print(hex(32))      # 0x20
print(hex(39))      # 0x27
print(0x3F)         # 63`,
    q: "print(0x10) 의 출력은?", answer: "16",
    explain: "16진수 10은 16 × 1 + 0 = 16이에요.",
  },
  'pwm-duty': {
    title: 'PWM 듀티: 0~1023',
    body: "ESP32의 <code>duty()</code>는 0~1023으로 <b>켜져 있는 시간의 비율</b>을 정해요. 0은 늘 꺼짐, 1023은 늘 켜짐, 512는 절반이에요. 0~255로 생각한 값은 <code>int(v * 1023 / 255)</code>로 바꿔요.",
    code: `def to_duty(v):           # 0~255 → 0~1023
    return int(v * 1023 / 255)
print(to_duty(255))      # 1023
print(to_duty(0))        # 0`,
    q: "duty(512) 는 대략 몇 % 켜진 것일까요? (숫자만)", answer: "50",
    explain: "512는 1023의 거의 절반이라 약 50%예요.",
  },
  'neopixel': {
    title: '네오픽셀: np[i] = (R, G, B) 와 write()',
    body: "네오픽셀은 LED마다 번호가 있어요. <code>np[i] = (R, G, B)</code>로 색을 정하고 <code>np.write()</code>를 해야 <b>실제로</b> 바뀌어요. OpenCV와 달리 여기는 <b>R, G, B 순서</b>예요.",
    code: `np[0] = (255, 0, 0)     # 0번: 빨강
np[1] = (0, 0, 40)      # 1번: 어두운 파랑
np.write()              # 이 줄에서 불이 바뀐다`,
    q: "np[3] = (0, 255, 0) 다음 write() 를 하면 3번 LED는 무슨 색일까요?", answer: "초록|초록색|green",
    explain: "R, G, B 순서라 가운데 G가 255인 초록이에요.",
  },
  'int-div': {
    title: '몫: // 와 개수 계산',
    body: "<code>//</code>는 나눈 <b>몫</b>(소수점 버림)이에요. 0~100 값을 LED 개수로 바꿀 때 <code>level * NUM // 100</code>처럼 써서 정수를 얻어요.",
    code: `NUM = 12
print(50 * NUM // 100)   # 6
print(99 * NUM // 100)   # 11
print(7 // 2)            # 3`,
    q: "NUM = 12 일 때 print(70 * NUM // 100) 의 출력은?", answer: "8",
    explain: "70 × 12 = 840, 840 // 100 = 8이에요.",
  },
  'dict': {
    title: '이름표로 찾기: 딕셔너리 {}',
    body: "딕셔너리는 <b>이름표: 값</b> 짝을 모아 둬요. <code>NOTES['라']</code>처럼 이름표로 값을 꺼내요. 없는 이름표를 쓰면 오류가 나니 <code>in</code>으로 먼저 확인해요.",
    code: `NOTES = {'도': 262, '미': 330, '솔': 392}
print(NOTES['미'])         # 330
print('파' in NOTES)       # False`,
    q: "d = {'a': 3, 'b': 8} 일 때 print(d['b']) 의 출력은?", answer: "8",
    explain: "이름표 'b'에 붙은 값이 8이에요.",
  },
  'default-arg': {
    title: '기본값이 있는 재료: def f(a, b=10)',
    body: "함수의 재료에 <code>=값</code>을 붙이면 <b>부를 때 빼도</b> 그 값을 써요. <code>beep(2)</code>는 freq와 sec를 기본값으로, <code>beep(3, 440, 0.3)</code>은 모두 정해서 불러요.",
    code: `def beep(times, freq=880, sec=0.1):
    print(times, freq, sec)

beep(2)               # 2 880 0.1
beep(3, 440, 0.3)     # 3 440 0.3`,
    q: "def f(a, b=10): return a + b 일 때 print(f(5)) 의 출력은?", answer: "15",
    explain: "b를 빼고 불렀으니 기본값 10을 써서 5 + 10 = 15예요.",
  },
  'input-loop': {
    title: '명령 받기: input() 과 strip()',
    body: "<code>input()</code>은 키보드로 친 줄을 <b>글자</b>로 돌려줘요. 앞뒤의 빈칸·줄 바꿈은 <code>.strip()</code>으로 떼어 내고, 정한 글자(q)가 오면 <code>break</code>로 끝내요.",
    code: `while True:
    cmd = input('명령 > ').strip()
    if cmd == 'q':
        break
    print(cmd, '를 받았어요')`,
    q: "'  a \\n'.strip() 의 결과 글자는?", answer: "a",
    explain: "앞뒤의 빈칸과 줄 바꿈을 모두 떼어 'a'만 남아요.",
  },
  'encode': {
    title: '글자 ↔ 바이트: encode(), decode()',
    body: "선으로 오가는 것은 0과 1, 곧 <b>바이트</b>예요. 보낼 때 <code>encode()</code>로 글자를 바이트로, 받은 뒤 <code>decode()</code>로 다시 글자로 바꿔요. 글자 하나가 숫자 하나예요.",
    code: `data = 'Hi'.encode()
print(list(data))       # [72, 105]
print(data.decode())    # Hi`,
    q: "print(list('A'.encode())) 의 출력은? (예: [1])", answer: "[65]",
    explain: "글자 A의 번호는 65예요.",
  },
  'split': {
    title: '쉼표로 나누기: split(",") 과 len()',
    body: "<code>'POS,62,40'.split(',')</code>은 쉼표를 기준으로 나눠 리스트 <code>['POS', '62', '40']</code>을 만들어요. 나눈 조각은 아직 <b>글자</b>라서 <code>int()</code>로 바꿔요. <code>len()</code>으로 조각 수를 세어 약속한 형식인지 확인해요.",
    code: `parts = 'POS,62,40'.split(',')
print(len(parts))       # 3
x = int(parts[1])
print(x + 1)            # 63`,
    q: "'DATA,10,20,0,1'.split(',') 의 조각은 몇 개일까요?", answer: "5",
    explain: "DATA, 10, 20, 0, 1 다섯 조각이에요.",
  },
  'serial-uart': {
    title: '시리얼로 한 줄 주고받기',
    body: "보내는 쪽은 끝에 <b>줄 바꿈('\\n')</b>을 붙여 <code>write()</code>하고, 받는 쪽은 <code>readline()</code>으로 한 줄을 읽어 <code>decode().strip()</code>해요. 두 쪽의 빠르기(115200)가 같아야 해요.",
    code: `# 노트북
uart.write(('a' + '\\n').encode())
# 보드
if uart.any():
    data = uart.readline().decode().strip()   # 'a'`,
    q: "받는 쪽이 한 줄의 끝을 알 수 있게 보내는 쪽이 붙이는 글자는? (예: \\t)", answer: "\\n|줄바꿈",
    explain: "readline()은 줄 바꿈 글자 '\\n'까지를 한 줄로 읽어요.",
  },
  'smooth': {
    title: '조금씩 다가가기: cx + (tx - cx) * SMOOTH',
    body: "가야 할 곳(tx)으로 한 번에 뛰지 않고 <b>남은 거리의 일부</b>만큼만 움직이면 떨림이 줄어요. SMOOTH가 작을수록 부드럽지만 느려요.",
    code: `cx, tx = 0, 100
SMOOTH = 0.5
for _ in range(3):
    cx = cx + (tx - cx) * SMOOTH
    print(cx)        # 50.0, 75.0, 87.5`,
    q: "cx = 0, tx = 100, SMOOTH = 0.3 일 때 한 번 다가간 cx 는?", answer: "30.0|30",
    explain: "0 + (100 - 0) × 0.3 = 30이에요.",
  },
  'ticks': {
    title: '보드에서 시간 재기: ticks_ms(), ticks_diff()',
    body: "마이크로파이썬에서는 <code>ticks_ms()</code>로 지금 시각(밀리초)을 얻고, 두 시각의 차이는 <code>ticks_diff(나중, 먼저)</code>로 구해요. <code>sleep()</code>처럼 멈추지 않아 다른 일을 함께 할 수 있어요.",
    code: `from time import ticks_ms, ticks_diff
last = ticks_ms()
# ... 다른 일 ...
if ticks_diff(ticks_ms(), last) > 2000:
    print('2초 넘게 지났어요')`,
    q: "print(ticks_diff(5300, 5000)) 의 출력은?", answer: "300",
    explain: "5300 - 5000 = 300밀리초예요.",
  },
  'map-range': {
    title: '범위 옮기기: map(값, 0, 100, 처음, 끝)',
    body: "0~100 값을 서보모터 각도처럼 <b>다른 범위</b>로 옮겨요. 끝 값을 서로 바꿔 적으면 방향이 뒤집혀요.",
    code: `print(map(0, 0, 100, 30, 150))     # 30
print(map(50, 0, 100, 30, 150))    # 90
print(map(25, 0, 100, 150, 30))    # 120`,
    q: "map(75, 0, 100, 0, 180) 은 몇 도일까요?", answer: "135",
    explain: "75%의 자리라 180 × 0.75 = 135도예요.",
  },
  'pyautogui': {
    title: '컴퓨터 조작: pyautogui',
    body: "<code>pyautogui.size()</code>는 모니터의 가로·세로 픽셀 수, <code>moveTo(x, y)</code>는 커서 옮기기, <code>click()</code>·<code>doubleClick()</code>은 누르기, <code>screenshot('이름.png')</code>은 화면 저장이에요.",
    code: `import pyautogui
sw, sh = pyautogui.size()
pyautogui.moveTo(sw // 2, sh // 2)
pyautogui.click(button='right')`,
    q: "모니터가 1920 × 1080일 때 한가운데로 옮기려면 moveTo(?, ?) (예: 1,2)", answer: "960,540|(960,540)",
    explain: "1920 // 2 = 960, 1080 // 2 = 540이에요.",
  },
  'avg': {
    title: '평균으로 기준 잡기',
    body: "한 번 잰 값은 흔들려요. 여러 번(예: 30프레임) 더한 뒤 <b>횟수로 나누면</b> 믿을 만한 기준점이 돼요.",
    code: `values = [100, 104, 98, 102]
total = 0
for v in values:
    total += v
print(total // len(values))     # 101`,
    q: "10, 20, 30, 40 네 값의 평균은?", answer: "25|25.0",
    explain: "합이 100이고 4로 나누면 25예요.",
  },
}

export const PAGE_SYNTAX = {
  d04p1: ['loop-cam', 'waitkey'],
  d05p1: ['tuple-color', 'coord', 'unpack'],
  d05p2: ['ratio-pixel', 'if-none', 'list-index'],
  d06p1: ['if-none', 'waitkey', 'bool-ops'],
  d06p2: ['def-return', 'bool-ops', 'clamp'],
  d07p1: ['hypot', 'scale', 'clamp'],
  d08p1: ['list-index', 'for-list', 'ratio-pixel'],
  d08p2: ['abs-ratio', 'edge', 'counter'],
  d09p1: ['def-return', 'edge', 'counter'],
  d10p1: ['tuple-color', 'coord', 'def-return'],
  d11p1: ['bool-ops', 'list-index'],
  d12p1: ['abs-ratio', 'fstring'],
  d12p2: ['counter', 'time-gap'],
  d13p1: ['try-except', 'in-str'],
  d15p2: ['mp-pin', 'for-range'],
  d16p1: ['i2c-hex', 'str-num'],
  d17p1: ['coord', 'scale', 'for-range'],
  d18p1: ['pwm-duty', 'def-return', 'for-range'],
  d19p1: ['neopixel', 'int-div', 'for-range'],
  d20p1: ['dict', 'default-arg', 'pwm-duty'],
  d21p1: ['clamp', 'input-loop', 'def-return'],
  d22p1: ['for-range', 'default-arg'],
  d22p2: ['input-loop', 'clamp'],
  d24p1: ['encode', 'split', 'str-num'],
  d25p1: ['serial-uart', 'encode', 'input-loop'],
  d25p2: ['edge', 'serial-uart', 'try-except'],
  d26p1: ['dict', 'in-str', 'input-loop'],
  d26p2: ['time-gap', 'split', 'try-except'],
  d27p1: ['pyautogui', 'smooth', 'edge'],
  d29p1: ['list-index', 'for-list'],
  d30p1: ['avg', 'scale', 'clamp'],
  d30p2: ['smooth', 'def-return', 'abs-ratio'],
  d31p1: ['def-return', 'time-gap', 'edge'],
  d34p1: ['split', 'time-gap', 'try-except'],
  d35p1: ['map-range', 'split'],
  d35p2: ['ticks', 'abs-ratio', 'map-range'],
  d36p1: ['ticks', 'def-return', 'pwm-duty'],
};

export const CHALLENGE = {
  d04p1: {
    title: '내 카메라 창 꾸미기',
    task: "실습 2의 코드를 고쳐요. ① <b>q</b>뿐 아니라 <b>Esc</b> 키(번호 27)로도 끝나게 하고 ② 읽은 프레임 수를 세어, 끝날 때 <code>'읽은 장 수: 312'</code>처럼 출력해요. 10초 동안 켜 두었다면 1초에 몇 장쯤 읽은 것인지도 적어요.",
    check: "waitKey 값을 or 로 두 번 비교(또는 key 변수), 되풀이 안의 카운터, 초당 장 수 어림",
  },
  d05p1: {
    title: '네 가지로 뒤집은 화면',
    task: "<code>cv2.flip()</code>의 숫자 1, 0, -1을 모두 써서 <b>원본과 뒤집은 영상 세 개</b>를 창 네 개로 보여 주고, 각 창의 왼쪽 위에 <code>putText</code>로 flip 숫자를 써요. 거울 앞에 선 것과 같은 것은 어느 창인지 적어요.",
    check: "flip 1/0/-1 의 뜻, putText 좌표와 색 (B,G,R), 거울 = 좌우(1)",
  },
  d05p2: {
    title: '손가락 끝 다섯 개',
    task: "엄지·검지·중지·약지·새끼의 끝(4, 8, 12, 16, 20)에 <b>서로 다른 색</b>의 원을 그리고 번호를 써요. 번호와 색은 리스트 두 개에 담고 <code>for</code>로 한 번에 그려요.",
    starter: "TIPS = [4, 8, 12, 16, 20]\nCOLORS = [(0, 0, 255), (0, 255, 0), (255, 0, 0), (0, 255, 255), (255, 0, 255)]",
    check: "리스트 두 개를 같은 번호로 함께 쓰기(range(5) 또는 zip), 비율 → 픽셀 변환",
  },
  d06p1: {
    title: '지우개 모드',
    task: "<b>e</b> 키로 지우개를 켜고 꺼요. 지우개가 켜져 있으면 검지 끝이 지나간 자리에 <b>검은색 굵은 선</b>(굵기 30)을 그림판에 그려 지워요. 지금 모드(PEN / ERASER)를 화면 위에 보여 줘요.",
    check: "상태 변수(not 으로 바꾸기), 지우개일 때 색·굵기만 바꾸는 구조, 모드 표시",
  },
  d06p2: {
    title: '손 모양으로 색 고르기',
    task: "검지·중지·약지 <b>세 손가락을 편 순간</b>마다 색이 초록 → 빨강 → 파랑 차례로 바뀌게 해요. 펴고 있는 동안 계속 바뀌지 않도록 앞 프레임의 상태를 기억해요.",
    check: "is_up 세 번 and, '바뀐 순간' 감지(전 상태 변수), 색 리스트와 % 로 차례 돌기",
  },
  d07p1: {
    title: '세로 볼륨 막대와 내 기준값',
    task: "level(0~100)을 화면 오른쪽에 <b>세로 막대</b>로 보여 주고, 70 이상이면 막대를 빨강으로 바꿔요. 내 손으로 잰 <code>D_MIN</code>, <code>D_MAX</code> 값과 그렇게 정한 까닭(몇 번 재었는지 포함)을 적어요.",
    check: "세로 막대 좌표(y는 아래로 커짐), 조건에 따른 색, 잰 값과 근거",
  },
  d08p1: {
    title: '내 얼굴 지도',
    task: "실습 2의 방법으로 <b>눈썹, 입꼬리, 턱 끝</b> 등 내가 고른 곳 세 군데의 랜드마크 번호를 찾아 표로 적고, 화면에 그 점과 이름(영어 약자)을 함께 보여 줘요. 어떻게 번호를 찾았는지도 적어요.",
    check: "번호 찾는 과정(하나씩 바꿔 보기), for 로 여러 점 표시, 이름 표시",
  },
  d08p2: {
    title: '끄덕임 세기',
    task: "좌우 대신 <b>위아래</b>로 판단해요. 콧등(6)과 코끝(1)의 세로 차이를 두 눈 사이 거리로 나눈 비율로 UP / DOWN / CENTER를 정하고, <b>끄덕인 횟수</b>(DOWN이 된 순간)를 세어 보여 줘요. 기준값을 어떻게 정했는지 적어요.",
    check: "비율 계산(거리와 무관), 기준값 근거, 바뀐 순간만 세기",
  },
  d09p1: {
    title: '졸음 점수',
    task: "프로그램을 켠 뒤 <b>60초 동안</b> 하품 수를 세어, 끝나면 0회 '맑음', 1~2회 '조금 졸림', 3회 이상 '쉬어요'를 화면에 보여 줘요. <code>time.time()</code>으로 시간을 재요.",
    check: "시작 시각 기억, 경과 시간 비교, 구간 판단(if/elif)",
  },
  d10p1: {
    title: '고양이 수염 필터',
    task: "코끝(1)을 기준으로 양쪽에 수염을 <b>세 가닥씩</b> 그려요. 수염 길이는 얼굴 너비(face_w)에 맞춰 바뀌어, 카메라에 가까이 가거나 멀어져도 어울리게 해요.",
    check: "기준점 + 상대 좌표, 길이를 face_w 비율로, 대칭(좌우 부호)",
  },
  d11p1: {
    title: 'T자 자세 알아채기',
    task: "두 팔을 옆으로 쭉 편 <b>T자 자세</b>를 알아채 'T POSE'를 띄워요. 손목(15, 16)과 어깨(11, 12)의 높이가 비슷하고, 두 손목 사이가 어깨너비보다 훨씬 넓을 때로 정해요. 쓴 기준값 두 개와 까닭을 적어요.",
    check: "두 조건 and, 높이 차이를 비율로, 기준값 근거",
  },
  d12p1: {
    title: '고개 기울기도 함께',
    task: "두 귀(7, 8)의 높이 차이로 <b>고개 기울기</b>도 재어, 어깨 기울기와 함께 화면에 보여 줘요. 둘 가운데 하나라도 기준을 넘으면 TILTED로 해요. 고개만 기울이는 경우를 직접 시험한 결과를 적어요.",
    check: "같은 계산을 다른 점에 적용(함수로 묶으면 더 좋음), or 판단, 시험 기록",
  },
  d12p2: {
    title: '쉬는 시간 알리미',
    task: "바른 자세가 <b>이어진 시간</b>을 재어 20초(시험용)가 넘으면 'STRETCH!'를 띄우고 소리를 <b>한 번만</b> 내요. 자세가 흐트러지면 시간을 처음부터 다시 재요.",
    check: "시작 시각 기억과 되돌리기, 한 번만 알리기(상태 변수), 소리 간격",
  },
  d13p1: {
    title: '말로 하는 계산기',
    task: "'3 더하기 5', '9 빼기 4'처럼 말하면 답을 출력해요. 들은 글을 <code>split()</code>으로 나누고, 숫자를 못 알아들으면 <code>try/except</code>로 '다시 말해 줘요'를 출력해요.",
    check: "split 으로 세 조각, int 변환과 예외 처리, in 으로 연산 고르기",
  },
  d15p2: {
    title: '모스 부호로 이름 보내기',
    task: "내 이름 영문 이니셜 두 글자를 <b>모스 부호</b>로 깜박여요. 점은 0.2초, 선은 0.6초, 글자 사이는 1초 쉬어요. 모스 부호는 딕셔너리에 담아요.",
    starter: "MORSE = {'K': '-.-', 'S': '...'}   # 내 이니셜로 고쳐요",
    check: "딕셔너리, 글자 하나씩 for, 점/선에 따라 sleep 길이",
  },
  d16p1: {
    title: 'LCD 타이머',
    task: "LCD 첫째 줄에 'TIMER', 둘째 줄에 10부터 0까지 1초마다 줄어드는 숫자를 보여 주고, 0이 되면 'TIME UP!'을 띄워요. 10에서 9로 바뀔 때 앞자리 글자가 남지 않게 해요.",
    check: "range 거꾸로, str 변환, 뒤에 빈칸 붙여 꼬리 지우기",
  },
  d17p1: {
    title: 'OLED 튀는 공',
    task: "4×4 픽셀 공이 OLED 안을 움직이다가 <b>벽에 닿으면 튕기게</b> 해요. 공의 위치(x, y)와 움직이는 방향(dx, dy)을 변수로 두어요.",
    starter: "x, y = 10, 10\ndx, dy = 2, 1",
    check: "가장자리 비교(0, 124 / 0, 60), 방향 부호 바꾸기, fill(0) → 그리기 → show 순서",
  },
  d18p1: {
    title: '숨 쉬는 무지개',
    task: "빨강 → 초록 → 파랑 차례로 하나씩 <b>천천히 밝아졌다가 어두워지게</b> 해요. 한 색을 숨 쉬게 하는 함수 <code>breathe(색)</code>을 만들어 세 번 불러요.",
    check: "함수 재료로 색 정하기, for 로 밝기 올리고 내리기, duty 범위",
  },
  d19p1: {
    title: '12초 타이머 링',
    task: "LED 12개를 모두 켠 뒤 <b>1초마다 하나씩</b> 꺼지는 타이머를 만들어요. 남은 LED가 3개 이하가 되면 남은 불을 빨강으로 바꿔요.",
    check: "남은 개수 변수, show_count 재사용, 조건에 따른 색",
  },
  d20p1: {
    title: '우리 학교 종소리',
    task: "짧은 곡(학교 종, 생일 축하 노래 앞부분 등)을 <code>(음 이름, 박자)</code> 짝의 리스트로 적고, 딕셔너리 NOTES로 주파수를 찾아 연주해요. 박자 1은 0.4초로 해요.",
    starter: "SONG = [('솔', 1), ('솔', 1), ('라', 1), ('라', 1), ('솔', 1), ('솔', 1), ('미', 2)]",
    check: "튜플 리스트를 for 로 풀기(name, beat), NOTES 찾기, 박자 × 시간",
  },
  d21p1: {
    title: '자연풍 모드',
    task: "입력이 'n'이면 빠르기가 <b>40 → 100 → 40</b>으로 천천히 오르내리는 자연풍을 세 번 되풀이해요. 실습 3에서 찾은 '돌기 시작하는 값'보다 낮게 내려가지 않게 해요.",
    check: "for 로 오르내리기, 최소값 반영(max), 명령 구분",
  },
  d22p1: {
    title: '시계 바늘 서보',
    task: "서보모터가 0도에서 시작해 <b>1초마다 15도씩</b> 움직이고, 180도에 닿으면 0도로 돌아가 다시 시작하게 해요. 몇 초에 한 바퀴(0→180)를 도는지 적어요.",
    check: "range(0, 181, 15), sleep 간격, 걸린 시간 계산(12초 + α)",
  },
  d22p2: {
    title: '자동 훑기(스캔)',
    task: "명령 <b>r</b>을 넣으면 pan이 정한 범위(PAN_MIN~PAN_MAX) 안에서 왼쪽 끝 → 오른쪽 끝으로 천천히 한 번 훑고 가운데로 돌아오게 해요. 범위 밖으로는 절대 가지 않아요.",
    check: "범위 변수 재사용, 천천히 움직이기(for + sleep), 끝난 뒤 상태 변수도 90으로",
  },
  d24p1: {
    title: '내 데이터 형식 설계',
    task: "손 인식 결과를 보낼 형식 <code>'HAND,손가락수,x,y'</code>를 만들고, 받는 쪽처럼 나눠 숫자로 되돌리는 코드를 써요. 잘못된 글자 두 가지(조각 수가 다름, 숫자가 아님)를 넣어 보고 어떻게 걸러 내는지 보여 줘요.",
    starter: "msg = 'HAND,3,62,40'",
    check: "split 과 len 검사, 머리말 확인, try/except ValueError",
  },
  d25p1: {
    title: '명령 늘리기',
    task: "보드가 받는 명령에 <b>r, g, b</b>(그 색으로 모두 켜기)와 <b>숫자 0~12</b>(앞에서부터 그 개수만 켜기)를 더해요. 약속하지 않은 글자가 오면 보드가 '?'를 출력해요.",
    check: "elif 늘리기, 숫자 명령은 int 변환과 범위 확인, 알 수 없는 명령 처리",
  },
  d25p2: {
    title: '손가락 수로 색 바꾸기',
    task: "편 손가락 수가 1이면 빨강, 2면 초록, 3이면 파랑, 그 밖은 끄기로 보드에 보내요. 손가락 수가 <b>바뀐 순간에만</b> 보내고, 보드는 받은 명령을 처리 못 하면 멈추지 않고 넘어가요.",
    check: "바뀐 순간 전송, 노트북·보드 사이 약속(글자 정의), 보드 쪽 예외 처리",
  },
  d26p1: {
    title: '밝기 단계 명령',
    task: "블루투스 명령 <b>+</b>와 <b>-</b>로 밝기를 0~5단계로 올리고 내려요. 단계는 범위를 벗어나지 않고, 보드는 바뀔 때마다 지금 단계를 출력해요. 시리얼(유선)과 비교해 쓰기 편했던 점·불편했던 점을 한 가지씩 적어요.",
    check: "단계 변수와 범위 제한, 밝기 계산(단계 × 간격), 비교 글",
  },
  d26p2: {
    title: '두 손가락 거리 보내기',
    task: "엄지-검지 거리를 0~100으로 바꿔 <code>'DIST,값'</code>으로 보내고, 보드는 그 값만큼 네오픽셀 개수를 켜요. 보내는 간격을 0.05초와 0.3초로 바꿔 보고 차이를 적어요.",
    check: "거리 → 0~100(범위 제한), 형식 확인 후 처리, 간격 비교 관찰",
  },
  d27p1: {
    title: '손끝 스크롤',
    task: "검지 끝이 카메라 화면 <b>위쪽 20%</b>에 있으면 위로, <b>아래쪽 20%</b>에 있으면 아래로 <code>pyautogui.scroll()</code>하고, 가운데에서는 멈춰요. 너무 빨리 넘어가지 않게 간격을 두어요.",
    check: "비율로 구역 나누기, scroll 부호, 시간 간격",
  },
  d29p1: {
    title: '쓰는 사람에게 묻기',
    task: "얼굴 마우스를 쓸 사람 한 명을 구체적으로 정하고(예: 팔을 다쳐 깁스한 친구), 그 사람에게 물을 <b>질문 다섯 개</b>를 써요. 질문마다 그 답이 내 설계의 무엇(기준값, 움직임 범위, 클릭 방법 등)을 바꿀 수 있는지 적어요.",
    check: "사용자 구체성, 질문과 설계 요소의 연결",
  },
  d30p1: {
    title: '감도 세 단계',
    task: "키 <b>1, 2, 3</b>으로 RANGE_X·RANGE_Y를 세 단계(예: 90/45, 60/30, 40/20)로 바꾸고, 지금 단계를 화면에 보여 줘요. 내게 가장 맞는 단계와 까닭을 적어요.",
    check: "값 묶음(리스트·딕셔너리), 키 처리, 근거 있는 선택",
  },
  d30p2: {
    title: '떨림을 숫자로',
    task: "얼굴을 가만히 둔 채 5초 동안 <b>커서가 움직인 거리의 합</b>을 재요. SMOOTH·STILL을 (1.0, 0), (0.3, 0), (0.3, 8) 세 가지로 바꿔 재고 표로 정리한 뒤, 어떤 값을 고를지 까닭과 함께 적어요.",
    check: "프레임마다 이동 거리 더하기(hypot), 시간 재기, 표와 판단",
  },
  d31p1: {
    title: '클릭 잠시 멈춤',
    task: "두 눈을 <b>1.5초 넘게</b> 감으면 '클릭 멈춤'이 켜지고, 다시 그렇게 하면 꺼지게 해요. 멈춤 동안은 더블·오른쪽 클릭이 일어나지 않아요. 이 기능이 누구에게, 언제 필요한지 적어요.",
    check: "길게 감기 시간 비교, 상태 토글(한 번만), 클릭 조건에 not paused",
  },
  d34p1: {
    title: '클릭 통계 화면',
    task: "보드에서 더블 클릭과 오른쪽 클릭을 <b>따로</b> 세어 LCD 둘째 줄에 'D:3 R:1'처럼 보여 줘요. 형식이 잘못된 데이터가 오면 몇 번 왔는지도 세어 시리얼에 출력해요.",
    check: "카운터 두 개, 형식 검사와 오류 카운터, LCD 꼬리 지우기",
  },
  d35p1: {
    title: '방향 뒤집기 스위치',
    task: "보드 코드 맨 위의 <code>REVERSE_X = True</code> 한 줄만 바꾸면 좌우 방향이 뒤집히게 해요(map의 끝 값 바꾸기). 받침대를 반대로 달았을 때 왜 이런 스위치가 편한지 적어요.",
    check: "조건에 따라 map 인자 바꾸기, 설정 변수로 빼기",
  },
  d35p2: {
    title: '끊김 기록',
    task: "신호가 <b>끊긴 횟수</b>와 <b>가장 길게 끊겼던 시간</b>(밀리초)을 세어, LCD에 'LOST 2 MAX 3400'처럼 보여 줘요. 일부러 노트북 프로그램을 껐다 켜며 시험해요.",
    check: "끊긴 순간과 이어진 순간 감지, ticks_diff 로 길이, 최댓값 갱신",
  },
  d36p1: {
    title: '알림 방식 고르기',
    task: "블루투스 명령 <b>M</b>으로 알림 방식을 '빛+소리' ↔ '빛만'으로 바꾸게 해요. 지금 방식은 LCD에 잠깐 보여 줘요. '빛만'이 필요한 사람과 상황을 한 가지 적어요.",
    check: "모드 상태 변수, tone 호출 조건, 사용자 관점 설명",
  },
};

// ② 심화 도전마다 CH_HELP[쪽] = { hints: [단계별 힌트 1~3개], example: 예시(HTML) } — 학생이 눌러야 보인다. (2026-12-28, 데이터 과학과 같은 틀)
// 힌트는 그 차시까지 실습에서 쓴 이름과 함수만 쓴다. 예시는 꼴만 보여 주고 답을 그대로 주지 않는다.
export const CH_HELP = {
  d04p1: {
    hints: [
      `<code>key = cv2.waitKey(1)</code>로 눌린 키를 변수에 한 번만 받아 두고, <code>if key == ord('q') or key == 27:</code>로 두 번 견줘요.`,
      `되풀이 앞에 <code>count = 0</code>, 프레임을 읽을 때마다 <code>count = count + 1</code>. 되풀이가 끝난 뒤 <code>print('읽은 장 수:', count)</code>`,
      `1초에 몇 장인지는 장 수 ÷ 켜 둔 초예요.`,
    ],
    example: `<p>5초 켜 두고 Esc → "읽은 장 수: 148" → 148 ÷ 5 ≈ 30장/초</p>`,
  },
  d05p1: {
    hints: [
      `<code>cv2.flip(frame, 1)</code>, <code>cv2.flip(frame, 0)</code>, <code>cv2.flip(frame, -1)</code>을 각각 다른 변수에 받아요.`,
      `창마다 이름을 다르게 해서 <code>cv2.imshow('flip 1', a)</code>처럼 네 번 보여 줘요.`,
      `<code>cv2.putText(a, '1', (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)</code> — 색은 (파랑, 초록, 빨강) 차례예요.`,
    ],
    example: `<p>창 4개: 원본 / flip 1(좌우) / flip 0(위아래) / flip -1(둘 다)<br>거울과 같은 창: ○ — 오른손을 들면 화면에서도 오른쪽에 보이는 창</p>`,
  },
  d05p2: {
    hints: [
      `<code>for i in range(5):</code>로 돌면 <code>TIPS[i]</code>와 <code>COLORS[i]</code>가 같은 손가락끼리 짝이 돼요.`,
      `랜드마크 값은 0~1 비율이에요. <code>x = int(lm[TIPS[i]].x * w)</code>, <code>y = int(lm[TIPS[i]].y * h)</code>로 픽셀로 바꿔요.`,
      `<code>cv2.circle(frame, (x, y), 10, COLORS[i], -1)</code>로 원을, <code>putText</code>로 번호를 그 옆에 써요.`,
    ],
    example: `<p>i = 1일 때: TIPS[1] = 8(검지 끝), COLORS[1] = (0, 255, 0) → 검지 끝에 초록 원과 "8"</p>`,
  },
  d06p1: {
    hints: [
      `되풀이 앞에 <code>eraser = False</code>. <code>if key == ord('e'): eraser = not eraser</code>로 켜고 꺼요.`,
      `선을 그리는 줄은 하나로 두고, 색과 굵기만 바꿔요: 지우개면 <code>(0, 0, 0)</code>과 30, 아니면 원래 색과 굵기.`,
      `모드 글자는 <code>'ERASER' if eraser else 'PEN'</code>으로 골라 putText로 써요.`,
    ],
    example: `<p>e 누름 → 왼쪽 위에 ERASER, 검지가 지나간 자리가 굵게 지워짐 → e 다시 → PEN</p>`,
  },
  d06p2: {
    hints: [
      `세 손가락이 펴졌는지: <code>three = is_up(lm, 8) and is_up(lm, 12) and is_up(lm, 16)</code>`,
      `"편 순간"은 이번 프레임에는 참이고 지난 프레임에는 거짓일 때예요. 되풀이 앞에 <code>prev = False</code>, 판단 뒤에 <code>prev = three</code>.`,
      `색은 리스트에 담고 순간마다 번호를 1 늘려 <code>% 3</code>으로 0, 1, 2를 돌아요.`,
    ],
    example: `<p><code>colors = [(0, 255, 0), (0, 0, 255), (255, 0, 0)]</code><br>편 순간 3번 → 번호 1 → 2 → 0 → 초록 다음 빨강, 파랑, 다시 초록</p>`,
  },
  d07p1: {
    hints: [
      `화면 y는 아래로 갈수록 커져요. 막대 바닥을 <code>h - 50</code>, 꼭대기를 <code>h - 50 - level * 3</code>처럼 level이 클수록 위로 올라가게 정해요.`,
      `<code>cv2.rectangle(frame, (w - 60, 꼭대기), (w - 30, 바닥), color, -1)</code>로 꽉 찬 막대를 그려요.`,
      `<code>color = (0, 0, 255) if level &gt;= 70 else (0, 255, 0)</code>. D_MIN·D_MAX는 손을 오므리고 벌려 거리를 여러 번 재어 정해요.`,
    ],
    example: `<p>잰 값 예: 오므림 28, 31, 29 / 벌림 195, 210, 202 (각 3번) → D_MIN 30, D_MAX 200으로 정함</p>`,
  },
  d08p1: {
    hints: [
      `실습 2처럼 번호 하나만 점을 찍어 보고, 원하는 곳에 올 때까지 번호를 바꿔 가며 찾아요. 찾은 번호는 바로 표에 적어요.`,
      `찾은 번호와 이름을 두 리스트(또는 딕셔너리)에 담아요: <code>IDS = [○, ○, ○]</code>, <code>NAMES = ['BR', 'ML', 'CH']</code>`,
      `<code>for i in range(3):</code>로 점과 이름을 함께 그려요.`,
    ],
    example: `<table><tr><th>곳</th><th>번호</th><th>약자</th></tr><tr><td>왼쪽 눈썹</td><td>○</td><td>BR</td></tr><tr><td>입꼬리</td><td>○</td><td>ML</td></tr><tr><td>턱 끝</td><td>○</td><td>CH</td></tr></table>`,
  },
  d08p2: {
    hints: [
      `실습 2의 좌우 판단을 세로로 바꿔요: 콧등(6)과 코끝(1)의 <code>y</code> 차이를 두 눈 사이 거리로 나누면 카메라와의 거리에 상관없는 비율이 돼요.`,
      `정면을 볼 때의 비율을 여러 번 출력해 보고, 고개를 숙일 때와 들 때 값이 어떻게 바뀌는지 보며 기준값을 정해요.`,
      `횟수는 실습의 <code>direction != prev_direction</code>처럼 DOWN이 된 순간에만 1 늘려요.`,
    ],
    example: `<p>잰 값 예: 정면 0.42 안팎, 숙임 0.60 넘음, 듦 0.25 아래 → DOWN 기준 0.55, UP 기준 0.30<br>화면: DOWN / 끄덕임 3</p>`,
  },
  d09p1: {
    hints: [
      `되풀이 앞에 <code>start = time.time()</code>을 적어 시작 시각을 기억해요.`,
      `프레임마다 <code>time.time() - start</code>가 지난 초예요. 60보다 작을 동안만 하품을 세요.`,
      `60초가 지나면 횟수로 if/elif/else를 나눠 결과를 써요. putText는 한글을 못 쓰니 CLEAR, SLEEPY, REST처럼 영어 낱말로 써도 돼요.`,
    ],
    example: `<p>화면 예: 남은 시간 23초 / 하품 1 → 60초 뒤 "조금 졸림"</p>`,
  },
  d10p1: {
    hints: [
      `코끝(1)을 픽셀로 바꾼 <code>(nx, ny)</code>를 기준점으로 삼아요.`,
      `수염 길이를 <code>L = int(face_w * 0.4)</code>처럼 얼굴 너비의 비율로 정하면 가까이 가도 어울려요.`,
      `오른쪽 수염 끝은 <code>nx + L</code>, 왼쪽은 <code>nx - L</code>. 세 가닥은 끝의 y를 조금씩(−, 0, +) 다르게 해요.`,
    ],
    example: `<p><code>cv2.line(frame, (nx + 10, ny), (nx + L, ny - 10), (255, 255, 255), 2)</code> — 위쪽 한 가닥. 같은 꼴로 가운데, 아래, 그리고 부호만 바꿔 왼쪽 세 가닥.</p>`,
  },
  d11p1: {
    hints: [
      `어깨너비는 <code>abs(어깨11 x − 어깨12 x)</code>. 높이 차이(손목 y − 어깨 y)를 이 너비로 나누면 거리에 상관없는 비율이 돼요.`,
      `조건 ①: 두 손목의 높이 차이 비율이 모두 작다. 조건 ②: 손목 사이 거리가 어깨너비의 몇 배 이상. 둘을 <code>and</code>로 이어요.`,
      `직접 T자 자세와 팔을 내린 자세에서 값을 출력해 보고 기준값을 정해요.`,
    ],
    example: `<p>잰 값 예: T자일 때 높이 비율 0.05~0.15, 손목 거리 2.8배 / 팔 내림 0.9, 1.1배 → 기준: 높이 0.25 미만, 거리 2배 이상</p>`,
  },
  d12p1: {
    hints: [
      `어깨 기울기 계산을 귀(7, 8)에도 그대로 써요. 같은 계산이 두 번이니 <code>def tilt_of(a, b):</code>로 묶으면 편해요.`,
      `<code>bad = 어깨기울기 &gt;= TILT_MAX or 고개기울기 &gt;= HEAD_MAX</code>`,
      `어깨는 그대로 두고 고개만 기울여 보며 두 값이 어떻게 달라지는지 적어요.`,
    ],
    example: `<p>화면 예: SHOULDER 0.03 / HEAD 0.21 → TILTED<br>시험 기록: 고개만 기울였더니 어깨 값은 그대로, 고개 값만 0.2 넘게 커짐</p>`,
  },
  d12p2: {
    hints: [
      `바른 자세가 시작된 시각을 <code>good_start</code>에 기억해요. 자세가 흐트러지면 <code>good_start = time.time()</code>으로 다시 맞춰요.`,
      `<code>time.time() - good_start &gt; 20</code>이면 STRETCH!를 띄워요.`,
      `소리는 한 번만: <code>alerted = False</code>를 두고 알릴 때 True로, 자세가 흐트러져 다시 잴 때 False로 돌려요.`,
    ],
    example: `<p>0초 바른 자세 시작 → 20초 STRETCH! + 소리 1번 → 그대로 있어도 소리 없음 → 자세 흐트러짐 → 다시 0초부터</p>`,
  },
  d13p1: {
    hints: [
      `<code>parts = text.split()</code>이면 '3 더하기 5'가 ['3', '더하기', '5']가 돼요.`,
      `<code>a = int(parts[0])</code>, <code>b = int(parts[2])</code>를 <code>try:</code> 안에 넣고, <code>except:</code>에서 '다시 말해 줘요'를 출력해요.`,
      `연산은 <code>if '더하기' in text:</code>, <code>elif '빼기' in text:</code>로 골라요.`,
    ],
    example: `<p>"7 빼기 2" → 5<br>"칠 빼기 이" → int('칠')에서 오류 → 다시 말해 줘요</p>`,
  },
  d15p2: {
    hints: [
      `<code>for ch in 'KS':</code>로 이니셜 글자를 하나씩, 그 안에서 <code>for s in MORSE[ch]:</code>로 점·선을 하나씩 꺼내요.`,
      `<code>if s == '.':</code>이면 켜고 0.2초, 아니면 0.6초 쉰 뒤 끄고 잠깐(0.2초) 쉬어요.`,
      `글자 하나가 끝나면 1초 쉬어요. 바깥 for 안, 안쪽 for 뒤에 둬요.`,
    ],
    example: `<p>'K' = '-.-' → 켬 0.6 / 끔 0.2 / 켬 0.2 / 끔 0.2 / 켬 0.6 / 끔 0.2 → 1초 쉼 → 다음 글자</p>`,
  },
  d16p1: {
    hints: [
      `거꾸로 세기: <code>for n in range(10, -1, -1):</code> — 10, 9, …, 0`,
      `<code>lcd.setcursor(0, 1)</code>로 둘째 줄 맨 앞에 가서 <code>lcd.putstr(str(n) + ' ')</code>. 뒤에 빈칸을 붙이면 10의 0이 남지 않아요.`,
      `되풀이가 끝나면 <code>lcd.clear()</code> 뒤 TIME UP!을 써요.`,
    ],
    example: `<p>빈칸이 없으면 10 → 9가 "90"으로 보여요(앞 글자 꼬리). 빈칸을 붙이면 "9 "</p>`,
  },
  d17p1: {
    hints: [
      `한 바퀴마다 <code>x = x + dx</code>, <code>y = y + dy</code>로 움직여요.`,
      `벽에 닿으면 방향의 부호만 바꿔요: <code>if x &lt;= 0 or x &gt;= 124: dx = -dx</code> (공이 4픽셀이라 128 − 4). y는 0과 60.`,
      `그리는 차례: <code>oled.fill(0)</code> → <code>oled.fill_rect(x, y, 4, 4, 1)</code> → <code>oled.show()</code> → 잠깐 sleep`,
    ],
    example: `<p>x가 122, dx 2 → 124에 닿음 → dx = -2 → 122, 120, … 왼쪽으로 돌아감</p>`,
  },
  d18p1: {
    hints: [
      `<code>def breathe(color):</code> — color는 'r', 'g', 'b' 같은 글자로 받아요.`,
      `밝기를 0→255로 올리는 for, 255→0으로 내리는 for를 하나씩. 예: <code>for v in range(0, 256, 5):</code>`,
      `색에 따라 <code>rgb(v, 0, 0)</code>, <code>rgb(0, v, 0)</code>, <code>rgb(0, 0, v)</code>를 골라 불러요. 그다음 breathe('r'), breathe('g'), breathe('b').`,
    ],
    example: `<p>breathe('g') → 초록이 1초쯤 걸려 밝아졌다가 어두워짐 → 다음 색</p>`,
  },
  d19p1: {
    hints: [
      `<code>for left in range(12, -1, -1):</code> — 남은 개수가 12, 11, …, 0`,
      `실습의 <code>show_count(left, color)</code>를 다시 써요. 1초마다 한 번.`,
      `색은 <code>(255, 0, 0) if left &lt;= 3 else (0, 255, 0)</code>처럼 남은 개수로 골라요.`,
    ],
    example: `<p>12개 초록 → 1초마다 하나씩 꺼짐 → 남은 3개부터 빨강 → 0개</p>`,
  },
  d20p1: {
    hints: [
      `<code>for name, beat in SONG:</code>으로 돌면 짝이 두 변수로 풀려요.`,
      `<code>tone(NOTES[name], beat * 0.4)</code> — NOTES에서 주파수를 찾고, 박자 × 0.4초만큼 내요.`,
      `음 사이에 아주 짧게(0.05초) 쉬면 같은 음이 이어질 때 구분돼요.`,
    ],
    example: `<p>('미', 2) → 330Hz를 0.8초<br>NOTES에 없는 음 이름을 쓰면 오류가 나니 NOTES의 이름과 똑같이 써요.</p>`,
  },
  d21p1: {
    hints: [
      `입력이 'n'이면 자연풍, 숫자면 실습처럼. <code>if text == 'n':</code>을 숫자 처리보다 먼저 둬요.`,
      `오르기 <code>for s in range(40, 101, 5):</code>, 내리기 <code>for s in range(100, 39, -5):</code>, 사이에 sleep. 이 둘을 <code>for i in range(3):</code>으로 세 번.`,
      `내가 찾은 돌기 시작하는 값보다 낮아지지 않게 <code>fan.rotate('cw', speed=max(MIN_SPEED, s))</code>처럼 보내요.`,
    ],
    example: `<p>돌기 시작하는 값이 45였다면 MIN_SPEED = 45 → 40 대신 45부터 오르내림</p>`,
  },
  d22p1: {
    hints: [
      `<code>for angle in range(0, 181, 15):</code> — 0, 15, …, 180`,
      `각도마다 <code>servo.rotate(angle)</code>로 돌리고 1초 쉬어요.`,
      `이것을 <code>while True:</code> 안에 두면 180 다음에 다시 0부터 시작해요. 0→180이 몇 칸(몇 초)인지 세어 봐요.`,
    ],
    example: `<p>15도씩이면 0에서 180까지 ○칸 → ○초, 180에서 0으로 돌아가는 시간도 조금 더해짐</p>`,
  },
  d22p2: {
    hints: [
      `<code>elif cmd == 'r':</code>를 더해요.`,
      `실습의 <code>PAN_MIN</code>, <code>PAN_MAX</code>를 그대로 써서 <code>for a in range(PAN_MIN, PAN_MAX + 1, 2):</code>로 천천히(짧은 sleep) 움직여요.`,
      `끝나면 90도로 돌리고 <code>pan_angle = 90</code>도 맞춰요. 그래야 다음 a/d 명령이 90에서 시작해요.`,
    ],
    example: `<p>r → 20도로 이동 → 2도씩 160도까지 → 90도로 돌아옴 → a를 누르면 80도</p>`,
  },
  d24p1: {
    hints: [
      `보내는 쪽: <code>msg = 'HAND,' + str(n) + ',' + str(x) + ',' + str(y)</code>`,
      `받는 쪽: <code>parts = msg.split(',')</code> → <code>len(parts) == 4</code>이고 <code>parts[0] == 'HAND'</code>인지 먼저 봐요.`,
      `숫자로 바꾸는 줄은 <code>try:</code> 안에, <code>except ValueError:</code>에서 '숫자가 아님'을 출력해요.`,
    ],
    example: `<p>'HAND,3,62' → 조각 3개 → 버림<br>'HAND,세,62,40' → int('세')에서 ValueError → 버림<br>'HAND,3,62,40' → 3, 62, 40</p>`,
  },
  d25p1: {
    hints: [
      `색 명령은 elif를 늘려요: <code>elif cmd == 'r': fill((255, 0, 0))</code>, g, b도 같은 꼴.`,
      `숫자 명령은 <code>try:</code> 안에서 <code>n = int(cmd)</code>, <code>0 &lt;= n &lt;= 12</code>이면 <code>show_count(n, 색)</code>.`,
      `어디에도 맞지 않으면 마지막 <code>else:</code>(또는 except)에서 <code>print('?')</code>`,
    ],
    example: `<p>'g' → 모두 초록 / '5' → 앞에서 5개 / '15' → ? / 'x' → ?</p>`,
  },
  d25p2: {
    hints: [
      `손가락 수를 글자로 정해요(약속): 1 → 'r', 2 → 'g', 3 → 'b', 그 밖 → 'o'(끄기).`,
      `실습의 <code>face_present</code>처럼 <code>prev_cmd</code>를 두고, 이번 글자가 다를 때만 실습처럼 <code>uart.write((cmd + '\\n').encode())</code>로 보내요.`,
      `보드 쪽은 받은 글자 처리를 <code>try:</code>로 감싸 모르는 글자가 와도 멈추지 않게 해요.`,
    ],
    example: `<p>손가락 2개를 3초 들고 있어도 'g'는 한 번만 감 → 3개로 바꾸는 순간 'b' 한 번</p>`,
  },
  d26p1: {
    hints: [
      `<code>level = 0</code>을 두고 '+'면 1 늘리고 '-'면 1 줄여요.`,
      `범위를 벗어나지 않게 <code>level = max(0, min(5, level))</code>`,
      `밝기는 <code>level * 51</code>처럼 단계 × 간격(0~255)으로 계산하고, 바뀔 때마다 print로 단계를 알려요.`,
    ],
    example: `<p>+ + + → 3단계(밝기 153) / - 네 번 → 0단계에서 멈춤<br>비교 예: 선이 없어 편했다 / 연결이 가끔 늦게 됐다</p>`,
  },
  d26p2: {
    hints: [
      `거리를 0~100으로: Ⅰ-2-③(9차시) 손끝 사이의 거리에서 만든 level 계산과 같은 꼴로 D_MIN·D_MAX를 쓰고 <code>max(0, min(100, …))</code>로 잘라요.`,
      `보내기: <code>'DIST,' + str(v)</code>. 보드는 'DIST'로 시작하고 조각이 2개인지 확인한 뒤 <code>v * 12 // 100</code>개를 켜요.`,
      `SEND_GAP을 0.05와 0.3으로 바꿔 손을 빠르게 벌렸다 오므리며 반응을 견줘요.`,
    ],
    example: `<p>v = 50 → 12 × 50 // 100 = 6개 켬<br>관찰 예: 0.05초는 부드럽지만 ○, 0.3초는 ○</p>`,
  },
  d27p1: {
    hints: [
      `검지 끝 y 비율(0~1)을 그대로 써요: <code>y &lt; 0.2</code>면 위쪽 구역, <code>y &gt; 0.8</code>이면 아래쪽 구역.`,
      `<code>pyautogui.scroll(양수)</code>는 위로, <code>pyautogui.scroll(음수)</code>는 아래로 굴려요. 예: 100, -100`,
      `너무 빨리 넘어가지 않게 마지막으로 굴린 시각을 기억하고 0.3초쯤 지났을 때만 굴려요.`,
    ],
    example: `<p>손가락을 화면 맨 위로 → 0.3초마다 위로 한 칸 / 가운데 → 멈춤</p>`,
  },
  d29p1: {
    hints: [
      `사용자를 한 사람으로 좁혀요: 누구인지, 무엇이 불편한지, 언제·어디서 컴퓨터를 쓰는지.`,
      `질문은 "예/아니요"보다 경험을 묻게 써요. 예: "마우스를 쓸 때 가장 힘든 순간은?"`,
      `질문마다 → 그 답에 따라 바뀔 내 설계(기준값, 움직임 범위, 클릭 방법, 멈춤 기능 등)를 짝지어 적어요.`,
    ],
    example: `<table><tr><th>질문</th><th>바뀔 수 있는 설계</th></tr><tr><td>고개를 좌우로 얼마나 편하게 돌릴 수 있나요?</td><td>RANGE_X(움직임 범위)</td></tr><tr><td>눈을 오래 감고 있기 힘든가요?</td><td>클릭 방법(감는 시간 기준)</td></tr></table>`,
  },
  d30p1: {
    hints: [
      `세 단계 값을 리스트로 묶어요: <code>LEVELS = [(90, 45), (60, 30), (40, 20)]</code>`,
      `키 1, 2, 3을 누르면 <code>RANGE_X, RANGE_Y = LEVELS[0]</code>처럼 바꿔요(키 번호 − 1).`,
      `지금 단계 번호를 putText로 보여 주고, 단계마다 화면 네 귀퉁이까지 가 보며 편한 정도를 적어요.`,
    ],
    example: `<p>화면: LEVEL 2 (60/30)<br>선택 예: 2단계 — 1단계는 고개를 많이 돌려야 하고, 3단계는 조금만 움직여도 커서가 튐</p>`,
  },
  d30p2: {
    hints: [
      `지난 프레임의 커서 위치를 기억해 두고, 이번 위치와의 거리 <code>math.hypot(x - px, y - py)</code>를 합계에 더해요.`,
      `시작 시각을 기억하고 5초가 지나면 합계를 출력한 뒤 멈춰요.`,
      `SMOOTH·STILL을 세 가지로 바꿔 같은 자세로 재고 표로 적어요. 떨림이 적은 것과 움직임이 굼뜬 것 사이에서 골라요.`,
    ],
    example: `<table><tr><th>SMOOTH, STILL</th><th>5초 이동 합</th><th>느낌</th></tr><tr><td>1.0, 0</td><td>○ px</td><td>○</td></tr><tr><td>0.3, 0</td><td>○ px</td><td>○</td></tr><tr><td>0.3, 8</td><td>○ px</td><td>○</td></tr></table>`,
  },
  d31p1: {
    hints: [
      `두 눈을 감기 시작한 시각을 기억하고, 계속 감은 채로 1.5초가 넘으면 멈춤을 바꿔요: <code>paused = not paused</code>`,
      `감은 채로 있는 동안 계속 바뀌지 않게 <code>toggled = True</code>로 표시하고, 눈을 뜨면 False로 돌려요.`,
      `더블·오른쪽 클릭 조건 앞에 <code>not paused and</code>를 붙여요.`,
    ],
    example: `<p>두 눈 2초 감기 → 화면에 CLICK PAUSED, 클릭 안 됨 → 다시 2초 감기 → 클릭 됨<br>필요한 사람 예: 오래 글을 읽는 동안 눈 깜박임으로 잘못 클릭되는 사람</p>`,
  },
  d34p1: {
    hints: [
      `보드에 카운터 세 개: <code>d_count</code>, <code>r_count</code>, <code>bad</code>. 받은 데이터의 클릭 값이 1일 때 1씩 늘려요.`,
      `형식 검사(조각 수, 숫자 변환)를 <code>try:</code>로 하고, 실패하면 <code>bad = bad + 1</code> 뒤 <code>print('bad', bad)</code>`,
      `<code>lcd.setcursor(0, 1)</code> → <code>lcd.putstr('D:' + str(d_count) + ' R:' + str(r_count) + '  ')</code> — 뒤 빈칸으로 꼬리를 지워요.`,
    ],
    example: `<p>LCD 둘째 줄: D:3 R:1<br>시리얼: bad 2</p>`,
  },
  d35p1: {
    hints: [
      `맨 위에 <code>REVERSE_X = True</code> 한 줄을 둬요.`,
      `실습의 <code>map(px, 0, 100, PAN_MAX, PAN_MIN)</code>에서 끝 두 값의 차례가 방향을 정해요.`,
      `<code>if REVERSE_X:</code>이면 끝 값을 한 차례로, 아니면 반대로 넣어 map을 불러요.`,
    ],
    example: `<p>REVERSE_X = False → 얼굴을 오른쪽으로 → 받침대 오른쪽<br>받침대를 거꾸로 달았으면 True로 한 줄만 바꾸면 끝</p>`,
  },
  d35p2: {
    hints: [
      `실습처럼 마지막 데이터가 온 시각과 지금의 차이 <code>ticks_diff(now, last_data)</code>로 끊김을 판단해요.`,
      `"끊긴 순간"(이어짐 → 끊김)에 횟수를 1 늘리고, "다시 이어진 순간"에 끊겼던 길이를 재요. 상태 변수 <code>lost</code>로 순간을 잡아요.`,
      `잰 길이가 지금까지 가장 긴 값보다 크면 바꿔 적고, LCD에 <code>'LOST ' + str(n) + ' MAX ' + str(mx)</code>`,
    ],
    example: `<p>노트북 프로그램을 3초 껐다 켬 → LOST 1 MAX 3100 → 1초 껐다 켬 → LOST 2 MAX 3100</p>`,
  },
  d36p1: {
    hints: [
      `<code>sound = True</code>를 두고 명령 'M'이 오면 <code>sound = not sound</code>`,
      `알림을 낼 때 <code>if sound:</code>일 때만 tone()을 불러요. 빛은 늘 켜요.`,
      `바뀔 때 LCD에 'LIGHT+SOUND' 또는 'LIGHT ONLY'를 잠깐(1~2초) 보여 주고 원래 화면으로 돌아가요.`,
    ],
    example: `<p>M → LCD "LIGHT ONLY" → 알림 때 빛만 / M → "LIGHT+SOUND"<br>필요한 사람 예: 도서관처럼 조용해야 하는 곳에서 쓰는 사람</p>`,
  },
};

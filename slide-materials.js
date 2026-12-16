/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 교실 수업 슬라이드 26장에서 자료 열기 (2026-12-15)

   ▸ 선생님이 띄우는 장(lesson.js)마다 공용 뷰어의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다(links/board-pro.js).
   ▸ 여기서는 장마다 고정 주소(materialId = ncs-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물은 가상 채용 공고 · 교대 인계문 · 포장 수량표 · 모의시험 기록 같은 다른 사례이므로
     이름 앞에 「응용」을 붙인다. 문제은행 · 공고 · 후기는 그 장과 맞는 범위만 잇는다(시험 목록을 진도로 옮기지 않는다).
   ▸ 주소
       index.html?bp-slide=ncs-book-21   → 선생님 · 21장(비율)을 바로 연다
       index.html?bp-sheet=ncs-book-21   → 학생 · 21장의 PC 활동지를 바로 연다(같은 화면에서 A4 인쇄)
       index.html?bp-slide=ncs-book-1&bp-order=1 → 4단원 26장 한 화면 목차
       index.html?area=math              → 배우기 영역 카드(보충 설명)를 바로 연다
   ▸ 단원 메뉴 순서: ① 소통과 관계 1~4장 → ② 수리와 문제해결 5~8 · 21~25장 → ③ 자원 · 정보 · 기술 9~14 · 26장 → ④ 나와 조직 15~20장
     (21~26장은 원고 뒤쪽에 덧붙은 장이라 번호는 뒤지만 단원 메뉴에서는 같은 단원에 들어간다.)
   ▸ 17주 편성 예시가 출발하는 장 — 모듈 화면(job-post · ncs-case · mock-review)의 「설명 근거」와 같다.
       1주 1장 · 2주 15장 · 3주 1장 · 4주 2장 · 5주 2장
       6주 1장 · 7주 6장 · 8주 10장 · 9주 25장 · 10주 21장 · 11주 24장
       12주 7장 · 13주 11장 · 14주 15장 · 15주 5장 · 16주 16장 · 17주 9장
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  var q0 = new URLSearchParams(location.search);
  var legacyLink = /^s-/.test(q0.get('bp-slide') || q0.get('bp-sheet') || '');

  var S = 'https://hongyul67-cpu.github.io/';
  var GJ = S + 'gojol-chaeyong/', NM = '', KR = S + 'korail-review/';
  var R = {
    w01: ['응용 · ㉮ 가상 공고 조건 표시본 (1주 유인물)', GJ + 'handout/w01.html', GJ, 1],
    w02: ['응용 · 업무와 경험 대응표 (2주 유인물)', GJ + 'handout/w02.html', GJ, 2],
    w03: ['응용 · 두 직무 역량 비교표 (3주 유인물)', GJ + 'handout/w03.html', GJ, 3],
    w04: ['응용 · 공고 확인 질문 목록 (4주 유인물)', GJ + 'handout/w04.html', GJ, 4],
    w05: ['응용 · 근거 문구가 있는 공고 분석표 (5주 유인물)', GJ + 'handout/w05.html', GJ, 5],
    w06: ['응용 · 교대 인계문 근거표 (6주 유인물)', NM + 'handout/w06.html', NM, 6],
    w07: ['응용 · ㉯ 포장 수량표 검산지 (7주 유인물)', NM + 'handout/w07.html', NM, 7],
    w08: ['응용 · 인력 배정 수정표 (8주 유인물)', NM + 'handout/w08.html', NM, 8],
    w09: ['응용 · 작업 순서 판단 과정표 (9주 유인물)', NM + 'handout/w09.html', NM, 9],
    w10: ['응용 · ㉲ 공정별 검사 결과와 수정 풀이 (10주 유인물)', NM + 'handout/w10.html', NM, 10],
    w11: ['응용 · 두 풀이 비교 기록 (11주 유인물)', NM + 'handout/w11.html', NM, 11],
    w12: ['응용 · 영역별 소요 시간표 (12주 유인물)', KR + 'handout/w12.html', KR, 12],
    w13: ['응용 · 사실·판단 구분 후기 (13주 유인물)', KR + 'handout/w13.html', KR, 13],
    w14: ['응용 · 취약 영역 연습 계획 (14주 유인물)', KR + 'handout/w14.html', KR, 14],
    w15: ['응용 · 전후 풀이 성과표 (15주 유인물)', KR + 'handout/w15.html', KR, 15],
    w16: ['응용 · 가상 응시 후기와 보완 계획 (16주 유인물)', KR + 'handout/w16.html', KR, 16],
    w17: ['응용 · 새 공고 대응 개인 준비표 (17주 유인물)', KR + 'handout/w17.html', KR, 17],
    m1: ['응용 보충지 1 · 채용 공고 읽기 쉬운 단계(날짜와 조건)', GJ + 'handout/m1-plus.html'],
    m2: ['응용 보충지 2 · 현장 자료 풀이 쉬운 단계(상자 · 시간칸 · 순서)', NM + 'handout/m2-plus.html'],
    m3: ['응용 보충지 3 · 시험 기록 읽기 쉬운 단계(시간 합 · 사실과 판단)', KR + 'handout/m3-plus.html'],
    jp: ['응용 실습 파일 · 채용 공고에서 요구 역량 찾기', GJ + 'job-post.html#assignment'],
    nc: ['응용 실습 파일 · 직업기초능력 사례를 풀이하고 검산하기', NM + 'ncs-case.html#assignment'],
    mr: ['응용 실습 파일 · 시험 경험을 다음 준비 계획으로 바꾸기', KR + 'mock-review.html#assignment'],
    gj: ['관련 자료 · 지금 지원할 수 있는 고졸채용 공고(실제 공고에서 날짜·자격 찾기)', GJ],
    kr: ['관련 자료 · 코레일 1차(필기) 응시 후기(영역별 문항 수와 시간)', KR]
  };
  /* 배우기 영역(ncs-data.js 의 AREAS 키) · 문제은행에서 고를 영역 이름 */
  var AREA = { comm: '의사소통능력', relation: '대인관계능력', math: '수리능력', problem: '문제해결능력',
    resource: '자원관리능력', info: '정보능력', tech: '기술능력', self: '자기개발능력', org: '조직이해능력', ethic: '직업윤리' };

  /* 장 번호(1부터) : [장 제목, 배우기 영역, 관련 자료 키 …] — 장 제목은 lesson.js 와 대조해 둔다 */
  var ROWS = {
    1: ['문서 — 회사에서 쓰는 글은 규칙이 있다', 'comm', 'w01 w03 w06 m1 jp gj'],
    2: ['경청과 의사표현 — 들은 것을 되짚어 확인한다', 'comm', 'w04 w05 m1 jp'],
    3: ['갈등 관리 — 다섯 가지 태도', 'relation', ''],
    4: ['타협과 통합 — 그리고 팀워크 · 리더십', 'relation', ''],
    5: ['도표 분석 — 증감률과 대푯값', 'math', 'w15 m3 mr'],
    6: ['중앙값 · 최빈값, 그리고 단위 먼저', 'math', 'w07 m2 nc'],
    7: ['문제해결 — 문제의 세 가지 얼굴', 'problem', 'w12 m3 mr'],
    8: ['해결 순서와 분석 도구 — 5 Why · 3C · SWOT', 'problem', 'w10 nc'],
    9: ['시간과 예산 — 무엇을 먼저, 어디에 쓰나', 'resource', 'w17 w14 mr kr'],
    10: ['예산과 자원 — 직접비 · 간접비, 적재적소', 'resource', 'w08 m2 nc'],
    11: ['정보 — 자료에서 지혜까지', 'info', 'w13 w12 m3 mr'],
    12: ['개인정보와 컴퓨터활용 — 필요한 만큼만', 'info', ''],
    13: ['기술 — 노하우와 산업재해', 'tech', ''],
    14: ['간접 원인과 기술 고르기 — 위험요인부터 줄이기', 'tech', ''],
    15: ['자기개발 — 나를 알고, 나를 관리하고, 길을 만든다', 'self', 'w02 w14 m1 jp'],
    16: ['조하리의 창 — 열린 창을 넓히는 법', 'self', 'w16 w13 m3 mr'],
    17: ['조직이해 — 회사가 돌아가는 방식', 'org', ''],
    18: ['결재와 조직문화 — 전결 · 대결 · 7S', 'org', ''],
    19: ['직업윤리 — 실력보다 먼저 보이는 것', 'ethic', ''],
    20: ['실수 보고와 전화 예절 — 태도는 첫날부터 보인다', 'ethic', ''],
    21: ['비율 — 공식 두 개로 절반을 푼다', 'math', 'w10 m2 nc'],
    22: ['거리 · 농도 · 일률 — 무엇이 그대로인가', 'math', 'w08 w07 nc'],
    23: ['자료해석 — 양을 묻나, 율을 묻나', 'math', 'w10 w15'],
    24: ['세는 문제 — 곱할까, 더할까', 'math', 'w11 nc'],
    25: ['대우 — 참인 것은 이것 하나뿐이다', 'problem', 'w09 m2 nc'],
    26: ['엑셀 함수 — 시험에 나오는 것만', 'info', '']
  };

  /* 주차 유인물 바로 뒤에 같은 주의 시범·짝 PC 실습(handout/class-wNN.html)을 둔다 — 역시 다른 사례라 「응용」 */
  function withPair(key) {
    var r = R[key], out = [{ label: r[0], url: r[1] }];
    if (r.length > 2) out.push({ label: '응용 · ' + r[3] + '주 시범과 짝 PC 실습', url: r[2] + 'handout/class-' + key + '.html#practice' });
    return out;
  }

  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t);
      return;
    }
    if (!legacyLink) s.materialId = 'ncs-book-' + (i + 1);
    var items = [{ label: '보충 설명 · 배우기 영역 카드 ' + AREA[row[1]], url: 'index.html?area=' + row[1] },
      { label: '문제은행 · ' + AREA[row[1]] + ' 영역을 골라 풀기(실전 문항은 수업 코드)', url: S + 'ncs-practice/' }];
    row[2].split(' ').filter(Boolean).forEach(function (k) { items = items.concat(withPair(k)); });
    s.materials = items;
  });

  /* 장 주소 · 영역 주소로 들어오면 그 화면을 바로 연다.
     selectArea · goBoard 는 이 파일보다 먼저 읽힌 ncs-app.js 에 있다. */
  var q = new URLSearchParams(location.search);
  function boot() {
    var a = q.get('area');
    if (a && AREA[a] && typeof W.selectArea === 'function') W.selectArea(a);
    if ((q.has('bp-slide') || q.has('bp-sheet') || q.get('bp-order') === '1') && !q.has('board') &&
        typeof W.goBoard === 'function' && W.BoardPro) W.goBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);

# Action Plan & TODO List

## Step 1: Folder & Reference Setup (Now)
- [x] `carope-prototype/` 독립 샌드박스 폴더 생성
- [x] `docs/` 폴더 안에 위 3개 `.md` 문서 저장
- [ ] `references/` 폴더에 숲·루인스·종이·마스킹테이프·윔시컬 디자인 레퍼런스 사진 채우기

## Step 2: Asset Preparation (PNGs with Transparent Background)
- [ ] `assets/forest/`
  - [ ] `forest-far.png` (하늘빛 안개·먼 숲/유적 실루엣)
  - [ ] `forest-mid.png` (중간 거리 숲)
  - [ ] `forest-front.png` (양옆을 가르는 큰 나무/가지 프레임, 중앙 뚫림)
  - [ ] `tree-left.png` (Page 2 좌측 고정용 큰 나무)
- [ ] `assets/objects/`
  - [ ] 펴진 책 PNG, 닫힌 책 PNG, 사과 PNG (나무 위 위글용)
  - [ ] `feather.png` (History 아이콘용 깃털)
- [ ] `assets/paper/`
  - [ ] 정사각형 실제 종이 PNG (체크인 입력창 배경)
  - [ ] 종이 구겨졌다 펴지는 연속 사진 6~8컷 (`paper_01.png` ~ `paper_06.png`)
- [ ] `assets/books/`
  - [ ] 책장이 넘어가는 느낌의 PNG 3~5컷 (`page_turn_01.png` ~ `page_turn_04.png`)

## Step 3: Open Decisions to Finalize Later
- [ ] Page 2 종이가 구겨졌다 펴진 직후 **어떤 모양/내용으로 변하게 할지** 결정하기

## Step 4: Sandbox Build Order (In Antigravity)
- [ ] 모바일 고정 프레임(`max-width: 430px`, `100dvh`, `overflow: hidden`) 세팅
- [ ] **Phase A (Intro):** Page 1 숲 2.5D Z축 줌인 → Page 2 전환
- [ ] **Phase B (Check-in):** Page 2 좌측 나무 바람 흔들림 + 책/사과 위글 애니메이션 + 정사각형 종이 입력창 + 깃털 버튼
- [ ] **Phase C (Paper & Book):** 종이 구겨짐 시퀀스 재생 → 책 하나가 상측 중앙으로 둥둥 떠오르며 헤일로 생성
- [ ] **Phase D (Confirm & Halo):** Page 3 → 4 책장 넘김 PNG 시퀀스 + 1.4배 줌인 + 헤일로가 안쪽부터 옅어지며 불규칙한 점선 원으로 변하는 애니메이션
- [ ] **Phase E (Content & Archive):** Page 4 심리 설명/행동 리스트, Page 5 통계 파이차트, Page 6 깃털 아카이브 탭 연결

## Step 5: Test & Push
- [ ] 안티그래비티 내장 브라우저에서 애니메이션 타이밍·속도 점검
- [ ] 실제 스마트폰 브라우저에서 비율·터치 반응 확인
- [ ] 완성되면 메인 프로젝트로 이식 후 GitHub commit & push

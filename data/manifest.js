window.TIL_INDEX = {
  "records": [
    {
      "id": "20261229-final-spawn-bug-boss-transition",
      "date": "2026-12-29",
      "date_end": null,
      "date_label": "2026-12-29",
      "title": "최종 프로젝트 · 공중에 뭉쳐 나오는 적의 원인, 보스 페이즈 전환 수정",
      "summary": "버섯이 공중에 뭉쳐 나오는 버그를 시험 맵과 자동 반복 시험으로 쫓아, 궁극기 그림이 길 찾기 발판으로 남는 원인을 찾았다. 막힌 자리 스폰(PR #311)과 보스 전환이 기절로 끊기는 문제(PR #314)도 고쳤다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "NavMesh",
        "디버깅",
        "테스트",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-29.js"
    },
    {
      "id": "20261228-final-airborne-ranged-attack-token",
      "date": "2026-12-28",
      "date_end": null,
      "date_label": "2026-12-28",
      "title": "최종 프로젝트 · 하늘을 나는 적과 공격 예고 변경, 공격 토큰",
      "summary": "박쥐와 새끼 용이 스쳐 지나가며 공격하게 하고 보스의 불편한 점 세 가지를 고쳤다(PR #291). 원거리 적의 공격 예고를 빨간 선으로 바꾸고(PR #288), 동시에 공격하는 적의 수를 제한하는 공격 토큰을 만들었다(PR #293).",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "설계",
        "테스트",
        "Codex",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-28.js"
    },
    {
      "id": "20261225-dont-drop-merge-heavy-armor",
      "date": "2026-12-25",
      "date_end": "2026-12-28",
      "date_label": "2026-12-25 ~ 2026-12-28",
      "title": "Don’t Drop · 방어구 추가와 dev 병합, 망치 공격 일그러짐 수정",
      "summary": "경갑 꿀벌과 중갑 성채를 추가하고 커스터마이징 작업을 dev에 합쳤다(PR #54). 이후 망치 공격 때 몸이 일그러지는 정도를 줄이고, 중갑 두 벌을 전신을 감싸는 모양으로 바꿨다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "애니메이션",
        "Blender",
        "캐릭터 외형",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-25_2026-12-28.js"
    },
    {
      "id": "20261227-final-combat-density-airborne-design",
      "date": "2026-12-27",
      "date_end": null,
      "date_label": "2026-12-27",
      "title": "최종 프로젝트 · 전투가 부족한 이유 확인, 하늘을 나는 적의 공격 정하기",
      "summary": "몬스터를 추가해도 전투가 부족하게 느껴져 로그로 적의 수와 전투 시간을 확인하고 2~5층의 적 예산을 2배로 올렸다. 박쥐는 멈추지 않고 스쳐 지나가며 무는 방식으로 정했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "데이터 테이블",
        "설계",
        "웨이브",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-27.js"
    },
    {
      "id": "20261226-final-boss-balance-attack-art",
      "date": "2026-12-26",
      "date_end": null,
      "date_label": "2026-12-26",
      "title": "최종 프로젝트 · 보스 패턴 비중과 수치 조정, 공격 그림 고르기",
      "summary": "로그에서 거의 안 나오던 새 보스 패턴의 비중을 올려 PR #270으로 올렸다. 주민과 적의 수치를 조정하고, 탄과 장판 그림을 시안을 보고 골라 바꿨다(PR #271).",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "테스트",
        "Codex",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-26.js"
    },
    {
      "id": "20261225-final-boss-concept-patterns",
      "date": "2026-12-25",
      "date_end": null,
      "date_label": "2026-12-25",
      "title": "최종 프로젝트 · 1~5층 보스 컨셉 패턴 추가",
      "summary": "단검 탄막, 주민 던지기 피해, 폐문 자세, 라이프베슬과 폭탄 해골, 불타는 띠를 층마다 추가했다. 플레이하다가 멈춘 이유를 찾아 고치고, 하드 1~5층 보스가 페이즈 3까지 가는 것을 확인했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "StateTree",
        "설계",
        "디버깅",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-25.js"
    },
    {
      "id": "20261224-final-enemy-variety-lord-target",
      "date": "2026-12-24",
      "date_end": null,
      "date_label": "2026-12-24",
      "title": "최종 프로젝트 · 기존 적 4종 변경, 새 몬스터 3종, 보스의 영주 우선 공격",
      "summary": "해골 궁수·저주 수정·그림자 자객·미믹의 공격과 동작을 바꾸고(PR #259), 1~3층에 깡충 버섯·광산 폭파병·혼불 등불을 추가했다(PR #261). 1·2·5층 보스에는 영주를 노리는 공격과 주민 던지기를 넣었다(PR #266).",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "설계",
        "테스트",
        "Codex",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-24.js"
    },
    {
      "id": "20261223-final-hard-phase-map-pattern",
      "date": "2026-12-23",
      "date_end": null,
      "date_label": "2026-12-23",
      "title": "최종 프로젝트 · 하드 페이즈 3과 맵 패턴, 공격 예고, 웨이브 스폰 변경",
      "summary": "1~5층 보스에 하드 전용 페이즈 3을 넣고, 방 전체를 쓰는 맵 패턴을 따로 만들었다(PR #238·#239). 근접·돌진 바닥 예고와 대비·색약 설정(PR #245), 지금까지 한 작업의 누락 점검, 전투방 웨이브 스폰 변경(PR #253)까지 했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "NavMesh",
        "설계",
        "테스트",
        "디버깅",
        "웨이브"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-23.js"
    },
    {
      "id": "20261222-final-floor-bosses",
      "date": "2026-12-22",
      "date_end": null,
      "date_label": "2026-12-22",
      "title": "최종 프로젝트 · 보스를 일반 적 공격 체계로 통합, 2~5층 보스",
      "summary": "보스 전용 패턴 표를 없애고 일반 적과 같은 공격 체계로 합친 뒤(PR #222), 그 위에 2층 광산 트롤 두목·3층 던전 문지기·4층 리치·5층 용을 만들었다. 이어 하기 때 판 화폐를 되돌리는 작업(PR #220)도 넣었다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "StateTree",
        "데이터 테이블",
        "설계",
        "테스트"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-22.js"
    },
    {
      "id": "20261221-final-floor5-scepter-stone",
      "date": "2026-12-21",
      "date_end": null,
      "date_label": "2026-12-21",
      "title": "최종 프로젝트 · 5층 적 마무리, 왕홀 해금 자원, 방 클리어 던전석",
      "summary": "5층 적을 PIE로 확인해 PR #203·#205로 병합했다. 보스 처치 때 왕홀 해금 자원을 주는 JR-255는 에셋 값 없이 코드만 병합된 걸 내가 짚어 에셋 PR #210으로 고쳤고, 방 클리어 던전석 JR-229를 구현해 PR #213을 올렸다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "테스트",
        "설계",
        "Codex",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-21.js"
    },
    {
      "id": "20261220-final-floor5-arc-zone-test-tool",
      "date": "2026-12-20",
      "date_end": null,
      "date_label": "2026-12-20",
      "title": "최종 프로젝트 · 5층 적 설계와 부채꼴 장판, 몬스터 시험 위젯",
      "summary": "5층 레어 적 3종(JR-198)을 설계했다. 새끼 용 화염은 원형 장판에 중심각 칸을 더하는 안으로, 용암 정령은 주먹 뒤 장판이 이어지는 근접 덤 장판으로 정했다. Codex에 몬스터 시험 위젯을 맡겼는데 처음 만든 게 원한 기능이 아니어서 PIE 화면 위젯으로 다시 정했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "테스트",
        "설계",
        "Codex",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-20.js"
    },
    {
      "id": "20261220-dont-drop-body-armor-paint",
      "date": "2026-12-20",
      "date_end": "2026-12-24",
      "date_label": "2026-12-20 ~ 2026-12-24",
      "title": "Don’t Drop · 몸 메시 수정과 몸 색칠, 방어구 세트 추가",
      "summary": "발표 때 완성하지 못한 커스터마이징을 이어서 만들었다. 뭉개지던 손과 늘어나던 관절을 고치고, 몸 색칠과 방어구 디자인 선택을 추가해 고른 외형이 매치까지 이어지게 했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "UI",
        "네트워크",
        "Blender",
        "캐릭터 외형"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-20_2026-12-24.js"
    },
    {
      "id": "20261218-final-floor2-cave-bat",
      "date": "2026-12-18",
      "date_end": null,
      "date_label": "2026-12-18",
      "title": "최종 프로젝트 · 2층 동굴 적·박쥐 면역 순환·보스 돌진 버그, 4층 적과 미믹",
      "summary": "2층 수정 거미·바위 거인을 데이터로 넣고, 동굴 박쥐는 땅과 공중을 오가는 면역 순환 적으로 만들었다. PIE 로그에서 1층 보스 돌진이 한 번도 맞지 않던 버그를 찾아 고쳤고, PR #183이 병합됐다. 오후에는 4층 적 4종(JR-197)을 넣었다. 미믹 위장이 기획에 정의돼 있지 않아 팀에 먼저 묻고, 처음 한 번만 매복하는 방식으로 정해 PR #195까지 병합됐다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "StateTree",
        "GAS",
        "테스트",
        "설계",
        "데이터 테이블"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-18.js"
    },
    {
      "id": "20261217-final-elite-floor3-enemies",
      "date": "2026-12-17",
      "date_end": null,
      "date_label": "2026-12-17",
      "title": "최종 프로젝트 · 엘리트 보호막, 3층 적 4종과 적 표 나누기",
      "summary": "엘리트를 별도 행과 보호막으로 만들고 상태 이상 시간 0.8배를 게임 안에서 확인했다(PR #171). 오후부터는 적 표를 층별로 나누고 3층 적 4종을 넣었다. 불꽃 슬라임 돌진과 불 흔적은 PIE에서 계획과 다른 점을 찾아 고쳤다(PR #179).",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "테스트",
        "설계",
        "데이터"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-17.js"
    },
    {
      "id": "20261216-final-ranged-statetree-mushroom",
      "date": "2026-12-16",
      "date_end": null,
      "date_label": "2026-12-16",
      "title": "최종 프로젝트 · 1층 원거리 적, StateTree 두뇌 전환, 1층 대형 적",
      "summary": "1층 원거리 적을 기존 탄막 모양으로 만들고(PR #139), 다중 패턴 적을 위해 StateTree 두뇌 전환 티켓을 따로 요청해 1층 보스까지 옮겼다(PR #146). 밤에는 그 위에 장판을 쓰는 1층 대형 적을 올렸다(PR #152).",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "StateTree",
        "AI",
        "테스트",
        "설계"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-16.js"
    },
    {
      "id": "20261215-final-barrage-ground-zone",
      "date": "2026-12-15",
      "date_end": null,
      "date_label": "2026-12-15",
      "title": "최종 프로젝트 · 적 탄막 구현, 장판·상태 이상 확장",
      "summary": "승인받은 적 탄막 구조를 구현하고 시험 맵에서 직접 확인했다(PR #119·#120). 이어서 탄막 관리소를 넓혀 장판과 맞을 때 효과를 넣었고(PR #127), 전체 테스트가 중간에 멈추던 원인을 찾아 담당자에게 알렸다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "테스트",
        "Git",
        "설계"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-15.js"
    },
    {
      "id": "20261214-final-wave-limits-boss-phase",
      "date": "2026-12-14",
      "date_end": null,
      "date_label": "2026-12-14",
      "title": "최종 프로젝트 · 웨이브 구성 제한, 보스 페이즈 전환, 적 탄막 설계",
      "summary": "웨이브 구성 제한 4종을 넣고(PR #105), 1층 보스가 쓰러지는 대신 2페이즈로 넘어가는 공통 처리를 만들었다(PR #111·#115). 저녁에는 적 탄막 데이터 구조를 정하고 명세 변경 요청을 올렸다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "테스트",
        "Git",
        "설계",
        "웨이브"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-14.js"
    },
    {
      "id": "20261211-final-wave-budget-floors",
      "date": "2026-12-11",
      "date_end": null,
      "date_label": "2026-12-11",
      "title": "최종 프로젝트 · 2~5층 웨이브 예산 데이터 추가",
      "summary": "1층에만 있던 웨이브 예산 표를 5층까지 늘리고, 위층일수록 예산이 커지는지 보는 테스트를 넣었다. PR #91이 dev에 병합됐다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터",
        "테스트",
        "웨이브"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-11.js"
    },
    {
      "id": "20261209-final-boss-resource",
      "date": "2026-12-09",
      "date_end": null,
      "date_label": "2026-12-09",
      "title": "최종 프로젝트 · 보스 패턴 구현과 자원 드롭",
      "summary": "보스 패턴을 구현해 실제 게임 맵에서 확인하고 PR #75를 병합했다. 자원 드롭·줍기를 만든 뒤 PR을 실수로 병합해 바로 보고했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "GAS",
        "AI",
        "Git"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-09.js"
    },
    {
      "id": "20261210-final-m0-shipping-test",
      "date": "2026-12-10",
      "date_end": null,
      "date_label": "2026-12-10",
      "title": "최종 프로젝트 · M0 Shipping 빌드 테스트",
      "summary": "M0 Shipping 빌드를 직접 실행해 보고 버그 네 건과 확인 요청 한 건을 제보했다. 이날로 M0 작업이 끝났다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "테스트"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-10.js"
    },
    {
      "id": "20261208-final-gas-boss",
      "date": "2026-12-08",
      "date_end": null,
      "date_label": "2026-12-08",
      "title": "최종 프로젝트 · 적 찾기 연결, 분노, 보스 패턴 설계",
      "summary": "번호로 적을 찾는 함수와 적 분노를 만들어 PR 두 개를 병합했고, 보스 패턴을 행동 부품 구조로 설계했다. GAS 공부용 전달사항도 만들었다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "GAS",
        "AI"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-08.js"
    },
    {
      "id": "20261207-final-enemy-ai-wave",
      "date": "2026-12-07",
      "date_end": null,
      "date_label": "2026-12-07",
      "title": "최종 프로젝트 · 적 AI PR과 던전 웨이브 구현",
      "summary": "적 공통 AI를 독립 검토로 보강해 PR을 올렸고, 던전 웨이브를 구현해 등장 위치 문제를 CR로 정리한 뒤 PR #50을 dev에 병합했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "테스트",
        "Git",
        "웨이브"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-07.js"
    },
    {
      "id": "20261206-final-enemy-ai",
      "date": "2026-12-06",
      "date_end": null,
      "date_label": "2026-12-06",
      "title": "최종 프로젝트 · 적 공통 AI 설계를 정하고 구현하기",
      "summary": "컨트롤러 없는 적 폰과 두뇌 인터페이스, NavMesh 경로로 구조를 정하고, 공격 예고는 문서 시안으로 남긴 뒤 묶음 단위로 구현했다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "GAS",
        "NavMesh"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-06.js"
    },
    {
      "id": "20261205-final-enemy-ai-questions",
      "date": "2026-12-05",
      "date_end": null,
      "date_label": "2026-12-05",
      "title": "최종 프로젝트 · 적 AI 구조를 정하기 전에 물어본 것들",
      "summary": "적 공통 AI 티켓을 시작하면서 비헤이비어 트리 없이 상태를 코드로 처리하는 안, 컨트롤러 없는 폰, GAS의 역할을 하나씩 물어봤다.",
      "project": "최종 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "GAS"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-05.js"
    },
    {
      "id": "20261204-dont-drop-customization",
      "date": "2026-12-04",
      "date_end": null,
      "date_label": "2026-12-04",
      "title": "Don’t Drop · 캐릭터 외형 커스터마이징 이어서 만들기",
      "summary": "모자와 표정을 고르는 외형 선택 UI를 만들고, 방어구 색을 데이터 테이블에서 정하도록 바꿨다. Tripo API로 캐릭터 부위를 만드는 스크립트를 준비하고, 밸런스 변경 뒤 낡아 있던 회전 공격 테스트도 고쳤다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "UI",
        "DataTable",
        "캐릭터 외형"
      ],
      "activity": "team",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-04.js"
    },
    {
      "id": "20261204-portfolio-measurement",
      "date": "2026-12-04",
      "date_end": null,
      "date_label": "2026-12-04",
      "title": "포트폴리오 수치 측정과 사이트 정리",
      "summary": "포트폴리오에서 가장 약했던 수치 항목을 자동화 테스트 측정으로 보강하고, 사이트 홈과 프로젝트 상세를 다시 구성했다.",
      "project": "",
      "primary_topic": "project",
      "tags": [
        "포트폴리오",
        "Unreal",
        "테스트"
      ],
      "activity": "personal",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-04.js"
    },
    {
      "id": "20261203-briefing-claude-mcp",
      "date": "2026-12-03",
      "date_end": null,
      "date_label": "2026-12-03",
      "title": "발제와 Claude MCP 연결",
      "summary": "발제에 참여하고 Claude에 MCP를 연결했다.",
      "project": "",
      "primary_topic": "project",
      "tags": [
        "발제",
        "Claude",
        "MCP"
      ],
      "activity": "study",
      "month": "2026-12",
      "file": "data/2026/12/2026-12-03.js"
    },
    {
      "id": "20261124-dont-drop",
      "date": "2026-11-24",
      "date_end": null,
      "date_label": "2026-11-24",
      "title": "Don’t Drop · 캐릭터 작업을 돌아보며",
      "summary": "팀 회고 브로셔를 작성하며 공격할 때 걸음이 멈추던 문제와 무기 손잡이가 손에서 어긋나던 문제를 적었다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "협업",
        "애니메이션",
        "돌아보기"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-24.js"
    },
    {
      "id": "20261123-dont-drop",
      "date": "2026-11-23",
      "date_end": null,
      "date_label": "2026-11-23",
      "title": "Don’t Drop · 최종 발표와 팀 피드백",
      "summary": "팀 발표를 마치고 발표 자료와 타격 판정·연출에 대한 피드백을 적었다. Codex로 3D 모델 제작을 시도했지만 사용할 에셋을 확보하지 못해 커스터마이징은 일부 코드 구현에 그쳤다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "협업",
        "발표"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-23.js"
    },
    {
      "id": "20261120-dont-drop",
      "date": "2026-11-20",
      "date_end": null,
      "date_label": "2026-11-20",
      "title": "Don’t Drop · 최종 발표용 담당 기능과 문제 해결 과정 정리",
      "summary": "발표에서 설명할 캐릭터 조작과 외형 작업을 골랐다. 가드 회전과 공격 중 하체 이동을 사례로 정리하고, 조작 가이드에 들어갈 패링·카운터 문구를 다듬었다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Blueprint",
        "애니메이션",
        "협업",
        "발표"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-20.js"
    },
    {
      "id": "20261119-dont-drop",
      "date": "2026-11-19",
      "date_end": null,
      "date_label": "2026-11-19",
      "title": "Don’t Drop · 공격 애니메이션 블렌딩과 무기 위치 보정",
      "summary": "공격 중 상체와 하체의 움직임을 나눠 보고, 무기가 손에서 어긋나는 문제를 살펴봤다. 방어구 상태 변경 알림과 무게에 따른 최대 가속도도 이동 설정에 연결하도록 요청했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "애니메이션",
        "협업"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-19.js"
    },
    {
      "id": "20261118-dont-drop",
      "date": "2026-11-18",
      "date_end": null,
      "date_label": "2026-11-18",
      "title": "Don’t Drop · 방어구 외형 연결과 장비·애니메이션 문제 점검",
      "summary": "방어구 상태에 따른 외형 표시를 연결하고, LFS 무기 테이블과 장비 변경 실패를 살펴봤다. 공격 중 멈추는 다리와 회전 모션, 손에서 벗어난 무기의 확인 순서도 세웠다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Blueprint",
        "협업",
        "애니메이션",
        "캐릭터 외형"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-18.js"
    },
    {
      "id": "20261117-dont-drop",
      "date": "2026-11-17",
      "date_end": null,
      "date_label": "2026-11-17",
      "title": "Don’t Drop · 가드 이동과 상하체 애니메이션 연결",
      "summary": "가드 상태 변경 이벤트에 맞춰 이동 설정을 갱신하고 방어구 무게와 가드 제한을 함께 계산하도록 했다. ABP에서는 상체 가드와 하체 이동을 섞고 짧은 가드 입력의 전환 경로를 점검했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Blueprint",
        "애니메이션",
        "협업"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-17.js"
    },
    {
      "id": "20261116-dont-drop",
      "date": "2026-11-16",
      "date_end": null,
      "date_label": "2026-11-16",
      "title": "Don’t Drop · ABP 연결과 협업용 함수 정리",
      "summary": "ABP에서 방어 시작·유지·종료 상태와 전환 조건을 연결했다. 사용하지 않게 된 C++ 코드는 AI에 맡겨 지우고, 다른 담당과 연결할 함수와 역할도 정했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Blueprint",
        "애니메이션",
        "협업"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-16.js"
    },
    {
      "id": "20261114-dont-drop",
      "date": "2026-11-14",
      "date_end": null,
      "date_label": "2026-11-14",
      "title": "Don’t Drop · 옆구리와 그림자, 방어구 보정 이어서 맡기기",
      "summary": "임시 프로젝트에서 공격·방어 모션 때 늘어나는 옆구리, 발자국처럼 남는 그림자, 방어구 위치를 AI에 이어서 맡겼다. 캐릭터 폴더의 주석과 AI가 만든 코드는 내 스타일에 맞춰 정리하게 했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "애니메이션",
        "캐릭터 외형",
        "AI"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-14.js"
    },
    {
      "id": "20261113-dont-drop",
      "date": "2026-11-13",
      "date_end": null,
      "date_label": "2026-11-13",
      "title": "Don’t Drop · AI에 캐릭터 보정을 맡기고 결과 확인하기",
      "summary": "임시 프로젝트에서 AI에 캐릭터 외형과 애니메이션 보정을 나눠 맡겨 봤다. 실행 화면을 보며 손목·겨드랑이 변형과 그림자 문제를 전달하고, 수정된 결과와 코드 구조를 다시 살펴봤다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "애니메이션",
        "AI 활용",
        "협업"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-13.js"
    },
    {
      "id": "20261112-dont-drop",
      "date": "2026-11-12",
      "date_end": null,
      "date_label": "2026-11-12",
      "title": "Don’t Drop · 외형 테이블 구성과 스틱맨 에셋 검토",
      "summary": "캐릭터 외형을 데이터 테이블로 구성하고 고정 파츠와 선택 파츠, 좌우 신발을 함께 적용하도록 했다. 스틱맨 에셋은 애니메이션 호환과 체형 표현을 살펴보며 계속 검토 중이다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "애니메이션",
        "협업",
        "캐릭터 외형"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-12.js"
    },
    {
      "id": "20261111-dont-drop",
      "date": "2026-11-11",
      "date_end": null,
      "date_label": "2026-11-11",
      "title": "Don’t Drop · 캐릭터 외형 연결과 흔들림 수정",
      "summary": "외형 파츠가 기본 메시의 자세를 따라가게 연결했다. 기본 메시를 숨겼을 때 생긴 흔들림은 본 자세를 계속 갱신하도록 설정을 바꿔 해결했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "애니메이션",
        "협업",
        "캐릭터 외형"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-11.js"
    },
    {
      "id": "20261110-dont-drop",
      "date": "2026-11-10",
      "date_end": null,
      "date_label": "2026-11-10",
      "title": "Don’t Drop · MVP 마무리와 캐릭터 에셋 선정 시작",
      "summary": "팀에서 예정보다 하루 일찍 MVP 작업을 마무리하고 에셋 선정으로 넘어갔다. 가드 중 이동 설정을 조정하고, 캐릭터 에셋과 애니메이션을 살펴봤다. 방어구 외형을 연결하는 방법도 구상했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "입력",
        "애니메이션",
        "협업"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-10.js"
    },
    {
      "id": "20261109-dont-drop",
      "date": "2026-11-09",
      "date_end": null,
      "date_label": "2026-11-09",
      "title": "Don’t Drop · 무게에 따른 이동 조정, 가드 입력 연결과 관전 테스트",
      "summary": "무게별 이동 설정과 가드 입력을 연결했다. 관전 기능은 테스트하다가 팀원이 이미 작업한 내용이 있어 내 코드를 지웠다. 엑셀에서 이동 수치를 조절하는 연동 방식은 구상만 했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "입력",
        "멀티플레이",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-09.js"
    },
    {
      "id": "20261106-dont-drop",
      "date": "2026-11-06",
      "date_end": null,
      "date_label": "2026-11-06",
      "title": "Don’t Drop · 방어구 무게 변화와 캐릭터 이동 설정 연결",
      "summary": "방어구 상태 변경과 이동 설정을 연결했다. 출발 속도와 가속 설정을 적용해 보니, 출발 속도만 높였을 때 대시처럼 움직였다가 급하게 느려지는 문제가 있었다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블",
        "입력",
        "멀티플레이",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-06.js"
    },
    {
      "id": "20261105-dont-drop",
      "date": "2026-11-05",
      "date_end": null,
      "date_label": "2026-11-05",
      "title": "Don’t Drop · 방어구 무게와 이동 가속, 공격 입력 연결",
      "summary": "방어구 무게로 최대 속도를 계산하고, 입력 경과 시간으로 이동 세기를 조절했다. BP에서 테스트한 공격 요청을 캐릭터 C++ 코드에 연결했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "입력",
        "멀티플레이",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-05.js"
    },
    {
      "id": "20261104-dont-drop",
      "date": "2026-11-04",
      "date_end": null,
      "date_label": "2026-11-04",
      "title": "Don’t Drop · 이동 데이터 적용과 공격 입력 연결",
      "summary": "데이터 테이블에서 이동 값을 읽어 적용했다. 컨트롤러 생성과 입력 설정을 살펴보고, 공격 키를 블루프린트 이벤트에 연결했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "입력",
        "멀티플레이",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-04.js"
    },
    {
      "id": "20261103-dont-drop",
      "date": "2026-11-03",
      "date_end": null,
      "date_label": "2026-11-03",
      "title": "Don’t Drop · 캐릭터 이동 데이터와 Steam 세션 테스트 준비",
      "summary": "이동 속도와 방어구 무게에 따른 보정값을 FPlayerDataRow에 묶었다. 오전 회의 뒤에는 임시 프로젝트의 Steam 세션 설정과 친구 초대 수락 흐름을 살펴봤다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "멀티플레이",
        "협업",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-03.js"
    },
    {
      "id": "20261102-dont-drop",
      "date": "2026-11-02",
      "date_end": null,
      "date_label": "2026-11-02",
      "title": "Don’t Drop · 캐릭터 이동·점프 다이어그램과 구현 범위",
      "summary": "캐릭터 이동·점프와 애니메이션 동기화 흐름을 다이어그램으로 정리하고, 공격 입력을 전투 쪽에 전달하는 범위를 적었다. 팀에서는 Advanced Sessions와 그레이박싱으로 MVP를 준비하기로 했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "설계",
        "협업",
        "캐릭터 이동"
      ],
      "activity": "team",
      "month": "2026-11",
      "file": "data/2026/11/2026-11-02.js"
    },
    {
      "id": "20261030-ch4-team",
      "date": "2026-10-30",
      "date_end": null,
      "date_label": "2026-10-30",
      "title": "Don’t Drop · 게임 규칙 논의와 캐릭터 담당 분배",
      "summary": "팀 회의에서 서바이벌 규칙을 논의하고 캐릭터·조작을 맡았다. 명세 초안에는 전투·장비 담당과 맞춰야 할 값을 적었다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "기획",
        "협업"
      ],
      "activity": "team",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-30.js"
    },
    {
      "id": "20261029-ch4-team",
      "date": "2026-10-29",
      "date_end": null,
      "date_label": "2026-10-29",
      "title": "Don’t Drop · 발제와 첫 기획 회의",
      "summary": "멀티플레이 팀 과제 발제를 듣고 리슨 서버와 UE 5.6을 선택했다. 협업 방식을 맞추고, 상대를 밀어 떨어뜨리는 대전 게임으로 방향을 정했다.",
      "project": "Don’t Drop",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "기획",
        "협업"
      ],
      "activity": "team",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-29.js"
    },
    {
      "id": "20261019-cx",
      "date": "2026-10-19",
      "date_end": null,
      "date_label": "2026-10-19",
      "title": "CX · 프로젝트 설정과 엔진 버전 맞추기",
      "summary": "CX 기본 파일을 Git에 등록하고 엔진 연결을 5.5에서 5.6으로 바꿨다.",
      "project": "CX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "프로젝트 설정",
        "Git"
      ],
      "activity": "personal",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-19.js"
    },
    {
      "id": "20261022-study",
      "date": "2026-10-22",
      "date_end": null,
      "date_label": "2026-10-22",
      "title": "Unreal · 서버 프로세스 디버깅과 DDC 메모",
      "summary": "PID로 서버 프로세스를 구분해 디버거를 연결하는 방법을 적고, 공유 DDC와 실행 파일 로드에 관한 질문을 남겼다.",
      "project": "개인 공부",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "디버깅",
        "프로세스",
        "DDC"
      ],
      "activity": "study",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-22.js"
    },
    {
      "id": "20261026-cx",
      "date": "2026-10-26",
      "date_end": null,
      "date_label": "2026-10-26",
      "title": "CX · 채팅 입력을 서버로 보내기",
      "summary": "채팅 위젯의 엔터 입력과 PlayerController의 서버·클라이언트 RPC를 연결했다. 수신 메시지 표시 함수는 아직 비어 있었다.",
      "project": "CX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "RPC",
        "UI"
      ],
      "activity": "personal",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-26.js"
    },
    {
      "id": "20261027-cx",
      "date": "2026-10-27",
      "date_end": null,
      "date_label": "2026-10-27",
      "title": "CX · 채팅 기록을 새 접속자에게 전달하기",
      "summary": "FChatData와 UChatSubsystem으로 채팅을 보관하고, PostLogin에서 새 플레이어에게 이전 기록을 전달하도록 작성했다.",
      "project": "CX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "RPC",
        "Subsystem"
      ],
      "activity": "personal",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-27.js"
    },
    {
      "id": "20261028-cx",
      "date": "2026-10-28",
      "date_end": null,
      "date_label": "2026-10-28",
      "title": "CX · 서버 실행과 PlayerState 설정 확인",
      "summary": "서버 실행 모드, PlayerState 클래스 지정과 초기화 시점, 맵의 외부 액터 파일을 구분해서 봤다.",
      "project": "CX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "PlayerState",
        "PIE"
      ],
      "activity": "personal",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-28.js"
    },
    {
      "id": "20260930-priest",
      "date": "2026-09-30",
      "date_end": null,
      "date_label": "2026-09-30",
      "title": "Project Priest 돌아보기 정리",
      "summary": "적 AI와 무기 파츠를 만들면서 막혔던 부분과 팀원과 연결했던 작업을 돌아봤다.",
      "project": "ProjectPriest",
      "primary_topic": "project",
      "tags": [
        "Unreal",
        "팀 프로젝트",
        "돌아보기"
      ],
      "activity": "team",
      "month": "2026-09",
      "file": "data/2026/09/2026-09-30.js"
    },
    {
      "id": "20260929-priest",
      "date": "2026-09-29",
      "date_end": null,
      "date_label": "2026-09-29",
      "title": "Project Priest 발표와 마무리",
      "summary": "적 AI와 근접·원거리 몬스터, 무기 파츠를 맡았던 Project Priest 발표를 마쳤다.",
      "project": "ProjectPriest",
      "primary_topic": "project",
      "tags": [
        "Unreal",
        "팀 프로젝트",
        "발표"
      ],
      "activity": "team",
      "month": "2026-09",
      "file": "data/2026/09/2026-09-29.js"
    },
    {
      "id": "20260928-priest",
      "date": "2026-09-28",
      "date_end": null,
      "date_label": "2026-09-28",
      "month": "2026-09",
      "title": "플레이 영상 정리",
      "summary": "플레이 영상에 일반 전투와 인벤토리 화면, 구역 이동과 보스전이 담겼다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "시연 영상"
      ],
      "file": "data/2026/09/2026-09-28.js",
      "activity": "team"
    },
    {
      "id": "20260612-001",
      "date": "2026-06-12",
      "date_end": null,
      "date_label": "2026-06-12",
      "month": "2026-06",
      "title": "변수와 자료형 기초",
      "summary": "OT를 듣고 Unreal 5.5.4를 설치한 뒤 변수와 기본 자료형을 처음 봤다.",
      "project": "Basecamp",
      "primary_topic": "cpp",
      "tags": [
        "C++",
        "자료형",
        "변수",
        "개념정리"
      ],
      "file": "data/2026/06/2026-06-12.js",
      "activity": "study"
    },
    {
      "id": "20260615-001",
      "date": "2026-06-15",
      "date_end": null,
      "date_label": "2026-06-15",
      "month": "2026-06",
      "title": "Unreal Engine과 Blueprint 첫 경험",
      "summary": "Is Valid, Output Log, Collision을 처음 보고 Fab 무료 에셋으로 발판을 배치해 봤다.",
      "project": "Basecamp",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습"
      ],
      "file": "data/2026/06/2026-06-15.js",
      "activity": "study"
    },
    {
      "id": "20260616-001",
      "date": "2026-06-16",
      "date_end": null,
      "date_label": "2026-06-16",
      "month": "2026-06",
      "title": "플랫폼 생성과 Timer 제어",
      "summary": "발판이 첫 발판 기준으로 사라지던 문제를 Set Timer by Event와 Timer 초기화로 고쳤다.",
      "project": "Basecamp",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습",
        "시행착오",
        "디버깅"
      ],
      "file": "data/2026/06/2026-06-16.js",
      "activity": "study"
    },
    {
      "id": "20260617-001",
      "date": "2026-06-17",
      "date_end": null,
      "date_label": "2026-06-17",
      "month": "2026-06",
      "title": "게임에서 캐릭터와 오브젝트 동작 살펴보기",
      "summary": "게임에서 할 수 있는 행동과 상태 변화, 적·벽·발판 같은 Actor의 역할을 나눠 적었다.",
      "project": "Basecamp",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "개념정리",
        "Actor"
      ],
      "file": "data/2026/06/2026-06-17.js",
      "activity": "study"
    },
    {
      "id": "20260618-001",
      "date": "2026-06-18",
      "date_end": null,
      "date_label": "2026-06-18",
      "month": "2026-06",
      "title": "C++ 첫 프로그램",
      "summary": "C++로 Hello World를 출력하고 변수 선언, cin 입력, if/else 학점 판정까지 써봤다.",
      "project": "Basecamp",
      "primary_topic": "cpp",
      "tags": [
        "C++",
        "변수",
        "자료형",
        "조건문",
        "실습"
      ],
      "file": "data/2026/06/2026-06-18.js",
      "activity": "study"
    },
    {
      "id": "20260619-001",
      "date": "2026-06-19",
      "date_end": null,
      "date_label": "2026-06-19",
      "month": "2026-06",
      "title": "C++ 기본 입출력과 조건 판단 연습",
      "summary": "프로그래머스 기초 입출력·짝홀 문제를 풀며 <<, %, ==를 써봤다.",
      "project": "Basecamp",
      "primary_topic": "cpp",
      "tags": [
        "C++",
        "조건문",
        "자료형",
        "실습",
        "시행착오"
      ],
      "file": "data/2026/06/2026-06-19.js",
      "activity": "study"
    },
    {
      "id": "20260622-001",
      "date": "2026-06-22",
      "date_end": null,
      "date_label": "2026-06-22",
      "month": "2026-06",
      "title": "조건문과 반복문 복습",
      "summary": "&&·||·!와 비교 연산자로 HP 상태를 나누고, for·while과 break, 구구단으로 반복문을 연습했다.",
      "project": "Basecamp",
      "primary_topic": "cpp",
      "tags": [
        "C++",
        "조건문",
        "반복문",
        "실습",
        "복습"
      ],
      "file": "data/2026/06/2026-06-22.js",
      "activity": "study"
    },
    {
      "id": "20260623-001",
      "date": "2026-06-23",
      "date_end": null,
      "date_label": "2026-06-23",
      "month": "2026-06",
      "title": "E키 문 상호작용 구현 시도",
      "summary": "발판 스폰을 바꿔 3초 뒤 다시 생기는 문을 만들었다. E키로 문을 여는 기능은 못 끝냈다.",
      "project": "Basecamp",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습",
        "시행착오"
      ],
      "file": "data/2026/06/2026-06-23.js",
      "activity": "study"
    },
    {
      "id": "20260624-001",
      "date": "2026-06-24",
      "date_end": null,
      "date_label": "2026-06-24",
      "month": "2026-06",
      "title": "E키 문 상호작용 완성",
      "summary": "Box Overlap과 CanInteract로 문 앞에서만 E키가 먹게 하고, Is Open 값에 따라 열고 닫는 각도를 고르게 했다.",
      "project": "Basecamp",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습",
        "디버깅"
      ],
      "file": "data/2026/06/2026-06-24.js",
      "activity": "study"
    },
    {
      "id": "20260626-001",
      "date": "2026-06-26",
      "date_end": null,
      "date_label": "2026-06-26",
      "month": "2026-06",
      "title": "C 언어와 Unreal Editor 기초",
      "summary": "C 컴파일 흐름과 자료형을 보고, 언리얼에서 시작 맵과 기본 Pawn을 지정한 뒤 Fab 에셋을 배치했다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "C",
        "Unreal",
        "개념정리",
        "실습",
        "자료형",
        "프로젝트 설정"
      ],
      "file": "data/2026/06/2026-06-26.js",
      "activity": "personal"
    },
    {
      "id": "20260629-001",
      "date": "2026-06-29",
      "date_end": null,
      "date_label": "2026-06-29",
      "month": "2026-06",
      "title": "Enhanced Input과 C 연산자",
      "summary": "Enhanced Input으로 이동·시점·조준을 붙이고, C 연산자와 반복문으로 누적 합·곱·최댓값·최솟값을 구해봤다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "C",
        "Unreal",
        "Blueprint",
        "실습",
        "개념정리",
        "입력",
        "반복문"
      ],
      "file": "data/2026/06/2026-06-29.js",
      "activity": "personal"
    },
    {
      "id": "20260630-001",
      "date": "2026-06-30",
      "date_end": null,
      "date_label": "2026-06-30",
      "month": "2026-06",
      "title": "FPS 발사 기능과 C 자료형",
      "summary": "Blueprint로 FPS 발사(연사·사운드·총구 효과·반동·Line Trace)를 만들고, C 자료형과 printf·scanf를 써봤다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "C",
        "Unreal",
        "Blueprint",
        "자료형",
        "실습",
        "시행착오"
      ],
      "file": "data/2026/06/2026-06-30.js",
      "activity": "personal"
    },
    {
      "id": "20260701-001",
      "date": "2026-07-01",
      "date_end": null,
      "date_label": "2026-07-01",
      "month": "2026-07",
      "title": "HUD와 함수 개념",
      "summary": "탄약·체력 HUD와 플레이어를 쫓아와 자폭하는 적을 만들고, C 함수 개념을 처음 봤다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "C",
        "Unreal",
        "Blueprint",
        "함수",
        "실습",
        "UI"
      ],
      "file": "data/2026/07/2026-07-01.js",
      "activity": "personal"
    },
    {
      "id": "20260703-001",
      "date": "2026-07-03",
      "date_end": null,
      "date_label": "2026-07-03",
      "month": "2026-07",
      "title": "아이템과 게임 진행 기능",
      "summary": "FPS에 회복·탄약 아이템, 제한 시간, 클리어·게임 오버 UI, 남은 몬스터 수를 붙였다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습"
      ],
      "file": "data/2026/07/2026-07-03.js",
      "activity": "personal"
    },
    {
      "id": "20260703-002",
      "date": "2026-07-03",
      "date_end": null,
      "date_label": "2026-07-03",
      "month": "2026-07",
      "title": "Actor 배치와 아이템 Spawner",
      "summary": "맵에 Actor를 배치하고 장전과 Item Spawner를 만들어 첫 주 FPS를 마무리했다.",
      "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Blueprint",
        "실습",
        "Actor"
      ],
      "file": "data/2026/07/2026-07-03.js",
      "activity": "personal"
    },
    {
      "id": "20260706-001",
      "date": "2026-07-06",
      "date_end": null,
      "date_label": "2026-07-06",
      "month": "2026-07",
      "title": "C 배열과 포인터",
      "summary": "C 배열·함수·포인터를 다시 보며 값과 주소를 나눠 적고, C++ cin·cout·getline을 써봤다.",
      "project": "C / C++ 기초 학습",
      "primary_topic": "memory",
      "tags": [
        "C",
        "C++",
        "배열",
        "포인터",
        "참조",
        "개념정리"
      ],
      "file": "data/2026/07/2026-07-06.js",
      "activity": "study"
    },
    {
      "id": "20260707-001",
      "date": "2026-07-07",
      "date_end": null,
      "date_label": "2026-07-07",
      "month": "2026-07",
      "title": "스탯 배열과 입력 검증",
      "summary": "스탯 배열에 값을 입력받고 0 이하는 다시 받게 했지만, 문자를 넣으면 정상 동작하지 않는 문제가 남았다.",
      "project": "C / C++ 기초 학습",
      "primary_topic": "memory",
      "tags": [
        "C++",
        "배열",
        "포인터",
        "조건문",
        "실습",
        "디버깅"
      ],
      "file": "data/2026/07/2026-07-07.js",
      "activity": "study"
    },
    {
      "id": "20260708-001",
      "date": "2026-07-08",
      "date_end": null,
      "date_label": "2026-07-08",
      "month": "2026-07",
      "title": "입력 검증과 포인터·참조 실습",
      "summary": "스탯 50포인트 배분 프로그램의 입력 검사를 ValidateInput으로 빼고, cin.fail·clear·ignore로 문자 입력을 걸렀다.",
      "project": "C / C++ 기초 학습",
      "primary_topic": "memory",
      "tags": [
        "C++",
        "포인터",
        "참조",
        "함수",
        "조건문",
        "실습"
      ],
      "file": "data/2026/07/2026-07-08.js",
      "activity": "study"
    },
    {
      "id": "20260709-001",
      "date": "2026-07-09",
      "date_end": null,
      "date_label": "2026-07-09",
      "month": "2026-07",
      "title": "클래스와 객체지향 기초",
      "summary": "class로 데이터와 함수를 묶고 접근 제어, getter·setter, 생성자를 써봤다.",
      "project": "C / C++ 기초 학습",
      "primary_topic": "oop",
      "tags": [
        "C++",
        "클래스",
        "객체",
        "개념정리"
      ],
      "file": "data/2026/07/2026-07-09.js",
      "activity": "study"
    },
    {
      "id": "20260710-001",
      "date": "2026-07-10",
      "date_end": null,
      "date_label": "2026-07-10",
      "month": "2026-07",
      "title": "스택·힙과 동적 메모리",
      "summary": "스택·힙과 new/delete, 댕글링 포인터·메모리 누수를 봤다. 스마트 포인터와 복사는 이해하지 못한 채 적었다.",
      "project": "C / C++ 기초 학습",
      "primary_topic": "memory",
      "tags": [
        "C++",
        "메모리",
        "스마트 포인터",
        "포인터",
        "개념정리"
      ],
      "file": "data/2026/07/2026-07-10.js",
      "activity": "study"
    },
    {
      "id": "20260712-001",
      "date": "2026-07-12",
      "date_end": "2026-07-13",
      "date_label": "2026-07-12 ~ 2026-07-13",
      "month": "2026-07",
      "title": "함수 오버로딩과 타입 변환",
      "summary": "함수 오버로딩과 호출 순서(정확한 일치 → 승격 → 표준 변환 → 사용자 정의 변환)를 적고 함수 템플릿을 처음 봤다.",
      "project": "개인 TextRPG",
      "primary_topic": "oop",
      "tags": [
        "C++",
        "함수",
        "오버로딩",
        "타입 변환",
        "템플릿",
        "개념정리"
      ],
      "file": "data/2026/07/2026-07-12_2026-07-13.js",
      "activity": "personal"
    },
    {
      "id": "20260714-001",
      "date": "2026-07-14",
      "date_end": null,
      "date_label": "2026-07-14",
      "month": "2026-07",
      "title": "Player 포인터와 직업 선택",
      "summary": "직업 선택에 따라 직업 객체를 new로 만들어 Player*에 넣고, 이를 위해 Player에 넣었던 함수를 main으로 다시 꺼냈다.",
      "project": "개인 TextRPG",
      "primary_topic": "oop",
      "tags": [
        "C++",
        "포인터",
        "클래스",
        "상속",
        "다형성",
        "실습",
        "프로젝트"
      ],
      "file": "data/2026/07/2026-07-14.js",
      "activity": "personal"
    },
    {
      "id": "20260715-001",
      "date": "2026-07-15",
      "date_end": null,
      "date_label": "2026-07-15",
      "month": "2026-07",
      "title": "JobSelection과 상속·다형성 적용",
      "summary": "JobSelection이 직업 객체를 Player*로 돌려주게 바꾸고, 안내 문구도 입력받은 이름을 쓰게 했다.",
      "project": "개인 TextRPG",
      "primary_topic": "oop",
      "tags": [
        "C++",
        "상속",
        "다형성",
        "포인터",
        "함수",
        "실습",
        "프로젝트"
      ],
      "file": "data/2026/07/2026-07-15.js",
      "activity": "personal"
    },
    {
      "id": "20260716-001",
      "date": "2026-07-16",
      "date_end": null,
      "date_label": "2026-07-16",
      "month": "2026-07",
      "title": "함수 템플릿과 템플릿 클래스",
      "summary": "함수 템플릿으로 배열 출력·값 교환 함수를 만들고, Array 템플릿 클래스의 객체 생성 문법에서 실수했다.",
      "project": "개인 TextRPG",
      "primary_topic": "oop",
      "tags": [
        "C++",
        "템플릿",
        "함수",
        "클래스",
        "자료형",
        "실습"
      ],
      "file": "data/2026/07/2026-07-16.js",
      "activity": "personal"
    },
    {
      "id": "20260717-001",
      "date": "2026-07-17",
      "date_end": null,
      "date_label": "2026-07-17",
      "month": "2026-07",
      "title": "STL과 vector 기초",
      "summary": "STL 구성과 vector의 추가·삭제·크기 확인을 처음 써보고, 2차원 vector와 map을 이어서 봤다.",
      "project": "개인 TextRPG",
      "primary_topic": "stl",
      "tags": [
        "C++",
        "STL",
        "자료구조",
        "실습",
        "프로젝트"
      ],
      "file": "data/2026/07/2026-07-17.js",
      "activity": "personal"
    },
    {
      "id": "20260727-001",
      "date": "2026-07-27",
      "date_end": null,
      "date_label": "2026-07-27",
      "month": "2026-07",
      "title": "STL vector와 map 복습",
      "summary": "vector, 2차원 vector와 map의 기본 사용법을 다시 봤다.",
      "project": "개인 TextRPG",
      "primary_topic": "stl",
      "tags": [
        "C++",
        "STL",
        "자료구조",
        "vector",
        "map",
        "복습"
      ],
      "file": "data/2026/07/2026-07-27.js",
      "activity": "personal"
    },
    {
      "id": "20260728-001",
      "date": "2026-07-28",
      "date_end": null,
      "date_label": "2026-07-28",
      "month": "2026-07",
      "title": "map과 auto, range-for",
      "summary": "map에 insert와 make_pair로 값을 넣고 first로 key, second로 value를 읽었다.",
      "project": "개인 TextRPG",
      "primary_topic": "stl",
      "tags": [
        "C++",
        "STL",
        "자료구조",
        "map",
        "실습",
        "프로젝트"
      ],
      "file": "data/2026/07/2026-07-28.js",
      "activity": "personal"
    },
    {
      "id": "20260729-001",
      "date": "2026-07-29",
      "date_end": null,
      "date_label": "2026-07-29",
      "month": "2026-07",
      "title": "팀 TextRPG 시작과 Logger 구조",
      "summary": "Google C++ Style Guide로 이름 규칙을 정하고, main 구성과 게임 전체 흐름을 팀과 논의했다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "프로젝트",
        "협업",
        "클래스",
        "구조체",
        "개념정리"
      ],
      "file": "data/2026/07/2026-07-29.js",
      "activity": "team"
    },
    {
      "id": "20260730-001",
      "date": "2026-07-30",
      "date_end": null,
      "date_label": "2026-07-30",
      "month": "2026-07",
      "title": "Logger와 게임 데이터 집계",
      "summary": "Logger 기록을 연결하고, 브랜치 흐름을 맞추고, 콘솔 한글 깨짐을 UTF-8 설정으로 고쳤다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "프로젝트",
        "협업",
        "클래스",
        "static",
        "map",
        "실습"
      ],
      "file": "data/2026/07/2026-07-30.js",
      "activity": "team"
    },
    {
      "id": "20260731-001",
      "date": "2026-07-31",
      "date_end": null,
      "date_label": "2026-07-31",
      "month": "2026-07",
      "title": "Shop과 unique_ptr을 이용한 Item 관리",
      "summary": "상점 구매를 인벤토리와 연결하고 Item을 std::unique_ptr로 관리했다. 판매까지는 끝내지 못했다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "STL",
        "스마트 포인터",
        "unique_ptr",
        "클래스",
        "상속",
        "프로젝트",
        "협업"
      ],
      "file": "data/2026/07/2026-07-31.js",
      "activity": "team"
    },
    {
      "id": "20260803-001",
      "date": "2026-08-03",
      "date_end": null,
      "date_label": "2026-08-03",
      "month": "2026-08",
      "title": "Shop과 Item 구조 리팩터링",
      "summary": "Item 클래스를 상점에서 떼어 std::unique_ptr<Item>으로 관리하고, 판매 기능을 이어서 고쳤다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "클래스",
        "상속",
        "다형성",
        "STL",
        "스마트 포인터",
        "unique_ptr",
        "리팩터링",
        "프로젝트"
      ],
      "file": "data/2026/08/2026-08-03.js",
      "activity": "team"
    },
    {
      "id": "20260805-001",
      "date": "2026-08-05",
      "date_end": null,
      "date_label": "2026-08-05",
      "month": "2026-08",
      "title": "팀 프로젝트 협업과 Git 경험 회고",
      "summary": "첫 팀 프로젝트를 마치고 KPT 회고를 남겼다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "Git",
        "협업",
        "프로젝트",
        "시행착오",
        "복습"
      ],
      "file": "data/2026/08/2026-08-05.js",
      "activity": "team"
    },
    {
      "id": "20260810-001",
      "date": "2026-08-10",
      "date_end": null,
      "date_label": "2026-08-10",
      "month": "2026-08",
      "title": "Unreal C++ AItem 헤더 구조",
      "summary": "AItem 헤더에서 include 순서, 로그 카테고리, 컴포넌트 변수, 생명주기 함수 선언을 봤다.",
      "project": null,
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "클래스",
        "컴포넌트",
        "개념정리"
      ],
      "file": "data/2026/08/2026-08-10.js",
      "activity": "study"
    },
    {
      "id": "20260812-001",
      "date": "2026-08-12",
      "date_end": null,
      "date_label": "2026-08-12",
      "month": "2026-08",
      "title": "Unreal C++ Item 액터 이동과 매크로",
      "summary": "Item이 회전하며 위아래로 움직이게 만들고, 여러 Item이 한곳으로 모이던 원인을 BeginPlay에서 찾았다.",
      "project": null,
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Actor",
        "컴포넌트",
        "디버깅",
        "개념정리"
      ],
      "file": "data/2026/08/2026-08-12.js",
      "activity": "study"
    },
    {
      "id": "20260904-priest",
      "date": "2026-09-04",
      "date_end": null,
      "date_label": "2026-09-04",
      "month": "2026-09",
      "title": "적 캐릭터와 AI 컨트롤러의 기본 구조",
      "summary": "근거리·원거리 적 클래스를 나누고 몬스터를 제어할 MonsterAIController를 추가했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI"
      ],
      "file": "data/2026/09/2026-09-04.js",
      "activity": "team"
    },
    {
      "id": "20260907-priest",
      "date": "2026-09-07",
      "date_end": null,
      "date_label": "2026-09-07",
      "month": "2026-09",
      "title": "Behavior Tree와 Blackboard로 AI 흐름 연결",
      "summary": "Behavior Tree와 Blackboard로 몬스터 AI의 시작 부분을 붙였다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "Behavior Tree",
        "Blackboard"
      ],
      "file": "data/2026/09/2026-09-07.js",
      "activity": "team"
    },
    {
      "id": "20260908-priest",
      "date": "2026-09-08",
      "date_end": null,
      "date_label": "2026-09-08",
      "month": "2026-09",
      "title": "순찰 위치 찾기와 시야로 플레이어 감지",
      "summary": "랜덤 순찰 Task를 추가하고, 플레이어 감지를 AI Perception 시각 감지로 바꿨다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "AI Perception"
      ],
      "file": "data/2026/09/2026-09-08.js",
      "activity": "team"
    },
    {
      "id": "20260909-priest",
      "date": "2026-09-09",
      "date_end": null,
      "date_label": "2026-09-09",
      "month": "2026-09",
      "title": "플레이어 추적과 추적 실패 이후 행동",
      "summary": "플레이어 추적과 놓쳤을 때 처리, TakeDamage를 연결하고 uproject 충돌을 풀어 병합했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI"
      ],
      "file": "data/2026/09/2026-09-09.js",
      "activity": "team"
    },
    {
      "id": "20260910-priest",
      "date": "2026-09-10",
      "date_end": "2026-09-11",
      "date_label": "2026-09-10 ~ 2026-09-11",
      "month": "2026-09",
      "title": "몬스터 공격 사거리와 근거리 피해 판정",
      "summary": "공격 거리 Decorator와 공격 함수를 만들고, 다음 날 양손 충돌 영역으로 근거리 피해를 보강했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "Collision"
      ],
      "file": "data/2026/09/2026-09-10_2026-09-11.js",
      "activity": "team"
    },
    {
      "id": "20260914-priest",
      "date": "2026-09-14",
      "date_end": null,
      "date_label": "2026-09-14",
      "month": "2026-09",
      "title": "몬스터 스탯 DataTable 전환과 사망 처리",
      "summary": "몬스터 수치를 생성자에서 DataTable 행으로 옮기고, 사망 처리와 아이템 드롭을 이어서 작업했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블"
      ],
      "file": "data/2026/09/2026-09-14.js",
      "activity": "team"
    },
    {
      "id": "20260915-priest",
      "date": "2026-09-15",
      "date_end": null,
      "date_label": "2026-09-15",
      "month": "2026-09",
      "title": "몬스터 사망 후 이동을 멈추도록 수정",
      "summary": "죽은 몬스터가 계속 움직이던 문제와, 원거리 몬스터가 눈앞에서 공격하던 문제를 고쳤다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI",
        "디버깅"
      ],
      "file": "data/2026/09/2026-09-15.js",
      "activity": "team"
    },
    {
      "id": "20260917-priest",
      "date": "2026-09-17",
      "date_end": "2026-09-18",
      "date_label": "2026-09-17 ~ 2026-09-18",
      "month": "2026-09",
      "title": "파츠 정보를 DataTable과 GameInstance에 보관",
      "summary": "인벤토리가 모든 역할을 맡지 않도록 파츠 구조를 PartData·PartInstance·PartManager로 나눴다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "데이터 테이블"
      ],
      "file": "data/2026/09/2026-09-17_2026-09-18.js",
      "activity": "team"
    },
    {
      "id": "20260921-priest",
      "date": "2026-09-21",
      "date_end": "2026-09-23",
      "date_label": "2026-09-21 ~ 2026-09-23",
      "month": "2026-09",
      "title": "파츠 참조와 근접 공격 연결",
      "summary": "파츠 참조를 GameInstance에서 PartSubsystem으로 합치고, 근접 몬스터의 공격 범위와 Notify 피해를 연결했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "Blueprint",
        "AI",
        "디버깅"
      ],
      "file": "data/2026/09/2026-09-21_2026-09-23.js",
      "activity": "team"
    },
    {
      "id": "20260924-priest-concepts",
      "date": "2026-09-24",
      "date_end": null,
      "date_label": "2026-09-24",
      "month": "2026-09",
      "title": "Behavior Tree 구성요소 역할 나누기",
      "summary": "Behavior Tree 안의 Composite, Task, Decorator, Service를 나누고 AI Perception과 Blackboard가 연결되는 위치를 봤다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "AI",
        "Behavior Tree",
        "Blackboard",
        "개념정리"
      ],
      "file": "data/2026/09/2026-09-24_2026-09-25.js",
      "activity": "team"
    },
    {
      "id": "20260925-priest-ai",
      "date": "2026-09-25",
      "date_end": null,
      "date_label": "2026-09-25",
      "month": "2026-09",
      "title": "감지 상실 처리와 근접 공격 판정 점검",
      "summary": "시야가 끊겼을 때 Player를 바로 지우는 흐름을 다시 보고, 간헐적으로 빠지는 근접 공격 판정은 Collision의 높이와 실제 Overlap을 확인했다.",
      "project": "ProjectPriest",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "AI Perception",
        "Collision",
        "디버깅"
      ],
      "file": "data/2026/09/2026-09-24_2026-09-25.js",
      "activity": "team"
    },
    {
      "id": "20260802-shop",
      "date": "2026-08-02",
      "date_end": null,
      "date_label": "2026-08-02",
      "month": "2026-08",
      "title": "아이템 판매 기능 추가",
      "summary": "상점에 판매를 추가하고 구매·판매 화면과 인벤토리 표시를 나눴다. 판매 수정은 다음 날까지 이어졌다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "상점"
      ],
      "file": "data/2026/08/2026-08-02.js",
      "activity": "team"
    },
    {
      "id": "note-tem-014",
      "date": "2026-08-10",
      "date_end": "2026-09-02",
      "date_label": "2026-08-10 ~ 2026-09-02 · 관련 수업·프로젝트 기간",
      "month": "project-period",
      "title": "Unreal 빌드와 매크로 수업 메모",
      "summary": "Unreal 분반 수업에서 리플렉션, UBT·UHT, GC를 보고 UCLASS·UPROPERTY의 역할을 적었다.",
      "project": null,
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "빌드"
      ],
      "file": "data/undated/unreal-build-and-macros.js",
      "activity": "study"
    },
    {
      "id": "note-tem-011",
      "date": "2026-09-04",
      "date_end": "2026-09-25",
      "date_label": "2026-09-04 ~ 2026-09-25 · 관련 프로젝트 기간",
      "month": "project-period",
      "title": "인벤토리·파츠·무기의 역할 분리 고민",
      "summary": "파츠 시스템을 설계하다 인벤토리가 보관부터 장착·적용까지 다 맡으면 역할이 섞인다고 보고, 보관과 장착·적용을 나누기로 했다.",
      "project": "ProjectPriest",
      "primary_topic": "oop",
      "tags": [
        "Unreal",
        "설계"
      ],
      "file": "data/undated/inventory-parts-and-weapons.js",
      "activity": "team"
    },
    {
      "id": "note-tem-004",
      "date": "2026-08-01",
      "date_end": null,
      "date_label": "2026-08-01",
      "month": "2026-08",
      "title": "아이템 가격과 판매 화면",
      "summary": "아이템 가치를 판매가 기준으로 잡고 구매 가격을 3배로 바꾼 뒤, 판매창을 어디에 둘지 고민했다.",
      "project": "팀 TextRPG",
      "primary_topic": "project",
      "tags": [
        "C++",
        "상점"
      ],
      "file": "data/2026/08/2026-08-01.js",
      "activity": "team"
    },
    {
      "id": "20260818-ch3",
      "date": "2026-08-18",
      "date_end": "2026-08-23",
      "date_label": "2026-08-18 ~ 2026-08-23",
      "month": "2026-08",
      "title": "CH3 개인 프로젝트 · 입력과 아이템 구조",
      "summary": "이동·카메라와 코인·회복·지뢰 아이템을 만들고, 공통 부분을 BaseItem과 ItemInterface로 묶었다.",
      "project": "챕터 3 개인 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "개인 프로젝트",
        "입력",
        "Actor"
      ],
      "file": "data/2026/08/2026-08-18_2026-08-23.js",
      "project_part": "CH3",
      "activity": "personal"
    },
    {
      "id": "20260825-ch3",
      "date": "2026-08-25",
      "date_end": "2026-08-30",
      "date_label": "2026-08-25 ~ 2026-08-30",
      "month": "2026-08",
      "title": "CH3 개인 프로젝트 · 게임 진행과 HUD 연결",
      "summary": "확률 스폰, GameState 타이머, HUD와 메뉴를 연결해 게임 한 판의 흐름으로 묶었다.",
      "project": "챕터 3 개인 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "개인 프로젝트",
        "UI",
        "데이터 테이블"
      ],
      "file": "data/2026/08/2026-08-25_2026-08-30.js",
      "project_part": "CH3",
      "activity": "personal"
    },
    {
      "id": "20260902-ch3",
      "date": "2026-09-02",
      "date_end": null,
      "date_label": "2026-09-02",
      "month": "2026-09",
      "title": "CH3 개인 프로젝트 · 웨이브 추가",
      "summary": "웨이브 시간을 레벨 시간과 나누고, 시간이 끝나거나 코인을 다 모으면 같은 EndWave로 들어가게 했다.",
      "project": "챕터 3 개인 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "개인 프로젝트",
        "웨이브"
      ],
      "file": "data/2026/09/2026-09-02.js",
      "project_part": "CH3",
      "activity": "personal"
    },
    {
      "id": "project-ch3-1",
      "date": "2026-08-10",
      "date_end": "2026-09-02",
      "date_label": "2026-08-10 ~ 2026-09-02 · 관련 프로젝트 기간",
      "month": "project-period",
      "title": "CH3_1 · 이동·회전 액터 실습",
      "summary": "MovingActor는 X축 왕복, UpActor는 회전하게 만들고 속도·경계값을 UPROPERTY로 열었다.",
      "project": "챕터 3 개인 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "개인 프로젝트",
        "Actor",
        "컴포넌트"
      ],
      "file": "data/project-period/ch3-moving-platforms.js",
      "project_part": "CH3_1",
      "activity": "personal"
    },
    {
      "id": "project-ch3-2",
      "date": "2026-08-10",
      "date_end": "2026-09-02",
      "date_label": "2026-08-10 ~ 2026-09-02 · 관련 프로젝트 기간",
      "month": "project-period",
      "title": "CH3_2 · Pawn 입력과 드론·카메라 분리",
      "summary": "Pawn 이동에서 시작해 카메라 Yaw 기준으로 움직이고 FInterpTo로 기울어지는 Drone까지 만들었다.",
      "project": "챕터 3 개인 프로젝트",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "C++",
        "개인 프로젝트",
        "입력"
      ],
      "file": "data/project-period/ch3-pawn-input-and-camera.js",
      "project_part": "CH3_2",
      "activity": "personal"
    },
    {
      "id": "20261001-study",
      "date": "2026-10-01",
      "date_end": null,
      "date_label": "2026-10-01",
      "title": "CH4 멀티플레이 발제와 SourceTree 사용",
      "summary": "CH4 발제를 들으며 서버와 클라이언트가 맡을 일을 나눠 봤다. SourceTree로 TIL을 업로드하고 강의 자료의 브랜치를 오가 봤다.",
      "project": "개인 공부",
      "primary_topic": "unreal",
      "tags": [
        "C++",
        "Unreal",
        "멀티플레이",
        "Git",
        "SourceTree"
      ],
      "activity": "study",
      "file": "data/2026/10/2026-10-01.js",
      "month": "2026-10"
    },
    {
      "id": "20261002-chatx",
      "date": "2026-10-02",
      "date_end": null,
      "date_label": "2026-10-02",
      "title": "ChatX · Build.cs와 헤더 경로 따라가기",
      "summary": "Dependency와 IncludePaths를 구분하고, 파일 위치를 바꾸면서 헤더를 찾는 경로와 C++ 빌드 흐름을 살펴봤다.",
      "project": "ChatX",
      "primary_topic": "unreal",
      "activity": "personal",
      "tags": [
        "Unreal",
        "C++",
        "Build.cs",
        "헤더",
        "빌드"
      ],
      "file": "data/2026/10/2026-10-02.js",
      "month": "2026-10"
    },
    {
      "id": "20261005-chatx",
      "date": "2026-10-05",
      "date_end": null,
      "date_label": "2026-10-05",
      "title": "ChatX · 서버 종류와 클라이언트 접속 흐름",
      "summary": "P2P·리슨·전용 서버를 구분하고, 클라이언트가 접속할 때 어떤 객체와 정보가 필요한지 메모했다.",
      "project": "ChatX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "서버",
        "복제"
      ],
      "activity": "personal",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-05.js"
    },
    {
      "id": "20261006-chatx",
      "date": "2026-10-06",
      "date_end": null,
      "date_label": "2026-10-06",
      "title": "ChatX · 전용 서버 설정과 로컬 UI 구분",
      "summary": "개인 화면에만 UI를 띄우려고 IsLocalController()를 보고, PIE 실행 설정과 NetDriver의 연결 구조를 따라갔다.",
      "project": "ChatX",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "PIE",
        "NetMode",
        "UI"
      ],
      "activity": "personal",
      "file": "data/2026/10/2026-10-06.js",
      "month": "2026-10"
    },
    {
      "file": "data/2026/10/2026-10-07.js",
      "month": "2026-10",
      "id": "20261007-chatx",
      "date": "2026-10-07",
      "date_end": null,
      "date_label": "2026-10-07",
      "title": "ChatX · Owner를 따라 플레이어 연결 찾기",
      "summary": "NetDriver의 연결 구조를 다시 보고, 무기에서 Pawn과 PlayerController를 거쳐 연결을 찾는 코드를 따라갔다.",
      "project": "ChatX",
      "primary_topic": "unreal",
      "activity": "personal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "NetConnection",
        "Ownership"
      ]
    },
    {
      "file": "data/2026/10/2026-10-08.js",
      "month": "2026-10",
      "id": "20261008-chatx",
      "date": "2026-10-08",
      "date_end": null,
      "date_label": "2026-10-08",
      "title": "ChatX · NetMode에서 NetRole로 이어 보기",
      "summary": "월드를 구분하는 NetMode와 액터의 역할을 나타내는 NetRole을 이어서 보고, LocalRole·RemoteRole과 두 Proxy를 나눠 적었다.",
      "project": "ChatX",
      "primary_topic": "unreal",
      "activity": "personal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "NetRole",
        "NetMode"
      ]
    },
    {
      "id": "20261011-chatx",
      "date": "2026-10-11",
      "date_end": null,
      "date_label": "2026-10-11",
      "title": "ChatX · Pawn 빙의 전후의 역할 로그",
      "project": "ChatX",
      "primary_topic": "unreal",
      "activity": "personal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "NetRole",
        "Possess"
      ],
      "summary": "Pawn에 로그를 남겨 빙의 전후의 역할을 비교했다. 서버의 LocalRole은 그대로이고 RemoteRole이 바뀌었다.",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-11.js"
    },
    {
      "id": "20261012-chatx",
      "date": "2026-10-12",
      "date_end": null,
      "date_label": "2026-10-12",
      "title": "ChatX · RPC로 채팅 전달과 프로퍼티 복제",
      "project": "ChatX",
      "primary_topic": "unreal",
      "activity": "personal",
      "tags": [
        "Unreal",
        "멀티플레이",
        "RPC",
        "Ownership",
        "Replication"
      ],
      "summary": "PlayerController별 채팅 전달에서 GameMode의 숫자 야구 판정으로 연결하고, 플레이어 이름·시도 횟수·알림 문구를 복제하는 코드를 넣었다.",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-12.js"
    },
    {
      "id": "20261019-study",
      "date": "2026-10-19",
      "date_end": null,
      "date_label": "2026-10-19",
      "title": "Unreal · Config와 빌드 구성 살펴보기",
      "summary": "Base·Default와 플랫폼별 설정을 보고, Development·DebugGame·Shipping 및 Editor가 붙는 경우를 나눠 적었다. 머티리얼과 HLSL도 참고로 메모했다.",
      "project": "개인 공부",
      "primary_topic": "unreal",
      "tags": [
        "Unreal",
        "Config",
        "빌드",
        "머티리얼"
      ],
      "activity": "study",
      "month": "2026-10",
      "file": "data/2026/10/2026-10-19.js"
    }
  ]
};

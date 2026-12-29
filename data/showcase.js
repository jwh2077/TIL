/* Project case studies shown on the home page and in the remaining case pages (ChatX, 제13 던전).
   Text lives here, not in the screen code (assets/career-showcase.js), so it survives screen changes. */
window.TIL_SHOWCASE_DATA=[
  {
    "homeStory": {
      "linkLabel": "적 AI 구현 과정",
      "title": "테스트는 모두 통과했는데 게임을 켜면 적이 가만히 서 있던 문제",
      "record": "20261206-final-enemy-ai",
      "text": "이동 컴포넌트가 높이를 고정하면서 바닥에 붙은 적이 옆으로 가지 못했습니다. 빈 시험 세계에는 바닥이 없어 자동화 테스트가 놓친 경우였습니다."
    },
    "id": "case-final",
    "merged": true,
    "index": "00",
    "title": "최종 프로젝트",
    "kind": "팀 프로젝트 · 6명",
    "status": "진행 중 · M0 완료",
    "period": "2026.12",
    "engine": "Unreal Engine 5.8 · C++ · GAS",
    "role": "적 AI · 던전 웨이브 · 보스 패턴",
    "lead": "컨트롤러 없는 적 폰과 GAS로 적 AI를 만들고, 웨이브와 보스 소환까지 이어지는 전투 흐름을 맡았습니다. 코드는 대부분 Claude Code가 작성했고, 구조 선택과 PIE 확인은 제가 했습니다.",
    "summary": "적 공통 AI, 던전 웨이브, 적 분노, 보스 패턴, 자원 드롭·줍기를 만들어 M0까지 dev에 병합했습니다.",
    "tags": [
      "GAS",
      "NavMesh",
      "Subsystem"
    ],
    "project": "final-project",
    "own": [
      "적 폰과 대상 고르기·이동·두뇌 컴포넌트",
      "던전 웨이브와 보스 소환 요청",
      "적 분노·보스 패턴·자원 드롭"
    ],
    "challenge": "몬스터 종류가 늘어날 것을 고려한 구조가 필요했고, 다른 담당의 코드와 명세에 닿는 부분이 많았습니다.",
    "approach": "두뇌를 인터페이스로 두고 행동은 부품으로 끼웠습니다. 다른 담당 코드에 닿는 부분은 명세 변경과 확인 요청을 먼저 거쳤습니다.",
    "measured": {
      "summary": "몬스터마다 길을 따로 찾으면 무거울 것 같아, 대상이 움직이거나 길이 막혔을 때만 찾도록 정했습니다. 적 8마리가 함께 움직일 때 평균 59.8 FPS였습니다(상한 60, 에디터에서 10.14초).",
      "caption": "2026.12.07~12.09 · 에디터 PIE 로그와 명령줄 자동화 테스트 · 팀 저장소는 비공개",
      "columns": [
        "확인 항목",
        "조건",
        "결과"
      ],
      "rows": [
        [
          "적 8마리 동시 이동",
          "에디터 PIE · 상한 60 FPS · 10.14초",
          "607프레임 · 평균 59.8 FPS"
        ],
        [
          "1층 전체 진행",
          "PIE · 전투방 4 · 휴식방 · 보스방",
          "방마다 웨이브 수·적 수가 데이터와 같고 판 종료까지 진행"
        ],
        [
          "팀 전체 자동화 테스트",
          "PR 전 · 최신 dev 병합 뒤",
          "197개 · 317개 · 356개 모두 통과"
        ]
      ]
    },
    "outcome": "M0 동안 적 공통 AI, 던전 웨이브, 번호로 적 찾기, 적 분노, 보스 패턴, 자원 드롭·줍기를 만들어 PR 6개를 dev에 병합했습니다. 12월 10일 M0 Shipping 빌드로 팀 테스트를 했습니다.",
    "caution": "FPS는 에디터 PIE 한 번의 평균이며 프레임별 Game 시간은 기록하지 못했습니다. 적 분노는 실제 게임에서 관측하지 못했고, 영주 감지는 감지 범위가 정해지지 않아 만들지 않았습니다. 공격 예고는 표시 방식이 정해지지 않아 신호만 만들었습니다. 팀 저장소가 비공개라 코드와 로그는 공개 링크로 확인할 수 없습니다.",
    "steps": [
      [
        "구조 설계",
        "적 폰·컴포넌트·GAS의 역할을 나눴습니다."
      ],
      [
        "웨이브",
        "계산 모델과 띄우는 부분을 나눴습니다."
      ],
      [
        "검수",
        "PIE와 자동화 테스트로 확인했습니다."
      ]
    ],
    "evidence": "12월 5~10일 작업 기록 · 팀 작업 카드 · 본인 커밋",
    "record": "20261207-final-enemy-ai-wave"
  },
  {
    homeStory:{linkLabel:'공격 판정 조사 과정',title:'몬스터가 때리는 모션은 나오는데 피해가 안 들어가던 문제',text:'공격 대상과 Notify 실행 시점, 충돌 범위를 나눠 살폈습니다. 제가 맡은 근접 적은 사거리 진입 시 대상을 기억하고, 공격 Notify에서 피해를 줍니다. 종료 후 같은 전방 거리(95 cm), 고정 30 Hz로 비교했을 때 손 Sphere는 50회 중 24회, 루트 Box는 50회 모두 피해가 들어갔습니다.'},
    id:'case-priest',merged:true,index:'02',title:'Project Priest',kind:'팀 액션 게임 · 4명',status:'발표 완료',
    period:'2026.09',engine:'Unreal Engine 5 · C++',role:'적 AI · 무기 파츠 · UI 데이터 연동',
    lead:'공격 모션은 나오는데 피해가 들어가지 않던 문제를 추적했습니다. 적 전방 95 cm·고정 30 Hz 자동화 테스트에서 손 Sphere는 50회 중 24회(48%), 바꾼 루트 Box는 50회 중 50회(100%) 피해가 들어갔습니다.',
    summary:'순찰부터 추적·공격까지 이어지는 AI와 무기 파츠 정보를 게임 및 UI에 전달하는 기능을 담당했습니다.',
    tags:['Behavior Tree','Blackboard','DataTable'],
    project:'priest',
    own:['근접·원거리 적의 순찰, 감지, 추적, 공격 조건 연결','파츠 장착과 능력치 데이터·UI 연동','공격 판정 및 사망 Mesh 처리 점검'],
    challenge:'공격 애니메이션은 실행되지만 조건에 따라 피해가 적용되지 않았습니다. AI는 플레이어를 놓친 순간 대상 정보를 비우면 전투 흐름이 갑자기 끊기는 문제도 있었습니다.',
    approach:'Behavior Tree와 Blackboard의 조건을 나눠 확인하고, 공격에서는 Box Overlap, 저장된 대상, Anim Notify 실행 시점을 순서대로 점검했습니다. 충돌 Box의 높이를 조정했을 때 판정이 더 안정적으로 들어오는 현상을 확인했습니다. Notify 순간에 겹침 검사가 비는 경우가 잦다고 판단해, 손 Sphere 검사 대신 사거리 안의 플레이어를 미리 기억해 두는 방식으로 바꿨습니다. 파츠 정보는 메뉴에서 장착한 상태가 게임 시작 후에도 유지되도록 GameInstanceSubsystem에 두었습니다.',
    // 2026-12-04 automation test, same numbers as career/portfolio.md. `summary` explains the result in words;
    // the table keeps the compared conditions next to each value so numbers never appear without context.
    measured:{
      summary:'때리는 순간에만 닿았는지 보니 프레임 사이에 놓치고 있었습니다. 플레이어가 사거리에 들어온 것을 미리 기억해 두게 바꿨고, 같은 테스트에서 48~76%만 들어가던 피해가 모두 들어갔습니다.',
      caption:'2026.12.04 자동화 테스트 · 플레이어를 적 앞 95 cm에 두고 조건마다 약 50회 공격 Notify 발생',
      columns:['조건','손 Sphere (변경 전)','루트 Box (변경 후)'],
      rows:[['멈춰 있는 플레이어 · 고정 120·60·30·15 Hz','48~76%','각 조건 50회 중 50회 (100%)'],['공격 중 범위로 걸어 들어올 때 · 60 Hz','46회 중 30회 (65%)','40회 중 40회 (100%)']]
    },
    outcome:'팀 발표와 플레이 영상에 일반 전투, 인벤토리, 구역 이동, 보스전이 담겼습니다. 발표 자료에는 Notify 시점에 공격 범위를 검사하는 개선 과정도 정리되어 있습니다.',
    caution:'팀 저장소의 최종 dev 브랜치에서는 루트 Box의 Overlap으로 플레이어를 저장하고 Notify에서 피해를 주는 방식이 확인됩니다. 발표 자료의 Notify 시점 범위 검사는 9월 22일까지의 방식입니다. 적중률은 그래픽 없이 시간을 고정한 자동화 월드에서 적의 AI 이동을 끄고 측정한 값이라 실제 플레이와 다를 수 있으며, Sphere 쪽 로그에 남은 데이터 테이블 오류의 영향은 확인하지 못했습니다. 감지 직후 대상을 이탈시킨 20회 중 16회에서 순찰 지점을 다시 선택했습니다. 수색 횟수가 줄어든 사례는 없어 수색을 거쳐 복귀했는지는 확인되지 않았습니다.',
    steps:[['구조 설계','EnemyCharacter와 AIController, Behavior Tree, Blackboard의 책임을 나눴습니다.'],['조건 디버깅','감지 상실·공격 범위·Notify 시점을 분리해 점검했습니다.'],['데이터 연결','GameInstance와 파츠 데이터가 UI로 전달되는 경로를 확인했습니다.']],
    evidence:'9월 개발 기록 · 팀 발표 · 12월 4일 판정 및 순찰 테스트',record:'20260925-priest-ai',measurement:{label:'12월 4일 측정 조건과 결과',doc:'projects'}
  },
  {
    homeStory:{linkLabel:'가드 이동 작업 기록',title:'가드를 풀 때 갑옷 때문에 느려진 속도까지 원래대로 돌아갈 수 있던 문제',text:'가드를 풀 때 기본 속도로 되돌리면 무거운 방어구의 감속 효과까지 사라질 수 있습니다. 가드 상태가 바뀌는 순간 캐릭터가 알림을 받아, 현재 방어구 무게와 가드 여부로 이동 속도를 다시 계산하도록 바꿨습니다.',record:'20261117-dont-drop'},
    id:'case-dontdrop',merged:true,index:'01',title:'Don’t Drop',kind:'팀 멀티플레이 게임 · 5명',status:'발표 완료',
    project:'chapter-4-team',
    period:'2026.10~11',engine:'Unreal Engine 5.6 · C++',role:'캐릭터 이동 · 입력 · 전투 연결',
    lead:'방어구 무게에 따라 이동 속도가 달라지도록 연결했습니다. 키를 놓은 뒤 멈추기까지 갑옷 없음은 0.25초, 무거운 갑옷은 0.73초가 걸렸습니다(12월 4일 자동화 테스트, 조건당 5회).',
    summary:'이동 설정을 DataTable에서 읽고, 무게 변화 이벤트와 공격·가드 입력을 캐릭터 코드에 연결했습니다.',
    tags:['CharacterMovement','Enhanced Input','DataTable'],
    own:['이동·점프·가속·감속 값을 데이터와 연동','방어구 상태 변경 이벤트를 받아 속도 재계산','공격·가드 입력을 전투 컴포넌트에 전달'],
    challenge:'출발 속도를 높였더니 처음 빠르게 움직인 뒤 급격히 느려져 대시처럼 보였습니다. 테이블에 있는 값이 실제 이동 컴포넌트에 적용되지 않는 구간도 확인했습니다.',
    approach:'시작 순간의 속도와 입력을 누르는 동안 증가하는 이동 세기를 분리했습니다. CharacterMovementComponent에 값을 적용하고, 무게가 바뀌면 최대 속도 등을 다시 계산하는 흐름을 정리했습니다. 갑옷이 무거울수록 둔하고 가벼울수록 가볍게 움직이도록 속도·가속·감속·마찰·중력에 무게 계수를 두었고, 밸런스 조정 중에 바뀔 값이라 DataTable로 뺐습니다.',
    measured:{
      summary:'무거운 갑옷은 더 밀리고 불편하게, 가벼운 갑옷은 가볍게 움직이도록 했습니다. 키를 놓고 멈추기까지 갑옷이 없으면 0.25초, 무거운 갑옷은 0.73초 걸립니다.',
      caption:'2026.12.04 자동화 테스트 · 실제 갑옷 데이터로 정지 상태에서 3초 동안 앞으로 이동, 조건당 5회',
      columns:['항목','갑옷 없음','가벼운 갑옷','무거운 갑옷'],
      rows:[['최대 속도','900 cm/s','825 cm/s','675 cm/s'],['키를 놓은 뒤 정지까지','0.25초','0.38초','0.73초']]
    },
    outcome:'출발 속도와 입력 세기를 분리하고, 방어구 무게가 바뀌면 이동 속도를 다시 계산하도록 연결했습니다(11월 6일). 감속·마찰·중력 설정을 조정했고 병합 후 빌드가 통과했다는 보고를 받았습니다(11월 9일). 기준 메시의 본 갱신 설정을 바꿔 같은 맵에서 외형 파츠 흔들림이 사라진 것을 확인했습니다(11월 11일).',
    caution:'리슨 서버 외부 접속과 모든 클라이언트의 이동 일치가 검증됐다는 의미는 아닙니다. 출발 속도는 클라이언트 입력 처리에서 Velocity를 직접 바꾸는 방식이라 지연 환경에서 서버 보정이 생길 수 있으며, 이 부분은 측정하지 않았습니다. 관전 기능의 개인 테스트 코드는 동작하지 않아 삭제했고, 엑셀 연동은 구상 단계입니다. 캐릭터 외형 선택과 파츠 적용 코드는 일부 구현했습니다. 3D 모델 제작도 처음부터 Codex만으로 시도했으나 원하는 품질의 에셋을 확보하지 못해 커스터마이징 기능은 완성하지 못했습니다.',
    steps:[['기본 이동 구성','FPlayerDataRow와 이동 보정값으로 입력·Movement 설정을 분리했습니다.'],['상태 연결','방어구 무게 변경 알림을 받아 이동 속도 갱신에 연결했습니다.'],['조작 테스트','출발 속도와 누적 입력의 관계를 관찰하고 조정했습니다.']],
    evidence:'11월 캐릭터 작업·발표 기록 · 12월 4일 무게별 이동 테스트',record:'20261119-dont-drop',measurement:{label:'12월 4일 측정 조건과 결과',doc:'projects'},
    observation:{title:'숨긴 기준 메시의 본 자세 갱신',text:'외형 파츠를 Set Leader Pose Component로 연결한 뒤 기준 메시를 Hidden in Game으로 숨기자 캐릭터가 위아래로 흔들렸습니다. Visibility Based Anim Tick Option을 Always Tick Pose and Refresh Bones로 바꾸고 같은 테스트 맵에서 다시 실행하니 흔들림이 사라졌습니다.',image:'assets/images/dont-drop-leader-pose-20261111.png',alt:'외형 파츠를 기본 Mesh의 본 자세에 연결한 블루프린트',record:'20261111-dont-drop'}
  },
  {
    // Home page “개인 실습” paragraph.
    practiceText:'채팅으로 숫자 야구를 하는 실습입니다. 정답 판정은 서버에만 있는 GameMode에 두었습니다. 채팅을 한 번에 뿌리면 다른 사람 화면에는 전달되지 않아서, 서버가 플레이어마다 따로 보내도록 했습니다.',
    // part: 프로젝트 전체가 아니라 그 안의 한 갈래만 다룬 사례.
    project:'chapter-4',part:'ChatX · 숫자 야구',
    id:'case-chatx',index:'04',title:'ChatX · 숫자 야구',kind:'개인 멀티플레이 실습',status:'학습·구현 기록',
    period:'2026.10',engine:'Unreal Engine · C++',role:'게임 규칙 · 채팅 RPC · 상태 복제',
    lead:'서버에서 규칙을 판정하고 클라이언트에 필요한 정보를 전달하는 흐름을 작성했습니다.',
    summary:'GameMode의 숫자 야구 규칙과 PlayerController별 메시지 전달, PlayerState 복제를 다뤘습니다.',
    tags:['GameMode','RPC','Replication'],
    own:['중복 없는 세 숫자 생성 및 입력·Strike·Ball 판정','PlayerController별 채팅 전달 경로 작성','PlayerState 이름·시도 횟수 복제 설정'],
    challenge:'PlayerController는 모든 클라이언트에서 동일하게 존재하지 않으므로, 한 대상에 NetMulticast를 호출하는 것만으로 메시지 전달을 해결하기 어렵다는 점을 학습했습니다.',
    approach:'서버에서 PlayerController를 순회해 필요한 Client RPC를 호출하는 흐름을 작성했습니다. 숫자 야구 규칙은 GameMode에, 플레이어별 공유 값은 PlayerState에 배치했습니다.',
    outcome:'숫자 생성·판정 함수와 RPC·프로퍼티 복제 코드를 작성한 학습 기록이 있습니다.',
    caution:'코드 작성 이력이 곧 외부 네트워크 환경에서의 완전한 안정성 검증을 의미하지는 않습니다.',
    steps:[['역할 구분','GameMode·PlayerController·PlayerState의 실행 위치와 책임을 정리했습니다.'],['통신 구현','Server·Client RPC와 프로퍼티 복제 흐름을 작성했습니다.'],['규칙 연결','입력 검사, Strike·Ball 판정, 승패·시도 횟수를 서버 흐름에 연결했습니다.']],
    evidence:'TIL 2026.10.12 / RPC·숫자 야구 실습 기록',record:'20261012-chatx'
  },
  {
    homeStory:{linkLabel:'상점·아이템 구조',title:'상점과 아이템 코드가 섞이지 않게 나누기',text:'Shop은 구매·판매를 처리하고 Item은 아이템 데이터를 관리하도록 나눴습니다. 아이템 소유권은 unique_ptr로 표현하고, 전투·아이템·골드 기록을 Logger에 모았습니다. 당시 상점 화면과 집계 화면에서 두 기능을 살펴볼 수 있습니다.'},
    id:'case-textrpg',index:'03',title:'제13 던전',kind:'C++ 콘솔 팀 프로젝트',status:'팀 과제 마무리',
    period:'2026.07~08',engine:'C++ · STL',role:'상점 · 아이템 · Logger',
    lead:'상점 기능을 구현하고 아이템 소유권과 클래스 책임을 분리했습니다.',
    summary:'탕비실 자판기에서 사고 보급품 회수소에 파는 상점을 만들었습니다. 얻고 쓴 아이템과 골드는 Logger에 모아 통계 화면에서 볼 수 있습니다.',
    tags:['C++','std::unique_ptr','Git 협업'],
    project:'archive-d300-20-54-65-78-74-52-50-47',
    own:['Shop 구매·판매 기능과 Item 클래스 분리','std::unique_ptr<Item> 기반 관리','Logger 데이터 집계 및 Git 협업'],
    challenge:'아이템 관리와 상점 처리를 한 구조에 계속 추가하면 책임이 섞이기 쉬웠습니다. 팀 작업에서는 병합과 작업 범위 조율도 필요했습니다.',
    approach:'Shop과 Item을 분리하고 unique_ptr을 통해 아이템의 소유권을 관리했습니다. Git 브랜치와 PR로 작업을 올리고 병합했습니다.',
    outcome:'상점 구매·판매, 아이템 관리, Logger 작업과 팀 프로젝트 마무리 기록이 있습니다.',
    caution:'고도화된 메모리 최적화나 성능 수치를 측정했다는 의미는 아닙니다.',
    steps:[['기능 구현','상점에서 아이템을 구매하고 판매하는 기능을 다뤘습니다.'],['구조 분리','Shop과 Item을 분리하고 unique_ptr로 관리했습니다.'],['팀 통합','브랜치와 PR로 작업을 올렸고, 제가 올린 PR 21개 중 17개가 병합되었습니다.']],
    evidence:'TIL 2026.07.29~08.05 / 팀 상점·협업 기록',record:'20260803-001'
  }
];

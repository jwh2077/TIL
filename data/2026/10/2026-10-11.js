window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-11.js"] = [
  {
    "id": "20261011-chatx",
    "date": "2026-10-11",
    "date_start": "2026-10-11",
    "date_end": null,
    "date_label": "2026-10-11",
    "date_basis": "10-11.txt 날짜별 메모와 본문 2026.10.11 로그",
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
    "study_content": "로그를 출력할 Pawn을 만들고 GameMode에서 지정해 봤다. 필요 없어지면 다시 지정해 두는 것도 잊지 않도록 메모했다. BeginPlay에서는 Authority / SimulatedProxy, PossessedBy에서는 Authority / AutonomousProxy가 찍혔다. Pawn이 생성될 때는 아직 Controller가 Owner가 아니어서 SimulatedProxy였고, 빙의하면서 AutonomousProxy가 됐다. 서버의 LocalRole은 계속 Authority였고 RemoteRole만 바뀌었다. 이렇게 직접 패밀리가 형성되는 건 일반적으로는 볼 일이 없는 일인가 싶었다.\n\n입력 관련 로직은 AutonomousProxy에서 실행되어야 한다. 그래서 데미지와 스폰에는 HasAuthority(), 입력과 UI에는 IsLocalController()와 IsLocallyControlled()를 쓴다. HasAuthority()는 GetLocalRole()을 Authority와 비교하는 함수인데, 리슨 서버나 Standalone에서 서버인지를 완벽하게 보여주지는 못한다. GameMode는 서버에만 있어서 HasAuthority()를 부를 필요가 없다.\n\nController → Pawn → 무기로 이어지는 패밀리 관계가 있어서 AutonomousProxy로서 서버에 데이터를 보낼 수 있다. 무기가 검 손잡이 같은 파츠 액터를 소유하면 그 파츠도 패밀리가 된다. 다만 Ownership을 맺는 것과 AutonomousProxy가 되는 것은 같은 개념이 아니라고 적었다.\n\nLocalRole과 RemoteRole을 나눈 이유도 봤다. 서버에 접속한 플레이어 A와 그냥 스폰된 캐릭터 B는 서버에서 둘 다 Authority라 LocalRole만으로는 구분이 안 된다. RemoteRole까지 보면 접속 중인 캐릭터는 Autonomous Proxy, 그냥 스폰된 캐릭터는 None이라 구분할 수 있다.",
    "repository": "https://github.com/jwh2077/ChatX",
    "references": [
      {
        "label": "NetRole — LocalRole·RemoteRole과 로컬 제어",
        "url": "#material=unreal-network-roles"
      },
      {
        "label": "Pawn 역할 로그 코드 · 10월 12일 커밋",
        "url": "https://github.com/jwh2077/ChatX/commit/7ca0ed21157497e83f705322dcc5685f2acaf8f9"
      }
    ],
    "source": [
      "10-11.txt · local/reference/chatx/ 원본 보관",
      "ChatX 7ca0ed2 · 커밋 시각 2026-10-12 06:11 KST. 학습일은 10-11.txt와 당시 로그 기준 유지"
    ]
  }
];

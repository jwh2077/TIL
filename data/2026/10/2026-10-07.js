window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-07.js"] = [
  {
    "id": "20261007-chatx",
    "date": "2026-10-07",
    "date_start": "2026-10-07",
    "date_end": null,
    "date_label": "2026-10-07",
    "date_basis": "10.07.txt 본문의 10 - 7 표기와 7일 학습 기록 추가 요청",
    "title": "ChatX · Owner를 따라 플레이어 연결 찾기",
    "project": "ChatX",
    "primary_topic": "unreal",
    "activity": "personal",
    "tags": [
      "Unreal",
      "멀티플레이",
      "NetConnection",
      "Ownership"
    ],
    "summary": "NetDriver의 연결 구조를 다시 보고, 무기에서 Pawn과 PlayerController를 거쳐 연결을 찾는 코드를 따라갔다.",
    "study_content": "전용 서버와 클라이언트의 관계를 이어서 봤다. 서버는 ClientConnections로 접속한 클라이언트들의 연결을 관리하고, 각 클라이언트는 ServerConnection으로 서버에 연결되는 구조였다. 같은 멤버가 선언되어 있어도 서버인지 클라이언트인지에 따라 실제로 들어 있는 값은 달랐다.\n\n이번에는 GetNetConnection() 코드를 따라가 봤다. 일반 Actor는 Owner에게 연결을 묻는다. Owner가 지정되어 있지 않으면 통신이 안 되게 되어 있었다. Pawn은 Controller가 있으면 그쪽으로 넘어갔다. PlayerController에서는 플레이어의 NetConnection을 반환했다. 무기에서 Pawn, PlayerController로 타고 올라가 연결을 찾는 흐름으로 적어 봤다. ClientConnection부터 무기 액터까지의 관계를 패밀리라고도 부른다.\n\nNetDriver는 멀티플레이에 참여하는 각 PC에 생기고 로우레벨 통신을 관리한다. 싱글플레이에서는 필요 없어서 생성되지 않고, 멀티플레이에서는 UWorld::Listen()으로 생성된다.\n\n여기서 말하는 소유가 객체를 멤버로 가지는 has-a와 같은 것인지 헷갈렸다. 무기에 Owner를 지정하는 함수가 SetOwner()인지도 메모에 질문으로 남겼다. 소유 관계가 RPC와 Property Replication에 연결된다는 설명은 들었지만, 어떻게 사용하는지까지는 아직 이어지지 않았다.\n\nNetMode별 실행 형태와 GameMode, Pawn, PlayerController가 어느 쪽에 있는지도 다시 나눠 봤다. GameMode는 서버에만, 배경과 Pawn은 서버와 모든 클라이언트에, PlayerController는 서버와 해당 클라이언트에 있다. 애니메이션 블루프린트와 UI는 클라이언트에만 있다. 내 UI를 굳이 공유할 필요가 없기 때문이다. 데디 서버는 그래픽·사운드·입력이 필요 없어서 빠지는데, 화면이 없다는 뜻으로 이해했다. 클라이언트에서 GetGameMode()를 부르면 nullptr이 나오니, HasAuthority()로 서버인지 확인한 뒤 접근해야 한다. 전용 서버에는 로컬 플레이어가 없다는 점을 기준으로 서버와 내 클라이언트, 다른 클라이언트를 구분해 보려 했다.\n\n코드에서는 PlayerController의 BeginPlay에 IsLocalController 검사를 넣고 로컬 컨트롤러가 아니면 UI를 만들기 전에 반환하도록 했다. 출력은 ChatXFunctionLibrary의 MyPrintString으로 묶었다. Client와 ListenServer는 화면에, 나머지 모드는 로그에 출력하도록 나눴고, NetMode를 문자열로 바꾸는 함수도 함께 적었다.",
    "questions": [
      "Ownership은 has-a 관계와 어떻게 다른가?",
      "무기의 Owner를 지정하는 것과 Owning Connection을 찾는 흐름이 RPC·Property Replication에서는 어떻게 쓰이는가?"
    ],
    "repository": "https://github.com/jwh2077/ChatX",
    "references": [
      {
        "label": "전용 서버의 연결·소유 관계 정리",
        "url": "#material=unreal-network-testing"
      },
      {
        "label": "10월 7일 커밋 · 로컬 UI와 NetMode별 출력",
        "url": "https://github.com/jwh2077/ChatX/commit/66da914e921c26205327343144a6778b1ca7a565"
      }
    ],
    "source": [
      "10.07.txt · 로컬 보관",
      "ChatX 66da914 · 커밋 시각 2026-10-07 22:03 KST, 코드 변경 근거"
    ]
  }
];

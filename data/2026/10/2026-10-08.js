window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-08.js"] = [
  {
    "id": "20261008-chatx",
    "date": "2026-10-08",
    "date_start": "2026-10-08",
    "date_end": null,
    "date_label": "2026-10-08",
    "date_basis": "10-8.txt 본문 날짜와 오늘 일일 기록 작성 요청",
    "title": "ChatX · NetMode에서 NetRole로 이어 보기",
    "project": "ChatX",
    "primary_topic": "unreal",
    "activity": "personal",
    "tags": [
      "Unreal",
      "멀티플레이",
      "NetRole",
      "NetMode"
    ],
    "summary": "월드를 구분하는 NetMode와 액터의 역할을 나타내는 NetRole을 이어서 보고, LocalRole·RemoteRole과 두 Proxy를 나눠 적었다.",
    "study_content": "오늘은 NetRole을 봤다. 중요한 게임 로직은 서버에서 처리해야 하니 실행 위치를 구분해야 했다. 이전에는 NetMode로 월드가 서버인지 클라이언트인지 봤는데, 실제 작성하는 코드는 액터나 컴포넌트의 멤버 함수라 괴리감이 있었다. 액터의 멤버 함수가 서버 PC에서 실행되는지 클라이언트 PC에서 실행되는지를 파악해야 했다.\n\n서버에서 스폰된 액터의 NetRole은 Authority고, 클라이언트로 복제되면 Proxy가 된다. 처음에는 진짜·가짜처럼 생각했다. 당연하게도 Proxy에서는 중요한 로직을 실행하면 안 된다.\n\n현재 액터가 어느 PC에서 돌고 있는지 구분하려고, 내 컴퓨터의 역할은 LocalRole, 커넥션으로 연결된 컴퓨터의 역할은 RemoteRole로 나눈다. NetRole의 종류로 None, Authority, Autonomous Proxy, Simulated Proxy를 적었다. Autonomous Proxy는 서버에서 받아 동기화도 되고 서버로 보낼 수도 있는 복제본이고(예: PlayerController), Simulated Proxy는 받기만 하는 복제본이다(예: 내 화면에 보이는 친구의 캐릭터). 전에 ‘약한 복사’ 같은 느낌으로 이해했던 게 이거였다.\n\n이전에 소유 관계를 도식화했던 것처럼 이것도 Authority - NetConnection - Proxy 형태로 그려 보면 좋겠다고 메모해 뒀다.",
    "questions": [
      "클라이언트에서 RemoteRole이 None인 Actor는 어떤 경우일까?"
    ],
    "repository": "https://github.com/jwh2077/ChatX",
    "references": [
      {
        "label": "앞서 정리한 전용 서버의 연결·소유 관계",
        "url": "#material=unreal-network-testing"
      },
      {
        "label": "NetRole 정리",
        "url": "#material=unreal-network-roles"
      }
    ],
    "source": [
      "10-8.txt / 10-8-추가메모.txt · local/reference/chatx/ 원본 보관"
    ]
  }
];

window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-22.js"] = [
  {
    "id": "20261022-study",
    "date": "2026-10-22",
    "title": "Unreal · 서버 프로세스 디버깅과 DDC 메모",
    "project": "개인 공부",
    "activity": "study",
    "tags": [
      "Unreal",
      "디버깅",
      "프로세스",
      "DDC"
    ],
    "summary": "PID로 서버 프로세스를 구분해 디버거를 연결하는 방법을 적고, 공유 DDC와 실행 파일 로드에 관한 질문을 남겼다.",
    "study_content": "서버와 클라이언트의 모드를 분리하면 디버거도 서로 떼어서 붙일 수 있다는 내용을 적었다. 프로세스에 연결할 때 PID로 프로세스를 구분하고, 서버 프로세스를 잡아 중단점을 만들면 서버 코드를 디버깅할 수 있다. 직접 디버깅을 끝낸 결과까지 적어 둔 것은 아니다.\n\n데디 서버에서는 기본적으로 스폰은 무조건 서버에서 한다. 서버에서 하지 않으면 스폰한 그 클라이언트에서만 가지고 있고 보인다.\n\n공유 DDC 폴더를 NAS 같은 곳에 지정해 컴파일된 파일을 받아 오면 빠르게 실행할 수 있는지 궁금했다. EXE·DLL 프로세스 안에 코드 영역이 있고, 어셈블리 형태로 디스크에 저장됐다가 로드되며 메모리로 올라온다는 흐름도 적었다. 패킷, 기본 게이트웨이, 공인 IP는 키워드만 남겼다.\n\n채팅 메시지를 보내는 CTSChatMessage 선언을 보며 UDP와 TCP도 같이 적어 뒀다. 서버 RPC에 Reliable을 붙여도 통신 방식이 TCP로 바뀌는 건 아니다.",
    "questions": [
      "컴파일된 폴더를 공유 DDC로 지정해 받아 오면 더 빠르게 실행할 수 있을까?"
    ],
    "references": [
      {
        "label": "멀티플레이 테스트와 연결 구조",
        "url": "#material=unreal-network-testing"
      },
      {
        "label": "C++·Unreal 빌드 과정과 빌드 구성",
        "url": "#material=unreal-build-flow"
      }
    ],
    "source": [
      "10-22.txt",
      "10-22_RPC추가본.txt"
    ],
    "date_basis": "사용자가 제공한 10-22.txt의 날짜 표기. 연도는 기존 2026년 학습 기록 문맥에 따르며, 파일 작성·이동일을 학습일로 사용하지 않음.",
    "date_start": "2026-10-22",
    "date_end": null,
    "date_label": "2026-10-22",
    "primary_topic": "unreal"
  }
];

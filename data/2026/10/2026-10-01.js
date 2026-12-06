window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-01.js"] = [
  {
    "id": "20261001-study",
    "date": "2026-10-01",
    "date_start": "2026-10-01",
    "date_end": null,
    "date_label": "2026-10-01",
    "date_basis": "사용자가 제공한 10월 1일 학습 기록과 CH4 과제 발제일",
    "title": "CH4 멀티플레이 발제와 SourceTree 사용",
    "project": "개인 공부",
    "primary_topic": "unreal",
    "activity": "study",
    "tags": [
      "C++",
      "Unreal",
      "멀티플레이",
      "Git",
      "SourceTree"
    ],
    "summary": "CH4 발제를 들으며 서버와 클라이언트가 맡을 일을 나눠 봤다. SourceTree로 TIL을 업로드하고 강의 자료의 브랜치를 오가 봤다.",
    "study_content": "CH4 개인 과제 발제를 들었다. 3자리 숫자 야구를 클라이언트끼리 진행하는 과제였다. 멀티 서버 관리를 해야 해서 이번 과제는 난이도가 높다고 적어 뒀다. 숫자 야구 다음에는 분노의 질주를 진행하고, 에셋은 너무 무겁거나 비싼 것을 피하라는 안내도 들었다.\n\n숫자 입력은 클라이언트에서 받고, Strike와 Ball 판정은 서버에서 하는 식으로 역할을 나눠 봤다. GameMode에는 규칙과 판정을, GameState와 PlayerState에는 다른 플레이어도 알아야 하는 상태를 두는 차이를 봤다. GameInstance의 값은 클라이언트끼리 자동으로 공유되지 않는다는 점도 함께 봤다.\n\nSourceTree에는 TIL 저장소를 연결해서 설정하고 업로드해 봤다. 강의 자료도 연결해 브랜치를 오가며 봤는데, 강의 자료 파일에는 Git 저장소 링크가 없었다.\n\n서버 종류도 같이 들었다. 데디 서버는 스팀 API와 이어지는데, 스팀에서 무료로 데디를 해주지 않나 하는 생각이 들었다. 매칭 같은 서버는 데디에 올려 두고 인게임은 리슨으로 넘어가는 구조를 많이 쓴다고 했다. P2P는 요즘 잘 안 쓰고 언리얼에서도 권장하지 않는다. TCP는 느려서 매칭이나 상점처럼 프레임이 중요하지 않은 곳에, UDP는 인게임에 보통 많이 쓴다.\n\n자주 나오는 실수로 GameMode는 서버에만 있어서 클라이언트 코드에서 GetGameMode()를 부르면 null이 나오고, 잘못하면 터진다는 점을 들었다. Strike·Ball 확인처럼 서버에서 해야 하는 일은 HasAuthority() 안에서 처리한다. 서버는 화면이 없어서 디버그 메시지를 확인하기 어렵고, 시간이 짧으면 확인하기 전에 사라지니 늘려서 쓰라고 했다. 로그도 LogTemp 말고 카테고리를 만들어 쓰라는 이야기를 들었다.\n\n서버는 그림 세 개를 그려 놓고 공부하는 게 좋다고 했다. 데디, 리슨, 복제 가능한 State, TCP·UDP는 면접에 나올 가능성이 높아서 추가로 공부할 것으로 표시했다.",
    "references": [
      {
        "label": "Unreal 멀티플레이 — 클래스 역할·서버·복제",
        "url": "https://jwh2077.github.io/TIL/#material=unreal-multiplayer-basics"
      }
    ],
    "source": [
      "CH4개인과제10.1발제.txt · 로컬 보관",
      "UE_Multiplayer_Server_TIL.md · 로컬 보관",
      "2026-10-01 SourceTree 사용 내용 · 대화에서 남긴 기록"
    ]
  }
];

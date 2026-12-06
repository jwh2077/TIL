window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/10/2026-10-02.js"] = [
  {
    "id": "20261002-chatx",
    "date": "2026-10-02",
    "date_start": "2026-10-02",
    "date_end": null,
    "date_label": "2026-10-02",
    "date_basis": "사용자가 오늘 자료로 제공한 10.02.md와 대화",
    "title": "ChatX · Build.cs와 헤더 경로 따라가기",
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
    "summary": "Dependency와 IncludePaths를 구분하고, 파일 위치를 바꾸면서 헤더를 찾는 경로와 C++ 빌드 흐름을 살펴봤다.",
    "study_content": "ChatX 과제를 진행하면서 Build.cs의 DependencyModuleNames와 IncludePaths가 각각 무엇을 하는지 봤다. Dependency는 사용할 Unreal 모듈을, IncludePaths는 헤더를 찾을 기준 경로를 정하는 설정이었다. IncludePaths가 cpp 파일을 찾는 설정은 아니었다.\n\nCXGameModeBase의 cpp와 헤더 위치를 바꿔 보며 경로를 따라갔다. 같은 폴더에서는 파일명만 적어도 됐지만, cpp만 밖으로 옮기면 Game/CXGameModeBase.h처럼 하위 경로가 필요했다. 헤더를 ChatX 바로 아래로 옮겼을 때는 등록한 검색 경로에서 찾을 수 있었다.\n\nVisual Studio에서는 Game/CXGameModeBase.h에 빨간 줄이 뜨는데 실제 빌드는 성공하기도 했다. IntelliSense의 표시와 빌드 결과가 다를 수 있어서, 빨간 줄만 보고 빌드 오류라고 생각하면 안 됐다.\n\n처음에는 헤더를 전부 먼저 모아 선언을 확인한 뒤 cpp 정의를 처리한다고 생각했는데, 실제로는 cpp가 중심이었다. cpp가 헤더를 포함해 컴파일되고, 그 결과가 링크되는 과정까지 이어서 봤다. UHT는 C++ 컴파일러를 대신하는 것이 아니라 Unreal 리플렉션에 필요한 코드를 준비하는 도구였다. 파일 위치별 예시와 빌드 순서는 자료실에 모았다.\n\n채팅 입력 쪽은 Enter로 입력을 확정하면 위젯의 OwningPlayer를 가져와 CXPlayerController에 문자열을 넘기도록 연결했다. 이 단계에서는 PrintString으로 출력하고 입력 칸을 비웠다. 위젯을 만들 때 OnTextCommitted 이벤트를 연결하고 제거할 때 해제하는 코드도 넣었다. Build.cs에는 UMG와 함께 Slate, SlateCore를 추가했다.\n\nProjectPriest의 Build.cs에 StateMachines/Public, StateMachines/Private 경로가 따로 등록된 것도 비교해 봤다. 처음에는 Public = .h, Private = .cpp라고 생각했는데, 둘 다 헤더 검색 경로 설정이고 차이는 공개 범위였다. Private에는 외부에 공개하지 않을 내부용 헤더도 들어갈 수 있다.\n\n디버깅 중에는 UnrealEditor-GameplayTags.pdb를 찾지 못했다는 메시지가 반복해서 떴다. 엔진 DLL은 로드했지만 디버깅용 심볼 파일이 없다는 뜻이라 빌드 실패와는 다른 문제였고, 이날 바꾼 UTF-8 설정과도 별개였다. UPROPERTY(meta = (BindWidget))도 봤지만 아직 깊게 이해하지 못해서 UMG를 더 쓸 때 다시 보기로 했다.",
    "repository": "https://github.com/jwh2077/ChatX",
    "references": [
      {
        "label": "C++·Unreal 빌드 과정",
        "url": "https://jwh2077.github.io/TIL/#material=unreal-build-flow"
      },
      {
        "label": "Unreal Build.cs 설정",
        "url": "https://jwh2077.github.io/TIL/#material=unreal-build-settings"
      },
      {
        "label": "10월 2일 커밋 · 채팅 입력 이벤트와 출력",
        "url": "https://github.com/jwh2077/ChatX/commit/4067d8093ea43a76d4bdf0d88827e0dbc62ea0ce"
      }
    ],
    "source": [
      "10.02.md · 로컬 보관",
      "2026-10-02 대화 · ChatX 과제 저장소 안내",
      "ChatX 4067d80 · 커밋 시각 2026-10-02 18:53 KST, 코드 변경 근거"
    ],
    "questions": [
      "Public과 Private은 의존성의 공개 범위를 나누는 정도로 이해했다. 외부에 필요한 것만 공개한다는 점에서 캡슐화와 연결된다고 봤지만, 아직 깊게 공부한 부분은 아니다."
    ]
  }
];

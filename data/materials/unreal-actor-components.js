window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/materials/unreal-actor-components.js"] = [
  {
    "id": "velog-20260810-001",
    "title": "Unreal Actor — 헤더 선언·컴포넌트 연결",
    "summary": "Item.h에 선언한 변수와 함수, SceneRoot와 메시 연결.",
    "kind": "note",
    "topic": "actor",
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/Unreal-C",
    "status": "원문 확인 · 핵심 재구성",
    "sections": [
      {
        "title": "AItem 헤더 — 상속과 generated.h 위치",
        "text": "AItem은 AActor를 상속받는다. 헤더에는 클래스가 가진 변수와 함수를 선언하고 cpp에 동작을 작성한다. Item.generated.h는 include 목록 마지막에 둔다."
      },
      {
        "title": "SceneRoot·StaticMesh — 생성과 부착",
        "text": "SceneRoot를 루트로 두고 StaticMeshComp를 그 아래에 붙인다. 기준점과 화면에 보이는 메시를 나눈 구조다.",
        "code": "SceneRoot = CreateDefaultSubobject<USceneComponent>(TEXT(\"SceneRoot\"));\nSetRootComponent(SceneRoot);\nStaticMeshComp = CreateDefaultSubobject<UStaticMeshComponent>(TEXT(\"StaticMesh\"));\nStaticMeshComp->SetupAttachment(SceneRoot);",
        "html": "<pre><code>AItem\n└─ SceneRoot (기준점)\n   └─ StaticMeshComp (표시할 메시)</code></pre>"
      },
      {
        "title": "Actor 함수 — 시작·종료 시점",
        "text": "헤더에서 선언하고 cpp에서 각 시점의 동작을 작성할 함수 예: PostInitializeComponents, BeginPlay, Destroyed, EndPlay."
      }
    ],
    "related_ids": [
      "20260810-001"
    ],
    "topics": [
      "unreal"
    ],
    "tags": [
      "Actor",
      "컴포넌트",
      "헤더"
    ],
    "publication": "reference",
    "references": [
      {
        "label": "Unreal Build.cs 설정",
        "url": "https://jwh2077.github.io/TIL/#material=unreal-build-settings"
      },
      {
        "label": "C++·Unreal 빌드 과정",
        "url": "https://jwh2077.github.io/TIL/#material=unreal-build-flow"
      }
    ],
    "quick_links": [
      {
        "label": "헤더 선언",
        "section": "AItem 헤더 — 상속과 generated.h 위치"
      },
      {
        "label": "컴포넌트 연결",
        "section": "SceneRoot·StaticMesh — 생성과 부착"
      }
    ]
  }
];

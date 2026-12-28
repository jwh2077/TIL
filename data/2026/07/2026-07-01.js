window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-01.js"] = [
  {
    "id": "20260701-001",
    "date": "2026-07-01",
    "title": "HUD와 함수 개념",
    "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
    "phase": "처음 접함",
    "tags": [
      "C",
      "Unreal",
      "Blueprint",
      "함수",
      "실습",
      "UI"
    ],
    "study_content": "화면에 탄약과 체력을 표시하는 HUD를 만들고, 적이 플레이어를 감지해서 따라오다가 가까워지면 자폭하는 흐름까지 붙였다. C에서는 함수를 처음 배웠다. 특정 작업을 미리 지정해 두고 필요할 때 함수 이름만 불러 쓰는 것이라고 적었다.",
    "learning_process": "위젯에서 Is Variable을 켜서 밖에서 값을 바꿀 수 있게 하고, 앵커를 지정해 화면 비율이 바뀌어도 위치가 유지되게 했다. 체력 바는 0~1 값을 쓰는데 변수의 체력은 1~100이라 나눠서 바꿔 넣었고, 데미지를 받으면 소리도 나게 했다.\n\n적에는 인식 범위와 자폭 범위를 만들고, Nav Mesh Bounds Volume으로 쫓아올 수 있는 영역을 정했다. 인식 범위에 들어오면 캐릭터를 쫓아오고, 자폭 범위에 들어오면 30 데미지를 준 뒤 효과와 소리를 재생하고 자신을 지웠다.",
    "questions": [
      "함수의 매개변수와 반환값은 어떤 역할을 하는가?"
    ],
    "mistakes_or_difficulties": [
      "같은 코드를 묶어 다시 쓴다는 건 이해했지만 매개변수와 반환값이 실제로 언제 필요한지는 아직 헷갈렸다."
    ],
    "code_reference": null,
    "related_topics": [
      "HUD",
      "NavMesh",
      "함수",
      "AI"
    ],
    "images": [
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/fabaa8bc-f090-4066-a0ee-401673f27199/image.png",
        "caption": "HUD를 만들고 현재 탄약 수를 넣어 화면에 표시한 Blueprint"
      },
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/c180c10a-924e-4dfc-b6db-366b70dae70a/image.png",
        "caption": "플레이어를 감지한 적이 NavMesh 안에서 추적하도록 만든 흐름"
      },
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/bac853e7-2a01-4a49-a4de-da63d4ae5fe4/image.png",
        "caption": "적이 이동할 수 있는 범위를 잡기 위해 추가한 Nav Mesh Bounds Volume"
      }
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.1",
    "repository": "https://github.com/jwh2077/FirstFPS",
    "source": [
      "Velog",
      "사용자 확인: 첫 주 Blueprint 프로젝트는 FirstFPS"
    ],
    "primary_topic": "unreal",
    "summary": "탄약·체력 HUD와 플레이어를 쫓아와 자폭하는 적을 만들고, C 함수 개념을 처음 봤다.",
    "date_start": "2026-07-01",
    "date_label": "2026-07-01",
    "references": [
      {
        "label": "FirstFPS 원본 저장소",
        "url": "https://github.com/jwh2077/FirstFPS"
      }
    ],
    "repository_verification": "사용자가 제공한 저장소 연결 정보 기준. 로컬 FirstFPS 경로를 현재 읽을 수 없어 Git 이력과 Blueprint 노드·실행 결과는 대조하지 않았다.",
    "activity": "personal"
  }
];

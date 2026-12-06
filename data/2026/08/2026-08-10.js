window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/08/2026-08-10.js"] = [
  {
    "id": "20260810-001",
    "date": "2026-08-10",
    "title": "Unreal C++ AItem 헤더 구조",
    "project": null,
    "phase": "학습 정리",
    "tags": [
      "Unreal",
      "C++",
      "클래스",
      "컴포넌트",
      "개념정리"
    ],
    "summary": "AItem 헤더에서 include 순서, 로그 카테고리, 컴포넌트 변수, 생명주기 함수 선언을 봤다.",
    "study_content": "AActor를 상속받는 AItem 클래스를 만들고 Item.h에 변수와 함수를 선언했다. SceneRoot를 기준점으로 두고 StaticMeshComp를 연결했다.",
    "learning_process": "#pragma once로 헤더가 중복 포함되는 것을 막고, Item.generated.h는 include 목록의 마지막에 둔다. LogSparta 로그 카테고리는 헤더에 선언하고 cpp에서 정의해 쓴다. PostInitializeComponents, BeginPlay, Destroyed, EndPlay처럼 AActor의 함수를 다시 정의하려면 헤더에 선언하고 cpp에서 구현해야 한다.\n\n헤더 파일은 cpp 구현을 위한 설계도 역할을 한다고 적었다.",
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/Unreal-C",
    "source": [
      "Velog: Unreal C++ (2026-08-10)"
    ],
    "primary_topic": "unreal",
    "date_start": "2026-08-10",
    "date_label": "2026-08-10",
    "activity": "study"
  }
];

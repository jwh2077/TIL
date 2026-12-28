window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/undated/unreal-build-and-macros.js"] = [
  {
    "id": "note-tem-014",
    "date": "2026-08-10",
    "project": null,
    "topic": "Unreal·C++ 기초",
    "title": "Unreal 빌드와 매크로 수업 메모",
    "summary": "Unreal 분반 수업에서 리플렉션, UBT·UHT, GC를 보고 UCLASS·UPROPERTY의 역할을 적었다.",
    "study_content": "Unreal 분반 수업에서 리플렉션, UBT, UHT, GC, CDO를 봤다. UCLASS()는 클래스를, UPROPERTY()는 멤버 변수를 리플렉션 시스템에 등록한다. UPROPERTY는 GC가 참조를 추적하게 하고, 블루프린트와 디테일 패널에 노출할 때도 필요하다. UHT는 매크로를 분석해 실제 리플렉션 코드를 만든다.",
    "learning_process": "리플렉션으로 데이터나 함수를 조회·호출할 수 있고, Cast, IsA, GetClass로 실제 타입을 확인한다. 기존 C++은 생성과 삭제를 직접 관리해야 한다. 리플렉션에 등록하지 않은 포인터는 이미 정리된 객체여도 IsValid가 true를 줄 수 있다고 적었다. UBT에 빌드할 툴을 넣을 수 있는지는 물음표로 남겼고, Unreal 스마트 포인터와 IsValid·GC의 관계도 적었지만 설명이 정리되지 않은 상태다.",
    "status": "당시 질문·이해 수준을 보존할 개념 글 후보",
    "source": [
      "CH3 첫 라이브 정리.txt",
      "CH3 분반수업.txt"
    ],
    "unresolved": [
      "날짜 확인",
      "원문의 부정확하거나 단순화된 표현을 현재 개념 정리의 정답으로 옮기지 않음",
      "수업 날짜 확인",
      "스마트 포인터 종류가 특정되지 않아 참조 유지·유효성·GC 설명을 현재 개념 정리에 쓰기 전 검증 필요",
      "IsValid에 대한 원문 설명을 포인터 전반에 일반화하지 않음",
      "CDO 개념을 배웠다고 용어 목록만으로 확장하지 않음"
    ],
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "빌드"
    ],
    "verification_note": "CH3 수업 메모라서 Unreal C++ 수업이 남아 있는 8월 10일부터 챕터 3 작업이 남아 있는 9월 2일까지의 기록에 묶었다. 수업을 들은 날이나 메모를 쓴 날을 확인한 것은 아니다.",
    "date_start": "2026-08-10",
    "date_label": "2026-08-10 ~ 2026-09-02 · 관련 수업·프로젝트 기간",
    "activity": "study",
    "date_end": "2026-09-02",
    "date_basis": "원본 이름 CH3 첫 라이브 정리.txt·CH3 분반수업.txt. 20260810-001 및 20260902-ch3와 같은 수업·프로젝트 구간에 배치. 정확한 작성일 미확인.",
    "notice": "CH3 수업 메모라서 Unreal C++ 수업이 남아 있는 8월 10일부터 챕터 3 작업이 남아 있는 9월 2일까지의 기록에 묶었다. 수업을 들은 날이나 메모를 쓴 날을 확인한 것은 아니다."
  }
];

window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/08/2026-08-03.js"] = [
  {
    "id": "20260803-001",
    "date": "2026-08-03",
    "title": "Shop과 Item 구조 리팩터링",
    "project": "팀 TextRPG",
    "phase": "응용",
    "tags": [
      "C++",
      "클래스",
      "상속",
      "다형성",
      "STL",
      "스마트 포인터",
      "unique_ptr",
      "리팩터링",
      "프로젝트"
    ],
    "study_content": "상점과 아이템을 나눠 Item 클래스를 따로 두고 std::unique_ptr<Item>으로 관리했다. 판매 기능도 이어서 수정했다.",
    "code_reference": "Shop / Item / std::unique_ptr<Item>",
    "related_topics": [
      "책임 분리",
      "상속",
      "다형성",
      "unique_ptr",
      "리팩터링"
    ],
    "repository": "https://github.com/raimei2000/Ch2_TextRPG_Group5",
    "source": [
      "팀 TextRPG 코드",
      "팀 작업 기록"
    ],
    "primary_topic": "project",
    "topic": "oop",
    "summary": "Item 클래스를 상점에서 떼어 std::unique_ptr<Item>으로 관리하고, 판매 기능을 이어서 고쳤다.",
    "date_start": "2026-08-03",
    "date_label": "2026-08-03",
    "activity": "team"
  }
];

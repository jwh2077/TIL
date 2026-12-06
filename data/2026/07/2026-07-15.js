window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-15.js"] = [
  {
    "id": "20260715-001",
    "date": "2026-07-15",
    "title": "JobSelection과 상속·다형성 적용",
    "project": "개인 TextRPG",
    "phase": "직접 구현",
    "tags": [
      "C++",
      "상속",
      "다형성",
      "포인터",
      "함수",
      "실습",
      "프로젝트"
    ],
    "study_content": "JobSelection에서 고른 직업 객체를 Player*로 반환하도록 바꿨다. Warrior, Magician, Thief, Archer 중 하나를 만들어 돌려준다. 전날 \"철수님\"으로 고정돼 있던 안내 문구도 입력받은 이름을 쓰게 했다.",
    "learning_process": "같은 Player*로 받는데 실제로는 다른 직업 객체를 쓴다. 코드는 적용했지만 이 방식이 내부에서 어떻게 동작하는지까지는 이해하지 못했다.",
    "code_reference": "Player* JobSelection()",
    "related_topics": [
      "virtual",
      "override",
      "부모 포인터",
      "파생 객체"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.15",
    "repository": "https://github.com/jwh2077/text-rpg",
    "source": [
      "Velog",
      "개인 TextRPG 코드"
    ],
    "primary_topic": "oop",
    "summary": "JobSelection이 직업 객체를 Player*로 돌려주게 바꾸고, 안내 문구도 입력받은 이름을 쓰게 했다.",
    "date_start": "2026-07-15",
    "date_label": "2026-07-15",
    "activity": "personal",
    "notice": "원문에는 \"자고 일어났더니 고쳐진 마법의 코드\"라는 메모만 있어, 무엇이 문제였고 왜 고쳐졌는지는 남아 있지 않다."
  }
];

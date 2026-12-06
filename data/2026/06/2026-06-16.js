window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/06/2026-06-16.js"] = [
  {
    "id": "20260616-001",
    "date": "2026-06-16",
    "title": "플랫폼 생성과 Timer 제어",
    "project": "Basecamp",
    "phase": "시행착오",
    "tags": [
      "Unreal",
      "Blueprint",
      "실습",
      "시행착오",
      "디버깅"
    ],
    "study_content": "레벨을 만들고 기본 오브젝트를 배치했다. 발판이 생긴 뒤 일정 시간이 지나면 사라지게 만들었는데, 빠르게 여러 번 만들면 삭제 시간이 첫 발판을 만든 시점에 맞춰지는 문제가 있었다.\n\n조명은 메인으로 쓰는 Directional Light와 Point Light를 놓아 봤다.",
    "learning_process": "삭제 동작을 이벤트로 나누고 Set Timer by Event로 연결했다. Timer를 변수로 저장하고 새 플랫폼이 생길 때 기존 Timer를 Clear하도록 바꿨다.",
    "code_reference": null,
    "related_topics": [
      "Timer",
      "Event",
      "Platform"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/6.16",
    "repository": null,
    "source": [
      "학습 기록",
      "Velog"
    ],
    "primary_topic": "unreal",
    "summary": "발판이 첫 발판 기준으로 사라지던 문제를 Set Timer by Event와 Timer 초기화로 고쳤다.",
    "date_start": "2026-06-16",
    "date_label": "2026-06-16",
    "activity": "study",
    "images": [
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/728cf8d0-9422-4334-8ec6-bf1718e20464/image.png",
        "caption": "발판 삭제를 이벤트로 나누고 Set Timer by Event로 바꾼 Blueprint"
      }
    ]
  }
];

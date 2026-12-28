window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/09/2026-09-09.js"] = [
  {
    "id": "20260909-priest",
    "project": "ProjectPriest",
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "AI"
    ],
    "phase": "직접 구현",
    "date_basis": "Git 커밋 작성일",
    "date": "2026-09-09",
    "title": "플레이어 추적과 추적 실패 이후 행동",
    "summary": "플레이어 추적과 놓쳤을 때 처리, TakeDamage를 연결하고 uproject 충돌을 풀어 병합했다.",
    "study_content": "플레이어를 추적하고 놓쳤을 때 처리하는 부분을 추가했다. 적 캐릭터에는 TakeDamage도 연결했다.\n\n이날 아침에는 ProjectPriest.uproject에서 난 충돌을 풀고 병합했다. 충돌한 내용을 모두 넣었다가 충돌 표시를 지우고, 빠진 쉼표를 고치는 커밋 세 개가 남아 있다.",
    "learning_process": "순찰 Task, 전투 Service와 Controller를 함께 수정하면서 감지에 실패했을 때 Blackboard 값도 바뀌도록 다뤘다.\n\n작업 메모에는 발견 → 위치 저장 → 추적 → 실패하면 마지막 발견 위치를 기준으로 일정 횟수 순찰 → 복귀 흐름을 적고, 추적 실패 쪽을 완료로 표시했다. 시야 설정 값도 이날 바꿨다.",
    "commits": [
      "ef7f6f2",
      "44d1c91",
      "0d73ece",
      "a904339"
    ],
    "references": [
      {
        "label": "변경 코드 · ef7f6f2",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/ef7f6f2"
      },
      {
        "label": "변경 코드 · 44d1c91",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/44d1c91"
      },
      {
        "label": "변경 코드 · 0d73ece",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/0d73ece"
      },
      {
        "label": "변경 코드 · a904339",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/a904339"
      }
    ],
    "repository": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project",
    "source": [
      "jwh2077 작성자 Git 변경 이력"
    ],
    "verification_note": "날짜는 커밋 작성일이며 실제 학습 시작일이나 실행 성공일을 뜻하지 않는다.",
    "date_start": "2026-09-09",
    "date_label": "2026-09-09",
    "activity": "team",
    "notice": "당시 수정하면서 적어 둔 내용이라, 마지막 코드와는 조금 다를 수 있다. 수정 뒤 실행 결과는 남아 있는 기록에 없다."
  }
];

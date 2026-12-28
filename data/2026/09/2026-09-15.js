window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/09/2026-09-15.js"] = [
  {
    "id": "20260915-priest",
    "project": "ProjectPriest",
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "AI",
      "디버깅"
    ],
    "phase": "직접 구현",
    "date_basis": "Git 커밋 작성일",
    "date": "2026-09-15",
    "title": "몬스터 사망 후 이동을 멈추도록 수정",
    "summary": "죽은 몬스터가 계속 움직이던 문제와, 원거리 몬스터가 눈앞에서 공격하던 문제를 고쳤다.",
    "study_content": "몬스터가 죽은 뒤에도 움직이는 문제 때문에 Die의 제어 코드를 바꿨다. 같은 날 원거리 몬스터가 눈앞까지 와서 공격하던 문제도 Behavior Tree를 고쳐 수정했다.",
    "learning_process": "처음에는 죽으면 컨트롤러를 지우려고 null로 설정했는데 크래시가 났다. 그래서 컨트롤러는 남겨 두고, AIController가 있으면 StopMovement로 이동을 멈춘 뒤 UnPossess를 호출하도록 했다.\n\n원거리 몬스터는 Move To가 끝나야 다음 로직인 공격이 실행돼서 붙어서 쐈다. Move To 노드에 조건을 넣어 봤지만 처음 들어갈 때만 검사해서 소용이 없었다. Sequence로 들어가던 부분을 Selector로 바꾸고, 사거리 Decorator가 한 번 지나간 뒤에는 다시 검사하지 않아서 강제로 끝낸 뒤 다시 돌게 해 검사했다. 메모에는 나중에 Service 같은 다른 방법을 찾는 게 낫겠다고 적었다. 원거리 공격을 고려하지 않아 플레이어 쪽을 보지 않고 쏘지도 않던 부분은 플레이어 쪽으로 얼굴을 돌리는 노드를 넣어 고쳤다.",
    "commits": [
      "6f5661a"
    ],
    "references": [
      {
        "label": "변경 코드 · 6f5661a",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/6f5661a"
      }
    ],
    "repository": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project",
    "source": [
      "jwh2077 작성자 Git 변경 이력"
    ],
    "verification_note": "날짜는 커밋 작성일이며 실제 학습 시작일이나 실행 성공일을 뜻하지 않는다.",
    "date_start": "2026-09-15",
    "date_label": "2026-09-15",
    "activity": "team",
    "notice": "당시 수정하면서 적어 둔 내용이라, 마지막 코드와는 조금 다를 수 있다. 수정 뒤 실행 결과는 남아 있는 기록에 없다."
  }
];

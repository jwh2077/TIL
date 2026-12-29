window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/09/2026-09-14.js"] = [
  {
    "id": "20260914-priest",
    "project": "ProjectPriest",
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "데이터 테이블"
    ],
    "phase": "직접 구현",
    "date_basis": "Git 커밋 작성일",
    "date": "2026-09-14",
    "title": "몬스터 스탯 DataTable 전환과 사망 처리",
    "summary": "몬스터 수치를 생성자에서 DataTable 행으로 옮기고, 사망 처리와 아이템 드롭을 이어서 작업했다.",
    "study_content": "몬스터 생성자에 박아둔 체력과 공격력 값을 DataTable 행으로 옮겼다. 사망 처리와 삭제 타이머, 아이템 드롭 작업도 같이 이어졌다.",
    "learning_process": "FDataTableRowHandle로 몬스터 행을 지정하고 BeginPlay에서 체력, 공격력, 방어력, 사거리, 최소 피해량과 순찰 반경을 읽었다. 적 종류가 늘어날 때 생성자를 계속 고치지 않도록 수치를 데이터로 빼는 작업이었다.\n\n작업 메모에는 UDataTable*은 테이블 전체를 가리켜서 행 이름을 따로 넘겨야 하고, FDataTableRowHandle은 블루프린트에서 테이블과 행까지 지정할 수 있다고 적었다. 스탯을 옮기다 더 편한 방법을 찾은 것이다. DataTable에서 읽게 된 스탯은 BP에서 바꾸지 못하게 EditAnywhere를 VisibleAnywhere로 바꿨고, 팀 규칙에 맞춰 if 문에 중괄호도 넣었다.\n\n사망 처리를 고치면서 Capsule 충돌을 끄도록 했다. 메모에는 쓰러져 있어도 충돌이 남아 이상해서 충돌을 없앴는데, 몬스터 팔에 붙은 공격 인식용 컴포넌트가 Block으로 되어 있어 계속 부딪히던 것을 찾아 고쳤다고 적혀 있다.",
    "commits": [
      "32e1455",
      "c881568",
      "ed85981",
      "360a6d3"
    ],
    "references": [
      {
        "label": "변경 코드 · 32e1455",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/32e1455"
      },
      {
        "label": "변경 코드 · c881568",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/c881568"
      },
      {
        "label": "변경 코드 · ed85981",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/ed85981"
      },
      {
        "label": "변경 코드 · 360a6d3",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/360a6d3"
      }
    ],
    "repository": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project",
    "source": [
      "jwh2077 작성자 Git 변경 이력"
    ],
    "verification_note": "날짜는 커밋 작성일이며 실제 학습 시작일이나 실행 성공일을 뜻하지 않는다.",
    "date_start": "2026-09-14",
    "date_label": "2026-09-14",
    "activity": "team",
    "notice": "당시 수정하면서 적어 둔 내용이라, 마지막 코드와는 조금 다를 수 있다. 아이템 드롭까지 돌려 본 결과는 적지 않았다."
  }
];

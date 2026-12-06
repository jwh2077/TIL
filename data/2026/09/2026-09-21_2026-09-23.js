window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/09/2026-09-21_2026-09-23.js"] = [
  {
    "id": "20260921-priest",
    "project": "ProjectPriest",
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "Blueprint",
      "AI",
      "디버깅"
    ],
    "phase": "직접 구현",
    "date_basis": "원문 대화 시각 · 한국 시간",
    "date": "2026-09-21",
    "date_end": "2026-09-23",
    "title": "파츠 참조와 근접 공격 연결",
    "summary": "파츠 참조를 GameInstance에서 PartSubsystem으로 합치고, 근접 몬스터의 공격 범위와 Notify 피해를 연결했다.",
    "study_content": "GameInstance → PartInstance → PartManager로 이어지는 참조를 Blueprint에서 어떻게 가져올지 확인했다. 이후 근접 몬스터에서는 BoxComponent의 Begin/End Overlap으로 플레이어를 기억하고, 공격 몽타주의 Notify 시점에 ApplyDamage를 호출하는 코드를 작성했다.",
    "learning_process": "파츠 쪽에서는 GetOrCreatePartInstance가 포인터를 반환해도 되는지, UPROPERTY가 붙은 TMap<FName, TObjectPtr<UPartInstance>>에 보관한 객체를 Blueprint에서 어떻게 변수로 올릴지 물었다. UI를 다시 실행하는 과정에서는 WBP_WeaponParts가 가비지 컬렉션 중 파괴됐다는 SObjectWidget 경고도 확인했다. 몬스터 공격은 몽타주 종료 상태와 공격 범위 Overlap을 먼저 나눈 뒤, 범위 안에 들어온 Player를 저장해서 OnNotifyApplyDamage에서 사용했다.\n\n9월 21일에는 바닥에 떨어진 파츠 액터와 장착 중인 파츠 표시를 추가했다. 22일에는 GameInstance·PartInstance·PartManager로 나눴던 구조를 PartSubsystem 하나로 합치고, WeaponItem이 서브시스템에서 파츠 값을 가져와 적용하도록 바꿨다. 메인 메뉴를 거치지 않아도 실행되게도 고쳤다. 23일에는 사거리 검사를 Decorator에서 AttackRange Task로 옮겨 Blackboard의 AttackRange 값을 갱신하게 했다. 거리는 여전히 FVector::Dist로 쟀다.",
    "questions": [
      "GameInstance가 보관하는 PartInstance와 PartManager를 Blueprint에서 어떻게 참조할 것인가?",
      "TObjectPtr는 일반 포인터나 약한 참조와 어떤 차이가 있는가?",
      "블랙보드에서 여러 AI가 함께 쓸 값을 한 번만 지정할 수 있는가?",
      "Broadcast, Blocking Volume, 메모리 풀링은 현재 작업에서 각각 어디에 쓰이는가?"
    ],
    "mistakes_or_difficulties": [
      "Text와 Name 타입이 달라 Blueprint에서 원하는 핀과 Promote to Variable이 바로 보이지 않았다.",
      "위젯을 다시 실행할 때 SObjectWidget이 가비지 컬렉션 중 파괴됐다는 Ensure가 발생했다.",
      "공격 범위에서 저장한 Player 포인터의 수명과 TObjectPtr·약한 참조의 차이가 섞였다.",
      "블랙보드 초기값을 각 AIController에서 반복해서 넣지 않을 방법을 고민했다."
    ],
    "references": [
      {
        "label": "살펴본 파츠 참조 코드 · 9/18 · 28ed0df",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/28ed0df309400625c8f283a35869a91849e727cf"
      },
      {
        "label": "변경 코드 · 공격 거리 계산 · 9/23 · a7f51b2",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/a7f51b2630d16d9be176f5eeec10441c473745ad"
      },
      {
        "label": "변경 코드 · 공격 범위 Overlap과 피해 적용 · 9/23 · 49c42fc",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/commit/49c42fc0c144d3b137fc0b3e9e2c8b169d462c8d"
      }
    ],
    "repository": "https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project",
    "source": [
      "ChatGPT 대화 · 언리얼 개념 정리 · 2026-09-21~2026-09-23",
      "ChatGPT 대화 · ProjectPriest · 2026-09-23",
      "jwh2077 작성자 Git diff · 28ed0df, a7f51b2, 49c42fc"
    ],
    "verification_note": "코드와 오류를 두고 질문했던 내용에 관련 커밋을 함께 연결해 뒀다. 참고한 파츠 코드는 9/18 커밋이다. 몬스터 피해 적용과 블랙보드 초기화는 수정 뒤 실행 결과가 기록에 없다.",
    "date_start": "2026-09-21",
    "date_label": "2026-09-21 ~ 2026-09-23",
    "activity": "team",
    "notice": "당시 수정하면서 적어 둔 내용이라, 마지막 코드와는 조금 다를 수 있다. 몬스터 피해 적용과 블랙보드 초기화는 실행 결과가 기록에 없다."
  }
];

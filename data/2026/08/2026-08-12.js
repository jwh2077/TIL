window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/08/2026-08-12.js"] = [
  {
    "id": "20260812-001",
    "date": "2026-08-12",
    "title": "Unreal C++ Item 액터 이동과 매크로",
    "project": null,
    "phase": "학습 정리",
    "tags": [
      "Unreal",
      "C++",
      "Actor",
      "컴포넌트",
      "디버깅",
      "개념정리"
    ],
    "summary": "Item이 회전하며 위아래로 움직이게 만들고, 여러 Item이 한곳으로 모이던 원인을 BeginPlay에서 찾았다.",
    "study_content": "Item이 회전하면서 위아래로 움직이게 했다. Tick에서 속도에 DeltaTime을 곱하고 AddActorWorldOffset과 AddActorLocalRotation으로 움직였다. Z 위치가 MaxZ 이상이면 아래로, MinZ 이하이면 위로 방향을 바꿨다.",
    "learning_process": "여러 Item을 배치했는데 플레이하면 같은 위치로 모였다. BeginPlay에서 SetActorLocation으로 위치를 강제로 지정한 것이 원인이었고, 레벨에 배치한 위치를 유지하려면 이 코드를 빼야 한다고 적었다.\n\nUCLASS, UPROPERTY, UFUNCTION의 역할과 UPROPERTY 옵션(VisibleAnywhere, EditAnywhere, EditInstanceOnly, BlueprintReadOnly, BlueprintReadWrite, Category)도 봤다. 모든 변수에 붙일 필요는 없고, 에디터에서 보이거나 수정해야 하는지, 블루프린트에서 쓰는지부터 따져 보기로 했다.",
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/Unreal-C-jw6fy4zd",
    "source": [
      "Velog: Unreal C++ Item 액터 이동과 매크로 정리 (2026-08-12)"
    ],
    "primary_topic": "unreal",
    "date_start": "2026-08-12",
    "date_label": "2026-08-12",
    "activity": "study"
  }
];

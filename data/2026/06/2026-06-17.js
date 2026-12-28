window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/06/2026-06-17.js"] = [
  {
    "id": "20260617-001",
    "date": "2026-06-17",
    "title": "게임에서 캐릭터와 오브젝트 동작 살펴보기",
    "project": "Basecamp",
    "phase": "처음 접함",
    "tags": [
      "Unreal",
      "개념정리",
      "Actor"
    ],
    "study_content": "퍼즐 어드벤처 게임 AVaOut을 플레이하며 할 수 있는 행동과 할 수 없는 행동을 나눠 적었다. 파쿠르 점프, 앉기, 이동, 달리기와 걷기가 있었고 패시브 업그레이드도 있었다. 반대로 지도를 볼 수 없고 적에게 대항할 수도 없었다. 음성 말고는 채팅이나 핑 같은 소통 방법이 없어 팀원 상황을 알 수 없었고, 체력 회복수단은 찾지 못했다.\n\n핵심 기능을 하나씩 뺐을 때 게임이 어떻게 되는지도 따져 봤다. 이동이 없으면 진행이 불가능하고, 튜토리얼·전투·UI는 없으면 불편해진다고 적었다.",
    "code_reference": null,
    "related_topics": [
      "게임 분석",
      "Actor"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/6.17",
    "repository": null,
    "source": [
      "학습 기록",
      "Velog"
    ],
    "primary_topic": "unreal",
    "summary": "게임에서 할 수 있는 행동과 상태 변화, 적·벽·발판 같은 Actor의 역할을 나눠 적었다.",
    "date_start": "2026-06-17",
    "date_label": "2026-06-17",
    "activity": "study",
    "learning_process": "캐릭터가 서 있거나 뛰고, 아이템을 줍거나 피격을 받아 눕는 상태를 적었다. 적은 진행을 방해하고 벽은 이동을 막는다. 발판은 캐릭터나 아이템이 위에 있을 때 상호작용하고, 불은 어두운 곳을 밝힌다. 이렇게 화면에서 보이는 동작과 각 Actor의 역할을 나눠 봤다.",
    "references": [
      {
        "label": "AVaOut (Steam)",
        "url": "https://store.steampowered.com/app/4405950/AVaOut/"
      }
    ]
  }
];

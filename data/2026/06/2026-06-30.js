window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/06/2026-06-30.js"] = [
  {
    "id": "20260630-001",
    "date": "2026-06-30",
    "title": "FPS 발사 기능과 C 자료형",
    "project": "FirstFPS · 첫 주 Blueprint 프로젝트",
    "phase": "따라 해봄",
    "tags": [
      "C",
      "Unreal",
      "Blueprint",
      "자료형",
      "실습",
      "시행착오"
    ],
    "study_content": "IA_Fire 입력부터 사운드, 총구 효과, 랜덤 반동, Line Trace까지 붙여서 FPS 발사 기능을 만들었다.\n\nC에서는 char, int, long, float, double 같은 기본 자료형과 unsigned를 봤다. unsigned int에 -1을 넣으면 4294967295가 저장된다는 것도 적었다. printf는 %d, %u, %f 같은 형식 지정자를 넣어야 하고, scanf는 변수 앞에 &를 붙여 값을 넣을 주소를 알려줘야 했다.",
    "learning_process": "Started에서 IsFiring을 true로 바꾸고 Completed에서 false로 돌려 누르고 있는 동안 계속 발사되게 했다. fire 함수 안에서는 Delay 노드를 쓸 수 없어서 연사 간격은 캐릭터 이벤트 그래프에 두었다. 발사할 때마다 Pitch와 Yaw를 ±0.5 범위에서 랜덤으로 바꿔 반동을 만들었다. 카메라 위치를 시작점으로 잡고 카메라가 보는 방향에 6000을 곱해서 Line Trace 끝점을 만들었고, 무언가 맞으면 Hit Location에서 피격 효과가 나오게 연결했다.",
    "questions": [],
    "mistakes_or_difficulties": [
      "Collision과 Hit 관련 설정이 많아, 각 설정의 의미를 다 이해하지 못한 채 필요한 옵션을 골라 적용했다.",
      "정수와 실수 자료형의 종류와 정확한 크기는 당시 정확히 이해하지 못했다."
    ],
    "code_reference": null,
    "related_topics": [
      "Collision",
      "Hit",
      "printf",
      "scanf",
      "정수",
      "실수"
    ],
    "images": [
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/18b521a5-3495-4cbb-8aab-a3152c5676b8/image.png",
        "caption": "IA_Fire에 마우스 왼쪽 버튼을 연결한 설정"
      },
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/b00fb4cc-b22c-43fc-aa08-42c00428ecaa/image.png",
        "caption": "발사 함수에서 사운드와 총구 효과를 실행한 부분"
      },
      {
        "url": "https://velog.velcdn.com/images/jwh4410/post/2d911772-8d8e-4e36-a7ab-f003f1307dd7/image.png",
        "caption": "충돌 지점에서 피격 효과를 재생하도록 연결한 부분"
      }
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/6.30",
    "repository": "https://github.com/jwh2077/FirstFPS",
    "source": [
      "Velog",
      "사용자 확인: 첫 주 Blueprint 프로젝트는 FirstFPS"
    ],
    "primary_topic": "unreal",
    "summary": "Blueprint로 FPS 발사(연사·사운드·총구 효과·반동·Line Trace)를 만들고, C 자료형과 printf·scanf를 써봤다.",
    "date_start": "2026-06-30",
    "date_label": "2026-06-30",
    "references": [
      {
        "label": "FirstFPS 원본 저장소",
        "url": "https://github.com/jwh2077/FirstFPS"
      }
    ],
    "repository_verification": "사용자가 제공한 저장소 연결 정보 기준. 로컬 FirstFPS 경로를 현재 읽을 수 없어 Git 이력과 Blueprint 노드·실행 결과는 대조하지 않았다.",
    "activity": "personal"
  }
];

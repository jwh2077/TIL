window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-07.js"] = [
  {
    "id": "20260707-001",
    "date": "2026-07-07",
    "title": "스탯 배열과 입력 검증",
    "project": "C / C++ 기초 학습",
    "phase": "따라 해봄",
    "tags": [
      "C++",
      "배열",
      "포인터",
      "조건문",
      "실습",
      "디버깅"
    ],
    "study_content": "HP, MP, 공격력, 방어력을 배열에 넣고 하나씩 입력받았다. 배열 크기는 상수로만 정할 수 있어서 StatCount를 const로 두었다. 0 이하를 넣으면 while로 다시 입력받게 했는데, 문자를 넣으면 정상 동작하지 않아 고칠 점으로 남겼다.",
    "learning_process": "같은 프로젝트 안에서는 소스 파일이 달라도 main 함수가 하나만 있어야 했다. 배열 이름과 &a[0]을 비교해 보니 같은 값이었고, 배열 이름은 값을 바꿀 수 없다는 것도 적었다. 포인터에 3을 더하면 세 칸 뒤의 주소가 되고, *(p + 3)은 그 주소에 있는 값이다.",
    "code_reference": null,
    "related_topics": [
      "스탯",
      "배열",
      "포인터",
      "입력 검증"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.7",
    "repository": null,
    "source": [
      "Velog"
    ],
    "primary_topic": "memory",
    "summary": "스탯 배열에 값을 입력받고 0 이하는 다시 받게 했지만, 문자를 넣으면 정상 동작하지 않는 문제가 남았다.",
    "date_start": "2026-07-07",
    "date_label": "2026-07-07",
    "activity": "study"
  }
];

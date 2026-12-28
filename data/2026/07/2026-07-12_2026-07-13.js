window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-12_2026-07-13.js"] = [
  {
    "id": "20260712-001",
    "date": "2026-07-12/13",
    "title": "함수 오버로딩과 타입 변환",
    "project": "개인 TextRPG",
    "phase": "부분 이해",
    "tags": [
      "C++",
      "함수",
      "오버로딩",
      "타입 변환",
      "템플릿",
      "개념정리"
    ],
    "study_content": "같은 이름의 함수를 매개변수의 자료형이나 개수로 나누는 오버로딩을 공부했다. C에서는 같은 이름의 함수를 만들 수 없지만 C++은 된다. 다만 서로 변환되는 타입끼리 나누거나 매개변수에 기본값을 넣으면 어느 함수가 불릴지 애매해질 수 있어 주의해야 한다.",
    "learning_process": "어떤 함수가 호출되는지 보면서 정확한 타입 일치, 타입 승격, 표준 변환, 사용자 정의 변환을 나눠 적었다. int에서 double로 바뀌는 것은 왜 승격이 아닌지 의문이 남았다. template <typename T>로 타입을 정해 쓰는 함수도 처음 봤다.",
    "code_reference": null,
    "related_topics": [
      "함수 템플릿",
      "implicit conversion",
      "type promotion"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.13",
    "repository": "https://github.com/jwh2077/text-rpg",
    "source": [
      "Velog",
      "개인 TextRPG 학습 기록"
    ],
    "primary_topic": "oop",
    "topic": "syntax",
    "summary": "함수 오버로딩과 호출 순서(정확한 일치 → 승격 → 표준 변환 → 사용자 정의 변환)를 적고 함수 템플릿을 처음 봤다.",
    "date_start": "2026-07-12",
    "date_end": "2026-07-13",
    "date_label": "2026-07-12 ~ 2026-07-13",
    "activity": "personal"
  }
];

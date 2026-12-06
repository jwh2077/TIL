window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-08.js"] = [
  {
    "id": "20260708-001",
    "date": "2026-07-08",
    "title": "입력 검증과 포인터·참조 실습",
    "project": "C / C++ 기초 학습",
    "phase": "따라 해봄",
    "tags": [
      "C++",
      "포인터",
      "참조",
      "함수",
      "조건문",
      "실습"
    ],
    "study_content": "스탯 50포인트를 나눠 넣는 프로그램에서 입력을 검사하는 부분을 ValidateInput 함수로 뺐다. 전날 문자를 넣으면 제대로 동작하지 않던 부분도 이 함수에서 처리했다.",
    "learning_process": "숫자 대신 문자가 들어오면 cin.fail()로 검사했다. clear()로 오류 상태를 지우고 ignore()로 남은 입력을 버린 뒤 다시 받았다. 남은 포인트가 부족한 입력도 되돌렸다.\n\n포인터는 +n을 하면 n × 자료형 크기만큼 이동한 주소가 된다고 적고, 원소가 포인터인 포인터 배열과 배열 전체를 가리키는 배열 포인터도 나눠 봤다. 참조는 변수의 별명처럼 동작하고, 상수 참조로 만들면 읽기만 할 수 있다.",
    "code_reference": null,
    "related_topics": [
      "cin.fail",
      "clear",
      "ignore",
      "포인터",
      "참조"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.8",
    "repository": null,
    "source": [
      "Velog"
    ],
    "primary_topic": "memory",
    "summary": "스탯 50포인트 배분 프로그램의 입력 검사를 ValidateInput으로 빼고, cin.fail·clear·ignore로 문자 입력을 걸렀다.",
    "date_start": "2026-07-08",
    "date_label": "2026-07-08",
    "activity": "study"
  }
];

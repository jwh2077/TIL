window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/07/2026-07-06.js"] = [
  {
    "id": "20260706-001",
    "date": "2026-07-06",
    "title": "C 배열과 포인터",
    "project": "C / C++ 기초 학습",
    "phase": "처음 접함",
    "tags": [
      "C",
      "C++",
      "배열",
      "포인터",
      "참조",
      "개념정리"
    ],
    "study_content": "C를 다시 정리하면서 값과 주소를 나눠 적었다. a는 값, &a는 주소다. 배열 이름도 값이 아니라 주소라서 &a[1]과 a+1은 같은 곳을 가리킨다. 인덱스는 0부터 시작해서 다섯 번째 값은 a[4]로 읽는다.\n\n함수에서는 매개변수에 값을 넣어도 함수 밖에는 적용되지 않고, &로 주소를 받아야 밖의 변수까지 바뀐다고 적었다. void는 반환값이 없다는 뜻이다. 포인터는 주소를 저장하는 변수로, p는 a의 주소, &p는 p 자신의 주소, *p는 a의 값이다.",
    "learning_process": "변수 이름은 컴퓨터가 아니라 사람이 보는 것이라 의도가 드러나게 정해야 한다는 것도 적었다. C++에서는 cin, cout과 공백이 있는 문자열을 받는 getline을 써봤다. 포인터 문법은 봤지만 왜 필요한지는 아직 잘 와닿지 않았다.",
    "code_reference": null,
    "related_topics": [
      "주소",
      "배열",
      "함수",
      "cin",
      "cout",
      "getline"
    ],
    "source_name": "Velog 원문",
    "source_url": "https://velog.io/@jwh4410/7.6",
    "repository": null,
    "source": [
      "Velog"
    ],
    "primary_topic": "memory",
    "summary": "C 배열·함수·포인터를 다시 보며 값과 주소를 나눠 적고, C++ cin·cout·getline을 써봤다.",
    "date_start": "2026-07-06",
    "date_label": "2026-07-06",
    "activity": "study"
  }
];

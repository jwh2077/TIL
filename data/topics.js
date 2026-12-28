/* 분류표: 모든 자료가 함께 쓰는 주제 목록.
   자료에는 넓은 분야(primary_topic·topic·group)와 태그만 적고, 세부 주제는 이 표가 정한다.
   - topics: 태그가 여러 주제에 걸리면 먼저 적힌 주제가 대표가 된다. 태그 하나는 한 주제에만 적는다.
   - sameTags: 뜻이 같은 태그를 오른쪽 이름으로 모은다. 자료에 적힌 태그는 그대로 둔다.
   - sites: 주제가 아니라 문제가 있던 사이트를 나타내는 태그. */
window.TIL_TOPICS = {
  "topics": [
    { "id": "cpp", "title": "C++", "tags": ["C++", "C"] },
    { "id": "syntax", "parent": "cpp", "title": "문법·함수", "tags": ["변수", "자료형", "조건문", "반복문", "중첩 반복문", "함수", "오버로딩", "타입 변환", "템플릿", "구조체", "static", "입출력"] },
    { "id": "memory", "parent": "cpp", "title": "포인터·메모리", "tags": ["포인터", "참조", "메모리", "스마트 포인터", "unique_ptr", "shared_ptr", "weak_ptr"] },
    { "id": "oop", "parent": "cpp", "title": "객체지향", "tags": ["클래스", "객체", "상속", "다형성", "인터페이스"] },

    { "id": "structures", "title": "자료구조·알고리즘" },
    { "id": "ds", "parent": "structures", "title": "자료구조", "tags": ["자료구조", "스택", "연결 리스트", "힙", "해시"] },
    { "id": "stl", "parent": "structures", "title": "STL", "tags": ["STL", "vector", "map", "set", "unordered_map", "unordered_set", "deque", "priority_queue"] },
    { "id": "technique", "parent": "structures", "title": "알고리즘 기법", "tags": ["정렬", "선형 탐색", "이진 탐색", "재귀", "백트래킹", "누적합"] },
    { "id": "array", "parent": "structures", "title": "배열·좌표", "tags": ["배열", "2차원 배열", "행렬", "좌표"] },
    { "id": "tree", "parent": "structures", "title": "트리·탐색", "tags": ["트리", "이진 트리", "DFS", "BFS", "경로 탐색"] },
    { "id": "queue", "parent": "structures", "title": "큐", "tags": ["큐", "우선순위 큐"] },
    { "id": "string", "parent": "structures", "title": "문자열", "tags": ["문자열"] },
    { "id": "simulation", "parent": "structures", "title": "시뮬레이션", "tags": ["시뮬레이션"] },
    { "id": "math", "parent": "structures", "title": "수학", "tags": ["수학", "사칙연산", "나머지", "자릿수", "소수", "약수", "최대공약수", "최소공배수", "진법 변환", "등차수열", "제곱근", "팩토리얼"] },
    { "id": "greedy", "parent": "structures", "title": "그리디", "tags": ["그리디"] },
    { "id": "dp", "parent": "structures", "title": "동적 계획법", "tags": ["DP"] },
    { "id": "bruteforce", "parent": "structures", "title": "완전 탐색", "tags": ["완전 탐색", "순열", "경우의 수"] },
    { "id": "implementation", "parent": "structures", "title": "구현", "tags": ["구현"] },

    { "id": "unreal", "title": "Unreal", "tags": ["Unreal"] },
    { "id": "ai", "parent": "unreal", "title": "적 AI·보스", "tags": ["적 AI", "Behavior Tree", "Blackboard", "AI Perception", "StateTree", "NavMesh"] },
    { "id": "combat", "parent": "unreal", "title": "전투·판정", "tags": ["GAS", "Collision", "공격 판정"] },
    { "id": "character", "parent": "unreal", "title": "캐릭터·애니메이션", "tags": ["캐릭터 이동", "입력", "애니메이션", "캐릭터 외형", "Blender"] },
    { "id": "plan", "parent": "unreal", "title": "기획·설계", "tags": ["기획", "설계"] },
    { "id": "network", "parent": "unreal", "title": "멀티플레이", "tags": ["멀티플레이", "네트워크", "서버", "RPC", "Replication", "NetMode", "NetRole", "NetConnection", "Ownership", "Possess", "PlayerState", "Steam"] },
    { "id": "ui", "parent": "unreal", "title": "UI·HUD", "tags": ["UI"] },
    { "id": "data", "parent": "unreal", "title": "데이터 테이블", "tags": ["데이터 테이블", "데이터"] },
    { "id": "containers", "parent": "unreal", "title": "컨테이너", "tags": ["TArray", "TMap", "TSet"] },
    { "id": "build", "parent": "unreal", "title": "빌드·엔진 설정", "tags": ["빌드", "Build.cs", "헤더", "프로젝트 설정", "Config", "PIE", "프로세스", "DDC"] },
    { "id": "actor", "parent": "unreal", "title": "Actor·게임 진행", "tags": ["Actor", "컴포넌트", "Subsystem", "웨이브"] },
    { "id": "blueprint", "parent": "unreal", "title": "Blueprint", "tags": ["Blueprint"] },

    { "id": "project", "title": "프로젝트·협업", "tags": ["프로젝트", "협업"] },
    { "id": "review", "parent": "project", "title": "발표·돌아보기", "tags": ["발표", "돌아보기", "시연 영상"] },
    { "id": "portfolio", "parent": "project", "title": "포트폴리오·지원", "tags": ["포트폴리오", "이력서", "면접"] },
    { "id": "ai-tools", "parent": "project", "title": "AI 활용", "tags": ["AI 활용", "Claude", "Codex", "MCP"] },
    { "id": "git", "parent": "project", "title": "Git·버전 관리", "tags": ["Git", "SourceTree"] },
    { "id": "test", "parent": "project", "title": "테스트·디버깅", "tags": ["테스트", "디버깅"] }
  ],
  "sameTags": {
    "AI": "적 AI",
    "DataTable": "데이터 테이블",
    "복제": "Replication",
    "형변환": "타입 변환",
    "std::unique_ptr": "unique_ptr",
    "CharacterMovement": "캐릭터 이동",
    "Enhanced Input": "입력",
    "Git 협업": "Git",
    "빈도": "빈도 계산",
    "깊이 우선 탐색": "DFS",
    "너비 우선 탐색": "BFS",
    "동적 계획법": "DP",
    "sort": "정렬",
    "나머지 연산": "나머지",
    "최소값": "최솟값",
    "방문 여부": "방문 처리",
    "배열·좌표": "배열",
    "트리·탐색": "경로 탐색"
  },
  "sites": ["LeetCode", "프로그래머스", "SWEA"]
};

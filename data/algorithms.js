window.TIL_ALGORITHMS = [
  {
    "file": "data/algorithms/lc-2022-convert-1d-array-into-2d-array.js",
    "id": "lc-2022",
    "title": "1차원 → 2차원 배열",
    "group": "array",
    "url": "https://leetcode.com/problems/convert-1d-array-into-2d-array/",
    "status": "통과 확인",
    "date": "2026-08-14",
    "summary": "1차원 배열의 순서를 유지하면서 행과 열의 위치를 직접 계산해 2차원 배열로 옮겼다.",
    "tags": [
      "LeetCode",
      "배열",
      "2차원 배열"
    ],
    "search_text": "순서를 유지해 m행 n열 배열을 만든다. 불가능하면 빈 배열을 반환한다. 빈 2차원 vector에 A[M]이나 A[M, N]으로 바로 값을 넣으려 했다. 먼저 크기를 만들어야 했고 행과 열도 따로 골라야 했다. original.size()가 m*n과 같은지 먼저 검사했다. 같으면 m행 n열 배열을 만들고, num을 하나씩 늘리면서 A[M][N]에 original[num]을 넣었다. 불가능한 경우에는 빈 배열을 반환한다. 제출 코드의 vector<vector<int>>{ 0 }도 빈 바깥 vector가 되지만 return {}라고 적으면 뜻이 더 바로 보인다. 2차원 vector는 행의 수와 각 행의 열 수를 먼저 만들 수 있다. A[M][N]에서 첫 인덱스는 행, 두 번째 인덱스는 열이다. 불가능한 경우의 반환 형태까지 문제 조건과 정확히 맞아야 한다."
  },
  {
    "file": "data/algorithms/lc-566-reshape-the-matrix.js",
    "id": "lc-566",
    "title": "행렬 재구성",
    "group": "array",
    "url": "https://leetcode.com/problems/reshape-the-matrix/",
    "status": "통과 확인",
    "date": "2026-08-17",
    "summary": "행렬의 값을 한 줄짜리 배열에 담은 뒤 새 행과 열에 다시 넣었다.",
    "tags": [
      "LeetCode",
      "2차원 배열",
      "행렬"
    ],
    "search_text": "행 우선 순서를 유지하며 행렬 크기를 바꾼다. 원래 행렬과 결과 행렬의 모양은 달라도 원소의 읽는 순서는 같아야 했다. 처음에는 중간 vector B에 모든 값을 담고 다시 결과 배열로 옮기는 방식을 선택했다. X*Y와 r*c가 다르면 원래 행렬을 반환하고, 같으면 중첩 반복문 두 번으로 평탄화와 재배치를 수행했다. 이 과정에서 y < Y를 Y < y로 쓰거나 두 번째 반복에서 num을 증가시키지 않는 실수를 찾았다. 제출한 코드는 중간 배열 B에 담아 다시 옮긴다. 중간 배열을 없애는 방법도 질문했다. i / 열 수는 행, i % 열 수는 열이므로 원본은 Y, 결과는 c로 나눠야 한다. 숫자 3으로 고정해서는 안 된다. 전체 원소 수가 같아야 reshape가 가능하다. 1차원 인덱스 i는 [i/열 수][i%열 수]로 바꿀 수 있다. 좌표 공식의 나누는 수는 배열마다 그 배열의 열 수다."
  },
  {
    "file": "data/algorithms/lc-867-transpose-matrix.js",
    "id": "lc-867",
    "title": "행렬 전치",
    "group": "array",
    "url": "https://leetcode.com/problems/transpose-matrix/",
    "status": "통과 확인",
    "date": "2026-08-17",
    "summary": "행과 열을 바꾸는 문제를 풀면서 행 개수와 마지막 인덱스를 헷갈렸다.",
    "tags": [
      "LeetCode",
      "2차원 배열",
      "행렬"
    ],
    "search_text": "행과 열을 서로 바꾼다. 전치 결과에서는 원본의 행이 열이 되고 원본의 열이 행이 된다. 그래서 결과 크기를 Y × X로 만들고 result[col][row] = matrix[row][col]로 옮기려 했다. 좌표를 바꾸는 식은 맞았지만 열 수를 matrix[X].size()로 읽었다. X는 마지막 행 번호가 아니라 행의 개수이므로 matrix[X]는 배열 밖을 가리킨다. 행의 개수는 matrix.size(), 열의 개수는 존재하는 한 행인 matrix[0].size()에서 구했다. 결과의 바깥 반복은 원본 열, 안쪽 반복은 원본 행을 순회한다. size()는 개수이며 마지막 인덱스는 size()-1이다. 전치 후 결과 크기는 cols × rows다. 좌표를 바꿀 때 결과와 원본의 인덱스 순서를 함께 적으면 혼동이 줄어든다."
  },
  {
    "file": "data/algorithms/lc-59-spiral-matrix-ii.js",
    "id": "lc-59",
    "title": "나선형 행렬 II",
    "group": "array",
    "url": "https://leetcode.com/problems/spiral-matrix-ii/",
    "status": "통과 확인",
    "date": "2026-08-17",
    "summary": "위·아래·왼쪽·오른쪽 경계를 줄여 가며 나선형으로 행렬을 채웠다.",
    "tags": [
      "LeetCode",
      "2차원 배열",
      "행렬"
    ],
    "search_text": "1부터 n²까지 시계 방향 나선으로 채운다. 처음부터 ux/dx/uy/dy를 두고 네 방향을 따로 채우려 했다. 그런데 n-uy, n-dx로 좌표를 다시 계산하면서 배열 범위를 벗어났고, while 조건도 여러 번 바꿨다. ux와 dx를 위·아래 행, dy와 uy를 왼쪽·오른쪽 열로 사용했다. 위쪽 행을 오른쪽으로 채운 뒤 ux를 늘리고, 오른쪽 열을 아래로 채운 뒤 uy를 줄이는 식으로 한 겹씩 안쪽으로 이동했다. 배열에 접근할 때 경계 변수 자체를 쓰도록 고쳤다. while(ux == dx), while(ux != dx)로 반복을 끝내려던 부분도 num을 기준으로 바꿨다. 1부터 n*n까지 채우고 멈추도록 하니 마지막 한 칸도 처리할 수 있었다. 방향 이동 문제는 현재 위치보다 유효한 경계를 관리하는 편이 단순할 수 있다. 각 방향을 처리한 직후 해당 경계를 한 칸 줄인다. 반복문의 시작·종료 조건을 작은 n으로 직접 추적하면 중복 접근을 확인할 수 있다."
  },
  {
    "file": "data/algorithms/lc-48-rotate-image.js",
    "id": "lc-48",
    "title": "이미지 90도 회전",
    "group": "array",
    "url": "https://leetcode.com/problems/rotate-image/",
    "status": "통과 확인",
    "date": "2026-10-02",
    "summary": "9월 11일에는 값을 덮어쓰는 부분에서 막혔다. 10월 2일에는 네 위치의 값을 임시 변수로 이어 옮겨 제자리 회전을 완성했다.",
    "tags": [
      "배열",
      "행렬",
      "좌표",
      "제자리 회전",
      "LeetCode"
    ],
    "search_text": "입력 행렬을 직접 시계 방향으로 90도 회전한다. 9월 11일에는 값을 옮기는 순간 다른 위치의 원래 값이 사라지는 부분에서 막혔다. 별도 2차원 배열을 만들 수 없어서 이동 순서가 필요했지만, 당시에는 좌표를 순회하는 틀과 임시 변수까지만 만들었다. 10월 2일에는 90도 회전할 때 좌표가 어떻게 변하는지 직접 계산했다. x를 가로, y를 세로로 생각했으므로 vector에는 matrix[y][x]로 접근했다. 크기가 n일 때 시계 방향 회전은 (x, y) → (n - 1 - y, x)이다. 4×4에서는 (0,0) → (3,0) → (3,3) → (0,3) → (0,0)으로 돌아온다.\n\n현재 값을 보관하고 다음 좌표를 계산한 뒤, 그 위치의 원래 값을 먼저 tempB에 담았다. 그다음 현재 값을 넣고 보관한 값으로 다음 이동을 이어 갔다. 이렇게 네 위치를 모두 옮겼다.\n\n모든 좌표에서 시작하면 같은 위치를 반복해서 처리하므로 x < n / 2, y < (n + 1) / 2까지만 시작점을 잡았다. 각 시작점에서 네 번 이동하고, 홀수 크기의 정중앙은 그대로 뒀다. 이 방식으로 21개 테스트를 통과했다. 그런데 코드를 다시 적으면서 matrix[X][Y]로 바꿔 썼다. 내가 정한 좌표에서는 matrix[Y][X]여야 했다. 또 lo < 1이면 다음 위치로 한 번 옮기고 끝나므로 네 위치를 모두 옮기려면 lo < 4가 필요했다. x는 가로, y는 세로로 두었으므로 matrix[y][x]로 접근한다. 좌표 의미와 인덱스 순서를 섞지 않기. 다음 위치에 값을 쓰기 전에 그곳의 원래 값을 보관해야 한다. 일부 시작점에서 네 위치를 한 바퀴씩 옮기면 별도 행렬 없이 회전할 수 있다."
  },
  {
    "file": "data/algorithms/lc-965-univalued-binary-tree.js",
    "id": "lc-965",
    "title": "단일값 이진 트리",
    "group": "tree",
    "url": "https://leetcode.com/problems/univalued-binary-tree/",
    "status": "통과 확인",
    "date": "2026-09-14",
    "summary": "왼쪽만 따라가면 놓치는 노드가 있어 양쪽 자식을 재귀로 돌았다.",
    "tags": [
      "DFS",
      "깊이 우선 탐색",
      "재귀",
      "LeetCode"
    ],
    "search_text": "트리 모든 노드의 값이 같은지 확인한다. 8월 17일에는 왼쪽 끝까지 내려간 다음 일부 오른쪽 자식만 검사하는 코드를 적었다. 이 방식으로는 오른쪽 가지 안쪽의 노드를 놓칠 수 있었다. 이때 DFS/BFS가 뭔지도 물었다. 9월 14일에는 재귀 함수 tree가 자식 값을 반환하고 부모 값과 비교하도록 바꿨다. 불일치가 나오면 멤버 변수 A를 false로 바꾸고 이후 호출을 빠르게 종료하려 했다. 자식 함수가 반환한 값과 현재 노드 값을 비교한다. 한 번이라도 다르면 멤버 변수 A를 false로 두는 방식으로 통과했다. 한쪽 끝만 내려가면 반대쪽 가지의 노드를 놓친다. 이 풀이에서는 값 비교 결과를 A에 남긴다."
  },
  {
    "file": "data/algorithms/lc-100-same-tree.js",
    "id": "lc-100",
    "title": "같은 트리 비교",
    "group": "tree",
    "url": "https://leetcode.com/problems/same-tree/",
    "status": "오답 · 수정 중",
    "date": "2026-09-16",
    "summary": "자식 노드에서 구한 결과를 반환하지 않아 오답이 났다. 재귀 호출의 반환값을 다시 봤다.",
    "tags": [
      "DFS",
      "깊이 우선 탐색",
      "재귀",
      "LeetCode"
    ],
    "search_text": "두 트리의 구조와 대응 값이 같은지 확인한다. 한 번 false가 나오면 더 비교하지 않게 만들고 싶어서 bool A를 재귀 전체에서 공유하려 했다. 하지만 자식 Tree가 false를 반환해도 그 값을 받지 않았고 함수 끝의 true가 결과를 덮었다. A를 값이 아닌 bool&로 바꾸고 자식 구조가 다른 경우를 먼저 검사했다. 그래도 isSameTree에서 A = Tree(...)를 수행하면 마지막 return true가 공유된 false를 다시 true로 바꿀 수 있었다. 자식 호출의 결과를 바로 반환하는 방식으로 다시 정리했다. 둘 다 nullptr이면 true, 한쪽만 nullptr이면 false다. 현재 값과 왼쪽·오른쪽 결과가 모두 같아야 true가 된다. 자식 함수의 false를 받지 않으면 끝의 true가 반환된다. 포인터로 값을 읽기 전에 nullptr인지 검사해야 한다."
  },
  {
    "file": "data/algorithms/pg-1844.js",
    "id": "pg-1844",
    "title": "게임 맵 최단거리",
    "group": "tree",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/1844",
    "status": "통과 확인",
    "date": "2026-09-18",
    "summary": "queue에 좌표를 넣고 같은 거리의 칸을 한 묶음씩 처리했다.",
    "tags": [
      "BFS",
      "너비 우선 탐색",
      "큐",
      "최단 경로",
      "프로그래머스"
    ],
    "search_text": "네 방향 이동으로 목표까지 최소 칸 수를 구한다. 도달 불가면 -1이다. 갈 수 있는 모든 분기를 저장해야 한다는 생각은 있었지만, 거리 순서와 방문 처리를 한 구조 안에서 어떻게 관리할지가 막혔다. queue에 시작 좌표를 넣고 한 레벨의 원소 수만큼 처리한 뒤 count를 증가시켰다. 네 방향 배열로 이웃을 만들고, 방문한 칸은 -1로 바꿔 다시 큐에 들어오지 않게 했다. 큐에 들어 있던 칸 수만큼 처리한 뒤 count를 올렸다. 같은 거리에 있는 칸들을 먼저 처리하므로 별도 거리 배열 없이 이동한 칸 수를 센다. maps를 읽기 전에 배열 범위부터 검사한다. 큐에 넣은 칸을 다시 넣지 않도록 방문 표시를 한다."
  },
  {
    "file": "data/algorithms/pg-132267.js",
    "id": "pg-132267",
    "title": "콜라 문제",
    "group": "simulation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/132267",
    "status": "통과 확인",
    "date": "2026-09-11",
    "summary": "교환해서 받은 병과 남은 병을 따로 계산하고, 지금까지 받은 병의 수를 더했다.",
    "tags": [
      "프로그래머스",
      "나머지",
      "반복문"
    ],
    "search_text": "빈 병을 교환하며 받은 병의 총수를 구한다. 초기 코드에서는 my를 어떤 값으로 시작할지, 받은 콜라를 다음 교환에서 어떻게 빈 병으로 다시 사용할지가 섞여 있었다. my를 현재 가진 빈 병 n으로 시작했다. 한 번 교환할 때 cola=(my/a)*b를 계산하고, answer에는 cola를 더했다. 다음 반복의 빈 병은 교환하고 남은 my%a와 새로 받아 마신 cola의 합이다. 이전 코드에서는 cola를 my에 두 번 더했지만 my=my%a+cola 한 줄이면 충분하다. my가 a와 같은 경우도 교환할 수 있으므로 조건은 my>=a다. 반복 시뮬레이션에서는 현재 상태와 이번 변화량을 다른 변수로 둔다. 몫은 교환 횟수, 나머지는 교환 후 남은 병을 뜻한다. 경계값 my==a를 손으로 확인하면 >와 >=를 구분할 수 있다."
  },
  {
    "file": "data/algorithms/pg-42626.js",
    "id": "pg-42626",
    "title": "더 맵게",
    "group": "queue",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42626",
    "status": "통과 확인",
    "date": "2026-09-11",
    "summary": "최솟값 두 개를 반복해서 꺼내기 위해 최소 힙을 사용하고 종료 조건을 다듬었다.",
    "tags": [
      "프로그래머스",
      "우선순위 큐",
      "priority_queue",
      "힙"
    ],
    "search_text": "가장 작은 두 값을 섞어 모든 값이 K 이상이 되는 최소 횟수를 구한다. priority_queue는 기본적으로 큰 값이 먼저 나오는데 이 문제는 가장 작은 두 값이 필요했다. greater<int>를 지정한 우선순위 큐가 왜 최소 힙이 되는지부터 확인했다. 모든 스코빌 값을 최소 힙에 넣고 top 두 개를 꺼내 첫 번째+두 번째*2를 다시 넣었다. 섞은 횟수는 answer에 누적했다. 반복 조건은 가장 작은 값이 K보다 작을 때다. <=를 사용하면 K와 정확히 같은 값도 불필요하게 섞는다. 두 번째 값을 꺼내기 전에 원소가 두 개 미만인지 검사해야 더 만들 수 없는 경우 -1을 반환할 수 있다. greater<int> 비교자를 사용하면 가장 작은 값이 top에 온다. 전체가 조건을 만족하는지는 최소값 하나만 확인하면 된다. top을 호출하기 전 컨테이너가 비어 있지 않은지 보장해야 한다."
  },
  {
    "file": "data/algorithms/pg-42586.js",
    "id": "pg-42586",
    "title": "기능개발",
    "group": "queue",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42586",
    "status": "통과 확인",
    "date": "2026-09-10",
    "summary": "작업 진행과 배포 묶음을 같은 반복문에서 처리하면서 생기는 0개 배포 문제를 확인했다.",
    "tags": [
      "프로그래머스",
      "배열",
      "반복문"
    ],
    "search_text": "작업 순서대로 완료된 기능을 묶어 배포한다. 앞 작업이 끝나야 뒤 작업도 배포할 수 있으므로, 현재 num부터 연속으로 100 이상인 작업 수를 세려 했다. 완료된 수 count를 세어 결과에 넣고 num을 옮긴 뒤, 현재 작업이 끝날 때까지 남은 작업의 진행도를 하루씩 증가시켰다. 배포한 개수가 0일 때는 결과에 넣지 않도록 했다. 제출 코드는 통과했지만 while 조건에서 배열을 먼저 읽고 범위를 검사하는 부분이 남아 있다. num + count < size와 num < size를 배열 접근보다 먼저 검사해야 한다. 뒤 작업이 끝나도 앞 작업이 끝나야 같이 배포된다. &&는 앞 조건부터 보므로 배열 범위 검사를 먼저 둬야 한다."
  },
  {
    "file": "data/algorithms/pg-12921.js",
    "id": "pg-12921",
    "title": "소수 찾기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12921",
    "status": "오답 · 시간 초과",
    "date": "2026-09-10",
    "summary": "약수를 하나씩 검사하고 반복을 줄여봤지만 시간 초과가 남았다.",
    "tags": [
      "프로그래머스",
      "소수",
      "약수",
      "시간 복잡도"
    ],
    "search_text": "2부터 n까지 소수의 개수를 센다. 각 숫자를 2부터 절반까지 나누며 소수인지 확인했다. break와 홀수만 검사하는 방법으로 반복을 줄였지만 큰 n에서는 여전히 시간 초과가 났다. 짝수는 합성수로 먼저 표시하고 3부터 홀수 약수만 검사했다. 이 과정에서 2도 짝수라는 이유로 제외되는 예외가 생겼고 별도 보정을 넣었다. 2를 따로 처리해도 각 숫자의 약수를 반복해서 찾는 데 시간이 많이 든다. 당시 제출은 68.8점이었다. 아래 에라토스테네스의 체는 배수를 지워나가는 참고 풀이이고, 당시 제출 코드와는 다르다. 최적화 전에 작은 경계값 2, 3, 4를 확인해야 한다. break는 한 숫자의 검사를 줄이지만 전체 복잡도를 충분히 낮추지 못할 수 있다. 정확성 실패와 시간 초과는 원인과 해결 방법이 다르다."
  },
  {
    "file": "data/algorithms/lc-1510-stone-game-iv.js",
    "id": "lc-1510",
    "title": "Stone Game IV · 승패 DP",
    "group": "dp",
    "url": "https://leetcode.com/problems/stone-game-iv/",
    "status": "통과 확인",
    "date": "2026-09-10",
    "summary": "돌을 가져간 뒤 상대가 지는 상태를 만들 수 있는지 dp에 저장했다.",
    "tags": [
      "LeetCode",
      "DP",
      "vector"
    ],
    "search_text": "제곱수만큼 돌을 제거하는 게임의 선공 승패를 구한다. bool 배열에 true와 false만 넣으면 계산 전 상태와 패배 상태를 어떻게 구분하는지, dp[1]과 dp[4]가 왜 모두 true인지가 혼란스러웠다. dp를 0부터 n까지 순서대로 채우면 현재 i보다 작은 상태는 이미 계산되어 있다. i에서 j²개를 가져간 뒤 남는 상태는 i-j*j이며, 그 상태가 상대의 패배라면 현재 상태는 승리다. 초기 코드의 dp[i+j*j]는 미래 상태를 보므로 아직 계산되지 않았다. i-j*j로 바꾸고 false인 이전 상태 하나를 찾으면 dp[i]=true로 두고 반복을 끝낸다. 마지막에는 dp[n]을 반환해야 한다. dp[i]는 돌 i개에서 현재 차례인 사람이 이길 수 있는지를 뜻한다. 선택 후 상대에게 패배 상태를 넘길 수 있으면 현재는 승리 상태다. 작은 인덱스부터 채우면 필요한 이전 결과가 이미 계산되어 있다."
  },
  {
    "file": "data/algorithms/pg-68644.js",
    "id": "pg-68644",
    "title": "두 개 뽑아서 더하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68644",
    "status": "통과 확인",
    "date": "2026-09-08",
    "summary": "중복 합은 set으로 제거했지만 같은 원소를 두 번 선택하지 않도록 반복 시작점을 조정했다.",
    "tags": [
      "프로그래머스",
      "set",
      "중첩 반복문"
    ],
    "search_text": "서로 다른 인덱스의 두 수 합을 중복 없이 오름차순으로 반환한다. 모든 두 수의 합을 만들고 정렬과 중복 제거를 한 번에 처리하기 위해 set을 선택했다. 처음에는 항상 numbers[0]을 더했고, 다음에는 numbers[i]+numbers[b]로 바꿨다. b를 0부터 시작하면 같은 쌍을 반대 순서로 다시 계산한다. b를 i+1부터 시작하면 i와 b가 서로 다른 인덱스가 되고 각 조합을 한 번만 방문한다. b=i로 시작하면 같은 인덱스의 수를 두 번 뽑는 셈이므로 문제 조건과 다르다. 값의 중복과 인덱스의 중복은 다른 문제다. 두 원소 조합은 두 번째 반복을 i+1에서 시작한다. set은 삽입하면서 중복 제거와 정렬을 함께 수행한다."
  },
  {
    "file": "data/algorithms/lc-88-merge-sorted-array.js",
    "id": "lc-88",
    "title": "정렬된 배열 병합",
    "group": "array",
    "url": "https://leetcode.com/problems/merge-sorted-array/",
    "status": "통과 확인",
    "date": "2026-09-08",
    "summary": "nums2를 nums1 뒤에 복사하고 sort로 정렬한 코드가 통과했다.",
    "tags": [
      "LeetCode",
      "배열",
      "정렬"
    ],
    "search_text": "두 정렬 배열을 nums1에 오름차순으로 합친다. 처음에는 nums2를 nums1 뒤에 붙이고 sort하려 했다. 한 번의 순회로 끝내려면 이미 확보된 nums1의 뒤 공간을 어떻게 사용할지가 핵심이었다. m과 n을 각각 마지막 유효 인덱스로 줄이고, nums1의 맨 뒤부터 두 배열의 큰 값을 넣으려 했다. 한쪽 인덱스가 -1이 된 뒤에도 접근하면서 런타임 오류가 생겼다. 뒤에서 큰 값부터 넣는 방법을 시도하다 인덱스 오류가 났다. 통과한 제출은 nums2를 nums1의 빈 구간에 복사한 뒤 sort로 전체를 정렬하는 방식이다. m과 n은 개수라 마지막 인덱스는 각각 m-1, n-1이다. 아래 제출 코드는 복사 후 정렬한다. 뒤에서 합치는 방식과 구분해야 한다."
  },
  {
    "file": "data/algorithms/lc-1347-minimum-number-of-steps-to-make-two-strings-anagram.js",
    "id": "lc-1347",
    "title": "두 문자열의 아나그램 만들기",
    "group": "string",
    "url": "https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/",
    "status": "통과 확인",
    "date": "2026-09-07",
    "summary": "map에 문자별 개수 차이를 쌓았다. 어느 쪽에 남은 문자를 세어야 하는지 헷갈렸다.",
    "tags": [
      "LeetCode",
      "문자열",
      "unordered_map",
      "빈도 계산"
    ],
    "search_text": "t의 문자를 교체해 s와 같은 문자 빈도를 만드는 최소 횟수를 구한다. s의 문자는 +1, t의 문자는 -1로 기록하면 같은 문자는 0이 된다. 이후 pair의 값에 어떻게 접근하고 어떤 부호를 더해야 하는지를 확인했다. unordered_map<char,int>를 순회하며 음수에는 !A.second 또는 -A.second를 적용하고 양수도 더하려 했다. 논리 부정 !는 절댓값이 아니라 0 또는 1을 만든다. !A.second는 부호를 바꾸는 연산이 아니라 참과 거짓을 뒤집는 연산이라 음수에 쓰면 0이 나온다. 두 문자열의 길이가 같아 양수 차이만 더한 결과가 교체 횟수와 같았고 이 코드가 통과했다. A.second > 0인 값만 더한다고 적으면 뜻이 더 분명하다. range-for에서 map 원소는 key와 value를 가진 pair다. !value는 부호 전환이 아니라 논리값 변환이다. 빈도 차이의 어느 방향을 합산할지 문제의 변환 방향으로 결정한다."
  },
  {
    "file": "data/algorithms/pg-181932.js",
    "id": "pg-181932",
    "title": "코드 처리하기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181932",
    "status": "통과 확인",
    "date": "2026-09-04",
    "summary": "문자 1을 만날 때 mode를 전환하고 인덱스의 홀짝에 따라 문자를 선택했다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "조건문"
    ],
    "search_text": "문자 1에서 mode를 바꾸고 해당 인덱스의 문자를 모은다. 문자열을 한 번 순회하면서 mode 0에서는 짝수 인덱스, mode 1에서는 홀수 인덱스의 문자를 모아야 했다. bool mode를 false로 시작하고 code[i]가 문자 1이 아닐 때 현재 mode와 i%2를 비교했다. 문자 1이면 mode=!mode로 전환했다. 숫자 1이 아니라 문자 비교인 code[i] != '1'을 사용했다. 마지막에 answer가 비어 있으면 EMPTY를 반환하는 조건을 추가하면서 요구사항을 완성했다. bool 값은 ! 연산으로 간단히 전환할 수 있다. 문자 리터럴은 작은따옴표를 사용한다. 주 반복이 끝난 뒤 빈 결과 같은 출력 예외를 처리한다."
  },
  {
    "file": "data/algorithms/lc-1603-design-parking-system.js",
    "id": "lc-1603",
    "title": "주차 시스템 설계",
    "group": "simulation",
    "url": "https://leetcode.com/problems/design-parking-system/",
    "status": "통과 확인",
    "date": "2026-09-04",
    "summary": "차량 종류를 배열 인덱스로 바꿔서 종류별로 남은 주차 공간을 저장했다.",
    "tags": [
      "LeetCode",
      "클래스",
      "배열"
    ],
    "search_text": "차량 종류별 남은 공간과 주차 가능 여부를 관리한다. 생성자에서 받은 big, medium, small을 addCar가 계속 사용할 수 있게 어디에 저장해야 하는지 확인했다. 클래스 멤버 A[3]을 만들고 carType-1로 접근했다. 함수 안 지역 변수는 종료되면 사라지지만 멤버 변수는 객체가 살아 있는 동안 유지된다는 점을 연결했다. int A[3]에 생성자 안에서 A={...}로 다시 대입할 수는 없다. 제출 코드에서는 A[0], A[1], A[2]에 각각 값을 넣었다. addCar는 자리가 남아 있으면 하나 줄이고 true, 없으면 false를 반환한다. 객체가 계속 기억할 값은 멤버 변수에 둔다. carType 1~3에서 1을 빼 배열의 0~2에 접근한다. 아래 코드는 vector가 아니라 int 배열을 쓴다."
  },
  {
    "file": "data/algorithms/lc-121-best-time-to-buy-and-sell-stock.js",
    "id": "lc-121",
    "title": "주식 한 번 거래의 최대 이익",
    "group": "greedy",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "status": "통과 확인",
    "date": "2026-09-03",
    "summary": "뒤에서부터 가격을 보면서 가장 높은 가격을 기억하고, 현재 가격과의 차이로 최대 이익을 구했다.",
    "tags": [
      "LeetCode",
      "그리디",
      "배열",
      "최댓값"
    ],
    "search_text": "한 번 사고 이후 팔아 얻는 최대 이익을 구한다. 처음에는 prices.size()부터 접근하고 가능한 차익을 total에 계속 더했다. 그러나 이 문제는 여러 번의 이익 합이 아니라 한 번의 매수와 매도의 최대 차이를 묻는다. 마지막 날부터 거꾸로 보며 가장 높은 가격을 topprices에 저장했다. topprices - prices[i]로 차익을 구하고 profit에는 가장 큰 차익만 남겼다. 첫 인덱스는 size()-1로 고쳤다. 최고 가격과 최대 이익을 각각 max로 갱신했다. 같은 코드를 제출해도 Runtime 값이 달라져 그 숫자만으로 속도를 비교하기는 어려웠다. 미래 값이 필요한 문제는 뒤에서 순회하는 방법을 고려한다. 한 번 거래이므로 차익을 누적하지 않고 최댓값만 저장한다. 실행 시간 표시의 작은 차이보다 O(n), O(1) 구조가 더 안정적인 판단 기준이다."
  },
  {
    "file": "data/algorithms/pg-12953.js",
    "id": "pg-12953",
    "title": "N개의 최소공배수",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12953",
    "status": "통과 확인",
    "date": "2026-09-02",
    "summary": "각 수의 배수를 하나씩 늘려 최소공배수를 찾으려고 했다. 이 방식은 반복이 많아졌다.",
    "tags": [
      "프로그래머스",
      "최소공배수",
      "배열"
    ],
    "search_text": "모든 수의 공통 배수 중 가장 작은 값을 구한다. 각 원소를 자기 자신의 배수로 늘리면 결국 같은 값에서 만난다는 생각으로 현재 최댓값까지 작은 값을 증가시키려 했다. 원본 값을 temp에 보존하고 arr의 각 값을 top 이상이 될 때까지 temp[i]만큼 더했다. 모든 값이 같은지 확인하는 함수를 따로 만들었다. 작은 값에 원래 값을 반복해서 더하고, 모든 값이 같아졌을 때 답으로 반환했다. 이 방식으로 통과했다. 배수로 늘릴 때 더할 원래 값은 temp에 따로 남겨둔다. 모든 값이 같아졌는지 검사하는 함수와 배수를 늘리는 반복을 나눴다."
  },
  {
    "file": "data/algorithms/pg-42587.js",
    "id": "pg-42587",
    "title": "프로세스",
    "group": "queue",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42587",
    "status": "통과 확인",
    "date": "2026-09-02",
    "summary": "대기 순서를 위한 queue와 최고 우선순위를 위한 priority_queue를 함께 사용했다.",
    "tags": [
      "프로그래머스",
      "큐",
      "우선순위 큐",
      "priority_queue"
    ],
    "search_text": "우선순위와 대기 순서에 따른 목표의 실행 순서를 구한다. queue는 가운데 인덱스로 접근할 수 없으므로, 현재 프로세스보다 높은 우선순위가 뒤에 있는지 매번 어떻게 확인할지가 문제였다. queue<pair<int,int>>에 우선순위와 원래 위치를 함께 넣고, 별도 priority_queue에는 우선순위만 넣었다. 현재 queue의 front가 최고 우선순위가 아니면 뒤로 보내고, 같으면 실행했다. priority_queue는 별도 헤더가 아니라 <queue>에 포함된다. 실행할 때 일반 queue와 우선순위 큐에서 값을 함께 pop해야 두 자료구조의 상태가 맞는다. 원래 위치를 pair.second로 보존해 목표인지 확인했다. queue는 순서를, priority_queue는 현재 최댓값 확인을 담당한다. 같은 데이터를 두 자료구조에 둘 때 제거 시점을 함께 맞춘다. pair에 원래 인덱스를 보존하면 재배치 후에도 대상을 찾을 수 있다."
  },
  {
    "file": "data/algorithms/swea-1859.js",
    "id": "swea-1859",
    "title": "백만 장자 프로젝트",
    "group": "greedy",
    "url": "https://swexpertacademy.com/main/code/problem/problemDetail.do?contestProbId=AV5LrsUaDxcDFAXc",
    "status": "통과 확인",
    "date": "2026-09-02",
    "summary": "뒤에서부터 가격을 보며 Maxprice를 바꿨다. 합을 int로 저장한 제출은 실패했고, long long으로 바꾼 뒤 통과했다.",
    "tags": [
      "SWEA",
      "그리디",
      "배열",
      "long long"
    ],
    "search_text": "하루 구매 제한 아래 여러 날 거래의 최대 이익을 구한다. 9월 1일에 문제를 보고 앞에서부터 가격을 비교했다. 뒤에 더 비싼 날이 있는지 찾다가, 거꾸로 보면 어떨지 설명을 들었다. maxPrice도 계속 바꿔야 하는지 물었다. 9월 2일 새벽에는 마지막 날부터 앞으로 돌면서 가격을 비교하는 코드를 적었다. 더 비싼 가격을 만나면 Maxprice를 바꾸고, 더 싸면 그 차이를 합에 더했다. 작성 중에는 total과 totoal을 섞어 쓴 오타도 있었다. 9월 2일 04:55 제출은 Fail이었다. 합을 담는 totoal의 자료형을 int에서 long long으로 바꿨고, 04:56 제출은 Pass였다. 두 제출에서 달라진 코드는 이 자료형뿐이었다. 가격을 여러 날 더하면 합이 int 범위를 넘을 수 있었다. Maxprice는 뒤에서부터 본 가격 중 가장 큰 값으로 두면 된다. 하루 가격은 int에 들어가도 여러 날의 이익을 더한 합은 long long이 필요했다. 통과한 제출에 있던 변수 이름 totoal과 쓰지 않은 my, index, n도 그대로 남겼다."
  },
  {
    "file": "data/algorithms/swea-16910.js",
    "id": "swea-16910",
    "title": "원 안의 점",
    "group": "math",
    "url": "https://swexpertacademy.com/main/code/problem/problemDetail.do?contestProbId=AYcllbDqUVgDFASR",
    "status": "통과 확인",
    "date": "2026-09-10",
    "summary": "정수 좌표를 하나씩 보면서 원 안에 있는지 계산했다. +N에서 빠진 두 점은 마지막에 더했고 이 코드로 통과했다.",
    "tags": [
      "SWEA",
      "좌표",
      "완전 탐색",
      "중첩 반복문"
    ],
    "search_text": "반지름 N의 원에 포함되는 정수 좌표를 센다. x와 y를 -N부터 N까지 움직이면 정사각형을 세는 것처럼 보였다. 실제로 원 안의 점만 남기는 역할은 x*x+y*y<=N*N 조건이 한다. 이중 반복문으로 좌표 후보를 만들고 조건을 만족할 때 count를 증가시켰다. 반복 조건을 x<N, y<N으로 두어 +N 경계가 빠졌고 결과에 2를 더해 보정했다. +N인 세로선과 가로선에서 원 안에 드는 정수점은 각각 (N,0), (0,N)뿐이다. -N 쪽 두 점은 시작값에 포함되어 있으므로 빠진 점은 네 개가 아니라 두 개였다. 보정보다 반복 범위를 <=N으로 쓰는 편이 의도가 분명하다. 이중 반복문은 후보 영역을 만들고 if 조건이 실제 도형을 판정한다. 제곱 거리 비교는 sqrt 없이 원 안 여부를 검사한다. 통과한 제출은 x<N, y<N으로 순회한 뒤 빠진 (N,0), (0,N)을 c+2로 보정했다. My제출에서 08:28과 08:42의 두 제출이 모두 Pass였고, 마지막 제출 코드는 514B였다."
  },
  {
    "file": "data/algorithms/lc-2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points.js",
    "id": "lc-2058",
    "title": "연결 리스트에서 주변보다 크거나 작은 점 찾기",
    "group": "tree",
    "url": "https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/",
    "status": "수정 중",
    "date": "2026-09-01",
    "summary": "이전·현재·다음 값을 비교해 임계점을 찾고 거리를 구하려 했다. 본인 제출 목록의 마지막 결과는 Runtime Error였다.",
    "tags": [
      "LeetCode",
      "연결 리스트",
      "포인터"
    ],
    "search_text": "앞뒤 값보다 모두 크거나 모두 작은 노드(임계점)를 찾고 그 사이의 최소·최대 거리를 구한다. 처음에는 임계점 노드 자체를 first와 last에 저장하고 다시 순회해 거리를 세려 했다. 위치와 거리 변수가 섞이면서 최소 거리의 기준이 불분명해졌다. findpoint에서 지역 최솟값·최댓값을 판정하고 num, num2를 증가시키려 했다. 벡터 초기화 문법과 nullptr 접근을 수정했지만 num2 증가와 첫 임계점 처리, p의 유효성 검사가 남았다. 첫 번째 위치와 직전 위치를 숫자로 저장하는 방법도 정리해 봤다. 이렇게 하면 거리를 구하려고 노드를 다시 따라가지 않아도 된다. 아래에는 이 방식의 참고 예제를 남겼다. 임계점은 이전과 다음 노드가 모두 있는 현재 노드만 될 수 있다. 최소 거리는 연속한 임계점 사이, 최대 거리는 첫 임계점과 마지막 임계점 사이에서 나온다. 노드 자체보다 순회 인덱스를 저장하면 거리 계산이 직접적이다."
  },
  {
    "file": "data/algorithms/lc-26-remove-duplicates-from-sorted-array.js",
    "id": "lc-26",
    "title": "정렬 배열에서 중복 제거",
    "group": "array",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "status": "통과 확인",
    "date": "2026-09-01",
    "summary": "값의 범위와 정렬 상태를 이용해 같은 값의 두 번째 원소부터 erase로 제거했다.",
    "tags": [
      "LeetCode",
      "배열",
      "vector"
    ],
    "search_text": "정렬된 배열을 제자리에서 수정해 서로 다른 값만 앞부분에 남기고 그 개수를 반환한다. -100부터 100까지 각 값을 확인했다. 첫 번째 값은 남기고 같은 값이 또 나오면 erase한 뒤 index를 하나 줄여 당겨진 값을 다시 본다. erase할 때 뒤 원소들이 앞으로 이동한다. 값이 연속해서 중복되면 같은 위치를 다시 검사해야 빠뜨리지 않는다. 배열이 정렬되어 있어 같은 값들이 붙어 있다. erase를 반복하면 뒤 원소를 옮기는 일도 반복된다."
  },
  {
    "file": "data/algorithms/lc-27-remove-element.js",
    "id": "lc-27",
    "title": "특정 값 제거",
    "group": "array",
    "url": "https://leetcode.com/problems/remove-element/",
    "status": "통과 확인",
    "date": "2026-09-01",
    "summary": "순회 중 목표 값을 만나면 erase하고 인덱스를 되돌려 연속된 목표 값도 놓치지 않았다.",
    "tags": [
      "LeetCode",
      "배열",
      "vector"
    ],
    "search_text": "배열에서 val과 같은 원소를 제자리에서 제거하고 남은 원소 수를 반환한다. nums[i]가 val이면 그 위치를 지운 다음 i--를 수행했다. for문의 i++와 합쳐져 같은 인덱스를 다시 확인한다. 지운 뒤에는 다음 값이 현재 위치로 당겨진다. i를 한 칸 줄여 다음 반복에서 그 위치를 다시 검사한다. vector::erase는 원소 수와 인덱스를 함께 바꾼다. 연속 삭제에서는 당겨진 원소를 다시 확인해야 한다. 제자리 문제에서는 덮어쓰기 방식도 검토한다."
  },
  {
    "file": "data/algorithms/lc-58-length-of-last-word.js",
    "id": "lc-58",
    "title": "마지막 단어의 길이",
    "group": "string",
    "url": "https://leetcode.com/problems/length-of-last-word/",
    "status": "통과 확인",
    "date": "2026-08-25",
    "summary": "공백 뒤 새 단어가 시작되면 길이를 1로 초기화하고, 같은 단어가 이어지면 길이를 증가시켰다.",
    "tags": [
      "LeetCode",
      "문자열",
      "조건문"
    ],
    "search_text": "문자열 끝의 공백을 무시하고 마지막 단어의 길이를 반환한다. isAfterSpace로 직전 문자가 공백이었는지 기록했다. 공백 다음의 첫 글자에서는 answer를 1로 다시 시작했다. 끝에 공백이 와도 answer를 지우지 않는다. 다음 단어의 첫 글자를 만날 때만 1로 다시 시작한다. 공백을 만났는지와 마지막 단어 길이를 따로 저장한다."
  },
  {
    "file": "data/algorithms/lc-38-count-and-say.js",
    "id": "lc-38",
    "title": "Count and Say",
    "group": "string",
    "url": "https://leetcode.com/problems/count-and-say/",
    "status": "통과 확인",
    "date": "2026-08-21",
    "summary": "현재 문자를 기준으로 연속 개수를 세고 문자가 바뀌는 순간 결과 문자열에 묶음을 기록했다.",
    "tags": [
      "LeetCode",
      "문자열",
      "to_string"
    ],
    "search_text": "이전 문자열에서 연속한 같은 숫자의 개수와 숫자를 읽어 다음 문자열을 만든다. A를 현재 수열, B를 다음 수열로 두었다. C에는 현재 숫자, D에는 연속 개수를 저장하고 문자가 바뀔 때 D와 C를 붙였다. 문자열을 끝까지 돌고 나면 마지막 묶음이 남는다. 반복문 밖에서 마지막 D와 C를 한 번 더 붙였다. 문자가 바뀔 때 묶음을 붙이는 것만으로는 마지막 묶음이 빠진다."
  },
  {
    "file": "data/algorithms/lc-25-reverse-nodes-in-k-group.js",
    "id": "lc-25",
    "title": "k개 그룹으로 연결 리스트 뒤집기",
    "group": "tree",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "status": "통과 확인",
    "date": "2026-08-20",
    "summary": "노드 연결을 바꾸는 대신 k의 배수 구간 값을 배열에 저장한 뒤 역순으로 다시 써서 통과했다.",
    "tags": [
      "LeetCode",
      "연결 리스트",
      "vector"
    ],
    "search_text": "연결 리스트를 k개씩 묶어 각 묶음의 순서를 뒤집고 남는 노드는 유지한다. 리스트 길이에서 완전한 그룹 수를 구하고, 그 구간의 값을 vector에 저장했다. 각 그룹마다 뒤에서 앞으로 값을 읽어 노드에 덮어썼다. 노드 연결을 바꾸지 않고 val을 덮어쓴 코드가 Accepted를 받았다. 다만 문제에는 값을 바꾸지 말고 노드를 바꾸라는 조건이 있다. 채점 통과와 이 조건을 지켰는지는 별개다. size / k개의 묶음만 뒤집고 남는 노드는 그대로 둔다. 값 변경과 노드 연결 변경은 다르다."
  },
  {
    "file": "data/algorithms/pg-250125.js",
    "id": "pg-250125",
    "title": "이웃한 칸",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/250125",
    "status": "통과 확인",
    "date": "2026-09-17",
    "summary": "방향 배열로 네 이웃을 만들고 행과 열 범위를 차례로 확인한 뒤 색을 비교했다.",
    "tags": [
      "프로그래머스",
      "2차원 배열",
      "좌표",
      "배열 범위"
    ],
    "search_text": "선택한 칸의 상하좌우 중 같은 색인 칸의 수를 센다. dh와 dw를 같은 인덱스의 방향 쌍으로 두었다. h_check와 w_check가 모두 0 이상 n 미만일 때만 board에 접근했다. h_check와 w_check가 범위 안인지 먼저 검사한 뒤 색을 비교한다. 가장자리에서도 배열 밖의 칸을 읽지 않도록 했다. 행과 열의 이동량을 같은 인덱스로 묶어 쓴다."
  },
  {
    "file": "data/algorithms/pg-138476.js",
    "id": "pg-138476",
    "title": "귤 고르기",
    "group": "greedy",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138476",
    "status": "통과 확인",
    "date": "2026-09-07",
    "summary": "크기별 개수를 센 뒤 개수가 많은 종류부터 선택했다. 9월 7일 통과 후 10월 30일에 다시 풀며 map과 우선순위 큐의 역할을 확인했다.",
    "tags": [
      "프로그래머스",
      "그리디",
      "unordered_map",
      "priority_queue",
      "빈도 계산"
    ],
    "search_text": "k개의 귤을 고를 때 포함되는 크기 종류 수의 최솟값을 구한다. 2026-10-30에 다시 풀면서 priority_queue<pair<int,int>>로 크기와 개수를 함께 관리할 수 있을지 생각했다. 같은 값이나 pair를 저장할 수는 있지만, map처럼 키로 접근하거나 같은 크기의 귤을 자동으로 합쳐 주지는 않았다. unordered_map으로 크기별 빈도를 세고 각 빈도를 최대 힙에 넣었다. 가장 큰 빈도부터 k에서 빼며 선택한 종류 수를 증가시켰다.\n\n2026-10-30 재풀이\n처음에는 Q.push(tangerine[i])로 귤의 크기를 넣으려고 했다. 필요한 것은 크기 자체가 아니라 같은 크기의 개수라서 unordered_map의 키에 크기, 값에 개수를 저장하고 큐에는 개수만 넣도록 바꿨다.\n\nfor(int i : M)으로 순회하려 했지만 map의 원소는 pair라 int로 받을 수 없었다. auto로 받아 i.second를 큐에 넣었다. while(k <= 0)으로 거꾸로 쓴 조건도 k > 0으로 고쳤다.\n\nQ.top()으로 꺼낸 값을 다시 M[i]로 조회하려고도 했다. 큐에는 이미 개수가 들어 있으므로 그 값을 바로 k에서 빼야 했다. 가장 많은 종류부터 k에서 빼면 한 종류로 채울 수 있는 수가 가장 많다. k가 0 이하가 될 때까지 꺼낸 횟수를 센다.\n\n재풀이도 크기별 개수를 세고 큰 개수부터 선택하는 같은 방식으로 마무리했다. 이전 코드의 data·num·answer가 이번에는 M·Q·A로 바뀌었고, 핵심 알고리즘은 같았다. 34개 테스트를 모두 통과했다.\n\n전체 귤 개수를 n, 서로 다른 크기 수를 m이라고 하면 평균 시간 복잡도는 O(n + m log m), 공간 복잡도는 O(m)이다. 귤 크기 자체보다 그 크기의 개수가 필요해서 힙에는 개수만 넣는다. unordered_map을 순회할 때는 pair를 받으므로 auto와 .second로 개수를 가져왔다. priority_queue는 중복값과 pair를 저장할 수 있지만 키로 검색하거나 중복된 크기를 자동으로 집계하지는 않는다. 이번에는 크기를 map에서 집계하고 개수의 우선순위를 큐에서 관리하도록 역할을 나눴다."
  },
  {
    "file": "data/algorithms/pg-134240.js",
    "id": "pg-134240",
    "title": "푸드 파이트 대회",
    "group": "simulation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/134240",
    "status": "통과 확인",
    "date": "2026-09-10",
    "summary": "deque 중앙에 0을 두고 같은 음식 번호를 앞뒤에 하나씩 추가해 대칭을 만들었다.",
    "tags": [
      "프로그래머스",
      "deque",
      "to_string"
    ],
    "search_text": "양쪽 선수가 같은 음식 순서와 양을 먹도록 가운데 물 0을 둔 문자열을 만든다. 큰 음식 번호부터 내려오며 food[i]가 2 이상인 동안 push_front와 push_back으로 같은 번호를 넣었다. 가운데 0을 먼저 넣고 큰 음식 번호부터 앞뒤에 붙였다. 한 번 붙일 때마다 같은 음식 두 개를 써서 food[i]를 2 줄인다. 홀수로 남는 음식 하나는 양쪽에 똑같이 나눌 수 없다."
  },
  {
    "file": "data/algorithms/pg-133502.js",
    "id": "pg-133502",
    "title": "햄버거 만들기",
    "group": "simulation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/133502",
    "status": "통과 확인",
    "date": "2026-07-24",
    "summary": "패턴을 찾으면 네 재료를 지우고 인덱스를 뒤로 돌려 제거로 새로 맞닿은 구간을 다시 확인했다.",
    "tags": [
      "프로그래머스",
      "배열",
      "vector",
      "배열 범위"
    ],
    "search_text": "재료 배열에서 1-2-3-1 순서가 생길 때마다 제거해 만들 수 있는 햄버거 수를 센다. 현재 위치부터 네 값이 1,2,3,1인지 검사하고 erase로 제거했다. 이후 i를 네 칸 뒤로 보내 주변을 다시 검사했다. 제출은 통과했지만 i+3을 읽기 전에 남은 길이를 검사하는 조건이 없다. 배열 끝에서도 네 값을 읽으려 할 수 있는 부분은 남아 있다. 지운 자리의 앞뒤가 붙으면 새 햄버거가 생길 수 있다. i+3이 배열 안에 있는지 먼저 검사해야 한다."
  },
  {
    "file": "data/algorithms/pg-12977.js",
    "id": "pg-12977",
    "title": "소수 만들기",
    "group": "bruteforce",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12977",
    "status": "통과 확인",
    "date": "2026-09-21",
    "summary": "서로 다른 세 인덱스를 고르는 반복문을 만들었다. 합이 같아도 고른 조합이 다르면 따로 세어야 했다.",
    "tags": [
      "프로그래머스",
      "소수",
      "완전 탐색",
      "중첩 반복문"
    ],
    "search_text": "서로 다른 세 수를 골라 더했을 때 합이 소수가 되는 조합의 수를 센다. 같은 합이 여러 번 나오면 한 번만 세야 하는지 고민해 set을 생각했다. 소수 판별에서는 홀수와 소수를 섞어 생각했고, 약수 하나를 검사할 때마다 answer를 늘리기도 했다. a < b < c가 되도록 중첩 반복문을 만들었다. 각 합은 소수라고 가정한 뒤 약수를 찾으면 false로 바꾸고, 끝까지 약수가 없을 때만 answer를 한 번 늘리는 형태로 바꿨다. 문제가 세 수의 합 종류가 아니라 세 수를 고르는 방법의 수를 요구하므로 같은 합도 다른 조합이면 따로 센다. 소수 판별도 '어떤 수로 안 나누어진다'가 아니라 '약수가 하나라도 나오면 실패'로 뒤집어 보았다.\n\n대화 중에는 bool b로 반복문 변수 이름을 가리고 2의 배수를 검사하지 않는 코드가 있었다. 통과 제출에서는 bool s로 구분하고 2부터 약수를 검사했다. a < b < c로 순회하면 같은 세 원소를 순서만 바꿔 다시 세지 않는다. 같은 합이 나와도 선택한 인덱스 조합이 다르면 각각 센다. answer는 약수 검사 횟수가 아니라 소수인 조합의 수라서 판별이 끝난 뒤 증가해야 한다."
  },
  {
    "file": "data/algorithms/pg-12945.js",
    "id": "pg-12945",
    "title": "피보나치 수",
    "group": "dp",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12945",
    "status": "통과 확인",
    "date": "2026-09-22",
    "summary": "F(n)까지 저장하려고 vector 크기를 n+1로 고치고, 값이 커진 뒤가 아니라 더할 때마다 나머지를 저장했다.",
    "tags": [
      "프로그래머스",
      "DP",
      "vector",
      "나머지"
    ],
    "search_text": "n번째 피보나치 수를 1234567로 나눈 나머지를 반환한다. vector<int> Fibonacci(n)으로 F(n)에 접근했고 실패 원인을 오버플로우로만 생각했다. 더 큰 자료형을 쓰거나 마지막에만 나머지를 구하는 방법도 시도했다. F(0)과 F(1)을 먼저 넣고 2부터 n까지 앞의 두 값을 더했다. 배열 범위를 맞춘 뒤 각 계산에 % 1234567을 적용했다. n칸 배열의 마지막 인덱스는 n-1이라 F(n)을 저장하려면 n+1칸이 필요했다. 또한 큰 피보나치 수를 만든 뒤 나누면 이미 오버플로우가 나므로 중간 계산마다 나머지를 남겼다. F(0)부터 F(n)까지 저장하려면 vector 크기는 n+1이다. (a+b)%m은 ((a%m)+(b%m))%m과 같아서 계산 중간에 나머지를 구할 수 있다. 제출 내역에는 28.6점, 42.9점 이후 100점이 남아 있다. 통과 코드는 vector<long long>(n + 1)에 매 단계 나머지를 저장한다."
  },
  {
    "file": "data/algorithms/swea-6019.js",
    "id": "swea-6019",
    "title": "기차 사이의 파리",
    "group": "math",
    "url": "https://swexpertacademy.com/main/code/problem/problemDetail.do?contestProbId=AWajaTmaZw4DFAWM",
    "status": "통과 확인",
    "date": "2026-09-23",
    "summary": "파리의 왕복을 하나씩 계산하지 않고 두 기차가 충돌할 때까지의 시간에 파리 속력을 곱했다. 출력 정밀도를 지정한 여섯 번째 제출에서 통과했다.",
    "tags": [
      "SWEA",
      "실수 연산",
      "입출력"
    ],
    "search_text": "서로 다가오는 두 기차가 충돌할 때까지 일정한 속력으로 왕복하는 파리의 이동 거리를 구한다. 샘플에서는 200이 나왔지만 08:29부터 08:42까지 다섯 번의 제출이 오답이었다. B 변수에 기차 B의 속력을 넣은 뒤 다시 파리 속력을 덮어써도 되는지와 실수 출력 방식을 확인했다. D/(A+B)*F 공식을 사용했다. 처음에는 float를 썼고 출력 형식을 빠뜨렸다. setprecision을 쓰면서 <iomanip>을 넣지 않아 컴파일 오류도 겪었다. D를 double로 바꾸고 테스트 케이스별 줄바꿈과 # 번호를 출력했지만 08:42 제출까지는 Fail이었다. 두 기차 사이 거리는 매시간 A+B만큼 줄어들어 충돌 시간은 D/(A+B)가 된다. 계산식은 그대로 둔 채 <iomanip>을 추가하고 fixed와 setprecision(10)으로 출력한 08:44 제출이 Pass를 받았다. 반복되는 왕복을 직접 더하지 않고 전체 이동 시간을 먼저 구할 수 있다. 정수와 실수가 섞인 나눗셈에서는 어느 피연산자가 실수인지 확인한다. setprecision을 쓰려면 <iomanip>이 필요하다. 실수 답은 계산 자료형뿐 아니라 문제에서 요구하는 오차 범위에 맞춰 출력 정밀도도 확인해야 한다."
  },
  {
    "file": "data/algorithms/swea-2005.js",
    "id": "swea-2005",
    "title": "파스칼의 삼각형",
    "group": "implementation",
    "url": "https://swexpertacademy.com/main/code/problem/problemDetail.do?contestProbId=AV5P0-h6Ak4DFAUq",
    "status": "통과 확인",
    "date": "2026-09-28",
    "summary": "첫 행을 {1}로 만든 뒤, 이전 행의 인접한 두 값을 더해 가운데를 채우고 양끝에 1을 놓았다.",
    "tags": [
      "SWEA",
      "2차원 배열",
      "vector",
      "중첩 반복문"
    ],
    "search_text": "첫 줄부터 N번째 줄까지 파스칼의 삼각형을 출력한다. 2차원 vector에서 A.push_back(vector<int>{1})과 A[i].push_back(1)의 차이가 헷갈렸다. 값이 있는지 if로 확인하려다 존재하지 않는 인덱스에 먼저 접근해 Segmentation fault도 발생했다. 처음에는 반복마다 새 행을 두 번 추가해 i와 실제 행 위치가 어긋났다. A[i-1][j+1]을 검사하는 코드도 이전 행의 범위를 벗어났다. 첫 행은 반복문 밖에서 만들고, 새 행은 {1}로 한 번만 추가한 뒤 현재 행에는 계산값과 마지막 1을 넣는 형태로 바꿨다. 가운데 값은 j가 1부터 i-1까지일 때만 만들면 A[i-1][j-1]과 A[i-1][j]가 모두 존재한다. 그래서 인덱스의 값으로 존재 여부를 검사하지 않고 반복 범위로 유효한 위치만 접근했다. A.push_back(vector<int>{1})은 2차원 vector에 새 행을 만든다. A[i].push_back(value)는 이미 존재하는 i번째 행에 값을 추가한다. if(A[index])는 인덱스 존재 여부 검사가 아니라 접근한 값이 0인지 확인하는 코드다. 각 행의 가운데는 이전 행의 [j-1]과 [j]를 더해서 만들 수 있다."
  },
  {
    "file": "data/algorithms/lc-486-predict-the-winner.js",
    "id": "lc-486",
    "title": "양끝의 수를 골라 승자 예측하기",
    "group": "array",
    "url": "https://leetcode.com/problems/predict-the-winner/",
    "status": "오답 · 수정 중",
    "date": "2026-08-27",
    "summary": "양끝 값을 비교해 큰 수를 번갈아 더했지만 [1,5,233,7]에서 오답이 났다.",
    "tags": [
      "LeetCode",
      "배열",
      "조건문"
    ],
    "search_text": "두 사람이 배열 양끝에서 수를 하나씩 골라 점수를 더한다. 둘 다 최선으로 선택할 때 먼저 고른 사람의 점수가 같거나 더 큰지 구한다. 양끝의 수 중 큰 값을 고르고 WinA와 winB에 번갈아 더하는 코드로 풀어봤다. i와 index를 움직여 남은 구간을 줄였다. 앞뒤 값을 비교해 고른 쪽의 위치를 움직였다. 컴파일 오류를 고친 뒤에도 오답이 났다. 마지막 제출은 67개 중 1개만 통과했다. [1,5,233,7]에서는 false가 나왔지만 기대값은 true였다. 큰 값을 번갈아 고르는 코드로는 이 예제를 통과하지 못했다. WinA와 winB에 각각 고른 수를 더하고 마지막에 두 점수를 비교했다. 앞쪽 위치는 i를 늘리고, 뒤쪽 위치는 index를 줄여 옮겼다."
  },
  {
    "file": "data/algorithms/lc-1232-check-if-it-is-a-straight-line.js",
    "id": "lc-1232",
    "title": "좌표가 한 직선 위에 있는지 확인",
    "group": "array",
    "url": "https://leetcode.com/problems/check-if-it-is-a-straight-line/description/",
    "status": "통과 확인",
    "date": "2026-09-29",
    "summary": "x차이 / y차이를 비교하고, 수직선과 수평선은 좌표 차이가 0인지 따로 검사했다.",
    "tags": [
      "LeetCode",
      "좌표",
      "실수 연산",
      "조건문"
    ],
    "search_text": "여러 좌표가 모두 하나의 직선 위에 있는지 확인한다. coordinates가 2차원 vector라서 구조부터 확인했다. coordinates[i][0]은 i번째 점의 x, coordinates[i][1]은 y였다. 첫 두 점의 x차이 / y차이를 r에 넣고, 이후에는 이전 점과 현재 점의 값이 같은지 비교했다. 처음에는 float에 저장하면 실수 나눗셈이 될 줄 알았지만 정수끼리 먼저 계산됐다. 그래서 나누기 전에 분자를 float로 바꿨다.\n\n수직선과 수평선일 때 r = 1을 넣어보기도 했다. 하지만 나머지 점들도 같은 선 위에 있는지는 별도로 검사해야 했다. 좌표 차이를 1과 비교하던 부분도 같은 좌표의 차이는 0이므로 고쳤다. 첫 두 점의 x 차이가 0이면 나머지 x좌표를, y 차이가 0이면 나머지 y좌표를 확인했다. 그 외에는 r을 비교했다. 이렇게 나눠서 제출하니 83개 테스트를 통과했고 Runtime은 0 ms가 나왔다. 바깥 인덱스는 점 번호이고, 안쪽 인덱스는 x와 y를 고른다. float r = 1 / 2는 정수 나눗셈이 먼저 된다. 실수 계산을 하려면 나누기 전에 형변환한다. 수직선은 x좌표가 같고, 수평선은 y좌표가 같다."
  },
  {
    "file": "data/algorithms/lc-155-min-stack.js",
    "id": "lc-155",
    "title": "Min Stack · 최소값을 함께 저장하는 스택",
    "group": "implementation",
    "url": "https://leetcode.com/problems/min-stack/description/",
    "status": "통과 확인",
    "date": "2026-10-01",
    "summary": "값을 넣을 때 그 시점까지의 최소값도 함께 저장했다. 배열과 vector 두 방식으로 풀었다.",
    "tags": [
      "스택",
      "배열",
      "vector",
      "최소값",
      "LeetCode"
    ],
    "search_text": "push, pop, top, getMin으로 값을 넣고 빼면서 현재 최소값도 상수 시간에 반환하는 스택을 만든다. 처음에는 pop()이 최대값을 제거하는 것으로 착각했다. 배열이나 vector의 중간 값을 빼면 뒤 원소를 당겨야 하니 O(1)이 불가능하다고 생각했다. 하지만 스택의 pop()은 마지막에 들어온 값인 top을 제거한다. 배열에서는 값을 실제로 지우지 않고 size만 줄이면 됐다. 현재 최소값이 빠지면 다음 최소값을 찾으려고 다시 순회해야 할 것 같았다. 그래서 실제 값과 함께 각 시점까지의 최소값을 따로 저장했다. 값이 5, 3, 7, 2일 때 최소값 배열은 5, 3, 3, 2가 된다. 2를 빼면 마지막 최소값은 다시 3이다.\n\n호출 횟수가 최대 30,000번이라 배열도 30,000칸으로 만들었다. val에는 넣은 값, min에는 이전 최소값과 새 값 중 작은 값을 저장하고 size를 늘렸다. pop은 size를 줄이고, top과 getMin은 size - 1 위치를 읽었다. vector로 바꿀 때는 빈 vector에 val[size] = value로 접근했다. 아직 그 위치가 없어서 push_back()으로 추가하도록 고쳤다. min.back()도 비어 있을 때 읽으면 안 되므로 첫 값은 따로 넣었다. pop에서는 두 vector의 마지막 원소를 함께 뺐다. 배열과 vector 풀이 모두 45개 테스트를 통과했다. 스택은 마지막에 넣은 값을 먼저 꺼내는 LIFO 구조다. push는 맨 위에 추가하고 pop은 제거하며 top은 값을 확인한다. 최소값을 하나만 기억하는 대신 각 위치까지의 최소값을 저장하면 pop 이후에도 마지막 min 값을 읽으면 된다. 고정 배열 풀이의 네 연산은 모두 O(1)이다. vector의 push_back은 재할당이 일어날 수 있어 분할 상환 O(1), 한 번의 최악 시간은 O(n)이다. vector 풀이의 나머지 세 연산은 O(1)이다. 배열은 size를 직접 관리하고, vector는 push_back(), pop_back(), back()으로 마지막 원소를 다룬다."
  },
  {
    "file": "data/algorithms/lc-2514-count-anagrams.js",
    "id": "lc-2514",
    "title": "Count Anagrams · 팩토리얼 계산에서 막힘",
    "group": "math",
    "url": "https://leetcode.com/problems/count-anagrams/description/",
    "status": "미완성",
    "date": "2026-09-30",
    "summary": "풀이 실패·보류. 중복 문자를 고려한 경우의 수는 계산했지만, 나머지 연산 뒤의 나눗셈에서 막혔다.",
    "tags": [
      "문자열",
      "팩토리얼",
      "경우의 수",
      "나머지 연산",
      "LeetCode"
    ],
    "search_text": "문장을 이루는 각 단어의 문자 순서를 바꿔 만들 수 있는 서로 다른 애너그램의 수를 구한다. 결과는 1,000,000,007로 나눈 나머지를 반환한다. 처음에는 단어별 애너그램을 직접 만들어 set에 넣으려고 했다. 하지만 경우의 수가 많아 시간 초과가 날 것 같아서 직접 만들지 않고 개수를 계산하는 방식으로 바꿨다. 서로 다른 문자가 n개면 n!이고, 중복된 문자가 있으면 그 개수의 팩토리얼로 나눈다. \"too\"는 3! / 2! = 3, \"aabb\"는 4! / 2! / 2! = 6, \"aaabbc\"는 6! / 3! / 2!로 계산할 수 있다는 것까지 이해했다.\n\n소문자는 26개라 int alphabet[26] = {}를 만들고 alphabet[s[j] - 'a']++로 개수를 셌다. 공백이나 마지막 문자에서 단어의 경우의 수를 계산해 A에 곱했다. 단어 하나가 끝나면 anagrams를 비우고 alphabet도 모두 0으로 돌려 다음 단어에 사용했다. 팩토리얼이 빠르게 커져 int와 long long으로도 오버플로가 났다. 계산 중간에 % 1000000007을 넣어봤지만, 나머지를 구한 값에 일반적인 /를 쓰면 원래의 나눗셈과 같은 결과가 나오지 않았다. 큰 팩토리얼의 오버플로를 막으면서 나눗셈까지 처리하는 방법을 아직 몰라 여기서 보류했다. 단어 길이의 팩토리얼을 중복된 각 문자 개수의 팩토리얼로 나누면 서로 다른 배열의 수를 계산할 수 있다. 소문자에서 a를 빼면 알파벳 개수 배열의 0~25번 위치로 사용할 수 있다. 다음 단어를 계산하기 전에 문자열과 알파벳 개수 배열을 초기화했다. 나머지 연산을 적용한 값끼리 일반 나눗셈을 하는 것으로는 원래 계산을 대신할 수 없었다."
  },
  {
    "file": "data/algorithms/lc-70-climbing-stairs.js",
    "id": "lc-70",
    "title": "Climbing Stairs · 이전 두 계단의 경우의 수 더하기",
    "group": "dp",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "status": "통과 확인",
    "date": "2026-10-06",
    "summary": "1칸과 2칸을 조합해 직접 세다가, 마지막에 올 수 있는 위치가 n - 1과 n - 2라는 점으로 경우의 수를 나눴다.",
    "tags": [
      "DP",
      "계단",
      "vector",
      "경우의 수",
      "LeetCode"
    ],
    "search_text": "한 번에 1칸 또는 2칸씩 올라갈 때, n번째 계단에 도달하는 방법의 수를 구한다. 처음에는 1칸씩 올라가서 n에 도착한 뒤, 1 두 개를 2 하나로 바꿔 가며 세려고 했다. 2가 들어갈 수 있는 개수로 구하면 될까 생각했는데, 뭔가 이 방식은 아닌 것 같았다. 작은 계단부터 경우의 수를 직접 적었다.\n\n1: 1\n2: 11, 2\n3: 111, 12, 21\n4: 1111, 112, 121, 211, 22\n5: 11111, 1112, 1121, 1211, 2111, 122, 212, 221\n\nDP로 풀려면 문제를 쪼개야 하는데, 각 계단에 도달하는 경우의 수를 따로 보면 어떨까 생각했다. n번째 계단으로 한 번에 올 수 있는 곳은 n - 1이나 n - 2니까, 그 둘에 도달하는 경우의 수를 더하면 됐다. 계단 수를 키로 map에 넣고 이전 두 값을 더하려고 했다. 그런데 계단 번호로 접근할 거라면 굳이 map을 쓸 필요 없이 vector의 인덱스로 접근하면 되는 것이었다.\n\nA[1] = 1, A[2] = 2를 넣고 3부터 A[i] = A[i - 1] + A[i - 2]로 채웠다. n이 1일 때는 A[2]에 접근하기 전에 반환하도록 했다. 45개 테스트를 통과했다. n번째 계단에는 n - 1에서 1칸, n - 2에서 2칸 올라오는 두 경우가 있다. 각 계단까지의 경우의 수를 vector에 저장하고 이전 두 값을 더했다."
  },
  {
    "file": "data/algorithms/pg-160586.js",
    "id": "pg-160586",
    "title": "대충 만든 자판 · 문자별 최소 입력 횟수",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/160586",
    "status": "풀이 진행 중",
    "date": "2026-10-06",
    "summary": "keymap과 targets가 하나씩 대응한다고 생각했다가, 모든 키에서 문자별 최소 횟수를 먼저 구하는 방향으로 바꿨다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "unordered_map",
      "최솟값"
    ],
    "search_text": "여러 키에 적힌 문자로 targets를 입력할 때 필요한 최소 누름 횟수를 구한다. 입력할 수 없는 문자열은 -1이다. 처음에는 keymap[0]이 targets[0] 전용 키인 줄 알았다. 그래서 keymap[i] 안에서 targets[i]의 문자를 찾으려고 했다. find(keymap[i].begin(), keymap[i].end(), ...)로 위치를 찾으려 했다. find()는 정수 인덱스가 아니라 iterator를 반환했다. 안쪽 반복문에서 찾을 대상도 문자열 전체가 아니라 targets[i][j] 한 문자였다.\n\nunordered_map<char, int> key에 문자별 최소 입력 횟수를 저장하는 방법을 생각했다. \"ABACD\"라면 A는 1, B는 2, C는 4, D는 5다. 같은 문자가 다시 나와도 마지막 값으로 덮지 않고 작은 값을 남겨야 한다. 예제를 다시 보니 keymap 전체가 사용할 수 있는 모든 키 정보였다. [\"ABACD\", \"BCEFD\"]에서 B는 첫 키로 2번, 둘째 키로 1번이므로 1을 저장하면 된다. 모든 keymap을 먼저 훑고 targets를 따로 계산하는 쪽으로 바꿨다. 모든 키에서 문자별 최소 입력 횟수를 먼저 저장한다. targets를 하나씩 돌며 각 문자의 횟수를 더하는 구조를 생각했다. 입력할 수 없는 문자가 있으면 -1을 반환해야 한다."
  },
  {
    "file": "data/algorithms/lc-51.js",
    "id": "lc-51",
    "title": "N-Queens · 한 행씩 놓고 되돌아가기",
    "group": "bruteforce",
    "url": "https://leetcode.com/problems/n-queens/",
    "status": "통과 확인",
    "date": "2026-10-21",
    "summary": "10월 8일에는 공격 검사와 정답 저장을 완성하지 못했다. 10월 21일에는 위쪽 세 방향을 경계까지 검사하고, 한 행씩 퀸을 놓았다가 되돌리며 모든 배치를 구해 통과했다.",
    "tags": [
      "LeetCode",
      "백트래킹",
      "재귀",
      "완전 탐색",
      "2차원 배열"
    ],
    "search_text": "n × n 체스판에 서로 공격하지 않는 퀸 n개를 배치하고 가능한 체스판들을 반환한다. 같은 행·열·대각선에 퀸을 놓을 수 없다. 가능한 배치가 없으면 빈 결과를 반환한다. 2026-10-08 · 처음 생각한 접근\n\n처음에는 퀸을 최대한 많이 놓는 문제인 줄 알았는데, 정확히 n개를 놓는 문제였다. 작은 크기부터 생각해 보니 n=1은 가능하고, n=2와 n=3은 불가능하며, n=4에서는 배치할 수 있었다. 불가능할 때도 -1이 아니라 빈 결과를 반환해야 했다. 한 좌표에 퀸을 놓고 공격 범위를 모두 표시한 다음, 공격받지 않는 곳을 찾으려고 했다. 그런데 놓고 지울 때마다 범위를 다시 관리해야 했고, 검사 반복문도 4중으로 늘어나 복잡해졌다.\n\n더 놓을 수 없으면 이전 위치로 돌아가 다른 자리를 시도해야 하니 재귀가 맞을 것 같았다. 한 행에 하나만 놓는 방식으로 바꾸면 현재 행의 열들을 확인하고, 가능한 곳에 Q를 놓은 뒤 다음 행으로 넘어갈 수 있었다. 돌아오면 다시 .으로 지우는 흐름이다. 아래쪽 행에는 아직 퀸이 없으므로 왼쪽 위·위·오른쪽 위만 검사하려고 방향 배열을 적었다. 체스판 하나를 vector<vector<string>>으로 만들려 했던 부분도 헷갈렸다. 현재 판은 vector<string>, 정답 판 여러 개는 vector<vector<string>>으로 나눌 수 있었다.\n\n한 행에 하나씩 놓으면 row가 지금까지 놓은 퀸의 수 역할을 한다. row == n일 때 현재 board를 정답에 저장하는 구조까지 생각했다. 하지만 놓아도 되는지 검사하는 부분, 재귀 함수의 매개변수, 정답 board를 저장하는 부분은 아직 코드로 완성하지 못했다. 재귀와 좌표, 공격 검사, 상태 복구를 한 번에 생각하려니 복잡해져 여기까지 진행했다.\n\n2026-10-21 · 이어서 완성한 풀이\n\n퀸의 개수를 Q로 따로 관리하려던 방식 대신 현재 행 번호 num을 사용했다. 첫 행의 각 열에 퀸을 놓고 Queens(t, 1)로 다음 행부터 탐색했다.\n\n위쪽 세 방향을 한 칸씩만 검사했는데, 퀸은 같은 방향의 모든 칸을 공격하므로 경계까지 확인하도록 바꿨다. 방향값 -1을 다시 빼서 반대로 움직이던 부분을 고치고, 방향마다 tX와 tY를 새로 잡았다. 다음 좌표를 먼저 계산한 뒤 while 조건에서 범위를 검사해 배열 밖에 접근하지 않도록 했다.\n\n열을 while(true)로 돌다가 종료 조건이 없어 for문으로 바꿨다. 그 안에 남아 있던 Y++ 때문에 일부 열을 건너뛰어 중복 증가도 지웠다.\n\n놓을 수 있는 칸은 Q로 바꾸고 다음 행을 재귀로 탐색했다. 돌아오면 .으로 되돌려 다른 열을 시도했다. num이 보드 크기에 도달하면 현재 판을 A에 저장했고, 9개 테스트를 모두 통과했다. 현재 row에서 col을 0부터 n-1까지 확인하고, 놓을 수 있으면 다음 행을 시도하는 구조로 생각했다. 재귀에서 돌아오면 놓았던 Q를 지워 다른 배치를 시도해야 한다. 한 행에 하나씩 놓으면 Q를 따로 세지 않고 row == n으로 배치 완료를 판단할 수 있다. 선택 → 재귀 → 선택 취소를 반복해 가능한 배치를 모두 저장했다. 반복문의 종료 조건뿐 아니라 인덱스를 중복해서 증가시키는지도 확인해야 했다."
  },
  {
    "file": "data/algorithms/lc-257-binary-tree-paths.js",
    "id": "lc-257",
    "title": "Binary Tree Paths · 루트부터 리프까지 경로 이어 붙이기",
    "group": "tree",
    "url": "https://leetcode.com/problems/binary-tree-paths/",
    "status": "통과 확인",
    "date": "2026-10-12",
    "summary": "현재 경로를 문자열 temp로 재귀 함수에 전달하고, 양쪽 자식이 없는 리프에 도착하면 결과에 저장했다.",
    "tags": [
      "이진 트리",
      "재귀",
      "DFS",
      "문자열",
      "리프 노드",
      "깊이 우선 탐색",
      "LeetCode"
    ],
    "search_text": "이진 트리에서 루트부터 리프까지의 모든 경로를 문자열로 반환한다. 루트의 값을 to_string으로 바꾸고 tree(root, temp)를 호출했다. 자식 노드로 내려갈 때마다 현재 경로에 ->와 자식의 값을 붙여 전달했다. 왼쪽과 오른쪽 자식이 모두 nullptr이면 리프에 도착한 것이므로 A에 temp를 넣고 반환했다. 자식이 있는 쪽만 재귀 호출하고, temp는 값으로 전달해 각 호출에서 경로를 이어 갔다. 재귀 호출로 왼쪽과 오른쪽 자식을 탐색했다. 경로 문자열을 값으로 전달하면서 루트부터 현재 노드까지의 경로를 관리했다. 양쪽 자식이 모두 없을 때 완성된 경로를 결과에 저장했다."
  },
  {
    "file": "data/algorithms/lc-46-permutations.js",
    "id": "lc-46",
    "title": "Permutations · 선택한 숫자를 되돌리며 순열 만들기",
    "group": "bruteforce",
    "url": "https://leetcode.com/problems/permutations/",
    "status": "통과 확인",
    "date": "2026-10-13",
    "summary": "사용 여부를 표시하고 숫자를 선택한 뒤 재귀 호출했다. 돌아오면 숫자와 사용 표시를 되돌려 다른 순열을 만들었다.",
    "tags": [
      "순열",
      "재귀",
      "백트래킹",
      "vector",
      "방문 여부",
      "DFS",
      "깊이 우선 탐색",
      "LeetCode"
    ],
    "search_text": "서로 다른 정수 배열에서 가능한 모든 순열을 반환한다. 방문 여부를 map으로 관리할지 vector<bool>로 관리할지 고민했다. 완성된 순열은 vector<vector<int>> A에, 현재 고른 숫자는 vector<int> temp에 저장했다. vector<bool> val로 각 인덱스의 사용 여부를 관리하고, continue 대신 if (!val[i]) 안에서 아직 쓰지 않은 숫자를 선택했다. val[i] = true로 표시하고 temp에 숫자를 넣은 뒤 re(nums)를 호출했다. 돌아오면 temp.pop_back()으로 마지막 숫자를 빼고 val[i] = false로 되돌렸다. temp.size() == nums.size()이면 순열 하나가 완성된 것이므로 A에 넣고 반환했다. 현재 선택한 숫자 수가 입력 크기와 같아지면 순열을 저장했다. 사용 여부는 숫자 값이 아니라 입력 배열의 인덱스로 관리했다. 선택 → 재귀 호출 → 선택 취소 순서로 상태를 복구해야 다른 순열을 탐색할 수 있었다."
  },
  {
    "file": "data/algorithms/swea-11315.js",
    "id": "swea-11315",
    "title": "오목 판정 · 네 방향으로 연속된 돌 확인하기",
    "group": "implementation",
    "url": "https://swexpertacademy.com/main/code/problem/problemDetail.do?contestProbId=AXaSUPYqPYMDFASQ",
    "status": "통과 확인",
    "date": "2026-10-19",
    "summary": "문자열로 오목판을 받고, 돌이 있는 칸에서 네 방향을 확인했다. 범위를 벗어나지 않도록 마지막으로 접근할 칸을 먼저 검사했다.",
    "tags": [
      "오목",
      "vector",
      "문자열",
      "배열 범위",
      "완전 탐색",
      "SWEA"
    ],
    "search_text": "N×N 오목판에서 돌이 다섯 개 이상 연속하는지 확인한다. 처음에는 2차원 배열을 쓰려고 했는데, 입력이 문자열 형태라 vector<string>으로 받았다. 모든 칸을 돌면서 현재 칸이 o일 때 오른쪽, 아래쪽, 오른쪽 아래, 왼쪽 아래로 다섯 칸씩 확인했다. 배열 범위를 벗어나 접근하면서 Segmentation fault가 났다. 각 방향에서 마지막 칸까지 범위 안에 있는지 먼저 검사하도록 바꿨다. 돌이 아닌 칸은 continue로 건너뛰고, 방향을 확인하다 돌이 끊기면 break로 해당 반복문을 끝냈다. 반복문 뒤에서 l == 5이면 다섯 칸을 모두 확인한 것으로 판단했다. YES와 NO는 탐색을 마친 뒤 테스트 케이스마다 한 번만 출력했다. 문자열로 들어오는 판은 vector<string>으로 받을 수 있다. 접근하기 전에 각 방향의 마지막 좌표가 범위 안인지 확인했다. continue는 다음 반복으로 넘어가고, break는 해당 반복문을 끝낸다. 반복문이 끝난 뒤 l == 5인지 확인해 다섯 칸이 모두 이어졌는지 판단했다."
  },
  {
    "file": "data/algorithms/pg-12939.js",
    "id": "pg-12939",
    "title": "최댓값과 최솟값 · 공백으로 숫자 나누기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12939",
    "status": "통과 확인",
    "date": "2026-10-20",
    "summary": "공백이 나올 때까지 문자를 모으고 stoi()로 숫자로 바꿨다. 첫 숫자로 최솟값과 최댓값을 초기화한 뒤 나머지 숫자와 비교했다.",
    "tags": [
      "문자열",
      "stoi",
      "to_string",
      "최솟값",
      "최댓값",
      "프로그래머스"
    ],
    "search_text": "공백으로 구분된 정수 문자열에서 최솟값과 최댓값을 찾아, 최솟값과 최댓값 순서로 공백을 사이에 둔 문자열을 반환한다. 처음에는 문자열을 뒤에서부터 탐색하면서 음수 부호를 확인하려고 했다. 숫자가 공백으로 구분된다는 점을 이용해 문자를 하나씩 모으는 방식으로 바꿨다. for문을 1부터 시작해서 첫 문자를 건너뛰는 문제가 있어 0부터 돌도록 수정했다. while 조건을 잘못 썼을 때는 stoi()에 빈 문자열이 넘어가 std::invalid_argument 오류가 났다. 공백이 아니면 t2에 문자를 모으고, 공백을 만나면 stoi(t2)로 변환하도록 했다. 마지막 숫자도 같은 방식으로 처리하려고 s 끝에 공백 하나를 붙였다. min과 max의 초기값은 bool f로 첫 숫자인지 구분해 넣었고, 이후 숫자와 비교해 갱신했다. 숫자 하나를 처리하고 나면 t2.clear()로 비웠다. 공백을 기준으로 문자를 모아 음수 부호까지 포함한 숫자 문자열을 만들었다. stoi()에 빈 문자열이 넘어가지 않도록 반복문 조건과 문자열이 채워지는 시점을 확인했다. 첫 숫자로 min과 max를 초기화하고, 마지막 숫자는 끝에 붙인 공백으로 처리했다. stoi(), to_string(), getline(), stringstream, istringstream, ostringstream의 사용법과 차이를 공부했다. 최종 제출에서는 stoi()와 to_string()을 사용했다."
  },
  {
    "file": "data/algorithms/pg-389481.js",
    "id": "pg-389481",
    "title": "봉인된 주문 · 주문을 숫자로 바꿔 순서 조정하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389481",
    "status": "통과 확인",
    "date": "2026-10-20",
    "summary": "주문을 26진법과 비슷한 숫자로 바꿔 정렬했다. 삭제된 주문만큼 목표 순서를 조정한 뒤 다시 문자열로 변환했다.",
    "tags": [
      "진법 변환",
      "문자열",
      "정렬",
      "long long",
      "프로그래머스"
    ],
    "search_text": "알파벳 소문자 주문이 길이 우선, 같은 길이에서는 사전순으로 나열되어 있다. bans의 주문을 삭제한 뒤 n번째 주문을 구한다. n이 최대 10^15라 모든 주문을 만들면 시간 초과가 날 것이라고 생각했다. 알파벳 주문을 26진법 숫자처럼 다루면 어떨까 생각했다. 처음에는 n만 문자열로 바꾸고 bans는 문자열 상태로 비교하려고 했다. 하지만 길이 우선, 사전순으로 정렬해야 해서 문자열에 기본 sort()만 쓰면 문제에서 원하는 순서가 되지 않았다.\n\nbans의 각 주문을 a=1, z=26으로 두고 num = num * 26 + (c - 'a' + 1)로 long long 숫자로 바꿨다. 숫자로 바꾸면 기본 sort()로 정렬할 수 있었다. 정렬된 삭제 주문을 앞에서부터 보면서 현재 n 이하이면 n을 하나 늘렸다. 처음의 n에 고정해서 비교하는 것이 아니라, 삭제 주문을 반영하면서 변경되는 n과 계속 비교해야 했다.\n\n마지막 숫자를 주문으로 되돌릴 때는 a=1, z=26이라 나머지를 구하기 전에 n--를 했다. n % 26으로 문자를 붙이고 n을 26으로 나눴다. 문자가 뒤에서부터 만들어져 마지막에 reverse()로 뒤집었다. 문자열을 숫자로 바꾸는 내부 변수도 n에서 num으로 바꿔 함수 매개변수와 구분했다. 문자열을 숫자로 바꾸면 길이 우선·사전순인 주문의 순서를 숫자 정렬로 다룰 수 있었다. 삭제 주문을 반영할 때는 계속 바뀌는 목표 순서 n을 기준으로 비교했다. a가 1부터 시작하므로 문자열로 되돌릴 때는 n을 하나 줄인 뒤 나머지를 계산했다. 나머지로 얻은 문자는 뒤에서부터 쌓이므로 reverse()로 순서를 뒤집었다."
  },
  {
    "file": "data/algorithms/lc-529-minesweeper.js",
    "id": "lc-529",
    "title": "Minesweeper · 주변 지뢰를 세고 빈 칸 펼치기",
    "group": "array",
    "url": "https://leetcode.com/problems/minesweeper/description/",
    "status": "통과 확인",
    "date": "2026-10-21",
    "summary": "8방향의 지뢰 수를 먼저 센 뒤, 지뢰가 없으면 현재 칸을 B로 바꾸고 아직 공개되지 않은 E만 재귀로 탐색했다.",
    "tags": [
      "DFS",
      "재귀",
      "2차원 배열",
      "8방향 탐색",
      "방문 처리",
      "깊이 우선 탐색",
      "LeetCode"
    ],
    "search_text": "지뢰찾기 판에서 클릭한 칸을 공개한다. 지뢰면 X로 바꾸고, 빈 칸이면 주변 지뢰 수를 표시하거나 지뢰가 없는 영역을 펼친다. 클릭한 곳이 M이면 X로 바꾸고 바로 반환하도록 했다. 빈 칸에서 주변으로 탐색을 이어 가려고 index()를 따로 만들었다. 처음에는 대각선을 제외해야 하나 고민했는데, 지뢰를 셀 때도 빈 칸을 펼칠 때도 8방향을 확인해야 했다. dx와 dy에 방향 8개를 넣었지만 반복 조건을 i <= 8로 써서 배열 범위를 벗어났다. i < 8로 고쳤고, board[x + dx[i]][y + dy[i]]에 범위 검사 없이 접근하면서 난 런타임 오류도 수정했다.\n\n범위 조건에서는 X < 0과 &&를 잘못 사용했다. 이후 X <= board.size()로 썼을 때도 마지막 인덱스를 넘어갔다. X >= 0 && X < board.size(), Y >= 0 && Y < board[0].size()로 검사하도록 바꿨다. 주변 지뢰를 모두 센 뒤 count가 0이 아니면 현재 칸을 숫자로 바꾸고 더 확장하지 않았다. 지뢰가 없으면 현재 칸을 B로 먼저 바꾸고, 주변에서 아직 E인 칸만 재귀 호출했다. 현재 칸의 상태를 먼저 바꿔 두니 이미 탐색한 칸을 다시 방문하지 않도록 할 수 있었다. 방향 배열로 대각선을 포함한 주변 8칸을 탐색했다. size()는 원소 개수라 마지막 인덱스는 size() - 1이다. 방향 배열도 0부터 7까지만 접근해야 했다. 주변 칸에 접근하거나 재귀 호출하기 전에 범위와 칸의 상태를 검사했다. 지뢰 개수를 모두 계산한 뒤 숫자를 표시할지, 빈 영역으로 확장할지 나눴다. 재귀 호출 전에 현재 칸을 B로 바꾸고 E만 탐색해 중복 방문을 막았다."
  },
  {
    "file": "data/algorithms/lc-994-rotting-oranges.js",
    "id": "lc-994",
    "title": "Rotting Oranges · 여러 시작점에서 같은 시간씩 확장하기",
    "group": "queue",
    "url": "https://leetcode.com/problems/rotting-oranges/",
    "status": "통과 확인",
    "date": "2026-10-21",
    "summary": "처음부터 썩은 오렌지를 모두 큐에 넣고, 같은 레벨을 한 번에 처리하며 시간을 셌다. 탐색이 끝난 뒤 신선한 오렌지가 남았는지 확인했다.",
    "tags": [
      "BFS",
      "너비 우선 탐색",
      "큐",
      "2차원 배열",
      "다중 시작점 탐색",
      "LeetCode"
    ],
    "search_text": "썩은 오렌지에서 상하좌우로 인접한 신선한 오렌지가 매분 썩는다. 모든 오렌지가 썩는 데 걸리는 시간을 구하고, 끝까지 썩지 않는 오렌지가 있으면 -1을 반환한다. 처음에는 썩은 오렌지에서 주변으로 확장하면서 마지막 오렌지까지 탐색한 깊이를 계산하려고 했다. DFS의 재귀 깊이가 아니라 BFS의 레벨이 경과 시간에 해당한다는 점을 이해하고, 이전에 풀었던 게임 맵 최단거리의 BFS 방식을 참고했다. 처음부터 썩은 오렌지가 여러 개일 수 있어서 모든 시작 좌표를 queue<pair<int, int>>에 넣었다. q.size()를 저장해 현재 레벨에 있던 오렌지만 처리하려고 했는데, 반복 조건을 j > size로 써서 반복문이 실행되지 않았다. j < size로 고쳤다.\n\nq.pop()도 4방향 탐색 안에 넣었다가 한 오렌지의 주변을 모두 확인한 뒤 제거하도록 옮겼다. 주변 칸에 범위 검사 없이 접근해 런타임 오류가 났고, X >= 0과 Y >= 0 조건을 추가했다. 열의 범위를 grid.size()로 검사하던 부분은 grid[0].size()로 수정했다. 현재 레벨의 오렌지를 처리하면서 새로 썩은 칸을 큐에 넣었다. 다음 레벨이 남아 있으면 A++로 시간을 늘렸다.\n\n처음에는 주변 오렌지만 보고 썩을 수 없는 오렌지를 미리 판단하려 했는데, BFS를 끝낸 뒤 전체 판에 1이 남았는지 확인하는 방식으로 바꿨다. 큐가 비었을 때 신선한 오렌지가 남으면 -1, 없으면 경과 시간 A를 반환했다. 여러 시작점을 처음부터 큐에 넣으면 같은 시점에서 탐색을 시작할 수 있었다. q.size()를 먼저 저장해 현재 레벨과 다음 레벨을 구분하고 시간 A를 셌다. q.front()로 좌표를 읽고 주변을 처리한 다음 q.pop()으로 현재 좌표를 제거했다. 행은 grid.size(), 열은 grid[0].size()를 기준으로 범위를 검사했다. 탐색이 끝난 뒤 신선한 오렌지가 남았는지 확인해 도달하지 못한 칸을 판단했다."
  },
  {
    "file": "data/algorithms/pg-120802.js",
    "id": "pg-120802",
    "title": "두 수의 합 구하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120802",
    "status": "통과 확인",
    "date": "2026-07-02",
    "summary": "두 매개변수를 더해 answer에 넣었다.",
    "tags": [
      "프로그래머스",
      "사칙연산"
    ],
    "search_text": "두 정수의 합을 구한다. C로 작성했고 answer = num1 + num2로 합을 계산했다. answer를 반환한다. 함수의 매개변수로 받은 두 정수를 더한다."
  },
  {
    "file": "data/algorithms/pg-120803.js",
    "id": "pg-120803",
    "title": "두 수의 차 구하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120803",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "num1에서 num2를 뺀 값을 반환했다.",
    "tags": [
      "프로그래머스",
      "사칙연산"
    ],
    "search_text": "두 정수의 차를 구한다. num1 -= num2로 num1에 차를 저장했다. 대입된 값을 return으로 반환한다. 복합 대입 연산자는 계산과 대입을 함께 한다."
  },
  {
    "file": "data/algorithms/pg-120804.js",
    "id": "pg-120804",
    "title": "두 수의 곱 구하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120804",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "num1과 num2를 곱해 반환했다.",
    "tags": [
      "프로그래머스",
      "사칙연산"
    ],
    "search_text": "두 정수의 곱을 구한다. 곱셈 연산자 *를 사용했다. 계산한 값을 바로 반환한다. 두 매개변수의 곱을 반환한다."
  },
  {
    "file": "data/algorithms/pg-120805.js",
    "id": "pg-120805",
    "title": "몫 구하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120805",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "num1 / num2를 바로 반환했다.",
    "tags": [
      "프로그래머스",
      "사칙연산",
      "정수 나눗셈"
    ],
    "search_text": "두 정수를 나눈 몫을 구한다. 두 매개변수 모두 int라 정수 나눗셈으로 계산했다. 나눈 몫을 반환한다. 정수 나눗셈에서는 소수 부분이 남지 않는다."
  },
  {
    "file": "data/algorithms/pg-120806.js",
    "id": "pg-120806",
    "title": "두 수의 나눗셈",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120806",
    "status": "통과 확인",
    "date": "2026-07-07",
    "summary": "나누기 전에 num1을 double로 바꾸고 결과에 1000을 곱했다.",
    "tags": [
      "프로그래머스",
      "사칙연산",
      "형변환",
      "실수 연산"
    ],
    "search_text": "두 수를 나눈 값에 1000을 곱한 뒤 정수 부분을 반환한다. 계산 결과를 float answer에 저장했다. int 반환형으로 반환하면서 소수 부분이 제거된다. 정수끼리 먼저 나눈 뒤 실수 변수에 저장하는 것과 나누기 전에 형변환하는 것은 다르다."
  },
  {
    "file": "data/algorithms/pg-120807.js",
    "id": "pg-120807",
    "title": "숫자 비교하기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120807",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "num1과 num2를 ==로 비교했다.",
    "tags": [
      "프로그래머스",
      "조건문",
      "비교"
    ],
    "search_text": "두 정수가 같으면 1, 다르면 -1을 반환한다. 같은 경우 return 1로 끝냈다. else에서는 -1을 반환한다. ==는 두 값이 같은지 비교한다."
  },
  {
    "file": "data/algorithms/pg-120817.js",
    "id": "pg-120817",
    "title": "배열의 평균값",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120817",
    "status": "통과 확인",
    "date": "2026-07-13",
    "summary": "double 변수에 원소를 모두 더하고 개수로 나눴다.",
    "tags": [
      "프로그래머스",
      "배열",
      "평균",
      "실수 연산"
    ],
    "search_text": "배열 원소의 평균을 구한다. 배열 뒤에서부터 앞까지 원소를 answer에 누적했다. answer를 numbers.size()로 나눈 값을 반환한다. 합을 double에 저장해 나눗셈 결과의 소수 부분을 유지한다."
  },
  {
    "file": "data/algorithms/pg-120820.js",
    "id": "pg-120820",
    "title": "나이 출력",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120820",
    "status": "통과 확인",
    "date": "2026-07-01",
    "summary": "2022에서 나이를 빼고 1을 더했다.",
    "tags": [
      "프로그래머스",
      "사칙연산"
    ],
    "search_text": "문제에서 정한 2022년을 기준으로 나이에 해당하는 출생 연도를 구한다. C 코드에서 2022 - age + 1을 계산했다. 계산한 출생 연도를 반환한다. 기준 연도 2022는 현재 연도가 아니라 문제에 주어진 값이다."
  },
  {
    "file": "data/algorithms/pg-120829.js",
    "id": "pg-120829",
    "title": "각도기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120829",
    "status": "통과 확인",
    "date": "2026-07-08",
    "summary": "각도의 범위를 if와 else if로 나눴다.",
    "tags": [
      "프로그래머스",
      "조건문",
      "범위 검사"
    ],
    "search_text": "각도를 예각, 직각, 둔각, 평각으로 구분해 번호를 반환한다. 0보다 크고 90보다 작으면 1, 90이면 2로 처리했다. 90보다 크고 180보다 작으면 3, 180이면 4를 반환한다. 범위 안의 값과 경계값을 구분해 조건을 작성한다."
  },
  {
    "file": "data/algorithms/pg-120831.js",
    "id": "pg-120831",
    "title": "짝수의 합",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120831",
    "status": "통과 확인",
    "date": "2026-07-09",
    "summary": "n부터 내려가며 짝수만 더했다.",
    "tags": [
      "프로그래머스",
      "반복문",
      "나머지"
    ],
    "search_text": "n 이하의 짝수를 모두 더한다. i를 줄이면서 i % 2 == 0인 경우 answer에 더했다. i가 0이 되면 반복을 마치고 합을 반환한다. 나머지 조건을 사용해 누적할 값을 고른다."
  },
  {
    "file": "data/algorithms/pg-12912.js",
    "id": "pg-12912",
    "title": "두 정수 사이의 합",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12912",
    "status": "통과 확인",
    "date": "2026-07-29",
    "summary": "작은 값을 a에 둔 뒤 a부터 b까지 더했다.",
    "tags": [
      "프로그래머스",
      "반복문",
      "누적합"
    ],
    "search_text": "두 정수 사이의 모든 정수를 양 끝값까지 포함해 더한다. a가 b보다 크면 임시 변수 c를 사용해 두 값을 바꿨다. long long answer에 a부터 b까지 누적해 반환한다. 입력 순서를 먼저 맞추면 같은 반복문으로 처리할 수 있다."
  },
  {
    "file": "data/algorithms/pg-12916.js",
    "id": "pg-12916",
    "title": "문자열 내 p와 y의 개수",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12916",
    "status": "통과 확인",
    "date": "2026-07-24",
    "summary": "소문자와 대문자를 함께 비교해 p와 y를 각각 셌다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "빈도",
      "조건문"
    ],
    "search_text": "대소문자를 구분하지 않고 p와 y의 개수가 같은지 확인한다. y 또는 Y이면 y를, p 또는 P이면 p를 증가시켰다. 두 개수가 다르면 false로 바꾸고, 같으면 초기값 true를 반환한다. 두 문자가 모두 없으면 개수가 0으로 같아 true가 된다."
  },
  {
    "file": "data/algorithms/pg-12917.js",
    "id": "pg-12917",
    "title": "문자열 내림차순으로 배치하기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12917",
    "status": "통과 확인",
    "date": "2026-08-18",
    "summary": "sort에 greater<char>()를 전달해 문자를 내림차순으로 정렬했다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "정렬",
      "sort"
    ],
    "search_text": "문자열의 문자를 내림차순으로 정렬한다. s.begin()부터 s.end()까지 정렬했다. 정렬된 s를 그대로 반환한다. greater<char>()는 문자 비교를 내림차순으로 지정한다."
  },
  {
    "file": "data/algorithms/pg-12918.js",
    "id": "pg-12918",
    "title": "문자열 다루기 기본",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12918",
    "status": "통과 확인",
    "date": "2026-08-21",
    "summary": "길이를 먼저 확인하고 각 문자를 0부터 9까지 비교했다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "조건문",
      "숫자 판별"
    ],
    "search_text": "문자열 길이가 4 또는 6이고 모든 문자가 숫자인지 확인한다. 길이가 4나 6이면 문자열을 순회하면서 숫자 문자 10개 중 하나인지 검사했다. 길이가 맞지 않거나 숫자가 아닌 문자가 있으면 false, 모두 통과하면 true를 반환한다. 문자 0과 정수 0은 다르므로 숫자 문자는 따옴표로 비교한다."
  },
  {
    "file": "data/algorithms/pg-12919.js",
    "id": "pg-12919",
    "title": "서울에서 김서방 찾기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12919",
    "status": "통과 확인",
    "date": "2026-08-03",
    "summary": "배열을 순회해 Kim이 있는 인덱스를 찾았다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "선형 탐색",
      "to_string"
    ],
    "search_text": "배열에서 Kim의 위치를 찾아 지정된 문장으로 반환한다. seoul[i]가 Kim이면 i를 to_string으로 바꿔 문장 사이에 넣었다. 찾는 즉시 김서방은 i에 있다 형태로 반환한다. 숫자 인덱스를 문자열에 붙일 때 to_string을 사용한다."
  },
  {
    "file": "data/algorithms/pg-12922.js",
    "id": "pg-12922",
    "title": "수박수박수박수박수박수?",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12922",
    "status": "통과 확인",
    "date": "2026-08-12",
    "summary": "홀수 번째에는 수, 짝수 번째에는 박을 붙였다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "나머지",
      "반복문"
    ],
    "search_text": "수와 박이 번갈아 나오는 길이 n의 문자열을 만든다. i를 1부터 n까지 돌며 i % 2에 따라 붙일 글자를 나눴다. 문자열에 n번 글자를 이어 붙인 뒤 반환한다. 반복 인덱스의 홀짝으로 번갈아 나오는 패턴을 만들 수 있다."
  },
  {
    "file": "data/algorithms/pg-12925.js",
    "id": "pg-12925",
    "title": "문자열을 정수로 바꾸기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12925",
    "status": "통과 확인",
    "date": "2026-07-24",
    "summary": "stoi로 문자열을 정수로 바꿨다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "stoi",
      "형변환"
    ],
    "search_text": "숫자로 이루어진 문자열을 정수로 변환한다. std::string으로 받은 s를 std::stoi에 전달했다. 변환한 값을 바로 반환한다. stoi는 문자열을 int로 변환한다."
  },
  {
    "file": "data/algorithms/pg-12928.js",
    "id": "pg-12928",
    "title": "약수의 합",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12928",
    "status": "통과 확인",
    "date": "2026-07-20",
    "summary": "1부터 n까지 나누어떨어지는 수만 더했다.",
    "tags": [
      "프로그래머스",
      "약수",
      "나머지",
      "반복문"
    ],
    "search_text": "n의 약수를 모두 더한다. n % i == 0인 i를 answer에 누적했다. 반복을 마치면 약수의 합을 반환한다. 약수는 나누었을 때 나머지가 0인 수다."
  },
  {
    "file": "data/algorithms/pg-12931.js",
    "id": "pg-12931",
    "title": "자릿수 더하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12931",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "10으로 나눈 나머지를 더하며 자릿수를 하나씩 제거했다.",
    "tags": [
      "프로그래머스",
      "자릿수",
      "나머지",
      "반복문"
    ],
    "search_text": "자연수의 각 자릿수를 더한다. answer에 n % 10을 더하고 n /= 10으로 다음 자리를 처리했다. 나눈 n이 0이면 누적한 값을 반환한다. 정수 나눗셈으로 마지막 자릿수를 제거할 수 있다."
  },
  {
    "file": "data/algorithms/pg-12932.js",
    "id": "pg-12932",
    "title": "자연수 뒤집어 배열로 만들기",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12932",
    "status": "통과 확인",
    "date": "2026-07-21",
    "summary": "일의 자리부터 꺼내 vector에 넣었다.",
    "tags": [
      "프로그래머스",
      "자릿수",
      "vector",
      "나머지"
    ],
    "search_text": "자연수의 각 자릿수를 뒤집은 순서로 배열에 담는다. n % 10을 answer에 넣은 뒤 n을 10으로 나누는 과정을 반복했다. n이 0이 되면 반복을 끝내고 배열을 반환한다. 일의 자리부터 꺼내므로 따로 배열을 뒤집지 않아도 역순으로 저장된다."
  },
  {
    "file": "data/algorithms/pg-12933.js",
    "id": "pg-12933",
    "title": "정수 내림차순으로 배치하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12933",
    "status": "통과 확인",
    "date": "2026-07-24",
    "summary": "자릿수를 vector에 넣어 정렬한 뒤 작은 숫자부터 낮은 자리에 더했다.",
    "tags": [
      "프로그래머스",
      "자릿수",
      "정렬",
      "vector"
    ],
    "search_text": "정수의 각 자릿수를 내림차순으로 배치한 수를 구한다. n % 10으로 숫자를 꺼내고 n을 10으로 나눴다. 모은 숫자는 sort로 오름차순 정렬했다. B와 C로 자리값을 늘리면서 각 숫자를 answer에 더했다. 작은 숫자가 낮은 자리에 들어가 최종 숫자는 내림차순 배치가 된다. 제출 후 코드 메모: answer는 long long이지만 B, C와 a * C는 int 연산이라 자리수가 커지면 오버플로에 주의해야 한다."
  },
  {
    "file": "data/algorithms/pg-12934.js",
    "id": "pg-12934",
    "title": "정수 제곱근 판별",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12934",
    "status": "통과 확인",
    "date": "2026-07-24",
    "summary": "정수를 하나씩 늘리며 제곱한 값이 n과 같은지 비교했다.",
    "tags": [
      "프로그래머스",
      "제곱근",
      "완전 탐색"
    ],
    "search_text": "n이 양의 정수의 제곱이면 그 정수보다 1 큰 수의 제곱을, 아니면 -1을 반환한다. answer를 -1로 두고 i를 1부터 늘렸다. i * i == n이면 (i + 1) * (i + 1)을 반환했다. 일치하는 값을 찾지 못하면 초기값 -1을 반환한다. 제출 후 코드 메모: 반복 상한이 n / 2 + 1이라 완전제곱수가 아닌 큰 입력에서는 탐색이 길어질 수 있고, i * i의 정수 범위도 주의해야 한다."
  },
  {
    "file": "data/algorithms/pg-12937.js",
    "id": "pg-12937",
    "title": "짝수와 홀수",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12937",
    "status": "통과 확인",
    "date": "2026-08-05",
    "summary": "2로 나눈 나머지로 짝수와 홀수를 나눴다.",
    "tags": [
      "프로그래머스",
      "나머지",
      "조건문"
    ],
    "search_text": "정수가 짝수이면 Even, 홀수이면 Odd를 반환한다. num % 2가 0이면 Even을 반환했다. 짝수 조건에 해당하지 않으면 Odd를 반환한다. 짝수는 2로 나눈 나머지가 0이다."
  },
  {
    "file": "data/algorithms/pg-12940.js",
    "id": "pg-12940",
    "title": "최대공약수와 최소공배수",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12940",
    "status": "통과 확인",
    "date": "2026-08-25",
    "summary": "작은 수부터 내려가며 공통 약수를 찾고 두 수의 곱을 그 값으로 나눴다.",
    "tags": [
      "프로그래머스",
      "약수",
      "최대공약수",
      "최소공배수"
    ],
    "search_text": "두 정수의 최대공약수와 최소공배수를 순서대로 반환한다. n이 작도록 자리를 바꾼 뒤 i를 줄이며 n과 m 모두 나누어떨어지는지 검사했다. 처음 찾은 i를 최대공약수로 저장하고 n * m / i로 최소공배수를 구했다. 큰 후보부터 내려오므로 처음 찾은 공약수가 최대공약수다."
  },
  {
    "file": "data/algorithms/pg-12943.js",
    "id": "pg-12943",
    "title": "콜라츠 추측",
    "group": "simulation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12943",
    "status": "통과 확인",
    "date": "2026-07-30",
    "summary": "짝수와 홀수에 따라 값을 바꾸며 반복 횟수를 셌다.",
    "tags": [
      "프로그래머스",
      "반복문",
      "조건문",
      "long long"
    ],
    "search_text": "짝수는 2로 나누고 홀수는 3배 후 1을 더해 1이 될 때까지의 횟수를 구한다. 제한 횟수 안에 끝나지 않으면 -1을 반환한다. num을 long long n에 옮기고 1이 아닐 동안 계산했다. 계산할 때마다 answer를 늘리고, 500을 넘으면 -1로 바꿔 종료했다. 처음부터 1이면 반복하지 않아 0을 반환한다."
  },
  {
    "file": "data/algorithms/pg-12947.js",
    "id": "pg-12947",
    "title": "하샤드 수",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12947",
    "status": "통과 확인",
    "date": "2026-07-29",
    "summary": "자릿수 합을 구한 뒤 원래 수를 그 합으로 나눴다.",
    "tags": [
      "프로그래머스",
      "자릿수",
      "나머지"
    ],
    "search_text": "양의 정수가 자신의 자릿수 합으로 나누어떨어지는지 확인한다. 원래 x를 남겨 두고 복사한 y에서 % 10과 / 10으로 자릿수를 처리했다. x % a == 0이면 true를 반환한다. 자릿수를 제거해 가는 변수와 나중에 검사할 원래 값을 구분한다."
  },
  {
    "file": "data/algorithms/pg-12950.js",
    "id": "pg-12950",
    "title": "행렬의 덧셈",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12950",
    "status": "통과 확인",
    "date": "2026-08-21",
    "summary": "입력과 같은 크기의 2차원 vector를 만들어 같은 좌표끼리 더했다.",
    "tags": [
      "프로그래머스",
      "2차원 배열",
      "중첩 반복문"
    ],
    "search_text": "두 행렬의 같은 위치 원소를 더한 행렬을 반환한다. 바깥 반복문으로 행, 안쪽 반복문으로 열을 순회했다. A[a][b]에 arr1[a][b] + arr2[a][b]를 저장했다. 행 수와 열 수를 각각 arr1.size(), arr1[0].size()로 구한다."
  },
  {
    "file": "data/algorithms/pg-12954.js",
    "id": "pg-12954",
    "title": "x만큼 간격이 있는 n개의 숫자",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12954",
    "status": "통과 확인",
    "date": "2026-07-21",
    "summary": "현재 x를 배열에 넣고 처음의 간격을 계속 더했다.",
    "tags": [
      "프로그래머스",
      "vector",
      "반복문",
      "등차수열"
    ],
    "search_text": "x부터 시작해 x씩 증가하는 숫자 n개를 배열로 반환한다. 처음 x를 y에 보관하고 n번 반복하며 answer에 x를 넣었다. 매번 x += y로 다음 값을 만들었다. 제출 후 코드 메모: 결과 배열은 long long이지만 누적 변수 x와 y는 int다. 누적값이 int 범위를 넘으면 결과 배열의 자료형만으로 오버플로를 막을 수 없다."
  },
  {
    "file": "data/algorithms/pg-12969.js",
    "id": "pg-12969",
    "title": "직사각형 별찍기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12969",
    "status": "통과 확인",
    "date": "2026-08-24",
    "summary": "중첩 반복문으로 한 줄의 별과 전체 줄 수를 나눴다.",
    "tags": [
      "프로그래머스",
      "입출력",
      "중첩 반복문"
    ],
    "search_text": "가로 a개, 세로 b개의 별로 직사각형을 출력한다. 안쪽 반복문에서 별을 a번 출력했다. 한 줄마다 endl로 줄을 바꾸고 이를 b번 반복했다. 안쪽 반복문은 열, 바깥 반복문은 행을 처리한다."
  },
  {
    "file": "data/algorithms/pg-12981.js",
    "id": "pg-12981",
    "title": "영어 끝말잇기",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12981",
    "status": "통과 확인",
    "date": "2026-09-21",
    "summary": "이전 단어의 끝 글자와 현재 단어의 첫 글자를 비교하고, 앞에서 같은 단어가 나왔는지 find로 검사했다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "탐색",
      "중복 검사"
    ],
    "search_text": "끝말잇기에서 처음 탈락하는 사람의 번호와 차례를 구한다. 탈락자가 없으면 [0, 0]을 반환한다. 라운드 r과 사람 h로 반복하면서 r * n + h로 단어 위치를 구했다. 글자가 이어지지 않거나 중복 단어이면 h + 1과 r + 1을 반환했다. 모든 검사를 지나면 [0, 0]을 반환한다. 단어 길이가 1 이하인지 확인하는 조건도 들어 있다. find의 검색 끝을 현재 위치로 잡아 앞에 나온 단어만 비교한다. 제출 후 코드 메모: words.size() / n은 정수 나눗셈이라 마지막 라운드가 n명보다 짧으면 남은 단어를 검사하지 않는다. 사이트의 100점 결과와 별개로 남아 있는 주의점이다."
  },
  {
    "file": "data/algorithms/pg-181944.js",
    "id": "pg-181944",
    "title": "홀짝 구분하기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181944",
    "status": "통과 확인",
    "date": "2026-06-19",
    "summary": "n % 2로 나누어 even 또는 odd 문장을 출력했다.",
    "tags": [
      "프로그래머스",
      "입출력",
      "나머지",
      "조건문"
    ],
    "search_text": "입력한 정수가 짝수인지 홀수인지 지정된 문장으로 출력한다. 나머지가 0이면 짝수 문장을 출력했다. 그 밖에는 홀수 문장을 출력했다. if와 else로 두 출력 경우를 나눈다."
  },
  {
    "file": "data/algorithms/pg-181947.js",
    "id": "pg-181947",
    "title": "덧셈식 출력하기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181947",
    "status": "통과 확인",
    "date": "2026-06-19",
    "summary": "두 수와 연산 기호를 이어 붙여 덧셈식을 출력했다.",
    "tags": [
      "프로그래머스",
      "입출력",
      "사칙연산"
    ],
    "search_text": "입력받은 두 정수의 덧셈식을 결과와 함께 출력한다. a, +, b, =를 차례로 출력했다. a + b의 계산 결과를 이어 출력하고 줄을 바꿨다. 출력할 문자와 실제 계산식을 구분한다."
  },
  {
    "file": "data/algorithms/pg-181951.js",
    "id": "pg-181951",
    "title": "a와 b 출력하기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181951",
    "status": "통과 확인",
    "date": "2026-06-18",
    "summary": "두 정수를 읽어 a = 값, b = 값 형식으로 출력했다.",
    "tags": [
      "프로그래머스",
      "입출력"
    ],
    "search_text": "입력받은 a와 b를 지정된 형식으로 각각 출력한다. cin >> a >> b로 값을 읽었다. 각 문장 뒤에 endl을 넣어 줄을 나눴다. 문자열과 변수 값을 cout으로 이어 출력할 수 있다."
  },
  {
    "file": "data/algorithms/pg-181952.js",
    "id": "pg-181952",
    "title": "문자열 출력하기",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181952",
    "status": "통과 확인",
    "date": "2026-06-19",
    "summary": "cin으로 문자열을 읽고 cout으로 출력했다.",
    "tags": [
      "프로그래머스",
      "입출력",
      "문자열"
    ],
    "search_text": "입력된 문자열을 출력한다. string str에 입력을 받았다. 받은 str을 그대로 출력했다. 문자열 변수에 입력한 값을 출력한다."
  },
  {
    "file": "data/algorithms/pg-340207.js",
    "id": "pg-340207",
    "title": "[PCCE 기출문제] 1번 / 문자 출력",
    "group": "implementation",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/340207",
    "status": "통과 확인",
    "date": "2026-06-29",
    "summary": "cout과 endl을 연결해 숫자와 메시지를 출력했다.",
    "tags": [
      "프로그래머스",
      "입출력",
      "문자열"
    ],
    "search_text": "3, 2, 1과 지정된 메시지를 줄바꿈해 출력한다. message에 문자열을 저장하고 3, 2, 1을 각각 한 줄에 출력했다. 마지막 줄에 message를 출력한다. endl로 출력 뒤에 줄바꿈을 넣는다."
  },
  {
    "file": "data/algorithms/pg-82612.js",
    "id": "pg-82612",
    "title": "부족한 금액 계산하기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/82612",
    "status": "통과 확인",
    "date": "2026-08-19",
    "summary": "회차별 요금을 더하고 가진 돈과 비교했다.",
    "tags": [
      "프로그래머스",
      "누적합",
      "반복문",
      "long long"
    ],
    "search_text": "이용 횟수에 비례해 요금이 늘어날 때 필요한 부족 금액을 구한다. price * i를 long long sum에 누적했다. money가 sum 이상이면 0, 부족하면 sum - money를 반환한다. 결과가 0보다 작아지지 않도록 가진 돈이 충분한 경우를 따로 처리한다."
  },
  {
    "file": "data/algorithms/pg-86051.js",
    "id": "pg-86051",
    "title": "없는 숫자 더하기",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/86051",
    "status": "통과 확인",
    "date": "2026-08-07",
    "summary": "0부터 9까지 하나씩 배열에 있는지 찾아 없는 수만 더했다.",
    "tags": [
      "프로그래머스",
      "배열",
      "완전 탐색",
      "조건문"
    ],
    "search_text": "0부터 9까지의 숫자 중 배열에 없는 숫자를 더한다. C로 숫자를 찾았는지 표시했다. 배열의 마지막까지 찾지 못하면 B를 true로 바꿨다. B가 true인 숫자 A만 answer에 더했다. 숫자 하나를 검사할 때마다 찾음 여부를 초기화한다."
  },
  {
    "file": "data/algorithms/pg-87389.js",
    "id": "pg-87389",
    "title": "나머지가 1이 되는 수 찾기",
    "group": "math",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87389",
    "status": "통과 확인",
    "date": "2026-07-20",
    "summary": "x를 1부터 늘리며 n % x가 1인지 확인했다.",
    "tags": [
      "프로그래머스",
      "나머지",
      "완전 탐색"
    ],
    "search_text": "n을 나눴을 때 나머지가 1이 되는 가장 작은 자연수를 찾는다. answer가 0인 동안 반복하고 조건을 만족하면 answer에 x를 저장했다. 작은 수부터 확인하므로 처음 찾은 값을 반환한다. 오름차순 탐색에서 처음 조건을 만족한 값이 최솟값이다."
  },
  {
    "file": "data/algorithms/lc-35-search-insert-position.js",
    "id": "lc-35",
    "title": "Search Insert Position · 선형 탐색에서 이진 탐색으로",
    "group": "array",
    "url": "https://leetcode.com/problems/search-insert-position/",
    "status": "통과 확인",
    "date": "2026-10-22",
    "summary": "처음에는 배열을 순회해 68개 테스트를 통과했지만 O(log n) 조건은 만족하지 못했다. 현재 범위의 중간 인덱스와 종료 조건을 고쳐 이진 탐색으로도 통과했다.",
    "tags": [
      "LeetCode",
      "배열",
      "선형 탐색",
      "이진 탐색",
      "시간 복잡도"
    ],
    "search_text": "오름차순으로 정렬된 서로 다른 정수 배열에서 target의 인덱스를 찾는다. 없다면 정렬 순서를 유지하며 삽입할 위치를 반환한다. 문제의 시간 복잡도 조건은 O(log n)이다. 배열을 처음부터 보면서 target 이상인 값이 나오면 그 인덱스를 반환했다. 끝까지 없으면 nums.size()를 반환했다. 68개 테스트는 모두 통과했지만, 이 풀이는 O(n)이라 문제에서 요구한 O(log n) 조건은 만족하지 못했다. 이진 탐색으로 다시 작성하면서 양 끝을 d와 u로 두고 중간값에 따라 범위를 줄이려고 했다. 처음에는 중간 인덱스를 u / 2로 계산해서 d가 바뀐 상황을 반영하지 못했다.\n\n중간 인덱스를 (u + d) / 2로 고친 뒤에도 범위 갱신에 u / 2나 d + (u / 2)가 남아 있었다. 양쪽 모두 현재 범위의 중간 인덱스로 갱신하도록 바꿨다. 그런데 경계가 더 이상 움직이지 않으면 반복이 끝나지 않을 수 있었다. target이 최댓값보다 크면 배열 끝, 최솟값보다 작으면 0을 먼저 반환했다. 이미 검사한 중간 위치를 mid + 1이나 mid - 1로 제외하는 대신, 두 경계가 인접하면 끝내는 u == d + 1 조건을 사용했다.\n\n경계의 값이 target과 같거나 두 경계가 인접하면 nums[d]를 확인해 d 또는 u를 반환했다. 범위를 절반씩 줄이는 두 번째 풀이도 68개 테스트를 통과했고, 시간 복잡도 O(log n), 추가 공간 O(1)로 처리했다. Accepted를 받아도 문제에서 요구한 시간 복잡도를 만족하는지는 따로 봐야 했다. 중간 인덱스는 현재 탐색 범위의 양 끝을 기준으로 계산해야 했다. 범위를 갱신해도 경계가 그대로일 수 있어서 종료 조건을 함께 생각해야 했다. mid + 1, mid - 1로 범위를 줄이는 대신 경계를 유지하다 인접한 시점에 끝내는 방식으로 구현했다."
  },
  {
    "file": "data/algorithms/pg-12914.js",
    "id": "pg-12914",
    "title": "멀리 뛰기 · DP와 작은 입력의 배열 범위",
    "group": "dp",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12914",
    "status": "통과 확인",
    "date": "2026-10-29",
    "summary": "이전 두 경우의 수를 더하는 DP로 통과했다. 이후 작은 입력에서 배열 범위를 벗어나는 부분을 설명받고, n < 3을 먼저 처리해 다시 제출했다.",
    "tags": [
      "프로그래머스",
      "DP",
      "vector",
      "나머지 연산",
      "경우의 수"
    ],
    "search_text": "한 번에 1칸 또는 2칸씩 이동할 때 n칸에 도달하는 경우의 수를 구하고, 1234567로 나눈 나머지를 반환한다. 이전에 풀었던 Climbing Stairs와 거의 같은 구조라는 설명을 듣고 DP 배열로 구현했다. 현재 칸에는 1칸 전이나 2칸 전에서 올 수 있으므로 이전 두 경우의 수를 더했다. A[0], A[1], A[2]에 1, 2, 3을 넣고, 이후에는 A[i] = (A[i - 1] + A[i - 2]) % 1234567로 계산했다. 첫 제출은 16개 테스트를 모두 통과했다. 그런데 코드 검토에서 작은 입력일 때 배열 범위를 벗어난다는 설명을 들었다. vector<long long> A(n)은 원소가 n개라서 n = 1이면 A[0]만, n = 2이면 A[1]까지만 사용할 수 있는데, n을 확인하지 않고 A[2]까지 값을 넣고 있었다. 초기값을 넣기 전에 if(n < 3)으로 n을 바로 반환하도록 바꿨다. 이후에는 n >= 3이므로 A[2]까지 접근할 수 있다. 사용하지 않는 answer 변수도 제거하고 다시 제출해 16개 테스트를 통과했다.\n\n변수 하나를 지웠는데 일부 테스트의 메모리 사용량이 더 높게 나와 이유를 질문했다. 일반적인 환경에서 long long 하나는 8바이트지만, 채점에 표시되는 메모리는 프로그램 전체의 측정값이라 실행 환경과 측정 시점에 따라 달라질 수 있다는 설명을 들었다. 작은 측정값 차이만으로 효율이 나빠졌다고 판단하기는 어려웠다.\n\n이전 두 값만 보관하면 공간을 O(1)로 줄일 수 있다는 설명도 들었다. 이번에 실제 구현하고 제출한 것은 vector를 사용하는 시간 O(n), 공간 O(n) 풀이이며, O(1) 방식으로 따로 제출하지는 않았다. 이전 두 경우의 수를 저장해 다음 값을 계산하고, 각 단계에서 문제 조건에 맞게 나머지 연산을 적용했다. vector의 초기값을 넣을 때도 그 인덱스가 존재하는지 먼저 확인해야 했다. 채점 통과와 배열 접근의 안전성은 따로 봐야 했다. 작은 변수 하나를 없앴다고 채점 화면의 메모리 수치가 반드시 낮아지는 것은 아니었다. 이전 두 값만 사용하는 DP는 배열 없이 구현할 수도 있다는 설명을 들었고, 이번 풀이는 배열 방식으로 마무리했다."
  },
  {
    "file": "data/algorithms/pg-76502.js",
    "id": "pg-76502",
    "title": "괄호 회전하기 · 스택과 순환 인덱스",
    "group": "string",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/76502",
    "status": "통과 확인",
    "date": "2026-11-02",
    "summary": "닫혀야 할 괄호를 스택에 저장하고, 시작 인덱스를 바꿔 모든 회전을 검사했다. 스택과 인덱스의 초기화 위치, 빈 스택 접근과 마지막 잔여 괄호 처리를 수정해 통과했다.",
    "tags": [
      "프로그래머스",
      "문자열",
      "스택",
      "완전 탐색"
    ],
    "search_text": "문자열을 왼쪽으로 회전했을 때 올바른 괄호 문자열이 되는 경우의 수를 구한다. 프로그래머스 Lv.2 문제다. 처음에는 여는 괄호를 스택에 넣고 닫는 괄호와 비교하려고 했다. 하지만 여는 괄호와 닫는 괄호는 다른 문자라 같은 값인지 비교할 수 없었다. 여는 괄호를 만나면 대응하는 닫는 괄호를 넣도록 바꿨다. '['에는 ']', '{'에는 '}', '('에는 ')'를 저장하면 닫는 괄호가 나왔을 때 t.top()과 바로 비교할 수 있었다. 문자열을 직접 바꾸는 대신 시작 인덱스 l을 바꿔가며 검사했다. 안쪽 반복문은 문자열 길이만큼 돌고, i가 끝을 지나면 0으로 돌아가도록 했다. 처음에는 int i = l을 안쪽 반복문에 넣어 문자마다 시작 위치로 초기화됐다. 바깥 반복문 안으로 옮겨 한 회전 동안 인덱스가 이어지게 했다.\n\nstack<int> t도 처음에는 안쪽 반복문에 선언했다. 문자마다 새 스택이 만들어져 앞에서 저장한 괄호가 남지 않았다. 각 회전이 시작될 때 한 번 만들도록 옮겼다.\n\n잘못된 괄호를 만났을 때 break를 쓰면 두 반복문이 모두 끝나는지도 질문했다. 가장 가까운 반복문만 끝나므로 현재 회전의 검사만 중단하고 다음 회전을 확인할 수 있었다. 처음 쓴 조건은 t.top() != s[i] || t.size() <= 0이었다. 왼쪽부터 검사하기 때문에 비어 있는 스택에서 top()을 먼저 호출할 수 있었다. t.size() <= 0 || t.top() != s[i]로 순서를 바꿨다. 왼쪽이 참이면 오른쪽을 검사하지 않아 빈 스택에 접근하지 않는다.\n\n검사를 끝내고 if(c)만 확인하면 닫히지 않은 괄호가 스택에 남아 있어도 개수를 셀 수 있었다. if(c && t.size() == 0)으로 바꿔 마지막에 스택까지 비어 있어야 올바른 회전으로 세었다.\n\n첫 제출은 92.9점이었고, 이후 수정한 최종 코드로 14개 테스트를 모두 통과했다. 문자열 길이를 n이라고 하면 시작 위치 n개에서 최대 n개 문자를 확인하므로 시간 O(n²), 스택에 최대 n개 문자를 저장하므로 공간 O(n)이다. 스택에는 여는 괄호 대신 다음에 닫혀야 할 괄호를 넣어 직접 비교했다. 인덱스와 스택은 문자마다 초기화하지 않고 각 회전이 시작할 때 초기화해야 했다. 중첩 반복문의 break는 가장 가까운 반복문 하나만 종료한다. ||의 왼쪽에 빈 스택 검사를 두어 top() 호출을 막았다. 중간에 짝이 틀리지 않았어도 마지막에 스택이 남아 있으면 올바른 괄호 문자열이 아니다."
  },
  {
    "file": "data/algorithms/lc-752-open-the-lock.js",
    "id": "lc-752",
    "title": "Open the Lock · 상태를 중복 없이 탐색하기",
    "group": "queue",
    "url": "https://leetcode.com/problems/open-the-lock/",
    "status": "통과 확인",
    "date": "2026-11-03",
    "summary": "숫자 순서대로 계산하려던 접근에서 BFS로 바꾸고, set에 방문 상태를 남기면서 queue로 탐색 순서를 관리했다. 10월 29일·30일과 11월 3일에 공부했고, 11월 3일에 통과했다.",
    "tags": [
      "LeetCode",
      "BFS",
      "너비 우선 탐색",
      "큐",
      "set",
      "문자열"
    ],
    "search_text": "0000에서 시작해 네 자리 중 하나를 1 올리거나 내리며 target까지의 최소 회전 횟수를 구한다. 9 다음은 0, 0 이전은 9이며 deadends는 지나갈 수 없다. 도달하지 못하면 -1을 반환한다. 처음에는 0000부터 9999까지 배열을 만들고 각 상태까지의 최소 이동 횟수를 저장하는 DP 비슷한 방식을 생각했다. 하지만 0000에서 9000도 한 번에 갈 수 있어서 숫자 크기 순서로 계산하기는 어려웠다. BFS와 DFS 중 고민하다가 이동 횟수별로 상태를 확인하는 BFS로 접근했다.\n\n매번 8개 상태로 확장하면 시간 초과가 나지 않을지 걱정했다. 가능한 상태가 총 10,000개라는 점을 확인하고 중복 방문을 막는 방법을 생각했다. 처음에는 set 하나로 관리하려 했지만, vector처럼 인덱스로 접근하거나 새로 넣은 순서대로 꺼낼 수 없었다. set에는 deadends와 방문한 상태를 계속 남기고, queue에는 앞으로 탐색할 상태를 넣도록 역할을 나눴다.\n\n상태는 네 자리의 vector<int>로 표현했다. 컨테이너의 자료형에 길이 4를 지정하려다가 실제 vector를 만들 때 크기를 지정하도록 바꿨다. 방향 배열 V는 8행 4열로 만들고, 앞의 네 행은 한 자리씩 +1, 뒤의 네 행은 -1을 넣었다. 문자열은 P()에서 각 문자에 '0'을 빼 숫자로 바꿨다.\n\n반복 조건을 i > 4로 써서 실행되지 않던 부분은 i < 4로 고쳤다. 음수 방향의 V[i][i - 4]는 i가 3이면 인덱스가 -1이 되므로 4부터 시작하도록 수정했다. set에 push()를 쓰던 부분은 insert()로, Q[i]로 접근하던 부분은 Q.front()로 바꿨다.\n\nwhile(Q.size() == 0)은 큐가 비어 있을 때만 실행되는 조건이라 반대로 고쳤다. Q.pop()을 빠뜨려 같은 상태를 계속 보던 문제도 수정했다. 방향 계산에서는 상태의 순서와 자릿수 인덱스를 섞었다가 temp[l] = Q.front()[l] + V[j][l]로 정리했다. j는 방향이고 l은 자릿수다. push()에서 각 자릿수가 9를 넘으면 10을 빼고, 0보다 작으면 10을 더했다. 처음에는 증가할 때만 처리했다가 감소할 때도 순환하도록 고쳤다. set 삽입 전후의 크기를 비교해 새 상태일 때만 큐에도 넣고 true를 반환했다.\n\ndeadends를 먼저 set에 넣은 뒤 push({0,0,0,0})로 시작했다. 반환값을 반대로 사용하던 부분을 수정해 시작 상태를 넣을 수 없을 때 -1을 반환했다. push()에서 이미 큐에 넣으므로 별도의 Q.push()도 제거했다.\n\n현재 Q.size()를 저장하고 그 개수만큼 처리한 뒤 이동 횟수 A를 늘렸다. 목표 상태를 만나면 A를, 큐가 빌 때까지 찾지 못하면 -1을 반환했다. 최종적으로 49개 테스트를 모두 통과했다. 최적화한 다른 버전은 제출하지 않았다. set은 방문 여부와 이동 불가능 상태를, queue는 탐색 순서를 맡도록 나눴다. 방문 기록을 지우지 않아 같은 상태를 다시 큐에 넣지 않았다. set 검색은 전체 순회가 아니라 O(log N)이라는 점을 확인했다. Q.size()를 먼저 저장하면 같은 이동 횟수의 상태들을 묶어서 처리할 수 있었다. 2차원 좌표의 방향 배열처럼 네 자릿수의 변화량도 8개의 방향 벡터로 표현했다. 문자에서 '0'을 빼 숫자로 바꾸고, 증가와 감소 양쪽의 순환을 처리했다."
  },
  {
    "file": "data/algorithms/pg-131701.js",
    "id": "pg-131701",
    "title": "연속 부분 수열 합의 개수 · 원형 수열에서 중복 합 세기",
    "group": "array",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131701",
    "status": "통과 확인",
    "date": "2026-11-03",
    "summary": "각 위치에서 출발해 한 바퀴 동안 합을 누적했다. set으로 먼저 통과한 뒤 합의 정렬 순서는 쓰지 않는다는 점을 보고 unordered_set으로 바꿨다.",
    "tags": [
      "프로그래머스",
      "배열",
      "완전 탐색",
      "set",
      "unordered_set"
    ],
    "search_text": "원형 수열에서 길이 1부터 수열 전체 길이까지 연속해서 골랐을 때 나오는 서로 다른 합의 개수를 구한다. 프로그래머스 Lv.2 문제다. [7, 9, 1, 1, 4]를 일반 배열처럼 끝까지만 더하면 부분 수열은 15개인데 set에 남은 합은 14개였다. 길이 1인 두 구간의 합이 모두 1이라 한 번만 들어갔다. 여기서 세려는 건 구간을 만든 횟수가 아니라 서로 다른 합의 개수였다. 처음에는 합이 누적되지 않거나 시작 위치 i를 바꿔도 계속 elements[0]부터 더했다. 시작할 때마다 temp = elements[i]로 두고 그 값을 먼저 넣어 길이 1인 경우부터 셌다.\n\n배열 앞쪽을 더하는 반복문을 맨 뒤에 따로 붙여 봤다. 마지막 시작점의 temp만 이어지다 보니 예제에서 18 대신 17이 나왔다. 각 시작점에서 끝에 닿을 때마다 j를 0으로 돌리는 쪽으로 바꿨다. 다음에 읽을 위치 j와 몇 개 더 읽었는지 세는 l을 분리했다. j는 i + 1에서 시작하고, l은 시작점과 관계없이 1부터 n - 1까지 돈다. 첫 원소를 이미 넣었으니 이렇게 하면 어느 위치에서든 길이 n까지 정확히 한 바퀴를 센다.\n\nset으로 먼저 통과했다. 정렬해서 꺼낼 일이 없고 insert()와 size()만 써서 unordered_set으로 바꿔 다시 제출했다. set 쪽에서 공유한 측정값은 207.48ms·23.6MB였고, unordered_set 제출에서는 최대 69.01ms·22.4MB였다. 같은 조건에서 따로 잰 비교는 아니다. set과 unordered_set 모두 top()은 없다. 이 문제에서는 합을 넣고 서로 다른 값이 몇 개 남았는지만 보면 됐다. 길이 n인 수열에서 삽입을 n²번 시도한다. set은 전체 O(n² log n), unordered_set은 삽입이 평균 O(1)이라 전체 평균 O(n²)이다. 서로 다른 합만 저장하므로 추가 공간은 서로 다른 합의 개수에 비례하고, 최악 O(n²)이다."
  },
  {
    "file": "data/algorithms/pg-42747.js",
    "id": "pg-42747",
    "title": "H-Index · 인용 횟수와 논문 수 비교하기",
    "group": "queue",
    "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42747",
    "status": "통과 확인",
    "date": "2026-11-04",
    "summary": "우선순위 큐에서 인용 횟수가 높은 논문부터 확인했다. 큐에 남은 논문 수를 보다가, 이번 논문까지 몇 편을 확인했는지 세는 방식으로 바꿨다.",
    "tags": [
      "프로그래머스",
      "우선순위 큐",
      "priority_queue"
    ],
    "search_text": "h번 이상 인용된 논문이 h편 이상일 때, 가능한 가장 큰 h를 구한다. 프로그래머스 Lv.2 문제다. 처음에는 pq.size() <= h로 비교했다. 그런데 pq.size()는 아직 남아 있는 논문 수였다. [100, 100, 100]은 세 편 모두 100번씩 인용됐지만 H-Index는 3이다. 답이 꼭 인용 횟수 중 하나일 필요는 없었다. 확인한 논문 수는 A로 따로 셌다. 처음에는 pq.pop()을 먼저 해서, A를 늘릴 때는 이미 다음 논문의 인용 횟수를 보고 있었다. 현재 논문을 포함할 수 있는지 먼저 비교하고 나서 제거하도록 순서를 바꿨다.\n\npq.size() > 1을 반복 조건에 넣으니 마지막 한 편을 검사하지 않고 끝났다. 마지막 논문을 따로 처리하려고 반복문을 두 개로 나눠 봤지만 두 번째 조건을 반대로 쓰면서 더 복잡해졌다. 한 반복문에서 h에는 현재 맨 위 논문의 인용 횟수를 두고, ++A로 이번 논문까지 센 뒤 비교했다. h < ++A이면 이번 논문은 A번만큼 인용되지 않았다. 뒤에 남은 논문은 인용 횟수가 더 클 수 없으므로 이전까지 만족한 A - 1을 반환했다.\n\n조건을 만족하면 pq.pop()으로 현재 논문을 제거했다. 마지막 한 편이었다면 A를 그대로 반환하고, 큐에 논문이 남아 있을 때만 pq.top()으로 다음 값을 읽었다. pq.top()으로 현재 인용 횟수를 읽고, 비교가 끝난 뒤 pq.pop()해야 같은 논문을 기준으로 셀 수 있었다. ++A는 이번 논문을 먼저 포함한다. 그래서 인용 횟수가 부족할 때 반환할 값은 A - 1이다. 논문 n편을 우선순위 큐에 넣고 최대 n번 꺼내므로 시간 복잡도는 O(n log n), 공간 복잡도는 O(n)이다."
  },
  {
    "file": "data/algorithms/lc-80-remove-duplicates-from-sorted-array-ii.js",
    "id": "lc-80",
    "title": "Remove Duplicates from Sorted Array II · 역순으로 중복 제거하기",
    "group": "array",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
    "status": "통과 확인",
    "date": "2026-11-08",
    "summary": "erase()로 원소를 지우며 뒤에서부터 순회했다. 반복문 범위와 temp 갱신, 중복 개수 조건을 수정해 통과했다. 추가 공간은 O(1)이지만 반복적인 삭제로 시간은 최악 O(n²)이 걸릴 수 있다.",
    "tags": [
      "LeetCode",
      "배열",
      "vector",
      "시간 복잡도"
    ],
    "search_text": "정렬된 정수 배열에서 같은 숫자를 최대 두 개까지 남기고, 남은 원소 수를 반환한다. 입력 배열을 직접 수정하며 추가 공간은 O(1)이어야 한다. LeetCode Medium 문제다. 처음에는 vector의 erase()로 중복 원소를 지운 뒤 nums.size()를 반환하려고 했다. 삭제하면 뒤쪽 원소가 앞으로 이동하므로, 뒤에서부터 지우면 아직 검사하지 않은 앞쪽 인덱스는 유지할 수 있겠다고 생각했다. 마지막 원소를 temp에 저장하고 그 앞에서부터 비교했다. 처음에는 반복 조건을 i > 0으로 써서 인덱스 0을 검사하지 않았다. i >= 0으로 고쳤고, 반복문 안에서 int temp = nums[i]로 새 변수를 만들었던 부분도 temp = nums[i]로 바꿨다.\n\n같은 값을 최대 두 개까지 남겨야 해서 count로 중복 횟수를 셌다. 처음에는 count > 2일 때 지웠는데, [1,1,1,1]에서 세 개가 남았다. count는 마지막 원소를 제외하고 추가로 만난 같은 값의 개수를 세고 있었다. 같은 값을 추가로 두 번 만났다면 세 번째 원소이므로 count >= 2일 때 삭제하도록 바꿨다. 값이 달라지면 count를 0으로 초기화했다. 역순으로 끝까지 검사한 뒤 남은 배열의 크기를 반환했고, 170개 테스트를 모두 통과했다. 뒤에서부터 삭제하면 아직 검사하지 않은 앞쪽 원소들의 인덱스는 유지된다. 다만 erase()가 뒤쪽 원소를 옮기는 비용까지 없어지는 것은 아니다. count가 전체 등장 횟수인지, 기준 원소 이후 추가로 만난 횟수인지에 따라 삭제 조건이 달라졌다. 기존 배열을 직접 수정하고 변수만 추가로 사용해서 추가 공간은 O(1)이다. 삭제할 때마다 원소를 이동시킬 수 있어 시간 복잡도는 최악 O(n²)이다."
  }
];

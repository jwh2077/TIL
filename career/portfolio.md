# 게임 개발 포트폴리오

C++과 Unreal Engine으로 게임플레이 기능을 만들고 있습니다. 팀 프로젝트에서는 적 AI·무기 파츠와 캐릭터 조작을 맡았고, 개인 실습에서는 서버의 게임 규칙과 클라이언트 메시지 전달을 다뤘습니다.

## 대표 작업

| 프로젝트 | 내 담당 | 확인한 결과 |
| --- | --- | --- |
| Don’t Drop · 5인 팀 | 캐릭터 이동 · 입력 | 3초 이동 후 정지까지 갑옷 없음 0.25초, 무거운 갑옷 0.73초 (단일 월드, 조건당 5회) |
| Project Priest · 4인 팀 | 적 AI · 무기 파츠 | 고정 30 Hz에서 공격 Notify당 피해 적용이 손 Sphere 24/50회, 루트 Box 50/50회 (적 전방 95 cm) |
| 제13 던전 | 상점 · 아이템 · Logger | 구매·판매, 책임 분리, 데이터 집계 |
| ChatX · 개인 실습 | 숫자 야구 · 채팅 | 서버 규칙, RPC와 플레이어 상태 복제 |

## Don’t Drop — 캐릭터 조작과 외형 연결

**기간** 2026.10.29–11.23 · 발표 완료 · **기술** Unreal Engine 5.6 / C++ / Blueprint

**담당과 설계** 팀원의 전투 컴포넌트가 가드 상태를, 방어구 컴포넌트가 무게를 관리했습니다. 저는 캐릭터 쪽 이동 계산을 맡았습니다. 가드를 풀 때 기본 속도를 복원하면 방어구의 감속 효과까지 사라집니다. 그래서 상태 변경 알림을 받으면 현재 무게로 최고 속도를 구하고 가드 배율을 적용하도록 했습니다. 밸런스를 조정할 때 코드를 고칠 필요가 없도록 기본 이동값과 무게 계수는 DataTable로 분리했습니다. [방어구 상태 복제](https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/blob/0a34fcafc489f5a5d15aceee710ba990c4198c65/Source/DontDrop/Combat/ArmorComponent.cpp#L281) · [캐릭터 이동 계산](https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/blob/0a34fcafc489f5a5d15aceee710ba990c4198c65/Source/DontDrop/Character/DontDropCharacter.cpp#L379)

출발 속도만 높이면 처음에 빠르게 움직이다 급격히 느려지는 문제가 있었습니다. 시작 순간의 속도와 입력을 유지하는 동안의 이동 세기를 구분하며 조정했습니다.

**측정** 2026.12.04 자동화 테스트에서 실제 갑옷 데이터와 이동 입력으로 정지 상태에서 3초 동안 앞으로 이동시켰습니다(조건당 5회). 최대 속도는 갑옷 없음 900, 가벼운 갑옷 825, 무거운 갑옷 675 cm/s였고, 키를 놓은 뒤 멈추기까지 각각 0.25초, 0.38초, 0.73초가 걸렸습니다. 최대 속도의 90%에 닿는 시간은 세 조건 모두 1.7~1.8초로 비슷했습니다. 무게 차이는 출발의 둔함보다 최고 속도와 멈추는 시간에서 주로 드러났습니다.

외형 파츠를 Leader Pose로 연결한 뒤 기준 메시를 숨기자 캐릭터가 위아래로 흔들렸습니다. 처음에는 물리 설정을 의심했지만, 기준 메시의 설정을 Always Tick Pose and Refresh Bones로 바꾼 뒤 같은 테스트 맵에서 흔들림이 사라지는 것을 확인했습니다.

**다음 확인 항목**

- 이동 조정과 외형 테스트까지의 결과입니다. 모든 클라이언트의 이동 일치를 검증한 것은 아닙니다.
- 방어구 무게는 서버와 클라이언트 양쪽에서 같은 함수로 이동값에 반영됩니다. 반면 출발 속도는 클라이언트의 입력 처리에서 `Velocity`를 직접 바꾸는 방식이라, 네트워크 지연이 있으면 서버 보정이 생길 수 있습니다. 지연 환경에서의 측정은 아직 하지 않았습니다.
- 캐릭터 외형 선택과 파츠 적용 코드는 일부 구현했습니다. 3D 모델 제작도 처음부터 Codex만으로 시도했으나 원하는 품질의 에셋을 확보하지 못해 커스터마이징 기능은 완성하지 못했습니다.
- 엑셀 연동은 구상만 했습니다.

[팀 시연 영상](https://www.youtube.com/watch?v=Z17FAkNCGB4) · [프로젝트 돌아보기](../index.html#reflection=chapter-4-team) · [제작 시도와 최종 결과](../index.html#record=20261123-dont-drop) · [프로젝트 상세와 측정 결과](../index.html#project=chapter-4-team) · [외형 연결과 테스트](../index.html#record=20261111-dont-drop) · [팀 저장소](https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project)

## Project Priest — 적 AI와 무기 파츠

**기간** 2026.09.03–09.29 · **기술** Unreal Engine 5 / C++

Behavior Tree와 Blackboard로 순찰·감지·추적·공격을 연결했습니다. 대상을 놓치면 마지막 위치 주변을 수색하고 순찰로 돌아가는 흐름도 다뤘습니다. 무기 파츠는 슬롯별 장착과 능력치 적용을 맡아, UI 담당 팀원과 화면에 전달할 데이터를 맞췄습니다. 메뉴에서 장착한 파츠가 게임 시작 후에도 유지되어야 해서 파츠 정보를 GameInstanceSubsystem에 두었고, 능력치는 음수 값을 막고 무기마다 따로 수치를 정하지 않도록 배율로 곱했습니다.

공격 모션은 나오는데 피해가 적용되지 않는 문제가 있었습니다. 처음에는 양손 본에 붙인 Sphere를 공격 Notify 시점에 `GetOverlappingActors`로 검사했습니다. Notify 순간에 충돌 처리가 반영되지 않아 검사 결과가 비는 경우가 잦다고 판단해, 피격 전에 사거리 안에 들어와 있는지를 기억해 두는 방식으로 바꿨습니다. 9월 23일에는 루트에 붙인 Box의 Begin·End Overlap으로 범위 안의 플레이어를 저장하고, Notify에서 저장한 대상에게 `ApplyDamage`를 호출하도록 바꿨습니다. 팀 저장소의 최종 dev 브랜치에도 이 방식이 남아 있습니다. Box 높이를 조정했을 때 판정이 더 안정적으로 들어오는 것도 관찰했습니다.

![피해 적용 흐름 — 9월 22일까지는 공격 Notify 순간에 손 Sphere로 검사했고, 9월 23일부터는 루트 Box Overlap으로 저장한 플레이어에게 Notify에서 ApplyDamage를 호출합니다.](../assets/images/priest-damage-flow.svg)

**측정** 2026.12.04에 바꾸기 전과 후의 코드에 같은 자동화 테스트를 넣어 다시 비교했습니다. 플레이어를 적 앞 95 cm에 세우고 고정 120·60·30·15 Hz에서 공격 Notify를 조건마다 약 50회 발생시켰습니다. 손 Sphere 방식은 피해가 48~76%만 들어갔고, 루트 Box 방식은 네 조건 모두 50회 중 50회 들어갔습니다. 공격 중에 범위로 걸어 들어오는 조건(60 Hz)에서는 Sphere가 46회 중 30회(65%), Box가 40회 중 40회였습니다.

팀 발표 자료는 중간 방식까지 설명하며 최종 구현에서는 루트 Box로 대상을 기억합니다. [최종 피해 처리](https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/blob/2f2007e220d566062dbc21e603525809fa27b267/Source/ProjectPriest/Private/MeleeEnemyCharacter.cpp#L81) · [파츠 저장 구조](https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project/blob/2f2007e220d566062dbc21e603525809fa27b267/Source/ProjectPriest/Public/Attachment/PartSubsystem.h#L37)

**다음 확인 항목**

- 판정 측정은 고정 시뮬레이션 시간으로 그래픽과 적 AI 이동을 끈 자동화 월드의 결과입니다. 실제 플레이에서는 변경 후에도 Begin Overlap 누락을 관찰했습니다.
- 이전 Sphere 버전에는 데이터 테이블 오류도 남아 있어 판정 방식만의 효과로 단정하기 어렵습니다.
- AI 행동은 감지 직후 플레이어를 이탈시킨 20회 중 16회에서 다음 순찰 지점 선택을 관측했습니다. 수색 횟수가 줄어든 사례는 0회여서, 마지막 위치를 세 번 수색한 뒤 복귀하는 전체 경로는 확인하지 못했습니다.

[프로젝트 상세와 측정 결과](../index.html#project=priest) · [플레이 영상](https://youtu.be/K-JEzHUtySc) · [팀 저장소](https://github.com/NBcampUnrealTrack/10th-Team2-CH3-Project) · [팀 발표 자료](https://docs.google.com/presentation/d/1b_W1kbDZu-cMUC6ZDLqhuG17Zhep3hMxRE7rCtPCxQI/edit)

## 제13 던전 — 상점과 아이템 관리

**기간** 2026.07.28–08.05 · **기술** C++

구매·판매 기능을 만들고 Shop과 Item의 책임을 나눴습니다. 아이템은 unique_ptr로 관리하고, Logger로 전투·아이템·골드 데이터를 집계했습니다. 팀 저장소에는 제가 올린 PR 21개 중 17개가 병합되어 있습니다.

[기술 사례와 결과 화면](../index.html#career=case-textrpg)

## ChatX — 서버 규칙과 채팅 전달

**형태** Unreal C++ 개인 멀티플레이 실습 · 2026.10

숫자 생성과 Strike·Ball 판정은 GameMode에, 플레이어별 이름과 시도 횟수는 PlayerState에 두었습니다. PlayerController가 클라이언트마다 존재하는 범위가 다르다는 점을 살피며, 서버에서 각 PlayerController의 Client RPC를 호출하는 채팅 전달 흐름을 작성했습니다.

외부 접속 환경 전체의 안정성까지 검증한 결과는 아닙니다.

[기술 사례](../index.html#career=case-chatx) · [시연 영상](https://youtu.be/powPv4J4LEI)

## AI 협업과 기록 관리

게임 프로젝트에서는 핵심 구조와 계산 로직을 직접 설계하고, 기본 스탯 저장처럼 단순 반복 작업과 변수 이름 일부를 AI에 맡겼습니다. AI 결과물을 그대로 쓰지 않은 경우도 있습니다. 이미 유효한 값만 들어오는 함수에 추가된 불필요한 유효성 검사를 지웠고, 가드 중 조작 방식이 의도와 달라 직접 바꿨습니다. 반대로 AI가 붙인 변수 이름이 실제 계산 방향과 어긋난 사례도 코드 대조에서 확인했습니다.

이 사이트의 화면과 글 정리에는 AI를 활용했습니다. 요구사항과 분류 기준을 정하고 실제 화면을 보며 수정 방향을 전달했습니다. 사이트 구현 코드와 게임에서 직접 작업한 기능은 구분합니다.

[AI 협업 과정](ai-workflow.md) · [기술 이력서](resume-anonymous.md) · [상세 기술 경험](projects.md)

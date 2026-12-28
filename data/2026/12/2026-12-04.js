window.TIL_FILES = window.TIL_FILES || {};
window.TIL_FILES["data/2026/12/2026-12-04.js"] = [
  {
    "id": "20261204-dont-drop-customization",
    "date": "2026-12-04",
    "date_end": null,
    "date_label": "2026-12-04",
    "title": "Don’t Drop · 캐릭터 외형 커스터마이징 이어서 만들기",
    "summary": "모자와 표정을 고르는 외형 선택 UI를 만들고, 방어구 색을 데이터 테이블에서 정하도록 바꿨다. Tripo API로 캐릭터 부위를 만드는 스크립트를 준비하고, 밸런스 변경 뒤 낡아 있던 회전 공격 테스트도 고쳤다.",
    "project": "Don’t Drop",
    "primary_topic": "unreal",
    "tags": [
      "Unreal",
      "C++",
      "UI",
      "DataTable",
      "캐릭터 외형"
    ],
    "activity": "team",
    "date_start": "2026-12-04",
    "date_basis": "사용자가 12월 4일 기록으로 모으도록 확인. 관련 커밋은 2026-11-26~12-04 팀 저장소 feature-Character 브랜치에 있다.",
    "study_content": "프로젝트 발표 때 완성하지 못했던 캐릭터 외형 커스터마이징을 이어서 만들었다.\n\n## 모자와 표정 고르기\n\n머리 장식으로 중절모와 왕관 투구를 추가하고, 고른 외형을 적용하거나 처음 상태로 되돌리는 테스트 UI를 만들었다. 표정은 윙크·기쁨·화남 세 가지를 단순하게 다듬고 기본 얼굴 비율에 맞췄다. 모자에는 색이 다른 머티리얼 네 가지를 넣었다.\n\n처음에는 테스트용으로 따로 띄우던 외형 선택 화면을 재사용할 수 있는 위젯(`WBP_CharacterAppearance`)으로 분리하고, 장비 변경 창 안에 넣었다. 선택 패널은 머리 장식 한 줄, 표정 한 줄로 나눴다.\n\n## 방어구 색을 테이블에서 정하기\n\n방어구 색은 캐릭터 생성자에 Silver·Dark 머티리얼 경로가 박혀 있었고, 방어구 이름이 Light인지 Heavy인지 비교해서 골랐다. 방어구가 늘어날 때마다 코드를 고쳐야 하는 구조라서, 방어구 데이터 행(`FDDArmorRow`)에 `ShellMaterial`, `bApplyShellTint`, `ShellTint` 항목을 추가했다. 이제 `RefreshArmorColor`가 행 데이터를 보고 껍데기 슬롯의 머티리얼을 바꾸거나 `ArmorTint` 색을 넣는다. `Armor.csv`에는 기존과 같은 색(Light는 Silver, Heavy는 Dark)을 넣어 두었다.\n\n바꾸고 나서 Codex 리뷰에서 나온 두 가지 문제를 고쳤다.\n\n- 부위 메시를 바꾸면 이전 방어구 색이 그대로 남았다. 메시가 바뀔 때 `EmptyOverrideMaterials`로 이전 머티리얼 오버라이드를 비우도록 했다.\n- `UArmorComponent`의 기본 테이블 경로가 `DT_Armor`로 적혀 있었는데, 실제 에셋 이름은 `DT_Armors`였다.\n\n## Tripo로 캐릭터 부위 만들기 준비\n\n발표 전에는 원하는 품질의 3D 에셋을 확보하지 못한 것이 커스터마이징을 끝내지 못한 이유였다. 그래서 Tripo API로 부위를 만들고 언리얼에 붙이는 절차를 적어 뒀다. 업로드·생성·결과 확인·다운로드를 하는 스크립트(`tools/tripo/tripo_generate.mjs`)와 부위별 입력 파일, 작업 안내서를 저장소에 추가했다.\n\n- 몸·모자·얼굴은 지금 스타일을 유지하려고 에디터 스크린샷을 입력으로 쓴다.\n- 방어구는 새 디자인 두 세트를 텍스트 프롬프트로 만든다.\n- 모든 부위는 `SK_Mannequin` 스켈레톤을 그대로 써야 한다. `ApplyAppearanceSelections`가 몸과 스켈레톤이 다른 조각을 버리기 때문이다. 그래서 Tripo의 자체 리그는 쓰지 않고 스키닝은 언리얼에서 다시 하기로 했다.\n\n12월 4일의 세 커밋(방어구 색 테이블화, Tripo 스크립트, 색·경로 수정)은 Claude와 함께 작업했다. Tripo 생성은 API 키를 아직 등록하지 않아 시작하지 못했다.\n\n## 회전 공격 테스트가 계속 실패했다\n\n커밋 전에 프로젝트 자동화 테스트(`DontDrop.*`) 5개를 돌렸더니 `SpinHeld360` 하나가 실패했다. 회전 공격 피해가 아예 들어가지 않아서 대상 내구도가 300 그대로였다. 방어구 색 변경을 빼고 돌려도 똑같이 실패해서, 원래 있던 문제로 보고 커밋은 그대로 했다.\n\n원인은 따로 Claude 세션에 맡겨서 찾았다. 게임 코드가 아니라 테스트가 낡은 것이었다.\n\n- 11월 18일 팀 밸런스 조정에서 토이해머의 사거리가 100에서 75로, 피해가 20에서 40으로 바뀌었다.\n- 테스트에는 예전 값이 그대로 박혀 있었다. 대상을 120 cm 거리에 두고 피해 20을 기대했다.\n- 대상 캐릭터의 반지름이 34 cm라 몸 바깥쪽이 86 cm 떨어져 있었고, 회전 범위 75 cm에 닿지 않았다.\n\n그래서 테스트가 숫자를 직접 적는 대신 장착한 무기 데이터(`GetWeaponData()`)에서 사거리와 피해를 읽고, 그 값으로 대상 거리와 기대 내구도를 계산하게 바꿨다. 게임 코드는 건드리지 않았다. 고친 뒤에는 테스트 5개가 모두 통과했다.\n\n## 덧붙임\n\n11월 26일부터 12월 4일까지 나눠서 커밋한 작업을 이 기록 하나에 모았다. `Armor.csv`를 바꾼 뒤 `DT_Armors` 재임포트가 필요하고, 게임 안에서 방어구 색이 제대로 보이는지는 확인하지 못했다. Tripo로 실제 부위를 생성한 결과는 아직 없다. 커스터마이징 전체가 게임에서 완성된 것은 아니다.\n\n팀의 `dev` 브랜치에는 12월 3일까지의 외형 선택 UI만 합쳐졌다. 12월 4일 저녁의 세 커밋과 테스트 수정은 `dev`에 들어가지 않았고, `feature-Character` 브랜치는 GitHub에서 지워졌다. 12월 7일에 테스트 수정을 `dev` 위로 옮겨 빌드하고 5개 테스트가 통과하는 것까지 확인했지만, 브랜치를 `dev`와 `main`만 남기고 정리하면서 그 브랜치도 함께 지웠다. 같은 날 다시 `dev`에서 `feature-Character-restore` 브랜치를 만들어 네 커밋을 모두 옮겼다. 충돌은 없었고, 빌드한 뒤 자동화 테스트 5개가 모두 통과해서 GitHub에 올렸다. `dev`에 합치는 PR은 아직 만들지 않았다.",
    "references": [
      {
        "label": "복구한 feature-Character-restore 브랜치",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/tree/feature-Character-restore"
      },
      {
        "label": "방어구 색을 데이터 테이블에서 지정한 커밋",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/commit/3ba30214b937ec2f9759caa16cac1730ad12a81b"
      },
      {
        "label": "Tripo 생성 스크립트와 안내서 커밋",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/commit/2b5bdeb8c9344dea8f50da19c593035cebcdb944"
      },
      {
        "label": "이전 방어구 색과 테이블 경로 수정 커밋",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/commit/b77c92b4e83730fcd02e05be9b65e7abb0770486"
      },
      {
        "label": "SpinHeld360 테스트 수정 커밋",
        "url": "https://github.com/NBcampUnrealTrack/10th-Team2-CH4-Project/commit/341f73e22204afca3e68f34a722f576070fe7646"
      },
      {
        "label": "외형 선택 코드를 처음 만든 기록",
        "url": "#record=20261112-dont-drop"
      },
      {
        "label": "프로젝트 종료 기록",
        "url": "#record=20261123-dont-drop"
      }
    ],
    "source_name": "Don’t Drop 팀 저장소 커밋 기록 · 12월 4일·7일 Claude 작업 대화"
  },
  {
    "id": "20261204-portfolio-measurement",
    "date": "2026-12-04",
    "date_end": null,
    "date_label": "2026-12-04",
    "title": "포트폴리오 수치 측정과 사이트 정리",
    "summary": "포트폴리오에서 가장 약했던 수치 항목을 자동화 테스트 측정으로 보강하고, 사이트 홈과 프로젝트 상세를 다시 구성했다.",
    "project": "",
    "primary_topic": "project",
    "tags": [
      "포트폴리오",
      "Unreal",
      "테스트"
    ],
    "activity": "personal",
    "date_start": "2026-12-04",
    "study_content": "## 포트폴리오 측정\n\n어제 포트폴리오를 10점 만점으로 냉정하게 평가받았을 때 평균은 약 5점이었고, 객관적 수치가 2점으로 가장 낮았다. 그래서 측정 계획을 세우고, 팀 저장소 코드에 측정용 자동화 테스트만 추가한 로컬 브랜치에서 세 가지를 측정했다. 측정 코드는 팀 저장소에 올리지 않았다.\n\n- **Project Priest 피해 판정:** 손 Sphere 방식은 고정 120·60·30·15 Hz에서 피해가 48~76%만 들어갔고, 바꾼 루트 Box 방식은 네 조건 모두 50회 중 50회 들어갔다.\n- **Don’t Drop 무게별 이동:** 최대 속도는 갑옷 없음 900, 가벼운 갑옷 825, 무거운 갑옷 675 cm/s였다. 키를 놓고 멈추기까지는 0.25, 0.38, 0.73초였다. 90% 속도에 닿는 시간은 셋 다 1.7~1.8초로 비슷해서, 출발이 둔해지는 느낌은 수치로 드러나지 않았다.\n- **Project Priest 수색 후 복귀:** 20회 중 16회는 순찰 지점을 다시 골랐지만, `SearchCount` 감소는 한 번도 관측되지 않았다. 마지막 위치 주변을 수색하는 단계는 아직 확인하지 못했다.\n\n결과를 포트폴리오 문서에 넣고 다시 평가받았더니 평균이 약 7점이 됐다. 남은 약점은 측정 코드·로그를 공개하지 않은 점, 구조도가 없는 점, 네트워크 지연 환경 측정을 안 한 점이다.\n\n## 사이트 정리\n\n테마를 세 가지로 줄이고 회색·남색으로 색을 맞췄다. 홈 맨 위에 짧은 소개와 포트폴리오·이력서·GitHub·연락 버튼을 두고, 대표 프로젝트를 큰 카드로 보여주게 했다. Project Priest와 Don’t Drop의 기술 사례 페이지는 프로젝트 상세에 합치고, 상세에 핵심 결과와 측정 결과 링크를 넣었다. 비공개 작업 폴더의 보고서·원본 위치도 정리했다. 화면 구현과 글 정리는 Claude와 Codex의 도움을 받았다.",
    "references": [
      {
        "label": "Project Priest 상세와 측정 결과",
        "url": "#project=priest"
      },
      {
        "label": "Don’t Drop 상세와 측정 결과",
        "url": "#project=chapter-4-team"
      },
      {
        "label": "포트폴리오 문서",
        "url": "#career=portfolio"
      }
    ],
    "source_name": "포트폴리오 작업 기록"
  }
];

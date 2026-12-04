(() => {
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const cases=[
    {
      homeStory:{linkLabel:'공격 판정 조사 과정',title:'공격 모션은 나오는데 피해가 들어가지 않을 때',text:'공격 대상과 Notify 실행 시점, 충돌 범위를 나눠 살폈습니다. 제 테스트에서는 충돌 박스 높이를 조정한 뒤 판정이 더 안정적으로 들어왔습니다. 팀 발표에는 공격 순간에 전방 범위를 검사하는 방법도 담겼습니다.'},
      id:'case-priest',index:'02',title:'Project Priest',kind:'팀 액션 게임 · 4명',status:'발표 완료',
      period:'2026.09',engine:'Unreal Engine 5 · C++',role:'적 AI · 무기 파츠 · UI 데이터 연동',
      lead:'적의 행동 전환과 공격 판정을 구현하면서, 상태가 연결되는 구간의 문제를 추적했습니다.',
      summary:'순찰부터 추적·공격까지 이어지는 AI와 무기 파츠 정보를 게임 및 UI에 전달하는 기능을 담당했습니다.',
      tags:['Behavior Tree','Blackboard','DataTable'],
      projectName:'Project Priest',
      own:['근접·원거리 적의 순찰, 감지, 추적, 공격 조건 연결','파츠 장착과 능력치 데이터·UI 연동','공격 판정 및 사망 Mesh 처리 점검'],
      challenge:'공격 애니메이션은 실행되지만 조건에 따라 피해가 적용되지 않았습니다. AI는 플레이어를 놓친 순간 대상 정보를 비우면 전투 흐름이 갑자기 끊기는 문제도 있었습니다.',
      approach:'Behavior Tree와 Blackboard의 조건을 나눠 확인하고, 공격에서는 Box Overlap, 저장된 대상, Anim Notify 실행 시점을 순서대로 점검했습니다. 충돌 Box의 높이를 조정했을 때 판정이 더 안정적으로 들어오는 현상을 확인했습니다. Notify 순간에 겹침 검사가 비는 경우가 잦다고 판단해, 손 Sphere 검사 대신 사거리 안의 플레이어를 미리 기억해 두는 방식으로 바꿨습니다. 파츠 정보는 메뉴에서 장착한 상태가 게임 시작 후에도 유지되도록 GameInstanceSubsystem에 두었습니다.',
      outcome:'팀 발표와 플레이 영상에 일반 전투, 인벤토리, 구역 이동, 보스전이 담겼습니다. 발표 자료에는 Notify 시점에 공격 범위를 검사하는 개선 과정도 정리되어 있습니다. 2026년 12월 4일 바꾸기 전과 후의 코드에 같은 자동화 테스트를 넣어 비교했습니다. 고정 120·60·30·15 Hz에서 손 Sphere 방식은 피해가 48~76%만 들어갔고, 루트 Box 방식은 조건마다 50회 모두 들어갔습니다.',
      caution:'팀 저장소의 최종 dev 브랜치에서는 루트 Box의 Overlap으로 플레이어를 저장하고 Notify에서 피해를 주는 방식이 확인됩니다. 발표 자료의 Notify 시점 범위 검사는 9월 22일까지의 방식입니다. 적중률은 그래픽 없이 시간을 고정한 자동화 월드에서 적의 AI 이동을 끄고 측정한 값이라 실제 플레이와 다를 수 있으며, Sphere 쪽 로그에 남은 데이터 테이블 오류의 영향은 확인하지 못했습니다. 수색 후 순찰 복귀는 20회 중 16회 확인했지만, 수색 횟수 감소는 관측되지 않았습니다.',
      steps:[['구조 설계','EnemyCharacter와 AIController, Behavior Tree, Blackboard의 책임을 나눴습니다.'],['조건 디버깅','감지 상실·공격 범위·Notify 시점을 분리해 점검했습니다.'],['데이터 연결','GameInstance와 파츠 데이터가 UI로 전달되는 경로를 확인했습니다.']],
      evidence:'TIL 2026.09.07~09.30 / 팀 발표 및 플레이 기록',record:'20260925-priest-ai'
    },
    {
      homeStory:{title:'가드를 풀면 방어구 무게에 맞춰 이동 속도를 다시 계산한다',text:'가드를 풀 때 기본 속도로 되돌리면 무거운 방어구의 감속 효과까지 사라질 수 있습니다. 가드 상태가 바뀌는 순간 캐릭터가 알림을 받아, 현재 방어구 무게와 가드 여부로 이동 속도를 다시 계산하도록 바꿨습니다.',record:'20261117-dont-drop'},
      id:'case-dontdrop',index:'01',title:'Don’t Drop',kind:'팀 멀티플레이 게임 · 5명',status:'발표 완료',
      projectName:'Don’t Drop',
      period:'2026.10~11',engine:'Unreal Engine 5.6 · C++',role:'캐릭터 이동 · 입력 · 전투 연결',
      lead:'방어구 무게와 입력 유지 시간에 따라 달라지는 이동감을 데이터로 제어했습니다.',
      summary:'이동 설정을 DataTable에서 읽고, 무게 변화 이벤트와 공격·가드 입력을 캐릭터 코드에 연결했습니다.',
      tags:['CharacterMovement','Enhanced Input','DataTable'],
      own:['이동·점프·가속·감속 값을 데이터와 연동','방어구 상태 변경 이벤트를 받아 속도 재계산','공격·가드 입력을 전투 컴포넌트에 전달'],
      challenge:'출발 속도를 높였더니 처음 빠르게 움직인 뒤 급격히 느려져 대시처럼 보였습니다. 테이블에 있는 값이 실제 이동 컴포넌트에 적용되지 않는 구간도 확인했습니다.',
      approach:'시작 순간의 속도와 입력을 누르는 동안 증가하는 이동 세기를 분리했습니다. CharacterMovementComponent에 값을 적용하고, 무게가 바뀌면 최대 속도 등을 다시 계산하는 흐름을 정리했습니다. 갑옷이 무거울수록 둔하고 가벼울수록 가볍게 움직이도록 속도·가속·감속·마찰·중력에 무게 계수를 두었고, 밸런스 조정 중에 바뀔 값이라 DataTable로 뺐습니다.',
      outcome:'11월 6일에는 출발 속도와 입력 세기를 분리하고 무게에 따른 속도 갱신을 연결했습니다. 11월 9일에는 감속·마찰·중력 설정을 조정하고 병합 후 빌드가 통과했다는 보고를 받았습니다. 11월 11일 같은 맵에서 기준 메시의 본 갱신 설정을 변경한 뒤 흔들림이 사라졌습니다. 2026년 12월 4일 자동화 테스트(조건당 5회)에서 최대 속도는 갑옷 없음 900, 가벼움 825, 무거움 675 cm/s였고, 키를 놓은 뒤 정지까지 0.25·0.38·0.73초가 걸렸습니다.',
      caution:'리슨 서버 외부 접속과 모든 클라이언트의 이동 일치가 검증됐다는 의미는 아닙니다. 출발 속도는 클라이언트 입력 처리에서 Velocity를 직접 바꾸는 방식이라 지연 환경에서 서버 보정이 생길 수 있으며, 이 부분은 측정하지 않았습니다. 관전 기능의 개인 테스트 코드는 동작하지 않아 삭제했고, 엑셀 연동은 구상 단계입니다. 캐릭터 외형 선택과 파츠 적용 코드는 일부 구현했습니다. 3D 모델 제작도 처음부터 Codex만으로 시도했으나 원하는 품질의 에셋을 확보하지 못해 커스터마이징 기능은 완성하지 못했습니다.',
      steps:[['기본 이동 구성','FPlayerDataRow와 이동 보정값으로 입력·Movement 설정을 분리했습니다.'],['상태 연결','방어구 무게 변경 알림을 받아 이동 속도 갱신에 연결했습니다.'],['조작 테스트','출발 속도와 누적 입력의 관계를 관찰하고 조정했습니다.']],
      evidence:'11월 6~23일 캐릭터 작업·발표 기록',record:'20261119-dont-drop',
      observation:{title:'숨긴 기준 메시의 본 자세 갱신',text:'외형 파츠를 Set Leader Pose Component로 연결한 뒤 기준 메시를 Hidden in Game으로 숨기자 캐릭터가 위아래로 흔들렸습니다. Visibility Based Anim Tick Option을 Always Tick Pose and Refresh Bones로 바꾸고 같은 테스트 맵에서 다시 실행하니 흔들림이 사라졌습니다.',image:'assets/images/dont-drop-leader-pose-20261111.png',alt:'외형 파츠를 기본 Mesh의 본 자세에 연결한 블루프린트',record:'20261111-dont-drop'}
    },
    {
      id:'case-chatx',index:'04',title:'ChatX · 숫자 야구',kind:'개인 멀티플레이 실습',status:'학습·구현 기록',
      period:'2026.10',engine:'Unreal Engine · C++',role:'게임 규칙 · 채팅 RPC · 상태 복제',
      lead:'서버에서 규칙을 판정하고 클라이언트에 필요한 정보를 전달하는 흐름을 작성했습니다.',
      summary:'GameMode의 숫자 야구 규칙과 PlayerController별 메시지 전달, PlayerState 복제를 다뤘습니다.',
      tags:['GameMode','RPC','Replication'],
      own:['중복 없는 세 숫자 생성 및 입력·Strike·Ball 판정','PlayerController별 채팅 전달 경로 작성','PlayerState 이름·시도 횟수 복제 설정'],
      challenge:'PlayerController는 모든 클라이언트에서 동일하게 존재하지 않으므로, 한 대상에 NetMulticast를 호출하는 것만으로 메시지 전달을 해결하기 어렵다는 점을 학습했습니다.',
      approach:'서버에서 PlayerController를 순회해 필요한 Client RPC를 호출하는 흐름을 작성했습니다. 숫자 야구 규칙은 GameMode에, 플레이어별 공유 값은 PlayerState에 배치했습니다.',
      outcome:'숫자 생성·판정 함수와 RPC·프로퍼티 복제 코드를 작성한 학습 기록이 있습니다.',
      caution:'코드 작성 이력이 곧 외부 네트워크 환경에서의 완전한 안정성 검증을 의미하지는 않습니다.',
      steps:[['역할 구분','GameMode·PlayerController·PlayerState의 실행 위치와 책임을 정리했습니다.'],['통신 구현','Server·Client RPC와 프로퍼티 복제 흐름을 작성했습니다.'],['규칙 연결','입력 검사, Strike·Ball 판정, 승패·시도 횟수를 서버 흐름에 연결했습니다.']],
      evidence:'TIL 2026.10.12 / RPC·숫자 야구 실습 기록',record:'20261012-chatx'
    },
    {
      homeStory:{linkLabel:'상점·아이템 구조',title:'상점 거래와 아이템 소유권 분리',text:'Shop은 구매·판매를 처리하고 Item은 아이템 데이터를 관리하도록 나눴습니다. 아이템 소유권은 unique_ptr로 표현하고, 전투·아이템·골드 기록을 Logger에 모았습니다. 당시 상점 화면과 집계 화면에서 두 기능을 살펴볼 수 있습니다.'},
      id:'case-textrpg',index:'03',title:'제13 던전',kind:'C++ 콘솔 팀 프로젝트',status:'팀 과제 마무리',
      period:'2026.07~08',engine:'C++ · STL',role:'상점 · 아이템 · Logger',
      lead:'상점 기능을 구현하고 아이템 소유권과 클래스 책임을 분리했습니다.',
      summary:'아이템 구매·판매와 데이터 기록, unique_ptr을 이용한 Item 관리 구조를 다뤘습니다.',
      tags:['C++','std::unique_ptr','Git 협업'],
      projectName:'제13 던전',
      own:['Shop 구매·판매 기능과 Item 클래스 분리','std::unique_ptr<Item> 기반 관리','Logger 데이터 집계 및 Git 협업'],
      challenge:'아이템 관리와 상점 처리를 한 구조에 계속 추가하면 책임이 섞이기 쉬웠습니다. 팀 작업에서는 병합과 작업 범위 조율도 필요했습니다.',
      approach:'Shop과 Item을 분리하고 unique_ptr을 통해 아이템의 소유권을 관리했습니다. Git 브랜치, PR, 병합·충돌 해결을 경험했습니다.',
      outcome:'상점 구매·판매, 아이템 관리, Logger 작업과 팀 프로젝트 마무리 기록이 있습니다.',
      caution:'고도화된 메모리 최적화나 성능 수치를 측정했다는 의미는 아닙니다.',
      steps:[['기능 구현','상점에서 아이템을 구매하고 판매하는 기능을 다뤘습니다.'],['구조 분리','Shop과 Item을 분리하고 unique_ptr로 관리했습니다.'],['팀 통합','브랜치·PR·병합과 충돌 해결 과정에서 역할 경계를 점검했습니다.']],
      evidence:'TIL 2026.07.29~08.05 / 팀 상점·협업 기록',record:'20260803-001'
    }
  ].sort((a,b)=>a.index.localeCompare(b.index));
  const projectFor=item=>(window.TIL_PROJECTS||[]).find(p=>p.title===item.projectName);
  const resources=item=>{
    const project=projectFor(item);
    const links=[...(project?.media?[project.media]:[]),...(project?.links||[])];
    if(item.id==='case-chatx'){
      const chapter=(window.TIL_PROJECTS||[]).find(p=>p.parts?.some(part=>part.title==='ChatX · 숫자 야구'));
      const video=chapter?.parts.find(part=>part.title==='ChatX · 숫자 야구')?.video;
      if(video)links.push({label:'ChatX 시연 영상',url:video});
    }
    return '<nav class="career-evidence-links" aria-label="프로젝트 자료">'+
      links.map(link=>'<a href="'+esc(link.url)+'" target="_blank" rel="noopener noreferrer">'+esc(link.label)+' ↗</a>').join('')+
      (project?'<a href="#project='+esc(project.id)+'">프로젝트 전체 기록 →</a>':'')+
      '<a href="#record='+esc(item.record)+'">개인 작업 기록 →</a></nav>';
  };
  const cover=item=>{
    const image=projectFor(item)?.cover;
    return image?.src
      ?'<div class="career-project-image"><img src="'+esc(image.src)+'" alt="'+esc(image.alt||item.title+' 프로젝트 화면')+'" loading="lazy"></div>'
      :'';
  };
  function workFigures(figures = []){
    if(!figures.length)return '';
    return '<div class="project-work-figures">'+figures.map(f=>{
      const img='<img loading="lazy" width="960" height="540" src="'+esc(f.src)+'" alt="'+esc(f.alt)+'">';
      const media=f.still?'<picture><source media="(prefers-reduced-motion: reduce)" srcset="'+esc(f.still)+'">'+img+'</picture>':img;
      return '<figure><a href="'+esc(f.href||f.src)+'" target="_blank" rel="noopener">'+media+'</a><figcaption>'+esc(f.caption)+'</figcaption></figure>';
    }).join('')+'</div>';
  }
  const journalLinks=ids=>(ids||[]).map(id=>window.TIL_INDEX?.records.find(r=>r.id===id)).filter(Boolean).map(r=>'<a class="source" href="#record='+encodeURIComponent(r.id)+'">'+esc(r.title)+' →</a>').join('');
  const paragraph=text=>'<p>'+esc(text)+'</p>';
  const workSection=(title,body,figures,ids)=>'<section class="career-case-section"><h2>'+esc(title)+'</h2>'+body+workFigures(figures)+(ids?.length?'<div class="career-case-journals">'+journalLinks(ids)+'</div>':'')+'</section>';
  function caseWork(item,project){
    if(!project?.work?.length)return workSection('서버 규칙과 메시지 전달',paragraph(item.challenge)+paragraph(item.approach)+item.steps.map(([title,description])=>'<h3>'+esc(title)+'</h3>'+paragraph(description)).join(''),[],[item.record]);
    return project.work.map(w=>{
      let body=paragraph(w.text)+(w.note?paragraph(w.note):'');
      let figures=w.figures;
      if(item.id==='case-dontdrop'&&w.ids.includes('20261106-dont-drop')){
        body='<h3>문제</h3>'+paragraph(item.challenge)+'<h3>조정 방법</h3>'+paragraph('StartMoving은 지상에서 거의 멈춘 상태일 때만 입력 방향으로 출발 속도를 적용합니다. 방향을 정규화하고 현재 최대 보행 속도를 넘지 않게 제한했습니다. 입력 유지 시간으로 계산한 Alpha를 제한한 뒤 Alpha × Alpha를 입력 세기에 곱하도록 연결했습니다. 출발 속도, 가속 시간, 최소 Alpha는 설정값에서 읽고 방어구 상태가 바뀌면 이동 속도를 다시 계산하도록 했습니다.')+'<h3>확인된 결과</h3>'+paragraph('11월 6일 직접 테스트에서 출발 속도만 높이면 대시처럼 움직였다가 급하게 느려졌습니다. 이를 바탕으로 출발 속도와 입력 세기를 별도로 조절하는 작업을 진행했습니다. 기존 발판 위 이동 시연 자료가 남아 있으나 최종 가속 수치나 해당 문제의 완전한 해결 여부까지 입증하지는 않습니다.');
      }
      if(item.id==='case-priest'&&w.ids.includes('20260910-priest'))body+=paragraph('충돌 Box 높이를 조정했을 때 판정이 더 안정적으로 들어오는 현상을 확인했습니다. 최종 코드에서 범위 검사 방식과 어떻게 결합되었는지는 추가 검증이 필요합니다.');
      if(item.id==='case-dontdrop'&&w.ids.includes('20261119-dont-drop'))body+=paragraph('ToyHammer 회전 공격은 일반 공격과 달리 전신 회전이 필요합니다. 블렌딩 구성은 수정했지만 이동·공격 동시 실행과 전신 회전이 자연스러운지는 PIE에서 더 확인해야 합니다.');
      if(item.id==='case-dontdrop'&&w.ids.includes('20261111-dont-drop')&&item.observation)figures=[...(figures||[]),{src:item.observation.image,alt:item.observation.alt,caption:'외형 파츠를 기준 메시의 본 자세에 연결한 블루프린트'}];
      const section=workSection(w.title,body,figures,w.ids);
      if(item.id==='case-dontdrop'&&w.ids.includes('20261119-dont-drop'))return section+workSection('무기가 손과 따로 움직일 때',paragraph('HandGrip_R 소켓을 옮긴 뒤에도 무기가 손과 따로 움직여 AI에 보정을 요청했습니다. lowerarm_r을 부착 기준으로 잡고 무기별 Weapon Grip Offsets에서 위치와 회전값을 조정했습니다.')+paragraph('회전 공격 중에도 손잡이가 손에 붙어 있는지는 당시 기록에서 확인되지 않습니다.'),[],['20261119-dont-drop','20261120-dont-drop']);
      return section;
    }).join('');
  }
  function detail(id){
    const item=cases.find(c=>c.id===id);
    if(!item)return '<div class="career-case"><a href="#projects">← 프로젝트 목록</a><h1>프로젝트를 찾을 수 없습니다.</h1></div>';
    const project=projectFor(item);
    const period=project?.period||item.period;
    const facts=[['형태',item.kind],['기간',period],['기술',item.engine],['담당',item.role]];
    return '<div class="career-case"><nav class="career-case-back"><a href="'+(project?'#project='+encodeURIComponent(project.id):'#projects')+'">'+(project?'← 프로젝트 상세':'← 프로젝트 목록')+'</a><span>'+esc(item.status)+'</span><button type="button" class="career-print">PDF로 저장 · 인쇄</button></nav>'+
      '<header class="career-case-hero"><h1>'+esc(item.title)+'</h1><p>'+esc(item.lead)+'</p>'+
      '<div class="career-case-facts">'+facts.map(([key,value])=>'<div><dt>'+esc(key)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</div></header>'+
      resources(item)+(project?.cover?'<div class="career-case-visual">'+cover(item)+'</div>':'')+
      '<section class="career-case-section career-case-overview"><div><h2>내가 맡은 부분</h2><p>'+esc(item.summary)+'</p></div><ul>'+item.own.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>'+
      caseWork(item,project)+
      '<section class="career-case-section"><h2>결과와 확인 범위</h2>'+
      '<div class="career-case-results"><div><h3>결과</h3><p>'+esc(item.outcome)+'</p></div><div><h3>확인 범위와 남은 문제</h3><p>'+esc(item.caution)+'</p></div></div></section>'+
      '<footer class="career-case-footer"><span>근거 · '+esc(item.evidence)+'</span><a href="#record='+encodeURIComponent(item.record)+'">원본 작업 기록 보기 →</a></footer>'+
      '<div class="career-case-next"><span>다음 프로젝트</span><a href="#career='+esc(cases[(cases.indexOf(item)+1)%cases.length].id)+'">'+esc(cases[(cases.indexOf(item)+1)%cases.length].title)+' →</a></div></div>';
  }
  window.TIL_SHOWCASE={detail,workFigures,has:id=>cases.some(c=>c.id===id),cases:cases.map(({id,index,title,kind,status,period,engine,role,lead,summary,tags,projectName,record,homeStory,observation})=>({id,index,title,kind,status,period,engine,role,lead,summary,tags,projectName,record,homeStory,observation}))};
})();

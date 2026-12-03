(() => {
'use strict';
const availableThemes=['portfolio','journal','archive','study','magazine','casebook'];
const storageKey='til-portfolio-theme';
let theme=availableThemes.includes(window.TIL_PORTFOLIO_THEME)?window.TIL_PORTFOLIO_THEME:'portfolio';
try{
  const saved=window.localStorage.getItem(storageKey);
  if(availableThemes.includes(saved))theme=saved;
  else if(saved)window.localStorage.setItem(storageKey,theme);
}catch{ /* file:// or privacy settings may disable storage */ }
const current=(window.TIL_PROJECTS||[]);
const cases=window.TIL_SHOWCASE?.cases||[];
const projects=cases.filter(c=>current.some(p=>p.title===c.projectName&&p.activity==='team')).sort((a,b)=>Number(Boolean(current.find(p=>p.title===b.projectName)?.featured))-Number(Boolean(current.find(p=>p.title===a.projectName)?.featured))||b.period.localeCompare(a.period));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));


const records=window.TIL_INDEX?.records||[];
const materials=window.TIL_LIBRARY_INDEX||[];
const algorithms=window.TIL_ALGORITHMS||[];
const route=(kind,id)=>'#'+kind+'='+encodeURIComponent(id);
const projectFor=item=>current.find(p=>p.title===item.projectName);
const featured=projects.find(p=>projectFor(p)?.featured)||projects[0];
const dateSort=(a,b)=>b.date.localeCompare(a.date);
const dated=items=>items.filter(x=>x.date).slice().sort(dateSort);
const recent=dated(records).slice(0,3);
const problems=dated(algorithms).slice(0,2);
const references=['stl-foundation','unreal-multiplayer-basics','cpp-smart-pointers']
  .map(id=>materials.find(m=>m.id===id&&m.publication==='reference')).filter(Boolean);
const link=(url,label,cls='')=>'<a'+(cls?' class="'+cls+'"':'')+' href="'+url+'">'+esc(label)+'</a>';
const photo=(asset)=>{if(!asset?.src)return '';const img='<img src="'+esc(asset.src)+'" alt="'+esc(asset.alt||'프로젝트 화면')+'" loading="lazy">';return asset.still?'<picture><source media="(prefers-reduced-motion: reduce)" srcset="'+esc(asset.still)+'">'+img+'</picture>':img;};
const section=(id,title,all,rows)=>'<section class="pf-index-section" aria-labelledby="pf-'+id+'"><div class="pf-index-heading"><h2 id="pf-'+id+'">'+title+'</h2>'+link(all,'전체 보기 →','pf-index-all')+'</div>'+rows+'</section>';
const search=()=>'<form id="globalSearch"><label class="sr-only" for="globalQuery">전체 자료 검색</label><input id="globalQuery" type="search" placeholder="프로젝트, 글 제목, 태그로 찾기" required><button class="button">검색</button></form>';
const masthead=()=>'<header class="pf-index-masthead"><div><h1>프로젝트와 개발 기록</h1></div>'+search()+'</header>';
const projectRow=item=>{
  const asset=projectFor(item)?.cover;
  const visual=asset?.src?'<span class="pf-index-thumb">'+photo(asset)+'</span>':'';
  return '<li><a class="pf-index-project'+(visual?' has-thumb':'')+'" href="'+route('project',projectFor(item).id)+'">'+visual+'<span class="pf-index-project-text"><strong>'+esc(item.title)+(item===featured?' <small class="pf-index-feature-label">대표</small>':'')+'</strong><span>담당 · '+esc(projectFor(item).role_summary||item.role)+'</span><small>'+esc(item.period)+' · '+esc(item.kind)+'</small></span><span class="pf-index-arrow" aria-hidden="true">→</span></a></li>';
};
const projectList=()=>section('projects','팀 프로젝트','#projects','<ul class="pf-index-projects">'+projects.map(projectRow).join('')+'</ul>');
const recordList=()=>section('recent','최근 학습 기록','#list','<ul class="pf-index-entries">'+recent.map((r,i)=>'<li><a href="'+route('record',r.id)+'"><time datetime="'+esc(r.date)+'">'+esc(r.date_label||r.date)+'</time><strong>'+esc(r.title)+'</strong>'+(i===0&&r.summary?'<span>'+esc(r.summary)+'</span>':'')+'</a></li>').join('')+'</ul>');
const libraryList=()=>section('library','자료실','#library','<ul class="pf-index-simple">'+references.map(r=>'<li>'+link(route('material',r.id),r.title)+'</li>').join('')+'</ul>');
const algorithmList=()=>section('algorithms','알고리즘','#algorithms','<ul class="pf-index-simple">'+problems.map(r=>'<li><a href="'+route('algorithm',r.id)+'"><strong>'+esc(r.title)+'</strong><small>'+esc(r.date)+' · '+esc(r.status)+'</small></a></li>').join('')+'</ul>');
const docList=()=>section('documents','문서','#documents','<ul class="pf-index-simple">'+(window.TIL_CAREER?.primaryDocuments()||[]).slice(0,3).map(d=>'<li>'+link(route('career',d.id),d.title)+'</li>').join('')+'</ul>');
function portfolioHome(){
  const cards=projects.map(item=>{
    const project=projectFor(item);
    const figure=project.featured&&project.work?.find(work=>work.figures?.length)?.figures[0];
    const cover=figure?.still?{src:figure.still,alt:figure.caption}:project.cover;
    return '<a class="folio-card" href="'+route('project',project.id)+'">'+photo(cover)+
      '<div class="folio-copy"><h2>'+esc(item.title)+'</h2><p>'+esc(project.gameplay||project.summary)+'</p>'+
      '<p class="folio-role"><b>담당</b> '+esc(project.cardRole||item.role)+'</p></div></a>';
  }).join('');
  const stories=projects.filter(item=>item.homeStory).map(item=>{
    const project=projectFor(item);
    const storyRecord=item.homeStory.record;
    const figure=storyRecord?project.work?.find(work=>work.ids?.includes(storyRecord))?.figures?.[0]:
      project.work?.flatMap(work=>work.figures||[])[0]||project.cover;
    return '<article class="folio-story"><div><p class="folio-context">'+esc(item.title)+' · '+esc(item.period)+' · '+esc(item.engine)+'</p>'+
      '<h3>'+esc(item.homeStory.title)+'</h3><p>'+esc(item.homeStory.text)+'</p><nav aria-label="'+esc(item.title)+' 관련 자료">'+
      (storyRecord?link(route('record',storyRecord),'가드 이동 작업 기록 →'):link(route('career',item.id),(item.homeStory.linkLabel||'기술 사례')+' →'))+(project.media?link(project.media.url,'팀 플레이 영상 ↗'):'')+'</nav></div>'+photo(figure)+'</article>';
  }).join('');
  const practice=cases.find(item=>item.id==='case-chatx');
  const personal=practice?'<section class="pf-index-section folio-practice"><h2>개인 실습</h2><h3>'+link(route('career',practice.id),practice.title+' →')+'</h3><p>숫자 야구의 정답 판정은 서버의 GameMode에 두고, 이름과 시도 횟수는 PlayerState에 저장했습니다. 채팅은 서버가 각 플레이어의 Client RPC를 호출해 전달하도록 코드를 작성했습니다.</p></section>':'';
  const highlights='<section class="pf-index-section"><h2>구현 사례</h2>'+stories+'</section>';
  return '<div class="pf-site pf-index folio"><header class="pf-index-heading"><h1>프로젝트</h1>'+link('#projects','전체 보기 →','pf-index-all')+'</header><div class="folio-cards">'+cards+'</div>'+highlights+personal+docList()+footer()+'</div>';
}
const priest=cases.find(item=>item.id==="case-priest");
const caseHref=item=>route("career",item.id);
const projectHref=item=>projectFor(item)?route("project",projectFor(item).id):caseHref(item);
const docCards=()=>'<div class="pf-doclinks">'+[['portfolio','문서형 포트폴리오','프로젝트와 역할 전체 요약'],['resume','기술 이력서','기술·역할을 한눈에'],['projects','프로젝트별 기술 경험','구현 결정과 테스트 결과'],['ai-workflow','AI와 함께 개선한 사이트','요구사항 · 구현 위임 · 직접 검토']].map(([id,name,subtitle])=>'<a href="#career='+id+'"><div><strong>'+name+'</strong><small>'+subtitle+'</small></div><span aria-hidden="true">→</span></a>').join('')+'</div>';
const docs=()=>'<details class="pf-documents"><summary>포트폴리오 · 이력서 · 기술 문서</summary>'+docCards()+'</details>';
const learning=()=>'<section class="pf-learning" id="pf-learning"><div class="pf-section-head"><h2>학습 자료</h2></div><div class="pf-learning-links"><a href="#list"><strong>학습 기록</strong><span>날짜별 작업과 오류 분석</span><b aria-hidden="true">→</b></a><a href="#library"><strong>기술 자료실</strong><span>C++ · Unreal 기술 노트</span><b aria-hidden="true">→</b></a><a href="#algorithms"><strong>알고리즘</strong><span>풀이와 시행착오</span><b aria-hidden="true">→</b></a></div></section>';
function magazineHome(){
const image=item=>{const cover=projectFor(item)?.cover;return cover?.src?'<img loading="lazy" src="'+esc(cover.src)+'" alt="'+esc(cover.alt||item.title+' 플레이 화면')+'">':'<span class="pf-abstract" aria-hidden="true"><small>'+esc(item.engine)+'</small><strong>'+esc(item.title)+'</strong></span>';};
const chipList=item=>'<div class="pf-chips">'+item.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
const cards=(type='grid')=>cases.map((p,i)=>'<a class="pf-project pf-project-'+type+'" href="'+projectHref(p)+'"><div class="pf-project-visual">'+image(p)+'</div><div class="pf-project-information"><div class="pf-overline"><span>'+esc(p.index)+' / '+esc(p.kind)+'</span><span>'+esc(p.status)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.lead)+'</p><dl><dt>담당</dt><dd>'+esc(p.role)+'</dd></dl>'+chipList(p)+'<span class="pf-next">상세 보기 <span aria-hidden="true">↗</span></span></div></a>').join('');
const keyFacts=()=>'<div class="pf-facts">'+[['핵심 언어','C++'],['개발 환경','Unreal Engine 5'],['작업 분야','AI · Gameplay · Networking']].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>';
const navHero=()=>'<div class="pf-topline"><span>C++ / UNREAL ENGINE</span><span>PORTFOLIO · 2026</span></div>';
function render(){
return '<div class="pf-site magazineHome">'+navHero()+
'<section class="pf-hero"><div class="pf-hero-copy"><p class="pf-kicker">GAME CLIENT DEVELOPMENT / SELECTED WORK</p><h1>코드를 작성하고,<br><em>움직임을 만들고,</em><br>문제를 해결합니다.</h1><p class="pf-intro">C++과 Unreal Engine으로 적 AI, 캐릭터 이동, 네트워크 게임 규칙을 구현했습니다. 구현 과정에서 맡은 역할과 판단을 사례로 정리했습니다.</p><div class="pf-actions"><a class="pf-primary" href="'+projectHref(priest)+'">대표 프로젝트 보기 <span>↗</span></a><a class="pf-secondary" href="#career=portfolio">포트폴리오 문서</a></div></div><div class="pf-hero-art"><div class="pf-hero-photo">'+image(priest)+'</div><div class="pf-image-caption"><span>PROJECT PRIEST</span><span>AI · COMBAT</span></div></div></section>'+
keyFacts()+search()+'<section class="pf-work" id="pf-work"><div class="pf-heading"><small>01 / SELECTED WORK</small><h2>주요 프로젝트</h2><p>단순 기능 나열보다 실제 담당한 부분과 기술적 문제 해결을 중심으로 정리했습니다.</p></div><div class="pf-project-grid">'+cards()+'</div></section>'+
'<details class="pf-documents"><summary>문서로 보기</summary><div class="pf-heading"><small>02 / DOCUMENTS</small><h2>포트폴리오와 지원 문서</h2><p>문서를 사이트 안에서 읽거나 PDF로 출력할 수 있습니다.</p></div>'+docCards()+'</details>'+learning()+footer()+'</div>';
}
  return render();
}
function casebookHome(){
const actualImage=(asset,eager=false)=>asset?.src?'<img '+(eager?'fetchpriority="high"':'loading="lazy"')+' src="'+esc(asset.src)+'" alt="'+esc(asset.alt||'프로젝트 화면')+'">':'';
const facts=item=>'<p class="pf-meta">'+esc(item.kind)+' · '+esc(item.period)+' · '+esc(item.status)+'</p>';
const role=item=>'<p class="pf-role">'+esc(item.role)+'</p>';
const tech=item=>'<p class="pf-tech">'+esc(item.tags.join(' · '))+'</p>';
const card=(item)=>{
  const picture=actualImage(projectFor(item)?.cover);
  return '<a class="pf-project pf-project-case'+(picture?'':' pf-project-text')+'" href="'+projectHref(item)+'">'+
    (picture?'<div class="pf-project-visual">'+picture+'</div>':'')+
    '<div class="pf-project-information">'+facts(item)+'<h3>'+esc(item.title)+'</h3>'+role(item)+'<p class="pf-lead">'+esc(item.lead)+'</p>'+tech(item)+'</div><span class="pf-row-arrow" aria-hidden="true">→</span></a>';
};
const cards=items=>items.map(card).join('');
const title=()=>'<header class="pf-home-title"><h1>C++ · Unreal Engine 게임 개발</h1><p>프로젝트에서 맡은 기능과 구현 과정, 학습 기록</p><a class="pf-text-link" href="#career=portfolio">포트폴리오 문서 · PDF →</a></header>';
const work=(items,label)=>'<section class="pf-work" id="pf-work"><div class="pf-section-head"><h2>'+label+'</h2><a class="pf-text-link" href="#projects">전체 프로젝트 →</a></div><div class="pf-project-grid">'+cards(items)+'</div></section>';
const caseEvidence=()=>{
  const task=projectFor(priest)?.work?.find(w=>w.figures?.some(f=>f.src==='assets/images/priest-melee-10fps.png'));
  if(!task)return '';
  const figures=task.figures.slice(0,2);
  return '<section class="pf-evidence" aria-labelledby="pf-evidence-title"><div class="pf-evidence-copy"><p class="pf-meta">'+esc(priest.title)+' · 구현 기록</p><h2 id="pf-evidence-title">'+esc(task.title)+'</h2><p>'+esc(task.text)+'</p><a class="pf-text-link" href="'+caseHref(priest)+'">문제와 해결 과정 →</a></div><div class="pf-evidence-figures">'+figures.map(f=>'<figure><a href="'+projectHref(priest)+'">'+actualImage(f)+'</a><figcaption>'+esc(f.caption)+'</figcaption></figure>').join('')+'</div></section>';
};
function render(){
  const hero=priest?'<section class="pf-feature" aria-label="대표 프로젝트">'+
    (projectFor(priest)?.cover?.src?'<a class="pf-feature-photo" href="'+projectHref(priest)+'">'+actualImage(projectFor(priest)?.cover,true)+'</a>':'')+
    '<div class="pf-feature-copy">'+facts(priest)+'<h2><a href="'+projectHref(priest)+'">'+esc(priest.title)+'</a></h2>'+role(priest)+'<p class="pf-lead">'+esc(priest.lead)+'</p>'+tech(priest)+'<a class="pf-text-link" href="'+caseHref(priest)+'">'+esc(priest.title)+' 작업 사례 →</a></div></section>':'';
  return '<div class="pf-site casebookHome">'+title()+hero+caseEvidence()+search()+work(cases.filter(item=>item!==priest),'다른 프로젝트')+docs()+learning()+footer()+'</div>';
}
  return render();
}
function home(){
  if(theme==="magazine")return magazineHome();
  if(theme==="casebook")return casebookHome();
  if(theme!=='archive')return portfolioHome();
  return '<div class="pf-site pf-archive pf-history">'+masthead()+'<div class="pf-index-main">'+projectList()+recordList()+'</div><div class="pf-index-resources">'+docList()+libraryList()+algorithmList()+'</div>'+footer()+'</div>';
}
const footer=()=>'<footer class="pf-footer"><div><a class="pf-contact" href="mailto:jwh2077@gmail.com">연락처 · jwh2077@gmail.com</a></div><div class="pf-footer-notes"><p>화면 구성과 글 정리에 AI의 도움을 받았으며, 내용과 코드는 제 실제 학습·작업 기록을 바탕으로 했습니다.</p></div></footer>';

function setTheme(next){
  if(!availableThemes.includes(next))return false;
  theme=next;
  window.TIL_PORTFOLIO_THEME=next;
  document.body.dataset.portfolioTheme=next;
  window.TIL_PORTFOLIO.theme=next;
  try{window.localStorage.setItem(storageKey,next);}catch{/* storage unavailable */}
  return true;
}
window.TIL_PORTFOLIO={theme,availableThemes,home,setTheme,detail:id=>window.TIL_SHOWCASE.detail(id)};
})();
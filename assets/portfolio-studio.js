(() => {
'use strict';
const availableThemes=['portfolio','journal','archive'];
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
// The library and algorithm indexes load on demand (assets/loader.js), so read them when a list is drawn.
const route=(kind,id)=>'#'+kind+'='+encodeURIComponent(id);
const projectFor=item=>current.find(p=>p.title===item.projectName);
const featured=projects.find(p=>projectFor(p)?.featured)||projects[0];
const dateSort=(a,b)=>b.date.localeCompare(a.date);
const dated=items=>items.filter(x=>x.date).slice().sort(dateSort);
const recent=dated(records).slice(0,3);
const problems=()=>dated(window.TIL_ALGORITHMS||[]).slice(0,2);
const references=()=>['stl-foundation','unreal-multiplayer-basics','cpp-smart-pointers']
  .map(id=>(window.TIL_LIBRARY_INDEX||[]).find(m=>m.id===id&&m.publication==='reference')).filter(Boolean);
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
const libraryList=()=>section('library','자료실','#library','<ul class="pf-index-simple">'+references().map(r=>'<li>'+link(route('material',r.id),r.title)+'</li>').join('')+'</ul>');
const algorithmList=()=>section('algorithms','알고리즘','#algorithms','<ul class="pf-index-simple">'+problems().map(r=>'<li><a href="'+route('algorithm',r.id)+'"><strong>'+esc(r.title)+'</strong><small>'+esc(r.date)+' · '+esc(r.status)+'</small></a></li>').join('')+'</ul>');
const docList=()=>section('documents','문서','#documents','<ul class="pf-index-simple">'+(window.TIL_CAREER?.primaryDocuments()||[]).slice(0,3).map(d=>'<li>'+link(route('career',d.id),d.title)+'</li>').join('')+'</ul>');
const contact='jwh2077@gmail.com';
// The intro reuses the first paragraph of the career documents instead of new copy.
const docParagraph=(id,index)=>(window.TIL_CAREER_DOCUMENTS||[]).find(d=>d.id===id)?.markdown.split(/\n\n+/)[index]?.trim()||'';
function intro(){
  const title=docParagraph('resume',1),text=docParagraph('portfolio',1);
  if(!title&&!text)return '';
  return '<section class="folio-intro" aria-labelledby="folio-intro-title"><h1 id="folio-intro-title">'+esc(title||'게임 클라이언트 포트폴리오')+'</h1>'+(text?'<p>'+esc(text)+'</p>':'')+
    '<nav class="folio-intro-links" aria-label="주요 문서와 연락처">'+link(route('career','portfolio'),'포트폴리오 문서','pf-button')+link(route('career','resume'),'기술 이력서','pf-button-secondary')+
    '<a class="pf-button-secondary" href="https://github.com/jwh2077" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'+link('mailto:'+contact,'연락하기','pf-button-secondary')+'</nav></section>';
}
function portfolioHome(){
  const cover=project=>{
    const figure=project.featured&&project.work?.find(work=>work.figures?.length)?.figures[0];
    return figure?.still?{src:figure.still,alt:figure.caption}:project.cover;
  };
  const card=item=>{
    const project=projectFor(item);
    return '<a class="folio-card" href="'+route('project',project.id)+'">'+photo(cover(project))+
      '<div class="folio-copy"><h2>'+esc(item.title)+'</h2><p>'+esc(project.gameplay||project.summary)+'</p>'+
      '<p class="folio-role"><b>담당</b> '+esc(project.cardRole||item.role)+'</p></div></a>';
  };
  const feature=item=>{
    const project=projectFor(item);
    const video=project.media?.url?'<a class="pf-button-secondary" href="'+esc(project.media.url)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> '+esc(project.media.label||'플레이 영상')+' ↗</a>':'';
    return '<article class="folio-card folio-feature"><div class="folio-feature-media">'+photo(cover(project))+'</div>'+
      '<div class="folio-copy"><p class="folio-context">대표 프로젝트 · '+esc(project.period||item.period)+' · '+esc(project.team||item.kind)+'</p><h2><a href="'+route('project',project.id)+'">'+esc(item.title)+'</a></h2><p>'+esc(project.gameplay||project.summary)+'</p>'+
      '<p class="folio-role"><b>담당</b> '+esc(project.cardRole||item.role)+'</p><div class="folio-actions">'+link(route('project',project.id),'프로젝트 상세 →','pf-button')+video+'</div></div></article>';
  };
  const lead=projects.find(item=>projectFor(item)?.featured);
  const cards=(lead?feature(lead):'')+'<div class="folio-cards">'+projects.filter(item=>item!==lead).map(card).join('')+'</div>';
  const stories=projects.filter(item=>item.homeStory).map(item=>{
    const project=projectFor(item);
    const storyRecord=item.homeStory.record;
    const figure=storyRecord?project.work?.find(work=>work.ids?.includes(storyRecord))?.figures?.[0]:
      project.work?.flatMap(work=>work.figures||[])[0]||project.cover;
    const detail=item.merged?route('project',project.id):route('career',item.id);
    return '<article class="folio-story"><div><p class="folio-context">'+esc(item.title)+' · '+esc(item.period)+' · '+esc(item.engine)+'</p>'+
      '<h3>'+esc(item.homeStory.title)+'</h3><p>'+esc(item.homeStory.text)+'</p><nav aria-label="'+esc(item.title)+' 관련 자료">'+
      (storyRecord?link(route('record',storyRecord),'가드 이동 작업 기록 →'):link(detail,(item.homeStory.linkLabel||'기술 사례')+' →'))+(project.media?link(project.media.url,'팀 플레이 영상 ↗'):'')+'</nav></div>'+photo(figure)+'</article>';
  }).join('');
  const practice=cases.find(item=>item.id==='case-chatx');
  const personal=practice?'<section class="pf-index-section folio-practice" aria-labelledby="pf-practice"><h2 id="pf-practice">개인 실습</h2><article class="folio-story"><div><p class="folio-context">'+esc(practice.title)+' · '+esc(practice.period)+' · '+esc(practice.kind)+'</p><p>숫자 야구의 정답 판정은 서버의 GameMode에 두고, 이름과 시도 횟수는 PlayerState에 저장했습니다. 채팅은 서버가 각 플레이어의 Client RPC를 호출해 전달하도록 코드를 작성했습니다.</p><nav aria-label="'+esc(practice.title)+' 관련 자료">'+link(route('career',practice.id),practice.title+' 기술 사례 →')+'</nav></div></article></section>':'';
  const highlights='<section class="pf-index-section" aria-labelledby="pf-stories"><h2 id="pf-stories">구현 사례</h2>'+stories+'</section>';
  return '<div class="pf-site pf-index folio">'+intro()+'<section class="folio-projects" aria-labelledby="pf-projects"><div class="pf-index-heading"><h2 id="pf-projects">프로젝트</h2>'+link('#projects','전체 보기 →','pf-index-all')+'</div>'+cards+'</section>'+highlights+personal+docList()+footer()+'</div>';
}
function home(){
  if(theme!=='archive')return portfolioHome();
  return '<div class="pf-site pf-archive pf-history">'+masthead()+'<div class="pf-index-main">'+projectList()+recordList()+'</div><div class="pf-index-resources">'+docList()+libraryList()+algorithmList()+'</div>'+footer()+'</div>';
}
const footer=()=>'<footer class="pf-footer"><div><a class="pf-contact" href="mailto:'+contact+'">연락처 · '+contact+'</a></div><div class="pf-footer-notes"><p>화면 구성과 글 정리에 AI의 도움을 받았으며, 내용과 코드는 제 실제 학습·작업 기록을 바탕으로 했습니다.</p></div><div class="pf-footer-theme"></div></footer>';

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
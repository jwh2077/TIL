(() => {
'use strict';
const TIL=window.TIL,{esc,profile}=TIL;
const availableThemes=window.TIL_THEMES.list.map(item=>item.id);
const storageKey='til-portfolio-theme';
let theme=availableThemes[0];
try{
  const saved=window.localStorage.getItem(storageKey);
  if(availableThemes.includes(saved))theme=saved;
  else if(saved)window.localStorage.setItem(storageKey,theme);
}catch{ /* file:// or privacy settings may disable storage */ }
const cases=window.TIL_SHOWCASE?.cases||[];
const projectFor=item=>TIL.get('project:'+item.project)?.raw;
// Team projects that have a case, in the library's order: the main project first, then the newest.
const projects=TIL.projects({activity:'team'}).map(project=>cases.find(c=>c.project===project.id&&!c.part)).filter(Boolean);
const route=(kind,id)=>'#'+kind+'='+encodeURIComponent(id);
const featured=projects.find(p=>projectFor(p)?.featured)||projects[0];
const recent=TIL.records().slice(0,3);
const problems=TIL.algorithms().slice(0,2);
const references=['stl-foundation','unreal-multiplayer-basics','cpp-smart-pointers'].map(id=>TIL.get('note:'+id)).filter(note=>note&&!note.draft);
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
const recordList=()=>section('recent','최근 학습 기록','#list','<ul class="pf-index-entries">'+recent.map((r,i)=>'<li><a href="'+route('record',r.id)+'"><time datetime="'+esc(r.date)+'">'+esc(r.dateLabel)+'</time><strong>'+esc(r.title)+'</strong>'+(i===0&&r.summary?'<span>'+esc(r.summary)+'</span>':'')+'</a></li>').join('')+'</ul>');
const libraryList=()=>section('library','자료실','#library','<ul class="pf-index-simple">'+references.map(r=>'<li>'+link(route('material',r.id),r.title)+'</li>').join('')+'</ul>');
const algorithmList=()=>section('algorithms','알고리즘','#algorithms','<ul class="pf-index-simple">'+problems.map(r=>'<li><a href="'+route('algorithm',r.id)+'"><strong>'+esc(r.title)+'</strong><small>'+esc(r.date)+' · '+esc(r.status)+'</small></a></li>').join('')+'</ul>');
const docList=()=>section('documents','문서','#documents','<ul class="pf-index-simple">'+(window.TIL_CAREER?.primaryDocuments()||[]).slice(0,3).map(d=>'<li>'+link(route('career',d.id),d.title)+'</li>').join('')+'</ul>');
// The intro reuses the career documents instead of new copy: first paragraphs and the resume's skill table.
const careerDoc=id=>(window.TIL_CAREER_DOCUMENTS||[]).find(d=>d.id===id)?.markdown.replace(/\r\n/g,'\n')||'';
const docParagraph=(id,index)=>careerDoc(id).split(/\n\n+/)[index]?.trim()||'';
const resumeSkills=()=>{
  const part=careerDoc('resume').split(/\n## /).find(s=>s.startsWith('기술과 사용 경험'))||'';
  return part.split('\n').filter(l=>/^\|/.test(l)).slice(2).map(l=>l.replace(/^\||\|$/g,'').split('|').map(c=>c.trim())).filter(r=>r.length===2&&r[0]);
};
function intro(){
  const title=docParagraph('resume',1),text=docParagraph('portfolio',1),skills=resumeSkills();
  if(!title&&!text)return '';
  const wide=!window.matchMedia||window.matchMedia('(min-width: 761px)').matches;
  const skillList=skills.length?'<details class="folio-skills"'+(wide?' open':'')+'><summary><h2>기술과 사용 경험</h2><span class="folio-skills-count">'+skills.length+'개 분야</span></summary><dl>'+skills.map(([area,used])=>'<div><dt>'+esc(area)+'</dt><dd>'+esc(used)+'</dd></div>').join('')+'</dl></details>':'';
  return '<section class="folio-intro" aria-labelledby="folio-intro-title"><div class="folio-intro-text"><h1 id="folio-intro-title">'+esc(title||profile.title)+'</h1>'+(text?'<p>'+esc(text)+'</p>':'')+
    '<nav class="folio-intro-links" aria-label="주요 문서와 연락처">'+link(route('career','portfolio'),'포트폴리오 문서','pf-button')+link(route('career','resume'),'기술 이력서','pf-button-secondary')+
    '<a class="pf-button-secondary" href="'+esc(profile.github)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'+link('mailto:'+profile.email,'연락하기','pf-button-secondary')+'</nav></div>'+skillList+'</section>';
}
function portfolioHome(){
  // Each card reads role → problem → result in labelled rows; numbers appear only inside the result sentence.
  // A project without a measurement says what the work was instead.
  const facts=(item,project)=>{
    const story=item.homeStory;
    const rows=[['담당',esc(project.cardRole||item.role)]];
    if(story)rows.push(['해결한 문제',link(story.record?route('record',story.record):route('project',project.id),story.title)]);
    rows.push(item.measured?.summary?['확인한 결과',esc(item.measured.summary)]:['작업 내용',esc(item.summary)]);
    return '<dl class="folio-facts">'+rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
  };
  const card=item=>{
    const project=projectFor(item);
    return '<article class="folio-card'+(project.cover?.src?'':' folio-wide')+'">'+photo(project.cover)+
      '<div class="folio-copy"><p class="folio-context">'+esc(project.period||item.period)+' · '+esc(project.team||item.kind)+'</p><h2><a href="'+route('project',project.id)+'">'+esc(item.title)+'</a></h2><p>'+esc(project.gameplay||project.summary)+'</p>'+facts(item,project)+'</div></article>';
  };
  const feature=item=>{
    const project=projectFor(item);
    const video=project.media?.url?'<a class="pf-button-secondary" href="'+esc(project.media.url)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> '+esc(project.media.label||'플레이 영상')+' ↗</a>':'';
    return '<article class="folio-card folio-feature"><div class="folio-feature-media">'+photo(project.cover)+'</div>'+
      '<div class="folio-copy"><p class="folio-context">대표 프로젝트 · '+esc(project.period||item.period)+' · '+esc(project.team||item.kind)+'</p><h2><a href="'+route('project',project.id)+'">'+esc(item.title)+'</a></h2><p>'+esc(project.gameplay||project.summary)+'</p>'+
      facts(item,project)+'<div class="folio-actions">'+link(route('project',project.id),'프로젝트 상세 →','pf-button')+video+'</div></div></article>';
  };
  const lead=projects.find(item=>projectFor(item)?.featured);
  const cards=(lead?feature(lead):'')+'<div class="folio-cards">'+projects.filter(item=>item!==lead).map(card).join('')+'</div>';
  const practice=cases.find(item=>projectFor(item)?.activity==='personal');
  const personal=practice?'<section class="folio-panel folio-practice" aria-labelledby="pf-practice"><h2 id="pf-practice">개인 실습</h2><p class="folio-context">'+esc(practice.period)+' · '+esc(practice.kind)+'</p><h3>'+esc(practice.title)+'</h3><p>'+esc(practice.practiceText)+'</p>'+link(route('career',practice.id),'기술 사례 보기 →','folio-more')+'</section>':'';
  const docs=(window.TIL_CAREER?.primaryDocuments()||[]).slice(0,3);
  const documents='<section class="folio-panel folio-docs" aria-labelledby="pf-documents"><div class="pf-index-heading"><h2 id="pf-documents">문서</h2>'+link('#documents','전체 보기 →','pf-index-all')+'</div><ul>'+docs.map(d=>'<li><a href="'+route('career',d.id)+'"><strong>'+esc(d.title)+'</strong><span>'+esc(d.summary)+'</span></a></li>').join('')+'</ul></section>';
  return '<div class="pf-site pf-index folio">'+intro()+'<section class="folio-projects" aria-labelledby="pf-projects"><div class="pf-index-heading"><h2 id="pf-projects">프로젝트</h2>'+link('#projects','전체 보기 →','pf-index-all')+'</div>'+cards+'</section><div class="folio-bottom">'+personal+documents+'</div>'+footer()+'</div>';
}
function home(){
  if(theme!=='archive')return portfolioHome();
  return '<div class="pf-site pf-archive pf-history">'+masthead()+'<div class="pf-index-main">'+projectList()+recordList()+'</div><div class="pf-index-resources">'+docList()+libraryList()+algorithmList()+'</div>'+footer()+'</div>';
}
const footer=()=>'<footer class="pf-footer"><div><a class="pf-contact" href="mailto:'+profile.email+'">연락처 · '+profile.email+'</a></div><div class="pf-footer-notes"><p>'+esc(profile.notice)+'</p></div><div class="pf-footer-theme"></div></footer>';

function setTheme(next){
  if(!availableThemes.includes(next))return false;
  theme=next;
  document.body.dataset.portfolioTheme=next;
  window.TIL_PORTFOLIO.theme=next;
  try{window.localStorage.setItem(storageKey,next);}catch{/* storage unavailable */}
  return true;
}
window.TIL_PORTFOLIO={theme,availableThemes,home,setTheme,detail:id=>window.TIL_SHOWCASE.detail(id)};
})();
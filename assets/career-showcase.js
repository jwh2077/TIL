(() => {
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  // Case text: data/showcase.js.
  const cases=(window.TIL_SHOWCASE_DATA||[]).slice().sort((a,b)=>a.index.localeCompare(b.index));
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
  const workBody=w=>paragraph(w.text)+(w.details||[]).map(d=>(d.title?'<h3>'+esc(d.title)+'</h3>':'')+paragraph(d.text)).join('')+(w.note?paragraph(w.note):'');
  function caseWork(item,project){
    if(!project?.work?.length)return workSection('서버 규칙과 메시지 전달',paragraph(item.challenge)+paragraph(item.approach)+item.steps.map(([title,description])=>'<h3>'+esc(title)+'</h3>'+paragraph(description)).join(''),[],[item.record]);
    return project.work.map(w=>workSection(w.title,workBody(w),w.figures,w.ids)).join('');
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
  window.TIL_SHOWCASE={detail,workFigures,has:id=>cases.some(c=>c.id===id),cases:cases.map(({id,merged,index,title,kind,status,period,engine,role,lead,summary,tags,projectName,record,homeStory,practiceText,observation,outcome,caution,evidence,measurement,measured})=>({id,merged:Boolean(merged),index,title,kind,status,period,engine,role,lead,summary,tags,projectName,record,homeStory,practiceText,observation,outcome,caution,evidence,measurement,measured}))};
})();

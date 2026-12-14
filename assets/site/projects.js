/* Project list, project detail, team project detail and reflection pages. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,projects,featured,projectRecords,recordURL,links,section,mediaLink,relatedRecords,caseFor}=kit;
  const sitePages=$('#sitePages');
  function projectCover(p){
    return p.cover ? '<img class="project-cover" src="'+esc(p.cover.src)+'" alt="'+esc(p.cover.alt)+'" width="960" height="540">' : '';
  }
  function projectList(){
    const isTeam=p=>p.activity==='team'||Boolean(p.team);
    const entries=projects.map(p=>{
      const rows=projectRecords(p),dates=rows.map(r=>r.date).filter(Boolean).sort(),ends=rows.map(r=>r.date_end||r.date).filter(Boolean).sort();
      return {p,count:rows.length,from:dates[0],to:p.period_end||ends.at(-1)};
    }).sort((a,b)=>(b.to||'').localeCompare(a.to||'')||a.p.title.localeCompare(b.p.title,'ko'));
    const team=entries.filter(x=>isTeam(x.p)&&x.p!==featured);
    const personal=entries.filter(x=>!isTeam(x.p));
    const detailLink=p=>'#project='+encodeURIComponent(p.id);
    const media=p=>p.cover?'<div class="project-index-image">'+projectCover(p)+'</div>':'';
    const row=({p,count},representative=false)=>{
      const item=caseFor(p);
      const title='<h3><a href="'+detailLink(p)+'">'+esc(p.title)+'</a></h3>';
      const info='<div class="project-index-info">'+(representative?'<p class="project-index-label">대표 프로젝트</p>':'')+title+
        '<p class="project-index-meta">'+[p.period,p.team,p.technology].filter(Boolean).map(esc).join(' · ')+'</p>'+
        (p.role_summary?'<p class="project-index-role">담당 · '+esc(p.role_summary)+'</p>':'')+
        '<p class="project-index-description">'+esc(p.summary)+'</p>'+
        '<div class="project-index-actions"><a href="'+detailLink(p)+'">프로젝트 상세 →</a>'+
        (item&&!item.merged?'<a href="#career='+esc(item.id)+'">기술 사례 →</a>':'')+
        mediaLink(p.media)+'<span class="caption">'+count+'개 작업 기록</span></div></div>';
      return '<article class="project-index-row'+(representative?' project-index-feature':'')+(p.cover?' has-cover':'')+'">'+media(p)+info+'</article>';
    };
    const featuredEntry=entries.find(x=>x.p===featured&&isTeam(x.p));
    const teamRows=(featuredEntry?row(featuredEntry,true):'')+team.map(x=>row(x)).join('');
    const personalRows=personal.map(({p,count})=>'<li><a href="'+detailLink(p)+'"><strong>'+esc(p.title)+'</strong><span>'+esc(p.period||'날짜 미확인')+' · '+count+'개 기록</span><span aria-hidden="true">→</span></a></li>').join('');
    return '<header class="project-index-header"><h1>프로젝트</h1><p class="intro">팀 프로젝트에서 맡은 기능과 결과물, 개인 실습 기록을 함께 정리했습니다.</p></header>'+
      '<section class="project-index-team" aria-labelledby="team-projects-title"><h2 id="team-projects-title">팀 프로젝트</h2>'+teamRows+'</section>'+
      '<section class="project-index-personal" aria-labelledby="personal-projects-title"><h2 id="personal-projects-title">개인 프로젝트 · 실습</h2><ul>'+personalRows+'</ul></section>';
  }
  function projectWork(items = []){
    if(!items.length)return '';
    const figures=work=>window.TIL_SHOWCASE.workFigures(work.figures);
    const description=work=>`<p>${esc(work.text)}</p>${work.note?`<p class="caption">덧붙임<br>${esc(work.note)}</p>`:''}`;
    const journals=work=>`<div class="related-list">${relatedRecords(work.ids)}</div>`;
    if(!items.every(work=>work.topic)){
      return section('project-work','작업 과정',items.map((work,i)=>`<div class="work-block" id="project-work-${i}"><h3>${esc(work.title)}</h3>${description(work)}${figures(work)}${journals(work)}</div>`).join(''));
    }
    const topics=[...new Set(items.map(work=>work.topic))];
    return section('project-work','작업 과정',topics.map(topic=>{
      const group=items.filter(work=>work.topic===topic);
      const preview=window.TIL_SHOWCASE.workFigures(group.flatMap(work=>work.figures||[]));
      const rows=group.map(work=>`<details class="work-entry"><summary>${esc(work.title)}</summary><div class="work-entry-body">${description(work)}${journals(work)}</div></details>`).join('');
      return `<div class="work-topic"><div class="work-topic-intro"><h3>${esc(topic)}</h3>${preview}</div><div class="work-topic-entries">${rows}</div></div>`;
    }).join(''));
  }

  function projectHistory(p){
    const count=projectRecords(p).length;
    return section('project-history','전체 작업 기록','<details class="project-journal"><summary>작업 기록 '+count+'개 보기</summary><div id="projectFilterSlot"></div><div id="projectRows"></div></details>');
  }
  function teamProjectPage(p){
    const story=caseFor(p);
    const facts=[['기간',p.period],['팀',p.team],['기술',p.technology],['담당',p.role_summary]].filter(([,v])=>v);
    const media=mediaLink(p.media);
    const play=media?'<a class="team-hero-play" href="'+esc(p.media.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(p.media.label||'플레이 영상 보기')+' (새 창)"><span aria-hidden="true">▶</span></a>':'';
    const hero=p.cover?'<figure class="team-hero"><div class="team-hero-frame"><img src="'+esc(p.cover.src)+'" alt="'+esc(p.cover.alt)+'" width="960" height="540">'+play+'</div><figcaption>'+esc(p.cover.alt)+'</figcaption></figure>':'';
    const intro='<nav class="team-detail-toolbar"><a class="source" href="#projects">← 프로젝트 목록</a><button type="button" class="career-print">PDF로 저장 · 인쇄</button></nav><header class="project-intro team-detail-intro"><p class="team-detail-kind">팀 프로젝트'+(p.featured?' · 대표 프로젝트':'')+'</p><h1>'+esc(p.title)+'</h1><p class="intro">'+esc(p.summary)+'</p>'+(story?.lead?'<p class="team-detail-lead">'+esc(story.lead)+'</p>':'')+'<dl class="team-detail-facts">'+facts.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+(media?'<div class="team-detail-actions">'+media+'</div>':'')+'</header>'+hero;
    const roles=section('project-role','내가 맡은 부분','<ul class="team-detail-roles">'+p.roles.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul>');
    const m=story?.measured;
    const measured=m?'<div class="team-measure"><h3>측정으로 확인한 결과</h3><p class="team-measure-summary">'+esc(m.summary)+'</p><div class="team-measure-wrap"><table><caption>'+esc(m.caption)+'</caption><thead><tr>'+m.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+m.rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+esc(c)+'</td>':'<th scope="row">'+esc(c)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div></div>':'';
    const outcome=story?.outcome?section('project-outcome','핵심 결과','<div class="team-outcome">'+measured+'<div class="team-outcome-main"><h3>작업 결과</h3><p>'+esc(story.outcome)+'</p></div>'+(story.caution?'<div class="team-outcome-limit"><h3>확인 범위와 남은 문제</h3><ul>'+story.caution.split(/(?<=\.)\s+/).filter(Boolean).map(line=>'<li>'+esc(line)+'</li>').join('')+'</ul></div>':'')+'</div>'+(story.evidence?'<p class="caption team-outcome-source">근거 · '+esc(story.evidence)+(story.record?' · <a href="'+recordURL(story.record)+'">원본 작업 기록 →</a>':'')+(story.measurement?' · <a href="#career='+encodeURIComponent(story.measurement.doc)+'">'+esc(story.measurement.label)+' →</a>':'')+'</p>':'')):'';
    const refs=(story&&!story.merged?'<a class="source" href="#career='+encodeURIComponent(story.id)+'">기술 사례 →</a>':'')+(p.links?.length?links(p.links):'');
    const result=section('project-result','결과물','<p>'+esc(p.result)+'</p>'+(refs?'<div class="team-detail-links">'+refs+'</div>':'')+(p.result_note?'<p class="caption">'+esc(p.result_note)+'</p>':'')+(p.period_note?'<p class="caption">'+esc(p.period_note)+'</p>':''));
    const topics=[...new Set(p.work.map(w=>w.topic))];
    const details=w=>(w.details||[]).map(d=>(d.title?'<h4>'+esc(d.title)+'</h4>':'')+'<p>'+esc(d.text)+'</p>').join('');
    const scenes=p.work.flatMap((w,i)=>(w.figures||[]).map(f=>({f,i,title:w.title}))).slice(0,4);
    const sceneStrip=scenes.length>1?'<div class="team-scenes" style="--scenes:'+scenes.length+'" aria-label="장면으로 보기">'+scenes.map(({f,i,title})=>'<button type="button" class="team-scene" data-open-work="project-work-'+i+'"><img loading="lazy" src="'+esc(f.still||f.src)+'" alt=""><span>'+esc(f.caption||title)+'</span></button>').join('')+'</div>':'';
    const work=section('project-work','작업 과정',sceneStrip+'<div class="team-work-tools"><button type="button" class="team-work-toggle" aria-pressed="false">모두 펼치기</button></div>'+topics.map((topic,groupIndex)=>{
      const group=p.work.filter(w=>w.topic===topic);
      return '<div class="team-work-group"><h3 class="team-work-heading" id="team-work-topic-'+groupIndex+'">'+esc(topic)+'</h3><div class="team-work-entries">'+group.map(w=>{
        const index=p.work.indexOf(w);
        const figures=window.TIL_SHOWCASE.workFigures(w.figures);
        const recordsMarkup=relatedRecords(w.ids);
        const relatedMaterials=kit.materials().filter(m=>m.publication!=='draft'&&(m.related_ids||[]).some(id=>w.ids.includes(id))).map(m=>'<a class="related-button" href="#material='+encodeURIComponent(m.id)+'">'+esc(m.title)+' →</a>').join('');
        return '<details class="work-entry team-work-entry" id="project-work-'+index+'"><summary>'+esc(w.title)+'</summary><div class="work-entry-body"><p>'+esc(w.text)+'</p>'+details(w)+figures+(w.note?'<p class="caption">덧붙임<br>'+esc(w.note)+'</p>':'')+(recordsMarkup?'<div class="team-work-records"><h4>관련 작업 기록</h4><div class="related-list">'+recordsMarkup+'</div></div>':'')+(relatedMaterials?'<div class="team-work-records"><h4>관련 자료실</h4><div class="related-list">'+relatedMaterials+'</div></div>':'')+'</div></details>';
      }).join('')+'</div></div>';
    }).join(''));
    const review=p.reflection?section('project-reflection','프로젝트 돌아보기','<p>'+esc(p.reflection.summary)+'</p><a class="source" href="#reflection='+esc(p.id)+'">돌아보기 읽기 →</a>'):'';
    const history=projectHistory(p);
    return '<div class="team-detail">'+intro+'<div id="projectTocSlot"></div>'+roles+outcome+result+work+review+history+'</div>';
  }
  function projectPage(p){
    if(p.activity==='team'&&p.roles?.length&&p.work?.length)return teamProjectPage(p);
    const title=`<a class="source" href="#projects">← 프로젝트 목록</a><header class="project-intro"><div class="eyebrow">${p.archive?(p.activity==='team'?'팀 프로젝트':'개인 프로젝트·실습'):'팀 프로젝트'}</div><h1>${esc(p.title)}</h1><p class="intro">${esc(p.summary)}</p>${mediaLink(p.media)}<div class="project-facts">${[p.team,p.technology,p.role_summary&&'담당 · '+p.role_summary,p.period].filter(Boolean).map(v=>`<span>${esc(v)}</span>`).join('')}</div></header>`;
    const shortcuts=p.highlights?.length?`<nav class="project-shortcuts" aria-label="대표 작업">${p.highlights.map(h=>`<button type="button" data-scroll="project-work-${h.work}"><strong>${esc(h.label)} <span aria-hidden="true">↓</span></strong><span>${esc(h.summary)}</span></button>`).join('')}</nav>`:'';
    const parts=p.parts?.length?section('project-parts','영상과 연결된 작업 기록',`<div class="project-parts">${p.parts.map(part=>`<div class="project-part"><h3>${esc(part.title)}</h3>${mediaLink({url:part.video})}<div class="related-list">${relatedRecords(part.ids)}</div></div>`).join('')}</div>`):'';
    const history=projectHistory(p);
    const work=projectWork(p.work);
    const projectLinks=p.links?.length?`<div class="material-links">${links(p.links)}</div>`:'';
    const captions=[p.result_note,p.period_note].filter(Boolean).map(note=>`<p class="caption">${esc(note)}</p>`).join('');
    const roles=p.roles?.length?section('project-role','내가 맡은 부분',`<ul>${p.roles.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`):'';
    const result=p.result?section('project-result','결과물',`<p>${esc(p.result)}</p>`+projectLinks+captions):projectLinks+captions;
    const review=p.reflection?section('project-reflection','프로젝트 돌아보기',`<p>${esc(p.reflection.summary)}</p><a class="button" href="#reflection=${p.id}">돌아보기 읽기 →</a>`):'';
    return title+roles+result+shortcuts+(work?'<div id="projectTocSlot"></div>':'')+work+review+parts+history;
  }
  function reflection(p){const r=p.reflection;return `<a class="source" href="#project=${p.id}">← ${esc(p.title)} 상세로</a><header><div class="eyebrow">프로젝트 돌아보기</div><h1>${esc(r.title)}</h1><p class="intro">${esc(r.summary)}</p></header>${r.sections.map((s,i)=>section('reflection-'+i,s.title,`<p>${esc(s.text)}</p>`)).join('')}<section class="project-section"><h2>덧붙임과 참고 자료</h2><p class="caption">${esc(r.notice)}</p><ul>${r.sources.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><div class="material-links">${links(p.links||[])}${r.record?`<a class="source" href="${recordURL(r.record)}">원본 회고 일지 →</a>`:''}</div></section>`;}
  const syncWorkToggle=detail=>{const toggle=detail?.querySelector('.team-work-toggle');if(!toggle)return;const open=[...detail.querySelectorAll('.team-work-entry')].every(d=>d.open);toggle.setAttribute('aria-pressed',String(open));toggle.textContent=open?'모두 접기':'모두 펼치기';};
  sitePages.addEventListener('click',e=>{const scene=e.target.closest('[data-open-work]');if(!scene)return;const entry=document.getElementById(scene.dataset.openWork);if(!entry)return;entry.open=true;syncWorkToggle(entry.closest('.team-detail'));entry.scrollIntoView({behavior:'smooth',block:'start'});entry.querySelector('summary')?.focus({preventScroll:true});});
  sitePages.addEventListener('click',e=>{const toggle=e.target.closest('.team-work-toggle');if(!toggle)return;const detail=toggle.closest('.team-detail'),open=toggle.getAttribute('aria-pressed')!=='true';detail.querySelectorAll('.team-work-entry').forEach(d=>d.open=open);syncWorkToggle(detail);});
  sitePages.addEventListener('toggle',e=>{if(e.target.matches?.('.team-work-entry'))syncWorkToggle(e.target.closest('.team-detail'));},true);
  sitePages.addEventListener('click',e=>{const b=e.target.closest('[data-scroll]');if(!b)return;const target=document.getElementById(b.dataset.scroll);if(target?.matches('details'))target.open=true;target?.setAttribute('tabindex','-1');target?.scrollIntoView();target?.focus({preventScroll:true});});
  kit.pages={projectList,projectPage,reflection};
})();

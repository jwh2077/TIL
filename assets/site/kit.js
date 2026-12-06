/* Shared helpers and derived project data for the site modules in assets/site/. */
(() => {
  'use strict';
  const $=s=>document.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const records=window.TIL_INDEX.records, curated=window.TIL_PROJECTS;
  const recordURL=id=>'#record='+encodeURIComponent(id);
  const projectNames=p=>p.record_projects||[p.record_project];
  const projectRecords=p=>records.filter(r=>projectNames(p).includes(r.project));
  const groups=[...new Set(records.filter(r=>['team','personal'].includes(r.activity)&&r.project).map(r=>r.project))];
  const projects=[...curated.map(p=>{if(!p.archive||p.period)return p;const rows=projectRecords(p),dates=rows.map(r=>r.date).filter(Boolean).sort(),ends=rows.map(r=>r.date_end||r.date).filter(Boolean).sort();return {...p,period:dates[0]+'–'+ends.at(-1),period_note:'남아 있는 기록의 범위이며 프로젝트의 정확한 시작·종료일은 아닙니다.'};}),...groups.filter(name=>!curated.some(p=>projectNames(p).includes(name))).map((name,i)=>{
    const rows=records.filter(r=>r.project===name), dates=rows.filter(r=>r.date).map(r=>r.date).sort(), ends=rows.filter(r=>r.date).map(r=>r.date_end||r.date).sort();
    return {id:'archive-'+Array.from(name).map(c=>c.codePointAt(0).toString(16)).join('-'),record_project:name,title:name,summary:'기존 작업 기록을 모았습니다.',period:dates[0]+'–'+ends.at(-1),period_note:'남아 있는 기록의 범위이며 프로젝트의 정확한 시작·종료일은 아닙니다.',tags:[],archive:true,activity:rows[0].activity};
  })];
  const featured=projects.find(p=>p.featured)||projects[0];
  const route=()=>{const hash=location.hash.slice(1);if(!hash||hash==='home'||hash==='top')return {type:'home'};if(hash==='career')return {type:'documents'};const at=hash.indexOf('=');return at<0?{type:hash}:{type:hash.slice(0,at),id:decodeURIComponent(hash.slice(at+1))};};
  const links=refs=>refs.map(r=>`<a class="source" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a>`).join('');
  const row=r=>`<a class="study-row" href="${recordURL(r.id)}"><small>${esc(r.date_label||r.date||'날짜 미확인')}</small><div><h3>${esc(r.title)}</h3><p>${esc(r.project||'개인 공부')}</p></div><span aria-hidden="true">→</span></a>`;
  const section=(id,title,body)=>`<section id="${id}" class="project-section"><h2>${esc(title)}</h2>${body}</section>`;
  // Only explicitly configured public videos are shown. Local originals stay private.
  const mediaLink=media=>media?.url&&/^https:\/\/(youtu\.be\/|www\.youtube\.com\/watch\?v=)/.test(media.url)?`<a class="project-video" href="${esc(media.url)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> ${esc(media.label||'플레이 영상 보기')} ↗</a>`:'';
  const relatedRecords=ids=>ids.map(id=>records.find(r=>r.id===id)).filter(Boolean).map(r=>`<a class="related-button" href="${recordURL(r.id)}">${esc(r.title)} →</a>`).join('');
  const caseFor=p=>window.TIL_SHOWCASE?.cases.find(c=>c.projectName===p.title);
  // The library and algorithm indexes load on demand, so read them at call time.
  const materials=()=>window.TIL_LIBRARY_INDEX||[];
  const algorithms=()=>window.TIL_ALGORITHMS||[];
  const views=()=>({record:window.TIL_RECORD_VIEW,material:window.TIL_MATERIAL_VIEW,algorithm:window.TIL_ALGORITHM_VIEW});
  window.TIL_SITE_KIT={$,esc,records,projects,featured,recordURL,projectNames,projectRecords,route,links,row,section,mediaLink,relatedRecords,caseFor,materials,algorithms,views,
    page:$('main'),
    // Mutable state shared by the filter bar and the router.
    state:{currentKind:'',projectFilter:{query:'',tags:[],from:'',to:'',sort:'asc'},lastProject:''}};
})();

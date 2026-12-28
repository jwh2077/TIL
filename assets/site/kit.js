/* Shared helpers and derived project data for the site modules in assets/site/. */
(() => {
  'use strict';
  const TIL=window.TIL,{esc}=TIL, $=s=>document.querySelector(s);
  const records=window.TIL_INDEX.records;
  const recordURL=id=>'#record='+encodeURIComponent(id);
  const projectRecords=p=>TIL.records({project:p.id}).map(item=>item.raw);
  // A name that only the records know has no entry in data/projects.js, so its card stands in for one.
  const projects=TIL.projects().map(item=>item.raw?.period?item.raw:{id:item.id,title:item.title,summary:item.summary,activity:item.activity,tags:[],archive:true,...item.raw,period:item.dateLabel,period_note:'남아 있는 기록의 범위이며 프로젝트의 정확한 시작·종료일은 아닙니다.'});
  const featured=projects.find(p=>p.featured)||projects[0];
  const route=()=>{const hash=location.hash.slice(1);if(!hash||hash==='home'||hash==='top')return {type:'home'};if(hash==='career')return {type:'documents'};const at=hash.indexOf('=');return at<0?{type:hash}:{type:hash.slice(0,at),id:decodeURIComponent(hash.slice(at+1))};};
  const links=refs=>refs.map(r=>`<a class="source" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a>`).join('');
  const row=r=>`<a class="study-row" href="${recordURL(r.id)}"><small>${esc(r.date_label||r.date||'날짜 미확인')}</small><div><h3>${esc(r.title)}</h3><p>${esc(r.project||'개인 공부')}</p></div><span aria-hidden="true">→</span></a>`;
  const section=(id,title,body)=>`<section id="${id}" class="project-section"><h2>${esc(title)}</h2>${body}</section>`;
  // Only explicitly configured public videos are shown. Local originals stay private.
  const mediaLink=media=>media?.url&&/^https:\/\/(youtu\.be\/|www\.youtube\.com\/watch\?v=)/.test(media.url)?`<a class="project-video" href="${esc(media.url)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> ${esc(media.label||'플레이 영상 보기')} ↗</a>`:'';
  const relatedRecords=ids=>ids.map(id=>records.find(r=>r.id===id)).filter(Boolean).map(r=>`<a class="related-button" href="${recordURL(r.id)}">${esc(r.title)} →</a>`).join('');
  const caseFor=p=>window.TIL_SHOWCASE?.cases.find(c=>c.project===p.id&&!c.part);
  // The full note and problem lists load on demand, so read them at call time.
  const materials=()=>window.TIL_LIBRARY_INDEX||[];
  const algorithms=()=>window.TIL_ALGORITHMS||[];
  const views=()=>({record:window.TIL_RECORD_VIEW,material:window.TIL_MATERIAL_VIEW,algorithm:window.TIL_ALGORITHM_VIEW});
  window.TIL_SITE_KIT={$,esc,records,projects,featured,recordURL,projectRecords,route,links,row,section,mediaLink,relatedRecords,caseFor,materials,algorithms,views,
    page:$('main'),
    // Mutable state shared by the filter bar and the router.
    state:{currentKind:'',projectFilter:{query:'',tags:[],from:'',to:'',sort:'asc'},lastProject:''}};
})();

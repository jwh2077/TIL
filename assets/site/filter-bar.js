/* Search, tag, date and extra-condition bar shared by the list pages and the project history. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,records,projects,projectRecords,row}=kit,S=kit.state;
  const dateBox=$('.date-range'), dateParking=$('aside');
  const defaultPublication=()=>kit.views().material?.defaultPublication||'reference';
  function filterState(){return S.currentKind==='project'?S.projectFilter:kit.views()[S.currentKind]?.state;}
  function filterRows(){return S.currentKind==='project'?projectRecords(projects.find(p=>p.id===S.lastProject)):kit.views()[S.currentKind].records;}
  function apply(patch){
    const state=filterState();Object.assign(state,patch);
    if(S.currentKind==='project'){
      const shown=filterRows().filter(r=>window.TIL_FILTERS.matches(r,state,'record')).sort((a,b)=>window.TIL_FILTERS.compare(a,b,state.sort));
      $('#projectRows').innerHTML=`<p class="count" role="status">${shown.length}개 기록</p>`+(shown.map(row).join('')||'<p class="empty">조건에 맞는 기록이 없습니다.</p>');
    }else {
      if(S.currentKind==='record'){$('#dateKind').value=state.dateKind;$('#sort').value=state.sort||'desc';}
      kit.views()[S.currentKind].update(patch);
    }
    selectionSummary();
  }
  function selectionSummary(){const state=filterState();if(!state)return;
    const from=state.from,to=state.to;
    if($('#siteResultCount'))$('#siteResultCount').textContent=S.currentKind==='record'?`${kit.views().record.visible().length}개 기록`:'';$('#filterDateSummary')?.replaceChildren(document.createTextNode(from||to?'날짜: 선택됨':'날짜: 전체'));
    $('#filterTagSummary').textContent=state.tags?.length?`태그: ${state.tags.length}개`:'태그: 전체';
    const chosen=[];if(from||to)chosen.push({key:'dates',label:`${from||'처음부터'} ~ ${to||'마지막까지'}`});for(const t of state.tags||[])chosen.push({key:'tag',value:t,label:S.currentKind==='algorithm'?window.TIL_FILTERS.algorithmTagLabel(t):t});
    for(const key of ['category','project','activity','topic','sub','dateKind','group','status'])if(state[key]&&state[key]!=='all')chosen.push({key,label:$('#filterHost [data-field="'+key+'"]')?.selectedOptions?.[0]?.textContent||state[key]});
    if(S.currentKind==='material' && state.publication!==defaultPublication())chosen.push({key:'publication',label:$('#filterHost [data-field="publication"]').selectedOptions[0].textContent});
    if(state.fields?.length)chosen.push({key:'fields',label:state.fields.map(t=>window.TIL_FILTERS.labels[t]||t).join(' · ')});
    $('#activeFilters').innerHTML=chosen.map(c=>`<button type="button" data-clear="${c.key}" data-value="${esc(c.value||'')}" aria-label="${esc(c.label)} 조건 해제">${esc(c.label)} ×</button>`).join('')+(chosen.length?'<button type="button" data-clear="all">조건 초기화</button>':'');
    $('#filterError').textContent=from&&to&&from>to?'시작일을 종료일보다 앞선 날짜로 골라주세요.':'';
  }
  function filters(kind,parent){
    if(dateBox.parentElement!==dateParking)dateParking.append(dateBox);
    $('#filterHost')?.remove();S.currentKind=kind;const s=filterState(), rows=filterRows();
    if(kind==='algorithm')s.tags=[...new Set((s.tags||[]).map(window.TIL_FILTERS.normalizeAlgorithmTag))];
    const select=(key,label,entries)=>`<label>${label}<select data-field="${key}">${entries.map(([value,text])=>`<option value="${esc(value)}" ${s[key]===value?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
    let extra='';
    if(kind==='record')extra=select('project','프로젝트',[['all','전체 프로젝트'],...[...new Set(records.map(r=>r.project).filter(Boolean))].map(p=>[p,p])])+select('activity','활동 구분',[['all','전체 활동'],['study','기초 학습'],['personal','개인 프로젝트'],['team','팀 프로젝트']])+select('topic','학습 주제',[['all','전체 주제'],...[...Object.entries(window.TIL_FILTERS.labels),['project','프로젝트·협업']].filter(([k])=>records.some(r=>r.primary_topic===k))])+select('sub','세부 분류',[['all','전체 분류'],...Object.values(kit.views().record.subdivisions).flat().map(([id,label])=>[id,label])])+select('dateKind','날짜 구분',[['all','전체 기록'],['project-period','기간으로 묶은 기록']]);
    if(kind==='material')extra=select('publication','글 상태',[['reference','정리 자료만'],['all','초안 포함'],['draft','초안만']]);
    if(kind==='algorithm')extra=select('status','풀이 상태',[['all','전체 상태'],...[...new Set(kit.algorithms().map(r=>r.status))].map(v=>[v,v])]);
    const date=kind==='material'?'':`<details class="filter-option"><summary id="filterDateSummary">날짜: 전체</summary><div class="filter-popover" id="dateSlot">${kind==='record'?'':`<label>시작일<input type="date" data-field="from" value="${esc(s.from||'')}"></label><label>종료일<input type="date" data-field="to" value="${esc(s.to||'')}"></label><p class="caption">기록 날짜 기준으로 찾습니다. 날짜 미확인 기록은 기간 선택 시 제외됩니다.</p>`}</div></details>`;
    const scopedRows=rows.filter(r=>!s.category||s.category==='all'||window.TIL_FILTERS.categoriesOf(r,kind==='project'?'record':kind).includes(s.category));
    const categoryOptions=Object.entries(window.TIL_FILTERS.categories).filter(([key])=>rows.some(r=>window.TIL_FILTERS.categoriesOf(r,kind==='project'?'record':kind).includes(key)));
    const categorySelect=kind!=='material'&&categoryOptions.length>1?`<select data-field="category" aria-label="큰 주제"><option value="all">모든 주제</option>${categoryOptions.map(([key,label])=>`<option value="${key}" ${s.category===key?'selected':''}>${label}</option>`).join('')}</select>`:'';
    const tagSet=[...new Set([...(s.tags||[]),...scopedRows.flatMap(r=>window.TIL_FILTERS.tags(r,kind==='project'?'record':kind))])].sort((a,b)=>a.localeCompare(b,'ko'));
    const tagLabel=t=>kind==='algorithm'?window.TIL_FILTERS.algorithmTagLabel(t):t;
    const tagOption=t=>`<label data-tag-label="${esc(tagLabel(t))}"><input type="checkbox" data-tag="${esc(t)}" ${s.tags?.includes(t)?'checked':''}> ${esc(tagLabel(t))}</label>`;
    const tagMarkup=kind==='algorithm'?window.TIL_FILTERS.algorithmTagGroups(tagSet).map(g=>{
      const options=`<div class="tag-options">${g.tags.map(tagOption).join('')}</div>`;
      return g.expanded?`<section class="algorithm-tag-group"><h3>${g.title}</h3>${options}</section>`:`<details class="algorithm-tag-group" ${g.tags.some(t=>s.tags?.includes(t))?'open':''}><summary>${g.title} <span>${g.tags.length}</span></summary>${options}</details>`;
    }).join(''):`<div class="tag-options">${tagSet.map(tagOption).join('')}</div>`;
    parent.insertAdjacentHTML('beforeend',`<div id="filterHost"><div class="filter-bar"><label class="sr-only" for="siteQuery">${kind==='material'?'자료 본문·함수·개념 검색':'제목·주제 검색'}</label><input id="siteQuery" type="search" placeholder="${kind==='project'?'프로젝트 안에서 검색':kind==='material'?'본문·함수·개념 검색':'제목·주제 검색'}" value="${esc(s.query||'')}">${categorySelect}${date}<details class="filter-option"><summary id="filterTagSummary">태그: 전체</summary><div class="filter-popover ${kind==='algorithm'?'algorithm-tag-popover':''}"><label class="sr-only" for="tagQuery">태그 찾기</label><input id="tagQuery" type="search" placeholder="태그 찾기"><p class="caption">복수 선택 · 선택한 태그를 모두 포함</p>${tagMarkup}</div></details><select aria-label="정렬" data-field="sort">${kind==='material'?`<option value="topic" ${s.sort==='topic'?'selected':''}>제목순 · 검색 관련도순</option><option value="relevance" ${s.sort==='relevance'?'selected':''}>검색 관련도순</option>`:''}<option value="desc" ${(s.sort||'desc')==='desc'?'selected':''}>${kind==='material'?'제목 역순':'최신순'}</option><option value="asc" ${s.sort==='asc'?'selected':''}>${kind==='material'?'제목순':'과거순'}</option></select>${extra?`<details class="filter-option"><summary>추가 조건</summary><div class="filter-popover">${extra}</div></details>`:''}</div><div id="activeFilters" class="active-filters"></div><p id="filterError" role="status"></p><p id="siteResultCount" class="count" role="status"></p></div>`);
    if(kind==='record')$('#dateSlot').append(dateBox);
    const host=$('#filterHost');host.addEventListener('input',e=>{if(e.target.id==='siteQuery')apply({query:e.target.value});if(e.target.id==='tagQuery'){
      const q=e.target.value.trim().toLocaleLowerCase();
      host.querySelectorAll('[data-tag-label]').forEach(label=>label.hidden=!label.dataset.tagLabel.toLocaleLowerCase().includes(q));
      host.querySelectorAll('.algorithm-tag-group').forEach(group=>{group.hidden=![...group.querySelectorAll('[data-tag-label]')].some(label=>!label.hidden);if(group.tagName==='DETAILS')group.open=Boolean(q)||Boolean(group.querySelector('[data-tag]:checked'));});
    }});
    host.addEventListener('change',e=>{if(e.target.matches('[data-tag]'))apply({tags:[...host.querySelectorAll('[data-tag]:checked')].map(el=>el.dataset.tag)});if(e.target.dataset.field){const patch={[e.target.dataset.field]:e.target.value};if(e.target.dataset.field==='topic')patch.sub='all';if(e.target.dataset.field==='sub'&&e.target.value!=='all')patch.topic=Object.entries(kit.views().record.subdivisions).find(([,groups])=>groups.some(g=>g[0]===e.target.value))?.[0]||'all';apply(patch);for(const [key,value] of Object.entries(patch)){const el=host.querySelector(`[data-field="${key}"]`);if(el)el.value=value;}if(e.target.dataset.field==='publication'){const menu=e.target.closest('details');menu.open=false;menu.querySelector('summary').focus();}if(e.target.dataset.field==='category'){filters(kind,host.parentElement);return;}}selectionSummary();});
    host.addEventListener('click',e=>{const b=e.target.closest('[data-clear]');if(!b)return;const key=b.dataset.clear;const patch=key==='dates'?{from:'',to:''}:key==='tag'?{tags:s.tags.filter(t=>t!==b.dataset.value)}:key==='fields'?{fields:[]}:key==='all'?{from:'',to:'',tags:[],project:'all',activity:'all',topic:'all',sub:'all',dateKind:'all',publication:defaultPublication(),group:'all',status:'all',category:'all',fields:[]}:key==='publication'?{publication:defaultPublication()}:{[key]:'all'};apply(patch);const container=host.parentElement;filters(kind,container);});
    host.querySelectorAll('.filter-option').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)host.querySelectorAll('.filter-option').forEach(other=>{if(other!==d)other.open=false;});}));
    host.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=e.target.closest('details');if(d){d.open=false;d.querySelector('summary').focus();}}});
    selectionSummary();
  }
  $('#resetDates').addEventListener('click',()=>queueMicrotask(selectionSummary));
  document.addEventListener('click',e=>{document.querySelectorAll('.filter-option[open]').forEach(d=>{if(!d.contains(e.target))d.open=false;});});
  kit.filterBar={filters,apply,selectionSummary,
    // The record date picker lives in the sidebar while another page owns the filter bar.
    parkDates(){if(dateBox.parentElement!==dateParking)dateParking.append(dateBox);},
    dateBox};
})();

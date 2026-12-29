(() => {
  'use strict';
  const records = window.TIL_ALGORITHMS || [];
  const $ = selector => document.querySelector(selector);
  const TIL = window.TIL, { esc, load } = TIL;
  const itemOf = r => TIL.get('algorithm:' + r.id), topicName = r => TIL.topic(itemOf(r).topic).title;
  const state = {group:'all', status:'all', reviewOnly:false, query:'',tags:[],from:'',to:'',sort:'desc'};
  const dateLabel = r => r.date ? `풀이 기록: ${r.date}` : '풀이 날짜 미확인';
  const active = () => location.hash === '#algorithms' || location.hash.startsWith('#algorithm=');
  const link = r => `<a class="source" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">문제 원문 ↗</a>`;
  function results() {
    const q=state.query.trim().toLocaleLowerCase();
    return records.filter(r=>(!window.TIL_FILTERS||window.TIL_FILTERS.matches(r,state,'algorithm'))&&(!state.reviewOnly||!itemOf(r).passed)&&(state.group==='all'||itemOf(r).topic===state.group)&&(state.status==='all'||r.status===state.status)&&[r.date,r.title,r.summary,r.problem,r.search_text,...(r.tags||[]),...(window.TIL_FILTERS?window.TIL_FILTERS.tags(r,'algorithm').map(window.TIL_FILTERS.algorithmTagLabel):(r.tags||[])),topicName(r)].join(' ').toLocaleLowerCase().includes(q)).sort((a,b)=>window.TIL_FILTERS?window.TIL_FILTERS.compare(a,b,state.sort):0);
  }
  function cards() {
    const pending=records.filter(r=>!itemOf(r).passed).length;
    $('#algorithmReview').innerHTML=`<button type="button" data-review="all" aria-pressed="${!state.reviewOnly}">전체 ${records.length}</button><button type="button" data-review="pending" aria-pressed="${state.reviewOnly}">다시 풀 문제 ${pending}</button><span class="caption">오답·미완성 등 아직 통과하지 못한 문제</span>`;
    const shown=results();$('#algorithmCount').textContent=`${shown.length}개 문제`;
    $('#algorithmCards').innerHTML=shown.map(r=>`<article class="record"><button type="button" class="record-button" data-algorithm="${esc(r.id)}"><span class="record-date">${r.date?`<span class="sr-only">풀이 기록: </span>${esc(r.date)}`:esc(dateLabel(r))}</span><span class="record-description"><strong>${esc(r.title)}</strong><span class="record-excerpt">${esc(r.summary)}</span></span><span class="algorithm-marks"><span class="topic-badge">${esc(topicName(r))}</span><span>${esc(r.status)}</span></span></button><a class="source" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.title)} 문제 원문 (새 창)"><span class="algorithm-source-word">문제 </span>원문 ↗</a></article>`).join('')||'<p class="empty">조건에 맞는 문제가 없습니다.</p>';
  }
  function list() {
    $('#algorithmPage').innerHTML=`<header><div class="eyebrow">CODE KATA</div><h1>알고리즘</h1><p class="intro">제출한 코드와 막혔던 부분을 적었습니다. 못 끝낸 문제도 함께 남겨뒀습니다.</p><div class="stats"><span class="stat">풀이 <strong>${records.length}</strong>개</span></div></header><div id="algorithmReview" class="algorithm-review" role="group" aria-label="다시 풀 문제 모아보기"></div><p id="algorithmCount" class="count"></p><div id="algorithmCards"></div>`;
    cards();
  }
  window.TIL_ALGORITHM_VIEW={state,records,results,update(patch){Object.assign(state,patch);cards();}};
  let request=0;
  async function open(id) {
    const token=++request;
    window.TIL_SITE?.articleLoading();
    const meta=records.find(r=>r.id===id);if(!meta){$('#algorithmPage').innerHTML='<p class="empty">문제를 찾을 수 없습니다.</p><a class="related-button" href="#algorithms">문제 목록으로</a>';return;}
    $('#algorithmPage').innerHTML='<p role="status">풀이를 불러오는 중입니다.</p>';
    let r;
    try {
      r=(await load(meta.file)).find(row=>row.id===id);
      if(!r)throw new Error('문제 본문을 찾을 수 없습니다.');
    } catch(error) {
      if(token===request && active())$('#algorithmPage').innerHTML=`<p class="empty">${esc(error.message)}</p><button type="button" data-algorithm="${esc(id)}">다시 열기</button><a href="#algorithms">문제 목록으로</a>`;
      return;
    }
    if(token!==request || location.hash!=='#algorithm='+encodeURIComponent(id))return;
    const codeBlock = code => `<pre class="algorithm-code" tabindex="0" aria-label="풀이 코드 · 가로 스크롤 가능"><code>${window.TIL_CPP_HIGHLIGHT ? window.TIL_CPP_HIGHLIGHT(code) : esc(code)}</code></pre>`;
    const codeSections = [...(r.previous_solutions || []), {title:r.code_title,code:r.solution_code,result:r.code_result,submission_url:r.submission_url}].map((solution,i)=>[
      i===0?'code':`code-${i+1}`,solution.title,
      `${solution.result?`<p>${esc(solution.result)}</p>`:''}${solution.submission_url?`<p><a class="source" href="${esc(solution.submission_url)}" target="_blank" rel="noopener noreferrer">제출 내역 ↗</a></p>`:''}${codeBlock(solution.code)}`
    ]);
    const sections=[
      ['problem','문제',`<p>${esc(r.problem)}</p>`],
      ['story',r.question ? '풀이 과정' : '코드 설명',[r.question,r.attempt,r.turning].filter(Boolean).map(text=>`<p>${esc(text)}</p>`).join('')],
      ...codeSections,
      ['learned','메모',`<ul>${r.learned.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`]
    ];
    const submission=r.submission_url ? `<a class="source" href="${esc(r.submission_url)}" target="_blank" rel="noopener noreferrer">제출 내역 ↗</a>` : '';
    const evidence=r.verification?`<details class="library-notice"><summary>채점 결과·출처</summary><p>${esc(r.verification)}</p></details>`:'';
    $('#algorithmPage').innerHTML=`<a class="related-button" href="#algorithms">← 문제 목록으로</a><header><div class="record-meta">${esc(dateLabel(r))} · ${esc(topicName(r))} · ${esc(r.status)}</div><h1 id="algorithmTitle" style="font-size:clamp(1.7rem,4vw,2.8rem);line-height:1.3">${esc(r.title)}</h1><div class="material-links">${link(r)}${submission}</div></header>${sections.map(([id,title,body])=>`<section id="algorithm-${id}" class="material-section"><h2>${esc(title)}</h2>${body}</section>`).join('')}${evidence}<section class="related"><h3>비슷한 문제</h3><div class="related-list">${records.filter(x=>x.id!==id&&itemOf(x).topic===itemOf(r).topic).map(x=>`<a class="related-button" href="#algorithm=${encodeURIComponent(x.id)}">${esc(x.title)}</a>`).join('')}</div><p><a class="source" href="#library">정리 자료 →</a></p></section>`;
    window.TIL_SITE?.articleReady(); window.scrollTo({top:0});$('#algorithmTitle').setAttribute('tabindex','-1');$('#algorithmTitle').focus();
  }
  function route() {
    request++;
    const enabled=active();$('#algorithmPage').hidden=!enabled;
    if(!enabled)return;
    for(const selector of ['#listPage','#articlePage','#libraryPage','#subnav','#articleNav'])$(selector).hidden=true;
    if(location.hash.startsWith('#algorithm=')){try{open(decodeURIComponent(location.hash.slice(11)));}catch{location.hash='algorithms';}}else list();
  }
  $('#algorithmPage').addEventListener('click',e=>{const scope=e.target.closest('[data-review]');if(scope?.dataset.review){state.reviewOnly=scope.dataset.review==='pending';state.status='all';cards();return;}const item=e.target.closest('[data-algorithm]');if(item){const hash='#algorithm='+encodeURIComponent(item.dataset.algorithm);if(location.hash===hash)open(item.dataset.algorithm);else location.hash=hash;}});
  window.addEventListener('hashchange',route);route();
})();

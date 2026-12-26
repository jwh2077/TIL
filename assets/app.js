(() => {
  'use strict';
  const records = window.TIL_INDEX?.records || [];
  const topics = [
    ['all', '전체 기록', '수업 메모, 직접 만든 기능과 막혔던 부분을 모았습니다.'],
    ['cpp', 'C++ 기초', '변수와 조건문부터 직접 써본 C++ 코드입니다.'],
    ['unreal', 'Unreal · Blueprint', '엔진 사용부터 게임플레이와 Unreal C++ 구현까지 모았습니다.'],
    ['oop', '객체지향 · 게임 구조', '클래스를 만들고 기능을 어디에 나눌지 고민한 기록입니다.'],
    ['memory', '포인터 · 메모리', '주소와 참조, 배열, 메모리 할당을 다룬 메모입니다.'],
    ['stl', 'STL · 자료구조', '컨테이너와 자료 저장 방식을 선택하고 적용한 기록입니다.'],
    ['project', '프로젝트 · 협업', '기능 구현, Git과 팀 협업에서 배운 내용을 모았습니다.']
  ];
  const state = { topic: 'all', project: 'all', from: '', to: '', dateKind: 'all', sub: 'all', activity:'all', query:'', tags:[] };
  const subdivisions = {
    unreal: [['ai','AI · 행동 흐름',/AI|몬스터|순찰|시야|추적|Behavior|비헤이비어/i], ['combat','전투 · 스탯',/공격|피해|사망|스탯|DataTable/i], ['parts','아이템 · 파츠',/파츠|아이템|Item|Part/i], ['engine','엔진 · 게임플레이',/.*/]],
    cpp: [['flow','문법 · 제어 흐름',/조건|반복|변수|연산|입출력/], ['function','함수 · 문제 풀이',/함수|문제|알고리즘/], ['practice','기초 실습',/.*/]],
    oop: [['class','클래스 · 객체 관계',/클래스|상속|다형|객체/], ['design','설계 · 책임 분리',/.*/]],
    memory: [['pointer','포인터 · 참조',/포인터|참조/], ['storage','배열 · 메모리 관리',/.*/]],
    stl: [['container','컨테이너 활용',/vector|map|STL|컨테이너/i], ['structure','자료구조 · 알고리즘',/.*/]],
    project: [['shop','상점 · 아이템',/상점|판매|구매|아이템/], ['collaboration','Git · 협업',/Git|협업|회고|팀/i], ['implementation','구현 · 구조 개선',/.*/]]
  };
  const subOf = r => (subdivisions[r.primary_topic] || []).find(s => s[2].test([r.title, ...(r.tags || [])].join(' ')))?.[0];
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const name = id => topics.find(t => t[0] === id)?.[1] || '기타';
  const page = $('#articlePage');
  const activities={study:'기초 학습',personal:'개인 프로젝트',team:'팀 프로젝트'};
  const projects=[...new Set(records.map(r=>r.project).filter(Boolean))].sort((a,b)=>{
    const start=p=>records.filter(r=>r.project===p&&r.date).map(r=>r.date).sort()[0]||'9999';
    return start(a).localeCompare(start(b))||a.localeCompare(b);
  });
  const cache = new Map();
  const availableDates = [...new Set(records.filter(r => r.date).flatMap(r => {
    const days = [], end = r.date_end || r.date;
    for (let day = r.date; day <= end;) {
      days.push(day);
      const next = new Date(day + 'T00:00:00Z'); next.setUTCDate(next.getUTCDate() + 1);
      day = next.toISOString().slice(0, 10);
    }
    return days;
  }))].sort();
  let request = 0;
  function matchesDate(r) {
    if (state.dateKind !== 'all' && r.month !== state.dateKind) return false;
    if (!state.from && !state.to) return true;
    if (!r.date) return false;
    return (!state.from || (r.date_end || r.date) >= state.from) && (!state.to || r.date <= state.to);
  }
  function visible() {
    if (state.from && state.to && state.from > state.to) return [];
    return records.filter(r => (!window.TIL_FILTERS || window.TIL_FILTERS.matches(r,state,'record')) && (state.activity==='all'||r.activity===state.activity) && (state.topic === 'all' || r.primary_topic === state.topic) &&
      (state.project === 'all' || r.project === state.project) && matchesDate(r) && (state.sub === 'all' || subOf(r) === state.sub))
      .sort((a, b) => !a.date && b.date ? 1 : a.date && !b.date ? -1 :
        ($('#sort').value === 'asc' ? 1 : -1) * String(a.date || '').localeCompare(String(b.date || '')) || a.id.localeCompare(b.id));
  }
  function controls() {
    $('#tabs').innerHTML = topics.map(([id, label]) => `<button class="tab" type="button" data-topic="${id}" role="tab" aria-selected="${state.topic === id}">${label}<span class="tab-count">${records.filter(r => id === 'all' || r.primary_topic === id).length}</span></button>`).join('');
    $('#activities').innerHTML=[['all','전체 활동'],...Object.entries(activities)].map(([id,label])=>`<button class="project" type="button" data-activity="${id}" aria-pressed="${state.activity===id}">${label}</button>`).join('');
    $('#projects').innerHTML = ['all', ...projects.filter(p=>state.activity==='all'||records.some(r=>r.project===p&&r.activity===state.activity))].map(p => `<button class="project" type="button" data-project="${esc(p)}" aria-pressed="${state.project === p}">${esc(p === 'all' ? '모든 프로젝트 · 시작순' : p)}</button>`).join('');
  }
  function render() {
    controls();
    sidebar();
    const topic = topics.find(t => t[0] === state.topic);
    $('#topicTitle').textContent = topic[1]; $('#topicDescription').textContent = topic[2];
    const shown = visible(); $('#count').textContent = `${shown.length}개 기록`;
    const months=new Map();
    for(const r of shown){const key=r.month==='project-period'?'기간으로 묶은 기록':r.date?r.date.slice(0,7):'날짜 미확인';if(!months.has(key))months.set(key,[]);months.get(key).push(r);}
    $('#records').innerHTML = [...months].map(([month,rows])=>`<section class="record-month"><h3>${esc(/^\d{4}-\d{2}$/.test(month)?month.slice(0,4)+'년 '+Number(month.slice(5))+'월':month)} <small>${rows.length}개 기록</small></h3><div class="record-month-entries">${rows.map(r=>`<article class="record"><button class="record-button" type="button" data-record-id="${esc(r.id)}"><span class="record-date">${esc(r.date_label)}</span><span class="record-description"><span class="record-meta">${esc(r.project||name(r.primary_topic))}</span><strong>${esc(r.title)}</strong>${r.summary?`<span class="record-excerpt">${esc(r.summary)}</span>`:''}</span><span class="record-arrow" aria-hidden="true">→</span></button></article>`).join('')}</div></section>`).join('') || '<div class="empty">선택한 조건에 맞는 기록이 없습니다.</div>';

  }
  window.TIL_RECORD_VIEW = { state, records, visible, subdivisions, update(patch) { Object.assign(state, patch); dateOptions(); dateChange(); }, render };
  function load(file) {
    if (!/^data\/(?:\d{4}\/\d{2}|undated|project-period)\/[\w-]+\.js$/.test(file)) return Promise.reject(new Error('잘못된 기록 경로'));
    if (window.TIL_FILES?.[file]) return Promise.resolve(window.TIL_FILES[file]);
    if (!cache.has(file)) cache.set(file, new Promise((resolve, reject) => {
      const script = document.createElement('script'); script.src = file;
      const fail = () => { cache.delete(file); script.remove(); reject(new Error('기록 파일을 열 수 없습니다.')); };
      script.onload = () => window.TIL_FILES?.[file] ? resolve(window.TIL_FILES[file]) : fail();
      script.onerror = fail; document.head.append(script);
    }));
    return cache.get(file);
  }
  const list = (label, values) => Array.isArray(values) && values.length ? `<section class="section"><h3>${label}</h3><ul>${values.map(v => `<li>${esc(v)}</li>`).join('')}</ul></section>` : '';
  // 본문의 `코드`와 **굵은 글씨**. 코드 안의 별표는 그대로 둔다.
  const inline = text => esc(text).replace(/`([^`\n]+)`|\*\*(?=\S)([^*\n]+)\*\*/g, (_, code, bold) =>
    code ? `<code>${code}</code>` : `<strong>${bold.replace(/`([^`]+)`/g, '<code>$1</code>')}</strong>`);
  function noteBody(r) {
    const paragraphs = [r.study_content, r.learning_process].filter(Boolean).flatMap(value => value.split(/\n\s*\n/));
    return `<section class="note-body">${paragraphs.map(value => {
      const heading = value.trim().match(/^(###?)\s+([^\n]+)$/);
      const tag = heading?.[1] === '###' ? 'h4' : 'h3';
      return heading ? `<${tag}>${inline(heading[2])}</${tag}>` : `<p>${inline(value)}</p>`;
    }).join('')}</section>`;
  }
  function gallery(images) {
    if (!Array.isArray(images) || !images.length) return '';
    const items = images.map(item => {
      try {
        let src = item.url;
        if (!/^assets\/images\/[a-z0-9/_-]+\.(?:png|jpe?g|webp|gif)$/i.test(src)) {
          const url = new URL(src);
          if (url.protocol !== 'https:' || url.hostname !== 'velog.velcdn.com') return '';
          src = url.href;
        }
        return `<figure class="til-shot"><a href="${esc(src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(src)}" alt="${esc(item.alt || item.caption || '작업 화면')}" loading="lazy"></a>${item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ''}</figure>`;
      } catch { return ''; }
    }).join('');
    return items ? `<section class="section"><h3>작업 화면</h3><div class="til-gallery">${items}</div></section>` : '';
  }
  function referenceLinks(sources) {
    const groups = { internal: [], external: [] }, seen = new Set();
    for (const ref of sources) {
      if (!ref.url) continue;
      const target = window.TIL_LINKS.resolve(ref.url);
      if (!target || seen.has(target.href)) continue;
      seen.add(target.href);
      const label = esc(ref.label || ref.title || '참고 기록');
      groups[target.internal ? 'internal' : 'external'].push(target.internal
        ? `<a class="related-button" href="${esc(target.href)}">${label}</a>`
        : `<a class="source" href="${esc(target.href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`);
    }
    return (groups.internal.length ? `<section class="related"><h3>관련 문서</h3><div class="related-list">${groups.internal.join('')}</div></section>` : '')
      + (groups.external.length ? `<section class="related"><h3>외부 링크와 출처</h3><div class="related-list">${groups.external.join('')}</div></section>` : '');
  }
  const button = (r, label) => r ? `<button class="related-button" type="button" data-record-id="${esc(r.id)}">${esc(label || r.title)}</button>` : '';
  function navigate(id) {
    const hash = '#record=' + encodeURIComponent(id);
    if (location.hash === hash) open(id); else location.hash = hash;
  }
  function sidebar(meta) {
    const topic = meta?.primary_topic || state.topic;
    $('#subnav').hidden = topic === 'all';
    const selected = meta ? subOf(meta) : state.sub;
    const groups = (subdivisions[topic] || []).filter(s => records.some(r => r.primary_topic === topic && subOf(r) === s[0]));
    $('#subtopics').innerHTML = [['all','주제 전체'], ...groups].map(([id,label]) => `<button type="button" class="project" data-sub="${id}" data-parent="${topic}" aria-pressed="${selected === id}">${label}</button>`).join('');
    if (!meta) return;
    $('#articleNav').hidden = false;
    $('#sections').innerHTML = '';
    $('#nearby').innerHTML = records.filter(r => r.primary_topic === topic && subOf(r) === selected).map(r => `<button type="button" class="project" data-record-id="${esc(r.id)}" ${r.id === meta.id ? 'aria-current="page"' : ''}>${esc(r.title)}</button>`).join('');
  }
  function buildSections() {
    const sections = [...$('#detailContent').querySelectorAll('.core,.section,.extra,.related')].filter(s => !s.closest('.extra-body'));
    $('#sections').innerHTML = sections.map((s,i) => {
      s.id = 'article-section-' + i;
      return `<button type="button" class="project" data-section="${s.id}">${esc(s.querySelector('h3,summary')?.textContent || '참고 자료')}</button>`;
    }).join('');
  }
  async function open(id) {
    const meta = records.find(r => r.id === id); if (!meta) return;
    const token = ++request;
    window.TIL_SITE?.articleLoading();
    $('#detailContent').innerHTML = `<div class="detail-top"><h2 id="detailTitle">기록을 여는 중…</h2></div>`;
    $('#listPage').hidden = true; page.hidden = false; sidebar(meta);
    
    try {
      // Related library notes come from the library index, which loads on demand (assets/loader.js).
      const [rows] = await Promise.all([load(meta.file), window.TIL_LOAD?.need(['library']).catch(() => {})]);
      const r = rows.find(x => x.id === id);
      if (!r) throw new Error('기록을 찾을 수 없습니다.');
      if (token !== request || page.hidden) return;
      let sequence = visible(); if (!sequence.some(x => x.id === id)) sequence = records;
      sequence = sequence.filter(x => x.date).sort((a,b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
      const at = sequence.findIndex(x => x.id === id);
      const adjacent = (record, direction, label) => record ? `<button type="button" class="related-button record-${direction}" data-record-id="${esc(record.id)}"><span>${label}</span><strong>${esc(record.title)}</strong><small>${esc(record.date_label || record.date)}</small></button>` : '';
      const previous = at > 0 ? sequence[at-1] : null;
      const next = at >= 0 ? sequence[at+1] : null;
      const navigation = previous || next ? `<nav class="record-navigation" aria-label="앞뒤 기록">${adjacent(previous, 'previous', '← 이전 기록')}${adjacent(next, 'next', '다음 기록 →')}</nav>` : '';
      const related = records.filter(x => x.id !== id && x.primary_topic === meta.primary_topic)
        .sort((a,b) => Math.abs(Date.parse(a.date) - Date.parse(meta.date)) - Math.abs(Date.parse(b.date) - Date.parse(meta.date))).slice(0,3);
      const materials = (window.TIL_LIBRARY_INDEX || [])
        .filter(material => material.publication !== 'draft' && (material.related_ids || []).includes(id))
        .map(material => ({label: material.title, url: '#material=' + material.id}));
      const sources = [{label: '프로젝트 저장소', url: r.repository}, ...window.TIL_LINKS.references(r), ...materials];
      const sourceLinks = referenceLinks(sources);
      const hasNotes = (r.questions || []).length || (r.mistakes_or_difficulties || []).length;
      $('#detailContent').innerHTML = `<div class="detail-top"><div><div class="record-meta">${esc(meta.date_label)} · ${esc(name(meta.primary_topic))}</div><h2 id="detailTitle" class="detail-title">${esc(r.title)}</h2></div></div><p class="detail-label">${esc(r.project || '개인 공부')}</p>${noteBody(r)}${gallery(r.images)}${hasNotes ? `<details class="extra"><summary>막힌 부분과 남은 질문</summary><div class="extra-body">${list('궁금했던 것', r.questions)}${list('남은 부분', r.mistakes_or_difficulties)}</div></details>` : ''}${r.notice ? `<p class="article-notice">덧붙임<br>${esc(r.notice)}</p>` : ''}${sourceLinks}<section class="related"><h3>비슷한 내용</h3><div class="related-list">${related.map(x => button(x)).join('')}</div></section>${navigation}`;
      buildSections(); window.TIL_SITE?.articleReady(); window.scrollTo({ top: 0 }); $('#detailTitle').setAttribute('tabindex', '-1'); $('#detailTitle').focus();
    } catch (error) {
      if (token !== request || page.hidden) return;
      $('#detailContent').innerHTML = `<div class="detail-top"><h2 id="detailTitle">기록을 열지 못했습니다</h2></div><p>${esc(error.message)}</p>${button(meta, '다시 열기')}`;
    }
  }
  for (const [selector, key] of [['#tabs','topic'], ['#projects','project'],['#activities','activity']]) {
    $(selector).addEventListener('click', e => { const b = e.target.closest(`[data-${key}]`); if (b) { state[key] = b.dataset[key]; if (key === 'topic') state.sub = 'all'; if(key==='activity')state.project='all'; if (!document.body?.classList.contains('journal-home')) location.hash = 'list'; fromHash(); } });
  }
  function dateChange() {
    state.from = $('#dateFrom').value;
    state.to = $('#dateTo').value;
    state.dateKind = $('#dateKind').value;
    const invalid = state.from && state.to && state.from > state.to;
    $('#dateMessage').textContent = invalid ? '시작일을 종료일보다 앞선 날짜로 골라주세요.' : state.from || state.to ? `선택한 기간: ${state.from || '처음부터'} ~ ${state.to || '마지막까지'}. 이 기간과 겹치는 글과 기간 메모를 보여줍니다.` : '전체 기간을 보고 있습니다. 기간 메모의 날짜는 정확한 작성일이 아닌 배치 기준입니다.';
    $('#dateFrom').setAttribute('aria-invalid', String(Boolean(invalid)));
    $('#dateTo').setAttribute('aria-invalid', String(Boolean(invalid)));
    dateOptions();
    render();
  }
  function dateOptions() {
    for (const [selector, value, placeholder, blocked] of [
      ['#dateFrom', state.from, '처음부터', day => state.to && day > state.to],
      ['#dateTo', state.to, '마지막까지', day => state.from && day < state.from]
    ]) {
      const year = value.slice(0, 4), month = value.slice(5, 7);
      const years = [...new Set(availableDates.map(day => day.slice(0, 4)))];
      const months = [...new Set(availableDates.filter(day => day.startsWith(year + '-')).map(day => day.slice(5, 7)))];
      $(selector + 'Year').innerHTML = `<option value="">${placeholder}</option>` + years.map(y => `<option value="${y}">${y}년</option>`).join('');
      $(selector + 'Year').value = year;
      $(selector + 'Month').innerHTML = '<option value="">월</option>' + months.map(m => `<option value="${m}">${Number(m)}월</option>`).join('');
      $(selector + 'Month').value = month;
      $(selector + 'Month').disabled = !year;
      $(selector).innerHTML = '<option value="">일</option>' + availableDates.filter(day => day.startsWith(`${year}-${month}-`)).map(day => `<option value="${day}" ${blocked(day) ? 'disabled' : ''}>${Number(day.slice(8))}일</option>`).join('');
      $(selector).value = value;
      $(selector).disabled = !month;
    }
  }
  for (const [selector, key] of [['#dateFrom', 'from'], ['#dateTo', 'to']]) {
    for (const part of ['Year', 'Month']) $(selector + part).addEventListener('change', () => {
      const year = $(selector + 'Year').value;
      const month = part === 'Month' ? $(selector + 'Month').value : '';
      const candidates = year ? availableDates.filter(day => day.startsWith(year + (month ? '-' + month : '-'))) : [];
      state[key] = (key === 'from' ? candidates[0] : candidates.at(-1)) || '';
      dateOptions(); dateChange();
    });
  }
  for (const selector of ['#dateFrom', '#dateTo', '#dateKind']) $(selector).addEventListener('change', dateChange);
  $('#resetDates').addEventListener('click', () => {
    $('#dateFrom').value = ''; $('#dateTo').value = ''; $('#dateKind').value = 'all'; dateChange();
  });
  $('#subtopics').addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (b) { state.topic = b.dataset.parent; state.sub = b.dataset.sub; if (!document.body?.classList.contains('journal-home')) location.hash = 'list'; fromHash(); } });
  $('#nearby').addEventListener('click', e => { const b = e.target.closest('[data-record-id]'); if (b) navigate(b.dataset.recordId); });
  $('#sections').addEventListener('click', e => { const b = e.target.closest('[data-section]'); if (b) document.getElementById(b.dataset.section)?.scrollIntoView({ behavior: 'smooth' }); });
  $('#sort').addEventListener('change', render);
  $('#records').addEventListener('click', e => { const b = e.target.closest('[data-record-id]'); if (b) navigate(b.dataset.recordId); });
  $('#detailContent').addEventListener('click', e => { const b = e.target.closest('[data-record-id]'); if (b) navigate(b.dataset.recordId); });
  $('#backToList').addEventListener('click', () => { location.hash = 'list'; });
  function shortRecord(value) {
    const moved = { '20261214-final-barrage-design': '20261214-final-wave-limits-boss-phase' }; // 합친 기록의 예전 주소
    if (moved[value]) return moved[value];
    const m = /^(\d{4})-?(\d{2})-?(\d{2})(?:-(\d{1,2}))?$/.exec(value);
    if (!m) return null;
    const day = records.filter(r => r.date === m[1] + '-' + m[2] + '-' + m[3]);
    return day[(Number(m[4]) || 1) - 1]?.id || null;
  }
  function fromHash() {
    if (location.hash === '#library' || location.hash.startsWith('#material=') || location.hash === '#algorithms' || location.hash.startsWith('#algorithm=')) {
      ++request; page.hidden = true; $('#listPage').hidden = true;
      $('#articleNav').hidden = true; $('#subnav').hidden = true; return;
    }
    if (location.hash.startsWith('#record=')) {
      try { const id = decodeURIComponent(location.hash.slice(8)); if (records.some(r => r.id === id)) { open(id); return; } } catch {}
      // 짧은 주소: #record=20261214 또는 2026-12-14는 그날 첫 기록, 뒤에 -2·-3을 붙이면 그날 두 번째·세 번째 기록(목록 순서)으로 연결한다.
      const short = shortRecord(location.hash.slice(8));
      if (short) { history.replaceState(null, '', '#record=' + encodeURIComponent(short)); window.TIL_SHELL?.sync(); open(short); return; }
      // 없는 글은 주소도 목록으로 맞춰 다른 화면 모듈과 같은 상태를 사용한다.
      history.replaceState(null, '', '#list');
      window.TIL_SHELL?.sync(); // replaceState fires no hashchange, so refresh the sidebar for the new address.
    }
    ++request; page.hidden = true; $('#listPage').hidden = false; $('#articleNav').hidden = true; render();
  }
  window.addEventListener('hashchange', fromHash);
  $('#total').textContent = records.length; $('#topicTotal').textContent = topics.length - 1;
  dateOptions();
  $('#dateCoverage').textContent = `기록이 있는 기간 ${availableDates[0] || '—'} ~ ${availableDates.at(-1) || '—'} · 기록과 겹치는 날짜만 고를 수 있습니다.`;
  $('#dateMessage').textContent = '전체 기간을 보고 있습니다. 기간 메모의 날짜는 정확한 작성일이 아닌 배치 기준입니다.';
  if (window.matchMedia) {
    const compact = window.matchMedia('(max-width:850px)');
    const resize = () => { $('#sidebarFilters').open = !compact.matches; };
    resize(); compact.addEventListener('change', resize);
    window.addEventListener('hashchange', () => {
      if (compact.matches && /^(#record=|#material=|#algorithm=)/.test(location.hash)) $('#sidebarFilters').open = false;
    });
  }
  render(); fromHash();
})();

/* Unreal Editor style home (theme "editor" in assets/themes.js).
   The selected folder, search and item live in history.state; the address stays #home. */
(() => {
  'use strict';
  const TIL = window.TIL, { esc, profile } = TIL;
  const dot = date => date.replaceAll('-', '.');
  const small = () => matchMedia('(max-width:760px)').matches;

  /* ---------- Folders: one per kind, and under it the shelves of that kind ---------- */
  const COLORS = { project: '#dd9a35', record: '#4ea86c', note: '#b574c6', algorithm: '#5a93dd', document: '#b9b9b9' };
  const SHELVES = { record: 'project', note: 'field', algorithm: 'topic' };
  const items = TIL.items(), folders = [['all', '전체']], places = new Map();
  for (const { id: kind, title } of TIL.kinds) {
    folders.push([kind, title]);
    for (const shelf of SHELVES[kind] ? TIL.shelf({ by: SHELVES[kind], kind }) : []) {
      const id = kind + '/' + (shelf.id || 'etc');
      folders.push([id, shelf.title]);
      for (const i of shelf.items) places.set(i, { id, title: shelf.title });
    }
  }
  const itemOf = key => items.find(i => i.key === key);
  const topicOf = i => TIL.topic(i.topic).title;
  const placeOf = i => places.get(i) || { id: i.kind, title: topicOf(i) };
  const recordsOf = project => TIL.records({ project: project.id });
  const folderName = id => folders.find(f => f[0] === id)[1];
  const inFolder = (i, id) => id === 'all' || id === i.kind || id === placeOf(i).id;

  const bodyMarkup = sections => sections.map(({ id, title, html }) => (title ? '<h3' + (id ? ' id="' + esc(id) + '"' : '') + '>' + esc(title) + '</h3>' : '') + html).join('');

  /* ---------- Screen ---------- */
  const SHELL = '<div class="ed"><header><h1>' + esc(profile.title) + '</h1><p>' + esc(profile.headline) + '</p><nav aria-label="바로가기"><a href="#career=resume">이력서</a><a href="' + esc(profile.github) + '" target="_blank" rel="noopener noreferrer">GitHub</a><a href="mailto:' + esc(profile.email) + '">이메일</a></nav></header>' +
    '<div id="tabs" role="group" aria-label="열린 자료"></div>' +
    '<div id="app"><button type="button" id="back">← 콘텐츠 브라우저로</button>' +
    '<section id="view" aria-label="내용"><div class="tool" id="tool"></div><div id="stage"></div><div id="doc" tabindex="0"></div></section>' +
    '<div id="split" role="separator" aria-orientation="horizontal" aria-label="콘텐츠 브라우저 높이" tabindex="0"></div>' +
    '<section id="cb" aria-label="콘텐츠 브라우저"><div class="bar"><select id="pick" aria-label="폴더 선택"></select><div class="path" id="path"></div><input id="q" type="search" autocomplete="off" aria-label="전체 자료 검색" placeholder="전체 자료 검색"><div class="dw"><button type="button" id="cbig" aria-pressed="false">크게 보기</button><button type="button" id="cbx" aria-label="콘텐츠 드로어 닫기" title="아래 콘텐츠 드로어 버튼으로 다시 엽니다">× 닫기</button></div></div><nav id="tree" aria-label="폴더"></nav><div id="list"></div></section>' +
    '<aside id="side"><section class="pan" aria-label="아웃라이너"><h2 class="cap">아웃라이너</h2><div id="out"></div><div class="cnt" id="cnt"></div></section><section class="pan" aria-label="디테일"><h2 class="cap">디테일</h2><div id="det"></div></section></aside></div>' +
    '<footer><button type="button" id="drawer" aria-expanded="true">콘텐츠 드로어</button><span id="stat" role="status"></span><span class="note">' + esc(profile.notice) + '</span><span class="keys"><span><kbd>Enter</kbd>열기</span><span><kbd>F</kbd>크게</span><span><kbd>/</kbd>검색</span></span><slot name="theme"></slot></footer></div>';
  const FLOOR = '<span class="floor"></span>';
  const AXIS = '<svg class="axis" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-width="2.5"><path d="M20 32V8" stroke="#4b8dff"/><path d="M20 32l23 7" stroke="#ff5548"/><path d="M20 32L5 42" stroke="#7ed14b"/><g font-family="Segoe UI" font-size="11" font-weight="700" stroke="none"><text x="23" y="11" fill="#7fb0ff">Z</text><text x="43" y="48" fill="#ff8a80">X</text><text x="0" y="51" fill="#a6e37d">Y</text></g></svg>';
  const MAX_TABS = 5;

  let root = null, ed = null;
  let pins = [];
  let folder = 'project', selected = null, query = '', open = false; // open: the item page on phones
  let beforeSearch = 'project', sortBy = '', ascending = false, view = 'view', dragged = false;
  let hits = items, rows = [];

  const $ = id => root.getElementById(id), one = s => root.querySelector(s), all = s => [...root.querySelectorAll(s)];
  const has = name => ed.classList.contains(name);
  const pressed = () => one('#list [aria-pressed=true]');
  const videoId = url => url?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];

  /* Content browser */
  function filter() {
    hits = query ? TIL.search(query) : items;
    rows = hits.filter(i => inFolder(i, folder));
    if (!sortBy) return;
    const value = { title: i => i.shortTitle, group: i => folder === 'all' ? folderName(i.kind) : placeOf(i).title, date: i => i.date || '0' }[sortBy];
    rows.sort((a, b) => value(a).localeCompare(value(b), 'ko') * (ascending ? 1 : -1));
  }
  const itemAttrs = i => ' data-item="' + esc(i.key) + '" aria-pressed="' + (selected === i.key) + '" style="--c:' + COLORS[i.kind] + '"';
  const tile = i => '<button type="button" class="tile"' + itemAttrs(i) + '>' +
    (i.image ? '<img class="pic" src="' + esc(i.image.src) + '" alt="">' : '<span class="pic">' + FLOOR + '</span>') +
    '<span class="tile-text"><b>' + esc(i.title) + '</b><small>' + (i.activity === 'team' ? '팀 ' : '개인 ') + dot(i.date.slice(2, 7)) + '</small></span></button>';
  function row(i, previous) {
    const heading = folder.startsWith('note') && !sortBy && !query && i.topic !== previous?.topic ? '<h2 class="grp">' + esc(topicOf(i)) + '</h2>' : '';
    const status = i.kind === 'algorithm' && !i.passed ? ' <em>' + esc(i.status) + '</em>' : '';
    return heading + '<button type="button" class="row"' + itemAttrs(i) + '><b>' + esc(i.shortTitle) + status + '</b><span>' +
      esc(folder === 'all' ? folderName(i.kind) : placeOf(i).title) + '</span>' + (i.date && i.kind !== 'project' ? '<time>' + dot(i.date).slice(2) + '</time>' : '<span></span>') + '</button>';
  }
  function table() {
    const columns = [['title', '이름'], ['group', folder === 'all' ? '종류' : folder.startsWith('record') ? '프로젝트' : '분류'], ['date', '날짜']];
    return '<div class="' + (/^(note|document)/.test(folder) ? 'no-date' : '') + '"><div class="head">' +
      columns.map(([id, title]) => '<button type="button" data-sort="' + id + '">' + title + (sortBy === id ? (ascending ? ' ▲' : ' ▼') : '') + '</button>').join('') + '</div>' +
      rows.map((i, n) => row(i, rows[n - 1])).join('') + '</div>';
  }
  function drawBrowser() {
    filter();
    const count = id => hits.filter(i => inFolder(i, id)).length, [kind, sub] = folder.split('/');
    $('tree').innerHTML = folders.filter(([id]) => !id.includes('/') || id.split('/')[0] === kind).map(([id, title]) => {
      const nested = id.includes('/'), n = count(id);
      return '<button type="button" class="' + (nested ? 'sub' : '') + (n ? '' : ' zero') + '" data-folder="' + esc(id) + '"' + (folder === id ? ' aria-current="true"' : '') + '>' + (nested ? '' : '<i class="fold"></i>') + esc(title) + '<span>' + n + '</span></button>';
    }).join('');
    $('pick').innerHTML = folders.map(([id, title]) => '<option value="' + esc(id) + '"' + (folder === id ? ' selected' : '') + '>' + (id.includes('/') ? '\u00a0\u00a0\u00a0' : '') + esc(title) + ' ' + count(id) + '</option>').join('');
    const crumb = (id, title) => '<button type="button" data-folder="' + id + '">' + esc(title) + '</button> › ';
    $('path').innerHTML = (folder === 'all' ? '' : crumb('all', '전체') + (sub ? crumb(kind, folderName(kind)) : '')) + '<b>' + esc(folderName(folder)) + '</b>' + (query ? '<span>에서 “' + esc(query) + '” 검색</span>' : '');
    $('list').innerHTML = !rows.length ? '<p class="none">“' + esc(query) + '”이 들어간 자료가 없습니다.' + (hits.length ? ' 전체에는 ' + hits.length + '개가 있습니다.' : '') + '</p>'
      : folder === 'project' ? '<div class="tiles">' + rows.map(tile).join('') + '</div>' : table();
    $('stat').textContent = rows.length + '개 항목' + (query ? ' 찾음' : '');
  }
  const mark = () => all('#list [data-item]').forEach(b => b.setAttribute('aria-pressed', b.dataset.item === selected));

  /* Tabs, viewport, outliner and details */
  function drawTabs() {
    const open = pins.map(itemOf).filter(Boolean), current = itemOf(selected);
    if (current && !pins.includes(current.key)) open.push(current);
    $('tabs').innerHTML = open.map(i => '<div class="tab' + (i === current ? ' on' : '') + '" style="--c:' + COLORS[i.kind] + '"><button type="button" data-go="' + esc(i.key) + '"' + (i === current ? ' aria-current="true"' : '') + ' title="' + esc(i.title) + '"><i class="dot"></i><span>' + esc(i.shortTitle) + '</span></button>' +
      (pins.includes(i.key) ? '<button type="button" class="x" data-close="' + esc(i.key) + '" aria-label="' + esc(i.shortTitle) + ' 탭 닫기">×</button>' : '') + '</div>').join('');
  }
  function pin(key) { if (!pins.includes(key)) pins.push(key); if (pins.length > MAX_TABS) pins.shift(); drawTabs(); }
  function showStill() {
    const image = itemOf(selected)?.image, stop = one('.stop');
    $('stage').className = '';
    $('stage').innerHTML = image ? '<img src="' + esc(image.src) + '" alt="' + esc(image.alt || '프로젝트 화면') + '">' : FLOOR + AXIS;
    if (stop) stop.disabled = true;
  }
  function play(url) {
    const id = videoId(url);
    if (!id) return false;
    // YouTube refuses embedded playback on file:// pages, so open the video itself there.
    if (location.protocol === 'file:') { window.open(url, '_blank', 'noopener'); return true; }
    enlargeBrowser(false); view = 'view'; drawPane();
    $('stage').className = 'playing';
    $('stage').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="플레이 영상" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    const stop = one('.stop');
    if (stop) stop.disabled = false;
    return true;
  }
  function drawPane() {
    const project = itemOf(selected)?.kind === 'project';
    $('stage').hidden = !project || view === 'work';
    $('doc').hidden = project && view !== 'work';
    all('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
  }
  const headings = () => all('#body h3');
  const scrollToHeading = n => headings()[n]?.scrollIntoView({ block: 'start' });
  function drawOutliner(i) {
    const project = i.kind === 'project', list = project ? recordsOf(i) : headings();
    const line = (attr, title, side) => '<button type="button" class="or" ' + attr + ' title="' + esc(title) + '"><span>' + esc(title) + '</span><span>' + side + '</span></button>';
    $('out').innerHTML = '<div class="oh"><span>항목 이름</span><span>' + (project ? '날짜' : '유형') + '</span></div>' +
      list.map((x, n) => project ? line('data-go="' + esc(x.key) + '"', x.shortTitle, dot(x.date).slice(2)) : line('data-heading="' + n + '"', x.textContent, '제목')).join('');
    $('out').scrollTop = 0;
    $('cnt').textContent = project ? '작업 기록 ' + list.length + '개' : list.length ? '제목 ' + list.length + '개' : '제목 없이 이어지는 글입니다';
  }
  function drawDetails(i, sections = []) {
    const category = (title, html) => html ? '<details open><summary>' + title + '</summary>' + html + '</details>' : '';
    const property = (name, html) => html ? '<dl class="pr"><dt>' + name + '</dt><dd>' + html + '</dd></dl>' : '';
    const link = (href, label) => '<a class="li" href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + '</a>';
    const tag = (attr, value, label) => '<button type="button" class="tag" data-' + attr + '="' + esc(value) + '">' + esc(label) + '</button>';
    const fullPage = '<a class="li" data-page href="' + esc(i.link) + '">전체 페이지로 열기</a>', place = placeOf(i);
    let html;
    if (i.kind === 'project') {
      html = category('프로젝트', property('이름', esc(i.title)) + property('기간', esc(i.dateLabel)) + property('팀', esc(i.team || (i.activity === 'personal' ? '개인 작업' : ''))) + property('기술', esc(i.technology || i.tags.join(', ')))) +
        category('맡은 일', i.role.split(/ [·/] /).filter(Boolean).map(t => '<p class="li">' + esc(t) + '</p>').join('')) + category('소개', '<p class="li">' + esc(i.intro) + '</p>') +
        category(i.parts.length ? '만든 것' : '해결한 문제와 작업', (i.parts.length || i.raw?.work?.length ? sections : []).map((part, n) => '<button type="button" class="li" data-work="' + n + '">' + esc(part.title) + '</button>').join('')) +
        category('링크', i.sources.map(l => link(l.url, l.label)).join('') + fullPage);
    } else {
      const project = i.project && itemOf('project:' + i.project);
      html = category(folderName(i.kind), property('날짜', esc(dot(i.dateLabel))) + property('프로젝트', project ? tag('go', project.key, project.title) : i.kind === 'record' && esc(place.title)) +
        property('분류', i.kind === 'record' ? '' : i.kind === 'document' ? esc(place.title) : tag('folder', place.id, place.title)) + property('주제', i.kind === 'note' && esc(topicOf(i))) +
        property('상태', esc(i.status)) + property('태그', i.tags.map(t => tag('query', t, t)).join(''))) +
        category('링크', (i.url ? link(i.url, '문제 보기') : '') + fullPage);
    }
    $('det').innerHTML = html; $('det').scrollTop = 0;
  }
  function drawItem() {
    const i = itemOf(selected);
    ed.classList.toggle('open', Boolean(i && open));
    drawTabs();
    if (!i) return;
    const project = i.kind === 'project';
    view = project && !i.image ? 'work' : 'view'; // without a picture the work text comes first
    $('tool').innerHTML = (project
      ? '<div class="seg" role="group" aria-label="보기"><button type="button" data-view="view">뷰포트</button><button type="button" data-view="work">작업 내용</button></div>' +
        (i.video ? '<div class="pie"><button type="button" class="go" data-play="' + esc(i.video) + '"><i aria-hidden="true">▶</i>플레이</button><button type="button" class="stop" data-stop disabled><i aria-hidden="true">■</i>정지</button></div>' : '')
      : '<span>' + folderName(i.kind) + '</span>') + '<button type="button" class="big" data-big>' + (has('wide') ? '원래 크기' : '크게 보기') + '</button>';
    $('doc').innerHTML = '<h2>' + esc(i.shortTitle) + '</h2><p class="sum">' + esc(i.intro || i.summary) + '</p><div class="body" id="body"></div>';
    $('doc').scrollTop = 0; $('app').scrollTop = 0;
    if (project) showStill(); else $('stage').innerHTML = '';
    drawPane(); drawDetails(i);
    const body = $('body');
    const put = html => { if (body.isConnected) { body.innerHTML = html; drawOutliner(i); } };
    put('<p>불러오는 중</p>');
    TIL.body(i).then(sections => { put(bodyMarkup(sections)); if (project && body.isConnected) drawDetails(i, sections); })
      .catch(() => put('<p role="alert">내용을 불러오지 못했습니다. 전체 페이지로 열어 주세요.</p>'));
  }

  /* Panel sizes */
  function enlargeView(on) {
    ed.classList.toggle('wide', on);
    const button = one('.big');
    if (button) button.textContent = has('wide') ? '원래 크기' : '크게 보기';
  }
  function enlargeBrowser(on) {
    const wide = ed.classList.toggle('cbig', on);
    $('cbig').textContent = wide ? '원래 크기' : '크게 보기';
    $('cbig').setAttribute('aria-pressed', wide);
    if (!wide) return;
    if (one('#stage iframe')) showStill(); // no sound from a hidden video
    pressed()?.scrollIntoView({ block: 'nearest' });
  }
  function toggleDrawer() {
    let closed = false;
    if (has('wide')) { enlargeView(false); ed.classList.remove('nocb'); }
    else { if (has('cbig')) enlargeBrowser(false); closed = ed.classList.toggle('nocb'); }
    $('drawer').setAttribute('aria-expanded', !closed);
  }
  function fitHeight() { if (!dragged) $('app').style.setProperty('--h', folder === 'project' ? '' : Math.round(Math.min(360, innerHeight * .4)) + 'px'); }
  function setHeight(height) { dragged = true; $('app').style.setProperty('--h', Math.max(120, Math.min(innerHeight - 300, height)) + 'px'); }

  /* Moving around. history.state keeps the place for back, forward and reload. */
  function save(push) { history[push ? 'pushState' : 'replaceState']({ editor: { folder, query, selected, open } }, ''); }
  function restore() {
    const saved = history.state?.editor || {};
    folder = folders.some(f => f[0] === saved.folder) ? saved.folder : 'project';
    query = saved.query || ''; $('q').value = query; sortBy = '';
    selected = itemOf(saved.selected) ? saved.selected : null;
    open = Boolean(selected && saved.open);
    fitHeight(); drawBrowser();
    selected ||= rows[0]?.key || null;
    mark(); drawItem();
    pressed()?.scrollIntoView({ block: 'nearest' });
  }
  function openFolder(id) {
    folder = id; sortBy = ''; open = false;
    fitHeight(); filter();
    if (!rows.some(i => i.key === selected)) selected = rows[0]?.key || null;
    drawBrowser(); drawItem(); $('list').scrollTop = 0; save(true);
  }
  function select(key, show = true) { selected = key; open = show; mark(); drawItem(); save(small() && show); }
  function go(key) {
    const i = itemOf(key);
    enlargeBrowser(false);
    query = $('q').value = '';
    if (!inFolder(i, folder) || folder === 'all') { folder = placeOf(i).id; sortBy = ''; fitHeight(); }
    selected = key; open = true;
    drawBrowser(); drawItem(); save(true);
    pressed()?.scrollIntoView({ block: 'nearest' });
  }
  function search(text) {
    const before = query;
    query = text.trim();
    if (query && !before) { beforeSearch = folder; folder = 'all'; } else if (!query && before) folder = beforeSearch;
    sortBy = ''; fitHeight(); drawBrowser();
    if (!small() && rows[0] && !rows.some(i => i.key === selected)) { selected = rows[0].key; mark(); drawItem(); }
    save();
  }
  function closePage() { open = false; ed.classList.remove('open'); if (one('#stage iframe')) showStill(); save(); }

  /* Input */
  function onClick(event) {
    const target = event.target.closest('button,a');
    if (!target || !root.contains(target)) return; // the theme picker is slotted in from the page
    const d = target.dataset;
    if (target.matches('a')) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || 'page' in d) return;
      if (target.matches('.video')) { if (play(target.href)) event.preventDefault(); return; }
      const linked = TIL.get(target.getAttribute('href'));
      if (items.includes(linked)) { event.preventDefault(); go(linked.key); }
      return;
    }
    if (d.play) play(d.play);
    else if ('stop' in d) showStill();
    else if ('big' in d) enlargeView();
    else if (target.id === 'drawer') toggleDrawer();
    else if (target.id === 'cbx') { toggleDrawer(); $('drawer').focus(); }
    else if (target.id === 'cbig') enlargeBrowser();
    else if (target.id === 'back') closePage();
    else if (d.view) { enlargeBrowser(false); if (d.view === 'work' && one('#stage iframe')) showStill(); view = d.view; drawPane(); }
    else if (d.work) { enlargeBrowser(false); if (one('#stage iframe')) showStill(); view = 'work'; drawPane(); scrollToHeading(+d.work); }
    else if (d.heading) { enlargeBrowser(false); scrollToHeading(+d.heading); }
    else if (d.scroll) root.getElementById(d.scroll)?.scrollIntoView({ block: 'start' });
    else if (d.close) { pins = pins.filter(key => key !== d.close); drawTabs(); }
    else if (d.go) go(d.go);
    else if (d.query) {
      if (small()) { open = false; ed.classList.remove('open'); save(true); }
      if (query) folder = beforeSearch; // a tag starts a new search
      query = ''; $('q').value = d.query; search(d.query);
    }
    else if (d.folder) openFolder(d.folder);
    else if (d.item) select(d.item);
    else if (d.sort) { ascending = sortBy === d.sort ? !ascending : d.sort !== 'date'; sortBy = d.sort; drawBrowser(); }
  }
  function onKey(event) {
    const focused = root.activeElement, typing = focused === $('q');
    if (event.key === 'Escape') {
      if (has('wide')) enlargeView(false); else if (has('cbig')) enlargeBrowser(false); else if (open && small()) closePage();
      return;
    }
    if (event.ctrlKey && event.code === 'Space' && !small()) { event.preventDefault(); toggleDrawer(); return; }
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    if (event.key === '/' && !typing) { event.preventDefault(); if (!$('q').offsetWidth) toggleDrawer(); $('q').focus(); return; }
    if (event.code === 'KeyF' && !typing && !small()) { enlargeBrowser(false); enlargeView(); return; }
    if (event.key === 'Enter' && focused?.matches('#list [aria-pressed=true]') && !small()) {
      event.preventDefault(); pin(selected); enlargeBrowser(false); play(itemOf(selected).video); return;
    }
    if (!/^Arrow/.test(event.key)) return;
    const list = all('#list [data-item]');
    if (typing) { if (event.key === 'ArrowDown' && list[0]) { event.preventDefault(); list[0].focus(); select(list[0].dataset.item, false); } return; }
    if (!focused) { event.preventDefault(); pressed()?.focus(); return; }
    const at = list.indexOf(focused);
    if (at < 0) return;
    const columns = list[0].matches('.tile') ? list.filter(b => b.offsetTop === list[0].offsetTop).length : 1;
    const next = list[at + { ArrowDown: columns, ArrowUp: -columns, ArrowRight: columns > 1 ? 1 : 0, ArrowLeft: columns > 1 ? -1 : 0 }[event.key]];
    event.preventDefault();
    if (next) { next.focus(); select(next.dataset.item, false); }
  }
  function start(shadow, signal) {
    root = shadow; ed = one('.ed'); dragged = false;
    document.addEventListener('keydown', event => { if (document.activeElement?.contains(root.host)) onKey(event); }, { signal });
    // Leaving the home also moves through history, but those entries carry no place of ours.
    window.addEventListener('popstate', () => { if (history.state?.editor) restore(); }, { signal });
    ed.addEventListener('click', onClick);
    ed.addEventListener('dblclick', event => { const b = event.target.closest('#list [data-item]'); if (b) { pin(b.dataset.item); enlargeBrowser(false); } });
    $('pick').onchange = event => openFolder(event.target.value);
    $('q').oninput = event => search(event.target.value);
    const split = $('split');
    split.onpointerdown = event => {
      split.setPointerCapture(event.pointerId);
      split.onpointermove = move => setHeight($('app').getBoundingClientRect().bottom - move.clientY - 3);
      split.onpointerup = split.onpointercancel = () => { split.onpointermove = null; };
    };
    split.onkeydown = event => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault(); event.stopPropagation();
      setHeight($('cb').offsetHeight + (event.key === 'ArrowUp' ? 30 : -30));
    };
    restore();
    if (!history.state?.editor) save();
  }
  TIL.theme('editor', { html: SHELL, start });
})();

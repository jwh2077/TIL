/* Unreal Editor style home (theme "editor"). Loaded on demand by assets/loader.js.
   Everything is drawn in a shadow root, so its dark styles and the site styles never mix.
   The selected folder, search and item live in history.state; the address stays #home. */
window.TIL_EDITOR = (() => {
  'use strict';
  const kit = window.TIL_SITE_KIT, { esc, projects, records } = kit;
  const norm = text => String(text ?? '').toLocaleLowerCase().replace(/[‘’]/g, "'");
  const dot = date => date ? date.replaceAll('-', '.') : '';
  const small = () => matchMedia('(max-width:760px)').matches;

  /* ---------- Items: every project, record, note, problem and document in one list ---------- */
  const TYPE = {
    project: ['프로젝트', '#dd9a35'], record: ['학습 기록', '#4ea86c'], material: ['자료실', '#b574c6'],
    algorithm: ['알고리즘', '#5a93dd'], career: ['이력서·문서', '#b9b9b9']
  };
  const ALGORITHM_GROUPS = {
    array: '배열·좌표', tree: '트리·탐색', queue: '큐', string: '문자열', simulation: '시뮬레이션', math: '수학',
    greedy: '그리디', dp: '동적 계획법', bruteforce: '완전 탐색', implementation: '구현'
  };
  const navigation = window.TIL_LIBRARY_NAVIGATION || [];
  const topics = navigation.flatMap(field => field.topics);
  const noteOrder = topics.flatMap(topic => topic.documents);
  const orderOf = note => { const at = noteOrder.indexOf(note.id); return at < 0 ? noteOrder.length : at; };
  const topicOf = note => topics.find(topic => topic.documents.includes(note.id))?.title || '';
  const fieldOf = note => navigation.find(field => field.topics.some(topic => topic.documents.includes(note.id)));
  const startOf = project => (project.period || '').slice(0, 10);
  // Titles inside a project folder do not repeat the project name.
  const shortTitle = (title, names) => names.reduce((text, name) => name && text.startsWith(name + ' · ') ? text.slice(name.length + 3) : text, title);

  function collect() {
    const list = [
      ...[...projects].sort((a, b) => Boolean(b.featured) - Boolean(a.featured) || (b.activity === 'team') - (a.activity === 'team') || startOf(b).localeCompare(startOf(a)))
        .map(p => ({ kind: 'project', data: p, sub: '', group: p.period, date: startOf(p).replaceAll('.', '-'),
          text: [p.summary, p.gameplay, p.technology, p.role_summary, p.cardRole, ...(p.roles || []), ...(p.tags || [])] })),
      ...[...records].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(r => {
        const p = r.project && projects.find(p => kit.projectNames(p).includes(r.project));
        return { kind: 'record', data: r, title: shortTitle(r.title, [p?.title, r.project]), sub: p ? p.id : 'study', group: p ? p.title : '기초 학습', date: r.date,
          text: [r.summary, r.project, ...(r.tags || [])] };
      }),
      ...kit.materials().filter(m => (m.publication || 'reference') === 'reference').sort((a, b) => orderOf(a) - orderOf(b))
        .map(m => ({ kind: 'material', data: m, sub: fieldOf(m)?.id || 'etc', group: fieldOf(m)?.title || '기타', date: '',
          text: [m.summary, ...(m.outline || []).flatMap(o => [o.title, o.text])] })),
      ...kit.algorithms().map(a => ({ kind: 'algorithm', data: a, sub: a.group, group: ALGORITHM_GROUPS[a.group] || '기타', date: a.date,
        text: [a.summary, ...(a.tags || []), a.search_text, ALGORITHM_GROUPS[a.group]] })),
      ...(window.TIL_CAREER_DOCUMENTS || []).map(d => ({ kind: 'career', data: d, sub: '', group: d.category, date: '', text: [d.summary, d.markdown] }))
    ];
    for (const i of list) {
      i.id = i.data.id; i.key = i.kind + ':' + i.id; i.title ||= i.data.title;
      i.titleText = norm(i.data.title); i.allText = norm([i.data.title, ...i.text].join(' '));
    }
    return list;
  }
  const items = collect();
  const itemOf = key => items.find(i => i.key === key);
  const recordsOf = project => items.filter(i => i.kind === 'record' && i.sub === project.id);

  const folders = [['all', '전체']];
  for (const kind in TYPE) {
    folders.push([kind, TYPE[kind][0]]);
    if (kind === 'career' || kind === 'project') continue;
    const subs = new Map(items.filter(i => i.kind === kind).map(i => [i.sub, i.group]));
    const order = [...subs].sort((a, b) => kind === 'record' ? (a[0] === 'study') - (b[0] === 'study') : 0);
    for (const [sub, title] of order) folders.push([kind + '/' + sub, title]);
  }
  const folderName = id => folders.find(f => f[0] === id)[1];
  const inFolder = (i, id) => id === 'all' || id === i.kind || id === i.kind + '/' + i.sub;

  /* ---------- Text ---------- */
  const inline = text => esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, url) => /^(https?:|assets\/)/.test(url) ? '<img src="' + url + '" alt="' + alt + '">' : alt)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => /^(https?:|mailto:|#|assets\/|data\/)/.test(url) ? '<a href="' + url + '">' + label + '</a>' : label);
  const codeBlock = code => '<pre tabindex="0"><code>' + esc(code) + '</code></pre>';
  function markdown(source) {
    const lines = String(source || '').replace(/\r\n/g, '\n').split('\n'), out = [];
    const listLine = /^\s*([-*]|\d+\.)\s+/;
    let paragraph = [];
    const flush = () => { if (paragraph.length) out.push('<p>' + inline(paragraph.join(' ')) + '</p>'); paragraph = []; };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i], heading = line.match(/^(#{1,6})\s+(.*)/);
      if (/^\s*```/.test(line)) {
        flush();
        const code = [];
        while (++i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i]);
        out.push(codeBlock(code.join('\n')));
      } else if (heading) {
        flush();
        const tag = heading[1].length < 3 ? 'h3' : 'h4';
        if (heading[1].length > 1) out.push('<' + tag + '>' + inline(heading[2]) + '</' + tag + '>');
      } else if (/^\s*\|/.test(line)) {
        flush();
        const rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        i--;
        const cells = (row, tag) => '<tr>' + row.trim().replace(/^\||\|$/g, '').split('|').map(c => '<' + tag + '>' + inline(c.trim()) + '</' + tag + '>').join('') + '</tr>';
        out.push('<div class="scroll"><table>' + cells(rows[0], 'th') + rows.slice(2).map(r => cells(r, 'td')).join('') + '</table></div>');
      } else if (listLine.test(line)) {
        flush();
        const tag = /^\s*\d/.test(line) ? 'ol' : 'ul', entries = [];
        while (i < lines.length && (listLine.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (listLine.test(lines[i])) entries.push(lines[i].replace(listLine, '')); else entries[entries.length - 1] += ' ' + lines[i].trim();
          i++;
        }
        i--;
        out.push('<' + tag + '>' + entries.map(t => '<li>' + inline(t) + '</li>').join('') + '</' + tag + '>');
      } else if (!line.trim() || /^---+$/.test(line)) flush();
      else paragraph.push(line.replace(/^>\s?/, ''));
    }
    flush();
    return out.join('');
  }
  // Career documents reuse the site's own renderer, which also resolves links between documents.
  function careerBody(doc) {
    const page = new DOMParser().parseFromString(window.TIL_CAREER?.render(doc.id) || '', 'text/html').querySelector('.career-prose');
    return page ? page.innerHTML.replace(/(<\/?)h3\b/g, '$1h4').replace(/(<\/?)h2\b/g, '$1h3') : markdown(doc.markdown);
  }
  function projectBody(p) {
    const part = x => '<h3>' + esc(x.title) + '</h3>' + (x.text ? '<p>' + inline(x.text) + '</p>' : '') + (x.video ? '<p><a class="video" href="' + esc(x.video) + '">영상 재생</a></p>' : '');
    const work = p.work?.length ? p.work : p.parts || [];
    return work.map(part).join('') || '<p>작업 과정은 날짜별 기록에 있습니다.</p>' +
      recordsOf(p).map(r => '<p><button type="button" class="tag" data-go="' + esc(r.key) + '">' + esc(r.title) + '</button></p>').join('');
  }
  function fileBody(i, body) {
    if (i.kind === 'record') return markdown(body.study_content);
    if (i.kind === 'material') return body.sections.map(s => '<h3>' + esc(s.title) + '</h3>' + (s.html || '') + (s.text ? markdown(s.text) : '') +
      (s.items?.length ? '<ul>' + s.items.map(t => '<li>' + inline(t) + '</li>').join('') + '</ul>' : '') + (s.code ? codeBlock(s.code) : '')).join('');
    const learned = [body.learned].flat().filter(Boolean).map(t => '- ' + t).join('\n');
    return [['문제', body.problem], ['처음 생각', body.question], ['풀이', body.attempt], ['바꾼 점', body.turning], ['알게 된 것', learned], ['채점', body.verification]]
      .filter(([, text]) => text).map(([title, text]) => '<h3>' + title + '</h3>' + markdown(text)).join('') +
      (body.solution_code ? '<h3>' + esc(body.code_title || '코드') + '</h3>' + codeBlock(body.solution_code) : '');
  }
  const pending = new Map();
  function load(file) {
    if (window.TIL_FILES?.[file]) return Promise.resolve(window.TIL_FILES[file]);
    if (!pending.has(file)) pending.set(file, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const fail = () => { pending.delete(file); script.remove(); reject(new Error(file)); };
      script.src = file;
      script.onload = () => window.TIL_FILES?.[file] ? resolve(window.TIL_FILES[file]) : fail();
      script.onerror = fail;
      document.head.append(script);
    }));
    return pending.get(file);
  }

  /* ---------- Screen ---------- */
  const SHELL = '<link rel="stylesheet" href="assets/editor-theme.css"><div class="ed" style="visibility:hidden">' +
    '<header><h1>게임 클라이언트 포트폴리오</h1><p>C++ · Unreal Engine 게임플레이 개발</p><nav aria-label="바로가기"><a href="#career=resume">이력서</a><a href="https://github.com/jwh2077" target="_blank" rel="noopener noreferrer">GitHub</a><a href="mailto:jwh2077@gmail.com">이메일</a></nav></header>' +
    '<div id="tabs" role="group" aria-label="열린 자료"></div>' +
    '<div id="app"><button type="button" id="back">← 콘텐츠 브라우저로</button>' +
    '<section id="view" aria-label="내용"><div class="tool" id="tool"></div><div id="stage"></div><div id="doc" tabindex="0"></div></section>' +
    '<div id="split" role="separator" aria-orientation="horizontal" aria-label="콘텐츠 브라우저 높이" tabindex="0"></div>' +
    '<section id="cb" aria-label="콘텐츠 브라우저"><div class="bar"><select id="pick" aria-label="폴더 선택"></select><div class="path" id="path"></div><input id="q" type="search" autocomplete="off" aria-label="전체 자료 검색" placeholder="전체 자료 검색"><div class="dw"><button type="button" id="cbig" aria-pressed="false">크게 보기</button><button type="button" id="cbx" aria-label="콘텐츠 드로어 닫기" title="아래 콘텐츠 드로어 버튼으로 다시 엽니다">× 닫기</button></div></div><nav id="tree" aria-label="폴더"></nav><div id="list"></div></section>' +
    '<aside id="side"><section class="pan" aria-label="아웃라이너"><h2 class="cap">아웃라이너</h2><div id="out"></div><div class="cnt" id="cnt"></div></section><section class="pan" aria-label="디테일"><h2 class="cap">디테일</h2><div id="det"></div></section></aside></div>' +
    '<footer><button type="button" id="drawer" aria-expanded="true">콘텐츠 드로어</button><span id="stat" role="status"></span><span class="note">화면 구성과 글 정리에 AI의 도움을 받았으며, 내용과 코드는 제 실제 학습·작업 기록을 바탕으로 했습니다.</span><span class="keys"><span><kbd>Enter</kbd>열기</span><span><kbd>F</kbd>크게</span><span><kbd>/</kbd>검색</span></span><slot name="theme" style="visibility:visible"></slot></footer></div>';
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
  const videoOf = data => data.media?.url || data.parts?.find(p => p.video)?.video;
  const videoId = url => url?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];
  const coverSrc = cover => cover.still && matchMedia('(prefers-reduced-motion:reduce)').matches ? cover.still : cover.src;

  /* Content browser */
  function filter() {
    const words = norm(query).split(/\s+/).filter(Boolean);
    const inTitle = i => words.every(w => i.titleText.includes(w));
    hits = words.length ? items.filter(i => words.every(w => i.allText.includes(w))) : items;
    rows = hits.filter(i => inFolder(i, folder));
    if (sortBy) {
      const value = { title: i => i.title, group: i => folder === 'all' ? TYPE[i.kind][0] : i.group, date: i => i.date || '0' }[sortBy];
      rows.sort((a, b) => String(value(a)).localeCompare(String(value(b)), 'ko') * (ascending ? 1 : -1));
    } else if (words.length) rows.sort((a, b) => inTitle(b) - inTitle(a));
    else if (folder.startsWith('algorithm')) rows.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }
  const itemAttrs = i => ' data-item="' + esc(i.key) + '" aria-pressed="' + (selected === i.key) + '" style="--c:' + TYPE[i.kind][1] + '"';
  const tile = i => '<button type="button" class="tile"' + itemAttrs(i) + '>' +
    (i.data.cover ? '<img class="pic" src="' + esc(coverSrc(i.data.cover)) + '" alt="">' : '<span class="pic">' + FLOOR + '</span>') +
    '<span class="tile-text"><b>' + esc(i.title) + '</b><small>' + (i.data.activity === 'team' ? '팀 ' : '개인 ') + dot(i.date.slice(2, 7)) + '</small></span></button>';
  function row(i, previous) {
    const topic = folder.startsWith('material') && !sortBy && !query && topicOf(i.data) !== (previous ? topicOf(previous.data) : null);
    const status = i.kind === 'algorithm' && !i.data.status.includes('통과') ? ' <em>' + esc(i.data.status) + '</em>' : '';
    return (topic ? '<h2 class="grp">' + esc(topicOf(i.data) || '기타') + '</h2>' : '') + '<button type="button" class="row"' + itemAttrs(i) + '><b>' + esc(i.title) + status + '</b><span>' +
      esc(folder === 'all' ? TYPE[i.kind][0] : i.group) + '</span>' + (i.date && i.kind !== 'project' ? '<time>' + dot(i.date).slice(2) + '</time>' : '<span></span>') + '</button>';
  }
  function table() {
    const columns = [['title', '이름'], ['group', folder === 'all' ? '종류' : folder.startsWith('record') ? '프로젝트' : '분류'], ['date', '날짜']];
    return '<div class="' + (/^(material|career)/.test(folder) ? 'no-date' : '') + '"><div class="head">' +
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
    $('tabs').innerHTML = open.map(i => '<div class="tab' + (i === current ? ' on' : '') + '" style="--c:' + TYPE[i.kind][1] + '"><button type="button" data-go="' + esc(i.key) + '"' + (i === current ? ' aria-current="true"' : '') + ' title="' + esc(i.title) + '"><i class="dot"></i><span>' + esc(i.title) + '</span></button>' +
      (pins.includes(i.key) ? '<button type="button" class="x" data-close="' + esc(i.key) + '" aria-label="' + esc(i.title) + ' 탭 닫기">×</button>' : '') + '</div>').join('');
  }
  function pin(key) { if (!pins.includes(key)) pins.push(key); if (pins.length > MAX_TABS) pins.shift(); drawTabs(); }
  function showStill() {
    const cover = itemOf(selected)?.data.cover, stop = one('.stop');
    $('stage').className = '';
    $('stage').innerHTML = cover ? '<img src="' + esc(coverSrc(cover)) + '" alt="' + esc(cover.alt || '프로젝트 화면') + '">' : FLOOR + AXIS;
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
    const project = i.kind === 'project', list = project ? recordsOf(i.data) : headings();
    const line = (attr, title, side) => '<button type="button" class="or" ' + attr + ' title="' + esc(title) + '"><span>' + esc(title) + '</span><span>' + side + '</span></button>';
    $('out').innerHTML = '<div class="oh"><span>항목 이름</span><span>' + (project ? '날짜' : '유형') + '</span></div>' +
      list.map((x, n) => project ? line('data-go="' + esc(x.key) + '"', x.title, dot(x.date).slice(2)) : line('data-heading="' + n + '"', x.textContent, '제목')).join('');
    $('out').scrollTop = 0;
    $('cnt').textContent = project ? '작업 기록 ' + list.length + '개' : list.length ? '제목 ' + list.length + '개' : '제목 없이 이어지는 글입니다';
  }
  function drawDetails(i) {
    const x = i.data, url = '#' + i.kind + '=' + encodeURIComponent(i.id);
    const category = (title, html) => html ? '<details open><summary>' + title + '</summary>' + html + '</details>' : '';
    const property = (name, html) => html ? '<dl class="pr"><dt>' + name + '</dt><dd>' + html + '</dd></dl>' : '';
    const link = (href, label) => '<a class="li" href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + '</a>';
    const tag = (attr, value, label) => '<button type="button" class="tag" data-' + attr + '="' + esc(value) + '">' + esc(label) + '</button>';
    const fullPage = '<a class="li" data-page href="' + esc(url) + '">전체 페이지로 열기</a>';
    let html;
    if (i.kind === 'project') {
      const roles = (x.cardRole || x.role_summary || '').split(/ [·/] /).filter(Boolean), work = x.work?.length ? x.work : x.parts || [];
      html = category('프로젝트', property('이름', esc(i.title)) + property('기간', esc(x.period)) + property('팀', esc(x.team || (x.activity === 'personal' ? '개인 작업' : ''))) + property('기술', esc(x.technology || (x.tags || []).join(', ')))) +
        category('맡은 일', roles.map(t => '<p class="li">' + esc(t) + '</p>').join('')) + category('소개', '<p class="li">' + esc(x.gameplay || x.summary) + '</p>') +
        category(x.work?.length ? '해결한 문제와 작업' : '만든 것', work.map((w, n) => '<button type="button" class="li" data-work="' + n + '">' + esc(w.title) + '</button>').join('')) +
        category('링크', (x.links || []).map(l => link(l.url, l.label)).join('') + fullPage);
    } else {
      const group = i.kind === 'career' ? property('분류', esc(i.group)) : i.kind === 'record' ? property('프로젝트', i.sub === 'study' ? esc(i.group) : tag('go', 'project:' + i.sub, i.group)) : property('분류', tag('folder', i.kind + '/' + i.sub, i.group));
      html = category(TYPE[i.kind][0], property('날짜', i.date && dot(x.date) + (x.date_end && x.date_end !== x.date ? '–' + dot(x.date_end) : '')) + group +
        property('주제', i.kind === 'material' && esc(topicOf(x))) + property('상태', i.kind === 'algorithm' && esc(x.status)) + property('태그', (x.tags || []).map(t => tag('query', t, t)).join(''))) +
        category('링크', (x.url ? link(x.url, '문제 보기') : '') + fullPage);
    }
    $('det').innerHTML = html; $('det').scrollTop = 0;
  }
  function drawItem() {
    const i = itemOf(selected);
    ed.classList.toggle('open', Boolean(i && open));
    drawTabs();
    if (!i) return;
    const x = i.data, project = i.kind === 'project', video = videoOf(x);
    view = project && !x.cover ? 'work' : 'view'; // without a picture the work text comes first
    $('tool').innerHTML = (project
      ? '<div class="seg" role="group" aria-label="보기"><button type="button" data-view="view">뷰포트</button><button type="button" data-view="work">작업 내용</button></div>' +
        (video ? '<div class="pie"><button type="button" class="go" data-play="' + esc(video) + '"><i aria-hidden="true">▶</i>플레이</button><button type="button" class="stop" data-stop disabled><i aria-hidden="true">■</i>정지</button></div>' : '')
      : '<span>' + TYPE[i.kind][0] + '</span>') + '<button type="button" class="big" data-big>' + (has('wide') ? '원래 크기' : '크게 보기') + '</button>';
    $('doc').innerHTML = '<h2>' + esc(i.title) + '</h2><p class="sum">' + esc(x.gameplay || x.summary) + '</p><div class="body" id="body"></div>';
    $('doc').scrollTop = 0; $('app').scrollTop = 0;
    if (project) showStill(); else $('stage').innerHTML = '';
    drawPane(); drawDetails(i);
    const body = $('body');
    const put = html => { if (body.isConnected) { body.innerHTML = html; drawOutliner(i); } };
    if (project) put(projectBody(x));
    else if (i.kind === 'career') put(careerBody(x));
    else {
      put('<p>불러오는 중</p>');
      load(x.file).then(entries => put(fileBody(i, entries.find(r => r.id === x.id))))
        .catch(() => put('<p role="alert">내용을 불러오지 못했습니다. 전체 페이지로 열어 주세요.</p>'));
    }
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
    if (!inFolder(i, folder) || folder === 'all') { folder = i.sub ? i.kind + '/' + i.sub : i.kind; sortBy = ''; fitHeight(); }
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
      const [kind, id] = (target.getAttribute('href') || '').replace(/^#/, '').split('=');
      const key = kind + ':' + decodeURIComponent(id || '');
      if (target.getAttribute('href')?.startsWith('#') && itemOf(key)) { event.preventDefault(); go(key); }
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
      event.preventDefault(); pin(selected); enlargeBrowser(false); play(videoOf(itemOf(selected).data)); return;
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
  // One page-wide listener each; they work only while this home is on screen.
  const active = () => root?.host.isConnected && kit.route().type === 'home';
  document.addEventListener('keydown', event => { if (active() && document.activeElement?.contains(root.host)) onKey(event); });
  window.addEventListener('popstate', () => { if (active()) restore(); });

  function attach(page) {
    const host = page.querySelector('.editor-host');
    if (!host) return;
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = SHELL;
    ed = one('.ed'); dragged = false;
    const styles = one('link'), show = () => { ed.style.visibility = ''; pressed()?.scrollIntoView({ block: 'nearest' }); };
    styles.onload = styles.onerror = show;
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
  }
  return { attach };
})();

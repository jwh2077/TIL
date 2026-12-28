/* The library. Every project, record, note, problem and document is one item here; screens and themes take out
   what they need and arrange it in their own way. Items come classified from data/catalog.js (written by
   local/tools/sync-data.cjs) and data/topics.js, so nothing is guessed from titles here or in a theme.

   An item    kind id key link · title shortTitle summary · project part activity · topic topics tags ·
              date dateEnd when dateLabel · image {src, alt} · links · raw (the original entry)
              problems: status passed url     projects: team technology role roles intro video sources ongoing featured
   Take out   TIL.items(filter), or TIL.projects / records / notes / algorithms / documents(filter) for one kind
              filter: kind project part activity topic tag status when passed featured ongoing from to drafts sort
              TIL.get('record:20260910-priest'), TIL.search('공격 판정', filter), TIL.related(item)
   Arrange    TIL.shelf({ by: 'project', ...filter }) gives [{ id, title, items }]
              by: kind project part activity status topic field tag year month day
   Read       await TIL.body(item) gives the whole text as [{ title, html }]
   Count      TIL.stats(filter) gives { days, projects, records, notes, algorithms, passed, documents }
   New homes  see assets/themes.js */
window.TIL = (() => {
  'use strict';
  const NONE = Object.freeze([]);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const searchText = value => String(value ?? '').trim().toLocaleLowerCase().replace(/[‘’]/g, "'");

  /* ---------- Topics and tags (data/topics.js) ---------- */
  const { topics: rows = [], sameTags = {} } = window.TIL_TOPICS || {};
  const topics = rows.map(({ id, title, parent }) => ({ id, title, field: parent || id }));
  const topic = id => topics.find(entry => entry.id === id);
  // Tags that mean the same are one tag. Search still finds the other names.
  const tag = name => sameTags[name] || name;
  const namesOf = name => [name, ...Object.keys(sameTags).filter(other => sameTags[other] === name)];

  /* ---------- Items (data/catalog.js) ---------- */
  const kinds = [
    { id: 'project', title: '프로젝트', address: 'project' }, { id: 'record', title: '학습 기록', address: 'record' }, { id: 'note', title: '자료실', address: 'material' },
    { id: 'algorithm', title: '알고리즘', address: 'algorithm' }, { id: 'document', title: '이력서·문서', address: 'career' }
  ];
  const kindOf = Object.fromEntries([['reflection', 'project'], ...kinds.flatMap(kind => [[kind.id, kind.id], [kind.address, kind.id]])]);
  // The note and problem lists load on demand (TIL.ready), so an original is looked up when it is asked for.
  const lists = {
    project: () => window.TIL_PROJECTS, record: () => window.TIL_INDEX?.records, note: () => window.TIL_LIBRARY_INDEX, algorithm: () => window.TIL_ALGORITHMS,
    document: () => [...(window.TIL_CAREER_DOCUMENTS || []), ...(window.TIL_SHOWCASE_DATA || [])]
  };
  const originals = new Map();
  const base = {
    get raw() {
      if (!originals.has(this.key)) {
        const found = lists[this.kind]()?.find(row => row.id === this.id);
        if (!found) return null;
        originals.set(this.key, found);
      }
      return originals.get(this.key);
    }
  };
  const EMPTY = {
    summary: '', project: '', part: '', activity: '', topic: '', topics: NONE, tags: NONE, date: '', dateEnd: '', when: '', dateLabel: '', status: '', passed: false,
    draft: false, ongoing: false, featured: false, auto: false, image: null, url: '', links: NONE, file: '', names: NONE, parts: NONE, aliases: NONE
  };
  const calm = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  function make(card) {
    const item = Object.assign(Object.create(base), EMPTY, card);
    item.key = item.kind + ':' + item.id;
    item.link = '#' + kinds.find(kind => kind.id === item.kind).address + '=' + encodeURIComponent(item.id);
    item.shortTitle ||= item.title;
    item.dateEnd ||= item.date;
    item.dateLabel ||= item.dateEnd === item.date ? item.date : item.date + ' ~ ' + item.dateEnd;
    // Visitors who prefer less motion get the still picture of a moving one.
    if (calm && item.image?.still) item.image = { ...item.image, src: item.image.still };
    if (item.kind === 'project') {
      const raw = item.raw || {};
      Object.assign(item, {
        team: raw.team || '', technology: raw.technology || '', role: raw.cardRole || raw.role_summary || '', roles: raw.roles || NONE,
        intro: raw.gameplay || item.summary, video: raw.media?.url || raw.parts?.find(part => part.video)?.video || '', sources: raw.links || NONE
      });
    }
    return item;
  }
  const undatedLast = (a, b) => Number(!a.date) - Number(!b.date);
  const SORTS = {
    new: (a, b) => undatedLast(a, b) || b.date.localeCompare(a.date),
    old: (a, b) => undatedLast(a, b) || a.date.localeCompare(b.date),
    title: (a, b) => a.title.localeCompare(b.title, 'ko')
  };
  // Usual order. Projects: the main one, then team projects, then the newest. Notes: by topic. Documents: as listed.
  const USUAL = {
    project: (a, b) => b.featured - a.featured || (b.activity === 'team') - (a.activity === 'team') || SORTS.new(a, b),
    record: SORTS.new, algorithm: SORTS.new, note: (a, b) => topics.indexOf(topic(a.topic)) - topics.indexOf(topic(b.topic))
  };
  const cards = (window.TIL_CATALOG || []).map(make);
  const all = kinds.flatMap(({ id }) => { const own = cards.filter(item => item.kind === id); return USUAL[id] ? own.sort(USUAL[id]) : own; });
  const byKey = new Map(all.flatMap(item => [...item.aliases.map(alias => [item.kind + ':' + alias, item]), [item.key, item]]));
  // Accepts a key (note:cpp-smart-pointers) and an address of this site (#material=cpp-smart-pointers).
  function get(key) {
    const [, name, id] = String(key ?? '').match(/^#?(\w+)[:=](.+)$/) || [];
    try { return byKey.get(kindOf[name] + ':' + decodeURIComponent(id)); } catch { return undefined; }
  }

  /* ---------- Taking out ---------- */
  const same = key => (item, value) => item[key] === value;
  const FILTERS = {
    kind: (item, value) => [value].flat().includes(item.kind),
    project: same('project'), part: same('part'), activity: same('activity'), status: same('status'), when: same('when'),
    passed: same('passed'), featured: same('featured'), ongoing: same('ongoing'),
    // A topic also finds what touches it, and a field finds everything under it.
    topic: (item, id) => item.topics.some(own => own === id || topic(own)?.field === id),
    tag: (item, value) => [value].flat().every(name => item.tags.includes(tag(name))),
    // YYYY-MM-DD. Periods match when they overlap; items without a date never match.
    from: (item, day) => Boolean(item.date) && item.dateEnd >= day,
    to: (item, day) => Boolean(item.date) && item.date <= day
  };
  function items({ drafts = false, sort, ...filter } = {}) {
    const tests = Object.entries(filter).filter(([, value]) => value !== undefined);
    // A misspelled condition must not quietly return everything.
    for (const [key] of tests) if (!Object.hasOwn(FILTERS, key)) throw new Error('TIL: 없는 조건입니다: ' + key);
    if (sort && !SORTS[sort]) throw new Error('TIL: 없는 순서입니다: ' + sort);
    const found = all.filter(item => (drafts || !item.draft) && tests.every(([key, value]) => FILTERS[key](item, value)));
    return sort ? found.sort(SORTS[sort]) : found;
  }
  const only = kind => filter => items({ ...filter, kind });

  // Words of the originals that are worth finding but are not on the card.
  const WORDS = {
    project: raw => [raw.technology, raw.role_summary, raw.cardRole, raw.gameplay, raw.roles],
    note: raw => raw.outline?.map(part => [part.title, part.text]),
    algorithm: raw => raw.search_text,
    document: raw => [raw.markdown, raw.engine, raw.role, raw.lead, raw.own]
  };
  const texts = new Map();
  function textOf(item) {
    const raw = item.raw;
    if (texts.get(item.key)?.raw !== raw || !texts.has(item.key)) {
      const words = [item.title, item.summary, item.part, get('project:' + item.project)?.names, item.tags.map(namesOf), raw && WORDS[item.kind]?.(raw)];
      texts.set(item.key, { raw, text: searchText(words.flat(5).join(' ')) });
    }
    return texts.get(item.key).text;
  }
  // Every word must be there; items with all of them in the title come first.
  function search(query, filter) {
    const words = searchText(query).split(/\s+/).filter(Boolean), has = text => words.every(word => text.includes(word));
    return items(filter).filter(item => has(textOf(item))).sort((a, b) => has(searchText(b.title)) - has(searchText(a.title)));
  }
  // What an item links to and what links to it.
  const related = item => all.filter(other => other !== item && !other.draft && (item.links.includes(other.key) || other.links.includes(item.key)));

  /* ---------- Arranging ---------- */
  const ACTIVITY = { study: '기초 학습', personal: '개인 프로젝트', team: '팀 프로젝트' };
  const ids = list => list.map(entry => entry.id);
  const period = (item, length) => item.when === 'period' ? 'period' : item.date.slice(0, length);
  const PERIOD = '기간으로 묶은 기록', UNDATED = '날짜 미확인';
  // of: the shelf (or shelves) of an item. order: shelf order; without it shelves come in the order of their items.
  const SHELVES = {
    kind: { of: item => item.kind, order: () => ids(kinds), title: id => kinds.find(kind => kind.id === id).title },
    project: { of: item => item.project, order: () => ids(items({ kind: 'project' })), title: id => id ? get('project:' + id).title : '개인 공부' },
    part: { of: item => item.part, order: () => items({ kind: 'project' }).flatMap(project => project.parts.map(part => part.title)) },
    activity: { of: item => item.activity, order: () => Object.keys(ACTIVITY), title: id => ACTIVITY[id] },
    topic: { of: item => item.topic, order: () => ids(topics), title: id => topic(id)?.title },
    field: { of: item => topic(item.topic)?.field || '', order: () => ids(topics), title: id => topic(id)?.title },
    status: { of: item => item.status, order: groups => bySize(groups) },
    tag: { of: item => item.tags, order: groups => bySize(groups) },
    year: { of: item => period(item, 4), sort: 'new', title: id => id === 'period' ? PERIOD : id ? id + '년' : UNDATED },
    month: { of: item => period(item, 7), sort: 'new', title: id => id === 'period' ? PERIOD : id ? id.slice(0, 4) + '년 ' + Number(id.slice(5)) + '월' : UNDATED },
    // Only an exact day counts as a day; periods and undated items share the last shelf.
    day: { of: item => item.when === 'day' ? item.date : '', sort: 'new', title: id => id || UNDATED }
  };
  const bySize = groups => [...groups.keys()].sort((a, b) => groups.get(b).length - groups.get(a).length);
  // items: a list that was already taken out (a search result, for example) instead of a filter.
  function shelf({ by, items: chosen, ...filter }) {
    const rule = SHELVES[by], groups = new Map();
    if (!rule) throw new Error('TIL: 없는 기준입니다: ' + by);
    for (const item of chosen || items({ sort: rule.sort, ...filter })) for (const id of [rule.of(item)].flat()) {
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(item);
    }
    const order = rule.order?.(groups) || [...groups.keys()].filter(id => id !== 'period');
    const place = id => id === '' ? order.length + 1 : order.includes(id) ? order.indexOf(id) : order.length;
    return [...groups].sort(([a], [b]) => place(a) - place(b)).map(([id, list]) => ({ id, title: rule.title?.(id) || id || '기타', items: list }));
  }
  function stats(filter) {
    const found = items(filter), count = kind => found.filter(item => item.kind === kind).length;
    return {
      days: new Set(found.filter(item => item.when === 'day').map(item => item.date)).size,
      projects: count('project'), records: count('record'), notes: count('note'), algorithms: count('algorithm'), passed: found.filter(item => item.passed).length, documents: count('document')
    };
  }

  /* ---------- Reading ---------- */
  const files = new Map();
  // Data files register themselves in TIL_FILES, which also works when index.html is opened as a local file.
  function load(file) {
    if (!/^data\/[\w/-]+\.js$/.test(file)) return Promise.reject(new Error('잘못된 자료 경로입니다.'));
    if (window.TIL_FILES?.[file]) return Promise.resolve(window.TIL_FILES[file]);
    if (!files.has(file)) files.set(file, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const fail = () => { files.delete(file); script.remove(); reject(new Error('자료 파일을 불러오지 못했습니다.')); };
      script.src = file;
      script.onload = () => window.TIL_FILES?.[file] ? resolve(window.TIL_FILES[file]) : fail();
      script.onerror = fail;
      document.head.append(script);
    }));
    return files.get(file);
  }
  // The original with its whole text. Projects and documents are already complete.
  async function full(item) {
    if (!item.file) return item.raw;
    const found = (await load(item.file)).find(row => row.id === item.id);
    if (!found) throw new Error('자료를 찾을 수 없습니다.');
    return found;
  }

  const inline = text => esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, url) => /^(https?:|assets\/)/.test(url) ? '<img src="' + url + '" alt="' + alt + '">' : alt)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => /^(https?:|mailto:|#|assets\/|data\/)/.test(url) ? '<a href="' + url + '">' + label + '</a>' : label);
  const codeBlock = code => '<pre tabindex="0"><code>' + esc(code) + '</code></pre>';
  const bullets = values => values?.length ? '<ul>' + values.map(value => '<li>' + inline(value) + '</li>').join('') + '</ul>' : '';
  function markdown(source) {
    const lines = String(source || '').replace(/\r\n/g, '\n').split('\n'), out = [];
    const listLine = /^\s*([-*]|\d+\.)\s+/;
    let paragraph = [];
    const flush = () => { if (paragraph.length) out.push('<p>' + inline(paragraph.join(' ')) + '</p>'); paragraph = []; };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i], heading = line.match(/^#{1,6}\s+(.*)/);
      if (/^\s*```/.test(line)) {
        flush();
        const code = [];
        while (++i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i]);
        out.push(codeBlock(code.join('\n')));
      } else if (heading) {
        flush();
        out.push('<h4>' + inline(heading[1]) + '</h4>');
      } else if (/^\s*\|/.test(line)) {
        flush();
        const table = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) table.push(lines[i++]);
        i--;
        const cells = (row, name) => '<tr>' + row.trim().replace(/^\||\|$/g, '').split('|').map(cell => '<' + name + '>' + inline(cell.trim()) + '</' + name + '>').join('') + '</tr>';
        out.push('<div class="scroll"><table>' + cells(table[0], 'th') + table.slice(2).map(row => cells(row, 'td')).join('') + '</table></div>');
      } else if (listLine.test(line)) {
        flush();
        const name = /^\s*\d/.test(line) ? 'ol' : 'ul', entries = [];
        while (i < lines.length && (listLine.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (listLine.test(lines[i])) entries.push(lines[i].replace(listLine, '')); else entries[entries.length - 1] += ' ' + lines[i].trim();
          i++;
        }
        i--;
        out.push('<' + name + '>' + entries.map(entry => '<li>' + inline(entry) + '</li>').join('') + '</' + name + '>');
      } else if (!line.trim() || /^---+$/.test(line)) flush();
      else paragraph.push(line.replace(/^>\s?/, ''));
    }
    flush();
    return out.join('');
  }
  // '## ' headings start a section; text before the first one is a section without a title.
  function sections(source) {
    const out = [{ title: '', lines: [] }];
    let code = false;
    for (const line of String(source || '').replace(/\r\n/g, '\n').split('\n')) {
      if (/^\s*```/.test(line)) code = !code;
      const heading = !code && line.match(/^##\s+(.*)/);
      if (heading) out.push({ title: heading[1].replace(/`|\*\*/g, '').trim(), lines: [] }); else out.at(-1).lines.push(line);
    }
    return out.map(({ title, lines }) => ({ title, html: markdown(lines.join('\n')) })).filter(part => part.title || part.html);
  }
  const section = (title, html) => html ? [{ title, html }] : [];
  const link = (item, text = item.shortTitle) => '<a href="' + esc(item.link) + '">' + esc(text) + '</a>';
  const linkList = found => found.length ? '<ul>' + found.map(item => '<li>' + link(item) + '</li>').join('') + '</ul>' : '';
  const figures = images => (images || []).map(image => '<figure><img src="' + esc(image.src || image.url) + '" alt="' + esc(image.alt || image.caption) + '" loading="lazy">' +
    (image.caption ? '<figcaption>' + esc(image.caption) + '</figcaption>' : '') + '</figure>').join('');
  // Career pages are drawn by the site's own renderer, which also resolves links between documents.
  function pageSections(html) {
    const page = new DOMParser().parseFromString(html, 'text/html'), text = page.querySelector('.career-prose');
    if (!text) return [...page.querySelectorAll('.career-case-section')].map(part => {
      const heading = part.querySelector('h2');
      heading.remove();
      return { title: heading.textContent, html: part.innerHTML };
    });
    const out = [{ title: '', html: '' }];
    for (const node of text.children) if (node.tagName === 'H2') out.push({ id: node.id, title: node.textContent, html: '' }); else out.at(-1).html += node.outerHTML;
    return out.filter(part => part.title || part.html).map(part => ({ ...part, html: part.html.replace(/(<\/?)h3\b/g, '$1h4') }));
  }
  const BODIES = {
    // Where a project has no text of its own, its records stand in.
    project: (raw, item) => !raw?.work?.length && !raw?.parts?.length ? section('작업 기록', linkList(items({ kind: 'record', project: item.id }))) : (raw.work?.length ? raw.work : raw.parts).map(part => ({
      title: part.title,
      html: (part.video ? '<p><a class="video" href="' + esc(part.video) + '" target="_blank" rel="noopener noreferrer">영상 보기</a></p>' : '') +
        (markdown(part.text) || linkList((part.ids || []).map(id => get('record:' + id)).filter(Boolean))) + (part.details || []).map(detail => (detail.title ? '<h4>' + esc(detail.title) + '</h4>' : '') + markdown(detail.text)).join('') + figures(part.figures) + markdown(part.note)
    })),
    record: raw => [...sections([raw.study_content, raw.learning_process].filter(Boolean).join('\n\n')), ...section('작업 화면', figures(raw.images)),
      ...section('궁금했던 것', bullets(raw.questions)), ...section('남은 부분', bullets(raw.mistakes_or_difficulties)), ...section('덧붙임', markdown(raw.notice))],
    note: raw => [...raw.sections.map(part => ({ title: part.title, html: (part.html || '') + markdown(part.text) + bullets(part.items) + (part.code ? codeBlock(part.code) : '') })), ...section('덧붙임', markdown(raw.notice))],
    algorithm: raw => [...section('문제', markdown(raw.problem)), ...section('처음 생각', markdown(raw.question)), ...section('풀이', markdown(raw.attempt)), ...section('바꾼 점', markdown(raw.turning)),
      ...section('알게 된 것', bullets(raw.learned)), ...section('채점', markdown(raw.verification)),
      ...[...(raw.previous_solutions || []), { title: raw.code_title, result: raw.code_result, code: raw.solution_code }]
        .flatMap(({ title, result, code }) => section(title || '코드', markdown(result) + (code ? codeBlock(code) : '')))],
    document: (raw, item) => pageSections(window.TIL_CAREER.render(item.id))
  };
  // For a theme that shows the text itself. item.link opens the site's own page.
  const body = async item => BODIES[item.kind](await full(item), item);

  return {
    kinds, topics, topic, tag, items, get, search, related, shelf, stats, load, full, body, link, esc, searchText, profile: window.TIL_PROFILE,
    projects: only('project'), records: only('record'), notes: only('note'), algorithms: only('algorithm'), documents: only('document'),
    // Loads the full note and problem lists, so search() reads their text and raw is filled in. Homes in assets/themes.js start with them loaded.
    ready: () => window.TIL_LOAD.need(['library', 'algorithms'])
  };
})();

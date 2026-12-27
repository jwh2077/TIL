/* Tycoon village home (theme "village"). Loaded on demand by assets/loader.js and drawn in a shadow root.
   Every project is a lot whose building grows with its dated records; every algorithm record is a tree.
   The selected lot and the day on the slider live in history.state; the address stays #home. */
window.TIL_VILLAGE = (() => {
  'use strict';
  const kit = window.TIL_SITE_KIT, { esc, projects } = kit;
  const DAY = 864e5;
  const byDate = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
  const records = kit.records.filter(r => r.date).sort(byDate);
  const problems = kit.algorithms().filter(a => a.date).sort(byDate);
  const notes = kit.materials().filter(m => (m.publication || 'reference') === 'reference');
  const documents = window.TIL_CAREER_DOCUMENTS || [];
  const allDates = [...records, ...problems].map(x => x.date).sort();
  const firstDay = Date.parse(allDates[0]);
  const dayOf = date => Math.round((Date.parse(date) - firstDay) / DAY);
  const dateOf = day => new Date(firstDay + day * DAY).toISOString().slice(0, 10).replaceAll('-', '.');
  const lastDay = dayOf(allDates.at(-1));
  const studyDays = [...new Set(allDates)].map(dayOf);
  const small = () => matchMedia('(max-width:900px)').matches;

  /* ---------- Isometric drawing: one unit is 20x10 px on the ground and 18 px high ---------- */
  const X = (x, y) => (x - y) * 20, Y = (x, y, z = 0) => (x + y) * 10 - z * 18;
  const shade = (color, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(color.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
  const poly = (points, color) => '<polygon points="' + points.map(([x, y, z]) => X(x, y).toFixed(1) + ',' + Y(x, y, z).toFixed(1)).join(' ') + '" fill="' + color + '"/>';
  const box = (x, y, z, w, d, h, top, side = top) =>
    poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], shade(side, .86)) +
    poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], shade(side, .68)) +
    poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top);
  const front = (x, y, z, w, h, color) => poly([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], color);
  const side = (x, y, z, d, h, color) => poly([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]], color);
  const cone = (x, y, z, r, h, color) => {
    const px = X(x, y), py = Y(x, y, z), half = (edge, fill) => '<polygon points="' + edge + ',' + py + ' ' + px + ',' + (py + r / 2) + ' ' + px + ',' + (py - h) + '" fill="' + fill + '"/>';
    return half(px - r, color) + half(px + r, shade(color, .78));
  };
  const roof = (x, y, z, w, d, h, color) => {
    const a = [x, y + d / 2, z + h], b = [x + w, y + d / 2, z + h];
    return poly([[x, y, z], [x + w, y, z], b, a], shade(color, 1.1)) + poly([[x, y + d, z], [x + w, y + d, z], b, a], color) + poly([[x + w, y, z], [x + w, y + d, z], b], shade(color, .7));
  };
  const ball = (x, y, z, r, color) => '<circle cx="' + X(x, y) + '" cy="' + Y(x, y, z) + '" r="' + r + '" fill="' + color + '"/>';
  const G = .25, ground = (color, edge) => box(0, 0, 0, 6, 6, G, color, edge);

  // Each builder lists its parts from back to front; parts appear as the records of that lot add up.
  const BUILD = {
    room: () => [ground('#d9b77c'), box(.8, .6, G, 4, 3, 1.9, '#f3e3c0'), front(1.3, 3.6, .7, 1, 1, '#7fb4c9') + front(3.2, 3.6, G, .9, 1.5, '#7a4b2a'), roof(.5, .3, 2.15, 4.6, 3.6, 1.5, '#c4553b'), box(1, 4.4, G, 2.4, .9, .7, '#a8713f'), box(1.7, 4.6, .95, 1, .25, .8, '#3a4650') + front(1.8, 4.85, 1.05, .8, .6, '#bfe6b4'), box(4.4, 4.6, G, .7, .7, .45, '#4d7fa8')],
    shooting: () => [ground('#dcc48c'), box(.3, .3, G, 5.3, .4, 1.6, '#b89a62'), ...[1, 2.7, 4.4].map(x => box(x, 1.2, G, .7, .2, 1.3, '#f5f1e4') + ball(x + .35, 1.4, 1.05, 8, '#cc4437') + ball(x + .35, 1.4, 1.05, 3.5, '#f5f1e4')), box(.6, 3, G, 1.3, 1.1, .9, '#9c6b3c'), box(3.6, 3.1, G, 1.6, .8, .6, '#8b8f86'), box(1, 4.6, G, 1, 1, .7, '#9c6b3c')],
    computer: () => [ground('#8fa3a0'), box(.8, 1, G, 4.2, 2, .4, '#8a7f6a'), box(1, 1.1, .65, 3.8, 1.8, 2.7, '#d8cdb0'), front(1.3, 2.9, 1, 3.2, 2, '#15251c'), front(1.5, 2.9, 2.55, 1.8, .14, '#7fe08a'), front(1.5, 2.9, 2.2, 2.5, .14, '#7fe08a'), front(1.5, 2.9, 1.85, 1.2, .14, '#7fe08a') + front(1.5, 2.9, 1.4, .3, .2, '#7fe08a'), box(1, 3.9, G, 3.6, 1.2, .3, '#c9bd9d')],
    shop: () => [ground('#7b7c86'), box(.2, .2, G, 5.6, .5, 2.3, '#595b67'), box(.2, .7, G, .5, 5, 2.3, '#595b67'), box(1.2, 1, G, 1.5, 1, 2.5, '#c94a3d') + front(1.4, 2, 1.2, 1.1, 1.2, '#bfe3ea'), box(3.2, 1, G, 1.5, 1, 1.4, '#4f8a68') + front(3.4, 2, .8, 1.1, .5, '#22303a'), box(1.4, 3.4, G, 3.6, .9, .8, '#946239'), box(1.7, 3.6, 1.05, .5, .4, .3, '#e8b73c') + box(3.7, 3.6, 1.05, .5, .4, .3, '#e8b73c')],
    platforms: () => [ground('#c8ccc0'), box(.6, .6, G, 1.4, 1.4, 2.2, '#6b93b5'), box(2.4, .8, 1.6, 1.4, 1.4, .35, '#e39a3b'), box(4.1, 1.8, 1, 1.4, 1.4, .35, '#e39a3b'), box(.8, 3.4, G, 1.5, 1.5, .5, '#6b93b5'), box(3.2, 3.9, .7, 1.4, 1.4, .35, '#e39a3b') + box(3.7, 4.3, 1.05, .4, .4, .9, '#f5f1e4')],
    graveyard: () => {
      const stone = (x, y) => box(x, y, G, .55, .22, .9, '#8d9391');
      return [ground('#4d5a3c'), box(.2, .2, G, 5.6, .4, .7, '#6f6b60'), box(.2, .6, G, .4, 5.1, .7, '#6f6b60'), stone(1, 1), stone(2, 1), stone(3, 1), stone(1, 2.1), stone(2, 2.1), box(4.1, 1, G, .3, .3, 2.6, '#4a3728') + box(3.5, 1, 2.2, 1.4, .25, .2, '#4a3728'), box(3.4, 2.6, G, 1.7, 1.7, .7, '#94897a') + poly([[3.65, 2.85, .96], [4.85, 2.85, .96], [4.85, 4.05, .96], [3.65, 4.05, .96]], '#39759a'), box(1, 4, G, .5, .5, .9, '#7d2a2a') + ball(1.25, 4.25, 1.4, 5, '#d9b38f'), box(2.3, 4.9, G, .45, .45, .8, '#8f7c6b') + ball(2.5, 5.1, 1.3, 4.5, '#8f7c6b')];
    },
    race: () => {
      const car = (x, y, color) => box(x, y, .35, 1.2, .65, .3, color) + box(x + .3, y + .08, .65, .6, .48, .25, shade(color, 1.15));
      return [ground('#7fb05b'), poly([[.4, .4, G], [5.6, .4, G], [5.6, 5.6, G], [.4, 5.6, G]], '#4b5158'), poly([[1.8, 1.8, G], [4.2, 1.8, G], [4.2, 4.2, G], [1.8, 4.2, G]], '#7fb05b'),
        ...[[1.4, 1], [3, 1], [1.4, 4.95], [3.4, 4.95]].map(([x, y]) => poly([[x, y, G], [x + .8, y, G], [x + .8, y + .12, G], [x, y + .12, G]], '#ffffff')), car(2.2, .7, '#d4483a'),
        box(2.3, 2.3, G, 1.4, .9, 1.5, '#f5f1e4') + ['5', '1', '7'].map((n, i) => '<text x="' + X(2.48 + i * .42, 3.2) + '" y="' + Y(2.48 + i * .42, 3.2, .85) + '" font-size="13" font-weight="700" fill="#22303a">' + n + '</text>').join(''), car(3.2, 4.7, '#3f79b8')];
    },
    islands: () => {
      const parts = [box(0, 0, 0, 6, 6, .1, '#3d74a8')], fallen = ['3,1', '1,3', '4,3', '2,4', '5,5'], heights = [.7, .9, .7, 1.1, .8, .9];
      for (let row = 0; row < 11; row++) for (let x = 0; x < 6; x++) {
        const y = row - x;
        if (y < 0 || y > 5 || fallen.includes(x + ',' + y)) continue;
        const h = heights[(x * 2 + y) % 6], z = .1 + h;
        let part = box(x + .04, y + .04, .1, .92, .92, h, '#a9d13f', '#a7939c');
        if ((x === 1 && y === 1) || (x === 0 && y === 4)) part += box(x + .42, y + .42, z, .16, .16, .3, '#a85a28') + cone(x + .5, y + .5, z + .3, 13, 24, '#4fc389') + cone(x + .5, y + .5, z + 1, 10, 22, '#4fc389');
        if (x === 4 && y === 1) part += box(x + .4, y + .4, z, .2, .2, .3, '#f0e2c8') + ball(x + .5, y + .5, z + .45, 7, '#c9652b');
        if (x === 3 && y === 3) part += box(x + .28, y + .28, z, .45, .45, .85, '#f4f5f2') + ball(x + .5, y + .5, z + 1.15, 7, '#f4f5f2') + ball(x + .55, y + .6, z + 1.1, 3.5, '#4a80ad');
        parts.push(part);
      }
      return parts;
    },
    tower: () => {
      const parts = [ground('#6a6f63')], top = G + 5.75;
      ['#8c8577', '#7f6b55', '#5f7285', '#66587f', '#8a4a42'].forEach((color, i) => {
        const at = .6 + i * .3, w = 4.8 - i * .6, z = G + i * 1.15;
        parts.push(box(at, at, z, w, w, 1.15, color), [0, 1, 2].map(j => front(at + w * (.15 + j * .28), at + w, z + .4, .35, .6, '#f0c45a')).join(''));
      });
      parts.push(box(2.2, 2.3, top, 1.5, .9, .7, '#b8322a'),
        poly([[1.2, 2.8, top + 1.7], [2.4, 2.8, top + .7], [2.4, 2.8, top + .2]], '#8e231f') + poly([[4.9, 2.8, top + 1.7], [3.5, 2.8, top + .7], [3.5, 2.8, top + .2]], '#8e231f'),
        box(3.3, 3, top + .5, .6, .5, .9, '#b8322a') + ball(3.75, 3.5, top + 1.15, 2, '#ffe27a'));
      return parts;
    },
    library: () => [ground('#b9c2c9'), box(.7, .7, G, 4.6, 3.4, 2.4, '#e6ddc8'), box(.5, .5, 2.65, 5, 3.8, .3, '#4a6f94'), box(1.3, 1.2, 2.95, 3.4, 2.4, .5, '#5d84ab'),
      [1, 2, 3.7, 4.7].map(x => box(x, 4.1, G, .3, .3, 2.2, '#f7f2e6')).join(''), front(2.55, 4.12, G, .9, 1.6, '#6b4630'),
      [['#b8473b', 0], ['#3f79b8', .28], ['#4f8a68', .56]].map(([color, z]) => box(4.2, 4.8, G + z, 1.2, .8, .26, color)).join('')],
    training: () => [ground('#d8c79a'), box(.4, .4, G, 5.2, .3, 1.1, '#8b6a43'), box(.8, 1.2, G, 1, 1, .7, '#6b93b5'), box(1.9, 1.2, G, 1, 1, 1.4, '#6b93b5'), box(3, 1.2, G, 1, 1, 2.1, '#6b93b5'),
      box(4.7, 1.4, G, .14, .14, 3, '#6d5a45') + side(4.84, 1.54, 2.3, .95, .8, '#d4483a'), box(1, 3.7, G, .2, .2, 1.3, '#7a4f2c') + ball(1.1, 3.8, 1.75, 8, '#c9a066'), box(2.6, 3.7, G, .2, .2, 1.3, '#7a4f2c') + ball(2.7, 3.8, 1.75, 8, '#c9a066'), box(4, 4, G, 1.3, 1, .5, '#9c6b3c')],
    hall: () => [ground('#c3cbb4'), box(.6, .9, G, 4.8, 2.9, 1.8, '#e9e4d6'), [1, 2, 3.7, 4.6].map(x => front(x, 3.8, .85, .5, .75, '#7fb4c9')).join(''), roof(.4, .7, 2.05, 5.2, 3.3, 1.1, '#3b6ea5'),
      box(2.3, 2.4, G, 1.4, 1.7, 3.3, '#f4efe2') + ball(3, 4.12, 2.9, 7, '#ffffff') + '<path d="M' + X(3, 4.12) + ' ' + (Y(3, 4.12, 2.9) - 4.5) + 'v4.5l3 2" fill="none" stroke="#22303a" stroke-width="1.6"/>', front(2.7, 4.1, G, .65, 1.15, '#6b4630'), roof(2.1, 2.2, 3.55, 1.8, 2.1, .9, '#3b6ea5'),
      box(4.7, 4.9, G, .12, .12, 1, '#6d5a45') + box(4.3, 4.9, 1, .95, .12, .55, '#f7f2e6')],
    // A project without its own building yet: a plain house under construction.
    plain: () => [ground('#cdbd93'), box(.8, .9, G, .2, .2, 2.4, '#a8713f') + box(4.8, .9, G, .2, .2, 2.4, '#a8713f'), box(1, 1, G, 3.8, 3, 1.2, '#dcd6c6'), box(1, 1, 1.45, 3.8, 3, 1.1, '#cfc8b5') + front(1.6, 4, G, .8, 1.4, '#6b4630'), box(4, 4.7, G, 1.3, .8, .5, '#9c6b3c')]
  };

  /* ---------- Lots ---------- */
  // Drawing and place per project. Projects not listed here get a plain house on a new row in front.
  const PLACES = {
    'FirstFPS': ['shooting', 8, 0], '개인 TextRPG': ['computer', 16, 0], '제13 던전': ['shop', 0, 8], '챕터 3 개인 프로젝트': ['platforms', 8, 8, '챕터 3 실습'],
    'Project Priest': ['graveyard', 16, 8], '챕터 4 개인 프로젝트': ['race', 0, 16, 'ChatX · CX'], 'Don’t Drop': ['islands', 8, 16], '최종 프로젝트': ['tower', 16, 16]
  };
  const lots = [
    { key: 'documents', name: '마을회관', build: 'hall', x: 0, y: -8 },
    { key: 'library', name: '자료실', build: 'library', x: 8, y: -8 },
    { key: 'algorithms', name: '훈련장', build: 'training', x: 16, y: -8, rows: problems },
    { key: 'study', name: '첫 공부방', build: 'room', x: 0, y: 0, rows: records.filter(r => !r.project || !projects.some(p => kit.projectNames(p).includes(r.project))) }
  ];
  let extra = 0;
  for (const project of projects) {
    const rows = records.filter(r => kit.projectNames(project).includes(r.project));
    const [build, x, y, name] = PLACES[project.title] || ['plain', extra % 3 * 8, 24 + Math.floor(extra++ / 3) * 8];
    lots.push({ key: project.id, name: name || project.title, build, x, y, project, rows });
  }
  const lotOf = key => lots.find(l => l.key === key);
  const edge = { left: -3.2, right: 25.8, back: -11.2, front: Math.max(...lots.map(l => l.y)) + 9.8 };
  // Screen bounds of the island, with room for the roofs at the back and the cliff at the front.
  const bounds = { left: X(edge.left, edge.front), right: X(edge.right, edge.back), top: Y(edge.left, edge.back) - 30, bottom: Y(edge.right, edge.front) + 24 };

  function treeMarkup(x, y, problem) {
    const solved = (problem.status || '').includes('통과');
    return part(dayOf(problem.date), '<title>' + esc(problem.title) + '</title>' + (solved ? box(x - .1, y - .1, 0, .2, .2, .35, '#7a4f2c') + cone(x, y, .35, 9, 25, '#3f8a4c') : box(x - .05, y - .05, 0, .1, .1, .4, '#7a4f2c') + cone(x, y, .35, 4, 9, '#a9c24a')));
  }
  const part = (at, markup, cls = '') => '<g class="p' + cls + '" data-day="' + at + '">' + markup + '</g>';
  // One tree per algorithm record, evenly spaced around the island in date order.
  function forest() {
    const l = edge.left + 1, r = edge.right - 1.4, b = edge.back + 1, f = edge.front - 1.4, w = r - l, d = f - b, step = 2 * (w + d) / problems.length;
    return problems.map((problem, i) => {
      const at = i * step, shift = i % 2 * .7;
      const [x, y, behind] = at < w ? [l + at, b + shift, true] : at < w + d ? [r + shift, b + at - w, false] : at < 2 * w + d ? [r - (at - w - d), f + shift, false] : [l + shift, f - (at - 2 * w - d), true];
      return { depth: x + y, behind, markup: treeMarkup(x, y, problem) };
    }).sort((a, c) => a.depth - c.depth);
  }
  function lotMarkup(lot) {
    const parts = BUILD[lot.build](), rows = lot.rows;
    const when = i => rows?.length ? dayOf(rows[Math.min(rows.length - 1, Math.floor(i * rows.length / parts.length))].date) : 0;
    return '<g class="lot" data-lot="' + esc(lot.key) + '" tabindex="0" role="button" aria-label="' + esc(lot.name) + '" transform="translate(' + X(lot.x, lot.y) + ' ' + Y(lot.x, lot.y) + ')"><g class="sel">' + poly([[-.5, -.5, 0], [6.5, -.5, 0], [6.5, 6.5, 0], [-.5, 6.5, 0]], '#ffffff') + '</g>' +
      poly([[0, 0, 0], [6, 0, 0], [6, 6, 0], [0, 6, 0]], '#a98f5f') + parts.map((markup, i) => part(when(i), markup)).join('') + '</g>';
  }
  function signMarkup(lot) {
    const width = [...lot.name].reduce((sum, c) => sum + (c > '\u1100' ? 14 : 8.4), 20);
    // The sign of the middle lot moves aside so the lots in front do not cover it.
    const x = lot.x + (lot.build === 'platforms' ? 1.8 : 6), y = lot.y + 6;
    return '<g transform="translate(' + X(x, y) + ' ' + (Y(x, y) + 5) + ')" class="sign" data-sign="' + esc(lot.key) + '">' + part(lot.rows?.length ? dayOf(lot.rows[0].date) : 0, '<rect x="' + -width / 2 + '" y="-12" width="' + width + '" height="24" rx="3"/><text y="5">' + esc(lot.name) + '</text>') + '</g>';
  }
  function mapMarkup() {
    const trees = forest(), ordered = [...lots].sort((a, b) => a.x + a.y - b.x - b.y), end = edge.front - 2.2;
    const roadsX = [-1.6, 6.4, 14.4, 22.4], roadsY = [];
    for (let y = -9.6; y < end; y += 8) roadsY.push(y);
    const road = '#e3d2a6', last = roadsY.at(-1) + 1.2;
    return box(edge.left, edge.back, -1.2, edge.right - edge.left, edge.front - edge.back, 1.2, '#8fc162', '#b48a58') +
      roadsX.map(x => poly([[x, -9.6, 0], [x + 1.2, -9.6, 0], [x + 1.2, last, 0], [x, last, 0]], road)).join('') + roadsY.map(y => poly([[-1.6, y, 0], [-1.6, y + 1.2, 0], [23.6, y + 1.2, 0], [23.6, y, 0]], road)).join('') +
      trees.filter(t => t.behind).map(t => t.markup).join('') + ordered.map(lotMarkup).join('') + trees.filter(t => !t.behind).map(t => t.markup).join('') +
      '<g id="walker"><ellipse cy="1" rx="8" ry="4" fill="#0003"/><rect x="-5" y="-17" width="10" height="16" rx="2" fill="#2f5f9e"/><circle cy="-22" r="6" fill="#f1c9a0"/><path d="M-6 -23a6 6 0 0 1 12 0z" fill="#3a2a20"/></g>' + ordered.map(signMarkup).join('');
  }

  /* ---------- Screen ---------- */
  const SHELL = '<link rel="stylesheet" href="assets/village-theme.css"><div class="vg" style="visibility:hidden"><div class="world">' +
    '<svg id="map" role="group" aria-label="학습 기록으로 만든 마을"></svg>' +
    '<section class="win hud" aria-label="마을 현황"><h1>C++ · Unreal Engine 게임플레이 개발</h1><dl id="stats"></dl></section>' +
    '<div class="zoom" role="group" aria-label="지도 크기"><button type="button" data-zoom="in" aria-label="확대">+</button><button type="button" data-zoom="out" aria-label="축소">−</button><button type="button" data-zoom="fit" class="fit">전체</button></div>' +
    '<section class="win time" aria-label="날짜별로 보기"><button type="button" id="play" class="btn">처음부터 보기</button><input type="range" id="day" min="0" aria-label="날짜"><p id="log"></p></section>' +
    '<aside class="win info" id="info" aria-label="선택한 건물"></aside></div>' +
    '<footer><button type="button" id="reopen" class="btn">건물 정보</button><p>화면 구성과 글 정리에 AI의 도움을 받았으며, 내용과 코드는 제 실제 학습·작업 기록을 바탕으로 했습니다.</p><slot name="theme" style="visibility:visible"></slot></footer></div>';

  let root = null, frame = null, parts = [], timer = 0, drawn = '';
  let day = lastDay, selected = '', panel = true;
  const camera = { x: 0, y: 0, scale: 1, fitted: true };
  const $ = id => root.getElementById(id), one = s => root.querySelector(s), all = s => [...root.querySelectorAll(s)];
  const save = () => history.replaceState({ village: { day, selected, panel } }, '');

  /* Camera: scale is screen pixels per drawing unit; the panels cover part of the world. */
  function insets() {
    if (small()) return { right: 0, top: 78, bottom: 96 };
    return { right: panel ? 384 : 0, top: 20, bottom: 104 };
  }
  function limits() {
    const { clientWidth: w, clientHeight: h } = one('.world'), pad = insets();
    const fit = Math.min((w - pad.right - 24) / (bounds.right - bounds.left), (h - pad.top - pad.bottom) / (bounds.bottom - bounds.top));
    return { w, h, pad, fit: Math.max(.05, fit) };
  }
  function drawCamera() {
    const { w, h, pad, fit } = limits(), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    if (!w || !h) return;
    camera.scale = clamp(camera.scale, Math.min(fit, .6), Math.max(3, fit));
    camera.x = clamp(camera.x, bounds.left, bounds.right); camera.y = clamp(camera.y, bounds.top, bounds.bottom);
    const s = camera.scale;
    $('map').setAttribute('viewBox', [camera.x - (w - pad.right) / 2 / s, camera.y - (pad.top + (h - pad.top - pad.bottom) / 2) / s, w / s, h / s].map(v => v.toFixed(2)).join(' '));
    // Signs keep a readable size however far the map is zoomed out.
    frame.style.setProperty('--sign', Math.max(1, (small() ? 12.5 : 14) / 14 / s).toFixed(3));
  }
  function fitCamera() {
    camera.fitted = true; camera.x = (bounds.left + bounds.right) / 2; camera.y = (bounds.top + bounds.bottom) / 2; camera.scale = limits().fit;
    drawCamera();
  }
  // Phones start closer, around the selected building, because the whole island would be tiny.
  function homeCamera() {
    if (!small() || limits().fit > .5) return fitCamera();
    camera.scale = Math.max(limits().fit, .62); camera.fitted = false;
    const lot = lotOf(selected);
    camera.x = X(lot.x + 3, lot.y + 3) * .6; camera.y = Y(lot.x + 3, lot.y + 3) - 170;
    drawCamera();
  }
  function zoom(factor, px, py) {
    const { w, h, pad } = limits(), before = camera.scale;
    px ??= (w - pad.right) / 2; py ??= pad.top + (h - pad.top - pad.bottom) / 2;
    const dx = px - (w - pad.right) / 2, dy = py - pad.top - (h - pad.top - pad.bottom) / 2, x = camera.x + dx / before, y = camera.y + dy / before;
    camera.fitted = false; camera.scale = before * factor; drawCamera();
    camera.x = x - dx / camera.scale; camera.y = y - dy / camera.scale; drawCamera();
  }
  function reveal(lot) {
    const { w, h, pad } = limits(), s = camera.scale, x = X(lot.x + 3, lot.y + 3), y = Y(lot.x + 3, lot.y + 3);
    if (Math.abs(x - camera.x) * s < (w - pad.right) / 2 - 60 && Math.abs(y - camera.y) * s < (h - pad.top - pad.bottom) / 2 - 40) return;
    camera.fitted = false; camera.x = x; camera.y = y; drawCamera();
  }

  /* Building panel */
  const link = (href, label, side = '') => '<li><a href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + (side ? '<time>' + esc(side) + '</time>' : '') + '<span>' + esc(label) + '</span></a></li>';
  const section = (title, body) => body ? '<h3>' + title + '</h3>' + body : '';
  const shortDate = date => date.slice(5).replace('-', '.');
  const button = (href, label) => '<a class="btn" href="' + esc(href) + '">' + label + '</a>';
  function lotPanel(lot) {
    const done = (lot.rows || []).filter(r => dayOf(r.date) <= day).reverse();
    const empty = '<p>이 날짜에는 아직 시작하지 않았습니다.</p>';
    if (lot.key === 'documents') return ['이력서·문서', '<h2>마을회관</h2><p>이력서와 포트폴리오, 기술 노트를 모아 둔 곳입니다.</p><div class="acts">' + button('#career=resume', '이력서 보기') + '</div>' +
      section('문서 ' + documents.length + '개', '<ul>' + documents.map(d => link('#career=' + encodeURIComponent(d.id), d.title)).join('') + '</ul>') + section('연락', '<ul>' + link('https://github.com/jwh2077', 'GitHub') + link('mailto:jwh2077@gmail.com', 'jwh2077@gmail.com') + '</ul>')];
    if (lot.key === 'library') {
      const groups = (window.TIL_LIBRARY_NAVIGATION || []).map(f => [f.title, notes.filter(n => f.topics.some(t => t.documents.includes(n.id)))]);
      const rest = notes.filter(n => !groups.some(([, list]) => list.includes(n)));
      return ['자료실', '<h2>자료실</h2><p>필요할 때 다시 펼쳐 보는 정리 노트 ' + notes.length + '개입니다.</p><div class="acts">' + button('#library', '자료실 열기') + '</div>' +
        [...groups, ['기타', rest]].filter(([, list]) => list.length).map(([title, list]) => section(esc(title), '<ul>' + list.map(n => link('#material=' + encodeURIComponent(n.id), n.title)).join('') + '</ul>')).join('')];
    }
    if (lot.key === 'algorithms') {
      const passed = done.filter(a => (a.status || '').includes('통과')).length;
      return ['알고리즘', '<h2>훈련장</h2>' + (done.length ? '<p>섬 둘레의 나무 한 그루가 풀이 기록 하나입니다. 큰 나무 ' + passed + '그루는 통과한 문제' + (done.length > passed ? ', 어린나무 ' + (done.length - passed) + '그루는 아직 통과하지 못한 문제' : '') + '입니다.</p>' : empty) +
        '<div class="acts">' + button('#algorithms', '알고리즘 열기') + '</div>' + section('풀이 기록 ' + done.length + '개', done.length ? '<ul>' + done.map(a => link('#algorithm=' + encodeURIComponent(a.id), a.title, shortDate(a.date))).join('') + '</ul>' : '')];
    }
    const p = lot.project, history = section('작업 기록 ' + done.length + '개', done.length ? '<ul>' + done.map(r => link('#record=' + encodeURIComponent(r.id), p && r.title.startsWith(p.title + ' · ') ? r.title.slice(p.title.length + 3) : r.title, shortDate(r.date))).join('') + '</ul>' : '');
    if (!p) return ['처음 배운 것들', '<h2>' + esc(lot.name) + '</h2>' + (done.length ? '<p>프로젝트를 시작하기 전과 사이사이에 따로 공부한 기록입니다.</p>' : empty) + history];
    const role = p.cardRole || p.role_summary, video = p.media?.url || p.parts?.find(x => x.video)?.video;
    return [p.activity === 'team' ? '팀 프로젝트' : '개인 프로젝트', (p.cover?.src ? '<img src="' + esc(p.cover.still && matchMedia('(prefers-reduced-motion:reduce)').matches ? p.cover.still : p.cover.src) + '" alt="' + esc(p.cover.alt) + '">' : '') +
      '<h2>' + esc(lot.name) + '</h2><small>' + esc([p.period, p.team].filter(Boolean).join(' · ')) + '</small>' + (done.length ? '<p>' + esc(p.gameplay || p.summary) + '</p>' + (role ? '<p class="role"><b>맡은 일</b>' + esc(role) + '</p>' : '') : empty) +
      '<div class="acts">' + button('#project=' + encodeURIComponent(p.id), '프로젝트 보기') + (video ? '<a class="btn plain" href="' + esc(video) + '" target="_blank" rel="noopener noreferrer">플레이 영상</a>' : '') + '</div>' + history];
  }
  function drawPanel() {
    const [kind, body] = lotPanel(lotOf(selected));
    // Playback calls this every day, so an unchanged panel keeps its nodes and scroll position.
    if (kind + body !== drawn) $('info').innerHTML = '<div class="bar"><span>' + kind + '</span><button type="button" id="close" aria-label="건물 정보 닫기">×</button></div><div class="in" tabindex="0">' + body + '</div>';
    drawn = kind + body;
    $('info').hidden = !panel; $('reopen').hidden = panel;
    all('.lot').forEach(g => { g.classList.toggle('on', g.dataset.lot === selected); g.setAttribute('aria-pressed', g.dataset.lot === selected); });
  }
  function select(key, show = true) {
    selected = key;
    const changed = show && !panel;
    if (show) panel = true;
    drawPanel();
    if (changed && !small()) { if (camera.fitted) fitCamera(); else drawCamera(); }
    save();
  }
  function closePanel() {
    panel = false; drawPanel(); if (camera.fitted) fitCamera(); else drawCamera(); $('reopen').focus(); save();
  }

  /* Time */
  function showDay(next, follow) {
    day = Math.max(0, Math.min(lastDay, next));
    for (const p of parts) p.node.classList.toggle('no', p.day > day);
    const done = records.filter(r => dayOf(r.date) <= day), latest = done.at(-1), date = dateOf(day);
    $('day').value = day; $('day').setAttribute('aria-valuetext', date);
    $('stats').innerHTML = [['날짜', date], ['공부한 날', studyDays.filter(d => d <= day).length], ['기록', done.length], ['나무', problems.filter(a => dayOf(a.date) <= day).length]].map(([name, value]) => '<div><dt>' + name + '</dt><dd>' + value + '</dd></div>').join('');
    $('log').innerHTML = latest ? '<time>' + shortDate(latest.date) + '</time><a href="#record=' + encodeURIComponent(latest.id) + '">' + esc(latest.title) + '</a>' : '';
    const lot = lots.find(l => l.key !== 'algorithms' && l.rows?.includes(latest));
    if (lot) $('walker').style.transform = 'translate(' + X(lot.x + 3, lot.y + 7) + 'px,' + Y(lot.x + 3, lot.y + 7) + 'px)';
    if (follow && lot && lot.key !== selected) select(lot.key, false); else drawPanel();
  }
  function stop() { clearInterval(timer); timer = 0; if (root) $('play').textContent = '처음부터 보기'; }
  function playAll() {
    if (timer) { stop(); save(); return; }
    showDay(0, true); $('play').textContent = '멈추기';
    timer = setInterval(() => { if (!root.host.isConnected) return stop(); if (day >= lastDay) { stop(); save(); return; } showDay(day + 1, true); }, 130);
  }

  /* Input */
  function pointers(svg) {
    const active = new Map();
    let moved = 0, gap = 0;
    svg.addEventListener('pointerdown', e => { if (e.button) return; if (!active.size) moved = 0; active.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; });
    svg.addEventListener('pointermove', e => {
      const last = active.get(e.pointerId);
      if (!last) return;
      const dx = e.clientX - last[0], dy = e.clientY - last[1];
      if (active.size === 2) {
        active.set(e.pointerId, [e.clientX, e.clientY]);
        const [a, b] = [...active.values()], now = Math.hypot(a[0] - b[0], a[1] - b[1]), at = svg.getBoundingClientRect();
        if (gap) zoom(now / gap, (a[0] + b[0]) / 2 - at.left, (a[1] + b[1]) / 2 - at.top);
        gap = now; moved = 99;
        return;
      }
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 6) return; // still a click
      active.set(e.pointerId, [e.clientX, e.clientY]);
      if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
      svg.classList.add('drag'); camera.fitted = false; camera.x -= dx / camera.scale; camera.y -= dy / camera.scale; drawCamera();
    });
    const end = e => { active.delete(e.pointerId); gap = 0; if (!active.size) svg.classList.remove('drag'); };
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) svg.addEventListener(type, end);
    svg.addEventListener('click', e => {
      if (moved >= 6 && e.detail) return;
      const key = e.target.closest('[data-lot]')?.dataset.lot || e.target.closest('[data-sign]')?.dataset.sign;
      if (key) { if (timer) stop(); select(key); }
    });
    svg.addEventListener('wheel', e => { e.preventDefault(); const at = svg.getBoundingClientRect(); zoom(Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * .0018), e.clientX - at.left, e.clientY - at.top); }, { passive: false });
  }
  function onClick(event) {
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return; // the theme picker is slotted in from the page
    if (target.dataset.zoom === 'fit') fitCamera();
    else if (target.dataset.zoom) zoom(target.dataset.zoom === 'in' ? 1.35 : 1 / 1.35);
    else if (target.id === 'play') playAll();
    else if (target.id === 'close') closePanel();
    else if (target.id === 'reopen') { select(selected); $('close').focus(); }
  }
  function onKey(event) {
    if (event.key === 'Escape' && panel && root.contains(event.target)) { closePanel(); return; }
    const lot = event.target.closest?.('[data-lot]');
    if (!lot || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault(); if (timer) stop(); select(lot.dataset.lot);
  }

  function attach(page) {
    const host = page.querySelector('.village-host');
    if (!host) return;
    stop();
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = SHELL; drawn = '';
    frame = one('.vg');
    $('map').innerHTML = mapMarkup();
    parts = all('[data-day]').map(node => ({ node, day: Number(node.dataset.day) }));
    const saved = history.state?.village || {}, latest = lots.find(l => l.project && l.rows.includes(records.at(-1))) || lots.find(l => l.project);
    day = Number.isInteger(saved.day) ? saved.day : lastDay;
    selected = lotOf(saved.selected) ? saved.selected : latest.key;
    panel = saved.panel ?? !small(); // on phones the map comes first
    $('day').max = lastDay;
    $('day').oninput = event => { stop(); showDay(Number(event.target.value), true); };
    $('day').onchange = save;
    pointers($('map'));
    frame.addEventListener('click', onClick);
    frame.addEventListener('keydown', onKey);
    $('map').addEventListener('focusin', event => { const lot = event.target.closest('[data-lot]'); if (lot?.matches(':focus-visible')) reveal(lotOf(lot.dataset.lot)); });
    showDay(day, false);
    const styles = one('link');
    styles.onload = styles.onerror = () => {
      homeCamera(); frame.style.visibility = '';
      new ResizeObserver(() => { if (camera.fitted) fitCamera(); else drawCamera(); }).observe(one('.world'));
    };
  }
  return { attach };
})();

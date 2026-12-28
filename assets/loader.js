/* Loads the note, problem, activity and home-theme scripts only when a page needs them. */
window.TIL_LOAD = (() => {
  'use strict';
  const bundles = {
    library: ['data/library-index.js', 'assets/library.js'],
    algorithms: ['data/algorithms.js', 'assets/cpp-highlight.js', 'assets/algorithms.js'],
    activity: ['assets/activity.js']
  };
  const requires = {};
  // A theme starts with the full lists, so its search also reads notes and problems.
  for (const { id, script } of window.TIL_THEMES.list) if (script) { bundles[id] = [script]; requires[id] = ['library', 'algorithms']; }
  const done = new Set(), pending = new Map(), loaded = new Set();
  // async=false keeps the execution order of a bundle while its files download in parallel.
  // Files that already ran are skipped on a retry, so their listeners are not registered twice.
  const run = files => Promise.all(files.filter(src => !loaded.has(src)).map(src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src; script.async = false;
    script.onload = () => { loaded.add(src); resolve(); };
    script.onerror = () => { script.remove(); reject(new Error(src + ' 파일을 불러오지 못했습니다.')); };
    document.head.append(script);
  })));
  function load(name) {
    if (!pending.has(name)) pending.set(name, Promise.all((requires[name] || []).map(load))
      .then(() => run(bundles[name]))
      .then(() => { done.add(name); }, error => { pending.delete(name); throw error; }));
    return pending.get(name);
  }
  return {
    ready: names => names.every(name => done.has(name)),
    need: names => Promise.all(names.map(load))
  };
})();

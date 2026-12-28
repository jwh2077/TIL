/* Theme list, and the frame for homes that draw themselves.
   A new theme needs one line in this list and one file that registers its screen (css is optional):
     TIL.theme('id', { html: '…', start(root, signal) { … } });
   Only visitors who picked the theme load its files. The frame puts the html in a shadow root, so the styles of the
   site and of the theme never mix, and calls start(root, signal) each time the home opens, with the css and the full
   lists (assets/til.js) already loaded. signal aborts when the visitor leaves the home; pass it to listeners on document.
   <slot name="theme"></slot> is where the theme picker goes. Without one the frame adds a footer that holds it. */
(() => {
  'use strict';
  const TIL = window.TIL;
  // The first theme is the default. Without a script the site draws the home itself (assets/portfolio-studio.js).
  // back and ink: page colors, also while the theme loads. header: false hides the site header.
  // A home grows with its content like any page; fill: true fits it to the window instead, so height:100% works inside.
  const list = [
    { id: 'portfolio', title: '포트폴리오 (기본)' },
    { id: 'journal', title: '학습 일지 (처음 TIL 화면)' },
    { id: 'archive', title: '프로젝트·기록 한눈에 (이전 홈)' },
    { id: 'editor', title: '언리얼 에디터', script: 'assets/editor-theme.js', css: 'assets/editor-theme.css', back: '#101010', ink: '#d0d0d0', fill: true, header: false },
    { id: 'village', title: '타이쿤 마을', script: 'assets/village-theme.js', css: 'assets/village-theme.css', back: '#a4d0e0', ink: '#22303a', fill: true }
  ];
  const screens = {};
  TIL.theme = (id, screen) => { screens[id] = screen; };
  const FOOTER = '<footer style="display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:12px 16px"><small>' + TIL.esc(TIL.profile.notice) + '</small><slot name="theme"></slot></footer>';
  let running = null;

  // The page around the home: called with the theme before its files load, and without one on every other page.
  function frame(theme) {
    running?.abort(); running = null;
    const { classList, style } = document.body;
    classList.toggle('theme-home', Boolean(theme));
    classList.toggle('theme-fill', Boolean(theme?.fill));
    classList.toggle('theme-bare', theme?.header === false);
    style.setProperty('--theme-back', theme?.back || ''); style.setProperty('--theme-ink', theme?.ink || '');
  }
  function show(theme, page) {
    if (!screens[theme.id]) throw new Error(theme.script + ": TIL.theme('" + theme.id + "', …)가 없습니다.");
    const { html, start } = screens[theme.id];
    // The picker stays visible, and keeps the keyboard focus, while the css loads.
    page.innerHTML = '<div class="theme-host" style="visibility:hidden"><div class="pf-footer-theme" slot="theme" style="visibility:visible"></div></div>';
    const host = page.firstElementChild, root = host.attachShadow({ mode: 'open' });
    root.innerHTML = html + (/<slot name="theme"/.test(html) ? '' : FOOTER);
    running = new AbortController();
    const { signal } = running;
    const begin = () => { if (signal.aborted) return; host.style.visibility = ''; start(root, signal); };
    if (!theme.css) return begin();
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = theme.css; css.onload = css.onerror = begin;
    root.prepend(css);
  }
  window.TIL_THEMES = { list, frame, show, get: id => list.find(theme => theme.id === id) };
})();

/* Site header, the development-record menu and the theme picker. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT, {$,page}=kit;
  const menuLink=(id,label)=>'<a href="#'+id+'" data-menu="'+id+'">'+label+'</a>';
  $('body').insertAdjacentHTML('afterbegin','<a class="skip-link" href="#top">본문으로 바로가기</a><div class="site-header"><a class="site-brand" data-menu="home" href="#home">게임 클라이언트 포트폴리오</a><nav aria-label="주 메뉴">'+menuLink('projects','프로젝트')+menuLink('documents','이력서·문서')+'<details class="dev-menu"><summary>개발 기록</summary><div>'+menuLink('list','학습 기록')+menuLink('library','자료실')+menuLink('algorithms','알고리즘')+'</div></details></nav></div>');
  const devMenu=$('.dev-menu');
  document.addEventListener('click',e=>{if(devMenu.open&&(!devMenu.contains(e.target)||e.target.closest('a')))devMenu.open=false;});
  devMenu.addEventListener('keydown',e=>{if(e.key==='Escape'){devMenu.open=false;devMenu.querySelector('summary').focus();}});
  const themeLabels={portfolio:'포트폴리오 (기본)',journal:'학습 일지 (처음 TIL 화면)',archive:'프로젝트·기록 한눈에 (이전 홈)',editor:'언리얼 에디터',village:'타이쿤 마을'};
  const themeMenu=document.createElement('details');
  themeMenu.className='pf-settings';
  themeMenu.innerHTML='<summary aria-label="사이트 디자인 설정">디자인 <span class="pf-theme-current"></span><span aria-hidden="true">▾</span></summary><div class="pf-settings-panel" role="group" aria-label="사이트 디자인 선택"><p>디자인 스타일</p>'+Object.entries(themeLabels).map(([id,name])=>'<button type="button" data-theme-option="'+id+'" aria-pressed="false">'+name+'</button>').join('')+'<small>선택한 디자인은 이 브라우저에 저장됩니다.</small></div>';
  const settingsFooter=document.createElement('footer');
  settingsFooter.className='site-preferences';
  document.body.append(settingsFooter);
  settingsFooter.append(themeMenu);
  const syncThemeMenu=()=>{const current=window.TIL_PORTFOLIO?.theme||'portfolio';themeMenu.querySelector('.pf-theme-current').textContent=themeLabels[current]||themeLabels.portfolio;themeMenu.querySelectorAll('[data-theme-option]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeOption===current)));};
  syncThemeMenu();
  themeMenu.addEventListener('click',e=>{const button=e.target.closest('[data-theme-option]');if(!button)return;const theme=button.dataset.themeOption;if(!window.TIL_PORTFOLIO?.setTheme(theme))return;syncThemeMenu();themeMenu.open=false;if(['home','list'].includes(kit.route().type))kit.navigate();themeMenu.querySelector('summary').focus();});
  document.addEventListener('click',e=>{if(themeMenu.open&&!themeMenu.contains(e.target))themeMenu.open=false;});
  themeMenu.addEventListener('keydown',e=>{if(e.key==='Escape'){themeMenu.open=false;themeMenu.querySelector('summary').focus();}});
  $('.skip-link').addEventListener('click',e=>{e.preventDefault();page.setAttribute('tabindex','-1');page.focus();page.scrollIntoView();});
  kit.menu={
    // Highlight the current menu entry and close the development-record menu.
    select(menu){devMenu.open=false;document.querySelectorAll('[data-menu]').forEach(a=>{if(a.dataset.menu===menu)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});},
    // Pages with their own footer slot (the home page) host the theme picker; others use the floating footer.
    // Moving the picker drops keyboard focus, so give it back when the picker had it.
    placeTheme(slot=$('#sitePages:not([hidden]) .pf-footer-theme')||settingsFooter){const focused=themeMenu.contains(document.activeElement)?document.activeElement:null;if(themeMenu.parentElement!==slot)slot.append(themeMenu);settingsFooter.hidden=!settingsFooter.contains(themeMenu);focused?.focus({preventScroll:true});},
    // Move the picker out of the page before the page is cleared, so it keeps focus and stays usable while data loads.
    park(){this.placeTheme(settingsFooter);}
  };
})();

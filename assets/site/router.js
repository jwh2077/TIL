/* Hash router: picks the page for the current address and loads on-demand data first. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,records,projects,projectNames,page}=kit,S=kit.state;
  const theme=()=>window.TIL_PORTFOLIO?.theme||'portfolio';
  // Home themes that draw themselves in a shadow root; each loads its script bundle of the same name.
  const homeApps={editor:()=>window.TIL_EDITOR,village:()=>window.TIL_VILLAGE};
  let activityFailed=false;
  const isTeamPage=p=>p?.activity==='team'&&p.roles?.length&&p.work?.length;
  // Learning-record details load the library index themselves (assets/app.js).
  function needsFor(r){
    const needs=new Set();
    if(['library','material','search'].includes(r.type)||(r.type==='project'&&isTeamPage(projects.find(p=>p.id===r.id))))needs.add('library');
    if(['algorithms','algorithm','search'].includes(r.type))needs.add('algorithms');
    // The activity calendar appears only on the learning-record list. It is optional: after a failed load the list still opens.
    if(r.type==='list'&&!activityFailed)needs.add('activity');
    if(r.type==='home'&&homeApps[theme()])needs.add(theme());
    if(r.type==='home'&&theme()==='archive'){needs.add('library');needs.add('algorithms');}
    return [...needs];
  }
  function home(){
    return window.TIL_PORTFOLIO?.home?.() ?? '<h1>게임 클라이언트 포트폴리오</h1><p>홈 화면을 불러오지 못했습니다.</p><nav class="search-jumps" aria-label="자료 바로가기"><a href="#projects">프로젝트</a><a href="#list">학습 기록</a><a href="#library">자료실</a></nav>';
  }
  function navigate(){
    let r;try{r=kit.route();}catch{r={type:'home'};}
    const alias=projects.find(p=>p.aliases?.includes(r.id));if(r.type==='project'&&alias){r.id=alias.id;history.replaceState(null,'','#project='+alias.id);}
    const mergedCase=r.type==='career'&&window.TIL_SHOWCASE?.cases.find(c=>c.merged&&c.id===r.id);const mergedProject=mergedCase&&projects.find(p=>p.title===mergedCase.projectName);if(mergedProject){r={type:'project',id:mergedProject.id};history.replaceState(history.state,'','#project='+encodeURIComponent(mergedProject.id));}
    // Documents moved out of the public site (e.g. application drafts) fall back to the document list.
    if(r.type==='career'&&r.id&&!window.TIL_SHOWCASE?.has(r.id)&&!(window.TIL_CAREER_DOCUMENTS||[]).some(d=>d.id===r.id)){r={type:'documents'};history.replaceState(history.state,'','#documents');}
    kit.toc.clear();page.append($('#readingToc'));
    kit.filterBar.parkDates();kit.menu.park();
    $('#siteFilters').innerHTML='';$('#siteFilters').hidden=true;$('#sitePages').hidden=true;$('#sitePages').replaceChildren();$('#listIntro').hidden=true;S.currentKind='';
    document.body.dataset.portfolioTheme=theme();
    for(const name in homeApps)document.body.classList.toggle(name+'-home',r.type==='home'&&theme()===name);
    const needs=needsFor(r);
    if(!window.TIL_LOAD.ready(needs)){
      const hash=location.hash;
      if(!['library','material','algorithms','algorithm','list'].includes(r.type))for(const id of ['listPage','articlePage','libraryPage','algorithmPage'])$('#'+id).hidden=true;
      $('#sitePages').hidden=false;$('#sitePages').innerHTML='<p class="caption" role="status">불러오는 중…</p>';
      window.TIL_LOAD.need(needs).then(()=>{if(location.hash===hash)navigate();},error=>{if(r.type==='list'){activityFailed=true;if(location.hash===hash)navigate();return;}if(location.hash===hash){document.body.classList.remove('editor-home','village-home');$('#sitePages').innerHTML='<p role="alert">'+esc(error.message)+' 새로고침한 뒤 다시 시도해 주세요.</p>';}});
      return;
    }
    const custom=['home','projects','project','reflection','search','career','documents'].includes(r.type);
    const reading=['record','material','algorithm','project','reflection'].includes(r.type)||(r.type==='career'&&Boolean(r.id));
    document.body.classList.toggle('reading',reading);document.body.classList.toggle('listing',!reading&&!custom);
    const menu=r.type==='documents'?'documents':r.type==='career'?(window.TIL_SHOWCASE?.has(r.id)?'projects':'documents'):r.type==='home'||r.type==='search'?'home':['project','projects','reflection'].includes(r.type)?'projects':['library','material'].includes(r.type)?'library':['algorithms','algorithm'].includes(r.type)?'algorithms':'list';
    kit.menu.select(menu);
    const journal = document.body.dataset.portfolioTheme === 'journal' && ['home','list'].includes(r.type);
    document.body.classList.toggle('journal-home', journal);
    $('#listPage .topic-head').hidden = !journal;
    if(journal){
      for(const id of ['articlePage','libraryPage','algorithmPage'])$('#'+id).hidden=true;
      $('#listPage').hidden=false;
      $('#listIntro').hidden=false;
      $('#listIntro').innerHTML='<span class="journal-label">TIL</span><h1>공부하면서<br>적어둔 것들</h1><p>C++와 Unreal을 배우면서 막혔던 부분과 직접 만든 기능을 날짜별로 남겼습니다.</p><div class="journal-stats"><span>기록 '+records.length+'개</span><span>주제 '+$('#topicTotal').textContent+'개</span></div>';
      $('#listPage').prepend(kit.filterBar.dateBox);
      kit.views().record.update({query:'',tags:[]});
    }else if(custom){for(const id of ['listPage','articlePage','libraryPage','algorithmPage'])$('#'+id).hidden=true;const target=$('#sitePages');target.hidden=false;
      if(r.type==='home'){target.innerHTML=home();homeApps[theme()]?.().attach(target);}else if(r.type==='projects')target.innerHTML=kit.pages.projectList();else if(r.type==='search')target.innerHTML=kit.pages.searchPage(r.id||'');else if(r.type==='career'||r.type==='documents'){target.innerHTML=window.TIL_CAREER.render(r.type==='career'?r.id||'':'');window.TIL_CAREER.attach(target);}else{const p=projects.find(p=>p.id===r.id);if(!p||(r.type==='reflection'&&!p.reflection))target.innerHTML='<h1>글을 찾을 수 없습니다</h1><a href="#projects">프로젝트 목록으로</a>';else{target.innerHTML=r.type==='reflection'?kit.pages.reflection(p):kit.pages.projectPage(p);window.TIL_CAREER?.attach(target);if(r.type==='project'){if(S.lastProject!==p.id)S.projectFilter={query:'',tags:[],from:'',to:'',sort:'asc'};S.lastProject=p.id;kit.filterBar.filters('project',$('#projectFilterSlot'));kit.filterBar.apply({});}}}
    }else if(!reading){const kind=menu==='library'?'material':menu==='algorithms'?'algorithm':'record';$('#listIntro').hidden=false;$('#listIntro').innerHTML=`<h1>${kind==='record'?'학습 기록':kind==='material'?'자료실':'알고리즘'}</h1><p class="intro">${kind==='record'?'프로젝트 작업과 공부한 과정을 날짜별로 모았습니다.':kind==='material'?'분야를 선택하거나 함수·개념 이름으로 검색하세요.':'풀이 과정과 제출 결과를 남긴 기록입니다. 미완성 문제도 함께 표시합니다.'}</p>`;$('#siteFilters').hidden=false;kit.filterBar.filters(kind,$('#siteFilters'));}
    kit.menu.placeTheme();
    // Asynchronous readers build the outline when the current article is ready.
    if(reading&&custom)kit.toc.build();
    const recordMeta=r.type==='record'?records.find(x=>x.id===r.id):null;const p=recordMeta&&projects.find(p=>projectNames(p).includes(recordMeta.project));if(p&&!$('#articlePage .project-return'))$('#backToList').insertAdjacentHTML('afterend',`<a class="source project-return" href="#project=${p.id}">${esc(p.title)}로 →</a>`);else if(!p)$('#articlePage .project-return')?.remove();else if(p){const a=$('#articlePage .project-return');a.href='#project='+p.id;a.textContent=p.title+'로 →';}
    document.title=(r.type==='project'||r.type==='reflection'?(r.type==='reflection'?projects.find(p=>p.id===r.id)?.reflection?.title:projects.find(p=>p.id===r.id)?.title)||'프로젝트':{home:'홈',projects:'프로젝트',list:'학습 기록',library:'자료실',algorithms:'알고리즘',career:window.TIL_CAREER_DOCUMENTS?.find(d=>d.id===r.id)?.title||window.TIL_SHOWCASE?.cases.find(c=>c.id===r.id)?.title||'문서',documents:'문서',search:'전체 검색'}[r.type]||'학습 기록')+' · 게임 클라이언트 포트폴리오';
    const saved=r.type==='search'&&history.state?.searchReturn;
    const result=saved?.hash===location.hash&&Array.from(page.querySelectorAll('a.search-result')).find(link=>link.hash===saved.href);
    window.scrollTo({top:result?saved.y:0,behavior:'instant'});
    if(result)result.focus({preventScroll:true});
  }
  kit.navigate=navigate;
  window.addEventListener('hashchange',navigate);navigate();
})();

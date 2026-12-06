/* Site-wide search page and the return position for its results. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,records,projects,section}=kit;
  const sitePages=$('#sitePages');
  function searchPage(query){
    const normalize=window.TIL_FILTERS.searchText;
    const q=normalize(query);
    function matches(item,kind){
      const fields=[item.title,item.summary,item.project,...window.TIL_FILTERS.tags(item,kind)];
      if(kind==='project')fields.push(item.technology,item.role_summary,...(item.roles||[]));
      return normalize(fields.join(' ')).includes(q);
    }
    const groups=[
      ['프로젝트','project',projects.filter(item=>matches(item,'project'))],
      ['학습 기록','record',records.filter(item=>matches(item,'record'))],
      ['알고리즘','algorithm',kit.algorithms().filter(item=>matches(item,'algorithm'))],
      ['자료실','material',kit.materials().filter(item=>kit.views().material.matchesPublication(item)&&kit.views().material.matchesQuery(item,q))],
      ['문서','career',window.TIL_CAREER.matchingDocuments(q)]
    ];
    const header='<header><h1>전체 검색</h1><p class="intro">“'+esc(query)+'” 검색 결과</p></header>';
    const form='<form id="globalSearch"><label class="sr-only" for="globalQuery">전체 자료 검색</label><input id="globalQuery" type="search" required value="'+esc(query)+'"><button class="button">검색</button></form>';
    const jumps=groups.filter(([, ,items])=>items.length).map(([title,kind,items])=>
      '<button class="section-jump" data-scroll="search-'+kind+'">'+title+' '+items.length+'</button>');
    const sections=groups.map(([title,kind,items])=>section('search-'+kind,title+' · '+items.length+'개',
      items.map(item=>'<a class="search-result" href="#'+kind+'='+encodeURIComponent(item.id)+'">'+esc(item.title)+' →</a>').join('')||'<p class="caption">검색 결과가 없습니다.</p>'));
    return header+form+(jumps.length?'<nav class="search-jumps" aria-label="검색 결과 분류">'+jumps.join('')+'</nav>':'')+sections.join('');
  }
  sitePages.addEventListener('click',event=>{
    const link=event.target.closest('a.search-result');
    if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
      history.replaceState({...history.state,searchReturn:{hash:location.hash,href:link.hash,y:window.scrollY}},'');
    }
  });
  sitePages.addEventListener('submit',e=>{if(e.target.id==='globalSearch'){e.preventDefault();const q=$('#globalQuery').value.trim();if(q)location.hash='search='+encodeURIComponent(q);}});
  kit.pages.searchPage=searchPage;
})();

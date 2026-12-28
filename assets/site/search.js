/* Site-wide search page and the return position for its results. */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,section}=kit,TIL=window.TIL;
  const sitePages=$('#sitePages');
  function searchPage(query){
    const found=TIL.search(query),groups=TIL.kinds.map(({id,title})=>({id,title,items:found.filter(item=>item.kind===id)}));
    const header='<header><h1>전체 검색</h1><p class="intro">“'+esc(query)+'” 검색 결과</p></header>';
    const form='<form id="globalSearch"><label class="sr-only" for="globalQuery">전체 자료 검색</label><input id="globalQuery" type="search" required value="'+esc(query)+'"><button class="button">검색</button></form>';
    const jumps=groups.filter(({items})=>items.length).map(({id,title,items})=>
      '<button class="section-jump" data-scroll="search-'+id+'">'+title+' '+items.length+'</button>');
    const sections=groups.map(({id,title,items})=>section('search-'+id,title+' · '+items.length+'개',
      items.map(item=>'<a class="search-result" href="'+esc(item.link)+'">'+esc(item.title)+' →</a>').join('')||'<p class="caption">검색 결과가 없습니다.</p>'));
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

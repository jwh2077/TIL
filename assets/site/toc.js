/* Floating outline for reading pages (records, library notes, algorithms, projects, documents). */
(() => {
  'use strict';
  const kit=window.TIL_SITE_KIT,{$,esc,page,route}=kit;
  let tocObserver;
  let selectedTocY=null,tocOwner=null,tocHash='',tocTargets=new Map();
  function clearToc(){
    selectedTocY=null;tocObserver?.disconnect();tocObserver=null;tocOwner=null;tocHash='';tocTargets.clear();
    const toc=$('#readingToc');toc.hidden=true;toc.open=false;toc.querySelector('nav').replaceChildren();
  }
  function buildToc(expectedHash=location.hash){
    if(expectedHash!==location.hash)return;
    clearToc();const toc=$('#readingToc');
    if(!document.body.classList.contains('reading'))return;
    const type=route().type;
    const selector={record:'#articlePage',material:'#libraryPage',algorithm:'#algorithmPage',project:'#sitePages',reflection:'#sitePages',career:'#sitePages'}[type];
    const content=selector&&$(selector);
    if(!content||content.hidden)return;
    const slot=type==='project'&&content.querySelector('#projectTocSlot');
    (slot||page).append(toc);
    const pageTitle=content.querySelector('h1,#detailTitle');if(pageTitle)document.title=pageTitle.textContent+' · 게임 클라이언트 포트폴리오';
    const headings=[...content.querySelectorAll('.project-section>h2,.work-block>h3,.team-work-heading,.material-section>h2,.material-section>.vector-demo-heading>h2,.material-section>h3,.note-body>h3,.note-body>h4,.section>h3,.related>h3')];
    if(headings.length<(content.id==='libraryPage'?2:3))return;
    toc.hidden=false;toc.open=!matchMedia('(max-width:800px)').matches&&!content.querySelector('.work-topic');
    const targets=headings.map((h,i)=>{if(!h.id)h.id=content.id+'-heading-'+i;return h;});
    tocOwner=content;tocHash=expectedHash;tocTargets=new Map(targets.map(h=>[h.id,h]));
    const tocButton=h=>`<button type="button" ${h.matches('.material-section>h3,.team-work-heading,.note-body>h4')?'class="toc-child" ':''}data-scroll="${h.id}">${esc(h.textContent)}</button>`;
    const material=content.id==='libraryPage'&&kit.materials().find(r=>r.title===pageTitle?.textContent);
    function sectionToc(items,expanded=true) {
      let html='';
      for(let i=0;i<items.length;i++){
        const heading=items[i];
        const section=heading.closest('.material-section');
        if(heading.tagName==='H2'&&items[i+1]?.matches('.material-section>h3')&&items[i+1].closest('.material-section')===section){
          let children='';
          while(items[i+1]?.matches('.material-section>h3')&&items[i+1].closest('.material-section')===section)children+=tocButton(items[++i]);
          html+=`<details ${expanded?'open':''}><summary>${tocButton(heading)}</summary>${children}</details>`;
        }else html+=tocButton(heading);
      }
      return html;
    }
    if(material?.toc_groups?.length){
      const groups=window.TIL_MATERIAL_VIEW.groupedSections(material);
      const sections=[...content.querySelectorAll('.material-section')].slice(0,material.outline.length);
      const sectionTargets=sections.map(section=>targets.filter(h=>section.contains(h)));
      toc.querySelector('nav').innerHTML=groups.map((g,i)=>`<details ${i===0?'open':''}><summary>${esc(g.title||'목차')}</summary>${g.sections.map(s=>sectionToc(sectionTargets[s.index]||[],false)).join('')}</details>`).join('')+targets.filter(h=>!sections.includes(h.closest('.material-section'))).map(tocButton).join('');
    }else toc.querySelector('nav').innerHTML=material?sectionToc(targets):targets.map(tocButton).join('');
    tocObserver=new IntersectionObserver(()=>{
      if(tocOwner!==content||location.hash!==expectedHash||selectedTocY===window.scrollY)return;
      const top=$('.site-header').getBoundingClientRect().bottom+16;
      const current=targets.filter(h=>h.getBoundingClientRect().top<=top).at(-1)||targets[0];
      highlightToc(current.id);
    },{rootMargin:'-12% 0px -65% 0px'});
    targets.forEach(h=>tocObserver.observe(h));
  }
  function highlightToc(id){
    const nav=$('#readingToc nav');
    const button=nav.querySelector('[data-scroll="'+CSS.escape(id)+'"]');
    if(!button)return;
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    button.setAttribute('aria-current','location');
    for(let group=button.closest('nav details');group;group=group.parentElement.closest('nav details'))group.open=true;
  }
  $('#readingToc').addEventListener('click',event=>{
    const button=event.target.closest('[data-scroll]');
    const target=tocTargets.get(button?.dataset.scroll);
    if(!target||tocHash!==location.hash||!tocOwner?.contains(target))return;
    event.preventDefault();
    event.stopPropagation();
    highlightToc(target.id);
    target.setAttribute('tabindex','-1');
    target.scrollIntoView({behavior:'instant'});
    target.focus({preventScroll:true});
    selectedTocY=window.scrollY;
  });
  // Build after every hashchange listener has run: a cached article can be ready before the router clears the old outline.
  window.TIL_SITE={articleLoading:clearToc,articleReady(){const hash=location.hash;setTimeout(()=>buildToc(hash));}};
  kit.toc={clear:clearToc,build:buildToc};
})();

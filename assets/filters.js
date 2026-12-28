/* Filters shared by the list pages. Topic names and tags that mean the same come from the library (data/topics.js). */
(() => {
  const TIL=window.TIL,{searchText,tag:normalizeAlgorithmTag}=TIL;
  const labels=Object.fromEntries(TIL.topics.map(topic=>[topic.id,topic.title]));
  const algorithmTagLabel=t=>({DFS:'DFS · 깊이 우선 탐색',BFS:'BFS · 너비 우선 탐색',DP:'DP · 동적 계획법'})[normalizeAlgorithmTag(t)]||normalizeAlgorithmTag(t);
  function algorithmTagGroups(values) {
    const sites=new Set(window.TIL_TOPICS.sites);
    const techniques=new Set(['DFS','BFS','DP','백트래킹','정렬','완전 탐색','선형 탐색','이진 탐색','경로 탐색','탐색','재귀','그리디','시뮬레이션','구현']);
    const structures=new Set(['배열','2차원 배열','문자열','스택','큐','트리','이진 트리','해시','vector']);
    const groups=[{title:'문제 사이트',expanded:true,tags:[]},{title:'풀이 기법',expanded:true,tags:[]},{title:'자료구조',expanded:false,tags:[]},{title:'세부 개념',expanded:false,tags:[]}];
    for(const t of [...new Set(values.map(normalizeAlgorithmTag))])groups[sites.has(t)?0:techniques.has(t)?1:structures.has(t)?2:3].tags.push(t);
    return groups.filter(g=>g.tags.length);
  }
  // Notes and problems are also found by the name of their topic.
  const tags=(r,kind)=>[...new Set([...(r.tags||[]),...(kind==='material'?(r.topics||[r.topic]).filter(Boolean).map(t=>labels[t]||t):kind==='algorithm'?[labels[r.group]||r.group]:[])].map(TIL.tag))];
  const categories=Object.fromEntries(TIL.topics.filter(topic=>topic.id===topic.field).map(topic=>[topic.id,topic.title]));
  // The field an item belongs to. kind is the name in its address: record, material or algorithm.
  const categoryOf=(r,kind)=>TIL.topic(TIL.get(kind+':'+r.id)?.topic)?.field||'';
  function matches(r,state,kind) {
    if(state.category&&state.category!=='all'&&categoryOf(r,kind)!==state.category)return false;
    if(state.from&&state.to&&state.from>state.to)return false;
    if((state.from||state.to)&&(!r.date||(state.from&&(r.date_end||r.date)<state.from)||(state.to&&r.date>state.to)))return false;
    if(!(state.tags||[]).every(t=>tags(r,kind).includes(TIL.tag(t))))return false;
    if(kind==='record'&&state.query&&!searchText([r.title,r.summary,r.project,...tags(r,kind)].join(' ')).includes(searchText(state.query)))return false;
    return true;
  }
  function compare(a,b,sort='desc'){if(!a.date||!b.date)return !a.date&&!b.date?0:!a.date?1:-1;return (sort==='asc'?1:-1)*a.date.localeCompare(b.date);}
  window.TIL_FILTERS={searchText,tags,matches,compare,labels,categories,categoryOf,normalizeAlgorithmTag,algorithmTagLabel,algorithmTagGroups};
})();

(() => {
  'use strict';
  const { records, cities, simplify } = window.ATLAS;
  const byId = new Map(records.map(r => [r.id, r]));
  const $ = id => document.getElementById(id);
  const allViews = ['map', 'directory', 'guide'];
  const layers = {
    all: ['全部圖層', '#efb474', 'atlas'],
    company: ['AI 企業', '#f2b57a', 'spark'],
    compute: ['算力基建', '#8dcabc', 'server'],
    university: ['211 高校', '#aebee8', 'cap'],
    research: ['研究機構', '#c4a3d9', 'lab'],
    tech: ['科技公司', '#81c0d4', 'building'],
    chips: ['AI 晶片', '#d7cc8b', 'chip'],
    open: ['開源生態', '#a6cd90', 'code'],
    data: ['資料與評測', '#91cbde', 'index'],
    service: ['備案與登記', '#d5a7a2', 'book'],
    education: ['AI 本科', '#9bc5ba', 'cap']
  };
  const paths = {
    atlas:'<path d="m2 10 10-6 10 6-10 6z M2 14l10 6 10-6 M6 10l6-3.5 6 3.5-6 3.5z"/>',
    map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2z M8 3v15 M16 6v15"/>',
    index:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8 M8 12h8 M8 16h5"/>',
    book:'<path d="M12 6C8 3 5 3 2 4v14c4-1 7-.5 10 2 3-2.5 6-3 10-2V4c-3-1-6-.9-10 2zm0 0v14"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
    sliders:'<path d="M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
    target:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><circle cx="12" cy="12" r="3.5"/>',
    city:'<path d="M3 21h18M5 21V9h6v12m0-15 7-3v18 M7.5 12v1m0 2v1m7-8v1m0 3v1m0 3v1"/>',
    pin:'<path d="M19.5 9.5c0 5-7.5 11.5-7.5 11.5S4.5 14.5 4.5 9.5a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    spark:'<path d="m12 3 2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8Z"/>',
    server:'<rect x="3" y="4" width="18" height="6" rx="1.7"/><rect x="3" y="14" width="18" height="6" rx="1.7"/><path d="M7 7h1m-1 10h1m4-10h5m-5 10h5"/>',
    cap:'<path d="m2 9 10-5 10 5-10 5z M6 11v5c3 3 9 3 12 0v-5m4-2v7"/>',
    lab:'<path d="M9 3h6m-5 0v7l-6 9q-.8 2 2 2h12q2.8 0 2-2l-6-9V3M8 15h8"/>',
    building:'<path d="M3 21h18M5 21V7l8-4v18m0-11h6v11M8 9h2m-2 4h2m-2 4h2m5-4h1m-1 4h1"/>',
    chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M9 18v4m6-4v4"/><rect x="10" y="10" width="4" height="4"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18"/>',
    next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[key]+'</svg>';
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const ext = (url,title) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
  document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon));
  const state = {view:'map',types:new Set(),province:'',cityFilter:'',subtype:'',query:'',city:'杭州',record:null,limit:45};
  const cityNames = Object.keys(cities);
  const selectedLayer = () => state.types.size===1 ? [...state.types][0] : 'all';
  const typeMatch = r => !state.types.size || state.types.has(r.type);
  const activeRows = () => {
    const terms=queryWords(state.query);
    return records.filter(r => typeMatch(r) && (!state.province || state.province===r.province)
      && (!state.cityFilter || state.cityFilter===r.city) && (!state.subtype || state.subtype===r.subtype)
      && (!terms.length || matches(searchText.get(r.id),terms)));
  };
  const counts = () => {
    const totals = {};
    for(const row of activeRows()) totals[row.city]=(totals[row.city]||0)+1;
    return totals;
  };
  window.atlasUI = {get selectedCity(){return state.city},get layer(){return selectedLayer()},counts,pickCity:name=>selectCity(name,false)};
  const norm = s => [...String(s).normalize('NFKC').toLowerCase()].map(c=>simplify[c]||c).join('').replace(/[\s·・.\-·]/g,'');
  const searchText = new Map(records.map(r => [r.id,norm([r.name,r.city,cities[r.city].pinyin,r.province,r.subtype,layers[r.type][0],r.summary,r.provider,r.originalName,r.filing,r.date].filter(Boolean).join(' '))]));
  const aliases = {'芯片':'晶片','数据中心':'數據中心','互联网':'互聯網','人工智慧':'人工智能','开源模型':'開放權重','阿里云':'阿里巴巴','英伟达':'英偉達','算力中心':'算力基建','大學':'大学'};
  const queryWords = text => text.trim().split(/\s+/).filter(Boolean).map(term=>{
    const key=norm(term);
    const alias=Object.keys(aliases).find(a=>norm(a)===key);
    return alias?[key,norm(aliases[alias])]:[key];
  });
  const matches = (str,terms) => terms.every(forms=>forms.some(word=>str.includes(word)));
  const mark = (type,cls) => '<span class="'+cls+'" style="--tone:'+layers[type][1]+'">'+icon(layers[type][2])+'</span>';
  const chevron = '<i class="row-chevron">'+icon('next')+'</i>';
  const rowButton = r => '<button class="record-row" data-record="'+r.id+'">'+mark(r.type,'mark')+'<span class="txt"><strong>'+esc(r.name)+'</strong><small>'+esc(r.provider || r.subtype)+'</small></span>'+chevron+'</button>';
  function renderLayers(){
    $('layers').innerHTML=Object.entries(layers).map(([id,[title,color,glyph]])=>{
      const active=id==='all'?!state.types.size:state.types.has(id);
      return '<button data-layer="'+id+'" title="'+title+' · 可複選" class="filter'+(active?' active':'')+'" aria-pressed="'+active+'">'+(id==='all'?'<i>'+icon(glyph)+'</i>':'<span class="swatch" style="--tone:'+color+'"></span>')+title+'</button>';
    }).join('');
  }
  function setOptions(id,rows,field,value,allLabel){
    const fields=new Set(rows.map(row=>row[field]));
    if(value)fields.add(value);
    const options=[...fields].sort((a,b)=>a.localeCompare(b,'zh-Hans-CN'));
    $(id).innerHTML='<option value="">'+allLabel+'</option>'+options.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
    $(id).value=value;
  }
  function renderFacets(){
    const types=records.filter(typeMatch);
    const regional=types.filter(r=>!state.province||r.province===state.province);
    setOptions('directory-province',types,'province',state.province,'全部省區');
    setOptions('filter-city',regional,'city',state.cityFilter,'全部城市');
    setOptions('filter-subtype',regional.filter(r=>!state.cityFilter||r.city===state.cityFilter),'subtype',state.subtype,'全部細分類');
    $('directory-search').value=state.query;
    $('clear-filters').disabled=!(state.types.size||state.province||state.cityFilter||state.subtype||state.query);
  }
  const emptyPanel = () => '<div class="filter-empty"><h2>沒有符合的條目</h2><p>試試較短的關鍵字，或放寬地區與類別條件。</p><button data-clear="all">清除全部篩選</button></div>';
  function cityPanel(){
    const name=state.city, city=cities[name];
    const rows=activeRows().filter(r=>r.city===name);
    const featured=['DeepSeek 深度求索','阿里巴巴 Alibaba','通義千問 Qwen','浙江大學'];
    const rank=r=>featured.includes(r.name)?featured.indexOf(r.name):featured.length;
    rows.sort((a,b)=>rank(a)-rank(b));
    const isHangzhou=name==='杭州';
    const caption=isHangzhou?'西湖風景意象':'城市定位';
    const img=isHangzhou?'<img src="'+(window.ATLAS_ASSETS?.hangzhou||'hangzhou.webp')+'" alt="西湖與雷峰塔的版畫風格插畫">':'<span class="cross-marker"></span>';
    const style=isHangzhou?'':' style="background-position:0 0,calc(50% + '+(380-760*city.point[0]/4905)+'px) calc(50% + '+(325.4-760*city.point[1]/4905)+'px)"';
    let intro='';
    if(isHangzhou && $('clear-filters').disabled) intro='<p class="city-description">從深度求索、通義千問的大模型，到宇樹科技的機器人，沿著杭州的條目探索軟體與硬體的交會。</p>';
    return '<div class="section-eyebrow"><i>'+icon('city')+'</i>城市檔案<small>CITY PROFILE</small></div><div class="city-head"><div><h2>'+esc(name)+'</h2><span class="roman">'+esc(city.pinyin.toUpperCase())+'</span></div><span class="region"><i>'+icon('pin')+'</i>'+esc(city.province)+'</span></div>'+
    '<figure class="portrait '+(!isHangzhou?'geo-portrait':'')+'"'+style+'>'+img+'<figcaption class="photo-caption">'+caption+'</figcaption></figure>'+intro+
    '<div class="stats"><div><strong>'+rows.length+'</strong><span>收錄條目</span></div><div><strong>'+new Set(rows.map(r=>r.type)).size+'</strong><span>主題圖層</span></div></div>'+
    '<div class="items-heading"><h3>城市條目</h3><small>LOCAL INDEX</small></div>'+rows.slice(0,18).map(rowButton).join('')+(rows.length>18?'<button class="show-city" data-city-list="'+esc(name)+'">查看本城全部 '+rows.length+' 項</button>':'');
  }
  function recordPanel(r){
    const related=activeRows().filter(x=>x.city===r.city && x.id!==r.id).sort((a,b)=>Number(b.type===r.type)-Number(a.type===r.type)).slice(0,4);
    return '<button class="panel-back" data-city="'+esc(r.city)+'"><i>'+icon('back')+'</i>返回'+esc(r.city)+'城市檔案</button>'+mark(r.type,'detail-symbol')+
      '<h2 class="record-title">'+esc(r.name)+'</h2><div class="record-sub">'+layers[r.type][0]+' · '+esc(r.subtype)+'</div><p class="detail-text">'+esc(r.summary)+'</p>'+
      '<dl class="record-meta"><div><dt>地圖位置</dt><dd>'+esc(r.province===r.city?r.city:r.province+' · '+r.city)+'</dd></div><div><dt>定位精度</dt><dd>城市代表點</dd></div>'+[['公告名稱',r.originalName],['公告單位',r.provider],['公告編號',r.filing],['公告表列日期',r.date]].filter(([,v])=>v).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><div class="source-card"><small>資料來源</small>'+ext(r.url,r.sourceTitle)+(r.locationSource?ext(r.locationSource,'單位所在地依據'):'')+'</div>'+
      (related.length?'<div class="items-heading related"><h3>同城條目</h3></div>'+related.map(rowButton).join(''):'');
  }
  function refreshMap(){
    const visible=activeRows();
    $('map-title').textContent=state.types.size===1?layers[selectedLayer()][0]+'地圖':state.types.size?'多圖層地圖':'AI 生態地圖';
    $('map-summary').innerHTML='顯示 <b>'+visible.length+'</b> 項條目 <span aria-hidden="true"> · </span> <b>'+Object.keys(counts()).length+'</b> 個城市與地區';
    $('panel').innerHTML='<div class="panel-body">'+(!visible.length?emptyPanel():state.record==null?cityPanel():recordPanel(byId.get(state.record)))+'</div>';
    $('panel').scrollTop=0;
    window.atlasMap?.draw();
  }
  function setView(view){
    state.view=view;
    allViews.forEach(v=>$(v+'-view').hidden=v!==view);
    document.querySelectorAll('.nav-item').forEach(el=>{
      el.classList.toggle('current',el.dataset.view===view);
      if(el.dataset.view===view)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
    });
    $('filterbar').hidden=view==='guide';
    $('scale').hidden=view!=='map';
    $('footer-mode').textContent={map:'城市級定位',directory:'主題與地區索引',guide:'資料來源與收錄口徑'}[view];
    closeSearch();
    if(view==='directory') renderDirectory();
    if(view==='map') refreshMap();
  }
  function mobilePanel(){
    if(matchMedia('(max-width:780px)').matches) requestAnimationFrame(()=>$('panel').scrollIntoView({block:'start'}));
  }
  function selectCity(name,locate){
    if(!cities[name])return;
    if(!counts()[name])return;
    state.city=name;state.record=null;
    renderLayers();setView('map');
    if(locate)window.atlasMap?.reveal(name);
    mobilePanel();
  }
  function selectRecord(id,locate){
    const r=byId.get(id);
    if(!r)return;
    if(!activeRows().some(row=>row.id===id))return;
    state.city=r.city;state.record=id;
    renderLayers();setView('map');
    if(locate)window.atlasMap?.reveal(r.city);
    mobilePanel();
  }
  function applyFilters({locate=false}={}){
    state.record=null;state.limit=45;
    const tally=counts();
    if(!tally[state.city])state.city=Object.keys(tally).sort((a,b)=>tally[b]-tally[a])[0]||null;
    renderLayers();renderFacets();closeSearch();
    if(state.view==='directory')renderDirectory();
    else {
      refreshMap();
      if(locate && state.cityFilter && state.city)window.atlasMap?.reveal(state.city);
      else window.atlasMap?.reset();
    }
  }
  function selectLayer(layer){
    if(layer==='all')state.types.clear();
    else if(state.types.has(layer))state.types.delete(layer);
    else state.types.add(layer);
    if(state.types.size===Object.keys(layers).length-1)state.types.clear();
    applyFilters();
  }
  function clearFilters(){
    state.types.clear();Object.assign(state,{query:'',province:'',cityFilter:'',subtype:'',city:'杭州'});
    applyFilters();
  }
  function renderDirectory(){
    const rows=activeRows();
    $('directory-total').textContent=rows.length+' 項條目';
    $('directory-list').innerHTML=rows.slice(0,state.limit).map(r=>'<button class="dir-row" data-record="'+r.id+'">'+mark(r.type,'index-mark')+'<span><strong>'+esc(r.name)+'</strong><small>'+esc(r.provider || r.subtype)+'</small></span><span class="dir-category" style="--tone:'+layers[r.type][1]+'">'+layers[r.type][0]+'</span><span class="dir-city">'+esc(r.city)+'</span>'+chevron+'</button>').join('')||'<p class="empty">沒有符合的條目。可更換圖層、地區或搜尋詞。</p>';
    $('more-records').hidden=rows.length<=state.limit;
  }
  function closeSearch(){
    $('search-results').hidden=true;
    $('search').setAttribute('aria-expanded','false');
  }
  function updateSearch(){
    const raw=$('search').value.trim();
    if(!raw){closeSearch();return;}
    const terms=queryWords(raw), k=norm(raw);
    const candidates=activeRows();
    const foundCities=[...new Set(candidates.map(r=>r.city))].filter(n=>matches(norm(n+' '+cities[n].pinyin),terms)).slice(0,3);
    const rows=candidates.filter(r=>matches(searchText.get(r.id),terms)).sort((a,b)=>Number(norm(b.name).includes(k))-Number(norm(a.name).includes(k))).slice(0,8-foundCities.length);
    const results=foundCities.map(n=>'<button data-find-city="'+esc(n)+'"><i>'+icon('pin')+'</i><strong>'+esc(n)+'</strong><small>城市檔案</small></button>').concat(rows.map(r=>'<button data-find-record="'+r.id+'"><span class="swatch" style="--tone:'+layers[r.type][1]+'"></span><strong>'+esc(r.name)+'</strong><small>'+esc(r.city)+'</small></button>'));
    $('search-results').innerHTML=results.join('')||'<p>目前篩選範圍內沒有符合「'+esc(raw)+'」的條目。</p>';
    $('search-results').hidden=false;$('search').setAttribute('aria-expanded','true');
  }
  function guide(){
    const countsList=Object.keys(layers).filter(k=>k!=='all').map(k=>layers[k][0]+' '+records.filter(r=>r.type===k).length+' 項').join('、');
    $('guide-body').innerHTML='<div class="guide-stats"><span><strong>'+records.length+'</strong>條目</span><span><strong>'+cityNames.length+'</strong>城市與地區</span><span><strong>'+(Object.keys(layers).length-1)+'</strong>圖層</span></div>'+
    '<section><h3>收錄範圍</h3><p>'+countsList+'。企業、設施及研究機構選錄有公開資料可查的代表案例。城市數字反映本圖收錄量。</p></section>'+
    '<section><h3>地點與項目如何相連</h3><p>標記按城市彙總。企業依條目所述總部或主要辦公地定位。開放權重模型、框架與評測平台按發起團隊所在城市入圖。組織及其項目各有獨立條目，可分別查到公司和技術文件。</p><p>算力圖層涵蓋「東數西算」十個國家數據中心集群，以及具名的數據中心、智算中心和超算中心。跨城市集群以代表城市顯示，各條目說明其範圍。</p></section>'+
    '<section><h3>211 高校的名單口徑</h3><p>依教育部原「211 工程」名單的 112 個名稱編錄。中國地質大學、中國礦業大學及中國石油大學各按兩所現行辦學實體分列，合計 115 筆。其餘異地校區併入學校條目。具備 AI 課程或研究來源的學校，另附教研實例。</p><p>'+ext('https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html','教育部原「211 工程」學校名單')+'</p></section>'+
    '<section><h3>備案服務與登記應用</h3><p>本圖選錄表列日期介於 2024 年 9 月 1 日與 2025 年 8 月 31 日、且能定位到城市的紀錄，保留公告中的名稱、提供單位、編號及表列日期。用「細分類」可分別查看完成備案的生成式 AI 服務，以及直接調用已備案模型、在地方登記的應用。條目依明確可辨的單位城市或直轄市屬地定位。公告日期與狀態以所附批次為準。</p><p>'+ext('https://www.cac.gov.cn/2024-04/02/c_1713729983803145.htm','國家網信辦各批次名錄')+'</p></section>'+
    '<section><h3>人工智能本科與技術資料</h3><p>AI 本科圖層選錄原 211 名單以外，在教育部 2019 年度專業備案文件中列有人工智能專業（080717T），且能與 2026 年高校名單核對校名與所在地的院校。每筆附原件頁碼和序號。資料與評測圖層按發起團隊收錄具名資料集和評測基準，各項使用條件見來源。</p><p>'+ext('https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202606/t20260618_1441074.html','教育部全國高等學校名單')+'</p></section>'+
    '<section><h3>底圖與地形</h3><p>沿用《山河圖志》的城市參考點與 Albers 等積投影。底圖採 GeoJSON.CN 省界、NOAA ETOPO 2022 高程及 Natural Earth 水系，並附南海諸島圖。杭州城市檔案配有 AI 生成的西湖意象插畫。</p><p>'+ext('https://geojson.cn/data/atlas/china','GeoJSON.CN')+'　'+ext('https://www.ncei.noaa.gov/products/etopo-global-relief-model','NOAA ETOPO')+'　'+ext('https://www.naturalearthdata.com/','Natural Earth')+'</p></section>'+
    '<section><h3>查閱與操作</h3><p>主題圖層可以複選，符合任一所選圖層的條目都會顯示。省區、城市、細分類及關鍵字可疊加使用。地圖標記、名錄與搜尋會共同套用目前條件。點城市可讀取符合條件的條目。拖曳或使用方向鍵平移，滾輪、雙指或加減鍵縮放，Home 鍵返回全圖。按 / 搜尋，支援繁簡中文、城市拼音與條目收錄的英文名稱。各條目的「資料來源」可開啟原文。</p></section>';
  }
  $('directory-province').addEventListener('change',()=>{state.province=$('directory-province').value;state.cityFilter='';applyFilters();});
  $('filter-city').addEventListener('change',()=>{state.cityFilter=$('filter-city').value;applyFilters({locate:true});});
  $('filter-subtype').addEventListener('change',()=>{state.subtype=$('filter-subtype').value;applyFilters();});
  $('directory-search').addEventListener('input',()=>{state.query=$('directory-search').value;applyFilters();});
  $('clear-filters').addEventListener('click',clearFilters);
  $('more-records').addEventListener('click',()=>{state.limit+=45;renderDirectory();});
  $('search').addEventListener('input',updateSearch);
  $('search').addEventListener('focus',updateSearch);
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!event.target.closest('.global-search'))closeSearch();
    if(!button)return;
    const d=button.dataset;
    if(d.view){setView(d.view);window.scrollTo(0,0);}
    else if(d.layer)selectLayer(d.layer);
    else if(d.clear)clearFilters();
    else if(d.cityList){state.cityFilter=d.cityList;state.limit=45;renderFacets();setView('directory');window.scrollTo(0,0);}
    else if(d.findCity||d.findRecord!==undefined){
      $('search').value='';$('search').blur();
      if(d.findCity)selectCity(d.findCity,true);else selectRecord(Number(d.findRecord),true);
    }else if(d.city)selectCity(d.city,false);
    else if(d.record!==undefined)selectRecord(Number(d.record),state.view==='directory');
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName)){event.preventDefault();$('search').focus();return;}
    if(event.key==='Escape'){closeSearch();if(event.target.closest('.global-search'))$('search').focus({preventScroll:true});closeSearch();return;}
    if($('search-results').hidden||!event.target.closest('.global-search'))return;
    const options=[...$('search-results').querySelectorAll('button')];
    if(!options.length)return;
    const i=options.indexOf(document.activeElement);
    if(event.key==='Enter'&&event.target===$('search')){event.preventDefault();options[0].click();}
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();options[(i+(event.key==='ArrowDown'?1:-1)+options.length)%options.length].focus();}
  });
  document.querySelector('.global-search').addEventListener('focusout',event=>{if(!event.currentTarget.contains(event.relatedTarget))closeSearch();});
  document.documentElement.style.setProperty('--terrain','url("'+(window.ATLAS_ASSETS?.terrain||'terrain.webp')+'")');
  renderLayers();renderFacets();guide();setView('map');
})();

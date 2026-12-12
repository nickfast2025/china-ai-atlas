(() => {
  'use strict';
  const { records, cities, simplify } = window.ATLAS;
  const L = window.atlasLocale;
  const { t, city, province, subtype } = L;
  const recordName = r => L.en ? r.nameEn || r.name : r.name;
  const entrySummary = r => L.en ? r.summaryEn || r.summary : r.summary;
  const layerName = key => t(layers[key][0]);
  const byId = new Map(records.map(r => [r.id, r]));
  const $ = id => document.getElementById(id);
  const allViews = ['map', 'directory', 'guide'];
  const layers = {
    all: ['全部图层', '#efb474', 'atlas'],
    company: ['AI 企业', '#f2b57a', 'spark'],
    capital: ['融资与上市', '#e8c064', 'trend'],
    application: ['产业应用', '#edac9a', 'industry'],
    compute: ['算力基建', '#8dcabc', 'server'],
    university: ['211 高校', '#bab1e9', 'cap'],
    research: ['研究机构', '#c4a3d9', 'lab'],
    tech: ['科技公司', '#e3a388', 'building'],
    chips: ['AI 芯片', '#8dc9db', 'chip'],
    open: ['开源生态', '#a6cd90', 'code'],
    data: ['数据与评测', '#bccc92', 'index'],
    service: ['备案与登记', '#d5a7a2', 'book'],
    education: ['AI 高教', '#dba9c9', 'cap']
  };
  const families = {
    enterprise: {name:['企业与资本','Companies & capital'], color:'#edb573', glyph:'building', children:['company','tech','capital']},
    academia: {name:['高校与科研','Education & research'], color:'#c6abe0', glyph:'cap', children:['university','education','research']},
    infrastructure: {name:['算力与芯片','Computing & chips'], color:'#8ecad3', glyph:'server', children:['compute','chips']},
    resources: {name:['开源与数据','Open source & data'], color:'#a9cb93', glyph:'code', children:['open','data']},
    practice: {name:['应用与备案','Applications & filings'], color:'#e0aaa1', glyph:'industry', children:['application','service']}
  };
  let expandedFamily = '';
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
    industry:'<path d="M3 21V4h4l1 9 6-4v4l7-4v12H3Z M7 17h1m4 0h1m4 0h1"/>',
    trend:'<path d="M3 4v16h18M6 15l5-5 4 3 6-8m-5 0h5v5"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18"/>',
    next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[key]+'</svg>';
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const ext = (url,title) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
  document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon));
  const state = {view:'map',types:new Set(),province:'',cityFilter:'',subtype:'',stage:'',query:'',city:'杭州',record:null,limit:45};
  const stageNames = {pilot:'试点',operational:'已投入使用'};
  const stageLabel = value => t(stageNames[value] || '');
  const cityNames = Object.keys(cities);
  const selectedLayer = () => state.types.size===1 ? [...state.types][0] : 'all';
  const investors = window.ATLAS.capitalInvestors || {};
  const investorName = id => L.en ? investors[id].nameEn : investors[id].name;
  const investorKinds = {
    vc:['风险投资','Venture capital'], corporate:['产业资本','Corporate capital'],
    public:['政府基金','Government fund'], investment:['投资机构','Investment firm']
  };
  const markets = {STAR:['上交所科创板','SSE STAR Market'], HKEX:['港交所','HKEX'], NASDAQ:['纳斯达克','Nasdaq']};
  const statusNames = {listed:['已上市','Listed'], filed:['已递表','Filed'], delisted:['已退市','Delisted'], unknown:['上市状态待核实','Listing unverified']};
  const capitalFilter = {investors:new Set(), year:'', status:''};
  const belongs = (r, layer) => layer==='capital' ? Boolean(r.capitalEvents?.length) : r.type===layer;
  function listingStatus(events) {
    const venues = new Map();
    for (const e of [...events].sort((a,b)=>a.date.localeCompare(b.date))) {
      if (e.exchange) venues.set(e.exchange,e.kind);
    }
    return ['listed','filed','delisted'].find(s=>[...venues.values()].includes(s)) || 'unknown';
  }
  function capitalMatch(r) {
    if (capitalFilter.status && listingStatus(r.capitalEvents)!==capitalFilter.status) return false;
    if (!capitalFilter.year && !capitalFilter.investors.size) return true;
    return r.capitalEvents.some(e=>e.kind==='funding' &&
      (!capitalFilter.year || e.date.startsWith(capitalFilter.year)) &&
      (!capitalFilter.investors.size || e.investors.some(id=>capitalFilter.investors.has(id))));
  }
  function capitalTags(r) {
    if (!r.capitalEvents) return '';
    const funded=r.capitalEvents.filter(e=>e.kind==='funding');
    const vc=funded.some(e=>e.investors.some(i=>investors[i].kind==='vc'));
    const labels=funded.length ? [vc?t('VC 投资','VC-backed'):t('机构投资','Institutionally backed')] : [];
    const status=listingStatus(r.capitalEvents);
    if(status!=='unknown') labels.push(t(...statusNames[status]));
    return labels.join(' · ');
  }
  function capitalPanel(r) {
    if (!r.capitalEvents) return '';
    const lines=r.capitalEvents.map(e=>{
      const funding=e.kind==='funding';
      const title=funding ? (e.round==='strategic'?t('战略投资','Strategic investment'):t(e.round+' 轮','Series '+e.round)) : t(...statusNames[e.kind])+' · '+t(...markets[e.exchange])+' · '+e.ticker;
      const participants=funding ? '<p>'+e.investors.map(id=>esc(investorName(id))+' ('+t(...investorKinds[investors[id].kind])+')').join(' · ')+'</p><small>'+esc(e.amount || t('该来源未列精确金额','Exact amount not specified in this source'))+'</small>' : '';
      return '<li><time>'+esc(e.date)+'</time> <strong>'+esc(title)+'</strong>'+participants+' '+ext(e.source,t('查看披露','Disclosure'))+'</li>';
    });
    return '<section class="capital-timeline"><h3>'+t('融资与上市','Funding & listings')+'</h3><p>'+t(...statusNames[listingStatus(r.capitalEvents)])+'</p><ol>'+lines.join('')+'</ol></section>';
  }
  function renderCapitalFilters(){
    const box=$('capital-filters');
    box.hidden=selectedLayer()!=='capital';
    if(box.hidden) return;
    $('investor-caption').textContent=t('投资机构','Investors')+' · '+(capitalFilter.investors.size || t('全部','All'));
    $('investor-list').innerHTML=Object.keys(investors).map(id=>'<label><input type="checkbox" value="'+esc(id)+'" '+(capitalFilter.investors.has(id)?'checked':'')+'>'+esc(investorName(id))+'</label>').join('');
    const years=[...new Set(records.flatMap(r=>(r.capitalEvents||[]).filter(e=>e.kind==='funding').map(e=>e.date.slice(0,4))))].sort().reverse();
    const opt=(key,label)=>'<option value="'+esc(key)+'">'+esc(label)+'</option>';
    $('capital-year').innerHTML=opt('',t('全部融资年份','All funding years'))+years.map(y=>opt(y,y)).join('');
    $('capital-year').value=capitalFilter.year;
    const statuses=new Set(records.filter(r=>r.capitalEvents).map(r=>listingStatus(r.capitalEvents)));
    $('capital-status').innerHTML=opt('',t('全部上市状态','All listing statuses'))+[...statuses].map(s=>opt(s,t(...statusNames[s]))).join('');
    $('capital-status').value=capitalFilter.status;
  }
  function resetCapitalFilters(){
    capitalFilter.investors.clear();
    capitalFilter.year=capitalFilter.status='';
  }

  const typeMatch = r => !state.types.size || state.types.has(r.type) || (state.types.has('capital') && belongs(r,'capital') && capitalMatch(r));
  const activeRows = () => {
    const terms=queryWords(state.query);
    return records.filter(r => typeMatch(r) && (!state.province || state.province===r.province)
      && (!state.cityFilter || state.cityFilter===r.city) && (!state.subtype || state.subtype===r.subtype)
      && (!state.stage || state.stage===r.stage)
      && (!terms.length || matches(searchText.get(r.id),terms)));
  };
  const counts = () => {
    const totals = {};
    for(const row of activeRows()) totals[row.city]=(totals[row.city]||0)+1;
    return totals;
  };
  let webCity = '', webFamily = '', webType = '', webGroups = [];
  const visibleLayer = (row, key) => (!state.types.size || state.types.has(key)) && belongs(row,key);
  const inFamily = (row, key) => families[key].children.some(child=>visibleLayer(row,child));
  function updateWeb(rows) {
    webGroups = [];
    if (webCity !== state.city) return;
    const local = rows.filter(row=>row.city===webCity);
    for (const [familyKey, family] of Object.entries(families)) {
      const children=[];
      for (const key of family.children) {
        const count = local.filter(row=>visibleLayer(row,key)).length;
        if (count) children.push({type:key, label:layerName(key), color:layers[key][1], symbol:icon(layers[key][2]), count});
      }
      if (children.length) webGroups.push({type:familyKey, label:t(...family.name), color:family.color, symbol:icon(family.glyph), count:local.filter(row=>inFamily(row,familyKey)).length, children});
    }
    const selected=webGroups.find(group=>group.type===webFamily);
    if (!selected) webFamily='';
    if (!selected?.children.some(child=>child.type===webType)) webType='';
  }
  function chooseStar(type) {
    const group=webGroups.find(g=>g.type===type || g.children.some(child=>child.type===type));
    if (!group) return;
    webFamily=group.type;
    webType=group.type===type?'':type;
    state.record = null;
    refreshMap();
    if (webType) mobilePanel();
  }
  function webPanel() {
    const rows = activeRows().filter(row => row.city===webCity && (!webFamily || inFamily(row,webFamily)) && (!webType || visibleLayer(row,webType)));
    const family = families[webFamily];
    const parent = family ? t(...family.name) : layerName('all');
    const previous = webType ? '<button type="button" data-web-parent>'+esc(parent)+'</button><span aria-hidden="true" class="path-divider">›</span>' : '';
    const current = webType ? layerName(webType) : parent;
    const path = '<nav class="layer-path" aria-label="'+t('当前图层路径','Layer path')+'" style="--path-tone:'+(family?.color || layers.all[1])+'">'+previous+'<strong aria-current="location" tabindex="-1">'+esc(current)+'</strong></nav>';
    const back = webFamily ? '<button class="web-back" data-city="'+esc(webCity)+'">'+icon('back')+t('返回城市全部条目','All city entries')+'</button>' : '';
    return back+path+'<h2>'+esc(city(webCity))+'</h2><p>'+rows.length+t(' 项条目',' entries')+'</p>'+rows.map(rowButton).join('');
  }

  window.atlasUI = {get webGroups(){return webGroups},get webType(){return webType || webFamily},chooseStar,get selectedCity(){return state.city},get layer(){return selectedLayer()},counts,pickCity:name=>selectCity(name,false)};
  const norm = s => [...String(s).normalize('NFKC').toLowerCase()].map(c=>simplify[c]||c).join('').replace(/[\s·・.\-·]/g,'');
  const searchText = new Map(records.map(r => [r.id,norm([r.name,r.city,cities[r.city].pinyin,r.province,r.subtype,layers[r.type][0],r.summary,r.provider,r.originalName,r.filing,r.date,r.nameEn,r.summaryEn,L.cityEn(r.city),L.provinceNames[r.province],window.ATLAS.subtypesEn?.[r.subtype],r.changedAt,r.adopter,r.adopterEn,r.supplier,r.supplierEn,r.stage,stageNames[r.stage]].filter(Boolean).join(' '))]));
  const aliases = {'晶片':'芯片','数据中心':'数据中心','互联网':'互联网','人工智慧':'人工智能','开源模型':'开放权重','阿里云':'阿里巴巴','英伟达':'英伟达','算力中心':'算力基建','大学':'大学'};
  const queryWords = text => text.trim().split(/\s+/).filter(Boolean).map(term=>{
    const key=norm(term);
    const alias=Object.keys(aliases).find(a=>norm(a)===key);
    return alias?[key,norm(aliases[alias])]:[key];
  });
  const matches = (str,terms) => terms.every(forms=>forms.some(word=>str.includes(word)));
  const mark = (type,cls) => '<span class="'+cls+'" style="--tone:'+layers[type][1]+'">'+icon(layers[type][2])+'</span>';
  const chevron = '<i class="row-chevron">'+icon('next')+'</i>';
  function rowSubtitle(r) {
    if (r.capitalEvents) return subtype(r.subtype)+' · '+capitalTags(r);
    if (r.type==='application') return subtype(r.subtype)+' · '+stageLabel(r.stage);
    return L.en ? subtype(r.subtype) : r.provider || r.subtype;
  }
  const rowButton = r => '<button class="record-row" data-record="'+r.id+'">'+mark(r.type,'mark')+'<span class="txt"><strong>'+esc(recordName(r))+'</strong><small>'+esc(rowSubtitle(r))+'</small></span>'+chevron+'</button>';
  function renderLayers(){
    const layerButton = key => {
      const active=key==='all'?!state.types.size:state.types.has(key);
      return '<button data-layer="'+key+'" class="filter'+(active?' active':'')+'" aria-pressed="'+active+'"><i style="color:'+layers[key][1]+'">'+icon(layers[key][2])+'</i>'+layerName(key)+'</button>';
    };
    $('layers').innerHTML=layerButton('all')+Object.entries(families).map(([key,f])=>{
      const selected=f.children.filter(child=>state.types.has(child)).length;
      return '<button class="filter family" data-family="'+key+'" aria-expanded="'+(expandedFamily===key)+'" aria-controls="layer-children"><i style="color:'+f.color+'">'+icon(f.glyph)+'</i>'+t(...f.name)+(selected?' <b>'+selected+'</b>':'')+'<span class="caret" aria-hidden="true">⌄</span></button>';
    }).join('');
    const children=$('layer-children');
    children.hidden=!expandedFamily;
    children.innerHTML=expandedFamily ? families[expandedFamily].children.map(layerButton).join('') : '';
  }
  function setOptions(id,rows,field,value,allLabel){
    const fields=new Set(rows.map(row=>row[field]));
    if(value)fields.add(value);
    const label = field==='province' ? province : field==='city' ? city : subtype;
    const options=[...fields].sort((a,b)=>label(a).localeCompare(label(b),L.en?'en':'zh-Hans-CN'));
    $(id).innerHTML='<option value="">'+t(allLabel)+'</option>'+options.map(v=>'<option value="'+esc(v)+'">'+esc(label(v))+'</option>').join('');
    $(id).value=value;
  }
  function renderFacets(){
    const types=records.filter(typeMatch);
    const regional=types.filter(r=>!state.province||r.province===state.province);
    setOptions('directory-province',types,'province',state.province,'全部省区');
    setOptions('filter-city',regional,'city',state.cityFilter,'全部城市');
    renderCapitalFilters();
    const applications=selectedLayer()==='application';
    $('subtype-label').textContent=t(applications?'行业':'细分类');
    $('filter-subtype').setAttribute('aria-label',applications?t('筛选行业','Filter by sector'):t('筛选细分类'));
    setOptions('filter-subtype',regional.filter(r=>!state.cityFilter||r.city===state.cityFilter),'subtype',state.subtype,applications?'全部行业':'全部细分类');
    $('stage-facet').hidden=!applications;
    $('filter-stage').value=state.stage;
    $('directory-search').value=state.query;
    $('clear-filters').disabled=!(state.types.size||state.province||state.cityFilter||state.subtype||state.stage||state.query);
  }
  const emptyPanel = () => '<div class="filter-empty"><h2>'+t('没有符合的条目','No matching entries')+'</h2><p>'+t('试试较短的关键字，或放宽地区与类别条件。','Try a shorter keyword or broaden the region and category filters.')+'</p><button data-clear="all">'+t('清除全部筛选','Clear all filters')+'</button></div>';
  const registryTime = r => r.changedAt || r.date || '';
  const newestRegistry = (a,b) => registryTime(b).localeCompare(registryTime(a)) || a.id-b.id;
  function cityPanel(){
    const name=state.city, location=cities[name];
    const rows=activeRows().filter(r=>r.city===name);
    const featured=['DeepSeek 深度求索','阿里巴巴 Alibaba','通义千问 Qwen','浙江大学'];
    const rank=r=>featured.includes(r.name)?featured.indexOf(r.name):featured.length;
    rows.sort(selectedLayer()==='service' ? newestRegistry : (a,b)=>rank(a)-rank(b));
    const isHangzhou=name==='杭州';
    const caption=isHangzhou?t('西湖风景意象','West Lake illustration'):t('城市定位','City location');
    const img=isHangzhou?'<img src="'+(window.ATLAS_ASSETS?.hangzhou||'hangzhou.webp')+'" alt="'+t('西湖与雷峰塔的版画风格插画','Print-style illustration of West Lake and Leifeng Pagoda')+'">':'<span class="cross-marker"></span>';
    const style=isHangzhou?'':' style="background-position:0 0,calc(50% + '+(380-760*location.point[0]/4905)+'px) calc(50% + '+(325.4-760*location.point[1]/4905)+'px)"';
    const intro=isHangzhou && $('clear-filters').disabled ? '<p class="city-description">'+t('从深度求索、通义千问的大模型，到宇树科技的机器人，沿著杭州的条目探索软件与硬件的交会。','Explore Hangzhou through the language models of DeepSeek and Qwen and the robots built by Unitree.')+'</p>' : '';
    return '<div class="section-eyebrow"><i>'+icon('city')+'</i>'+t('城市档案','City profile')+(L.en?'':'<small>CITY PROFILE</small>')+'</div><div class="city-head"><div><h2>'+esc(city(name))+'</h2><span class="roman">'+esc(L.en?name:location.pinyin.toUpperCase())+'</span></div><span class="region"><i>'+icon('pin')+'</i>'+esc(province(location.province))+'</span></div>'+
    '<figure class="portrait '+(!isHangzhou?'geo-portrait':'')+'"'+style+'>'+img+'<figcaption class="photo-caption">'+caption+'</figcaption></figure>'+intro+
    '<div class="stats"><div><strong>'+rows.length+'</strong><span>'+t('收录条目','Entries')+'</span></div><div><strong>'+Object.keys(layers).filter(k=>k!=='all' && (!state.types.size || state.types.has(k)) && rows.some(r=>belongs(r,k))).length+'</strong><span>'+t('主题图层','Layers')+'</span></div></div>'+
    '<div class="items-heading"><h3>'+t('城市条目','City entries')+'</h3></div>'+rows.slice(0,18).map(rowButton).join('')+(rows.length>18?'<button class="show-city" data-city-list="'+esc(name)+'">'+t('查看本城全部 '+rows.length+' 项','View all '+rows.length+' entries')+'</button>':'');
  }
  function recordPanel(r){
    const related=activeRows().filter(x=>x.city===r.city && x.id!==r.id).sort((a,b)=>Number(b.type===r.type)-Number(a.type===r.type)).slice(0,4);
    const issueUrl = new URL('https://github.com/nickfast2025/china-ai-atlas/issues/new');
    issueUrl.search = new URLSearchParams({template:'atlas-update.yml',title:t('资料更新：','Data update: ')+recordName(r),entry:r.name+' (ID '+r.id+' · '+r.city+')'});
    const caseFields=r.type==='application' ? [
      [t('采用单位','Adopter'),L.en ? r.adopterEn || r.adopter : r.adopter],
      [t('供应方','Supplier'),(L.en ? r.supplierEn || r.supplier : r.supplier) || t('来源未载明','Unspecified in the source')],
      [t('应用进度','Deployment stage'),stageLabel(r.stage)]
    ] : [];
    const fields=[
      ...caseFields,
      [t('地图位置','Map location'),r.province===r.city?city(r.city):province(r.province)+' · '+city(r.city)],
      [t('定位精度','Location precision'),t('城市代表点','City reference point')],
      [r.type==='application'?t('中文条目名','Chinese entry name'):t('公告名称','Original listed name'),r.originalName || (L.en?r.name:null)],
      [t('公告单位'),r.provider],[t('公告编号'),r.filing],[t('公告表列日期'),r.date],
      [t('公告发布日'),r.published],[t('公告统计截至','Notice cutoff'),r.coverageThrough],
      [t('事件日期','Event date'),r.eventDate],[t('核查日期','Checked on'),r.checkedAt],[t('变更日'),r.changedAt],[t('原备案单位'),r.previousProvider],
      [r.type==='application'?t('来源发布日期','Source publication date'):t('资料依据日期'),r.evidenceDate],[t('适用场景'),r.scenario]];
    const meta=fields.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('');
    return '<button class="panel-back" data-city="'+esc(r.city)+'"><i>'+icon('back')+'</i>'+esc(t('返回'+r.city+'城市档案','Back to '+city(r.city)))+'</button>'+mark(r.type,'detail-symbol')+
      '<h2 class="record-title">'+esc(recordName(r))+'</h2><div class="record-sub">'+layerName(r.type)+' · '+esc(subtype(r.subtype))+(L.en && r.enNameBasis==='filingIdentifier'?' · Filing identifier':'')+'</div><p class="detail-text">'+esc(entrySummary(r))+'</p>'+
      capitalPanel(r)+'<dl class="record-meta">'+meta+'</dl><div class="source-card"><small>'+t('数据来源','Sources')+'</small>'+ext(r.url,L.en ? (r.sourceTitleEn || 'View original source') : r.sourceTitle)+
        (r.evidenceUrl && r.evidenceUrl!==r.url ? ext(r.evidenceUrl,t(r.evidenceTitle||'近期公告',r.evidenceTitleEn||'Dated update from the source')):'')+
        (r.tableUrl?ext(r.tableUrl,t('公告原表','Official table')):'')+(r.locationSource?ext(r.locationSource,t('单位所在地依据','Evidence for city location')):'')+
        (r.previousUrl?ext(r.previousUrl,t('先前备案来源','Original filing source')):'')+(r.previousSource?ext(r.previousSource.url,t(r.previousSource.title,'Earlier source')):'')+'</div>'+
      '<p class="source-card">'+ext(issueUrl.href,t('回报这笔资料','Suggest a correction'))+'</p>'+
      (related.length?'<div class="items-heading related"><h3>'+t('同城条目','Other entries in this city')+'</h3></div>'+related.map(rowButton).join(''):'');
  }
  function coverageLine() {
    const c = window.ATLAS.registryCoverage;
    return c && state.types.has('service') ? t('全国公告至 '+c.nationalThrough+' · 地方选录至 '+c.latestLocalDate,'National coverage through '+c.nationalThrough+' · Selected local records through '+c.latestLocalDate) : '';
  }
  function refreshMap(){
    const visible=activeRows();
    updateWeb(visible);
    $('map-title').textContent=state.types.size===1?t(layerName(selectedLayer())+'地图',layerName(selectedLayer())):state.types.size?t('多图层地图','Selected layers'):t('AI 生态地图','AI ecosystem map');
    $('map-summary').innerHTML=(L.en?'':'显示 ')+'<b>'+visible.length+'</b>'+t(' 项条目',' entries')+' · <b>'+Object.keys(counts()).length+'</b>'+t(' 个城市与地区',' cities and regions')+(coverageLine()?'<br><small>'+esc(coverageLine())+'</small>':'');
    $('panel').innerHTML='<div class="panel-body">'+(!visible.length?emptyPanel():state.record==null?(webGroups.length?webPanel():cityPanel()):recordPanel(byId.get(state.record)))+'</div>';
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
    $('footer-mode').textContent=t({map:'城市级定位',directory:'主题与地区索引',guide:'数据来源与收录口径'}[view]);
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
    webCity=name;webFamily='';webType='';state.city=name;state.record=null;
    renderLayers();setView('map');
    if(locate)window.atlasMap?.reveal(name);
    else window.atlasMap?.makeWebRoom(name);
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
    if(locate && state.cityFilter && state.city){webCity=state.city;webFamily='';webType='';}
    renderLayers();renderFacets();closeSearch();
    if(state.view==='directory')renderDirectory();
    else {
      refreshMap();
      if(locate && state.cityFilter && state.city)window.atlasMap?.reveal(state.city);
      else window.atlasMap?.reset();
    }
  }
  function selectLayer(layer){
    const wasApplications=selectedLayer()==='application';
    const includedApplications=state.types.has('application');
    if(layer==='all'){state.types.clear();expandedFamily='';webFamily='';webType='';}
    else if(state.types.has(layer))state.types.delete(layer);
    else state.types.add(layer);
    if(state.types.size===Object.keys(layers).length-1)state.types.clear();
    const applications=selectedLayer()==='application';
    if(selectedLayer()!=='capital')resetCapitalFilters();
    if(!applications)state.stage='';
    if(wasApplications!==applications || (includedApplications && state.subtype && !records.some(r=>typeMatch(r) && r.subtype===state.subtype)))state.subtype='';
    applyFilters();
  }
  function clearFilters(){
    expandedFamily='';webFamily='';webType='';
    resetCapitalFilters();
    state.types.clear();Object.assign(state,{query:'',province:'',cityFilter:'',subtype:'',stage:'',city:'杭州'});
    applyFilters();
  }
  function renderDirectory(){
    const rows=activeRows();
    if(selectedLayer()==='service')rows.sort(newestRegistry);
    $('directory-total').textContent=rows.length+t(' 项条目',' entries')+(coverageLine()?' · '+coverageLine():'');
    $('directory-list').innerHTML=rows.slice(0,state.limit).map(r=>'<button class="dir-row" data-record="'+r.id+'">'+mark(r.type,'index-mark')+'<span><strong>'+esc(recordName(r))+'</strong><small>'+esc(rowSubtitle(r))+'</small></span><span class="dir-category" style="--tone:'+layers[r.type][1]+'">'+layerName(r.type)+'</span><span class="dir-city">'+esc(city(r.city))+'</span>'+chevron+'</button>').join('')||'<p class="empty">'+t('没有符合的条目。可更换图层、地区或搜索词。','No matching entries. Try a different layer, region or keyword.')+'</p>';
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
    const foundCities=[...new Set(candidates.map(r=>r.city))].filter(n=>matches(norm(n+' '+cities[n].pinyin+' '+L.cityEn(n)),terms)).slice(0,3);
    const rows=candidates.filter(r=>matches(searchText.get(r.id),terms)).sort((a,b)=>Number(norm(recordName(b)).includes(k))-Number(norm(recordName(a)).includes(k))).slice(0,8-foundCities.length);
    const results=foundCities.map(n=>'<button data-find-city="'+esc(n)+'"><i>'+icon('pin')+'</i><strong>'+esc(city(n))+'</strong><small>'+t('城市档案','City profile')+'</small></button>').concat(rows.map(r=>'<button data-find-record="'+r.id+'"><span class="swatch" style="--tone:'+layers[r.type][1]+'"></span><strong>'+esc(recordName(r))+'</strong><small>'+esc(city(r.city))+'</small></button>'));
    $('search-results').innerHTML=results.join('')||'<p>'+esc(t('目前筛选范围内没有符合「'+raw+'」的条目。','No matches for “'+raw+'” in the current selection.'))+'</p>';
    $('search-results').hidden=false;$('search').setAttribute('aria-expanded','true');
  }
  function guide(){
    const c = window.ATLAS.registryCoverage;
    const sources = [
      ['https://www.cac.gov.cn/2024-04/02/c_1713729983803145.htm',t('国家网信办各期名单','National filing annexes')],
      [c.nationalUrl,t('最新全国公告','Latest national notice')], ...c.local.map(n=>[n.url,L.en?n.nameEn:n.name])];
    const countsList=Object.keys(layers).filter(k=>k!=='all').map(k=>layerName(k)+' '+records.filter(r=>belongs(r,k)).length).join(L.en?', ':'、');
    const stats=[ [records.length,t('条目','Entries')],[cityNames.length,t('城市与地区','Cities and regions')],[Object.keys(layers).length-1,t('图层','Layers')] ];
    const section=(title,body)=>'<section><h3>'+title+'</h3><p>'+body+'</p></section>';
    $('guide-body').innerHTML='<div class="guide-stats">'+stats.map(([v,label])=>'<span><strong>'+v+'</strong>'+label+'</span>').join('')+'</div>'+
      section(t('收录范围','Coverage'),countsList+'. '+t('企业、设施与研究机构选录有公开来源的代表案例。','Companies, facilities and research institutions are selected from public sources.'))+
      section(t('融资与上市','Funding & listings'),t('按已收录企业的总部城市计数。同一家公司多轮融资、在多地上市，都只占一家公司。时间线记录已核实的披露和部分具名投资方；融资年份与投资机构筛选须匹配同一轮。上市状态待核实表示尚无足够的上市记录。','Counts use existing companies and their headquarters. Multiple rounds or listings count once. Timelines cover verified disclosures and selected named investors. Investor and year must match the same funding round. Unverified means that listing evidence is incomplete.'))+
      section(t('产业应用案例','Industry application cases'),t('案例按实施城市定位。每笔列出采用单位、具体用途，以及公开来源在发布当日记载的进度。「试点」表示正在限定范围验证，「已投入使用」表示已有实际作业纪录。供应方按来源具名资讯收录。单选产业应用图层可按行业和进度筛选。','Cases are mapped to the city where the AI is used. Each identifies the adopting organization, the task and the stage reported on the source publication date. Pilot means use in a limited trial. In operation means the source documents use in actual operations. Suppliers are named when identified by the source. Select the Industry applications layer on its own to filter by sector and stage.'))+
      section(t('备案与登记的资料日期','Filing and registration dates'),t('国家网信办于 '+c.nationalPublished+' 发布全国公告，统计至 '+c.nationalThrough+'，累计 '+c.services+' 款服务备案、'+c.apps+' 款应用或功能登记。图志选录可定位的条目，并补充部分地方网信部门公告。查核日期为 '+c.checkedAt+'。','The national notice published on '+c.nationalPublished+' covers filings through '+c.nationalThrough+': '+c.services+' filed services and '+c.apps+' registered apps or features nationwide. The map includes entries that can be located in a city, with additional notices selected from local regulators. Sources checked on '+c.checkedAt+'.')+'<br>'+sources.map(([url,title])=>ext(url,title)).join(' · '))+
      section(t('地点与项目如何相连','How locations are assigned'),t('地图使用城市代表点。企业按总部或办公地、开源项目按发起团队、设施按营运地定位。跨城市算力集群使用条目所述的代表城市。','Markers use city reference points. Companies are mapped by their headquarters or local office, open projects by the founding team, and facilities by their operating location. Cross-city clusters use the representative city identified in their entries.'))+
      section(t('高校名录','University coverage'),t('原 211 工程名单中的地质、矿业与石油大学，各按两所不同办学实体定位，合计 115 笔。AI 高教收录教育部 2019 年度 AI 本科备案院校，以及近期由校方正式公布的教育动态。','The historical Project 211 list is mapped as 115 institutions. The geosciences, mining and petroleum universities each have two distinct institutions. The AI higher education layer includes undergraduate AI programs approved in the 2019 round and later developments documented by universities.')+' '+ext('https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html',t('教育部原名单','Ministry of Education list'))) +
      section(t('中英文名称','Names in English and Chinese'),t('条目保留官方中文原名。英文采用公开品牌名或编辑译名；登记表上的产品若无已核实英文名，使用公告编号中的拉丁字母标识。','Entries retain the original Chinese names. English uses published brands or editorial translations. When a registered product has no verified English brand in the atlas, its Latin-script identifier comes from the filing number.'))+
      section(t('底图与操作','Map sources and navigation'),t('使用 Albers 等积投影。拖曳或以方向键平移，卷动以缩放，Home 回到全图。图层可复选，并可叠加省区、城市、细分类与关键字。','The map uses an Albers equal-area projection. Drag or use the arrow keys to pan, scroll to zoom and press Home to reset. Select multiple layers and combine them with the region, city, category and keyword filters.')+' '+ext('https://geojson.cn/data/atlas/china','GeoJSON.CN')+' · '+ext('https://www.ncei.noaa.gov/products/etopo-global-relief-model','NOAA ETOPO 2022')+' · '+ext('https://www.naturalearthdata.com/','Natural Earth'));
  }
  document.addEventListener('atlas-language',()=>{renderLayers();renderFacets();guide();setView(state.view);window.atlasMap?.draw();});
  $('directory-province').addEventListener('change',()=>{state.province=$('directory-province').value;state.cityFilter='';applyFilters();});
  $('filter-city').addEventListener('change',()=>{state.cityFilter=$('filter-city').value;applyFilters({locate:true});});
  $('filter-subtype').addEventListener('change',()=>{state.subtype=$('filter-subtype').value;applyFilters();});
  $('investor-list').addEventListener('change',e=>{
    const input=e.target;
    if(input.checked)capitalFilter.investors.add(input.value);else capitalFilter.investors.delete(input.value);
    applyFilters();
    [...$('investor-list').querySelectorAll('input')].find(el=>el.value===input.value)?.focus();
  });
  for(const field of ['year','status']) $('capital-'+field).addEventListener('change',e=>{
    capitalFilter[field]=e.target.value;applyFilters();
  });
  $('filter-stage').addEventListener('change',()=>{state.stage=$('filter-stage').value;applyFilters();});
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
    else if(button.hasAttribute('data-web-parent')){
      webType='';
      refreshMap();
      if(event.detail===0) $('panel').querySelector('.layer-path strong')?.focus({preventScroll:true});
    }
    else if(d.family){expandedFamily=expandedFamily===d.family?'':d.family;renderLayers();$('layers').querySelector('[data-family="'+d.family+'"]').focus({preventScroll:true});}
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

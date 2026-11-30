(() => {
  'use strict';
  const words = {
    '融资与上市':'Funding & listings','融资年份':'Funding year','上市状态':'Listing status',
    '地图探索':'Map', '条目名录':'Directory', '编纂说明':'About the atlas', '图层':'Layers',
    '筛选':'Filters', '省区':'Province', '城市':'City', '细分类':'Category', '清除筛选':'Clear filters',
    '显示更多条目':'Show more entries', '城市收录条目':'Entries per city', '南海诸岛':'South China Sea islands',
    '中国 AI 图志':'China AI Atlas', 'ALBERS 等积投影':'Albers equal-area projection', '资料与底图':'Sources & map',
    '主导览':'Main navigation', '搜索城市、机构或模型':'Find cities, organizations or models',
    '地图与名录筛选':'Map and directory filters', '可复选主题图层':'Select one or more layers',
    '筛选省级地区':'Filter by province', '筛选城市':'Filter by city', '筛选细分类':'Filter by category',
    '名称、单位或关键字':'Name, provider or keyword', '筛选名称、单位或关键字':'Filter by name, provider or keyword',
    '中国 AI 生态互动地图':'Interactive map of AI in China',
    '互动地图，方向键平移，加减键缩放，Home 回到全图。各城市均可透过搜索或条目名录开启。':'Use the arrow keys to pan, + and − to zoom, or Home to reset. Cities are also accessible through search and the directory.',
    '南海诸岛位置附图':'Inset showing the South China Sea islands','回到全国视图':'Reset map',
    '放大地图':'Zoom in','缩小地图':'Zoom out','城市与条目档案':'City and entry profiles',
    '全部省区':'All provinces','全部城市':'All cities','全部细分类':'All categories',
    '全部图层':'All layers','AI 企业':'AI companies','算力基建':'Computing infrastructure','211 高校':'Project 211 universities',
    '研究机构':'Research institutes','科技公司':'Tech companies','AI 芯片':'AI chips','开源生态':'Open source',
    '数据与评测':'Datasets & benchmarks','备案与登记':'Filings & registrations','AI 高教':'AI higher education',
    '产业应用':'Industry applications','行业':'Sector','全部行业':'All sectors','进度':'Stage','全部进度':'All stages',
    '筛选应用进度':'Filter by deployment stage','试点':'Pilot','已投入使用':'In operation',
    '城市级定位':'City-level locations','主题与地区索引':'Topic and region index','数据来源与收录口径':'Sources and coverage',
    '公告名称':'Original listed name','公告单位':'Legal entity (as listed)','公告编号':'Official identifier',
    '公告表列日期':'Date in the official register','公告发布日':'Notice published','变更日':'Amendment date',
    '原备案单位':'Previous filing entity','资料依据日期':'Source date','适用场景':'Scope as listed'
  };
  const provinceNames = {
    '北京':'Beijing','天津':'Tianjin','河北':'Hebei','山西':'Shanxi','内蒙古':'Inner Mongolia','辽宁':'Liaoning',
    '吉林':'Jilin','黑龙江':'Heilongjiang','上海':'Shanghai','江苏':'Jiangsu','浙江':'Zhejiang','安徽':'Anhui',
    '福建':'Fujian','江西':'Jiangxi','山东':'Shandong','河南':'Henan','湖北':'Hubei','湖南':'Hunan','广东':'Guangdong',
    '广西':'Guangxi','海南':'Hainan','重庆':'Chongqing','四川':'Sichuan','贵州':'Guizhou','云南':'Yunnan',
    '西藏':'Tibet','陕西':'Shaanxi','甘肃':'Gansu','青海':'Qinghai','宁夏':'Ningxia','新疆':'Xinjiang',
    '台湾':'Taiwan','香港':'Hong Kong','澳门':'Macao'
  };
  const cityOverrides = {'西安':"Xi’an",'延安':"Yan’an",'泰安':"Tai’an",'六安':"Lu’an",'淮安':"Huai’an",
    '乌鲁木齐':'Urumqi','哈尔滨':'Harbin','呼和浩特':'Hohhot','拉萨':'Lhasa','喀什':'Kashgar',
    '海南':'Hainan Prefecture','香港':'Hong Kong','澳门':'Macao','石河子':'Shihezi'};
  const query = new URL(location.href).searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem('china-ai-atlas-language'); } catch {}
  let english = (query || saved) === 'en';
  function cityEn(name) {
    const pinyin = window.ATLAS.cities[name]?.pinyin || name;
    return cityOverrides[name] || pinyin.charAt(0).toUpperCase() + pinyin.slice(1);
  }
  const t = (zh,en) => english ? en || words[zh] || zh : zh;
  const city = name => english ? cityEn(name) : name;
  const province = name => english ? provinceNames[name] || name : name;
  const subtype = name => english ? window.ATLAS.subtypesEn?.[name] || name : name;
  const bindings = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const zh = node.textContent.trim();
    if (words[zh]) bindings.push(() => { node.textContent = t(zh); });
  }
  for (const attribute of ['aria-label','title','alt','placeholder']) {
    document.querySelectorAll('['+attribute+']').forEach(el => {
      const zh = el.getAttribute(attribute);
      if (words[zh]) bindings.push(() => el.setAttribute(attribute,t(zh)));
    });
  }
  function refresh() {
    bindings.forEach(render => render());
    document.documentElement.lang = english ? 'en' : 'zh-Hans';
    document.title = t('中国 AI 图志 · 地理探索','China AI Atlas · Map Explorer');
    document.querySelector('.brand h1').innerHTML = t('中国 <b>AI</b> 图志','China <b>AI</b> Atlas');
    document.querySelector('meta[name="description"]').content = t('在地图上探索中国 AI 企业、算力基建、高校、研究机构与开源生态。','Explore AI companies, computing infrastructure, universities, research institutes and open-source projects across China.');
    const switcher = document.getElementById('language-switch');
    switcher.textContent = english ? '中文' : 'English';
    switcher.lang = english ? 'zh-Hans' : 'en';
    switcher.setAttribute('aria-label',english ? '切换为中文' : 'Switch to English');
  }
  function toggle() {
    english = !english;
    const lang = english ? 'en' : 'zh';
    try { localStorage.setItem('china-ai-atlas-language',lang); } catch {}
    try { const url = new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url); } catch {}
    refresh();
    document.dispatchEvent(new Event('atlas-language'));
  }
  window.atlasLocale = {t, city, cityEn, province, provinceNames, subtype, get en(){return english;}};
  document.getElementById('language-switch').addEventListener('click',toggle);
  refresh();
})();

(() => {
  'use strict';
  const words = {
    '地圖探索':'Map', '條目名錄':'Directory', '編纂說明':'About the atlas', '圖層':'Layers',
    '篩選':'Filters', '省區':'Province', '城市':'City', '細分類':'Category', '清除篩選':'Clear filters',
    '顯示更多條目':'Show more entries', '城市收錄條目':'Entries per city', '南海諸島':'South China Sea islands',
    '中國 AI 圖志':'China AI Atlas', 'ALBERS 等積投影':'Albers equal-area projection', '資料與底圖':'Sources & map',
    '主導覽':'Main navigation', '搜尋城市、機構或模型':'Find cities, organizations or models',
    '地圖與名錄篩選':'Map and directory filters', '可複選主題圖層':'Select one or more layers',
    '篩選省級地區':'Filter by province', '篩選城市':'Filter by city', '篩選細分類':'Filter by category',
    '名稱、單位或關鍵字':'Name, provider or keyword', '篩選名稱、單位或關鍵字':'Filter by name, provider or keyword',
    '中國 AI 生態互動地圖':'Interactive map of AI in China',
    '互動地圖，方向鍵平移，加減鍵縮放，Home 回到全圖。各城市均可透過搜尋或條目名錄開啟。':'Use the arrow keys to pan, + and − to zoom, or Home to reset. Cities are also accessible through search and the directory.',
    '南海諸島位置附圖':'Inset showing the South China Sea islands','回到全國視圖':'Reset map',
    '放大地圖':'Zoom in','縮小地圖':'Zoom out','城市與條目檔案':'City and entry profiles',
    '全部省區':'All provinces','全部城市':'All cities','全部細分類':'All categories',
    '全部圖層':'All layers','AI 企業':'AI companies','算力基建':'Computing infrastructure','211 高校':'Project 211 universities',
    '研究機構':'Research institutes','科技公司':'Tech companies','AI 晶片':'AI chips','開源生態':'Open source',
    '資料與評測':'Datasets & benchmarks','備案與登記':'Filings & registrations','AI 高教':'AI higher education',
    '產業應用':'Industry applications','行業':'Sector','全部行業':'All sectors','進度':'Stage','全部進度':'All stages',
    '篩選應用進度':'Filter by deployment stage','試點':'Pilot','已投入使用':'In operation',
    '城市級定位':'City-level locations','主題與地區索引':'Topic and region index','資料來源與收錄口徑':'Sources and coverage',
    '公告名稱':'Original listed name','公告單位':'Legal entity (as listed)','公告編號':'Official identifier',
    '公告表列日期':'Date in the official register','公告發布日':'Notice published','變更日':'Amendment date',
    '原備案單位':'Previous filing entity','資料依據日期':'Source date','適用場景':'Scope as listed'
  };
  const provinceNames = {
    '北京':'Beijing','天津':'Tianjin','河北':'Hebei','山西':'Shanxi','內蒙古':'Inner Mongolia','遼寧':'Liaoning',
    '吉林':'Jilin','黑龍江':'Heilongjiang','上海':'Shanghai','江蘇':'Jiangsu','浙江':'Zhejiang','安徽':'Anhui',
    '福建':'Fujian','江西':'Jiangxi','山東':'Shandong','河南':'Henan','湖北':'Hubei','湖南':'Hunan','廣東':'Guangdong',
    '廣西':'Guangxi','海南':'Hainan','重慶':'Chongqing','四川':'Sichuan','貴州':'Guizhou','雲南':'Yunnan',
    '西藏':'Tibet','陝西':'Shaanxi','甘肅':'Gansu','青海':'Qinghai','寧夏':'Ningxia','新疆':'Xinjiang',
    '臺灣':'Taiwan','香港':'Hong Kong','澳門':'Macao'
  };
  const cityOverrides = {'西安':"Xi’an",'延安':"Yan’an",'泰安':"Tai’an",'六安':"Lu’an",'淮安':"Huai’an",
    '烏魯木齊':'Urumqi','哈爾濱':'Harbin','呼和浩特':'Hohhot','拉薩':'Lhasa','喀什':'Kashgar',
    '海南':'Hainan Prefecture','香港':'Hong Kong','澳門':'Macao','石河子':'Shihezi'};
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
    document.documentElement.lang = english ? 'en' : 'zh-Hant';
    document.title = t('中國 AI 圖志 · 地理探索','China AI Atlas · Map Explorer');
    document.querySelector('.brand h1').innerHTML = t('中國 <b>AI</b> 圖志','China <b>AI</b> Atlas');
    document.querySelector('meta[name="description"]').content = t('在地圖上探索中國 AI 企業、算力基建、高校、研究機構與開源生態。','Explore AI companies, computing infrastructure, universities, research institutes and open-source projects across China.');
    const switcher = document.getElementById('language-switch');
    switcher.textContent = english ? '中文' : 'English';
    switcher.lang = english ? 'zh-Hant' : 'en';
    switcher.setAttribute('aria-label',english ? '切換為中文' : 'Switch to English');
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

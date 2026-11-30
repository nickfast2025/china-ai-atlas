(() => {
  'use strict';
  const canvas = document.querySelector('#map');
  const context = canvas.getContext('2d');
  const frame = document.querySelector('#map-frame');
  const tip = document.querySelector('#map-tip');
  const scaleBar = document.querySelector('#scale');
  const zoomIn = document.querySelector('#zoom-in');
  const zoomOut = document.querySelector('#zoom-out');
  const widthKm = 4905, heightKm = 4200;
  const home = { x: 2450, y: 2090 };
  const camera = { ...home, zoom: 1 };
  const major = ['北京', '上海', '杭州', '深圳', '成都', '武汉', '西安', '乌鲁木齐', '哈尔滨', '昆明', '兰州', '广州', '南京', '拉萨'];
  const regionAnchors = [
    ['新疆', 960, 1510], ['西藏', 960, 2620], ['青海', 1800, 2200],
    ['内蒙古', 3370, 1150], ['黑龙江', 4230, 470], ['四川', 2250, 2670],
    ['甘肃', 2040, 1680], ['云南', 2160, 3460], ['广西', 2940, 3500], ['台湾', 4320, 3220]
  ];
  const labelFont = '"Microsoft JhengHei","PingFang TC",sans-serif';
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  let width = 0, height = 0, fit = 1, density = 1, renderFrame = 0, base = null;
  let markers = [], labels = [], hoverName = null;

  function position(x, y) {
    return [(x - camera.x) * fit * camera.zoom + width / 2,
      (y - camera.y) * fit * camera.zoom + height / 2];
  }
  function local(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  function constrain() {
    const halfX = width * .28 / (fit * camera.zoom);
    const halfY = height * .28 / (fit * camera.zoom);
    camera.x = clamp(camera.x, -halfX, widthKm + halfX);
    camera.y = clamp(camera.y, -halfY, heightKm + halfY);
  }
  function hideTip() {
    hoverName = null;
    tip.hidden = true;
  }
  function draw() {
    if (!renderFrame) renderFrame = requestAnimationFrame(render);
  }
  function reset() {
    Object.assign(camera, home, { zoom: 1 });
    hideTip();
    draw();
  }
  function reveal(cityName) {
    const city = ATLAS.cities[cityName];
    if (!city) return;
    camera.x = city.point[0];
    camera.y = city.point[1];
    camera.zoom = Math.max(2.2, camera.zoom);
    hideTip();
    draw();
  }
  function zoomAt(multiplier, x = width / 2, y = height / 2) {
    const old = fit * camera.zoom;
    camera.zoom = clamp(camera.zoom * multiplier, .85, 8);
    const next = fit * camera.zoom;
    camera.x += (x - width / 2) * (1 / old - 1 / next);
    camera.y += (y - height / 2) * (1 / old - 1 / next);
    constrain();
    hideTip();
    draw();
  }
  function pan(dx, dy) {
    camera.x -= dx / (fit * camera.zoom);
    camera.y -= dy / (fit * camera.zoom);
    constrain();
    hideTip();
    draw();
  }
  function ring(x, y, radius, fill, stroke, line = 1) {
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    if (fill) { context.fillStyle = fill; context.fill(); }
    if (stroke) { context.strokeStyle = stroke; context.lineWidth = line; context.stroke(); }
  }
  const image = new Image();
  image.onload = () => {
    base = document.createElement('canvas');
    base.width = image.naturalWidth;
    base.height = image.naturalHeight;
    const ctx = base.getContext('2d');
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    for (const horizontal of [true, false]) {
      const length = horizontal ? base.width : base.height;
      const fade = ctx.createLinearGradient(0, 0, horizontal ? length : 0, horizontal ? 0 : length);
      fade.addColorStop(0, 'transparent'); fade.addColorStop(.018, '#000');
      fade.addColorStop(.982, '#000'); fade.addColorStop(1, 'transparent');
      ctx.fillStyle = fade; ctx.fillRect(0, 0, base.width, base.height);
    }
    draw();
  };
  image.src = window.ATLAS_ASSETS?.terrain || 'terrain.webp';

  function terrain() {
    const gradient = context.createRadialGradient(width * .52, height * .5, 0, width * .52, height * .5, Math.max(width, height) * .7);
    gradient.addColorStop(0, '#213330'); gradient.addColorStop(1, '#101e22');
    context.fillStyle = gradient; context.fillRect(0, 0, width, height);
    const [left, top] = position(0, 0);
    const unit = fit * camera.zoom;
    if (base) context.drawImage(base, left, top, widthKm * unit, heightKm * unit);
    // Regular spacing in the atlas' projected kilometre coordinate system.
    let step = 500 * unit;
    while (step > 125) step /= 2;
    while (step < 45) step *= 2;
    const offset = (origin) => (origin % step + step) % step;
    context.beginPath();
    for (let x = offset(left); x < width; x += step) { context.moveTo(x, 0); context.lineTo(x, height); }
    for (let y = offset(top); y < height; y += step) { context.moveTo(0, y); context.lineTo(width, y); }
    context.strokeStyle = 'rgba(180,206,185,.075)';
    context.lineWidth = .7; context.stroke();
    context.fillStyle = 'rgba(196,217,195,.22)';
    for (let x = offset(left); x < width; x += step) {
      for (let y = offset(top); y < height; y += step) context.fillRect(x - .8, y - .8, 1.6, 1.6);
    }
  }
  function overlaps(a, b) {
    return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
  }
  function protectedBoxes() {
    const origin = frame.getBoundingClientRect();
    return Array.from(frame.querySelectorAll('.map-heading,.map-legend,.map-tools,.inset,.compass'), element => {
      const b = element.getBoundingClientRect();
      return { x:b.left-origin.left-4, y:b.top-origin.top-4, w:b.width+8, h:b.height+8 };
    });
  }
  function buildMarkers() {
    const counts = window.atlasUI.counts();
    const selected = window.atlasUI.selectedCity;
    const rank = name => name === selected ? -2 : major.includes(name) ? major.indexOf(name) : 99;
    const points = Object.entries(counts).filter(([name, count]) => count > 0 && ATLAS.cities[name]);
    points.sort((a,b) => rank(a[0])-rank(b[0]) || b[1]-a[1] || a[0].localeCompare(b[0]));
    markers = [];
    for (const [name,count] of points) {
      const [anchorX, anchorY] = position(...ATLAS.cities[name].point);
      if (anchorX < -35 || anchorY < -35 || anchorX > width+35 || anchorY > height+35) continue;
      const radius = count >= 10 ? 7.2 : count >= 5 ? 5.3 : 3.35;
      let x = anchorX, y = anchorY;
      // Slightly separate neighbouring symbols. A fine leader retains their true locations.
      const blocked = () => markers.some(m => Math.hypot(x-m.x,y-m.y) < radius + m.radius + 1.8);
      for (let i = 0; i < 56 && blocked(); i++) {
        const angle = (i % 8) * Math.PI / 4;
        const offset = (1 + Math.floor(i/8)) * 3;
        x = anchorX+Math.cos(angle)*offset; y = anchorY+Math.sin(angle)*offset;
      }
      markers.push({name, count, x, y, anchorX, anchorY, radius, selected:name===selected});
    }
  }
  function chooseLabels(controls) {
    labels = [];
    const visibleLimit = Math.round((width < 550 ? 8 : 14) * Math.min(2.2, camera.zoom));
    const occupied = controls.slice();
    const points = markers.map(m => ({x:m.x-m.radius-2,y:m.y-m.radius-2,w:m.radius*2+4,h:m.radius*2+4}));
    for (const m of markers) {
      if (labels.length >= visibleLimit && !m.selected) break;
      const fontSize = m.selected ? 14 : width < 550 ? 11 : 13;
      context.font = (m.selected ? '700 ' : '600 ') + fontSize + 'px '+labelFont;
      const name = window.atlasLocale.city(m.name);
      const text = m.selected ? name+' · '+m.count : name;
      const w = context.measureText(text).width + (m.selected ? 17 : 5);
      const h = fontSize + (m.selected ? 11 : 6), gap = m.radius + (m.selected ? 9 : 4);
      const offsets = [[gap,-h/2],[-w-gap,-h/2],[-w/2,-h-gap],[-w/2,gap],[gap,-h-gap],[gap,gap],[-w-gap,-h-gap],[-w-gap,gap]];
      const candidates = offsets.map(([dx,dy])=>({x:m.x+dx,y:m.y+dy,w,h}));
      const inside = r=> r.x>=4 && r.y>=4 && r.x+r.w<width-4 && r.y+r.h<height-4;
      let rect = candidates.find(r=>inside(r) && !occupied.some(o=>overlaps(o,r)) && !points.some(p=>overlaps(p,r)));
      if (!rect && m.selected) rect = candidates.find(r=>inside(r) && !occupied.some(o=>overlaps(o,r)));
      if (!rect) continue;
      labels.push({...rect, city:m, text, fontSize});
      occupied.push({x:rect.x-2,y:rect.y-2,w:rect.w+4,h:rect.h+4});
    }
    return occupied;
  }
  function regionNames(occupied) {
    context.font = '500 '+(width < 550 ? 10 : 12)+'px '+labelFont;
    context.textAlign = 'center'; context.textBaseline = 'middle';
    for (const [name, x, y] of regionAnchors) {
      const [px, py] = position(x,y);
      const text = window.atlasLocale.en ? window.atlasLocale.province(name) : name.split('').join(' ');
      const w = context.measureText(text).width + 5;
      const rect = {x:px-w/2,y:py-8,w,h:16};
      if (occupied.some(o=>overlaps(rect,o)) || markers.some(m=>m.x>rect.x-5 && m.x<rect.x+w+5 && Math.abs(m.y-py)<12)) continue;
      context.strokeStyle='rgba(28,46,42,.68)'; context.lineWidth=2.3; context.strokeText(text,px,py);
      context.fillStyle='rgba(212,224,201,.67)'; context.fillText(text,px,py);
    }
  }
  function drawMarkers() {
    for (const m of [...markers].reverse()) {
      if (Math.hypot(m.x-m.anchorX,m.y-m.anchorY)>2) {
        context.beginPath(); context.moveTo(m.anchorX,m.anchorY); context.lineTo(m.x,m.y);
        context.strokeStyle='#c8aa7f'; context.lineWidth=.8; context.stroke();
      }
      if (m.selected || m.name===hoverName) ring(m.x,m.y,m.radius+5.5,'rgba(243,178,102,.18)','#e3aa71',1.1);
      ring(m.x,m.y,m.radius,'#26332e','#edb47d',m.count>=5?1.5:1.05);
      if (m.count>=10 || m.selected) ring(m.x,m.y,m.radius-2.4,'#f4c38a',null);
    }
    context.textAlign='left'; context.textBaseline='middle'; context.lineJoin='round';
    for (const l of labels) {
      context.font=(l.city.selected?'700 ':'600 ')+l.fontSize+'px '+labelFont;
      if (l.city.selected) {
        const nearestX=clamp(l.city.x,l.x,l.x+l.w), nearestY=clamp(l.city.y,l.y,l.y+l.h);
        context.beginPath(); context.moveTo(l.city.x,l.city.y); context.lineTo(nearestX,nearestY);
        context.strokeStyle='#f6bc7e';context.lineWidth=1;context.stroke();
        context.fillStyle='#2c3128';context.strokeStyle='#e2a86c';
        context.beginPath();context.roundRect(l.x,l.y,l.w,l.h,4);context.fill();context.stroke();
        context.fillStyle='#ffd393'; context.fillText(l.text,l.x+8,l.y+l.h/2);
      } else {
        context.lineWidth=3.4;context.strokeStyle='rgba(26,42,40,.92)';
        context.strokeText(l.text,l.x+2,l.y+l.h/2);
        context.fillStyle='#e1e7d7';context.fillText(l.text,l.x+2,l.y+l.h/2);
      }
    }
  }
  const web = document.createElement('div');
  web.className = 'city-star-web';
  canvas.parentElement.append(web);
  let webKey = '';
  let webEdges = [];
  function webRadius() {
    return Math.max(40,Math.min(152,(width-64)/2,(height-100)/2));
  }
  function makeWebRoom(cityName) {
    if (!width || !height) return;
    const [x,y]=position(...ATLAS.cities[cityName].point);
    const radius=webRadius();
    const targetX=clamp(x,radius+29,width-radius-29);
    const targetY=clamp(y,radius+30,height-radius-32);
    if (targetX!==x || targetY!==y) pan(targetX-x,targetY-y);
  }
  function webNode(node, angle, radius, parent) {
    const x=radius*Math.cos(angle), y=radius*Math.sin(angle);
    const button=document.createElement('button');
    button.type='button';
    button.className=parent?'web-leaf':'web-family';
    button.dataset.node=node.type;
    button.style.left=x+'px'; button.style.top=y+'px';
    button.style.setProperty('--star',node.color);
    button.title=node.label+' · '+node.count;
    button.setAttribute('aria-label',parent?parent.label+' › '+button.title:button.title);
    button.innerHTML=node.symbol;
    const count=document.createElement('small'); count.textContent=node.count; button.append(count);
    button.onclick=()=>window.atlasUI.chooseStar(node.type);
    web.append(button);
    return {x,y};
  }
  function drawWeb() {
    const groups = window.atlasUI.webGroups;
    const marker = markers.find(m => m.selected);
    web.hidden = !marker || !groups.length || marker.x < 0 || marker.y < 0 || marker.x > width || marker.y > height;
    if (web.hidden) return;
    const radius = webRadius();
    const cx = clamp(marker.x, radius+27, width-radius-27), cy = clamp(marker.y,radius+23,height-radius-23);
    web.style.left = cx+'px'; web.style.top = cy+'px';
    const key = JSON.stringify([groups,radius]);
    if (key !== webKey) {
      webKey = key;
      web.replaceChildren();
      webEdges=[];
      const sector=2*Math.PI/groups.length;
      for (const [i,group] of groups.entries()) {
        const angle=i*sector-Math.PI/2;
        const hub=webNode(group,angle,radius*.52,null);
        webEdges.push({to:hub,color:group.color});
        const spacing=Math.min(.44,sector/group.children.length);
        for (const [j,child] of group.children.entries()) {
          const branchAngle=angle+(j-(group.children.length-1)/2)*spacing;
          const tip=webNode(child,branchAngle,radius,group);
          webEdges.push({from:hub,to:tip,color:group.color});
        }
      }
    }
    for (const button of web.children) button.setAttribute('aria-pressed',String(button.dataset.node===window.atlasUI.webType));
    context.save();
    for (const {from,to,color} of webEdges) {
      context.strokeStyle=color;
      context.globalAlpha=from ? 0.58 : 0.48;
      context.lineWidth=from ? 1.15 : 1.5;
      context.beginPath(); context.moveTo(from?cx+from.x:marker.x,from?cy+from.y:marker.y);
      context.lineTo(cx+to.x,cy+to.y); context.stroke();
    }
    context.restore();
  }

  function render() {
    renderFrame=0;
    const bounds=canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !window.atlasUI) return;
    width=bounds.width; height=bounds.height;
    density=Math.min(devicePixelRatio||1,3);
    const bw=Math.round(width*density), bh=Math.round(height*density);
    if (canvas.width!==bw || canvas.height!==bh) { canvas.width=bw;canvas.height=bh; }
    context.setTransform(density,0,0,density,0,0);
    fit=Math.min((width-18)/widthKm,(height-22)/heightKm);
    terrain(); buildMarkers();
    const occupied=chooseLabels(protectedBoxes());
    regionNames(occupied);drawMarkers();drawWeb();
    const km=[5,10,20,50,100,200,500,1000,2000].filter(v=>v*fit*camera.zoom<85).pop()||5;
    scaleBar.textContent=window.atlasLocale.t('约 ','≈ ')+km+' km';
    scaleBar.style.setProperty('--scale-width',(km*fit*camera.zoom)+'px');
    zoomOut.disabled=camera.zoom<=.85; zoomIn.disabled=camera.zoom>=8;
  }
  function hit(x,y) {
    const label=labels.find(l=>x>=l.x && x<=l.x+l.w && y>=l.y && y<=l.y+l.h);
    if (label) return label.city;
    const near=markers.map(m=>[m,Math.hypot(x-m.x,y-m.y)]).filter(([m,d])=>d<=m.radius+5);
    near.sort((a,b)=>a[1]-b[1]);return near[0]?.[0];
  }
  const pointers=new Map();
  let gesture=null;
  function pinch() {
    const [a,b]=[...pointers.values()];
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  canvas.addEventListener('pointerdown',event=>{
    if (event.button!==0) return;
    const p=local(event);pointers.set(event.pointerId,p);canvas.setPointerCapture(event.pointerId);
    gesture=pointers.size===1?{start:p,moved:false}:{moved:true};
    canvas.style.cursor='grabbing';hideTip();draw();
  });
  canvas.addEventListener('pointermove',event=>{
    const p=local(event),last=pointers.get(event.pointerId);
    if (last) {
      const before=pointers.size===2?pinch():null;
      pointers.set(event.pointerId,p);
      if (before) { const after=pinch();pan(after.x-before.x,after.y-before.y);zoomAt(after.d/before.d,after.x,after.y); }
      else if (pointers.size===1) {
        if (!gesture.moved && Math.hypot(p.x-gesture.start.x,p.y-gesture.start.y)>4) gesture.moved=true;
        if (gesture.moved) pan(p.x-last.x,p.y-last.y);
      }
      return;
    }
    const city=hit(p.x,p.y), prev=hoverName;
    if (city) {
      hoverName=city.name;tip.textContent=window.atlasLocale.city(city.name)+' · '+city.count+window.atlasLocale.t(' 项条目',' entries');tip.hidden=false;
      tip.style.left=clamp(p.x+13,4,width-tip.offsetWidth-4)+'px';
      tip.style.top=clamp(p.y+14,4,height-tip.offsetHeight-4)+'px';
    } else hideTip();
    canvas.style.cursor=city?'pointer':'grab';
    if (prev!==hoverName) draw();
  });
  function finish(event) {
    if (!pointers.has(event.pointerId)) return;
    const p=local(event), tapped=event.type==='pointerup' && pointers.size===1 && !gesture.moved;
    pointers.delete(event.pointerId);
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    gesture=pointers.size?{moved:true}:null;
    canvas.style.cursor=pointers.size?'grabbing':'grab';
    if (tapped) {const city=hit(p.x,p.y);if(city) window.atlasUI.pickCity(city.name);}
    draw();
  }
  canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);
  canvas.addEventListener('lostpointercapture',finish);
  canvas.addEventListener('pointerleave',()=>{hideTip();draw();});
  canvas.addEventListener('wheel',event=>{
    event.preventDefault();const p=local(event);
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?height:1);
    zoomAt(Math.exp(-clamp(delta,-300,300)*.0018),p.x,p.y);
  },{passive:false});
  canvas.addEventListener('keydown',event=>{
    const vectors={ArrowLeft:[55,0],ArrowRight:[-55,0],ArrowUp:[0,55],ArrowDown:[0,-55]};
    if(vectors[event.key]) pan(...vectors[event.key]);
    else if(['+','='].includes(event.key)) zoomAt(1.45);
    else if(event.key==='-') zoomAt(1/1.45);
    else if(event.key==='Home') reset(); else return;
    event.preventDefault();
  });
  zoomIn.addEventListener('click',()=>zoomAt(1.5));zoomOut.addEventListener('click',()=>zoomAt(1/1.5));
  document.querySelector('#reset-map').addEventListener('click',reset);
  window.atlasMap={draw,reset,reveal,makeWebRoom};
  new ResizeObserver(draw).observe(frame);
  draw();
})();

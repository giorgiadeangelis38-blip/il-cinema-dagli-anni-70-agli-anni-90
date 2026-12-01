'The Shining':'https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg',
  'The Silence of the Lambs':'https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg',
  'The Sixth Sense':'https://upload.wikimedia.org/wikipedia/en/a/a4/The_Sixth_Sense_poster.png',
  'The Terminator':'https://upload.wikimedia.org/wikipedia/en/6/6d/The_Terminator.png',
  'The Texas Chain Saw Massacre':'https://upload.wikimedia.org/wikipedia/en/a/a0/The_Texas_Chain_Saw_Massacre_%281974%29_theatrical_poster.jpg',
  'The Thin Red Line':'https://upload.wikimedia.org/wikipedia/en/a/ae/The_Thin_Red_Line_Poster.jpg',
  'The Thing':'https://upload.wikimedia.org/wikipedia/en/e/e3/The_Thing_%281982_film%29.png',
  'The Towering Inferno':'https://upload.wikimedia.org/wikipedia/en/5/5c/Towering_inferno_movie_poster.jpg',
  'The Truman Show':'https://upload.wikimedia.org/wikipedia/en/c/cd/Trumanshow.jpg',
  'The Usual Suspects':'https://upload.wikimedia.org/wikipedia/en/9/9c/Usual_suspects_ver1.jpg',
  'The Warriors':'https://upload.wikimedia.org/wikipedia/en/0/03/TheWarriors_1979_Movie_Poster.jpg',
  'The Wild Bunch':'https://upload.wikimedia.org/wikipedia/en/0/05/The_Wild_Bunch.JPG',
  'Titanic':'https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png',
  'Top Gun':'https://upload.wikimedia.org/wikipedia/en/4/46/Top_Gun_Movie.jpg',
  'Toy Story':'https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg',
  'Trainspotting':'https://upload.wikimedia.org/wikipedia/en/7/71/Trainspotting_ver2.jpg',
  'When Harry Met Sally...':'https://upload.wikimedia.org/wikipedia/en/1/1c/WhenHarryMetSallyPoster.jpg',
  'Willy Wonka & the Chocolate Factory':'https://upload.wikimedia.org/wikipedia/en/7/7f/WillyWonkaMoviePoster.jpg',
  'Witness':'https://upload.wikimedia.org/wikipedia/en/b/bc/Witness_movie.jpg'
};
function posterUrl(movie) {
  return posterUrls[movie.title.trim()] || posterUrls[movie.title] || posterFallback(movie);
}
function posterFallback(movie) {
  const title = movie.title.trim().replace(/&/g,'and').slice(0,24);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="270"><rect width="180" height="270" fill="#141414"/><rect x="10" y="10" width="160" height="250" rx="8" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="90" cy="78" r="32" fill="#d4af37" opacity=".16"/><path d="M72 78h36M90 60v36" stroke="#d4af37" stroke-width="2"/><text x="90" y="155" fill="#f4f4f5" font-family="Arial" font-size="15" font-weight="700" text-anchor="middle"><tspan x="90">${title}</tspan></text><text x="90" y="235" fill="#d4af37" font-family="Arial" font-size="12" text-anchor="middle">${movie.year} · ${movie.genres[0]}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const decadeLabel = d => `Anni '${String(d).slice(2)}`;
d3.select('#film-gallery').append('div').attr('class','film-gallery-track').selectAll('article').data([...movies, ...movies]).join('article').attr('class','film-card').html(m=>`<img src="${posterUrl(m)}" alt="Copertina di ${m.title}" loading="lazy"><div class="film-card-copy"><h3>${m.title}</h3><p>${m.year} · ${m.director}</p></div>`);

const AUDIO_URL = 'https://giorgiadeangelis38-blip.github.io/il-cinema-dagli-anni-70-ai-90/colonna-sonora.mp3';
const musicButton = document.querySelector('#music-toggle');
let navMusicButton = null;
let musicOn = false;

const audioTrack = new Audio(AUDIO_URL);
audioTrack.loop = true;
audioTrack.preload = 'auto';

function syncMusicUI(playing) {
  if (musicButton) {
    musicButton.textContent = playing
      ? '■ Disattiva musica'
      : '♫ Attiva musica';
    musicButton.classList.toggle('playing', playing);
    musicButton.setAttribute('aria-pressed', String(playing));
  }
  if (navMusicButton) {
    navMusicButton.classList.toggle('playing', playing);
    navMusicButton.setAttribute('aria-pressed', String(playing));
    navMusicButton.setAttribute('aria-label', playing ? 'Disattiva musica' : 'Attiva musica');
    navMusicButton.title = playing ? 'Disattiva musica' : 'Attiva musica';
  }
}

function startAudioTrack() {
  audioTrack.play().then(() => {
    musicOn = true;
    syncMusicUI(true);
  }).catch(() => {
    musicOn = false;
    syncMusicUI(false);
  });
}

function stopAudioTrack() {
  audioTrack.pause();
  musicOn = false;
  syncMusicUI(false);
}

function toggleMusic() {
  if (musicOn || !audioTrack.paused) {
    stopAudioTrack();
  } else {
    startAudioTrack();
  }
}

audioTrack.addEventListener('pause', () => {
  if (!audioTrack.ended) {
    musicOn = false;
    syncMusicUI(false);
  }
});

audioTrack.addEventListener('playing', () => {
  musicOn = true;
  syncMusicUI(true);
});

if (musicButton) {
  musicButton.addEventListener('click', toggleMusic);
}

const decadeData = d => movies.filter(m => m.decade === d);
const totalBox = d3.sum(movies, m => m.boxOffice || 0);
d3.select('#stats').html(`
  <div class="stat"><b>${movies.length}</b><span>Film nel dataset</span></div>
  <div class="stat"><b>3</b><span>Decenni a confronto</span></div>
  <div class="stat"><b>${new Set(movies.map(m => m.director)).size}</b><span>Registi unici</span></div>
  <div class="stat"><b>$${(totalBox / 1000).toFixed(1)}B</b><span>Incasso totale</span></div>`);

const STRIP_FRAMES = [
  ['https://images.pexels.com/photos/5826828/pexels-photo-5826828.jpeg?auto=compress&cs=tinysrgb&w=800', 'Proiettore'],
  ['https://images.pexels.com/photos/18413963/pexels-photo-18413963.jpeg?auto=compress&cs=tinysrgb&w=800', 'Proiezione e scrittura'],
  ['https://images.pexels.com/photos/5627837/pexels-photo-5627837.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ciak e macchina da presa'],
  ['https://images.pexels.com/photos/5627838/pexels-photo-5627838.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ciak su legno'],
  ['https://images.pexels.com/photos/3692639/pexels-photo-3692639.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ripresa in esterna'],
  ['https://images.pexels.com/photos/3692637/pexels-photo-3692637.jpeg?auto=compress&cs=tinysrgb&w=800', 'Il volto della scena'],
  ['https://images.pexels.com/photos/3692641/pexels-photo-3692641.jpeg?auto=compress&cs=tinysrgb&w=800', 'Operatore alla cinepresa'],
  ['https://images.pexels.com/photos/30396798/pexels-photo-30396798.jpeg?auto=compress&cs=tinysrgb&w=800', 'Troupe sul set'],
  ['https://images.pexels.com/photos/30697922/pexels-photo-30697922.jpeg?auto=compress&cs=tinysrgb&w=800', 'Regia'],
  ['https://images.pexels.com/photos/28613680/pexels-photo-28613680.jpeg?auto=compress&cs=tinysrgb&w=800', 'Rig di ripresa']
];
d3.select('#film-strip').append('div').attr('class', 'film-strip-track')
  .selectAll('figure').data([...STRIP_FRAMES, ...STRIP_FRAMES]).join('figure').attr('class', 'film-frame')
  .html(d => `<img src="${d[0]}" alt="" loading="lazy">`);

function chartSize(el, height) { const width = Math.max(300, el.parentElement.clientWidth - 20); return {width, height}; }
function addAxesStyle(selection) { selection.selectAll('text').attr('fill','#a1a1aa').attr('font-size',11); selection.selectAll('line').attr('stroke','#333').attr('stroke-dasharray','3 3'); selection.select('.domain').attr('stroke','#555'); }
function moveTip(event) {
  const pad = 14;
  const tipNode = tooltip.node();
  const rect = tipNode ? tipNode.getBoundingClientRect() : { width: 260, height: 80 };
  let left = event.clientX + pad;
  let top = event.clientY - rect.height - 10;
  if (left + rect.width > window.innerWidth - 12) {
    left = Math.max(12, event.clientX - rect.width - pad);
  }
  if (top < 12) {
    top = Math.min(window.innerHeight - rect.height - 12, event.clientY + 18);
  }
  tooltip.style('left', `${left}px`).style('top', `${top}px`);
}
function showTip(event, html) {
  tooltip.style('opacity', 1).html(html);
  moveTip(event);
}
function hideTip() { tooltip.style('opacity', 0); }

let selectedFilm = movies.find(m => m.title === 'Titanic') || movies[0];

function ensureFilmDetailVisible() {
  const detailEl = document.querySelector('#film-detail');
  if (!detailEl) return;
  const rect = detailEl.getBoundingClientRect();
  const topSafe = 74;
  const bottomSafe = window.innerHeight - 82;
  const availableH = Math.max(120, bottomSafe - topSafe);

  if (rect.height >= availableH) {
    const targetTop = window.scrollY + rect.top - topSafe;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    return;
  }

  if (rect.bottom > bottomSafe) {
    const delta = rect.bottom - bottomSafe;
    window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'smooth' });
  } else if (rect.top < topSafe) {
    const delta = rect.top - topSafe;
    window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'smooth' });
  }
}

function renderFilmDetail(movie, shouldScroll = false) {
  selectedFilm = movie;
  d3.select('#film-detail').html(`<img src="${posterUrl(movie)}" alt="Copertina di ${movie.title}"><div><div class="kicker">FILM SELEZIONATO · CLICCA UN PUNTO</div><h3>${movie.title}</h3><p>${movie.year} · ${movie.genres.join(', ')} · Regia di ${movie.director}</p><p>Incasso: <strong>${d3.format(',.1f')(movie.boxOffice || 0)}M</strong> · Voto IMDb: <strong>${movie.rating}</strong></p></div>`);
  if (shouldScroll) {
    requestAnimationFrame(() => ensureFilmDetailVisible());
  }
}

function renderGenres() {
  const el = document.querySelector('#genre-chart');
  if (!el) return;
  const width = Math.max(300, el.parentElement.clientWidth - 20);
  const margin = { top: 12, right: 48, bottom: 40, left: 120 };
  const genres = [...new Set(movies.map(m => m.genres[0]))];
  const rows = genres
    .map(genre => ({
      genre,
      ...Object.fromEntries([1970, 1980, 1990].map(d => [d, decadeData(d).filter(m => m.genres[0] === genre).length]))
    }))
    .sort((a, b) => d3.sum([1970, 1980, 1990], d => b[d]) - d3.sum([1970, 1980, 1990], d => a[d]));
  const height = rows.length * 66 + margin.top + margin.bottom;
  const iw = width - margin.left - margin.right;
  const ih = height - margin.top - margin.bottom;
  const svg = d3.select(el).attr('viewBox', `0 0 ${width} ${height}`);
  svg.selectAll('*').remove();
  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
  const maxX = d3.max(rows, r => d3.max([1970, 1980, 1990], k => r[k])) || 1;
  const x = d3.scaleLinear().domain([0, maxX]).range([0, iw]).nice();
  const y = d3.scaleBand().domain(rows.map(r => r.genre)).range([0, ih]).paddingInner(.3);
  const yDec = d3.scaleBand().domain([1970, 1980, 1990]).range([0, y.bandwidth()]).padding(.15);

  x.ticks(5).forEach(t =>
    g.append('line')
      .attr('x1', x(t)).attr('x2', x(t))
      .attr('y1', 0).attr('y2', ih)
      .attr('stroke', '#27272a')
      .attr('stroke-dasharray', '3 3')
  );

  addAxesStyle(g.append('g').attr('transform', `translate(0,${ih})`).call(d3.axisBottom(x).ticks(5).tickFormat(d3.format('d'))));
  g.append('g').call(d3.axisLeft(y).tickSize(0))
    .call(s => s.select('.domain').remove())
    .call(s => s.selectAll('text').attr('fill', '#e4e4e7').attr('font-size', 12));

  rows.forEach((r, ri) => {
    const rowY = y(r.genre) ?? 0;
    [1970, 1980, 1990].forEach(dec => {
      const v = r[dec];
      const by = rowY + (yDec(dec) ?? 0);
      const bh = yDec.bandwidth();
      const titles = decadeData(dec)
        .filter(m => m.genres[0] === r.genre)
        .map(m => m.title)
        .sort((a, b) => a.localeCompare(b));

      const tipHtml = v > 0
        ? `<b>${r.genre}</b> · ${decadeLabel(dec)} · ${v} film<br>${titles.join(' · ')}`
        : `<b>${r.genre}</b> · ${decadeLabel(dec)} · Nessun film`;

      g.append('rect')
        .attr('x', 0)
        .attr('y', by)
        .attr('width', 0)
        .attr('height', bh)
        .attr('rx', 3)
        .attr('fill', colors[dec])
        .style('cursor', 'default')
        .on('mouseenter', e => showTip(e, tipHtml))
        .on('mousemove', e => moveTip(e))
        .on('mouseleave', hideTip)
        .transition().duration(700).delay(ri * 60).attr('width', x(v));

      if (v > 0) {
        g.append('text')
          .attr('x', x(v) + 6)
          .attr('y', by + bh / 2)
          .attr('dy', '0.35em')
          .attr('fill', colors[dec])
          .attr('font-size', 11)
          .attr('font-weight', 600)
          .text(v);
      }
    });
  });
}

renderGenres();

function renderBoxOffice() {
  const el=document.querySelector('#boxoffice-chart');const {width,height}=chartSize(el,440);const margin={top:20,right:20,bottom:55,left:77};const iw=width-margin.left-margin.right,ih=height-margin.top-margin.bottom;const data=movies.filter(m=>m.boxOffice!=null);
  const svg=d3.select(el).attr('viewBox',`0 0 ${width} ${height}`).attr('height',height*el.parentElement.clientWidth/width||height);svg.selectAll('*').remove();const g=svg.append('g').attr('transform',`translate(${margin.left},${margin.top})`);const x=d3.scaleLinear().domain([1969,2000]).range([0,iw]);const y=d3.scaleLog().domain([3,d3.max(movies,m=>m.boxOffice)]).range([ih,0]);
  addAxesStyle(g.append('g').call(d3.axisLeft(y).tickValues([3,10,30,100,300,1000,3000]).tickFormat(d=>(d>=1000?`${d/1000}B`:`${d}M`)).tickSize(-iw)));addAxesStyle(g.append('g').attr('transform',`translate(0,${ih})`).call(d3.axisBottom(x).ticks(8).tickFormat(d3.format('d'))));g.append('text').attr('x',iw/2).attr('y',ih+43).attr('text-anchor','middle').attr('fill','#71717a').attr('font-size',12).text('Anno di uscita');g.append('text').attr('transform','rotate(-90)').attr('x',-ih/2).attr('y',-60).attr('text-anchor','middle').attr('fill','#71717a').attr('font-size',12).text('Incasso al botteghino (milioni $, scala log)');
  const radius=d3.scaleSqrt().domain([5,10]).range([4,11]);g.selectAll('circle').data(data).join('circle').attr('cx',m=>x(m.year)).attr('cy',m=>y(m.boxOffice)).attr('r',m=>radius(m.rating)).attr('fill',m=>colors[m.decade]).attr('opacity',.8).attr('stroke','#080808').style('cursor','pointer').on('click',function(e,m){renderFilmDetail(m,true);}).on('mouseenter',(e,m)=>showTip(e,`<div class="film-tip"><img class="tooltip-poster" src="${posterUrl(m)}" alt="Copertina di ${m.title}"><div><b>${m.title}</b><br><span>${m.year} · ${m.genres.join(', ')}</span><br>Regia: ${m.director}<br>Incasso: ${d3.format(',.1f')(m.boxOffice)}M<br>Voto IMDb: ${m.rating}</div></div>`)).on('mousemove',e=>moveTip(e)).on('mouseleave',hideTip);
}
renderBoxOffice();
renderFilmDetail(selectedFilm, false);

let directorObserver=null;
function renderDirector(){
  const el=document.querySelector('#director-chart');
  const DECADES=[1970,1980,1990], TOP_N=12, ROW_H=44, BAR_H=24;
  const byDirector=new Map();
  movies.forEach(m=>{
    if(!byDirector.has(m.director)) byDirector.set(m.director,{name:m.director,ratings:[],boxes:[],perDecade:{1970:0,1980:0,1990:0}});
    const d=byDirector.get(m.director); d.ratings.push(m.rating); d.boxes.push(m.boxOffice||0); d.perDecade[m.decade]++;
  });
  const rows=[...byDirector.values()].map(d=>({name:d.name,total:d.ratings.length,perDecade:d.perDecade,avgRating:d3.mean(d.ratings)||0,avgBox:d3.mean(d.boxes)||0}))
    .sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name)).slice(0,TOP_N);
  const W=Math.max(320, Math.min(960, el.parentElement.clientWidth - 20));
  const H=rows.length*ROW_H+16;
  const labelW=Math.min(200,W*0.24), valueW=Math.min(200,W*0.22);
  const left=labelW+16, right=W-valueW-16, center=(left+right)/2;
  const unit=(right-left)/(d3.max(rows,r=>r.total)||1);
  const svg=d3.select(el).attr('viewBox',`0 0 ${W} ${H}`).attr('width','100%'); svg.selectAll('*').remove();
  if(directorObserver) directorObserver.disconnect();
  svg.append('line').attr('x1',center).attr('x2',center).attr('y1',0).attr('y2',H).attr('stroke','#3f3f46').attr('stroke-dasharray','3 4');
  const animators=[];
  rows.forEach((row,ri)=>{
    const rowY=8+ri*ROW_H, barY=rowY+(ROW_H-BAR_H)/2;
    const g=svg.append('g').attr('class','row');
    let cursor=center-(row.total*unit)/2;
    DECADES.forEach((dec,di)=>{
      const w=row.perDecade[dec]*unit;
      if(w<=0) return;
      const targetX=cursor; cursor+=w;
      const rect=g.append('rect').attr('x',center).attr('y',barY).attr('width',0).attr('height',BAR_H).attr('rx',4).attr('fill',colors[dec]);
      animators.push(()=>rect.transition().delay(ri*120+di*90).duration(900).ease(d3.easeCubicOut).attr('x',targetX).attr('width',w));
    });
    const nameLabel=g.append('text').attr('x',labelW).attr('y',rowY+ROW_H/2).attr('dy','0.35em').attr('text-anchor','end').attr('fill','#e4e4e7').attr('font-size',13).attr('font-weight',600).attr('opacity',0).text(row.name);
    const countLabel=g.append('text').attr('x',right+16).attr('y',rowY+ROW_H/2-2).attr('fill','#fafafa').attr('font-size',13).attr('font-weight',700).attr('opacity',0).text(`${row.total} film · media ${row.avgRating.toFixed(2)}`);
    const decadeLabel=g.append('text').attr('x',right+16).attr('y',rowY+ROW_H/2+14).attr('fill','#a1a1aa').attr('font-size',11).attr('opacity',0).text(DECADES.map(d=>`'${String(d).slice(2)}: ${row.perDecade[d]}`).join('  ·  '));
    animators.push(()=>{
      const delay=ri*120+250;
      [nameLabel,countLabel,decadeLabel].forEach(t=>t.transition().delay(delay).duration(600).attr('opacity',1));
    });
    g.append('rect').attr('x',0).attr('y',rowY).attr('width',W).attr('height',ROW_H).attr('fill','transparent')
      .on('mouseenter',e=>{
        svg.selectAll('g.row').style('opacity',.35); g.style('opacity',1);
        showTip(e,`<b>${row.name}</b><br>${row.total} film nel dataset · media IMDb ${row.avgRating.toFixed(2)}<br>Incasso medio: ${d3.format(',.0f')(row.avgBox)}M<br>${DECADES.map(d=>`'${String(d).slice(2)}: ${row.perDecade[d]}`).join(' · ')}`);
      })
      .on('mousemove',e=>moveTip(e))
      .on('mouseleave',()=>{ svg.selectAll('g.row').style('opacity',1); hideTip(); });
  });
  directorObserver=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){ animators.forEach(run=>run()); directorObserver.disconnect(); }
  },{threshold:.35});
  directorObserver.observe(el);
}
renderDirector();

function renderRatings(){
  const el=document.querySelector('#rating-chart');
  const {width,height}=chartSize(el,360);
  const margin={top:28,right:20,bottom:66,left:46};
  const iw=width-margin.left-margin.right, ih=height-margin.top-margin.bottom;
  const svg=d3.select(el).attr('viewBox',`0 0 ${width} ${height}`);
  svg.selectAll('*').remove();
  const g=svg.append('g').attr('transform',`translate(${margin.left},${margin.top})`);
  const x0=d3.scaleBand().domain(['1970','1980','1990']).range([0,iw]).padding(.2);
  const xRating=d3.scaleLinear().domain([5.5,10]).range([0,x0.bandwidth()]);
  const bins=decade=>d3.bin().domain([5.5,10]).thresholds(d3.range(5.5,10.01,.5))(decadeData(decade).map(m=>m.rating));
  const allBins=[1970,1980,1990].map(d=>bins(d));
  const y=d3.scaleLinear().domain([0,d3.max(allBins,b=>d3.max(b,x=>x.length))+1]).range([ih,0]);
  addAxesStyle(g.append('g').attr('transform',`translate(0,${ih})`).call(d3.axisBottom(x0).tickFormat(d=>`'${d.slice(2)}`)));
  addAxesStyle(g.append('g').call(d3.axisLeft(y).ticks(5).tickSize(-iw)));
  [1970,1980,1990].forEach((dec,idx)=>{
    const gd=g.append('g').attr('transform',`translate(${x0(String(dec))},0)`);
    gd.selectAll('rect').data(allBins[idx]).join('rect')
      .attr('x',b=>xRating(b.x0)).attr('y',b=>y(b.length))
      .attr('width',b=>Math.max(0,xRating(b.x1)-xRating(b.x0)-2))
      .attr('height',b=>ih-y(b.length)).attr('fill',colors[dec]).attr('rx',2)
      .on('mouseenter',(e,b)=>showTip(e,`${decadeLabel(dec)}<br><b>${b.x0.toFixed(1)}–${b.x1.toFixed(1)}</b> · ${b.length} film`))
      .on('mousemove',e=>moveTip(e)).on('mouseleave',hideTip);
    const mean=d3.mean(decadeData(dec),m=>m.rating);
    g.append('text').attr('x',x0(String(dec))+x0.bandwidth()/2).attr('y',ih+30).attr('text-anchor','middle').attr('fill','#a1a1aa').attr('font-size',12).attr('font-weight',600).text(`Voto medio ${mean.toFixed(1)}`);
  });
}
renderRatings();
const SECTION_IDS=['hero','intro','generi','botteghino','filmografia','valutazioni','registi','scoperte','dati'];
window.addEventListener('resize',()=>{renderGenres();renderBoxOffice();renderDirector();renderRatings()});

const sectionNav=document.createElement('nav');
sectionNav.className='section-nav';
sectionNav.setAttribute('aria-label','Navigazione sezioni');
sectionNav.innerHTML=`<button type="button" data-action="prev" aria-label="Sezione precedente">←</button><button type="button" data-action="top" aria-label="Torna su">Torna su</button><button type="button" data-action="music" class="nav-music" aria-label="Accendi sottofondo musicale" aria-pressed="false" title="Accendi sottofondo musicale">♫</button><button type="button" data-action="next" aria-label="Sezione successiva">→</button>`;
document.body.appendChild(sectionNav);
navMusicButton = sectionNav.querySelector('[data-action="music"]');
let currentSection=0;
let isAutoScrolling=false;
let scrollUnlockTimer=null;
function syncCurrentSection(){
  if(isAutoScrolling) return;
  const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if(nearBottom){
    currentSection = SECTION_IDS.length - 1;
    return;
  }
  const triggerY=window.innerHeight*0.4;
  let active=0;
  SECTION_IDS.forEach((id,idx)=>{
    const el=document.getElementById(id);
    if(el && el.getBoundingClientRect().top<=triggerY) active=idx;
  });
  currentSection=active;
}
window.addEventListener('scroll',syncCurrentSection,{passive:true});
sectionNav.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  const action=b.dataset.action;
  if(action==='music'){
    toggleMusic();
    return;
  }
  if(action==='top'){
    currentSection=0;
    isAutoScrolling=true;
    clearTimeout(scrollUnlockTimer);
    scrollUnlockTimer=setTimeout(()=>{isAutoScrolling=false;},850);
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }
  const nextIdx=action==='next'?Math.min(currentSection+1,SECTION_IDS.length-1):Math.max(currentSection-1,0);
  const target=document.getElementById(SECTION_IDS[nextIdx]);
  if(target){
    currentSection=nextIdx;
    isAutoScrolling=true;
    clearTimeout(scrollUnlockTimer);
    scrollUnlockTimer=setTimeout(()=>{isAutoScrolling=false;},850);
    target.scrollIntoView({behavior:'smooth',block:'start'});
  }
}));

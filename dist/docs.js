"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DOCS_HTML = void 0;
const SOURCES = [
  { key: 'kuramanime', label: 'Kuramanime', color: '#FF2E63', note: 'Terbaru/Popular kadang campur aduk, max ±8 halaman.' },
  { key: 'nanime', label: 'Nanime', color: '#37E6E6', note: 'Gak ada Anime Popular, streaming cuma bentuk embed.' },
  { key: 'kuronime', label: 'Kuronime', color: '#FFD23F', note: 'Ambil link streaming agak lambat (link terenkripsi).' },
];

const ENDPOINTS = [
  { method: 'GET', path: '/recent', desc: 'Episode rilisan terbaru.', qs: [{ key: 'page', placeholder: '1' }] },
  { method: 'GET', path: '/popular', desc: 'Anime paling populer.', qs: [{ key: 'page', placeholder: '1' }] },
  { method: 'GET', path: '/search', desc: 'Cari anime berdasarkan judul.', qs: [{ key: 'query', placeholder: 'nama anime' }, { key: 'page', placeholder: '1' }] },
  { method: 'GET', path: '/genre', desc: 'Daftar semua genre.' },
  { method: 'GET', path: '/genre/:genre', desc: 'Anime berdasarkan genre.', params: [{ key: 'genre', placeholder: 'action' }], qs: [{ key: 'page', placeholder: '1' }] },
  { method: 'GET', path: '/season', desc: 'Daftar semua season.' },
  { method: 'GET', path: '/season/:season', desc: 'Anime berdasarkan season.', params: [{ key: 'season', placeholder: 'winter-2026' }], qs: [{ key: 'page', placeholder: '1' }] },
  { method: 'GET', path: '/anime/:animeSlug', desc: 'Detail anime.', params: [{ key: 'animeSlug', placeholder: 'contoh-slug-anime' }] },
  { method: 'GET', path: '/anime/:animeId/:episodeId', desc: 'Link streaming per episode.', params: [{ key: 'animeId', placeholder: 'contoh-slug-anime' }, { key: 'episodeId', placeholder: '1' }] },
];

const DOCS_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>ANIYOI API — Dayynime Dossier</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Archivo+Black&family=Work+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
<style>
  :root{
    --navy:#14173D;
    --navy-2:#1D2154;
    --ink:#0B0B0F;
    --magenta:#FF2E63;
    --cyan:#37E6E6;
    --yellow:#FFD23F;
    --paper:#F3EFE3;
    --paper-dim:#E4DFCF;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{
    background:var(--navy);
    color:var(--paper);
    font-family:'Work Sans', sans-serif;
    min-height:100vh;
  }
  .display{font-family:'Bangers', cursive;letter-spacing:.03em;}
  .mono-label{font-family:'Archivo Black', sans-serif;text-transform:uppercase;letter-spacing:.04em;}

  .wrap{max-width:960px;margin:0 auto;padding:0 18px 90px;}

  /* ---- hero: comic cover ---- */
  .cover{
    position:relative;
    overflow:hidden;
    border:4px solid var(--ink);
    border-top:none;
    background:
      radial-gradient(circle, rgba(55,230,230,0.35) 1.6px, transparent 1.6px) 0 0/16px 16px,
      linear-gradient(160deg, var(--navy-2) 0%, var(--navy) 70%);
    padding:34px 22px 26px;
  }
  .issue-tag{
    display:inline-block;
    background:var(--yellow);
    color:var(--ink);
    border:3px solid var(--ink);
    padding:4px 12px;
    font-size:12px;
    transform:rotate(-3deg);
    margin-bottom:14px;
  }
  h1.title{
    font-size:clamp(40px,10vw,68px);
    color:var(--paper);
    -webkit-text-stroke:2px var(--ink);
    text-shadow:4px 4px 0 var(--magenta);
    margin:0 0 10px;
    line-height:.95;
  }
  .tagline{
    max-width:56ch;
    font-size:15px;
    color:var(--paper-dim);
    font-weight:600;
    margin:0 0 18px;
  }
  .base-plate{
    display:inline-flex;align-items:center;gap:8px;
    background:var(--paper);color:var(--ink);
    border:3px solid var(--ink);
    padding:8px 12px;
    font-size:12px;
  }
  .base-plate input{
    font-family:'Work Sans',sans-serif;font-weight:700;
    background:transparent;border:none;outline:none;color:var(--magenta);
    width:260px;
  }

  /* ---- chapter tabs ---- */
  .chapters{
    display:flex;gap:0;margin-top:22px;flex-wrap:wrap;
  }
  .chapter-tab{
    font-family:'Archivo Black',sans-serif;
    text-transform:uppercase;font-size:13px;
    padding:12px 18px;
    border:3px solid var(--ink);
    border-bottom:none;
    background:var(--paper-dim);
    color:var(--ink);
    cursor:pointer;
    margin-right:-3px;
    position:relative;top:3px;
    opacity:.6;
  }
  .chapter-tab.active{
    opacity:1;
    top:0;
    background:var(--paper);
  }
  .chapter-panel{display:none;}
  .chapter-panel.active{display:block;}

  .source-note{
    border:3px solid var(--ink);
    background:var(--paper);
    color:var(--ink);
    padding:12px 14px;
    font-size:13px;
    font-weight:600;
    margin:0 0 18px;
    position:relative;
  }
  .source-note::before{
    content:"PSST";
    font-family:'Archivo Black',sans-serif;
    font-size:11px;
    background:var(--yellow);
    border:2px solid var(--ink);
    padding:2px 8px;
    position:absolute;
    top:-13px; left:14px;
  }

  /* ---- endpoint panels ---- */
  .panel{
    border:3px solid var(--ink);
    background:var(--paper);
    color:var(--ink);
    margin-bottom:16px;
    position:relative;
  }
  .panel-head{
    display:flex;align-items:center;gap:12px;
    padding:14px 16px;
    cursor:pointer;
    user-select:none;
    flex-wrap:wrap;
    border-bottom:3px solid transparent;
  }
  .panel.open .panel-head{border-bottom-color:var(--ink);}
  .burst{
    --c: var(--magenta);
    font-family:'Archivo Black',sans-serif;
    font-size:11px;color:#fff;
    background:var(--c);
    padding:5px 10px;
    clip-path: polygon(10% 0%, 90% 0%, 100% 20%, 100% 80%, 90% 100%, 10% 100%, 0% 80%, 0% 20%);
    flex-shrink:0;
  }
  .panel-path{font-family:'Archivo Black',sans-serif;font-size:14px;color:var(--ink);}
  .panel-desc{font-size:13px;color:#3a3730;flex:1;min-width:140px;}
  .chev{font-family:'Archivo Black',sans-serif;font-size:14px;transition:transform .15s ease;}
  .panel.open .chev{transform:rotate(90deg);}

  .panel-body{display:none;padding:0 16px 18px;}
  .panel.open .panel-body{display:block;}
  .field-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0;}
  .field-row label{font-size:11px;font-weight:700;color:#3a3730;}
  .field-row input{
    border:2px solid var(--ink);background:var(--paper-dim);
    font-family:'Work Sans',sans-serif;font-size:13px;padding:6px 10px;
    min-width:140px;outline:none;
  }
  .bam-btn{
    font-family:'Archivo Black',sans-serif;
    background:var(--yellow);color:var(--ink);
    border:3px solid var(--ink);
    padding:9px 16px;
    cursor:pointer;
    text-transform:uppercase;font-size:12px;
    box-shadow:3px 3px 0 var(--ink);
  }
  .bam-btn:active{box-shadow:0 0 0 var(--ink);transform:translate(3px,3px);}
  .bam-btn:disabled{opacity:.5;cursor:wait;}
  .curl{
    background:var(--ink);color:var(--cyan);
    border:2px solid var(--ink);
    font-family:monospace;font-size:12px;
    padding:10px 12px;overflow-x:auto;white-space:pre;margin:10px 0;
  }
  .curl b{color:var(--yellow);}
  .out{
    display:none;
    background:#0B0B0F;color:#DFF7F0;
    border:2px solid var(--ink);
    font-family:monospace;font-size:12px;
    padding:12px;max-height:320px;overflow:auto;white-space:pre-wrap;word-break:break-word;
  }
  .out.show{display:block;}
  .status-line{font-size:11px;font-weight:700;margin-top:8px;display:none;}
  .status-line.show{display:block;}
  .status-line.ok{color:#1c8a5f;}
  .status-line.err{color:var(--magenta);}

  footer{
    margin-top:36px;padding:16px 0;border-top:3px solid var(--ink);
    font-size:12px;color:var(--paper-dim);display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="cover">
    <span class="issue-tag mono-label">VOL. 01 — MULTI SOURCE</span>
    <h1 class="title display">ANIYOI API</h1>
    <p class="tagline">Feed data anime &amp; tautan streaming subtitle Indonesia dari tiga sumber sekaligus. Dipakai buat suplai konten ke Dayynime-v3.</p>
    <div class="base-plate">
      <span class="mono-label">BASE</span>
      <input id="base-input" spellcheck="false" />
    </div>
    <div class="chapters" id="chapters"></div>
  </div>

  <div id="panels-wrap"></div>

  <footer>
    <span>Scraper berbasis aniyoi-api oleh miukyo (lisensi MIT).</span>
    <span>Data bersumber dari pihak ketiga — dipakai atas tanggung jawab pengguna sendiri.</span>
  </footer>
</div>

<script>
const SOURCES = ${JSON.stringify(SOURCES)};
const ENDPOINTS = ${JSON.stringify(ENDPOINTS)};

const baseInput = document.getElementById('base-input');
baseInput.value = window.location.origin;

const chaptersEl = document.getElementById('chapters');
const panelsWrap = document.getElementById('panels-wrap');

function buildPath(sourceKey, ep, values){
  let p = ep.path;
  (ep.params||[]).forEach(pr => { p = p.replace(':'+pr.key, encodeURIComponent(values[pr.key]||pr.placeholder||'')); });
  const qsParts = (ep.qs||[]).map(q => {
    const v = values[q.key];
    return v ? (q.key+'='+encodeURIComponent(v)) : null;
  }).filter(Boolean);
  return '/'+sourceKey+p + (qsParts.length ? ('?'+qsParts.join('&')) : '');
}

SOURCES.forEach((src, si) => {
  const tab = document.createElement('div');
  tab.className = 'chapter-tab mono-label' + (si===0 ? ' active' : '');
  tab.textContent = src.label;
  tab.addEventListener('click', () => {
    document.querySelectorAll('.chapter-tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.chapter-panel').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('chapter-'+src.key).classList.add('active');
  });
  chaptersEl.appendChild(tab);

  const chapterPanel = document.createElement('div');
  chapterPanel.className = 'chapter-panel' + (si===0 ? ' active' : '');
  chapterPanel.id = 'chapter-'+src.key;

  const note = document.createElement('div');
  note.className = 'source-note';
  note.textContent = src.note;
  chapterPanel.appendChild(note);

  ENDPOINTS.forEach((ep) => {
    const panel = document.createElement('div');
    panel.className = 'panel';

    const allFields = [...(ep.params||[]), ...(ep.qs||[])];
    const fieldsHtml = allFields.map(f =>
      '<label>'+f.key+'<br/><input data-key="'+f.key+'" placeholder="'+(f.placeholder||'')+'" /></label>'
    ).join('');

    panel.innerHTML =
      '<div class="panel-head">'+
        '<span class="burst" style="--c:'+src.color+'">'+ep.method+'</span>'+
        '<span class="panel-path">/'+src.key+ep.path+'</span>'+
        '<span class="panel-desc">'+ep.desc+'</span>'+
        '<span class="chev">&#9656;</span>'+
      '</div>'+
      '<div class="panel-body">'+
        '<div class="field-row">'+fieldsHtml+'<button class="bam-btn">BAM! Coba</button></div>'+
        '<div class="curl"></div>'+
        '<pre class="out"></pre>'+
        '<div class="status-line"></div>'+
      '</div>';

    panel.querySelector('.panel-head').addEventListener('click', ()=> panel.classList.toggle('open'));

    const curlEl = panel.querySelector('.curl');
    const outEl = panel.querySelector('.out');
    const statusEl = panel.querySelector('.status-line');
    const btn = panel.querySelector('.bam-btn');
    const inputs = panel.querySelectorAll('input[data-key]');

    const currentPath = () => {
      const vals = {};
      inputs.forEach(inp => vals[inp.dataset.key] = inp.value.trim());
      return buildPath(src.key, ep, vals);
    };
    const refreshCurl = () => { curlEl.innerHTML = 'curl -s <b>'+(baseInput.value||'')+currentPath()+'</b>'; };
    refreshCurl();
    inputs.forEach(inp => inp.addEventListener('input', refreshCurl));
    baseInput.addEventListener('input', refreshCurl);

    btn.addEventListener('click', async (e)=>{
      e.stopPropagation();
      const path = currentPath();
      btn.disabled = true; btn.textContent = 'NGEBUT...';
      statusEl.className = 'status-line show';
      statusEl.textContent = 'Menghubungi '+path+' ...';
      outEl.className = 'out';
      try{
        const started = performance.now();
        const res = await fetch(path);
        const ms = Math.round(performance.now()-started);
        const text = await res.text();
        let pretty = text;
        try{ pretty = JSON.stringify(JSON.parse(text), null, 2); }catch(_e){}
        outEl.textContent = pretty;
        outEl.classList.add('show');
        statusEl.className = 'status-line show ' + (res.ok ? 'ok' : 'err');
        statusEl.textContent = (res.ok ? 'KENA TELAK' : 'MELESET') + ' — HTTP '+res.status+' · '+ms+'ms';
      }catch(err){
        statusEl.className = 'status-line show err';
        statusEl.textContent = 'GAGAL TERHUBUNG — '+err.message;
      }finally{
        btn.disabled = false; btn.textContent = 'BAM! Coba';
      }
    });

    chapterPanel.appendChild(panel);
  });

  panelsWrap.appendChild(chapterPanel);
});
</script>
</body>
</html>`;

exports.DOCS_HTML = DOCS_HTML;

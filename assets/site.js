(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const posts = [...window.refreshers].sort((a,b) => b.date.localeCompare(a.date));
  const home = !!$("#featured");
  const current = posts.find(p => location.pathname.endsWith('/' + p.file));
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem('dcr.' + key)) ?? fallback; }
    catch { return fallback; }
  }
  function store(key, value) {
    try { localStorage.setItem('dcr.' + key, JSON.stringify(value)); }
    catch { notify('Changes will only last for this page view.'); }
  }
  let saved = new Set(load('saved', []));
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role','status');
  document.body.append(toast);
  let timer;
  function notify(text) {
    toast.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => toast.textContent = '', 2200);
  }
  const paths = {
    spark: 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19',
    stack: 'm3 7 9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4',
    bolt: 'm14 2-11 12h8l-1 8 11-13h-8z',
    bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
    moon: 'M21 13a9 9 0 1 1-10-10A7 7 0 0 0 21 13Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
    arrow: 'M4 12h16m-6-6 6 6-6 6',
    search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM16 16l5 5',
    copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
    check: 'm4 12 5 5L20 6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
    github: 'M8 20c-4 1.5-4-2-6-2.5M8 22v-3.5c0-1 .1-1.5.6-2-4-.5-6.6-2-6.6-6.6C2 8 2.7 6.7 4 5.5 3.8 5 3.2 3.6 4 2c0 0 1.5-.4 4.5 1.5a13 13 0 0 1 7 0C18.5 1.6 20 2 20 2c.8 1.6.2 3 0 3.5 1.3 1.2 2 2.5 2 4.4 0 4.6-2.6 6.1-6.6 6.6.5.5.6 1 .6 2V22'
  };
  function icon(name) {
    return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  }
  const symbols = {
    Python: '<path fill="#4785b6" d="M12 1C6 1 6 3 6 5v2h6v1H4c-4 0-4 9 0 9h2v-2c0-2.4 1.6-4 4-4h5c1.7 0 3-1.3 3-3V5c0-2 0-4-6-4Z"/><circle fill="white" cx="9" cy="4.5" r="1"/><path fill="#ffc93c" d="M12 23c6 0 6-2 6-4v-2h-6v-1h8c4 0 4-9 0-9h-1v1c0 2.4-1.6 4-4 4h-5c-1.7 0-3 1.3-3 3v4c0 2 0 4 5 4Z"/><circle fill="white" cx="15" cy="19.5" r="1"/>',
    FastAPI: '<circle fill="#009988" cx="12" cy="12" r="11"/><path fill="white" d="M14 3 5 14h6l-1 7 9-11h-6z"/>',
    JavaScript: '<rect x="1" y="1" width="22" height="22" rx="3" fill="#f7da35"/><text x="5" y="20" fill="#232323" font-family="Arial" font-size="13" font-weight="bold">JS</text>',
    "Node.js": '<path fill="#509e44" d="m12 1 10 5.5v11L12 23 2 17.5v-11z"/><path fill="#7ac565" d="m12 1 10 5.5L12 23z"/>',
    "React.js": '<g fill="none" stroke="#24b6df" stroke-width="1.4">'+[0,60,120].map(a=>'<ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate('+a+' 12 12)"/>').join('')+'</g><circle fill="#24b6df" cx="12" cy="12" r="2"/>'
  };
  const logo = t => '<svg class="logo" viewBox="0 0 24 24" aria-hidden="true">'+symbols[t]+'</svg>';
  const date = p => new Date(p.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const saveButton = p => '<button class="square save" data-file="'+escape(p.file)+'">'+icon('bookmark')+'</button>';
  const prefix = home ? '' : './';
  $('#bar').innerHTML = '<div class="wrap top"><a class="brand" href="./"><img alt="" width="35" height="35" src="assets/mark.svg?v=2">Daily Coding Refresher</a><nav aria-label="Main"><a href="'+prefix+'#today">Today</a><a href="'+prefix+'#archive">Archive</a><a href="'+prefix+'#saved">'+icon('bookmark')+'Saved<span id="count"></span></a></nav><button id="theme" class="square"></button></div>';
  $('footer').innerHTML = '<div class="wrap bottom"><span>Daily Coding Refresher</span><a href="https://github.com/chandanch/daily-coding-refresher">'+icon('github')+' View on GitHub</a></div>';
  function theme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
    $('#theme').setAttribute('aria-label', dark ? 'Use light mode' : 'Use dark mode');
  }
  theme(load('dark',matchMedia('(prefers-color-scheme: dark)').matches));
  $('#theme').onclick = () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    theme(dark);
    store('dark',dark);
  };
  function updateSaved() {
    $('#count').textContent = saved.size || '';
    all('.save').forEach(b => {
      const active = saved.has(b.dataset.file);
      b.setAttribute('aria-pressed', String(active));
      b.title = active ? 'Remove from saved' : 'Save refresher';
      b.setAttribute('aria-label',b.title);
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.save');
    if (!b) return;
    const file = b.dataset.file;
    if (saved.has(file)) saved.delete(file); else saved.add(file);
    notify(saved.has(file) ? 'Saved in this browser' : 'Removed from saved');
    store('saved',[...saved]);
    if (home && location.hash === '#saved') render();
    updateSaved();
  });

  // Tokenize only plain text and escape every token before decorating it.
  function highlight(text, python) {
    const pattern = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60(?:\\.|[^\x60\\])*\x60|#[^\n]*|\/\/[^\n]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\()|\b(?:def|const|let|var|async|await|if|in|for|from|import|as|return|new|function|try|except|catch|else|raise|class|throw|export|default|yield|with|True|False|None|true|false|null|undefined)\b)/g;
    let out = '', last = 0;
    for (const m of text.matchAll(pattern)) {
      const t = m[0];
      const type = /^["'\x60]/.test(t) ? 'str' : (python ? /^#/ : /^\/\//).test(t) ? 'comment' : /^\d|^(True|False|None|true|false|null|undefined)$/.test(t) ? 'num' : text[m.index+t.length] === '(' ? 'fn' : 'kw';
      out += escape(text.slice(last,m.index))+'<span class="'+type+'">'+escape(t)+'</span>';
      last = m.index+t.length;
    }
    return out + escape(text.slice(last));
  }
  function styleCode(pre) {
    const raw = pre.textContent.trimEnd();
    const name = pre.dataset.name || 'Example';
    const box = document.createElement('div');
    box.className = 'editor';
    pre.replaceWith(box);
    box.innerHTML = '<div class="tab"><span class="lights" aria-hidden="true"></span><span>'+escape(name)+'</span><button class="square" aria-label="Copy code" title="Copy code">'+icon('copy')+'</button></div>';
    box.append(pre);
    pre.tabIndex = 0;
    pre.innerHTML = '<code>'+raw.split('\n').map(line => '<span class="line">'+highlight(line,name.endsWith('.py'))+'</span>').join('\n')+'</code>';
    const b = $('button',box);
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(raw);
        b.innerHTML = icon('check');
        notify('Code copied');
        setTimeout(() => b.innerHTML = icon('copy'),1500);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        notify('Code selected. Press Ctrl+C or ⌘C to copy.');
      }
    };
  }
  let filter = 'All';
  function render() {
    const onlySaved = location.hash === '#saved';
    const query = $('#search').value.toLowerCase().trim();
    const matches = posts.filter(p => (!onlySaved || saved.has(p.file)) &&
      (filter === 'All' || p.topic === filter) &&
      [p.title,p.topic,p.summary,...p.tags].join(' ').toLowerCase().includes(query));
    $('#heading').textContent = onlySaved ? 'Saved refreshers' : 'All refreshers';
    all('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === filter)));
    $('#results').innerHTML = matches.map(p =>
      '<div class="row"><a href="'+escape(p.file)+'"><span class="tile">'+logo(p.topic)+'</span><div><div class="rowmeta">'+escape(p.topic)+' <span>·</span> '+p.minutes+' min read</div><h3>'+escape(p.title)+'</h3></div><time>'+date(p)+'</time></a>'+saveButton(p)+'</div>'
    ).join('') || '<div class="empty">'+(onlySaved && !saved.size ? 'Bookmark a refresher to find it here on this device.' : 'No matching refreshers yet. <button id="reset">Clear filters</button>')+'</div>';
    if ($('#reset')) $('#reset').onclick = clearFilters;
    updateSaved();
  }
  function clearFilters() {
    filter = 'All';
    $('#search').value = '';
    render();
  }
  function feature(p) {
    const q = p.preview;
    const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
    $('#featured').innerHTML =
      '<div class="eyebrow">'+icon('spark')+(p.date === today ? 'Today’s' : 'Latest')+' refresher<span></span><time>'+date(p)+'</time></div>'+
      '<h1>'+escape(p.title).replace(/(\w+\([^()]*\))/g,'<code>$1</code>')+'</h1>'+
      '<p>'+escape(p.summary)+'</p>'+
      '<div class="meta">'+logo(p.topic)+'<strong>'+escape(p.topic)+'</strong><i></i>'+icon('clock')+p.minutes+' min read</div>'+
      '<div class="actions"><a class="primary" href="'+escape(p.file)+'">Read refresher '+icon('arrow')+'</a>'+saveButton(p)+'</div>';
    $('#quiz').innerHTML = '<pre data-name="'+escape(q.name)+'"><code>'+escape(q.code)+'</code></pre><div class="challenge"><h3>'+icon('bolt')+escape(q.question)+'</h3><div class="options">'+q.options.map((x,i)=>'<button><span aria-hidden="true">'+String.fromCharCode(65+i)+'</span>'+escape(x)+'</button>').join('')+'</div><p role="status"></p></div>';
    const choices = all('.options button');
    choices.forEach((b,i) => b.onclick = () => {
      choices.forEach((item,n) => {
        item.className = n === q.answer ? 'correct' : n === i ? 'wrong' : '';
        item.setAttribute('aria-pressed',String(n === i));
      });
      $('.challenge p').textContent = (i === q.answer ? 'Correct! ' : 'Answer: '+q.options[q.answer]+'. ') + q.why;
    });
  }
  function navigate() {
    const page = location.hash || '#today';
    all('#bar nav a').forEach(a => a.setAttribute('aria-current', a.hash === page ? 'location' : 'false'));
    clearFilters();
    if (page === '#saved' || page === '#archive') $('#archive').scrollIntoView();
    else if (page === '#today') window.scrollTo(0,0);
  }
  if (home) {
    feature(posts[0]);
    $('#heading').insertAdjacentHTML('beforebegin',icon('stack'));
    $('[data-icon="search"]').innerHTML = icon('search');
    $('.filters').innerHTML = ['All',...Object.keys(symbols)].map(t => '<button data-topic="'+t+'">'+(t==='All' ? '' : logo(t))+t+'</button>').join('');
    all('.filters button').forEach(b => b.onclick = () => {filter = b.dataset.topic; render();});
    $('#search').oninput = render;
    document.addEventListener('keydown',e => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && document.activeElement !== $('#search')) {
        e.preventDefault();
        $('#search').focus();
      }
    });
    window.addEventListener('hashchange',navigate);
    navigate();
  } else if (current) {
    document.body.classList.add('reading');
    $('.end').insertAdjacentHTML('beforeend',saveButton(current));
    $('article .meta').insertAdjacentHTML('afterbegin',logo(current.topic));
    updateSaved();
  }
  all('pre').forEach(styleCode);
})();

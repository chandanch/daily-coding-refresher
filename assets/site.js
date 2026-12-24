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
    (document.querySelector('dialog[open]') || document.body).append(toast);
    toast.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => toast.textContent = '', 2200);
  }
  const paths = {
    up: 'M5 19 19 5M5 5h14v14',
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
  const topics = ['Python','FastAPI','JavaScript','Node.js','React.js'];
  const date = p => new Date(p.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const saveButton = p => '<button class="square save" data-file="'+escape(p.file)+'">'+icon('bookmark')+'</button>';
  const prefix = home ? '' : './';
  $('#bar').innerHTML = '<div class="wrap top"><a class="brand" href="./" aria-label="Daily Coding Refresher"><img alt="" width="32" height="32" src="assets/mark.svg?v=4">DCR</a>'+
    '<nav aria-label="Main"><a href="'+prefix+'#today">Today</a><a href="'+prefix+'#archive">Archive</a><a href="'+prefix+'#saved">Saved<span id="count"></span></a></nav>'+
    '<div class="tools"><button id="theme" class="square"></button><button class="open-quiz" data-quiz>Quick quiz '+icon('up')+'</button></div></div>';
  $('footer').innerHTML = '<div class="wrap bottom"><a href="./" class="brand">Daily Coding Refresher<span class="period">.</span></a><a href="https://github.com/chandanch/daily-coding-refresher">'+icon('github')+' GitHub</a></div>';
  function theme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('meta[name="theme-color"]')?.setAttribute('content',dark?'#171715':'#f7f7f5');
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
  document.body.insertAdjacentHTML('beforeend', "<dialog id=\"quiz\" aria-labelledby=\"quiz-heading\"> <div class=\"dialog-bar\"><h2 id=\"quiz-heading\">Quick quiz</h2><button aria-label=\"Close quiz\" class=\"square\" id=\"close\">×</button></div> <div id=\"question\"></div> </dialog>");
  const quiz = $('#quiz');
  function showQuiz(p) {
    const q = p.preview;
    $('#quiz-heading').textContent = p.topic + ' quiz';
    $('#question').innerHTML = '<pre data-name="'+escape(q.name)+'"><code>'+escape(q.code)+'</code></pre><div class="challenge"><h3>'+icon('bolt')+escape(q.question)+'</h3><div class="options">'+q.options.map((x,i)=>'<button><span aria-hidden="true">'+String.fromCharCode(65+i)+'</span>'+escape(x)+'</button>').join('')+'</div><p role="status"></p></div>';
    styleCode($('pre', quiz));
    quiz.showModal();
    const choices = all('.options button',quiz);
    choices.forEach((b,i) => b.onclick = () => {
      choices.forEach((item,n) => {
        item.className = n === q.answer ? 'correct' : n === i ? 'wrong' : '';
        item.setAttribute('aria-pressed',String(n === i));
      });
      $('.challenge p',quiz).textContent = (i === q.answer ? 'Correct! ' : 'Answer: '+q.options[q.answer]+'. ') + q.why;
    });
  }
  $('#close').onclick = () => quiz.close();
  quiz.onclick = e => {
    const r = quiz.getBoundingClientRect();
    if (e.target === quiz && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) quiz.close();
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-quiz]')) showQuiz(current || posts[0]);
  });
  if (!home) {
    if (current) {
      $('.end').insertAdjacentHTML('beforeend',saveButton(current));
      updateSaved();
    }
    all('article pre').forEach(styleCode);
    return;
  }

  let filter = 'All';
  const lead = posts[0];
  const feature = $('#featured');
  const results = $('#results');
  const search = $('#search');
  function artwork(p) {
    // Each stack gets a consistent cover, even when a new post has no image field.
    const slot = topics.indexOf(p.topic);
    return slot <= 0 ? '<img class="cover" alt="" src="assets/pairing.jpg" width="1300" height="867">' :
      '<span class="cover art art'+slot+'" aria-hidden="true"></span>';
  }
  function card(p) {
    return '<article class="card"><a href="'+escape(p.file)+'">'+artwork(p)+
      '<div class="caption"><span class="tag">'+escape(p.topic)+'</span><time>'+date(p)+'</time></div>'+
      '<h3>'+escape(p.title)+'</h3></a>'+saveButton(p)+'</article>';
  }
  function practice() {
    // Give this first edition useful companion links while the archive grows.
    if (lead.file !== '2026-12-24-python-strict-zip.html') return '';
    const links = [
      ['Quick quiz','What does next() return?', 'button data-quiz'],
      ['Exercise','Swap the invoice amounts', 'a href="'+lead.file+'#practice"'],
      ['Python reference','Why Python added strict mode', 'a href="https://peps.python.org/pep-0618/"']
    ];
    return links.map(([label,title,el],i) =>
      '<div class="card"><'+el+'><span class="cover art art'+(i+1)+'" aria-hidden="true"></span>'+
      '<span class="caption"><span class="tag">'+label+'</span>'+icon('up')+'</span>'+
      '<span class="title">'+title+'</span></'+el.split(' ')[0]+'></div>').join('');
  }
  function render() {
    const savedOnly = location.hash === '#saved';
    const archive = location.hash === '#archive';
    const query = search.value.toLowerCase().trim();
    const showLead = !savedOnly && !archive && !query && filter === 'All';
    const matches = posts.filter(p => (!savedOnly || saved.has(p.file)) &&
      (filter === 'All' || p.topic === filter) && (!showLead || p !== lead) &&
      [p.title,p.topic,p.summary,...p.tags].join(' ').toLowerCase().includes(query));
    feature.hidden = !showLead;
    all('.filters button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.topic === filter)));
    const heading = $('#heading');
    heading.className = showLead ? 'sr' : '';
    heading.textContent = savedOnly ? 'Saved refreshers' : showLead ?
      (matches.length ? 'More refreshers' : 'Practice and further reading') :
      query ? 'Search results' : filter !== 'All' ? filter : 'Archive';
    results.innerHTML = matches.length ? matches.map(card).join('') : showLead ? practice() :
      '<p class="empty">'+(savedOnly && !saved.size ? 'Save a refresher to find it here on this device.' :
      'No matching refreshers yet. <button id="reset">Clear filters</button>')+'</p>';
    if ($('#reset')) $('#reset').onclick = clearFilters;
    updateSaved();
  }
  function clearFilters() {
    filter = 'All';
    search.value = '';
    render();
  }
  function navigate() {
    const page = location.hash || '#today';
    all('#bar nav a').forEach(a => a.setAttribute('aria-current', a.hash === page ? 'page' : 'false'));
    clearFilters();
  }
  function fillTitle() {
    const box = $('.masthead'), line = box.firstElementChild;
    if (window.innerWidth < 640) {line.style.fontSize = '';return;}
    // Measure the active system typeface to fit the width without stretching it.
    line.style.fontSize = '100px';
    line.style.fontSize = 99.5 * box.clientWidth / line.getBoundingClientRect().width + 'px';
  }
  fillTitle();
  window.addEventListener('resize',fillTitle);
  feature.innerHTML =
    '<a class="visual" href="'+escape(lead.file)+'" aria-label="Read '+escape(lead.title)+'">'+artwork(lead)+'</a>'+
    '<div class="story"><div class="stamp"><time>'+date(lead)+'</time><span>'+lead.minutes+' min read</span></div>'+
    '<h2><a href="'+escape(lead.file)+'">'+escape(lead.title)+'</a></h2>'+
    '<div class="tags"><span class="tag">'+escape(lead.topic)+'</span>'+
    lead.tags.slice(0,2).map(t => '<span class="tag">'+escape(t)+'</span>').join('')+'</div>'+
    '<p>'+escape(lead.summary)+'</p><div class="actions"><a href="'+escape(lead.file)+'">Read now '+icon('arrow')+'</a>'+saveButton(lead)+'</div></div>';
  $('[data-icon="search"]').innerHTML = icon('search');
  $('.filters').innerHTML = ['All',...topics].map(t =>
    '<button data-topic="'+t+'">'+(t === 'All' ? 'All articles' : t)+'</button>').join('');
  all('.filters button').forEach(b => b.onclick = () => {filter = b.dataset.topic;render();});
  search.oninput = render;
  document.addEventListener('keydown',e => {
    if (e.key === '/' && !quiz.open && !e.metaKey && !e.ctrlKey && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    }
  });
  all('#bar nav a').forEach(a => a.onclick = () => {
    if (a.hash === location.hash) clearFilters();
  });
  window.addEventListener('hashchange',navigate);
  navigate();
})();

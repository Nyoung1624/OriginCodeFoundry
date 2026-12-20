/* Flip cards for the Digital Transformation dial labels (home page) */
(function () {
  const svg = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';

  const SERVICES = {
    apps: {
      title: 'Applications',
      icon: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
      tagline: 'Custom software built around how your team actually works.',
      desc: 'Web and mobile applications designed for your workflows, from customer portals to internal tools.',
      points: ['Web & mobile apps (React, Android)', 'Customer portals & internal dashboards', 'Workflow tools that replace spreadsheets']
    },
    cloud: {
      title: 'Cloud Development',
      icon: svg('<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>'),
      tagline: 'Scalable, secure infrastructure without the overhead.',
      desc: 'We design, build, and migrate on AWS so your apps scale on demand and you only pay for what you use.',
      points: ['AWS architecture & migration', 'Serverless & managed services', 'Cost-aware, secure setups']
    },
    web: {
      title: 'Websites',
      icon: svg('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
      tagline: 'Fast, modern sites that turn visitors into customers.',
      desc: 'Responsive, accessible websites with clear messaging, strong performance, and easy updates.',
      points: ['Business & portfolio sites', 'Mobile-first, SEO-ready builds', 'Hosting, domain & email setup']
    },
    db: {
      title: 'Databases',
      icon: svg('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>'),
      tagline: 'Well-structured data your business can rely on.',
      desc: 'Data models and databases designed for accuracy, speed, and growth, plus clean-up of the data you already have.',
      points: ['SQL & NoSQL database design', 'Migration from spreadsheets & legacy systems', 'Backups, security & performance tuning']
    },
    ai: {
      title: 'AI & Automation',
      icon: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>'),
      tagline: 'Put repetitive work on autopilot.',
      desc: 'Practical AI and automation that saves hours: smart assistants, document processing, and workflows that run themselves, with clear guardrails.',
      points: ['AI assistants & integrations', 'Workflow & process automation', 'AI usage policies & best practices']
    },
    data: {
      title: 'Data & Analytics',
      icon: svg('<path d="M3 3v18h18"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16v-7"/>'),
      tagline: 'Turn raw data into decisions.',
      desc: 'Dashboards and reports that bring your numbers together so you can see what is working and act faster.',
      points: ['KPI dashboards & reporting', 'Data pipelines & clean-up', 'Insights tied to business goals']
    },
    devops: {
      title: 'DevOps & CI/CD',
      icon: svg('<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>'),
      tagline: 'Ship faster, with fewer surprises.',
      desc: 'Automated build, test, and deploy pipelines so every update goes out reliably and problems are caught early.',
      points: ['CI/CD pipelines (e.g., GitHub Actions)', 'Automated testing & deployments', 'Monitoring & version control practices']
    },
    integration: {
      title: 'Systems Integration',
      icon: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
      tagline: 'Make your tools talk to each other.',
      desc: 'We design your business systems from scratch and connect them through APIs so data is entered once and flows everywhere it is needed.',
      points: ['API & system integrations', 'Database design', 'ERP connections', 'No more double data entry']
    }
  };

  const card = document.getElementById('dial-card');
  if (!card) return;
  const front = card.querySelector('.dc-front');
  const back = card.querySelector('.dc-back');
  const buttons = document.querySelectorAll('.dial-btn');
  let current = null;   // active service key
  let opener = null;    // label button that opened the card

  // ---- Dial turn: rotate the hand/dial toward the selected label ----
  const body = card.closest('.hx-frame-body');
  const dots = body ? body.querySelectorAll('.dial-lines circle') : [];
  const CX = 96.4, CY = 52.1;          // knob centre in the .dial-lines viewBox (160 x 110)
  const TILT = 0.15;                   // how much of the angle the hand image follows
  function turnTo(btn) {
    if (!body) return;
    const i = Array.prototype.indexOf.call(buttons, btn);
    const dot = dots[i];
    if (!dot) return;
    const deg = Math.atan2(+dot.getAttribute('cy') - CY, +dot.getAttribute('cx') - CX) * 180 / Math.PI;
    const fromLeft = (deg < 0 ? deg + 360 : deg) - 180;   // 0 = pointing straight left
    body.style.setProperty('--ring', fromLeft.toFixed(1) + 'deg');
    body.style.setProperty('--turn', (fromLeft * TILT).toFixed(1) + 'deg');
    body.setAttribute('data-turn', '');
  }
  function resetTurn() {
    if (!body) return;
    body.style.setProperty('--ring', '0deg');
    body.style.setProperty('--turn', '0deg');
    // let the hand ease back before the idle spin resumes
    setTimeout(() => { if (card.hidden) body.removeAttribute('data-turn'); }, 700);
  }

  function setFlipped(flipped) {
    card.classList.toggle('is-flipped', flipped);
    front.inert = flipped;
    back.inert = !flipped;
    card.setAttribute('aria-labelledby', flipped ? 'dc-title-back' : 'dc-title-front');
    (flipped ? back.querySelector('.dc-flip-back') : front.querySelector('.dc-flip')).focus({ preventScroll: true });
  }

  function fill(key) {
    const s = SERVICES[key];
    front.querySelector('.dc-icon').innerHTML = s.icon;
    front.querySelector('.dc-title').textContent = s.title;
    front.querySelector('.dc-tagline').textContent = s.tagline;
    const backTitle = back.querySelector('.dc-title');
    backTitle.textContent = s.title;
    backTitle.id = 'dc-title-back';
    back.querySelector('.dc-desc').textContent = s.desc;
    const list = back.querySelector('.dc-list');
    list.innerHTML = '';
    s.points.forEach((p) => { const li = document.createElement('li'); li.textContent = p; list.appendChild(li); });
  }

  function open(key, btn) {
    if (!SERVICES[key]) return;
    if (current === key && !card.hidden) { setFlipped(!card.classList.contains('is-flipped')); return; }
    fill(key);
    current = key;
    opener = btn;
    buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
    buttons.forEach((b) => b.setAttribute('aria-expanded', String(b === btn)));
    turnTo(btn);
    card.hidden = false;
    card.classList.remove('is-entering');
    void card.offsetWidth;            // restart the entrance animation
    card.classList.add('is-entering');
    setFlipped(false);
  }

  function close() {
    if (card.hidden) return;
    card.hidden = true;
    card.classList.remove('is-flipped', 'is-entering');
    buttons.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-expanded', 'false'); });
    current = null;
    resetTurn();
    if (opener) opener.focus({ preventScroll: true });
  }

  buttons.forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', (e) => { e.stopPropagation(); open(b.dataset.svc, b); });
  });
  card.querySelectorAll('.dc-flip').forEach((b) =>
    b.addEventListener('click', () => setFlipped(!card.classList.contains('is-flipped'))));
  card.querySelector('.dc-close').addEventListener('click', close);
  // Clicking the card face (not a link/button) also flips it
  card.querySelector('.dc-inner').addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    setFlipped(!card.classList.contains('is-flipped'));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => { if (!card.contains(e.target)) close(); });
})();

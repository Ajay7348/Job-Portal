// components.js — renders ONLY the exact content from index.html

// ─── Inline SVG helper (Lucide icons) ────────────────────────────────────
const ico = (paths, size = 20) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">${paths}</svg>`;

// ─── Icon library (Lucide paths) ──────────────────────────────────────────
const ICONS = {
  // user
  user: ico(`<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
             <circle cx="12" cy="7" r="4"/>`),

  // building2
  recruiter: ico(`<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
                  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
                  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
                  <path d="M10 6h4"/><path d="M10 10h4"/>
                  <path d="M10 14h4"/><path d="M10 18h4"/>`),

  // shield-check
  admin: ico(`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>`),

  // cpu
  smart: ico(`<rect width="16" height="16" x="4" y="4" rx="2"/>
              <rect width="6" height="6" x="9" y="9" rx="1"/>
              <path d="M15 2v2"/><path d="M15 20v2"/>
              <path d="M2 15h2"/><path d="M2 9h2"/>
              <path d="M20 15h2"/><path d="M20 9h2"/>
              <path d="M9 2v2"/><path d="M9 20v2"/>`),

  // monitor
  frontend: ico(`<rect width="20" height="14" x="2" y="3" rx="2"/>
                 <path d="M8 21h8"/><path d="M12 17v4"/>`),

  // server
  backend: ico(`<rect width="20" height="8" x="2" y="2" rx="2"/>
                <rect width="20" height="8" x="2" y="14" rx="2"/>
                <path d="M6 6h.01"/><path d="M6 18h.01"/>`),

  // database
  database: ico(`<ellipse cx="12" cy="5" rx="9" ry="3"/>
                 <path d="M3 5v14a9 3 0 0 0 18 0V5"/>
                 <path d="M3 12a9 3 0 0 0 18 0"/>`),

  // zap
  time: ico(`<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02
             A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46
             l1.92-6.02A1 1 0 0 0 11 14z"/>`),

  // lightbulb
  suggest: ico(`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8
               c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
               <path d="M9 18h6"/><path d="M10 22h4"/>`),

  // users
  hiring: ico(`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
               <circle cx="9" cy="7" r="4"/>
               <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
               <path d="M16 3.13a4 4 0 0 1 0 7.75"/>`),

  // sparkles
  ai: ico(`<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912
           a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12
           l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
           <path d="M5 3v4"/><path d="M19 17v4"/>
           <path d="M3 5h4"/><path d="M17 19h4"/>`),

  // file-text
  resume: ico(`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
               <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
               <path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`),

  // smartphone
  mobile: ico(`<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
               <path d="M12 18h.01"/>`),

  // mail
  email: ico(`<rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`),

  // triangle-alert
  problem: ico(`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16
               a2 2 0 0 0 1.73-3Z"/>
               <path d="M12 9v4"/><path d="M12 17h.01"/>`),

  // circle-check
  solution: ico(`<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                 <path d="m9 11 3 3L22 4"/>`),
};

// ─── Icon size override for tech strip ───────────────────────────────────
const ICONS_LG = {
  frontend: ico(`<rect width="20" height="14" x="2" y="3" rx="2"/>
                 <path d="M8 21h8"/><path d="M12 17v4"/>`, 24),

  backend:  ico(`<rect width="20" height="8" x="2" y="2" rx="2"/>
                 <rect width="20" height="8" x="2" y="14" rx="2"/>
                 <path d="M6 6h.01"/><path d="M6 18h.01"/>`, 24),

  database: ico(`<ellipse cx="12" cy="5" rx="9" ry="3"/>
                 <path d="M3 5v14a9 3 0 0 0 18 0V5"/>
                 <path d="M3 12a9 3 0 0 0 18 0"/>`, 24),
};


// ─── Components ───────────────────────────────────────────────────────────

export function renderNav() {
  document.getElementById('nav').innerHTML = `
    <nav id="navbar">
      <div class="container">
        <div class="nav__inner">
          <a href="#hero" class="nav__logo">Smart<em>Job</em>Portal</a>
          <ul class="nav__links">
            <li><a href="#hero">Introduction</a></li>
            <li><a href="#problem">Problem</a></li>
            <li><a href="#modules">Modules</a></li>
            <li><a href="#skill">Skill Matching</a></li>
            <li><a href="#future">Roadmap</a></li>
          </ul>
          <div class="nav__cta">
            <a href="#modules" class="btn btn--outline">Explore</a>
            <a href="#skill" class="btn btn--primary">Get Started</a>
          </div>
        </div>
      </div>
    </nav>
  `;
}

export function renderHero() {
  const objectives = [
    'Profile-based job suggestions',
    'Skill matching system',
    'Faster recruitment',
    'Reduce irrelevant applications',
  ];

  document.getElementById('hero').innerHTML = `
    <section id="hero-section" class="section">
      <div class="container">
        <div class="hero__inner">

          <div class="hero__content fade-up">
            <span class="label">Introduction</span>
            <h1 class="headline" style="margin-top:8px">
              Smart Job Portal<br><em>System</em>
            </h1>
            <p class="muted" style="max-width:460px">
              A web-based system that connects job seekers and recruiters
              through skill-based matching — so the right people find each other faster.
            </p>

            <div class="hero__objectives">
              ${objectives.map(o => `<span class="hero__pill">${o}</span>`).join('')}
            </div>

            <div class="hero__actions">
              <a href="#modules" class="btn btn--primary">View Modules →</a>
              <a href="#skill" class="btn btn--outline">Skill Matching</a>
            </div>
          </div>

          <div class="hero__aside fade-up d2">
            <div class="hero__match-card">
              <div>
                <p class="match-label">Skill Match Score</p>
                <div class="match-big"><span>66</span>%</div>
              </div>
              <div class="match-example">
                <strong>Example:</strong><br>
                Java, HTML, CSS vs Java, CSS → Match: 66%
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `;
}

export function renderProblem() {
  document.getElementById('problem').innerHTML = `
    <section class="section section--alt">
      <div class="container">
        <span class="label fade-up">The Challenge &amp; Solution</span>
        <div class="problem__grid" style="margin-top:var(--sp-md)">

          <div class="card problem-card fade-up d1">
            <div class="problem-card__icon">${ICONS.problem}</div>
            <h3>Problem Statement</h3>
            <p>Traditional job portals are time-consuming and throw up a lot of
               irrelevant results. Sifting through them wastes time for both sides.
               This system is built to fix that.</p>
          </div>

          <div class="card problem-card fade-up d2">
            <div class="problem-card__icon">${ICONS.solution}</div>
            <h3>Proposed System</h3>
            <p>The system looks at what skills a job needs and what skills you have,
               then matches them automatically — no manual searching required.</p>
          </div>

        </div>
      </div>
    </section>
  `;
}

export function renderModules() {
  const modules = [
    {
      icon: ICONS.user,
      title: 'User Module',
      desc: 'Job seekers can build their profile, see which jobs match their skills, and keep track of where they have applied.',
    },
    {
      icon: ICONS.recruiter,
      title: 'Recruiter Module',
      desc: 'Recruiters post jobs and get a ranked list of candidates back — sorted by how well their skills line up.',
    },
    {
      icon: ICONS.admin,
      title: 'Admin Module',
      desc: 'Admins keep the whole platform running: managing users, handling reports, and keeping an eye on the numbers.',
    },
    {
      icon: ICONS.smart,
      title: 'Smart Module',
      desc: 'The engine under the hood — it runs the skill comparisons, calculates match scores, and surfaces the best results.',
    },
  ];

  document.getElementById('modules').innerHTML = `
    <section class="section">
      <div class="container">
        <div class="modules__header fade-up">
          <span class="label">Modules</span>
          <h2 class="subheadline" style="margin-top:10px">
            Four modules,<br><em>one system</em>
          </h2>
        </div>
        <div class="modules__grid">
          ${modules.map((m, i) => `
            <div class="module-card fade-up d${(i % 2) + 1}">
              <div class="module-card__icon">${m.icon}</div>
              <div>
                <h3>${m.title}</h3>
                <p>${m.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderTechnology() {
  const tech = [
    { icon: ICONS_LG.frontend,  label: 'Frontend',  value: 'HTML, CSS, JavaScript' },
    { icon: ICONS_LG.backend,   label: 'Backend',   value: 'Node.js / PHP' },
    { icon: ICONS_LG.database,  label: 'Database',  value: 'MySQL' },
  ];

  document.getElementById('technology').innerHTML = `
    <section class="section section--alt">
      <div class="container">
        <div class="tech__inner">
          <span class="label fade-up">Technology Used</span>
          <div class="tech__row">
            ${tech.map((t, i) => `
              <div class="tech-item fade-up d${i + 1}">
                <div class="tech-item__icon">${t.icon}</div>
                <span class="eyebrow">${t.label}</span>
                <span style="font-size:.82rem;font-weight:600">${t.value}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderSkillMatching() {
  document.getElementById('skill').innerHTML = `
    <section class="section section--dark">
      <div class="container">
        <div class="skill__inner">
          <div class="skill__left fade-up">
            <span class="label label--light">Skill Matching</span>
            <div class="skill__number"><span>66</span>%</div>
            <p class="skill__sublabel">match on the very first result</p>
          </div>
          <div class="skill__right fade-up d2">
            <h2 class="subheadline">
              Matching skills,<br><em>not just keywords</em>
            </h2>
            <div class="skill-example">
              <p>
                <strong>Example:</strong><br>
                Job needs: Java, HTML, CSS<br>
                You have: Java, CSS<br>
                → Match: <strong>66%</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderAdvantages() {
  const adv = [
    {
      icon: ICONS.time,
      title: 'Saves Time',
      desc: 'No more scrolling through pages of jobs that have nothing to do with you. The system does that filtering for you.',
    },
    {
      icon: ICONS.suggest,
      title: 'Smart Suggestions',
      desc: 'It looks at what you are actually good at and recommends roles that fit — not just ones with matching job titles.',
    },
    {
      icon: ICONS.hiring,
      title: 'Better Hiring',
      desc: 'When candidates and job requirements genuinely align, everyone wins — less back and forth, better hires.',
    },
  ];

  document.getElementById('advantages').innerHTML = `
    <section class="section">
      <div class="container">
        <div class="adv__header fade-up">
          <span class="label">Advantages</span>
          <h2 class="subheadline" style="margin-top:10px">
            Why it <em>works</em>
          </h2>
        </div>
        <div class="adv__grid">
          ${adv.map((a, i) => `
            <div class="card adv-card fade-up d${i + 1}">
              <div class="adv-card__icon">${a.icon}</div>
              <h3>${a.title}</h3>
              <p>${a.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderFuture() {
  const items = [
    {
      icon: ICONS.ai,
      title: 'AI-based System',
      desc: 'Move beyond simple skill comparison — use machine learning to get smarter matches the more people use it.',
    },
    {
      icon: ICONS.resume,
      title: 'Resume Analysis',
      desc: 'Drop in your CV and let the system pull out your skills directly, so you do not have to enter everything by hand.',
    },
    {
      icon: ICONS.mobile,
      title: 'Mobile App',
      desc: 'A proper app for your phone so you can check matches, apply to jobs, and get notified wherever you are.',
    },
    {
      icon: ICONS.email,
      title: 'Email Notifications',
      desc: 'Get an email the moment a job that fits your profile goes live — no need to keep checking back.',
    },
  ];

  document.getElementById('future').innerHTML = `
    <section class="section section--alt">
      <div class="container">
        <div class="future__inner">
          <div class="future__content fade-up">
            <span class="label">Future Enhancements</span>
            <h2 class="subheadline" style="margin-top:10px">
              What's <em>coming next</em>
            </h2>
            <ul class="future__list">
              ${items.map(item => `
                <li class="future-item">
                  <div class="future-item__icon">${item.icon}</div>
                  <div>
                    <strong>${item.title}</strong>
                    <p>${item.desc}</p>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="future__aside fade-up d2">
            <div class="future-mini">
              <p class="fmini-label">On The Horizon</p>
              <p class="fmini-title">4 Features</p>
              <p class="fmini-value">Planned for next release</p>
            </div>
            <div class="future-mini">
              <p class="fmini-label">AI</p>
              <p class="fmini-title">Smart Engine</p>
              <p class="fmini-value">Learning-based match scoring</p>
            </div>
            <div class="future-mini">
              <p class="fmini-label">Mobile</p>
              <p class="fmini-title">iOS &amp; Android</p>
              <p class="fmini-value">Native app coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderConclusion() {
  document.getElementById('conclusion').innerHTML = `
    <section class="section">
      <div class="container">
        <div class="concl__inner fade-up">
          <span class="label">Conclusion</span>
          <h2 class="subheadline" style="margin-top:10px">
            Job searching,<br>done <em>the smarter way</em>
          </h2>
          <p class="muted">
            This system improves job searching using intelligent techniques.
          </p>
          <div style="display:flex;gap:12px;justify-content:center;margin-top:8px">
            <a href="#modules" class="btn btn--primary">Explore Modules</a>
            <a href="#skill" class="btn btn--outline">See Skill Matching</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFooter() {
  document.getElementById('footer').innerHTML = `
    <footer>
      <div class="container">
        <div class="footer__inner">
          <div class="footer__logo">Smart<em>Job</em>Portal</div>
          <p class="footer__copy">©️ 2026 Smart Job Portal</p>
          <div class="footer__links">
            <a href="#hero">Top</a>
            <a href="#modules">Modules</a>
            <a href="#skill">Skill Match</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// 1. Theme Toggle with localStorage
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const rootHtml = document.documentElement;

function applyTheme(theme) {
  rootHtml.setAttribute('data-theme', theme);
  localStorage.setItem('mz_portfolio_theme', theme);
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

applyTheme(localStorage.getItem('mz_portfolio_theme') || 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = rootHtml.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// 2. Skills Data (Strictly 20% - 60%, Git & GitHub excluded)
const skills = [
  { name: 'HTML5', level: 60 },
  { name: 'CSS3 / Responsive Design', level: 55 },
  { name: 'JavaScript', level: 40 },
  { name: 'Programming Fundamentals (Python / C++)', level: 50 },
  { name: 'Database Systems (SQL)', level: 45 },
  { name: 'Systems Analysis & Design', level: 50 },
  { name: 'AI / Agentic AI Concepts', level: 25 }
];

const skillsGrid = document.getElementById('skillsGrid');
if (skillsGrid) {
  skillsGrid.innerHTML = skills.map(skill => `
    <div class="skill-item">
      <div class="skill-top">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-pct">${skill.level}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" data-level="${skill.level}"></div>
      </div>
    </div>
  `).join('');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.progress-fill').forEach(bar => {
          bar.style.width = bar.dataset.level + '%';
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  skillObserver.observe(skillsGrid);
}

// 3. Projects Data & Filter
const projects = [
  {
    id: 'campus-portal',
    title: 'UoG Student Course & Schedule Planner',
    category: 'web',
    typeLabel: 'Web Development',
    summary: 'Responsive weekly timetable and coursework tracker designed for university students.',
    details: 'Built with semantic HTML5, CSS3 grid layouts, and client-side JavaScript state persistence so students can organize weekly classes, assignments, and study priorities cleanly on desktop or mobile.',
    stack: ['HTML5', 'CSS3', 'JavaScript']
  },
  {
    id: 'library-db',
    title: 'Academic Resource & Borrowing Schema',
    category: 'systems',
    typeLabel: 'Systems & Database',
    summary: 'Relational database design and workflow model for tracking student book and lab loans.',
    details: 'Models normalized entities for students, academic items, loan transactions, and due-date status using structured SQL tables and entity-relationship concepts.',
    stack: ['SQL', 'ERD Design', 'Systems Analysis']
  },
  {
    id: 'ai-study-assistant',
    title: 'Study Notes & Concept Breakdown Helper',
    category: 'ai',
    typeLabel: 'AI Concepts',
    summary: 'Structured prompt templates and study workflow for summarizing Information Systems topics.',
    details: 'Explores practical AI workflows for breaking down technical definitions, generating practice questions, and reviewing systems concepts step by step.',
    stack: ['AI Workflows', 'Prompt Design', 'JavaScript']
  }
];

const projectsGrid = document.getElementById('projectsGrid');
if (projectsGrid) {
  projectsGrid.innerHTML = projects.map(p => `
    <article class="project-card" data-category="${p.category}">
      <div>
        <div class="project-type">${p.typeLabel}</div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tags">
          ${p.stack.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
      <div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectModal('${p.id}')">Details</button>
      </div>
    </article>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Project Modal
const projectModal = document.getElementById('projectModal');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalBody = document.getElementById('projectModalBody');

function openProjectModal(id) {
  const proj = projects.find(item => item.id === id);
  if (!proj || !projectModal) return;
  projectModalTitle.textContent = proj.title;
  projectModalBody.innerHTML = `
    <p class="project-type">${proj.typeLabel}</p>
    <p style="color: var(--text-secondary); margin-bottom: 14px;">${proj.details}</p>
    <div class="tags">
      ${proj.stack.map(t => `<span class="tag">${t}</span>`).join('')}
    </div>
  `;
  projectModal.classList.add('open');
}

const closeProjectModalBtn = document.getElementById('closeProjectModal');
if (closeProjectModalBtn && projectModal) {
  closeProjectModalBtn.addEventListener('click', () => {
    projectModal.classList.remove('open');
  });
}

// 4. Direct Full-Size Certificate Lightbox Modal
const certificates = {
  udacity: {
    title: 'Udacity — Programming Fundamentals',
    img: 'certificates/udacity-programming-fundamentals.jpg',
    fallbackSvg: `
      <svg viewBox="0 0 800 520" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 62vh; border-radius: 8px; background: #0f172a;">
        <rect x="18" y="18" width="764" height="484" rx="14" fill="none" stroke="#eab308" stroke-width="3"/>
        <rect x="30" y="30" width="740" height="460" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>
        <text x="400" y="105" text-anchor="middle" fill="#eab308" font-size="22" font-weight="700" font-family="Inter, sans-serif">UDACITY</text>
        <text x="400" y="155" text-anchor="middle" fill="#f8fafc" font-size="34" font-weight="800" font-family="Inter, sans-serif">Certificate of Completion</text>
        <text x="400" y="210" text-anchor="middle" fill="#94a3b8" font-size="18" font-family="Inter, sans-serif">Awarded to</text>
        <text x="400" y="255" text-anchor="middle" fill="#facc15" font-size="30" font-weight="700" font-family="Inter, sans-serif">Mitku Zerefaw</text>
        <text x="400" y="310" text-anchor="middle" fill="#e2e8f0" font-size="24" font-weight="600" font-family="Inter, sans-serif">Programming Fundamentals</text>
        <line x1="250" y1="395" x2="550" y2="395" stroke="#475569" stroke-width="1.5"/>
        <text x="400" y="425" text-anchor="middle" fill="#cbd5e1" font-size="16" font-family="Inter, sans-serif">Signed by Kai Roemmelt</text>
      </svg>
    `
  },
  udara: {
    title: 'The Udara Project — Virtual AI Class',
    img: 'certificates/udara-project-ai.jpg',
    fallbackSvg: `
      <svg viewBox="0 0 800 520" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 62vh; border-radius: 8px; background: #0f172a;">
        <rect x="18" y="18" width="764" height="484" rx="14" fill="none" stroke="#eab308" stroke-width="3"/>
        <rect x="30" y="30" width="740" height="460" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>
        <text x="400" y="105" text-anchor="middle" fill="#eab308" font-size="22" font-weight="700" font-family="Inter, sans-serif">THE UDARA PROJECT</text>
        <text x="400" y="155" text-anchor="middle" fill="#f8fafc" font-size="34" font-weight="800" font-family="Inter, sans-serif">Virtual AI Class</text>
        <text x="400" y="210" text-anchor="middle" fill="#94a3b8" font-size="18" font-family="Inter, sans-serif">Awarded to</text>
        <text x="400" y="255" text-anchor="middle" fill="#facc15" font-size="30" font-weight="700" font-family="Inter, sans-serif">Mitku Zerefaw</text>
        <line x1="230" y1="385" x2="570" y2="385" stroke="#475569" stroke-width="1.5"/>
        <text x="400" y="418" text-anchor="middle" fill="#cbd5e1" font-size="15" font-family="Inter, sans-serif">Certificate ID: cmrivopn10e0r1417pywz7gbm</text>
      </svg>
    `
  }
};

const certModal = document.getElementById('certModal');
const certModalTitle = document.getElementById('certModalTitle');
const certModalContent = document.getElementById('certModalContent');

function openCertificateModal(certKey) {
  const cert = certificates[certKey];
  if (!cert || !certModal) return;

  certModalTitle.textContent = cert.title;
  certModalContent.innerHTML = `
    <img
      src="${cert.img}"
      alt="${cert.title}"
      class="cert-lightbox-img"
      onerror="this.style.display='none'; document.getElementById('certFallback_${certKey}').style.display='block';"
    />
    <div id="certFallback_${certKey}" class="cert-fallback-box" style="display: none;">
      ${cert.fallbackSvg}
      <p class="cert-fallback-note">
        Place your image file at <code>${cert.img}</code> next to <code>index.html</code> to display your original scan.
      </p>
    </div>
  `;

  certModal.classList.add('open');
}

const closeCertModalBtn = document.getElementById('closeCertModal');
if (closeCertModalBtn && certModal) {
  closeCertModalBtn.addEventListener('click', () => {
    certModal.classList.remove('open');
  });
}

// Close modals on backdrop click or Escape
[projectModal, certModal].forEach(backdrop => {
  if (!backdrop) return;
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (projectModal) projectModal.classList.remove('open');
    if (certModal) certModal.classList.remove('open');
  }
});

// 5. Active Navigation Link on Scroll
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) {
      current = sec.getAttribute('id');
    }
  });
  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// 6. Copy Email & Contact Form Validation
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('mitkuzerefaw@gmail.com');
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => { copyEmailBtn.textContent = 'Copy Email'; }, 1800);
    } catch {
      copyEmailBtn.textContent = 'mitkuzerefaw@gmail.com';
    }
  });
}

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email, and message.';
      formStatus.className = 'form-status error';
      return;
    }

    if (!emailRegex.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mitkuzerefaw@gmail.com?subject=${subject}&body=${body}`;

    formStatus.textContent = 'Opening your email client to send to mitkuzerefaw@gmail.com.';
    formStatus.className = 'form-status success';
    contactForm.reset();
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

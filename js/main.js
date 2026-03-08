/* ═══════════════════════════════════════
   ANANDH RAJ PORTFOLIO v6 — main.js
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PAGE LOADER ─────────────────────── */
  const loader = document.getElementById('page-loader');
  setTimeout(() => { if (loader) loader.classList.add('hide'); }, 1800);

  /* ── SCROLL PROGRESS ─────────────────── */
  const prog = document.getElementById('scrollProgress');
  const updateProg = () => {
    if (!prog) return;
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    prog.style.width = pct + '%';
  };

  /* ── CUSTOM CURSOR ───────────────────── */
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (window.matchMedia('(pointer:fine)').matches && dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    const animRing = () => {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animRing);
    };
    animRing();
    document.querySelectorAll('a,button,.why-card,.proj-card,.blog-card,.skill-card,.ci-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
  }

  /* ── BACK TO TOP ─────────────────────── */
  const backTop = document.getElementById('backTop');

  /* ── NAVBAR + SCROLL EVENTS ──────────── */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    if (backTop) backTop.classList.toggle('show', y > 500);
    let current = '';
    sections.forEach(s => { if (y >= s.offsetTop - 150) current = s.id; });
    navLinks.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
    updateProg();
  }, { passive: true });

  /* ── REVEAL ON SCROLL ────────────────── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  /* ── SMOOTH ANCHOR SCROLL ────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') { e.preventDefault(); return; }
      const t = document.querySelector(href);
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const col = document.getElementById('nav');
        if (col && col.classList.contains('show')) {
          try {
            const bsCollapse = bootstrap.Collapse.getInstance(col);
            if (bsCollapse) bsCollapse.hide();
            else col.classList.remove('show');
          } catch(err) { col.classList.remove('show'); }
        }
      }
    });
  });

  /* ── SKILL TABS ──────────────────────── */
  window.switchSkill = (btn, id) => {
    document.querySelectorAll('.sk-tab').forEach(b => b.classList.remove('on'));
    document.querySelectorAll('.sk-grid').forEach(g => g.classList.remove('on'));
    btn.classList.add('on');
    const p = document.getElementById('skp-' + id);
    if (p) p.classList.add('on');
  };

  /* ── STAT COUNTER ────────────────────── */
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target, target = parseInt(el.dataset.count), suffix = el.dataset.suffix || '';
        if (!target) return;
        let cur = 0;
        const step = Math.max(target / 50, 0.5);
        const iv = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.round(cur) + suffix;
          if (cur >= target) clearInterval(iv);
        }, 28);
        cObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(c => cObs.observe(c));

  /* ── AI CHATBOT — EXPANDED KNOWLEDGE BASE ─── */
  const aboutReplies = {
    default: [
      "Anandh is a <strong>Java Full Stack Developer</strong> who specializes in building business-driven web applications with Spring Boot, React.js, and OpenAI API integration. He's currently open to full-time roles. 🎯",
      "His technical strengths include <strong>Java, Spring Boot, REST APIs, JWT Auth, Hibernate/JPA</strong> on the backend, and <strong>HTML5, CSS3, JavaScript ES6+, React.js</strong> on the frontend. 💻",
      "What sets Anandh apart is his <strong>business-first mindset</strong>. Before writing code, he analyzes requirements, applies Business Model Canvas thinking, and designs solutions built for real growth. 📊",
      "Anandh has built <strong>3+ projects</strong> including an AI Chatbot System, a GitHub Data Analyzer, and a Business Management Suite (HRMS, CRM, Finance). 🚀",
      "Yes! Anandh is <strong>currently available</strong> for full-time positions, remote or relocation. Reach him at anandhraj.dev@email.com or via the contact form. 📬",
      "He explores <strong>Spring microservices, RAG systems, and AI-augmented development</strong>. Uses n8n for automation and OpenAI API for intelligent features. 🤖",
      "Anandh believes software should <strong>solve business problems and support long-term growth</strong>. He can prepare BA and SA documentation from requirements to deployment. 📋"
    ],

    who: "Anandh Raj is a <strong>Java Full Stack Developer</strong> who focuses on building scalable and business-oriented software solutions.<br><br>He combines technical skills with <strong>business analysis thinking</strong> — he doesn't just code features, he understands the problem behind the feature and designs structured solutions.<br><br>🔷 <strong>Core Stack:</strong> Java · Spring Boot · REST APIs · MySQL/PostgreSQL<br>🔷 <strong>Frontend:</strong> HTML, CSS, JavaScript · React (advancing)<br>🔷 <strong>AI Tools:</strong> OpenAI APIs · n8n automation workflows",

    skills: "Anandh specializes in full stack web development with Java technologies:<br><br>🔷 <strong>Backend:</strong> Java · Spring Boot · REST APIs · JWT Auth · Hibernate/JPA<br>🔷 <strong>Frontend:</strong> HTML5 · CSS3 · JavaScript ES6+ · React.js<br>🔷 <strong>AI & Automation:</strong> OpenAI API · Prompt Engineering · n8n<br>🔷 <strong>DevOps:</strong> Git & GitHub · Docker · Agile<br>🔷 <strong>Databases:</strong> MySQL · PostgreSQL · SQL optimization",

    different: "What makes Anandh different:<br><br>🎯 <strong>Business-First Thinking</strong> — understands the business before writing code<br>🤖 <strong>AI-Native</strong> — integrates OpenAI, prompt engineering, n8n<br>🏗️ <strong>Full Ownership</strong> — BA docs to deployment, end-to-end<br>🔒 <strong>Production-Ready</strong> — JWT Auth, SOLID, Docker, real architecture<br>📐 <strong>Domain Depth</strong> — applies Business Model Canvas thinking to every project",

    projects: "Anandh builds real-world projects with clean architecture:<br><br>🤖 <strong>AI Chatbot System</strong> — React + Spring Boot + OpenAI (JWT-secured, Dockerized)<br>📊 <strong>GitHub Data Analyzer</strong> — AI analytics platform (Spring Boot + PostgreSQL)<br>🏢 <strong>Business Management Suite</strong> — HRMS, Sales CRM, Finance (JavaFX + SQL)<br><br>Each project focuses on <strong>clean architecture, maintainability, and business value</strong>. More in progress! 🚀",

    focus: "Anandh is currently mastering:<br><br>🔷 Java backend development & Spring Boot microservices<br>🔷 REST API architecture & security<br>🔷 React frontend development<br>🔷 AI integrations with OpenAI APIs<br>🔷 n8n automation systems<br><br>His goal: become a <strong>high-impact full stack engineer</strong> capable of building scalable products. 🚀",

    learning: "Anandh continuously improves through:<br><br>📚 Advanced Spring Boot architecture & microservices<br>📚 React and modern frontend frameworks<br>📚 System design principles<br>📚 AI-powered application development<br>📚 Automation and workflow systems<br><br>He believes in <strong>consistent learning and hands-on experimentation</strong>. 💡",

    hire: "Yes! Anandh is <strong>actively available for full-time roles</strong> in 2026. He's open to:<br><br>✅ Backend / Full-Stack Java development<br>✅ API architecture & AI-powered applications<br>✅ Product engineering teams<br>✅ Remote and relocation opportunities<br><br>📧 anandhraj.dev@email.com<br>💬 WhatsApp: +91 82202 09707<br>💼 linkedin.com/in/aanandharaj",

    philosophy: "Anandh's development philosophy:<br><br>1️⃣ <strong>Understand</strong> the business problem deeply<br>2️⃣ <strong>Analyze</strong> system requirements<br>3️⃣ <strong>Design</strong> structured, scalable architecture<br>4️⃣ <strong>Build</strong> clean and maintainable solutions<br>5️⃣ <strong>Optimize</strong> continuously<br><br>Goal: create technology that <strong>solves real problems and delivers long-term value</strong>. 🎯",

    industries: "Anandh is interested in building for:<br><br>🏢 SaaS platforms<br>🤖 AI-powered tools<br>⚙️ Automation systems<br>📊 Business productivity software<br>🌐 Scalable web applications<br><br>He enjoys solving <strong>complex system and business problems</strong> using technology. 💡",

    problems: "Anandh enjoys solving:<br><br>🔷 Backend architecture challenges<br>🔷 API design & integration<br>🔷 Business process automation<br>🔷 System performance optimization<br>🔷 AI-powered software solutions<br><br>He particularly likes problems where <strong>technology simplifies complex workflows</strong>. ⚙️",

    tools: "Anandh's daily toolkit:<br><br>🔷 <strong>Languages:</strong> Java · JavaScript<br>🔷 <strong>Frameworks:</strong> Spring Boot · React<br>🔷 <strong>APIs:</strong> REST · JWT Authentication<br>🔷 <strong>DevTools:</strong> Git · GitHub · Docker<br>🔷 <strong>Databases:</strong> MySQL · PostgreSQL<br>🔷 <strong>AI:</strong> OpenAI API · n8n · Prompt Engineering",

    company: "Anandh is interested in companies building <strong>scalable technology products</strong>:<br><br>🏢 Product-based companies<br>🚀 SaaS startups<br>🤖 AI-driven platforms<br>⚙️ Engineering-focused teams<br><br>He thrives in environments where developers <strong>solve real-world problems</strong> and build meaningful systems. 💡",

    improve: "Anandh continuously grows by:<br><br>📚 Building real-world projects from scratch<br>🔬 Exploring new technologies & frameworks<br>🏗️ Studying system design and architecture<br>🧩 Practicing problem-solving daily<br>🤖 Experimenting with AI tools and automation<br><br><strong>Consistent learning + hands-on practice</strong> = growth. 🚀"
  };

  let replyIdx = 0;

  function getBotReply(text) {
    const q = text.toLowerCase();

    if (q.includes('who is') || q.includes('about anandh') || q.includes('tell me') || q.includes('introduce'))
      return aboutReplies.who;
    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('framework'))
      return aboutReplies.skills;
    if (q.includes('different') || q.includes('unique') || q.includes('special') || q.includes('stand out') || (q.includes('why') && q.includes('hire')))
      return aboutReplies.different;
    if (q.includes('project') || q.includes('built') || (q.includes('what') && q.includes('work')))
      return aboutReplies.projects;
    if (q.includes('focus') || (q.includes('current') && (q.includes('work') || q.includes('learn'))) || q.includes('now'))
      return aboutReplies.focus;
    if (q.includes('learn') || q.includes('study') || q.includes('upskill'))
      return aboutReplies.learning;
    if (q.includes('hire') || q.includes('available') || q.includes('job') || q.includes('role') || q.includes('opportun') || q.includes('contact') || q.includes('recruit'))
      return aboutReplies.hire;
    if (q.includes('philosoph') || q.includes('approach') || q.includes('process') || q.includes('method'))
      return aboutReplies.philosophy;
    if (q.includes('industry') || q.includes('domain') || q.includes('sector') || q.includes('interest'))
      return aboutReplies.industries;
    if (q.includes('problem') || q.includes('solve') || q.includes('challenge') || q.includes('enjoy'))
      return aboutReplies.problems;
    if (q.includes('tool') || q.includes('daily') || q.includes('day to day') || q.includes('use everyday'))
      return aboutReplies.tools;
    if (q.includes('company') || q.includes('startup') || q.includes('team') || (q.includes('where') && q.includes('work')))
      return aboutReplies.company;
    if (q.includes('improv') || q.includes('grow') || q.includes('keep learn'))
      return aboutReplies.improve;

    return aboutReplies.default[replyIdx++ % aboutReplies.default.length];
  }

  window.sendMsg = () => {
    const input = document.getElementById('cbInput');
    const msgs  = document.getElementById('cbMsgs');
    const text  = input.value.trim();
    if (!text) return;

    msgs.innerHTML += `<div class="msg usr"><div class="msg-bubble">${escapeHtml(text)}</div></div>`;
    input.value = '';
    msgs.scrollTop = msgs.scrollHeight;

    const tid = 'bot_' + Date.now();
    msgs.innerHTML += `<div class="msg bot" id="${tid}"><div class="cb-bot-av">AR</div><div class="msg-bubble"><div class="typing"><span class="td"></span><span class="td"></span><span class="td"></span></div></div></div>`;
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      const el = document.getElementById(tid);
      if (el) {
        el.querySelector('.msg-bubble').innerHTML = getBotReply(text);
        msgs.scrollTop = msgs.scrollHeight;
      }
    }, 1200 + Math.random() * 500);
  };

  document.getElementById('cbInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });

  window.askSuggested = (btn) => {
    const input = document.getElementById('cbInput');
    input.value = btn.textContent;
    sendMsg();
  };

  /* ── CONTACT FORM — REAL EMAIL + WHATSAPP ── */
  window.submitForm = (btn) => {
    const name    = (document.getElementById('f-name')?.value    || '').trim();
    const email   = (document.getElementById('f-email')?.value   || '').trim();
    const subject = (document.getElementById('f-subject')?.value || '').trim();
    const message = (document.getElementById('f-message')?.value || '').trim();

    if (!name || !email || !message) {
      showToast('Please fill in Name, Email, and Message. ⚠️');
      return;
    }

    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
    btn.disabled = true;

    const subjectStr = subject || 'Portfolio Contact from ' + name;
    const bodyStr    = 'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message;
    const mailtoLink = 'mailto:anandhraj.dev@email.com?subject=' + encodeURIComponent(subjectStr) + '&body=' + encodeURIComponent(bodyStr);
    const waText     = 'Hi Anandh! I\'m ' + name + ' (' + email + ').\n\n' + message;
    const waLink     = 'https://wa.me/918220209707?text=' + encodeURIComponent(waText);

    setTimeout(() => {
      // Use location.href instead of window.open to avoid blank page
      location.href = mailtoLink;

      // Clear form fields
      document.getElementById('f-name').value = '';
      document.getElementById('f-email').value = '';
      document.getElementById('f-subject').value = '';
      document.getElementById('f-message').value = '';

      btn.innerHTML = '<i class="bi bi-check-circle-fill"></i> Message Sent Successfully!';
      btn.style.background = 'linear-gradient(135deg,#63d195,#25d366)';
      showToast('Message sent successfully! ✅ Your email client will open.', 6000);

      setTimeout(() => {
        const formEl = btn.closest('.contact-form');
        if (formEl && !formEl.querySelector('.wa-alt-banner')) {
          const waBanner = document.createElement('div');
          waBanner.className = 'wa-alt-banner';
          waBanner.innerHTML = '<i class="bi bi-whatsapp"></i> Prefer WhatsApp? <a href="' + waLink + '" target="_blank" rel="noopener">Click here to message directly</a>';
          formEl.appendChild(waBanner);
          setTimeout(() => waBanner.classList.add('show'), 100);
        }
      }, 1500);

      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.disabled = false;
      }, 5000);
    }, 800);
  };

  /* ── TOAST ───────────────────────────── */
  window.showToast = (msg, dur = 4500) => {
    const toast = document.getElementById('toast');
    const tm    = document.getElementById('toastMsg');
    if (!toast) return;
    tm.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), dur);
  };

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  updateProg();
});

/* ═══════════════════════════════════════════
   Kanaparthi Tejaswini — Portfolio JS
   ═══════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════
   1. PARTICLE CANVAS BACKGROUND
   ════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], mouse = { x: -9999, y: -9999 };
  const PARTICLE_COUNT = 80;
  const MAX_DIST = 120;
  const MOUSE_DIST = 160;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  /* Track mouse relative to canvas */
  const hero = document.getElementById('hero');
  hero.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.r  = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
    }
    update() {
      /* Gentle repulsion from mouse */
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_DIST) {
        const force = (MOUSE_DIST - dist) / MOUSE_DIST;
        this.vx += (dx / dist) * force * 0.4;
        this.vy += (dy / dist) * force * 0.4;
      }
      /* Friction */
      this.vx *= 0.97;
      this.vy *= 0.97;
      this.x += this.vx;
      this.y += this.vy;
      /* Wrap edges */
      if (this.x < 0) this.x = W;
      if (this.x > W) this.x = 0;
      if (this.y < 0) this.y = H;
      if (this.y > H) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(176, 176, 176, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          const opacity = (1 - d / MAX_DIST) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(112, 112, 112, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  }
  loop();
})();


/* ════════════════════════════════
   2. TYPEWRITER EFFECT
   ════════════════════════════════ */
(function initTypewriter() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const roles = [
    'Backend Engineer',
    'Spring Boot Architect',
    'System Design Enthusiast',
    'REST API Developer',
    'Cloud Solutions Builder',
    'Full Stack Developer'
  ];

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 75);
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 38);
    }
  }
  setTimeout(tick, 800);
})();


/* ════════════════════════════════
   3. SCROLL PROGRESS BAR
   ════════════════════════════════ */
(function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  function update() {
    const scrolled  = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${(scrolled / docHeight) * 100}%`;
  }
  window.addEventListener('scroll', update, { passive: true });
})();


/* ════════════════════════════════
   4. NAVBAR — scroll + active link
   ════════════════════════════════ */
(function initNavbar() {
  const nav     = document.getElementById('navbar');
  const links   = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    /* Shrink nav */
    nav.classList.toggle('scrolled', window.scrollY > 60);

    /* Active link highlight */
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger toggle */
  const btn      = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();


/* ════════════════════════════════
   5. SCROLL REVEAL
   ════════════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => obs.observe(el));
})();


/* ════════════════════════════════
   6. ANIMATED STAT COUNTERS
   ════════════════════════════════ */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  const obs  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const el      = e.target;
      const target  = parseFloat(el.dataset.target);
      const decimal = el.dataset.decimal === 'true';
      const duration= 1400;
      const start   = performance.now();

      function frame(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        /* Ease out cubic */
        const eased    = 1 - Math.pow(1 - progress, 3);
        const value    = target * eased;
        el.textContent = decimal
          ? (value / 10).toFixed(1)
          : Math.round(value);
        if (progress < 1) requestAnimationFrame(frame);
        else el.textContent = decimal ? (target / 10).toFixed(1) : target;
      }
      requestAnimationFrame(frame);
    });
  }, { threshold: 0.5 });
  nums.forEach(el => obs.observe(el));
})();


/* ════════════════════════════════
   7. SKILL BAR ANIMATIONS
   ════════════════════════════════ */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const obs  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const el = e.target;
      /* Trigger CSS transition */
      setTimeout(() => {
        el.style.width = `${el.dataset.width}%`;
      }, 200);
    });
  }, { threshold: 0.5 });
  bars.forEach(bar => obs.observe(bar));
})();


/* ════════════════════════════════
   8. SKILL FILTER TABS
   ════════════════════════════════ */
(function initSkillTabs() {
  const tabs   = document.querySelectorAll('.tab-btn');
  const groups = document.querySelectorAll('.skill-group');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      /* Update active tab */
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      groups.forEach(group => {
        const show = filter === 'all' || group.dataset.category === filter;
        group.classList.toggle('hidden', !show);
        if (show) {
          /* Re-trigger skill bar animation */
          group.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = `${bar.dataset.width}%`; }, 50);
          });
        }
      });
    });
  });
})();


/* ════════════════════════════════
   9. CARD TILT EFFECT
   ════════════════════════════════ */
(function initTilt() {
  const TILT_MAX   = 8;     /* degrees */
  const SCALE      = 1.02;
  const cards      = document.querySelectorAll('[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotY   =  dx * TILT_MAX;
      const rotX   = -dy * TILT_MAX;
      card.style.transform =
        `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${SCALE})`;

      /* Move glow with cursor */
      const glow = card.querySelector('.card-glow');
      if (glow) {
        const px = ((e.clientX - rect.left) / rect.width)  * 100;
        const py = ((e.clientY - rect.top)  / rect.height) * 100;
        glow.style.background =
          `radial-gradient(ellipse at ${px}% ${py}%, rgba(255,255,255,0.06), transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glow = card.querySelector('.card-glow');
      if (glow) glow.style.background = '';
    });
  });
})();


/* ════════════════════════════════
   10. RIPPLE EFFECT ON BUTTONS
   ════════════════════════════════ */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top  - size / 2}px;
      `;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();


/* ════════════════════════════════
   11. BACK TO TOP BUTTON
   ════════════════════════════════ */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ════════════════════════════════
   12. SMOOTH ANCHOR SCROLLING
   ════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar').offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ════════════════════════════════
   13. HERO NAME GLITCH ON HOVER
   ════════════════════════════════ */
(function initGlitch() {
  const nameLines = document.querySelectorAll('.name-line');
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';

  nameLines.forEach(line => {
    const original = line.textContent;
    let interval = null;
    let frame = 0;

    line.addEventListener('mouseenter', () => {
      clearInterval(interval);
      frame = 0;
      interval = setInterval(() => {
        line.textContent = original.split('').map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < frame) return original[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join('');
        frame += 2;
        if (frame >= original.length) {
          line.textContent = original;
          clearInterval(interval);
        }
      }, 40);
    });

    line.addEventListener('mouseleave', () => {
      clearInterval(interval);
      line.textContent = original;
    });
  });
})();


/* ════════════════════════════════
   14. TERMINAL TYPING ANIMATION
   ════════════════════════════════ */
(function initTerminalAnim() {
  const terminal = document.querySelector('.terminal-body');
  if (!terminal) return;

  const lines = terminal.querySelectorAll('.t-line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateX(-8px)';
    line.style.transition = `opacity 0.35s ease, transform 0.35s ease`;
    line.style.transitionDelay = `${i * 90}ms`;
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      lines.forEach(line => {
        line.style.opacity = '1';
        line.style.transform = 'none';
      });
    });
  }, { threshold: 0.3 });
  obs.observe(terminal);
})();


/* ════════════════════════════════
   15. SECTION ENTRANCE STAGGER
   ════════════════════════════════ */
(function initSectionStagger() {
  document.querySelectorAll('.project-card, .cert-card, .stat-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });
})();

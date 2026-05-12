/* =============================================
   CODECREW – SHARED JAVASCRIPT UTILITIES
   ============================================= */

// ── Crewmate Colors ──
const CREW_COLORS_ARRAY = [
    '#c51111', '#132ed1', '#117f2d', '#ed54ba',
    '#ef7d0e', '#f5f557', '#3f474e', '#6b2fbb',
    '#71491e', '#38fedc'
];

const CREW_COLORS_MAP = {
    red: '#c51111', blue: '#132ed1', green: '#117f2d', pink: '#ed54ba',
    orange: '#ef7d0e', yellow: '#f5f557', black: '#3f474e', purple: '#6b2fbb',
    brown: '#71491e', cyan: '#38fedc', lime: '#50ef39', maroon: '#6b2737',
    rose: '#ec54bb', banana: '#f5f557', coral: '#ec7578', tan: '#928776',
    white: '#d7e1f1', grey: '#8892a4'
};

// ── Crewmate SVG Factory ──
function crewSVG(color, size = 60) {
    const h = Math.round(size * 1.2);
    return `<svg viewBox="0 0 100 120" width="${size}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="30" rx="32" ry="28" fill="${color}"/>
    <ellipse cx="50" cy="26" rx="22" ry="16" fill="#6cc8e8" opacity=".85"/>
    <ellipse cx="50" cy="70" rx="36" ry="40" fill="${color}"/>
    <rect x="76" y="50" width="18" height="28" rx="8" fill="${color}" opacity=".75"/>
    <rect x="28" y="100" width="17" height="18" rx="7" fill="${color}" opacity=".85"/>
    <rect x="55" y="100" width="17" height="18" rx="7" fill="${color}" opacity=".85"/>
  </svg>`;
}

// ── Star Field Generator ──
function generateStars(containerId, count = 200) {
    const starsEl = document.getElementById(containerId);
    if (!starsEl) return;
    for (let i = 0; i < count; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        const size = Math.random() * 2.5 + 0.5;
        s.style.cssText = `width:${size}px;height:${size}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;animation-duration:${Math.random() * 4 + 2}s;animation-delay:${Math.random() * 5}s;`;
        starsEl.appendChild(s);
    }
}

// ── Custom Cursor ──
function initCursor() {
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursorDot');
    if (!cursor || !dot) return;
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
    });
    document.addEventListener('mousedown', () => cursor.style.transform = 'scale(1.5)');
    document.addEventListener('mouseup', () => cursor.style.transform = 'scale(1)');
}

// ── Navbar Scroll ──
function initNavScroll() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ── Scroll Animations ──
function initScrollAnimations() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in,.slide-left').forEach(el => obs.observe(el));
}

// ── Counter Animation ──
function initCounters() {
    const countObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const el = e.target, target = +el.dataset.target;
                let cur = 0; const step = target / 60;
                const interval = setInterval(() => {
                    cur = Math.min(cur + step, target);
                    el.textContent = Math.floor(cur).toLocaleString();
                    if (cur >= target) clearInterval(interval);
                }, 16);
                countObs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.count').forEach(el => countObs.observe(el));
}

// ── Generate Meteors ──
function generateMeteors(containerId, count = 8) {
    const el = document.getElementById(containerId);
    if (!el) return;
    for (let i = 0; i < count; i++) {
        const m = document.createElement('div');
        m.className = 'meteor';
        m.style.cssText = `top:${Math.random() * 40}%;left:${Math.random() * 80 + 20}%;animation-duration:${Math.random() * 3 + 2}s;animation-delay:${Math.random() * 8}s;width:${Math.random() * 2 + 1}px;height:${Math.random() * 60 + 40}px;`;
        el.appendChild(m);
    }
}

// ── Generate Floating Crewmates ──
function generateFloatingCrew(containerId, count = 12) {
    const el = document.getElementById(containerId);
    if (!el) return;
    for (let i = 0; i < count; i++) {
        const div = document.createElement('div');
        div.className = 'crewmate-float';
        const color = CREW_COLORS_ARRAY[i % CREW_COLORS_ARRAY.length];
        const size = Math.random() * 40 + 30;
        div.innerHTML = crewSVG(color, size);
        div.style.cssText = `left:${Math.random() * 90}%;animation-duration:${Math.random() * 15 + 10}s;animation-delay:${Math.random() * 15}s;color:${color};`;
        el.appendChild(div);
    }
}

// ── Video Modal (used on index.html) ──
function openModal(lang) {
    document.getElementById('modalTitle').textContent = lang.name.toUpperCase() + ' – INTRO VIDEO';
    document.getElementById('videoFrame').src = `https://www.youtube.com/embed/${lang.vid}?autoplay=1`;
    document.getElementById('videoModal').classList.add('active');
}

function closeModal() {
    document.getElementById('videoModal').classList.remove('active');
    document.getElementById('videoFrame').src = '';
}

function playMainVideo() {
    document.getElementById('mainVideoBox').innerHTML = `<iframe class="video-frame" style="border-radius:16px;" src="https://www.youtube.com/embed/EngW7tLk6R8?autoplay=1" allowfullscreen allow="autoplay"></iframe>`;
}

// ── Language Card Filter (index.html) ──
const LANGUAGES_DATA = [
    { id: 'python', name: 'Python', emoji: '🐍', color: '#3776ab', bg: '#1a2f4a', level: 'beginner', category: ['beginner', 'web'], desc: 'The most beginner-friendly language. Used in AI, data science, and automation.', tags: ['AI/ML', 'Scripting', 'Backend'], vid: 'rfscVS0vtbw' },
    { id: 'javascript', name: 'JavaScript', emoji: '⚡', color: '#f9c22e', bg: '#2a2000', level: 'beginner', category: ['beginner', 'web'], desc: 'The language of the web. Make interactive sites and powerful web apps.', tags: ['Frontend', 'Backend', 'Web'], vid: 'PkZNo7MFNFg' },
    { id: 'java', name: 'Java', emoji: '☕', color: '#b07219', bg: '#2a1a00', level: 'intermediate', category: ['intermediate'], desc: 'Write once, run anywhere. Industry-standard language for enterprise apps.', tags: ['Enterprise', 'Android', 'OOP'], vid: 'grEKMHGYyns' },
    { id: 'cpp', name: 'C++', emoji: '⚙️', color: '#00599c', bg: '#001a2a', level: 'advanced', category: ['advanced', 'systems'], desc: 'High-performance systems programming. Used in games, OS, and compilers.', tags: ['Systems', 'Games', 'Performance'], vid: 'vLnPwxZdW4Y' },
    { id: 'html', name: 'HTML & CSS', emoji: '🎨', color: '#e34c26', bg: '#2a0e00', level: 'beginner', category: ['beginner', 'web'], desc: 'The building blocks of the web. Structure and style every webpage.', tags: ['Frontend', 'Web', 'Design'], vid: 'mU6anWqZJcc' },
    { id: 'c', name: 'C Language', emoji: '🔧', color: '#555555', bg: '#1a1a1a', level: 'intermediate', category: ['intermediate', 'systems'], desc: 'The mother of all languages. Understanding C means understanding computers.', tags: ['Systems', 'Low-level', 'OS'], vid: 'KJgsSFOSQv0' },
    { id: 'kotlin', name: 'Kotlin', emoji: '🤖', color: '#7f52ff', bg: '#1a0a2a', level: 'intermediate', category: ['intermediate', 'web'], desc: 'Modern language for Android development. Concise, safe, and interoperable.', tags: ['Android', 'Mobile', 'JVM'], vid: 'F9UC9DY-vIU' },
    { id: 'go', name: 'Go / Golang', emoji: '🐹', color: '#00add8', bg: '#001a20', level: 'intermediate', category: ['intermediate', 'systems'], desc: 'Simplicity meets performance. Built by Google for scalable cloud systems.', tags: ['Cloud', 'Backend', 'Concurrency'], vid: 'YS4e4q9oBaU' },
];

function buildCards(filter = 'all') {
    const grid = document.getElementById('cardsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const filtered = filter === 'all' ? LANGUAGES_DATA : LANGUAGES_DATA.filter(l => l.category.includes(filter));
    filtered.forEach((l, i) => {
        const card = document.createElement('div');
        card.className = 'lang-card fade-in';
        card.style.animationDelay = i * .1 + 's';
        card.setAttribute('data-category', l.category.join(' '));
        card.innerHTML = `
      <div class="card-thumb-bg" style="background:linear-gradient(135deg,${l.bg},#060a14);">
        <span style="font-size:4rem;filter:drop-shadow(0 0 20px ${l.color});">${l.emoji}</span>
        <div class="card-crew">${crewSVG(l.color, 40)}</div>
      </div>
      <div class="card-body">
        <div class="card-lang" style="color:${l.color}">${l.name}</div>
        <div class="card-desc">${l.desc}</div>
        <div class="card-tags">${l.tags.map(t => `<span class="tag" style="border-color:${l.color}40;color:${l.color}">${t}</span>`).join('')}</div>
      </div>`;
        card.onclick = () => openModal(l);
        card.addEventListener('mouseenter', () => playSound('hover'));
        grid.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 50 + i * 100);
    });
}

function filterCards(f) {
    document.querySelectorAll('.filter-btn').forEach(b =>
        b.classList.toggle('active', b.textContent.toLowerCase() === f || (b.textContent === 'ALL' && f === 'all'))
    );
    buildCards(f);
}

// ── Notification helper ──
function showNotif(msg, id = 'notif') {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3000);
}

// ── Check login state (for index.html nav) ──
// Keep the explicit LOGIN / SIGN UP buttons defined in HTML so they are
// always visible on the landing page. This hook is left here in case we
// want to add subtle state-aware tweaks in future (e.g. greeting text),
// but it intentionally avoids replacing the CTA with a DASHBOARD button.
function checkLoginNav() {
    // no-op: nav buttons are static on the landing page
}

/* =============================================
   SHARED SOUND ENGINE
   ============================================= */

let _AC = null;
function _getAC() {
    if (!_AC) {
        _AC = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (_AC.state === 'suspended') _AC.resume();
    return _AC;
}

/**
 * Play a named sound effect.
 * Types: 'click' | 'hover' | 'whoosh' | 'beep' | 'nav' | 'open' | 'close' |
 *        'success' | 'error' | 'type' | 'launch' | 'fanfare' | 'alert' |
 *        'coin' | 'page' | 'filter' | 'card' | 'video'
 */
function playSound(type) {
    try {
        const ac = _getAC();
        const g = ac.createGain();
        g.connect(ac.destination);
        const now = ac.currentTime;

        const tone = (freq, dur, vol = 0.15, wave = 'sine', start = 0) => {
            const o = ac.createOscillator(), gn = ac.createGain();
            o.connect(gn); gn.connect(g);
            o.type = wave; o.frequency.value = freq;
            gn.gain.setValueAtTime(vol, now + start);
            gn.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
            o.start(now + start); o.stop(now + start + dur + 0.01);
        };

        const noise = (dur, vol = 0.08, start = 0) => {
            const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.5);
            const src = ac.createBufferSource(), gn = ac.createGain();
            src.buffer = buf; src.connect(gn); gn.connect(g);
            gn.gain.setValueAtTime(vol, now + start);
            gn.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
            src.start(now + start); src.stop(now + start + dur + 0.01);
        };

        switch (type) {

            // ── UI interactions ──
            case 'click':
                tone(900, 0.04, 0.12, 'sine');
                tone(600, 0.06, 0.06, 'sine', 0.03);
                break;

            case 'hover':
                tone(1200, 0.03, 0.05, 'sine');
                break;

            case 'nav':
                tone(440, 0.06, 0.08, 'sine', 0);
                tone(660, 0.08, 0.07, 'sine', 0.05);
                break;

            case 'filter':
                tone(520, 0.05, 0.1, 'triangle', 0);
                tone(780, 0.07, 0.08, 'triangle', 0.04);
                break;

            case 'page':   // section scroll into view
                tone(330, 0.1, 0.08, 'sine', 0);
                tone(440, 0.1, 0.07, 'sine', 0.06);
                tone(550, 0.15, 0.06, 'sine', 0.12);
                break;

            // ── Modals / panels ──
            case 'open':
                tone(300, 0.06, 0.1, 'sine', 0);
                tone(500, 0.06, 0.1, 'sine', 0.05);
                tone(700, 0.12, 0.1, 'sine', 0.1);
                break;

            case 'close':
                tone(700, 0.06, 0.1, 'sine', 0);
                tone(400, 0.1, 0.08, 'sine', 0.05);
                break;

            // ── Cards ──
            case 'card':   // language card click
                tone(660, 0.05, 0.12, 'triangle', 0);
                tone(990, 0.1, 0.1, 'triangle', 0.04);
                break;

            case 'video':  // play video button
                tone(440, 0.08, 0.12, 'sine', 0);
                tone(660, 0.08, 0.12, 'sine', 0.06);
                tone(880, 0.2, 0.1, 'sine', 0.12);
                break;

            // ── Auth page ──
            case 'type':   // typing cursor blip
                tone(1400 + Math.random() * 200, 0.025, 0.04, 'square');
                break;

            case 'next':   // story next slide
                tone(523, 0.08, 0.12, 'sine', 0);
                tone(659, 0.1, 0.1, 'sine', 0.07);
                break;

            case 'avatar': // avatar select
                tone(440, 0.05, 0.12, 'triangle', 0);
                tone(554, 0.08, 0.1, 'triangle', 0.04);
                break;

            case 'launch': // Enter space station / CTA buttons
                tone(261, 0.1, 0.12, 'sine', 0);
                tone(329, 0.1, 0.12, 'sine', 0.08);
                tone(392, 0.1, 0.12, 'sine', 0.16);
                tone(523, 0.3, 0.14, 'sine', 0.24);
                noise(0.15, 0.05, 0.1);
                break;

            case 'success': // login success / onboarding done
                tone(523, 0.12, 0.15, 'square', 0);
                tone(659, 0.12, 0.15, 'square', 0.1);
                tone(784, 0.3, 0.15, 'square', 0.2);
                break;

            case 'error':  // login fail
                tone(300, 0.08, 0.18, 'sawtooth', 0);
                tone(200, 0.08, 0.15, 'sawtooth', 0.1);
                tone(150, 0.25, 0.12, 'sawtooth', 0.2);
                break;

            // ── Home page ──
            case 'fanfare': // hero section entrance
                [261, 329, 392, 523, 659].forEach((f, i) => tone(f, 0.18, 0.1, 'sine', i * 0.1));
                break;

            case 'alert':   // Emergency meeting / CTA
                tone(880, 0.08, 0.2, 'square', 0);
                tone(440, 0.08, 0.2, 'square', 0.1);
                tone(880, 0.08, 0.2, 'square', 0.2);
                tone(440, 0.3, 0.15, 'square', 0.3);
                break;

            case 'coin':    // counter tick
                tone(1046, 0.05, 0.1, 'sine', 0);
                tone(1318, 0.08, 0.08, 'sine', 0.04);
                break;

            case 'whoosh':  // scroll / section transition
                noise(0.2, 0.1);
                tone(200, 0.2, 0.05, 'sine', 0);
                tone(400, 0.15, 0.03, 'sine', 0.05);
                break;

            case 'beep':
                tone(800, 0.06, 0.1, 'sine');
                break;
        }
    } catch (e) { /* silently ignore audio errors */ }
}

/**
 * Add hover sound to elements matching a CSS selector.
 */
function addHoverSound(selector, soundType = 'hover') {
    document.querySelectorAll(selector).forEach(el => {
        el.addEventListener('mouseenter', () => playSound(soundType));
    });
}

/**
 * Add click sound to elements matching a CSS selector.
 */
function addClickSound(selector, soundType = 'click') {
    document.querySelectorAll(selector).forEach(el => {
        el.addEventListener('click', () => playSound(soundType));
    });
}

/**
 * Wire all standard page sounds (call once on DOMContentLoaded).
 * Pass an object to opt-in/out of specific sound groups.
 */
function initPageSounds(opts = {}) {
    const o = {
        navLinks: true, buttons: true, filterBtns: true,
        cards: true, modalOpen: true, ...opts
    };

    if (o.navLinks) addHoverSound('.nav-links a', 'hover');
    if (o.navLinks) addClickSound('.nav-links a', 'nav');
    if (o.buttons) addHoverSound('.btn-ghost, .btn-solid, .btn-main, .submit-btn, .story-next-btn', 'hover');
    if (o.filterBtns) addClickSound('.filter-btn', 'filter');
    if (o.cards) addHoverSound('.lang-card', 'hover');
}
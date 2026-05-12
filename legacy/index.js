// ── Landing page bootstrap ──
document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initNavScroll();
    generateStars('stars', 200);
    generateMeteors('meteors', 8);
    generateFloatingCrew('crewmates-hero', 12);
    generateFloatingCrew('ready-bg', 8);
    buildCards();
    initScrollAnimations();
    initCounters();
    checkLoginNav();

    // ── Modal close on backdrop click ──
    document.getElementById('videoModal').addEventListener('click', function (e) {
        if (e.target === this) closeModal();
    });

    // ── Wire page sounds ──
    initPageSounds({ navLinks: true, buttons: true, filterBtns: true, cards: true });
    document.querySelectorAll('.hero-btns .btn-main').forEach(btn => btn.addEventListener('click', () => playSound('launch')));
    document.querySelectorAll('#ready .btn-main').forEach((btn, i) => btn.addEventListener('click', () => playSound(i === 0 ? 'launch' : 'alert')));
    document.querySelectorAll('.nav-btns .btn-ghost').forEach(btn => btn.addEventListener('click', () => playSound('nav')));
    document.querySelectorAll('.nav-btns .btn-solid').forEach(btn => btn.addEventListener('click', () => playSound('launch')));
    document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => playSound('filter')));

    const sectionSounds = { hero: 'fanfare', languages: 'page', 'about-video': 'page', ready: 'alert' };
    const sectionObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const id = e.target.id;
                if (sectionSounds[id]) setTimeout(() => playSound(sectionSounds[id]), id === 'hero' ? 800 : 200);
                sectionObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.3 });
    ['hero', 'languages', 'about-video', 'ready'].forEach(id => { const el = document.getElementById(id); if (el) sectionObs.observe(el); });

    document.querySelectorAll('.count').forEach(el => {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    let ticks = 0;
                    const iv = setInterval(() => { if (ticks % 8 === 0) playSound('coin'); ticks++; }, 80);
                    setTimeout(() => clearInterval(iv), 1200);
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        obs.observe(el);
    });
    document.getElementById('navbar').addEventListener('mouseenter', () => playSound('hover'));
});

let currentLangVid = '';
let aiSections = [];
let aiIndex = 0;
let aiTypingTimer = null;
let currentLangColor = '#38fedc';

const LANG_CAPTAINS = {
    python: { color: '#3776ab', name: 'CAPTAIN PYTHON' },
    javascript: { color: '#f9c22e', name: 'CAPTAIN SCRIPT' },
    java: { color: '#b07219', name: 'CAPTAIN JAVA' },
    cpp: { color: '#00599c', name: 'CAPTAIN PLUS' },
    html: { color: '#e34c26', name: 'CAPTAIN HTML' },
    c: { color: '#888888', name: 'CAPTAIN C' },
    kotlin: { color: '#7f52ff', name: 'CAPTAIN KOTLIN' },
    go: { color: '#00add8', name: 'CAPTAIN GO' },
};

function seedAiStars() {
    const c = document.getElementById('aiStars');
    if (!c) return;
    c.innerHTML = '';
    for (let i = 0; i < 80; i++) {
        const s = document.createElement('div');
        const sz = Math.random() * 2 + .5;
        s.style.cssText = `position:absolute;border-radius:50%;background:#fff;width:${sz}px;height:${sz}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;opacity:${Math.random() * .6 + .2};`;
        c.appendChild(s);
    }
}

openModal = function (lang) {
    playSound('card');
    currentLangVid = 'https://www.youtube.com/watch?v=' + lang.vid;
    currentLangColor = lang.color;
    const captain = LANG_CAPTAINS[lang.id] || { color: lang.color, name: 'CAPTAIN CODEC' };

    document.getElementById('videoModal').classList.add('active');
    document.getElementById('aiModalBox').style.borderColor = captain.color;
    document.getElementById('aiModalBox').style.boxShadow = '0 0 60px ' + captain.color + '40';
    document.getElementById('aiCrewHead').innerHTML = crewSVG(captain.color, 36);
    document.getElementById('aiLoading').style.display = 'block';
    document.getElementById('aiPresentation').style.display = 'none';
    document.getElementById('aiControls').style.display = 'none';
    document.getElementById('aiLoadCrew').innerHTML = crewSVG(captain.color, 64);
    document.getElementById('aiLoadText').textContent = 'LOADING AI MISSION BRIEFING...';
    seedAiStars();

    fetchAIBriefing(lang, captain);
};

closeModal = function () {
    playSound('close');
    document.getElementById('videoModal').classList.remove('active');
    if (aiTypingTimer) clearInterval(aiTypingTimer);
};

async function fetchAIBriefing(lang, captain) {
    const prompt = `You are Captain Codec, an Among Us crewmate who is an expert in ${lang.name} programming.
Give a fun, exciting mission briefing to a new recruit on a space station.
Use Among Us/space metaphors (bugs=impostors, functions=tasks, debugging=venting detection, etc).
Be enthusiastic, encouraging and slightly dramatic. Keep each section SHORT (2-3 sentences max).

Return ONLY valid JSON, no markdown backticks, no extra text:
{"sections":[
  {"label":"🚨 MISSION ALERT","text":"..."},
  {"label":"🚀 WHAT IS ${lang.name.toUpperCase()}?","text":"..."},
  {"label":"⚡ WHY LEARN IT?","text":"..."},
  {"label":"🛸 YOUR FIRST TASK","text":"..."},
  {"label":"🏆 MISSION COMPLETE","text":"..."}
]}`;

    try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                messages: [{ role: 'user', content: prompt }]
            })
        });
        const data = await res.json();
        const raw = data.content.map(b => b.text || '').join('');
        const cleaned = raw.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        aiSections = parsed.sections;
        aiIndex = 0;
        showAIPresentation(captain);
    } catch (err) {
        aiSections = [
            { label: '🚨 MISSION ALERT', text: 'Crewmate, we have a new mission: master ' + lang.name + '! The impostors have hidden bugs in our codebase and only YOU can find them.' },
            { label: '🚀 WHAT IS ' + lang.name.toUpperCase() + '?', text: lang.desc + ' It\'s one of the most powerful tools in any crewmate\'s arsenal.' },
            { label: '⚡ WHY LEARN IT?', text: lang.tags.join(', ') + ' — these are the tasks you\'ll complete. Learning ' + lang.name + ' means you can fix the ship faster than any impostor can break it!' },
            { label: '🛸 YOUR FIRST TASK', text: 'Head to the Language Sector and start your first mission. Complete MCQ challenges to earn XP and level up your crewmate rank!' },
            { label: '🏆 MISSION COMPLETE', text: 'You\'re ready, crewmate! Enter the station, defeat the impostors, and become the ultimate CodeCrew champion. The crew is counting on you! 🚀' }
        ];
        aiIndex = 0;
        showAIPresentation(captain);
    }
}

function showAIPresentation(captain) {
    document.getElementById('aiLoading').style.display = 'none';
    document.getElementById('aiPresentation').style.display = 'block';
    document.getElementById('aiControls').style.display = 'flex';
    document.getElementById('aiPresentCrew').innerHTML = crewSVG(captain.color, 80);
    document.getElementById('aiSpeakerName').textContent = captain.name;
    document.getElementById('aiSpeakerName').style.color = captain.color;

    const dots = document.getElementById('aiDots');
    dots.innerHTML = '';
    aiSections.forEach((_, i) => {
        const d = document.createElement('div');
        d.style.cssText = 'width:8px;height:8px;border-radius:50%;background:' + (i === 0 ? captain.color : 'rgba(255,255,255,.2)') + ';transition:all .3s;cursor:pointer;';
        d.onclick = () => { aiIndex = i; renderAISlide(captain); };
        dots.appendChild(d);
    });

    renderAISlide(captain);
    playSound('open');
}

function getCurrentCaptain() {
    const name = document.getElementById('aiSpeakerName').textContent;
    return Object.values(LANG_CAPTAINS).find(c => c.name === name) || { color: currentLangColor, name };
}

function renderAISlide(captain) {
    const sec = aiSections[aiIndex];
    if (!sec) return;
    document.querySelectorAll('#aiDots div').forEach((d, i) => {
        d.style.background = i === aiIndex ? captain.color : 'rgba(255,255,255,.2)';
        d.style.transform = i === aiIndex ? 'scale(1.4)' : 'scale(1)';
    });
    document.getElementById('aiSectionLabel').textContent = sec.label;
    document.getElementById('aiSectionLabel').style.color = captain.color;
    document.getElementById('aiProgress').textContent = (aiIndex + 1) + ' / ' + aiSections.length;
    document.getElementById('aiPrevBtn').style.opacity = aiIndex === 0 ? '.3' : '1';
    document.getElementById('aiNextBtn').textContent = aiIndex === aiSections.length - 1 ? 'DONE ✓' : 'NEXT ▶';

    if (aiTypingTimer) clearInterval(aiTypingTimer);
    const display = document.getElementById('aiTextDisplay');
    const cursor = document.getElementById('aiCursor');
    display.textContent = '';
    cursor.style.display = 'inline-block';
    let i = 0;
    const text = sec.text;
    playSound('page');
    aiTypingTimer = setInterval(() => {
        if (i < text.length) {
            display.textContent = text.substring(0, i + 1);
            if (i % 3 === 0) playSound('type');
            i++;
        } else {
            clearInterval(aiTypingTimer);
            cursor.style.display = 'none';
        }
    }, 22);
}

window.aiNext = function () {
    if (aiIndex < aiSections.length - 1) { aiIndex++; renderAISlide(getCurrentCaptain()); playSound('next'); }
    else closeModal();
};
window.aiPrev = function () {
    if (aiIndex > 0) { aiIndex--; renderAISlide(getCurrentCaptain()); playSound('click'); }
};

// Auto-play the AI briefing like a “video”
let aiAutoTourTimer = null;
let aiAutoTourActive = false;

window.startAIAutoTour = function () {
    const btn = document.getElementById('aiYTBtn');

    // Toggle off if already running
    if (aiAutoTourActive) {
        aiAutoTourActive = false;
        clearTimeout(aiAutoTourTimer);
        aiAutoTourTimer = null;
        if (btn) btn.textContent = '▶ WATCH VIDEO';
        return;
    }

    if (!aiSections.length) return;
    aiAutoTourActive = true;
    if (btn) btn.textContent = '⏸ STOP';

    const captain = getCurrentCaptain();
    aiIndex = 0;
    renderAISlide(captain);

    const scheduleNext = () => {
        if (!aiAutoTourActive) return;
        const sec = aiSections[aiIndex];
        const base = 3500;
        const perChar = 55;
        const delay = Math.min(12000, base + (sec.text.length * perChar));
        aiAutoTourTimer = setTimeout(() => {
            if (!aiAutoTourActive) return;
            if (aiIndex < aiSections.length - 1) {
                aiIndex++;
                renderAISlide(captain);
                scheduleNext();
            } else {
                aiAutoTourActive = false;
                if (btn) btn.textContent = '▶ WATCH VIDEO';
            }
        }, delay);
    };

    scheduleNext();
};

// Site-wide AI “video” tour using the same AI briefing stage
window.openSiteTour = function () {
    playSound('video');
    currentLangVid = 'https://www.youtube.com/watch?v=EngW7tLk6R8';
    const captain = { color: '#6C63FF', name: 'CAPTAIN CODECREW' };

    aiSections = [
        {
            label: '🚀 WELCOME TO THE STATION',
            text: 'Crewmate, you have docked at the CodeCrew Space Station – a competitive arena where logic puzzles, MCQ battles and daily missions decide who survives the code review.'
        },
        {
            label: '🧠 HOW TRAINING WORKS',
            text: 'Start on the landing bay, pick your language planet, then board via the onboarding story. Choose a crewmate, lock in a username and get a curated mission path based on your goals.'
        },
        {
            label: '🎮 DASHBOARD & PROGRESSION',
            text: 'On the dashboard you track XP, level and streak. Each mission, flashcard deck and daily challenge fills your XP bar, unlocks rooms on the ship map and pushes you toward new ranks.'
        },
        {
            label: '⚔️ BATTLES, MAPS & CARDS',
            text: 'MCQ Battle throws timed questions at you, the ship Level Map lets you clear room-by-room coding puzzles, and Flashcards help you memorize concepts with quick “got it” vs “again” swipes.'
        },
        {
            label: '📅 HABITS, NOTES & CERTS',
            text: 'Daily Challenges keep your streak alive, Notes let you capture learnings right inside the station, and completing all levels in a language earns you a downloadable certificate for your logbook.'
        },
        {
            label: '🏆 YOUR MISSION, CREWMATE',
            text: 'Log in, pick a mission, and push that XP bar every day. The impostors are buggy code and bad habits – your job is to out-learn them and become the most trusted developer on the ship.'
        }
    ];

    // Configure modal visuals (similar to openModal but no loading state)
    const box = document.getElementById('aiModalBox');
    document.getElementById('videoModal').classList.add('active');
    box.style.borderColor = captain.color;
    box.style.boxShadow = '0 0 60px ' + captain.color + '40';
    document.getElementById('aiCrewHead').innerHTML = crewSVG(captain.color, 36);
    document.getElementById('aiLoading').style.display = 'none';
    document.getElementById('aiPresentation').style.display = 'block';
    document.getElementById('aiControls').style.display = 'flex';
    seedAiStars();
    aiIndex = 0;
    showAIPresentation(captain);
};
// ── Stars ──
generateStars('stars', 150);

// ── BG crewmates ──
document.getElementById('bgCrew1').innerHTML = crewSVG('#c51111', 120);
document.getElementById('bgCrew2').innerHTML = crewSVG('#132ed1', 100);

// ── Story Data ──
const storySlides = [
    { text: "Bzzt! Hello there, recruit! 👋\n\nI'm Captain Codec, your personal trainer here at the CodeCrew Space Station! I've been waiting for someone like YOU to join our crew..." },
    { text: "You see, our spaceship is in grave danger. 🚨\n\nAn IMPOSTOR has hidden bugs in our codebase. Our systems are failing one by one. We NEED a skilled programmer to debug the ship and save the crew!" },
    { text: "But don't worry — I'll train you myself! 💪\n\nHere at CodeCrew, you'll master programming through exciting missions, logic puzzles, and real coding challenges. Every level you beat makes the ship safer!" },
    { text: "You'll earn XP points, unlock new levels, and collect certificates as you grow. 🏆\n\nComplete daily challenges to maintain your streak, and climb the leaderboard to become the TOP CREWMATE!" },
    { text: "Our available missions include Python, JavaScript, Java, C++, HTML/CSS, C, Kotlin, and Go! 🚀\n\nEach language is a different sector of the ship. Ready to pick your starting mission?" },
    { text: "But first things first — let's get you set up! 📋\n\nChoose your crewmate color, pick a crew name, and we'll run a quick scan to find the perfect starting mission for YOU. Let's GO!" },
];

let slideIndex = 0, typingTimer = null, selectedAvatar = null, selectedColor = null, crewName = '';

// ── Check URL params ──
const params = new URLSearchParams(window.location.search);

function showAuthScreen() {
    document.getElementById('storyScreen').style.display = 'none';
    document.getElementById('authScreen').style.display = 'flex';
    if (params.get('signup') === 'true') switchTab('signup');
    setTimeout(() => playSound('open'), 300);
}

function startStory() {
    playSound('launch');
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('storyScreen').style.display = 'flex';
    document.getElementById('storyAvatar').innerHTML = crewSVG('#c51111', 80);
    buildProgress();
    typeSlide(slideIndex);
}

function buildProgress() {
    const prog = document.getElementById('storyProgress');
    prog.innerHTML = '';
    storySlides.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'progress-dot' + (i === slideIndex ? ' active' : '');
        prog.appendChild(d);
    });
}

function typeSlide(idx) {
    const text = storySlides[idx].text;
    const el = document.getElementById('storyText');
    el.innerHTML = '';
    let i = 0;
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = setInterval(() => {
        if (i < text.length) {
            el.innerHTML = text.substring(0, i + 1).replace(/\n/g, '<br>') + '<span class="story-cursor"></span>';
            // typing blip every 4 chars
            if (i % 4 === 0) playSound('type');
            i++;
        } else {
            el.innerHTML = text.replace(/\n/g, '<br>');
            clearInterval(typingTimer);
        }
    }, 18);
    buildProgress();
    const btn = document.getElementById('storyNextBtn');
    btn.textContent = idx === storySlides.length - 1 ? 'PICK CREWMATE ▶' : 'NEXT ▶';
}

function nextStorySlide() {
    playSound('next');
    if (slideIndex < storySlides.length - 1) {
        slideIndex++;
        typeSlide(slideIndex);
    } else {
        showAvatarScreen();
    }
}

function skipStory() {
    playSound('whoosh');
    document.getElementById('storyScreen').style.display = 'none';
    showAvatarScreen();
}

// ── Avatar Screen ──
function showAvatarScreen() {
    playSound('open');
    document.getElementById('storyScreen').style.display = 'none';
    const scr = document.getElementById('avatarScreen');
    scr.style.display = 'flex';
    const grid = document.getElementById('avatarGrid');
    grid.innerHTML = '';
    Object.entries(CREW_COLORS_MAP).forEach(([name, color]) => {
        const div = document.createElement('div');
        div.className = 'avatar-option';
        div.innerHTML = `${crewSVG(color, 55)}<div class="avatar-label">${name.toUpperCase()}</div>`;
        div.onclick = () => {
            document.querySelectorAll('.avatar-option').forEach(d => d.classList.remove('selected'));
            div.classList.add('selected');
            selectedAvatar = name; selectedColor = color;
            playSound('avatar');
        };
        grid.appendChild(div);
    });
}

function confirmAvatar() {
    if (!selectedAvatar) { playSound('error'); alert('Please pick a crewmate color!'); return; }
    playSound('next');
    document.getElementById('avatarScreen').style.display = 'none';
    const scr = document.getElementById('usernameScreen');
    scr.style.display = 'flex';
    document.getElementById('selectedCrewPreview').innerHTML = crewSVG(selectedColor, 90);
}

// ── Username ──
function confirmUsername() {
    const u = document.getElementById('crewNameInput').value.trim();
    const p = document.getElementById('crewPassInput').value.trim();
    if (u.length < 3 || p.length < 4) { playSound('error'); document.getElementById('unError').style.display = 'block'; return; }
    const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
    if (users.find(x => x.username.toLowerCase() === u.toLowerCase())) {
        playSound('error');
        document.getElementById('unError').textContent = 'Username taken! Try another.';
        document.getElementById('unError').style.display = 'block'; return;
    }
    playSound('next');
    crewName = u;
    document.getElementById('usernameScreen').style.display = 'none';
    showQuestions();
}

// ── Questions ──
const questions = [
    { q: "What's your experience with programming?", opts: ["Complete beginner 🐣", "I've done some tutorials 📖", "I know one language already 💻", "I'm fairly experienced 🚀"], key: 'exp' },
    { q: "What do you want to build someday?", opts: ["Websites & apps 🌐", "Games 🎮", "Data science & AI 🤖", "System software & tools ⚙️"], key: 'goal' },
    { q: "How do you prefer to learn?", opts: ["Visual examples 🎨", "Reading & notes 📚", "Practice by doing 💪", "Challenges & puzzles 🧩"], key: 'style' },
];
let qIndex = 0, qAnswers = {};

function showQuestions() {
    document.getElementById('questionsScreen').style.display = 'flex';
    renderQuestion();
}

function renderQuestion() {
    const q = questions[qIndex];
    document.getElementById('qNum').textContent = `QUESTION ${qIndex + 1} / ${questions.length}`;
    document.getElementById('qText').textContent = q.q;
    const optsEl = document.getElementById('qOpts');
    optsEl.innerHTML = '';
    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'q-opt'; btn.textContent = opt;
        btn.onclick = () => {
            optsEl.querySelectorAll('.q-opt').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            qAnswers[q.key] = i;
            playSound('click');
            setTimeout(() => {
                qIndex++;
                if (qIndex < questions.length) { playSound('page'); renderQuestion(); }
                else showSuggestions();
            }, 500);
        };
        optsEl.appendChild(btn);
    });
}

function showSuggestions() {
    playSound('success');
    document.getElementById('questionsScreen').style.display = 'none';
    const goalMap = { 0: ['html', 'javascript'], 1: ['python', 'javascript'], 2: ['python', 'c'], 3: ['c', 'cpp'] };
    const suggested = goalMap[qAnswers.goal] || ['python', 'javascript'];
    document.getElementById('crewNameDisplay').textContent = crewName;

    const langInfo = {
        python: { emoji: '🐍', name: 'Python' }, javascript: { emoji: '⚡', name: 'JavaScript' },
        html: { emoji: '🎨', name: 'HTML/CSS' }, c: { emoji: '🔧', name: 'C Language' },
        cpp: { emoji: '⚙️', name: 'C++' }, java: { emoji: '☕', name: 'Java' },
        kotlin: { emoji: '🤖', name: 'Kotlin' }, go: { emoji: '🐹', name: 'Go' }
    };
    const cards = document.getElementById('suggestedCourses');
    cards.innerHTML = '';
    suggested.forEach((lang, i) => {
        const info = langInfo[lang];
        const div = document.createElement('div');
        div.className = 'course-card' + (i === 0 ? ' highlighted' : '');
        div.innerHTML = `<div class="course-card-emoji">${info.emoji}</div><div class="course-card-name">${info.name}</div>${i === 0 ? '<div style="font-family:\'Share Tech Mono\';font-size:.6rem;color:var(--yellow);margin-top:.3rem">★ TOP PICK</div>' : ''}`;
        cards.appendChild(div);
    });

    document.getElementById('suggestScreen').style.display = 'flex';

    // Save user
    const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
    const newUser = {
        username: crewName, password: document.getElementById('crewPassInput')?.value || '',
        avatar: selectedAvatar, avatarColor: selectedColor,
        xp: 0, level: 1, streak: 0, lastLogin: new Date().toDateString(),
        completedMCQ: {}, completedLevels: {}, notes: [],
        dailyDone: false, dailyDate: '', certs: {},
        theme: 'dark', suggested,
        joined: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('cc_users', JSON.stringify(users));
    localStorage.setItem('cc_current_user', crewName);
}

function enterDashboard() {
    playSound('launch');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 350);
}

// ── Auth Forms ──
function switchTab(tab) {
    playSound('nav');
    document.getElementById('loginTab').classList.toggle('active', tab === 'login');
    document.getElementById('signupTab').classList.toggle('active', tab === 'signup');
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
}

function doLogin() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value.trim();
    const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
    const user = users.find(x => x.username.toLowerCase() === u.toLowerCase() && x.password === p);
    const errEl = document.getElementById('loginError');
    if (user) {
        playSound('success');
        localStorage.setItem('cc_current_user', user.username);
        setTimeout(() => { window.location.href = 'dashboard.html'; }, 400);
    } else {
        playSound('error');
        errEl.style.display = 'block';
        setTimeout(() => errEl.style.display = 'none', 3000);
    }
}

// ── Check if already logged in ──
// When user explicitly clicks Login or Sign Up from the landing page,
// we always want to show the auth / onboarding experience instead of
// silently jumping to the dashboard, even if they are already logged in.
// If you ever need auto-redirect (e.g. from a bare auth link), you can
// opt-in by adding ?autoredirect=1 to the URL.
if (localStorage.getItem('cc_current_user') && params.get('autoredirect') === '1' && !params.get('logout')) {
    window.location.href = 'dashboard.html';
}
if (params.get('logout')) {
    localStorage.removeItem('cc_current_user');
}

document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        if (document.getElementById('loginForm').style.display !== 'none') doLogin();
    }
});

// ── Init page (called AFTER all functions are declared) ──
if (params.get('signup') === 'true') {
    startStory();
} else {
    showAuthScreen();
}

// ── Wire hover/click sounds ──
document.querySelectorAll('button, .btn-ghost, .btn-solid, .btn-main').forEach(btn => {
    btn.addEventListener('mouseenter', () => playSound('hover'));
});
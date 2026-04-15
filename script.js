// ==================== DATA GOMBALAN (100+ PESAN) ====================
const pickupLines = {
    romantis: [
        "💕 Kamu tahu nggak? Kalau kamu adalah bintang, aku akan jadi langit tempatmu bersinar.",
        "🌹 Setiap kali aku melihatmu, rasanya dunia berhenti berputar.",
        "💖 Aku tidak butuh alasan untuk mencintaimu, karena kamu adalah alasannya sendiri.",
        "✨ Kamu membuat hidupku terasa seperti dongeng yang indah.",
        "💘 Jatuh cinta padamu adalah hal terbaik yang pernah terjadi padaku.",
        "💗 Setiap detik bersamamu adalah anugerah yang tak ternilai.",
        "💝 Kamu adalah mimpi yang tidak pernah ingin aku bangun.",
        "💕 Kamu adalah alasan aku bangun setiap pagi dengan senyuman.",
        "🌹 Aku tidak tahu apa itu cinta sampai aku bertemu denganmu.",
        "💖 Kamu membuatku percaya bahwa cinta sejati itu ada.",
        "✨ Kamu lebih indah dari bintang jatuh yang kupinta.",
        "💘 Jika aku bisa memilih ulang, aku akan tetap memilihmu.",
        "💗 Kamu adalah jawaban dari semua doaku.",
        "💝 Aku mencintaimu lebih dari kata-kata bisa ungkapkan.",
        "💞 Hidupku terasa sempurna sejak ada kamu.",
        "💓 Kamu adalah pelukis yang mewarnai hidupku.",
        "❤️ Aku akan mencintaimu sampai matahari tak terbit lagi.",
        "💕 Kamu seperti magnet yang selalu menarik hatiku.",
        "🌹 Cintaku padamu tidak akan pernah pudar oleh waktu.",
        "💖 Setiap napasku adalah namamu.",
        "✨ Kamu adalah babak terindah dalam hidupku.",
        "💘 Aku rela berkeliling dunia hanya untuk melihat senyummu."
    ],
    lucu: [
        "😄 Kamu tahu nggak? Kalau kamu adalah emoji, aku akan pilih ❤️ karena kamu bikin aku berhenti scrolling.",
        "😂 Aku bukan tukang parkir, tapi kalau sama kamu, aku rela jagain hatimu.",
        "🤣 Kamu tahu kenapa aku suka kamu? Karena kamu seperti Wi-Fi - bikin aku nyaman terus.",
        "😜 Aku bukan seorang fotografer, tapi aku bisa membayangkan kita bersama selamanya.",
        "🥰 Kamu seperti kopi - pahit-pahit nikmat, dan bikin aku ketagihan.",
        "😄 Kamu tahu nggak? Kalau kamu adalah nasi, aku adalah lauknya, kita lengkap bareng!",
        "😂 Aku bukan tukang las, tapi aku bisa menyatukan hati kita selamanya.",
        "🤣 Kamu seperti indomie - sederhana tapi selalu bikin kangen.",
        "😜 Aku bukan tukang bakso, tapi aku rela jadi 'pentol' hatimu.",
        "🥰 Kamu seperti cilok - kenyal-kenyal nikmat, bikin ketagihan!",
        "😄 Kamu tahu kenapa aku suka kamu? Karena kamu seperti solar - bikin semangatku menyala!",
        "😂 Aku bukan tukang parkir, tapi kalau sama kamu, aku rela jagain hatimu 24 jam.",
        "🤣 Kamu seperti angin - nggak kelihatan tapi selalu aku rasakan.",
        "😜 Aku bukan fotografer, tapi kamu selalu jadi bidikan terbaikku.",
        "🥰 Kamu seperti teh manis - selalu bikin hariku legi."
    ],
    cheesy: [
        "🧀 Kamu tahu nggak? Kamu seperti pizza - kamu membuat hidupku lengkap.",
        "🍕 Kalau kamu adalah nasi, aku adalah lauknya - kita sempurna bersama.",
        "🍦 Kamu seperti es krim di hari panas - selalu dinanti-nanti.",
        "🍰 Kamu adalah icing on the cake of my life.",
        "🍫 Kamu se-manis cokelat, dan aku addicted padamu.",
        "🧀 Kamu seperti keju - melelehkan hatiku setiap saat.",
        "🍕 Kamu adalah pizza-nya hidupku, tanpa kamu hambar.",
        "🍦 Kamu seperti es krim - bikin aku selalu ingin lebih.",
        "🍰 Kamu adalah kue ulang tahun yang selalu aku nantikan.",
        "🍫 Kamu seperti coklat - pahit manis tapi selalu bikin ketagihan.",
        "🧀 Kamu adalah roti bakar yang selalu hangatkan hariku.",
        "🍕 Kamu seperti susu - melengkapi sereal hidupku.",
        "🍦 Kamu seperti donat - ada lubang tapi tetap sempurna.",
        "🍰 Kamu adalah stroberi dalam hidupku yang selalu manis.",
        "🍫 Kamu seperti permen - selalu bikin aku tersenyum."
    ]
};

// Gabungkan semua
const allPickups = [...pickupLines.romantis, ...pickupLines.lucu, ...pickupLines.cheesy];

// ==================== STATE ====================
let loveCount = localStorage.getItem('loveCount') ? parseInt(localStorage.getItem('loveCount')) : 0;
let gameHighScore = localStorage.getItem('gameHighScore') ? parseInt(localStorage.getItem('gameHighScore')) : 0;
let favorites = JSON.parse(localStorage.getItem('favoritePickups')) || [];
let currentCategory = 'all';

// ==================== DOM ELEMENTS ====================
const tabs = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');
const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const visitorNameSpan = document.getElementById('visitorName');
const loveCountSpan = document.getElementById('loveCount');
const gameScoreSpan = document.getElementById('gameScore');
const featureCards = document.querySelectorAll('.feature-card');
const letterCard = document.getElementById('letterCard');
const closeLetterBtn = document.querySelector('.close-letter');
const editLetterBtn = document.getElementById('editLetterBtn');
const shareLetterBtn = document.getElementById('shareLetterBtn');
const editModal = document.getElementById('editModal');
const editLetterText = document.getElementById('editLetterText');
const saveLetterBtn = document.getElementById('saveLetterBtn');
const closeModal = document.querySelector('.close-modal');
const gameArea = document.getElementById('gameArea');
const heartTarget = document.getElementById('heartTarget');
const gameCurrentScoreSpan = document.getElementById('gameCurrentScore');
const gameHighScoreSpan = document.getElementById('gameHighScore');
const gameTimerSpan = document.getElementById('gameTimer');
const startGameBtn = document.getElementById('startGameBtn');
const gameMessages = document.getElementById('gameMessages');
const pickupDisplay = document.getElementById('currentPickup');
const randomPickupBtn = document.getElementById('randomPickupBtn');
const favoritePickupBtn = document.getElementById('favoritePickupBtn');
const favoriteList = document.getElementById('favoriteList');
const clearFavBtn = document.getElementById('clearFavBtn');
const catBtns = document.querySelectorAll('.cat-btn');

// ==================== FUNGSI UMUM ====================
function updateLoveCount() {
    loveCountSpan.textContent = loveCount;
    localStorage.setItem('loveCount', loveCount);
}

function addLove(points = 1) {
    loveCount += points;
    updateLoveCount();
    loveCountSpan.style.transform = 'scale(1.3)';
    setTimeout(() => {
        loveCountSpan.style.transform = 'scale(1)';
    }, 300);
}

function showGameMessage(msg) {
    if (gameMessages) {
        gameMessages.innerHTML = `<p>✨ ${msg} ✨</p>`;
    }
}

// ==================== TAB NAVIGATION ====================
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`${targetTab}Tab`).classList.add('active');
    });
});

featureCards.forEach(card => {
    card.addEventListener('click', () => {
        const targetTab = card.dataset.tab;
        const targetBtn = document.querySelector(`.nav-btn[data-tab="${targetTab}"]`);
        if (targetBtn) targetBtn.click();
    });
});

// ==================== BERANDA ====================
let savedName = localStorage.getItem('visitorName');
if (savedName) {
    visitorNameSpan.textContent = savedName;
    nameInput.value = savedName;
}

saveNameBtn.addEventListener('click', () => {
    const newName = nameInput.value.trim();
    if (newName) {
        visitorNameSpan.textContent = newName;
        localStorage.setItem('visitorName', newName);
        addLove(1);
        showGameMessage(`💕 Selamat datang ${newName}! Kamu mendapat +1 cinta!`);
    }
});

updateLoveCount();
gameHighScoreSpan.textContent = gameHighScore;

// ==================== SURAT CINTA ====================
if (letterCard) {
    letterCard.addEventListener('click', (e) => {
        if (!e.target.closest('.close-letter') && !e.target.closest('.letter-actions')) {
            letterCard.classList.toggle('open');
            if (letterCard.classList.contains('open')) {
                addLove(1);
            }
        }
    });
}

if (closeLetterBtn) {
    closeLetterBtn.addEventListener('click', () => {
        letterCard.classList.remove('open');
    });
}

if (editLetterBtn) {
    editLetterBtn.addEventListener('click', () => {
        const currentLetter = document.querySelector('.letter-body').innerHTML;
        editLetterText.value = currentLetter.replace(/<br>/g, '\n').replace(/<p>/g, '').replace(/<\/p>/g, '\n');
        editModal.style.display = 'flex';
    });
}

if (saveLetterBtn) {
    saveLetterBtn.addEventListener('click', () => {
        let newText = editLetterText.value;
        const formatted = newText.split('\n').filter(line => line.trim()).map(line => `<p>${line}</p>`).join('');
        document.querySelector('.letter-body').innerHTML = formatted + '<p class="signature">Dengan segenap cinta,<br>♥ Untukmu selamanya ♥</p>';
        editModal.style.display = 'none';
        addLove(1);
        showGameMessage('💌 Surat cinta telah diperbarui!');
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        editModal.style.display = 'none';
    });
}

if (shareLetterBtn) {
    shareLetterBtn.addEventListener('click', () => {
        const letterText = document.querySelector('.letter-body').innerText;
        navigator.clipboard.writeText(letterText);
        showGameMessage('📋 Surat cinta disalin! Bagikan ke pacarmu 💕');
        addLove(1);
    });
}

// ==================== MUSIC PLAYER (DIPERBAIKI) ====================
let isPlaying = false;
const playMusicBtn = document.getElementById('playMusicBtn');
const loveSong = document.getElementById('loveSong');

if (playMusicBtn && loveSong) {
    playMusicBtn.addEventListener('click', () => {
        if (isPlaying) {
            loveSong.pause();
            playMusicBtn.innerHTML = '<i class="fas fa-play"></i> Putar Lagu';
        } else {
            loveSong.play();
            playMusicBtn.innerHTML = '<i class="fas fa-pause"></i> Hentikan';
        }
        isPlaying = !isPlaying;
    });
}

// ==================== GAME 1: KLIK HATI ====================
let gameActive = false;
let gameScore = 0;
let gameTime = 30;
let gameInterval = null;
let heartInterval = null;

function moveHeart() {
    if (!gameActive) return;
    if (!gameArea || !heartTarget) return;
    const gameAreaRect = gameArea.getBoundingClientRect();
    const maxX = gameAreaRect.width - 80;
    const maxY = gameAreaRect.height - 80;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    heartTarget.style.left = randomX + 'px';
    heartTarget.style.top = randomY + 'px';
}

function clickHeart() {
    if (!gameActive) return;
    gameScore++;
    gameCurrentScoreSpan.textContent = gameScore;
    addLove(1);
    heartTarget.style.transform = 'scale(1.2)';
    setTimeout(() => {
        heartTarget.style.transform = 'scale(1)';
    }, 100);
    moveHeart();
    const rect = heartTarget.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width/2 + 'px';
        heart.style.top = rect.top + rect.height/2 + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.transition = 'all 0.5s ease-out';
        document.body.appendChild(heart);
        setTimeout(() => {
            heart.style.transform = `translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100 - 50}px) scale(1.5)`;
            heart.style.opacity = '0';
        }, 10);
        setTimeout(() => heart.remove(), 500);
    }
}

function startGame() {
    if (gameInterval) clearInterval(gameInterval);
    if (heartInterval) clearInterval(heartInterval);
    gameActive = true;
    gameScore = 0;
    gameTime = 30;
    gameCurrentScoreSpan.textContent = gameScore;
    gameTimerSpan.textContent = gameTime;
    showGameMessage('🎮 Game dimulai! Klik hati secepat mungkin! 🎮');
    heartTarget.style.left = '50%';
    heartTarget.style.top = '50%';
    heartTarget.style.transform = 'translate(-50%, -50%)';
    heartTarget.addEventListener('click', clickHeart);
    gameInterval = setInterval(() => {
        if (gameTime <= 0) {
            endGame();
        } else {
            gameTime--;
            gameTimerSpan.textContent = gameTime;
        }
    }, 1000);
    heartInterval = setInterval(() => {
        if (gameActive) moveHeart();
    }, 800);
}

function endGame() {
    gameActive = false;
    clearInterval(gameInterval);
    clearInterval(heartInterval);
    heartTarget.removeEventListener('click', clickHeart);
    if (gameScore > gameHighScore) {
        gameHighScore = gameScore;
        gameHighScoreSpan.textContent = gameHighScore;
        localStorage.setItem('gameHighScore', gameHighScore);
        showGameMessage(`🏆 HIGH SCORE BARU! Skor: ${gameScore} 🏆`);
        addLove(5);
    } else {
        showGameMessage(`⏰ Game selesai! Skormu: ${gameScore}. Coba lagi ya! 💪`);
        addLove(2);
    }
    gameScoreSpan.textContent = gameScore;
}

if (startGameBtn) {
    startGameBtn.addEventListener('click', startGame);
}

// ==================== GAME 2: LOVE MATCH ====================
const loveQuestions = [
    { question: "Aku ______ kamu sepenuh hati", answer: "cinta", options: ["benci", "cinta", "sayang", "rindu"] },
    { question: "Kamu adalah ______ hatiku", answer: "belahan", options: ["separuh", "belahan", "setengah", "bagian"] },
    { question: "Aku tidak bisa ______ tanpamu", answer: "hidup", options: ["senyum", "hidup", "berjalan", "tersenyum"] },
    { question: "Kamu membuat hariku ______", answer: "cerah", options: ["gelap", "cerah", "indah", "sempurna"] },
    { question: "Cintaku padamu tidak akan pernah ______", answer: "berakhir", options: ["berakhir", "hilang", "habis", "pudar"] },
    { question: "Kamu adalah ______ terindah dalam hidupku", answer: "hadiah", options: ["cinta", "hadiah", "anugerah", "berkah"] },
    { question: "Setiap hari aku ingin ______ denganmu", answer: "bersama", options: ["bersama", "dekat", "dekat", "dekat"] },
    { question: "Senyummu adalah ______ bagiku", answer: "obat", options: ["obat", "racun", "cahaya", "bintang"] },
    { question: "Aku ______ padamu sejak pertama melihatmu", answer: "jatuh cinta", options: ["suka", "jatuh cinta", "sayang", "cinta"] },
    { question: "Kamu adalah ______ impianku", answer: "belahan jiwa", options: ["kekasih", "belahan jiwa", "pacar", "teman"] },
    { question: "Rasanya ______ saat kamu jauh", answer: "sepi", options: ["sedih", "sepi", "hampa", "sunyi"] },
    { question: "Kamu adalah ______ yang aku tunggu-tunggu", answer: "seseorang", options: ["orang", "seseorang", "pangeran", "putri"] },
    { question: "Cintaku padamu ______ dari samudra", answer: "lebih dalam", options: ["lebih besar", "lebih dalam", "setinggi", "seluas"] },
    { question: "Kamu membuatku ingin menjadi ______", answer: "lebih baik", options: ["pahlawan", "lebih baik", "sukses", "hebat"] },
    { question: "Aku akan selalu ______ di sisimu", answer: "ada", options: ["ada", "setia", "menunggu", "bersama"] },
    { question: "Kamu adalah ______ cinta pertamaku", answer: "dan terakhir", options: ["dan terakhir", "satu-satunya", "yang terbaik", "terindah"] },
    { question: "Hatiku ______ hanya untukmu", answer: "berdetak", options: ["berdetak", "bernyanyi", "bersedih", "bergembira"] },
    { question: "Kamu adalah ______ dalam gelapku", answer: "cahaya", options: ["bintang", "cahaya", "pelangi", "mentari"] },
    { question: "Aku rela ______ apapun untukmu", answer: "melakukan", options: ["melakukan", "memberi", "berkorban", "memberikan"] },
    { question: "Kamu adalah ______ terbaik dalam hidupku", answer: "keputusan", options: ["pilihan", "keputusan", "cinta", "takdir"] }
];

let matchScore = 0;
let matchHighScore = localStorage.getItem('matchHighScore') ? parseInt(localStorage.getItem('matchHighScore')) : 0;
let matchLives = 3;
let currentQuestionIndex = 0;
let matchActive = false;
let currentQuestions = [];

const matchScoreSpan = document.getElementById('matchScore');
const matchHighScoreSpan = document.getElementById('matchHighScore');
const matchLivesSpan = document.getElementById('matchLives');
const matchQuestionText = document.getElementById('questionText');
const matchOptionsDiv = document.getElementById('matchOptions');
const startMatchBtn = document.getElementById('startMatchBtn');
const matchMessages = document.getElementById('matchMessages');

if (matchHighScoreSpan) matchHighScoreSpan.textContent = matchHighScore;

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function loadMatchQuestion() {
    if (!matchActive) return;
    if (currentQuestionIndex >= currentQuestions.length) {
        endMatchGame(true);
        return;
    }
    const q = currentQuestions[currentQuestionIndex];
    matchQuestionText.textContent = q.question.replace("______", "_______");
    const shuffledOptions = shuffleArray([...q.options]);
    matchOptionsDiv.innerHTML = shuffledOptions.map(opt => 
        `<button class="match-option" data-answer="${opt}">${opt}</button>`
    ).join('');
    document.querySelectorAll('.match-option').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!matchActive) return;
            const selected = btn.dataset.answer;
            if (selected === q.answer) {
                matchScore += 10;
                matchScoreSpan.textContent = matchScore;
                matchMessages.innerHTML = `<p>✅ Benar! +10 poin 💕</p>`;
                addLove(1);
                btn.style.background = '#4caf50';
                btn.style.color = 'white';
                currentQuestionIndex++;
                setTimeout(() => loadMatchQuestion(), 500);
            } else {
                matchLives--;
                matchLivesSpan.textContent = '❤️'.repeat(matchLives) + '🖤'.repeat(3 - matchLives);
                matchMessages.innerHTML = `<p>❌ Salah! Jawabannya adalah "${q.answer}". Nyawa tersisa ${matchLives}</p>`;
                btn.style.background = '#ff4757';
                btn.style.color = 'white';
                if (matchLives <= 0) {
                    endMatchGame(false);
                } else {
                    setTimeout(() => loadMatchQuestion(), 1000);
                }
            }
        });
    });
}

function startMatchGame() {
    matchActive = true;
    matchScore = 0;
    matchLives = 3;
    currentQuestionIndex = 0;
    matchScoreSpan.textContent = matchScore;
    matchLivesSpan.textContent = '❤️❤️❤️';
    matchMessages.innerHTML = '<p>💕 Love Match dimulai! Jawab pertanyaan cinta! 💕</p>';
    currentQuestions = shuffleArray([...loveQuestions]).slice(0, 10);
    loadMatchQuestion();
}

function endMatchGame(isWin) {
    matchActive = false;
    if (isWin && currentQuestionIndex >= currentQuestions.length) {
        matchMessages.innerHTML = `<p>🏆 Selesai! Skor akhir: ${matchScore} 🏆 Kamu jago banget!</p>`;
        addLove(5);
        if (matchScore > matchHighScore) {
            matchHighScore = matchScore;
            matchHighScoreSpan.textContent = matchHighScore;
            localStorage.setItem('matchHighScore', matchHighScore);
            matchMessages.innerHTML = `<p>🏆 HIGH SCORE BARU! ${matchScore} poin! 🏆</p>`;
        }
    } else if (!isWin) {
        matchMessages.innerHTML = `<p>💔 Game over! Skor: ${matchScore}. Coba lagi ya! 💔</p>`;
        addLove(2);
    }
    matchOptionsDiv.innerHTML = '<p style="text-align:center; grid-column:1/-1;">Game selesai. Klik Start untuk bermain lagi!</p>';
}

if (startMatchBtn) {
    startMatchBtn.addEventListener('click', startMatchGame);
}

// ==================== GAME 3: HEART COLLECTOR ====================
let collectorScore = 0;
let collectorHighScore = localStorage.getItem('collectorHighScore') ? parseInt(localStorage.getItem('collectorHighScore')) : 0;
let collectorTime = 30;
let collectorActive = false;
let collectorIntervalObj = null;
let fallingHearts = [];
let basketX = 50;

const collectorScoreSpan = document.getElementById('collectorScore');
const collectorHighScoreSpan = document.getElementById('collectorHighScore');
const collectorTimerSpan = document.getElementById('collectorTimer');
const collectorAreaElem = document.getElementById('collectorArea');
const collectorBasket = document.getElementById('collectorBasket');
const startCollectorBtn = document.getElementById('startCollectorBtn');
const collectorMessagesDiv = document.getElementById('collectorMessages');

if (collectorHighScoreSpan) collectorHighScoreSpan.textContent = collectorHighScore;

function createFallingHeart() {
    if (!collectorActive) return;
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.innerHTML = ['❤️', '💖', '💗', '💘', '💝'][Math.floor(Math.random() * 5)];
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * (collectorAreaElem.clientWidth - 40) + 'px';
    heart.style.top = '-40px';
    heart.style.fontSize = Math.random() * 20 + 25 + 'px';
    heart.style.cursor = 'pointer';
    heart.style.zIndex = '10';
    heart.style.transition = 'top 0.02s linear';
    collectorAreaElem.appendChild(heart);
    fallingHearts.push({
        element: heart,
        x: parseFloat(heart.style.left),
        y: -40,
        speed: Math.random() * 3 + 2
    });
}

function updateFallingHearts() {
    if (!collectorActive) return;
    const basketRect = collectorBasket.getBoundingClientRect();
    const areaRect = collectorAreaElem.getBoundingClientRect();
    for (let i = 0; i < fallingHearts.length; i++) {
        const heart = fallingHearts[i];
        heart.y += heart.speed;
        heart.element.style.top = heart.y + 'px';
        const heartRect = heart.element.getBoundingClientRect();
        if (heartRect.bottom >= basketRect.top && 
            heartRect.right >= basketRect.left && 
            heartRect.left <= basketRect.right &&
            heart.y > areaRect.height - 80) {
            collectorScore++;
            collectorScoreSpan.textContent = collectorScore;
            addLove(1);
            heart.element.style.transform = 'scale(1.5)';
            heart.element.style.opacity = '0';
            setTimeout(() => {
                if (heart.element && heart.element.remove) heart.element.remove();
            }, 100);
            fallingHearts.splice(i, 1);
            i--;
            collectorBasket.style.transform = 'scale(1.1)';
            setTimeout(() => {
                collectorBasket.style.transform = 'scale(1)';
            }, 100);
        }
        else if (heart.y > areaRect.height) {
            heart.element.remove();
            fallingHearts.splice(i, 1);
            i--;
        }
    }
}

function moveBasket(e) {
    if (!collectorActive) return;
    const areaRect = collectorAreaElem.getBoundingClientRect();
    let mouseX = e.clientX - areaRect.left;
    mouseX = Math.max(10, Math.min(mouseX, areaRect.width - 70));
    basketX = mouseX;
    collectorBasket.style.left = mouseX + 'px';
}

function startCollectorGame() {
    if (collectorIntervalObj) {
        clearInterval(collectorIntervalObj.timerInterval);
        clearInterval(collectorIntervalObj.heartInterval);
        clearInterval(collectorIntervalObj.updateInterval);
    }
    fallingHearts.forEach(heart => heart.element.remove());
    fallingHearts = [];
    collectorActive = true;
    collectorScore = 0;
    collectorTime = 30;
    collectorScoreSpan.textContent = collectorScore;
    collectorTimerSpan.textContent = collectorTime;
    collectorMessagesDiv.innerHTML = '<p>✨ Tangkap hati yang jatuh dengan menggerakkan mouse! ✨</p>';
    basketX = (collectorAreaElem.clientWidth / 2) - 35;
    collectorBasket.style.left = basketX + 'px';
    collectorAreaElem.addEventListener('mousemove', moveBasket);
    const heartIntervalId = setInterval(() => {
        if (collectorActive) createFallingHeart();
    }, 800);
    const updateIntervalId = setInterval(() => {
        if (collectorActive) updateFallingHearts();
    }, 30);
    const timerIntervalId = setInterval(() => {
        if (collectorActive) {
            collectorTime--;
            collectorTimerSpan.textContent = collectorTime;
            if (collectorTime <= 0) {
                clearInterval(timerIntervalId);
                clearInterval(heartIntervalId);
                clearInterval(updateIntervalId);
                endCollectorGame();
            }
        }
    }, 1000);
    collectorIntervalObj = { timerInterval: timerIntervalId, heartInterval: heartIntervalId, updateInterval: updateIntervalId };
}

function endCollectorGame() {
    collectorActive = false;
    collectorAreaElem.removeEventListener('mousemove', moveBasket);
    collectorMessagesDiv.innerHTML = `<p>⏰ Waktu habis! Skor: ${collectorScore} 💖</p>`;
    addLove(3);
    if (collectorScore > collectorHighScore) {
        collectorHighScore = collectorScore;
        collectorHighScoreSpan.textContent = collectorHighScore;
        localStorage.setItem('collectorHighScore', collectorHighScore);
        collectorMessagesDiv.innerHTML = `<p>🏆 HIGH SCORE BARU! ${collectorScore} hati tertangkap! 🏆</p>`;
        addLove(5);
    }
    fallingHearts.forEach(heart => heart.element.remove());
    fallingHearts = [];
}

if (startCollectorBtn) {
    startCollectorBtn.addEventListener('click', startCollectorGame);
}

// ==================== SWITCH GAME ====================
const gameSelectBtns = document.querySelectorAll('.game-select-btn');
const gamePanels = document.querySelectorAll('.game-panel');

gameSelectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const gameId = btn.dataset.game;
        gameSelectBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gamePanels.forEach(panel => panel.classList.remove('active'));
        if (gameId === 'clicker') document.getElementById('gameClicker').classList.add('active');
        else if (gameId === 'match') document.getElementById('gameMatch').classList.add('active');
        else if (gameId === 'collector') document.getElementById('gameCollector').classList.add('active');
    });
});

// ==================== GOMBALAN ====================
function getRandomPickup() {
    let pickups = allPickups;
    if (currentCategory !== 'all') {
        pickups = pickupLines[currentCategory];
    }
    return pickups[Math.floor(Math.random() * pickups.length)];
}

function displayRandomPickup() {
    const pickup = getRandomPickup();
    if (pickupDisplay) pickupDisplay.textContent = pickup;
}

function saveFavorite() {
    if (!pickupDisplay) return;
    const currentPickup = pickupDisplay.textContent;
    if (!favorites.includes(currentPickup)) {
        favorites.push(currentPickup);
        localStorage.setItem('favoritePickups', JSON.stringify(favorites));
        renderFavorites();
        showGameMessage('💖 Gombalan disimpan ke favorit!');
        addLove(1);
    } else {
        showGameMessage('📌 Gombalan ini sudah ada di favorit!');
    }
}

function renderFavorites() {
    if (!favoriteList) return;
    if (favorites.length === 0) {
        favoriteList.innerHTML = '<li class="empty-fav">Belum ada gombalan favorit. Klik hati untuk menyimpan!</li>';
        return;
    }
    favoriteList.innerHTML = favorites.map((fav, index) => `
        <li>
            <span>${fav}</span>
            <i class="fas fa-trash delete-fav" data-index="${index}"></i>
        </li>
    `).join('');
    document.querySelectorAll('.delete-fav').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            favorites.splice(index, 1);
            localStorage.setItem('favoritePickups', JSON.stringify(favorites));
            renderFavorites();
            showGameMessage('🗑️ Gombalan dihapus dari favorit');
        });
    });
}

function clearFavorites() {
    if (confirm('Hapus semua gombalan favorit?')) {
        favorites = [];
        localStorage.setItem('favoritePickups', JSON.stringify(favorites));
        renderFavorites();
        showGameMessage('🧹 Semua favorit telah dihapus');
    }
}

if (randomPickupBtn) {
    randomPickupBtn.addEventListener('click', () => {
        displayRandomPickup();
        addLove(1);
    });
}

if (favoritePickupBtn) {
    favoritePickupBtn.addEventListener('click', saveFavorite);
}

if (clearFavBtn) {
    clearFavBtn.addEventListener('click', clearFavorites);
}

catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.cat;
        displayRandomPickup();
    });
});

displayRandomPickup();
renderFavorites();

// ==================== ANIMASI FLOATING HEARTS ====================
setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = ['❤️', '💖', '💗', '💘', '💝'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-20px';
    heart.style.fontSize = Math.random() * 25 + 15 + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1';
    heart.style.animation = `floatHeart ${Math.random() * 4 + 3}s linear forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 2000);

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes floatHeart {
        0% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);

// Quote harian berganti
const quotes = [
    "💕 Cinta bukan tentang menemukan orang yang sempurna, tapi tentang belajar melihat ketidaksempurnaan dengan sempurna.",
    "🌹 Kamu adalah alasan aku tersenyum setiap hari.",
    "💖 Jatuh cinta itu mudah, tapi jatuh cinta padamu adalah hal termudah yang pernah kulakukan.",
    "✨ Aku tidak butuh bintang di langit, karena aku sudah punya kamu yang lebih bersinar.",
    "💘 Cintaku padamu seperti angka, tak terbatas dan tak berujung."
];

setInterval(() => {
    const quoteElement = document.getElementById('dailyQuote');
    if (quoteElement) {
        quoteElement.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    }
}, 10000);
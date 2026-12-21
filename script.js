let points = 0;
let currentQuestion = 0;
let results = [];      // true/false per question, used for the dots on the end screen
let answered = false;  // blocks double clicks while feedback is showing

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const questionArea = document.getElementById('question-area');
const progressLabel = document.getElementById('progress-label');
const scoreLabel = document.getElementById('score-label');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreComment = document.getElementById('score-comment');
const ringFill = document.getElementById('ring-fill');
const resultDots = document.getElementById('result-dots');
const restartBtn = document.getElementById('restart-btn');
const startButton = document.getElementById('start-game-btn');

const LETTERS = ["A", "B", "C", "D"];
const CORRECT_HEADLINES = ["Korrekt!", "Rigtigt!", "Præcis!", "Godt set!"];
const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

const questions = [
    {
        text: "Hvor mange unge i Danmark er bekymrede eller meget bekymrede for landbrugets brug af pesticider?",
        explanation: "",
        options: [
            { name: "25 pct.", true: false },
            { name: "42 pct.", true: false },
            { name: "63 pct.", true: true },
        ]
    },
    {
        text: "I 1961 skulle der bruges 4.170 m² til at dyrke 1.000 kg majs. I 2020 kun 1.450 m². Hvor meget mindre areal er det?",
        explanation: "",
        options: [
            { name: "Ca. 25 pct. mindre", true: false },
            { name: "Ca. 45 pct. mindre", true: false },
            { name: "Ca. 65 pct. mindre", true: true },
        ]
    },
    {
        text: "Hvad er der sket med det globale pesticidforbrug i landbruget siden 1990?",
        explanation: "",
        options: [
            { name: "Det er halveret", true: false },
            { name: "Det er steget med ca. 20 pct.", true: false },
            { name: "Det er mere end fordoblet", true: true },
        ]
    },
    {
        text: "Hvad er der sket med Danmarks pesticidbelastning (PBI) i perioden 2011-2024?",
        explanation: "I 2025 steg den dog igen, til 2,29 mod 1,72 i 2024.",
        options: [
            { name: "Den er faldet med 43 pct.", true: true },
            { name: "Den er steget med 43 pct.", true: false },
            { name: "Den er stort set uændret", true: false },
        ]
    },
    {
        text: "Hvor stort ville det globale udbyttetab for kartofler potentielt være uden plantebeskyttelse?",
        explanation: "",
        options: [
            { name: "20 pct.", true: false },
            { name: "34 pct.", true: false },
            { name: "75 pct.", true: true },
        ]
    },
    {
        text: "Hvad kaldes det, når flere pesticider i maden kan påvirke hinandens virkning, så den samlede effekt bliver anderledes end hvert stof for sig?",
        explanation: "",
        options: [
            { name: "Dobbelt-op-effekten", true: false },
            { name: "Cocktaileffekten", true: true },
            { name: "Syrefælden", true: false },
        ]
    },
    {
        text: "Der blev fundet pesticidrester i 86 pct. af prøverne af konventionel frugt. Hvor mange af alle stikprøverne lå under maksimalgrænseværdierne?",
        explanation: "Rester i maden er altså ikke det samme som en sundhedsrisiko.",
        options: [
            { name: "78 pct.", true: false },
            { name: "89 pct.", true: false },
            { name: "98 pct.", true: true },
        ]
    },
    {
        text: "Der blev fundet pesticidrester i 70 pct. af prøverne af grøntsager fra andre EU-lande. Hvor mange pct. af de danske grøntsager havde rester?",
        explanation: "",
        options: [
            { name: "11 pct.", true: false },
            { name: "21 pct.", true: true },
            { name: "51 pct.", true: false },
        ]
    },
    {
        text: "Hvilke fire grundpiller har ifølge teksten drevet landbrugets industrielle revolution?",
        explanation: "",
        options: [
            { name: "Genetik, gødning, pesticider og mekanisering", true: true },
            { name: "Gødning, vanding, pesticider og droner", true: false },
            { name: "Genetik, økologi, mekanisering og kunstig intelligens", true: false },
        ]
    },
    {
        text: "Hvor ellers end i landbruget kan man finde pesticider (biocider)?",
        explanation: "Derfor er det ofte svært at spore et fund i vandet tilbage til kilden.",
        options: [
            { name: "I fx maling, træbeskyttelse og lus- og loppemidler", true: true },
            { name: "Kun i landbrugsjord", true: false },
            { name: "Kun i frugt og grønt", true: false },
        ]
    },
];


function showScreen(screen) {
    [startScreen, quizScreen, endScreen].forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
    // Restart the entrance animation
    screen.classList.remove('enter');
    void screen.offsetWidth;
    screen.classList.add('enter');
}

function updateHeader() {
    progressLabel.textContent = `Spørgsmål ${currentQuestion + 1} af ${questions.length}`;
    scoreLabel.textContent = `${points} rigtige`;
    progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

function renderQuestion() {
    if (currentQuestion >= questions.length) {
        showEndScreen();
        return;
    }

    answered = false;
    updateHeader();

    const q = questions[currentQuestion];
    questionArea.innerHTML = "";

    const card = document.createElement('div');
    card.className = "question-card enter";

    const title = document.createElement('h2');
    title.textContent = q.text;
    card.appendChild(title);

    const list = document.createElement('div');
    list.className = "options";

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.type = "button";
        btn.className = "option";
        btn.style.setProperty('--i', index);
        btn.innerHTML = `
            <span class="letter">${LETTERS[index]}</span>
            <span class="option-text">${option.name}</span>
            <span class="mark" aria-hidden="true"></span>
        `;
        btn.addEventListener('click', () => selectOption(option, btn, list));
        list.appendChild(btn);
    });

    card.appendChild(list);
    questionArea.appendChild(card);
}

function selectOption(option, chosenBtn, list) {
    if (answered) return;
    answered = true;

    const q = questions[currentQuestion];
    const correct = option.true;
    results.push(correct);

    // Mark every option: chosen one green/red, correct one always revealed, the rest faded
    const buttons = [...list.querySelectorAll('.option')];
    q.options.forEach((opt, i) => {
        const btn = buttons[i];
        btn.disabled = true;
        if (opt.true) {
            btn.classList.add(btn === chosenBtn ? 'correct' : 'reveal');
            btn.querySelector('.mark').textContent = "✓";
        } else if (btn === chosenBtn) {
            btn.classList.add('wrong');
            btn.querySelector('.mark').textContent = "✗";
        } else {
            btn.classList.add('faded');
        }
    });

    if (correct) {
        points++;
        scoreLabel.textContent = `${points} rigtige`;
        scoreLabel.classList.remove('bump');
        void scoreLabel.offsetWidth;
        scoreLabel.classList.add('bump');
    }
    progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    renderFeedback(correct, q);
}

function renderFeedback(correct, q) {
    const correctOption = q.options.find(opt => opt.true);
    const lastQuestion = currentQuestion === questions.length - 1;

    const headline = correct
        ? CORRECT_HEADLINES[currentQuestion % CORRECT_HEADLINES.length]
        : "Ikke helt.";

    const answerLine = correct
        ? ""
        : `<p>Det rigtige svar er <strong>${correctOption.name}</strong>${correctOption.name.endsWith('.') ? '' : '.'}</p>`;

    const feedback = document.createElement('div');
    feedback.className = `feedback ${correct ? 'is-correct' : 'is-wrong'}`;
    feedback.innerHTML = `
        <p class="feedback-headline">${headline}</p>
        ${answerLine}
        ${q.explanation ? `<p>${q.explanation}</p>` : ""}
        <button id="next-btn" type="button">${lastQuestion ? "Se dit resultat" : "Næste spørgsmål →"}</button>
    `;

    questionArea.querySelector('.question-card').appendChild(feedback);

    const nextBtn = document.getElementById('next-btn');
    nextBtn.addEventListener('click', () => {
        currentQuestion++;
        renderQuestion();
    });
    // preventScroll so the article page around the embed doesn't jump
    nextBtn.focus({ preventScroll: true });
}

function showEndScreen() {
    showScreen(endScreen);

    const total = questions.length;
    totalQuestionsSpan.textContent = total;
    scoreComment.textContent = getComment(points, total);

    // Ring: start empty, then animate to the score
    ringFill.style.strokeDasharray = RING_CIRCUMFERENCE;
    ringFill.style.transition = 'none';
    ringFill.style.strokeDashoffset = RING_CIRCUMFERENCE;
    void ringFill.getBoundingClientRect();
    ringFill.style.transition = '';
    requestAnimationFrame(() => {
        ringFill.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - points / total);
    });
    endScreen.classList.toggle('perfect', points === total);

    countUp(finalScore, points, 1100);

    // One dot per question, green or red
    resultDots.innerHTML = "";
    results.forEach((r, i) => {
        const dot = document.createElement('span');
        dot.className = `result-dot ${r ? 'is-correct' : 'is-wrong'}`;
        dot.style.setProperty('--i', i);
        dot.title = `Spørgsmål ${i + 1}: ${r ? 'rigtigt' : 'forkert'}`;
        resultDots.appendChild(dot);
    });
}

function countUp(el, target, duration) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || target === 0) {
        el.textContent = target;
        return;
    }
    const start = performance.now();
    function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target);
        if (t < 1) requestAnimationFrame(step);
    }
    el.textContent = 0;
    requestAnimationFrame(step);
}

function getComment(score, total) {
    if (score === total) return "Fuld plade! Du har læst artiklen grundigt.";
    if (score >= total * 0.7) return "Flot! Du har fået det meste med fra artiklen.";
    if (score >= total * 0.4) return "Godt forsøg. Der er et par pointer i artiklen, der er værd at læse igen.";
    return "Der er mere at hente i artiklen. Kig den igennem, og prøv igen.";
}

function startQuiz() {
    points = 0;
    currentQuestion = 0;
    results = [];
    showScreen(quizScreen);
    renderQuestion();
}

restartBtn.addEventListener('click', startQuiz);
startButton.addEventListener('click', startQuiz);

// Initialize
showScreen(startScreen);

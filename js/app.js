// Vocabulary Learning App
class VocabApp {
    constructor() {
        this.allWords = wordsData;
        this.currentQuizWords = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.wrongWords = [];
        this.totalUnitsCompleted = 0;

        this.initializeApp();
    }

    initializeApp() {
        this.loadProgress();
        this.renderUnitGrid();
        this.attachEventListeners();
        this.updateStats();
    }

    // Local Storage Management
    loadProgress() {
        const saved = localStorage.getItem('vocabProgress');
        if (saved) {
            const data = JSON.parse(saved);
            this.totalUnitsCompleted = data.unitsCompleted || 0;
        }
    }

    saveProgress() {
        const data = {
            unitsCompleted: this.totalUnitsCompleted,
            lastStudied: new Date().toISOString()
        };
        localStorage.setItem('vocabProgress', JSON.stringify(data));
    }

    // UI Rendering
    renderUnitGrid() {
        const grid = document.getElementById('unitGrid');
        const totalUnits = 16;

        grid.innerHTML = '';
        for (let i = 1; i <= totalUnits; i++) {
            const unitBtn = document.createElement('button');
            unitBtn.className = 'unit-btn';
            unitBtn.textContent = `Unit ${i}`;
            unitBtn.dataset.unit = i;
            unitBtn.addEventListener('click', () => this.startUnitQuiz(i));
            grid.appendChild(unitBtn);
        }
    }

    updateStats() {
        document.getElementById('unitProgress').textContent = `${this.totalUnitsCompleted}/16`;
        document.getElementById('todayScore').textContent = `${this.score}/${this.currentQuizWords.length || 10}`;

        const accuracy = this.currentQuizWords.length > 0
            ? Math.round((this.score / this.currentQuizWords.length) * 100)
            : 0;
        document.getElementById('accuracy').textContent = `${accuracy}%`;

        const progress = (this.currentQuestionIndex / (this.currentQuizWords.length || 10)) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
    }

    // Quiz Logic
    startUnitQuiz(unitNumber) {
        const unitWords = this.allWords.filter(w => w.unit === unitNumber);
        this.currentQuizWords = this.shuffleArray(unitWords).slice(0, 10);
        this.startQuiz(unitNumber);
    }

    startRandomQuiz() {
        const shuffled = this.shuffleArray([...this.allWords]);
        this.currentQuizWords = shuffled.slice(0, 10);
        this.startQuiz('Random');
    }

    startQuiz(unitLabel) {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.wrongWords = [];

        document.getElementById('currentUnit').textContent = `Unit ${unitLabel}`;
        this.showScreen('quizScreen');
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestionIndex >= this.currentQuizWords.length) {
            this.showResults();
            return;
        }

        const currentWord = this.currentQuizWords[this.currentQuestionIndex];
        document.getElementById('wordDisplay').textContent = currentWord.word;
        document.getElementById('quizCounter').textContent =
            `${this.currentQuestionIndex + 1}/${this.currentQuizWords.length}`;

        // Generate options
        const options = this.generateOptions(currentWord);
        this.renderOptions(options, currentWord.definition);

        this.updateStats();
    }

    generateOptions(correctWord) {
        const options = [correctWord.definition];
        const otherWords = this.allWords.filter(w => w.word !== correctWord.word);

        while (options.length < 4) {
            const randomWord = otherWords[Math.floor(Math.random() * otherWords.length)];
            if (!options.includes(randomWord.definition)) {
                options.push(randomWord.definition);
            }
        }

        return this.shuffleArray(options);
    }

    renderOptions(options, correctAnswer) {
        const grid = document.getElementById('optionsGrid');
        grid.innerHTML = '';

        options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => this.checkAnswer(option, correctAnswer, btn));
            grid.appendChild(btn);
        });
    }

    checkAnswer(selected, correct, button) {
        const allButtons = document.querySelectorAll('.option-btn');
        allButtons.forEach(btn => btn.disabled = true);

        if (selected === correct) {
            button.classList.add('correct');
            this.score++;
            setTimeout(() => this.nextQuestion(), 800);
        } else {
            button.classList.add('wrong');
            this.wrongWords.push(this.currentQuizWords[this.currentQuestionIndex]);

            // Highlight correct answer
            allButtons.forEach(btn => {
                if (btn.textContent === correct) {
                    btn.classList.add('correct');
                }
            });

            setTimeout(() => this.nextQuestion(), 1500);
        }
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        this.showQuestion();
    }

    skipQuestion() {
        this.wrongWords.push(this.currentQuizWords[this.currentQuestionIndex]);
        this.nextQuestion();
    }

    // Results
    showResults() {
        const percentage = Math.round((this.score / this.currentQuizWords.length) * 100);

        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('resultMessage').textContent = `正确率: ${percentage}%`;

        // Update result display based on score
        if (percentage >= 90) {
            document.getElementById('resultIcon').textContent = '🎉';
            document.getElementById('resultTitle').textContent = '太棒了！';
        } else if (percentage >= 70) {
            document.getElementById('resultIcon').textContent = '👍';
            document.getElementById('resultTitle').textContent = '做得不错！';
        } else if (percentage >= 50) {
            document.getElementById('resultIcon').textContent = '💪';
            document.getElementById('resultTitle').textContent = '继续努力！';
        } else {
            document.getElementById('resultIcon').textContent = '📖';
            document.getElementById('resultTitle').textContent = '多多练习！';
        }

        // Show wrong words
        if (this.wrongWords.length > 0) {
            this.renderWrongWords();
            document.getElementById('reviewBtn').style.display = 'block';
        } else {
            document.getElementById('reviewBtn').style.display = 'none';
            this.totalUnitsCompleted++;
            this.saveProgress();
        }

        this.showScreen('resultScreen');
        this.updateStats();
    }

    renderWrongWords() {
        const container = document.getElementById('wrongWords');
        container.innerHTML = '<h3>错题回顾</h3>';

        const list = document.createElement('div');
        list.className = 'wrong-words-list';

        this.wrongWords.forEach(word => {
            const item = document.createElement('div');
            item.className = 'wrong-word-item';
            item.innerHTML = `
                <strong>${word.word}</strong>
                <p>${word.definition}</p>
            `;
            list.appendChild(item);
        });

        container.appendChild(list);
    }

    showReview() {
        const container = document.getElementById('reviewList');
        container.innerHTML = '';

        this.wrongWords.forEach((word, index) => {
            const item = document.createElement('div');
            item.className = 'review-item';
            item.innerHTML = `
                <div class="review-number">${index + 1}</div>
                <div class="review-content">
                    <h3>${word.word}</h3>
                    <p class="review-definition">${word.definition}</p>
                    <span class="review-unit">Unit ${word.unit}</span>
                </div>
            `;
            container.appendChild(item);
        });

        this.showScreen('reviewScreen');
    }

    // UI Navigation
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });
        document.getElementById(screenId).classList.remove('hidden');
    }

    restart() {
        this.showScreen('startScreen');
        this.updateStats();
    }

    // Utility
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // Event Listeners
    attachEventListeners() {
        document.getElementById('randomStartBtn').addEventListener('click',
            () => this.startRandomQuiz());

        document.getElementById('skipBtn').addEventListener('click',
            () => this.skipQuestion());

        document.getElementById('reviewBtn').addEventListener('click',
            () => this.showReview());

        document.getElementById('restartBtn').addEventListener('click',
            () => this.restart());

        document.getElementById('closeReviewBtn').addEventListener('click',
            () => this.showScreen('resultScreen'));
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VocabApp();
});

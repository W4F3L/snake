document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const grajBtn = document.getElementById('graj');
    const plansza = document.getElementById('plansza');
    const scoreEl = document.getElementById('score');
    const settingsPanel = document.getElementById('settings-panel');
    const grafika = document.getElementById('grafika');
    const settingsIcon = document.getElementById('settings-icon');
    const saveSettingsBtn = document.getElementById('save-settings');
    const cancelSettingsBtn = document.getElementById('cancel-settings');
    const resetujBtn = document.getElementById('resetuj');
    const wyzwanieBtn = document.getElementById('wyzwanie');

    let currentSnake = [];
    let currentApple = null;

    const defaults = {
        size: 'normal',
        difficulty: 'normal',
        sfx: false,
        snake_color: '#00FFFF',
        background_color: '#146305'
    };

    const sizes = { small: 8, normal: 12, big: 16 };

    grajBtn.addEventListener('click', () => {
        createBoard(getSettings());
        modal.classList.add('hidden');
        setTimeout(() => (modal.style.display = 'none'), 300);
    });

    document.addEventListener('keydown', e => e.key === 'Escape' && modal.classList.add('hidden'));

    settingsIcon.addEventListener('click', () => {
        grafika.style.display = 'none';
        settingsPanel.classList.remove('hidden');
        wyzwanieBtn.style.display = 'none';
        resetujBtn.style.display = 'flex';
        loadSettings();
    });

    saveSettingsBtn.addEventListener('click', () => {
        localStorage.setItem('snakeSettings', JSON.stringify(getSettings()));
        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');
    });

    cancelSettingsBtn.addEventListener('click', () => {
        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');
        loadSettings();
    });

    resetujBtn.addEventListener('click', () => {
        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');
        wyzwanieBtn.style.display = 'flex';
        resetujBtn.style.display = 'none';
        localStorage.setItem('snakeSettings', JSON.stringify(defaults));
        loadSettings();
    });

    function loadSettings() {
        const saved = JSON.parse(localStorage.getItem('snakeSettings') || 'null') || defaults;
        document.querySelector(`input[name="size"][value="${saved.size}"]`).checked = true;
        document.querySelector(`input[name="difficulty"][value="${saved.difficulty}"]`).checked = true;
        document.getElementById('sfx-toggle').checked = saved.sfx;
        document.getElementById('snake-color').value = saved.snake_color;
        document.getElementById('background-color').value = saved.background_color;
    }

    function getSettings() {
        const saved = JSON.parse(localStorage.getItem('snakeSettings') || 'null') || {};
        const sizeInput = document.querySelector("input[name='size']:checked");
        const diffInput = document.querySelector("input[name='difficulty']:checked");

        return {
            size: sizeInput?.value || saved.size || defaults.size,
            difficulty: diffInput?.value || saved.difficulty || defaults.difficulty,
            sfx: document.getElementById('sfx-toggle').checked,
            snake_color: document.getElementById('snake-color').value || saved.snake_color || defaults.snake_color,
            background_color: document.getElementById('background-color').value || saved.background_color || defaults.background_color
        };
    }

    function getCell(row, col) {
        return plansza.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    }

    function createBoard(settings) {
        const rows = sizes[settings.size] || sizes.normal;
        const cols = rows;
        plansza.innerHTML = '';
        plansza.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        plansza.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
        plansza.style.backgroundColor = settings.background_color;
        plansza.dataset.difficulty = settings.difficulty;
        plansza.dataset.sfx = settings.sfx;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                plansza.appendChild(cell);
            }
        }

        const mid = Math.floor(rows / 2);
        currentSnake = [{ row: mid, col: mid - 1 }, { row: mid, col: mid }, { row: mid, col: mid + 1 }];
        renderSnake(settings.snake_color);
        currentApple = { row: Math.min(rows - 2, mid + 2), col: Math.min(cols - 2, mid + 2) };
        renderApple();
        scoreEl.textContent = '0';
    }

    function renderSnake(color) {
        plansza.querySelectorAll('.cell.snake').forEach(cell => {
            cell.classList.remove('snake', 'head');
            cell.style.backgroundColor = '';
            cell.innerHTML = '';
        });
        currentSnake.forEach((segment, index) => {
            const cell = getCell(segment.row, segment.col);
            if (!cell) return;
            cell.classList.add('snake');
            cell.style.backgroundColor = color;
            if (index === currentSnake.length - 1) cell.classList.add('head');
        });
    }

    function renderApple() {
        plansza.querySelectorAll('.cell.apple').forEach(cell => {
            cell.classList.remove('apple');
            cell.innerHTML = '';
        });
        const cell = getCell(currentApple.row, currentApple.col);
        if (cell) {
            cell.classList.add('apple');
            cell.innerHTML = '<img src="images/apple.png" alt="apple">';
        }
    }

    loadSettings();
});
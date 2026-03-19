document.addEventListener('DOMContentLoaded', function() {

    // Modal
    const modal = document.getElementById('modal');
    const grajBtn = document.getElementById('graj');

    grajBtn.addEventListener('click', function() {
        modal.classList.add('hidden');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.classList.add('hidden');
        }
    });

    // Ustawienia
    const grafika = document.getElementById('grafika');
    const settingsPanel = document.getElementById('settings-panel');
    const settingsIcon = document.getElementById('settings-icon');
    const saveSettingsBtn = document.getElementById('save-settings');
    const cancelSettingsBtn = document.getElementById('cancel-settings');
    const resetujBtn = document.getElementById('resetuj');
    const wyzwanieBtn = document.getElementById('wyzwanie');

    settingsIcon.addEventListener('click', function() {
        grafika.style.display = 'none';
        settingsPanel.classList.remove('hidden');
        wyzwanieBtn.style.display = "none";
        resetujBtn.style.display = "flex";
        loadSettings();
    });

    saveSettingsBtn.addEventListener('click', function() {
        const settings = {
            size: document.querySelector("input[name='size']:checked").value,
            difficulty: document.querySelector("input[name='difficulty']:checked").value,
            sfx: document.getElementById('sfx-toggle').checked,
            snake_color: document.getElementById("snake-color").value,
            background_color: document.getElementById("background-color").value,
        };

        localStorage.setItem('snakeSettings', JSON.stringify(settings));

        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');

        console.log('Zapisane:', settings);
    });

    cancelSettingsBtn.addEventListener('click', function() {
        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');
        loadSettings();
    });

    function loadSettings() {
        const saved = localStorage.getItem('snakeSettings');

        if (saved) {
            const settings = JSON.parse(saved);
            document.querySelector(`input[name="size"][value="${settings.size}"]`).checked = true;
            document.querySelector(`input[name="difficulty"][value="${settings.difficulty}"]`).checked = true;
            document.getElementById('sfx-toggle').checked = settings.sfx !== false;
            document.getElementById("snake-color").value = settings.snake_color || "#00FFFF";
            document.getElementById("background-color").value = settings.background_color || "#146305";
        }
    }

    function resetSettings() {
        const settings = {
            size: "normal",
            difficulty: "normal",
            sfx: false,
            snake_color: "#00FFFF",
            background_color: "#146305"
        };

        localStorage.setItem('snakeSettings', JSON.stringify(settings));

        loadSettings();
    }

    resetujBtn.addEventListener('click', () => {
        grafika.style.display = 'block';
        settingsPanel.classList.add('hidden');
        wyzwanieBtn.style.display = "flex";
        resetujBtn.style.display = "none";

        resetSettings();
    });

});
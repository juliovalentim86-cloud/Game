window.EJS_player = '#player';
window.EJS_core = 'nds'; 

window.EJS_gameUrl = 'https://archive.org';

window.EJS_pathtodata = 'https://emulatorjs.org';

window.EJS_buttons = {
    'default_value_up': 'ArrowUp',
    'default_value_down': 'ArrowDown',
    'default_value_left': 'ArrowLeft',
    'default_value_right': 'ArrowRight',
    'default_value_a': 'KeyX',
    'default_value_b': 'KeyZ',
    'default_value_x': 'KeyS',
    'default_value_y': 'KeyA',
    'default_value_l': 'KeyQ',
    'default_value_r': 'KeyW',
    'default_value_start': 'Enter',
    'default_value_select': 'ShiftLeft'
};

document.addEventListener("DOMContentLoaded", () => {
    const loadingScreen = document.getElementById("loading-screen");
    window.EJS_onGameStart = () => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => { loadingScreen.style.display = 'none'; }, 500);
    };
});

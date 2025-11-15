const colorBox = document.getElementById('colorBox');
const colorPicker = document.getElementById('colorPicker');
const colorList = document.getElementById('colorList');

let savedColors = [];

// Load saved colors from localStorage
function loadColors() {
    const stored = localStorage.getItem('savedColors');
    if (stored) {
        savedColors = JSON.parse(stored);
        renderColors();
    }
}

// Save colors to localStorage
function saveColors() {
    localStorage.setItem('savedColors', JSON.stringify(savedColors));
}

// Render saved colors
function renderColors() {
    colorList.innerHTML = '';
    savedColors.forEach((color, index) => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.style.backgroundColor = color;
        colorItem.setAttribute('data-color', color);
        colorItem.title = `Click to use ${color}`;
        
        colorItem.addEventListener('click', () => {
            colorPicker.value = color;
            updateColor(color);
        });
        
        colorList.appendChild(colorItem);
    });
}

// Update color box background
function updateColor(color) {
    colorBox.style.backgroundColor = color;
    
    // Add to saved colors if not already present
    if (!savedColors.includes(color)) {
        savedColors.push(color);
        saveColors();
        renderColors();
    }
}

// Color picker change event
colorPicker.addEventListener('change', (e) => {
    updateColor(e.target.value);
});

// Initialize with some default colors if empty
loadColors();
if (savedColors.length === 0) {
    savedColors = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#ee5a6f', '#ff9ff3'];
    saveColors();
    renderColors();
}
updateColor(colorPicker.value);

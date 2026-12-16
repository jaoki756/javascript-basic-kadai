'use strict';

{
    const text = document.getElementById('text');
    const eventBtn = document.getElementById('btn');
    eventBtn.addEventListener('click', () => {
        text.textContent = 'ボタンをクリックしました';
    });
}
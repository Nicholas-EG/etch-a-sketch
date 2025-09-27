'use strict';
const CONTAINER_WIDTH = 960;
const TOTAL_BORDER_WIDTH = 2;
const MAX_SIZE = 100;
const SIZE = 16;

function createGrid(size = SIZE) {
    const container = document.getElementById('container');
    container.replaceChildren();
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            const newDiv = document.createElement("div");
            // newDiv.textContent = `${size * i + j} `;
            newDiv.addEventListener('mouseover', () => {
                newDiv.classList.add('highlight');
            });
            newDiv.style.width = `${CONTAINER_WIDTH/size - TOTAL_BORDER_WIDTH}px`;
            newDiv.style.height = newDiv.style.width;
            container.appendChild(newDiv);
        }
    }
}

const btn = document.querySelector('button');
btn.addEventListener('click', () => {
    let response = Number(prompt('How many squares per side do you want?'));
    if (!isNaN(response) && response <= MAX_SIZE) createGrid(response);
})

createGrid(SIZE);
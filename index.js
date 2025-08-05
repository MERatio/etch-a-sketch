'use strict';

let gridSize = 16;
const domChangeGridSizeBtn = document.querySelector('#changeGridSizeBtn');
const domGridContainer = document.querySelector('#gridContainer');

function handleCellHover(e) {
  e.currentTarget.style.backgroundColor = '#7f8c8d';
}

function generateGrid(gridSize) {
  const domGrid = document.createElement('div');
  domGrid.classList.add('grid');
  domGrid.setAttribute('id', 'grid');

  for (let i = 0; i < gridSize; i++) {
    const domRow = document.createElement('div');
    domRow.classList.add('row');
    for (let j = 0; j < gridSize; j++) {
      const domCell = document.createElement('div');
      domCell.classList.add('cell');
      domCell.addEventListener('mouseenter', handleCellHover);
      domRow.appendChild(domCell);
    }
    domGrid.appendChild(domRow);
  }

  return domGrid;
}

function displayGrid(domGrid) {
  domGridContainer.appendChild(domGrid);
}

function removeGrid() {
  const domGrid = document.querySelector('#grid');
  const domCells = domGrid.querySelectorAll('div.cell');
  for (const domCell of domCells) {
    domCell.removeEventListener('mouseenter', handleCellHover);
  }
  domGridContainer.innerHTML = '';
}

const domGrid = generateGrid(gridSize);
displayGrid(domGrid);

domChangeGridSizeBtn.addEventListener('click', () => {
  const promptAnswer = prompt(
    'Input a number of squares per side for the new grid (1-100).',
    gridSize
  );

  if (promptAnswer === null) {
    return;
  }

  const newGridSize = Number(promptAnswer);
  if (!Number.isInteger(newGridSize) || newGridSize < 1 || newGridSize > 100) {
    alert('Error. Please input a number between 1 and 100 inclusive.');
  } else {
    gridSize = newGridSize;
    const domGrid = generateGrid(gridSize);
    removeGrid();
    displayGrid(domGrid);
  }
});

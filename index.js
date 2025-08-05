'use strict';

const gridSize = 16;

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
      domCell.addEventListener('mouseenter', () => {
        domCell.style.backgroundColor = '#7f8c8d';
      });
      domRow.appendChild(domCell);
    }
    domGrid.appendChild(domRow);
  }

  return domGrid;
}

function displayGrid(domGrid) {
  const domGridContainer = document.querySelector('#gridContainer');
  domGridContainer.appendChild(domGrid);
}

const domGrid = generateGrid(gridSize);
displayGrid(domGrid);

let row = 10;
let col = 10; 
let pad = 5; 
let sWidth, sHeight;   

function setup() {
  createCanvas(888, 888); 
  sWidth = (width / col) - (pad + (pad / col));
  sHeight = (height / row) - (pad + (pad / row));
  rectMode(CENTER); 
  noStroke();
}

function draw() {
  background(200); 
  for (let i = 0; i < row; i++) {
    for (let ii = 0; ii < col; ii++) {
      let x = pad + (ii * sWidth) + (pad * ii) + (sWidth / 2);
      let y = pad + (i * sHeight) + (pad * i) + (sHeight / 2);
      ellipse(x, y, sWidth, sHeight); 
    }
  }
}
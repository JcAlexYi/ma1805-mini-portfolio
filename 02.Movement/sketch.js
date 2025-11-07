function setup() {
  createCanvas(500, 500);
  background(0);
}

function draw() {
  let x = random(0, width);
  let y = random(0, height);
  let d = random(10, 80);
  
  let shape = random(['circle', 'square', 'triangle']);
    if(shape == 'circle') {
    ellipse(x, y, d, d);
  } else if(shape == 'square') {
    rect(x, y, d, d);
  } else if(shape == 'triangle') {
    triangle(x, y, x + d, y, x + d/2, y - d);
  }

  let colorX = map(x, 0, width, 0, 255);
  let colorY = map(y, 0, height, 0, 255);
  
  noStroke();
  fill(colorX, colorY, 150);
}
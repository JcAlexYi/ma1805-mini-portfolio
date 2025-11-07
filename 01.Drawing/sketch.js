function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(200);
  let w = [165, 122.1, 102.3, 84.15, 66, 49.5, 32.01, 16.5];
  let h = [200, 148, 124, 102, 80, 60, 38.8, 20];
  for(let i = 0; i < 8; i++) {
    if(i % 2 == 0) {
      fill(0); 
    } else {
      fill(255); 
    }
    ellipse(200, 200, w[i], h[i]);
  }
  fill(0);
  rect(120, 196.5, 150, 7);
}
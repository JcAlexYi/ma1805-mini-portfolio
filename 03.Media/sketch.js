let capture;

function setup() {
  createCanvas(666, 666);
  capture = createCapture(VIDEO);
  capture.size(666, 666);
  capture.hide();
}

function draw() {
  background(66);
  image(capture, 0, 0, 666, 666);
  if(mouseX < 166.5) {
    filter(INVERT);
  } else if(mouseX < 333) {
    filter(GRAY);
  } else if(mouseX < 499.5) {
    filter(POSTERIZE);
  } else {
    filter(BLUR);
  }

    fill(0);
  textSize(22);
  text("MOVE THE MOUSE HORIZONTALLY TO CHANGE THE FILTER", 18, 40);
} 
// Cat Platformer, not official name
// Amrita Chakraborty and Hawraa Al Ibrahim
// Dec 2nd, 2026
//



let p = {
  x: 100,
  y: 100,
  vx: 0,
  vy: 0,
  w: 30,
  h: 50,
  onGround: false,
  draw: function(){
  rect(this.x, this.y, this.w, this.h)
  },
  update: function(){
    if (!p.onGround){
      this.vy += 3; // gravity
      this.y = this.vy;
      if ((keyIsDown('ArrowUp') === true) || (keyIsDown('w') === true)) {
        this.vy -=0.9;
      }
      if ((keyIsDown('ArrowDown') === true) || (keyIsDown('s') === true)) {
        this.vy +=0.9;
      }
      if ((keyIsDown('ArrowRight') === true) || (keyIsDown('d') === true)) {
        this.vx +=0.9;
      }
      if ((keyIsDown('ArrowLeft') === true) || (keyIsDown('a') === true)) {
        this.vx -=0.9;
      }
    }
  }
}



async function setup() {
  createCanvas(600, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  r1 = new rectangle(10, 350, 500, 20)
}

function draw() {
  background(220);
  p.update();

  if (rectColliding(p, r1)){
    p.vy = 0;
    p.onGround = true;
  }

  
  p.draw();
  r1.draw();
}

function rectColliding(rect1, rect2){
  if (
    rect1.x < rect2.x + rect2.w &&
    rect2.x < rect1.x + rect1.w &&
    rect1.y < rect2.y + rect2.h &&
    rect2.y < rect1.y + rect1.h 
  ){
    // collision detected
    return true;
  }
  
  else{
    //no collision
    return false
  }
  
}

function rectangle( x, y, w, h){
  this.x = x;
  this.y = y;
  this.w = w;
  this.h = h;

  this.draw = function(){
    rect(this.x, this.y, this.w, this.h)
  }
}
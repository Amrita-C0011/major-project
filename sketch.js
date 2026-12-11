// Cat Platformer, not official name
// Amrita Chakraborty and Hawraa Al Ibrahim
// Dec 2nd, 2026
//
// resources:
// https://www.youtube.com/watch?v=TwWZwS8iBrw - the video for platformer basics
// https://www.youtube.com/watch?v=urR596FsU68&list=PLRqwX-V7Uu6akvoNKE4GAxf6ZeBYoJ4uh - matter js 
// https://www.youtube.com/watch?v=cLXNxn5N-2Y - p5js X matterJS tutorial
// https://brm.io/matter-js/docs/ - matterJS references 



//creating a canvas and rendering it and engine for starter
const {Engine, Body, Bodies, Composite, Render, Runner} = Matter;

let engine, render, runner, box, ground;

function setup () {
  noCanvas();
  engine  = Engine.create();
  render = Render.create({
    element: document.body,
    engine: engine,
    options: {
      width: 400,
      height: 400
    }
  });

  // create characters
  fill("white");
  box = Bodies.rectangle(render.options.width / 2, render.options.height /2, 50, 50);
  ground = Bodies.rectangle ( 200, 300 , 400, 10, {isStatic : true} ); // isStatic{} keeps the engine from applying to it
  Composite.add (engine.world, [box,ground]);
  Render.run (render); 

  //getting the character to move using runner (adds the physics by continuously updation the the matter.engine)
  runner = Runner.create();
  Runner.run(runner, engine);

}


















































// let p = {
//   x: 100,
//   y: 100,
//   vx: 0,
//   vy: 0,
//   w: 30,
//   h: 50,
//   onGround: false,
//   draw: function(){
//     rect(this.x, this.y, this.w, this.h);
//   },
//   update: function(){
//     if (!p.onGround){
//       this.vy += 0.1; //gravity
//       this.y += this.vy;
//       if (keyIsDown(UP_ARROW) === true) {
//         p.jump = true;
//         p.onGround = false;
//         p.vy = -5;
//       }
//     }
//     if (keyIsDown(RIGHT_ARROW) === true) {
      
//       this.vx +=0.9;
      
//     }
//     if (keyIsDown(LEFT_ARROW) === true) {
      
//       this.vx -=0.9;
      
//     }
    
//     this.x += this.vx;
//     this.x *= 0.9;
    
//   }
// };



// async function setup() {
//   createCanvas(windowWidth, windowHeight);

//   r1 = new rectangle(10, 350, 500, 20);
// }

// function draw() {
//   background(220);
//   p.update();

//   if (rectColliding(p, r1)){
//     p.vy = 0;
//     p.onGround = true;
//   }

  
//   p.draw();
//   r1.draw();
// }

// function rectColliding(rect1, rect2){
//   if (
//     rect1.x < rect2.x + rect2.w &&
//     rect2.x < rect1.x + rect1.w &&
//     rect1.y < rect2.y + rect2.h &&
//     rect2.y < rect1.y + rect1.h 
//   ){
//     // collision detected
//     return true;
//   }
  
//   else{
//     //no collision
//     return false;
//   }
  
// }

// function rectangle( x, y, w, h){
//   this.x = x;
//   this.y = y;
//   this.w = w;
//   this.h = h;

//   this.draw = function(){
//     rect(this.x, this.y, this.w, this.h);
//   };
// }

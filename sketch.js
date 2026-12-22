// Cat Platformer, not official name
// Amrita Chakraborty and Hawraa Al Ibrahim
// Dec 2nd, 2026
//
// resources:
// https://www.youtube.com/watch?v=TwWZwS8iBrw - the video for platformer basics
// https://www.youtube.com/watch?v=urR596FsU68&list=PLRqwX-V7Uu6akvoNKE4GAxf6ZeBYoJ4uh - matter js 
// https://www.youtube.com/watch?v=cLXNxn5N-2Y - p5js X matterJS tutorial
// https://brm.io/matter-js/docs/ - matterJS references 
// https://www.youtube.com/watcMg7ibYWhjPIh?v= - parallax scrollig tutorial



const CANVAS = document.getElementById('canvas1');
const CTX = CANVAS.getContext('2d');
const CANVAS_WIDTH = CANVAS.width = 800;
const CANVAS_HEIGHT = CANVAS.height = 700;
let gameSpeed = 2;

const backgroundLayer1 = new Image();
backgroundLayer1.src = '1.png';
const backgroundLayer2 = new Image();
backgroundLayer2.src = '2.png';
const backgroundLayer3 = new Image();
backgroundLayer3.src = '3.png';
const backgroundLayer4 = new Image();
backgroundLayer4.src = '4.png';
const backgroundLayer5 = new Image();
backgroundLayer5.src = '5.png';

// async function setup () {
//   let x = await loadImage ("Tile_01,png");
//   image (x , 300,300);
// }


class Cat {
  constructor(name){
    this.catName = name;
    this.catX = x;
    this.catY = y;
    // this.catHeight = ;
    // this.catWidth = ;

  }
  
  display(){
  
  }

  attack(){

  }

  move(){
  
  }

  isDead(){

  }

  lives(){

  }
}


class Ground{
  constructor(){
  
  }

  display(){

  }


}

class Coin{
  constructor(x, y){
    this.coinX = x;
    this.coinY = y;
    // this.coinHeight = ;
    // this.coinWidth = ;
  }

  display(){

  }

  collected(){

  }
}

class Enemies{
  constructor(){

  }

  display(){

  }

  attack(){

  }

  isDead(){

  }
}

class Obstacles{
  consturctor(){
   
  }

  crossed (){ // when the obstacle is crossed it moves out of the screen 

  }
}

class Background{
  constructor(){
  
  }

  display(){

  }

  scroll(){

  }
}

let x = 0;
let x2 = backgroundLayer2.width;

function animate(){
  CTX.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  CTX.drawImage(backgroundLayer2, x, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  CTX.drawImage(backgroundLayer2, x2, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  if (x < -backgroundLayer2.width){
    x = backgroundLayer2.width + x2 - gameSpeed;
  }
  else {
    x -= gameSpeed;
  }
  if (x2 < -backgroundLayer2.width){
    x2 = backgroundLayer2.width + x - gameSpeed;
  }
  else {
    x2 -= gameSpeed;
  }
  requestAnimationFrame(animate);
}
animate();

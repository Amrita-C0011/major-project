// Cat Platformer, not official name
// Amrita Chakraborty and Hawraa Al Ibrahim
// Dec 2nd, 2026
//
// resources:
// https://www.youtube.com/watch?v=TwWZwS8iBrw - the video for platformer basics
// https://www.youtube.com/watch?v=urR596FsU68&list=PLRqwX-V7Uu6akvoNKE4GAxf6ZeBYoJ4uh - matter js 
// https://www.youtube.com/watch?v=cLXNxn5N-2Y - p5js X matterJS tutorial
// https://brm.io/matter-js/docs/ - matterJS references 
// https://www.youtube.com/watcMg7ibYWhjPIh?v= - parallax scrolling tutorial

let player, playing, groundSensor;
let playerImg, bgImg, floorTile1, floorTile2, floorTile3, startScreen, coinImg;
let tileSize = 16;
let tileMap;
let jump = 20;

function preload(){
  player = new Cat(100, 100, 50, 50);
  //playerImg = loadImage("");
  player.spriteSheet = playerImg;
  player.rotationLock = true;
  player.friction = 0;
  player.addAnis({
    stand:{row:0, frames:1},
    run:{row:0, frames:4},
  });
  player.ani = 'stand';

  //load the rest of the images
  floorTile1 = loadImage("background assets/Tile_1.png"); 
  floorTile2 = loadImage("background assets/Tile_2.png"); 
  floorTile3 = loadImage("background assets/Tile_3.png"); 
  coinImg = loadImage("background assets/Coin.png");

  // creating the coins

  coin = new Group();
  coin.width = 32;
  coin.height = 32;
  coin.spriteSheet = coinImg;
  coin.addAnis({
    spin:{row:0, frames:9}
  });
  coin.tile = 'o';
  coin.collider = 'static';
  coin.rotationLock = true;
}

function setup () {
   createCanvas(160, 160, 'pixelated x4');
   playing = false;
   world.autoStep = false;
   world.gravity.y = 12;
   player.scale = 0.4;
   player.width = 8;
   //remove coins
   player.overlapping(coin,(p,c)=>{
     c.remove();
   });

   groundSensor = new Cat(player.x, player.y + player.height/2, player.width/2, 1);
   groundSenser.visible = false;
   groundSensor.mass = 0.1;
   let joint = new GlueJoint(player,groundSensor);
   joint.visible = false;

   walkable = new Group();
   walkable.layer = 1;

   f1 = new walkable.Group();
   f1.width = tileSize;
   f1.height = tileSize;
   f1.tile = 'a';
   f1.collider = 'static';
   f1.image = floorTile1;

   f2 = new walkable.Group();
   f2.width = tileSize;
   f2.height = tileSize;
   f2.tile = 'b';
   f2.collider = 'static';
   f2.image = floorTile2;

   f3 = new walkable.Group();
   f3.width = tileSize;
   f3.height = tileSize;
   f3.tile = 'c';
   f3.collider = 'static';
   f3.image = floorTile3;

  coin.width = 16;
  coin.height = 16;
  coin.scale = 0.5;


   tileMap = new Tiles(
    [
      '..........',
      '..........',
      '..........',
      '.......oo.',
      'abc...abc.',
   ],
    tileSize,
    tileSize,
    tileSize-1,
    tileSize-1,
  )
  playing = true;
 }

function draw () {
  clear();
  if (playing){
    world.step();
    camera.x = player.x + 52;
    camera.y = player.y;
    player.visible = true;
    walkable.visible = true;
    coin.visible = true;
    movement()
  }
  else {
    // need startscreen image
    background(startScreen);
    player.visible = false;
    walkable.visible = false;
    coins.visible = false;
    if(kb.presses('space')){
      playing = true;
    }
  }
}

function movement(){
  if(kb.pressing('a')){
    player.vel.x = -1;
    player.ani = 'run';
    player.mirror.x = true;
  }
  else if(kb.pressing('d')){
    player.vel.x = 1;
    player.ani = 'run';
    player.mirror.x = false;
  }
  else{
    player.vel.x = 0;
    player.ani = 'stand';
  }
  if(kb.pressing('space') && groundSensor.overlapping(walkable)){
    player.vel.y = jump;
  }
  if(player.y > 400){
    player.speed = 0;
    player.x = 48;
    player.y = 50;
  }
  
}

class Cat {
  constructor( x, y, height, width){
    
    this.catX = x;
    this.catY = y;
    this.catHeight = height;
    this.catWidth = width;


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



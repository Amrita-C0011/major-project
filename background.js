const CANVAS = document.getElementById('canvas1');
const CTX = CANVAS.getContext('2d');
const CANVAS_WIDTH = CANVAS.width = 800;
const CANVAS_HEIGHT = CANVAS.height = 700;
let gameSpeed =3;

const backgroundLayer1 = new Image();
backgroundLayer1.src = 'Background.png';
// const backgroundLayer2 = new Image();
// backgroundLayer2.src = 'Tile_28.png';
// const backgroundLayer3 = new Image();
// backgroundLayer3.src = '3.png';
// const backgroundLayer4 = new Image();
// backgroundLayer4.src = '4.png';
// const backgroundLayer5 = new Image();
// backgroundLayer5.src = '5.png';


// window.addEventListener('load', function(){
//     const slider = document.getElementById("slider");
//     slider.value = gameSpeed;
//     const showGameSpeed = document.getElementById("showGameSpeed");
//     showGameSpeed.innerHTML = gameSpeed;
//     slider.addEventListener('change', function(e){
//         gameSpeed = e.target.value;
//         showGameSpeed.innerHTML = e.target.value;
    
//     });
//     class Layer{
//       constructor(image, speedModifier){
//         this.x = 0;
//         this.y = 0;
//         this.width = backgroundLayer2.width;
//         this.height = backgroundLayer2.height;
    //     this.image = image;
    //     this.speedModifier = speedModifier;
    //     this.speed = gameSpeed * speedModifier;
    
    //   }
    
    //   update(){
    //     this.speed = gameSpeed * speedModifier;
    //     if (this.x <= - this.width){
    //       this.x = 0;
    //     }
    //     this.x = (this.x - this.speed);
    //     // this.x = gameFrame * this.speed % this.width;
        
    //   }
    
    //   draw(){
    //     CTX.drawImage(this.image, this.x, this.y, this.width, this.height);
    //     CTX.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
    //   }
    // }
    // const LAYER1 = new Layer(backgroundLayer1, 0.2);
    // const LAYER2 = new Layer(backgroundLayer2, 0.4);
    // const LAYER3 = new Layer(backgroundLayer3, 0.6);
    // const LAYER4 = new Layer(backgroundLayer4, 0.8);
    // const LAYER5 = new Layer(backgroundLayer5, 1);
    
    
    // const gameObjects = [LAYER1, LAYER2, LAYER3, LAYER4, LAYER5]

let x = 0;

function animate() {
  CTX.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  CTX.drawImage(backgroundLayer1, x, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  CTX.drawImage(backgroundLayer1, x + CANVAS_WIDTH, 0, CANVAS_WIDTH, CANVAS_HEIGHT); // draws another image immidiately beside the first one and keeps doing that

  if (x <= -CANVAS_WIDTH) {
    x = 0;
  } else {
    x -= gameSpeed;
  }
  requestAnimationFrame(animate);
}
animate();

// });


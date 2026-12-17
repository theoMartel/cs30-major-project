// CompSci 30 Final Major Project
// Ryley & Theo
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// GLOBAL VARIABLES

//Start Button Variables
let startButtonX;
let startButtonY;
let startButtonWidth;
let startButtonHeight;

//Start Animation Rectangle Variables
let animationRectX;
let animationRectY;
let animationRectHeight;
let animationRectWidth;
let animationSpeed = 12;

// Introduction Animation Variables
let spaceshipX = 50;
let spaceshipY = 225;
let spaceshipSpeedX;
let spaceshipSpeedY;
let spaceshipWidth;
let spaceshipHeight;
let dialogueX;
let dialogueY;
let dialogueWidth;
let dialogueHeight;

//Loading Assets
let startFont;
let menuScreen;
let redDustTile;
let redDustTileTwo;
let redDustTileThree;
let redDustTileFour;
let redBoulderOne;
let redBoulderTwo;
let redBoulderThree;
let redBoulderFour;
let wallTile;
let playerUp;
let playerDown;
let playerLeft;
let playerRight;
let introductionScene;
let spaceship;
let panicked;
let dialogueFont;

//Game State Variables
let gameState = "startScreen";
let textState = "emergency";

//Player Variables  
let player = {
  x: 0,
  y: 0,
  size: 100,
};
let speed = 5;
let playerLocationX;
let playerLocationY;
let playerDirection = "east";

//Grid Variables
let footsteps = [];
let levelOne = [];
let cols;
let rows;
let levelSize = 50;
const TILE_SIZE = 150;
let gridLocationX = -(levelSize/2* TILE_SIZE);
let gridLocationY = -(levelSize/2 * TILE_SIZE);

let wallLocation = {
  south: false,
  north: false,
  east: false,
  west: false,
};

// enemies
let enemies = [];

let bullets = [];

class Enemy {
  constructor(x,y,speed,size) {
    this.xTile = x;
    this.yTile = y;
    this.x = x  * TILE_SIZE;
    this.y = y  * TILE_SIZE;
    this.walkSpeed = speed;
    this.chargeSpeed = speed*2;
    this.size = size;
    this.detectDistance = 200;
    this.waitTime = random(500,1000);
    this.sit = false;
    this.direction = random(1,5);
    this.angle = 0;
    this.distance;
    this.screenX;
    this.screenY;
    this.diffX;
    this.diffY;


  }
  display() {
    fill("black");
    circle(this.x + gridLocationX,this.y + gridLocationY,this.size);
  }

  wander() {
    if (millis() > this.waitTime && this.sit === false) {
      this.direction = floor(random(1,5));
      this.waitTime += random(200,1500);
      this.sit = true;
    }
    if (this.sit === false) {
      if (this.direction === 1) {
        this.y -= this.walkSpeed;
      }
      else if (this.direction === 2) {
        this.y += this.walkSpeed;
      }
      else if (this.direction === 3) {
        this.x -= this.walkSpeed;
      }
      else {
        this.x += this.walkSpeed;
      }
    }
    else  if (this.sit === true) {
      if (millis() > this.waitTime) {
        this.sit = false;
        this.waitTime += random(200,1500);
      }
    }
  }
  playerDistance() {
    return dist(this.x + gridLocationX,this.y + gridLocationY,player.x,player.y);
  }
  
  charge() {
    this.diffX = player.x - (this.x + gridLocationX);
    this.diffY = player.y - (this.y + gridLocationY);

    this.angle = Math.atan2(this.diffY,this.diffX);
    let dx = Math.cos(this.angle) * this.chargeSpeed;
    let dy = Math.sin(this.angle) * this.chargeSpeed;

    if (this.playerDistance() >= 20) {
      this.x += dx;
      this.y += dy;
    }
    
  }

  update() {
    if (this.playerDistance() <= this.detectDistance) {
      this.charge();
      this.detectDistance = 300;
    }
    else {
      this.wander();
      this.detectDistance = 200;
    }

    if (this.x + gridLocationX > 0 && this.x + gridLocationX < width && this.y + gridLocationY > 0 && this.y + gridLocationY < height) {
      this.display();
    }
  }

}

class Bullet {
  constructor(x,y,mouseX,mouseY,index) {
    this.x = x;
    this.y = y;
    this.mouseX = mouseX;
    this.mouseY = mouseY;
    this.xDiff = this.x - this.mouseX;
    this.yDiff = this.y - this.mouseY;
    this.diameter = 10;
    this.speed = 10;
    this.angle;
    this.dx;
    this.dy;
    this.index = index;
    this.getDirection();
  }
  display() {
    fill("#00F0FF");
    circle(this.x,this.y,this.diameter);
    noFill();
    stroke("#3445FB");
    circle(this.x,this.y,this.diameter);
    stroke("black");
  }
  getDirection() {
    this.angle = Math.atan2(this.yDiff,this.xDiff);
    this.dx = Math.cos(this.angle) * this.speed;
    this.dy = Math.sin(this.angle) * this.speed;
  }
  move() {
    this.x -= this.dx;
    this.y -= this.dy;
  }
  checkCollision() {
    for (let i = enemies.length - 1; i >= 0; i--) {
      let ex = enemies[i].x + gridLocationX;
      let ey = enemies[i].y + gridLocationY;

      let hit = collideCircleCircle(this.x,this.y,this.diameter,ex,ey,enemies[i].size);
      if (hit) {
        enemies.splice(i,1);
        return true;
      }
    }
    if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
      return true;
    }
  }
}

class Boss extends Enemy{
  constructor() {

  }
}
//Setup Function
async function setup() {
  createCanvas(windowWidth, windowHeight);
  cols = levelSize;
  rows = levelSize;

  player.y =height/2;
  player.x = width/2;

  levelOne = generateTiles(levelSize,levelSize);
  
  //Loading Images
  menuScreen = await loadImage("mainScreen.png");

  redDustTile = await loadImage("red_dust_plain.png");
  redDustTileTwo = await loadImage("red_dust_rock.png");
  redDustTileThree = await loadImage("red_dust_plant.png");
  redDustTileFour = await loadImage("red_dust_pebbles.png");

  redBoulderOne = await loadImage("redboulder_one.png");
  redBoulderTwo = await loadImage("redboulder_two.png");
  redBoulderThree = await loadImage("redboulder_three.png");
  redBoulderFour = await loadImage("redboulder_four.png");

  playerUp = await loadImage("spaceman_up_walk.png");
  playerDown =  await loadImage("spaceman_down_walk.png");
  playerRight =  await loadImage("spaceman_right_walk.png");
  playerLeft =  await loadImage("spaceman_left_walk.png");
  wallTile = await loadImage("ObstructionOne.png");
  introductionScene = await loadImage("introductionScene.png");
  spaceship = await loadImage("spaceship.png");
  panicked = await loadImage("panicked.png");

  startFont = await loadFont("startFont.ttf");
  dialogueFont = await loadFont("dialogueFont.ttf");
  
}

//Draw Function
function draw() {
  background(220);
  startScreen();
  if (gameState === "startAnimation") {
    startAnimation();
  }
  else if(gameState === "introduction") {
    introductionAnimation();
  }
  else  {
    drawTiles();
    drawMiniMap();
    movePlayer();
    drawPlayer();
    for (let enemy of enemies) {
      enemy.update();
    }
    for (let i = bullets.length -1; i >= 0; i--) {
      let b = bullets[i];
      b.move();
      b.display();
      if (b.checkCollision()) {
        bullets.splice(this.index,1);
      }
    }
  }

}


//Function that moves player based off what key is being pressed
function movePlayer() {
  if(gameState === "play") {

    playerLocationX = (-1 * gridLocationX + (width/2 - TILE_SIZE/2)) / TILE_SIZE;
    playerLocationY =( -1* gridLocationY + (height/2 - TILE_SIZE/2)) / TILE_SIZE;

    // find out where the walls are
    findWalls();


    if (wallLocation.south) {
      if (keyIsDown("s")) {
        playerDirection = "south";
        if (playerLocationY + 0.3 <= floor(playerLocationY) + 0.5) {
          gridLocationY -= speed;
        }
      }
    }
    else {
      if (keyIsDown("s")) {
        playerDirection = "south";
        gridLocationY -= speed;
      }
    }

    if (wallLocation.north) {
      if (keyIsDown("w")) {
        playerDirection = "north";
        if (playerLocationY - 0.1 >= ceil(playerLocationY) - 0.5) {
          gridLocationY += speed;
        }
      }
    }
    else {
      if (keyIsDown("w")) {
        playerDirection = "north";
        gridLocationY += speed;
      }
    }

    if (wallLocation.east) {
      if (keyIsDown("d")) {
        playerDirection = "east";
        if (!(playerLocationX + 0.2 >= floor(playerLocationX) + 0.5)) {
          gridLocationX -= speed;
        }
      }

    }
    else {
      if (keyIsDown("d")) {
        playerDirection = "east";
        gridLocationX -= speed;
      }
    }

    if (wallLocation.west) {
      if (keyIsDown("a")) {
        playerDirection = "west";
        if (!(playerLocationX - 0.1 <= ceil(playerLocationX) - 0.5)) {
          gridLocationX += speed;
        }
      }

    }
    else {
      if (keyIsDown("a")) {
        playerDirection = "west";
        gridLocationX += speed;
      }
    }
    
  
  }
}

//Creates Player
function drawPlayer() {
  if(gameState === "play") {

    if (playerDirection === "north") {
      image(playerUp,player.x - playerUp.width/2,player.y - playerUp.width/2,player.size,player.size);
    }
    else if (playerDirection === "south") {
      image(playerDown,player.x - playerUp.width/2,player.y - playerUp.width/2,player.size,player.size);
    }
    else if (playerDirection === "east") {
      image(playerRight,player.x - playerUp.width/2,player.y - playerUp.width/2,player.size,player.size);
    }
    else if (playerDirection === "west") {
      image(playerLeft,player.x - playerUp.width/2,player.y - playerUp.width/2,player.size,player.size);
    }
  }

}

//Generates tile locations in array
function generateTiles(cols,rows) {
  let array = [];
  for (let y = 0; y < rows; y++) {
    array.push([]);
    for (let x = 0; x < cols; x++) {
      let terrain = random(100);
      if (terrain < 85) {
        let groundType = random(100);
        if (groundType < 55) {
          array[y].push(0);

        }
        else if (groundType < 65) {
          array[y].push(0.1);
        }
        else if (groundType < 75) {
          array[y].push(0.2);
        }
        else {
          array[y].push(0.3);
        }
      }
      else  if (terrain < 98){
        let wallType = random(100);
        if (wallType < 25) {
          array[y].push(1);
        }
        else if (wallType < 50) {
          array[y].push(2);
        }
        else if (wallType < 75) {
          array[y].push(3);
        }
        else {
          array[y].push(4);
        }
      }
      else {
        array[y].push(0);
        let newEnemy = new Enemy(x,y,4,50);
        enemies.push(newEnemy);
      }
      if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) {
        array[y].pop();
        array[y].push(1);
      }
    }
  }
  return array;
    
  
}

//Draws tiles based off Array
function drawTiles() {
  if(gameState === "play"){

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let locationX = x * TILE_SIZE + gridLocationX;
        let locationY =  y * TILE_SIZE + gridLocationY;
        if (locationX <= width && locationX >= -TILE_SIZE && locationY <= height && locationY >= -TILE_SIZE) {
          // draw all the kinds of walls
          if (levelOne[y][x] === 1) {
            image(redDustTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
            image(redBoulderOne,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else if (levelOne[y][x] === 2){
            image(redDustTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
            image(redBoulderTwo,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else if (levelOne[y][x] === 3) {
            image(redDustTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
            image(redBoulderThree,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else if (levelOne[y][x] === 4) {
            image(redDustTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
            image(redBoulderFour,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          // draw all the kinds of floors
          else  if (levelOne[y][x] === 0) {
            image(redDustTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else  if (levelOne[y][x] === 0.1) {
            image(redDustTileTwo,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else  if (levelOne[y][x] === 0.2) {
            image(redDustTileThree,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
          else if (levelOne[y][x] === 0.3) {
            image(redDustTileFour,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          }
        }
      }
      
    }
  }
}

function drawMiniMap() {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let miniTileSize = 25;
      let locationX = x * miniTileSize;
      let locationY =  y * miniTileSize;
      if (locationX <= 250 && locationX >= 100 && locationY <= 250 && locationY >= 100) {
        // draw all the kinds of walls
        if (levelOne[y][x] === 1) {
          image(redDustTile,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
          image(redBoulderOne,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else if (levelOne[y][x] === 2){
          image(redDustTile,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
          image(redBoulderTwo,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else if (levelOne[y][x] === 3) {
          image(redDustTile,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
          image(redBoulderThree,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else if (levelOne[y][x] === 4) {
          image(redDustTile,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
          image(redBoulderFour,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        // draw all the kinds of floors
        else  if (levelOne[y][x] === 0) {
          image(redDustTile,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else  if (levelOne[y][x] === 0.1) {
          image(redDustTileTwo,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else  if (levelOne[y][x] === 0.2) {
          image(redDustTileThree,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
        else if (levelOne[y][x] === 0.3) {
          image(redDustTileFour,x * miniTileSize, y * miniTileSize,miniTileSize,miniTileSize);
        }
      }
    }
      
  }
}
function mousePressed() {
  if (gameState === "play") {
    let index = bullets.length;
    let newBullet = new Bullet(player.x,player.y,mouseX,mouseY,index);
    bullets.push(newBullet);
  }

  else if (gameState === "introduction" && spaceshipX >= width / 4) {
    let textButtonX = 1175;
    let textButtonY = height - 15;
    let textButtonWidth = 25;
    let textButtonHeight = 15;
    
    let hit = collidePointRect(mouseX, mouseY,textButtonX - textButtonWidth / 2,textButtonY - textButtonHeight / 2,textButtonWidth, textButtonHeight
    );

    if (hit) {
      if (textState === "emergency") {
        textState = "crash";
      } else if (textState === "crash") {
        gameState = "play";
      }
    }
  }

  

}
//Creates start screen and holds the functions to display start screen
function startScreen() {
  if(gameState === "startScreen") {
    image(menuScreen,0, 0, width, height);
    textFont(startFont);
    strokeWeight(5);
    stroke('#241044');
    fill('#65DFFF');
    textSize(85);
    textAlign(CENTER);
    text("PLANET EXPLORER", width/2, 150);

    startButton();
    startText();
    pressPlay();
  }
  else {
    drawTiles();
    movePlayer();
    drawPlayer();
  }
}

// Cretes the play button for start screen
function startButton() {
  startButtonX = width/2;
  startButtonY = height/2;
  startButtonWidth = 275;
  startButtonHeight = 100;

  rectMode(CENTER);
  fill('#3a0794');
  stroke('#64D9FF');
  strokeWeight(4);
  rect(startButtonX,startButtonY , startButtonWidth, startButtonHeight );
}

//Creates text for play Button
function startText() {
  let startTextX = width/2;
  let startTextY = height/2 + 10;

  textMode(CENTER);
  fill("White");
  textSize(35);
  noStroke();
  text("Press Play", startTextX, startTextY);
}

//Function that detect when start button is pressed
function pressPlay() {

  let hit = false;

  animationRectX = startButtonX;
  animationRectY = startButtonY;
  animationRectHeight = startButtonHeight;
  animationRectWidth = startButtonWidth;

  hit = collidePointRect(mouseX,mouseY,startButtonX - startButtonWidth/2,startButtonY - startButtonHeight/2,startButtonWidth,startButtonHeight);
  if (hit && mouseIsPressed) {
    gameState = "startAnimation";
    startAnimation();
  }

}

//Plays the start animation and changes game state
function startAnimation() {

  if(gameState === "startAnimation") {
    image(menuScreen,0, 0, width, height);
    fill('#3a0794');
    rect(animationRectX, animationRectY, animationRectWidth, animationRectHeight);

    if(animationRectHeight <= height) {
      animationRectHeight += animationSpeed; 
    }
    if(animationRectWidth <= width) {
      animationRectWidth += animationSpeed;
    }
  }
  if(animationRectHeight >= height && animationRectWidth >= width) {
    gameState = "introduction";
    cols = levelSize;
    rows = levelSize;
    levelOne = generateTiles(levelSize,levelSize);
    

  }
}

function findWalls() {

  playerLocationX =-1 * (gridLocationX - (player.x - TILE_SIZE/2)) / TILE_SIZE;
  playerLocationY = -1 * (gridLocationY - (player.y - TILE_SIZE/2)) / TILE_SIZE;
  
  if (levelOne[floor(playerLocationY) + 1][round(playerLocationX)] >= 1) {
    wallLocation.south = true;
  }
  else {
    wallLocation.south = false;
  }
  if (levelOne[ceil(playerLocationY) - 1][round(playerLocationX)] >= 1) {
    wallLocation.north = true;
  }
  else {
    wallLocation.north = false;
  }

  if (levelOne[round(playerLocationY)][floor(playerLocationX) + 1] >= 1) {
    wallLocation.east = true;
  }
  else {
    wallLocation.east = false;
  }

  if (levelOne[round(playerLocationY)][ceil(playerLocationX) - 1] >= 1) {
    wallLocation.west = true;
  }
  else {
    wallLocation.west = false;
  }
}

//Begins and plays the start animation with the spaceship
function introductionAnimation() {
  spaceshipWidth = 405;
  spaceshipHeight = 160;
  spaceshipSpeedX = 1.85;
  spaceshipSpeedY = 0.5;

  dialogueX = 350;
  dialogueY = height - 200;
  dialogueWidth = 153;
  dialogueHeight = 188;

  let portraitX = 425;
  let portraitY = height - 105;
  let portraitWidth = 425;
  let portraitHeight = 215;
  let dialogueRectWidth = 700;
  let dialogueRectHeight = 237;
  let dialogueRectY = height-94;
  let dialogueRectX = 875;
  
  
  if(gameState === "introduction") {
    image(introductionScene, 0, 0, width, height);
    image(spaceship,spaceshipX, spaceshipY, spaceshipWidth, spaceshipHeight);
    
    if(spaceshipX < width/4) {
      spaceshipX += spaceshipSpeedX;
      spaceshipY += spaceshipSpeedY;
      
    }
    if(spaceshipX >= width/4) {
      fill("'#3a0794'");
      strokeWeight(4);
      stroke('#65DFFF');
      square(portraitX, portraitY, portraitHeight);
      image(panicked,dialogueX, dialogueY, dialogueWidth, dialogueHeight);
      
      stroke('#65DFFF');
      strokeWeight(4);
      fill('#3a0794');
      rect(dialogueRectX,dialogueRectY,dialogueRectWidth, dialogueRectHeight);
      crashLandingText();
    }
    
  }
}

//Makes the text go in the text box
function crashLandingText() { 
  let dialogueTextX = 875;
  let dialogueTextY = height-50;
  let dialogueMaxWidth = 700;
  let dialogueMaxHeight = 237;
  
  textFont(dialogueFont);
  textSize(15);
  textButton();

  if(textState === "emergency") {
    strokeWeight(4);
    stroke('#65DFFF');
    fill('#3a0794');
    text("*BEEP* *BEEP*... MAYDAY..MAYDAY... THIS IS LT. ARCHER DISPATCHING IMMEDIATE CRASH LANDING ON PLANET DX - 1011.", dialogueTextX, dialogueTextY, dialogueMaxWidth, dialogueMaxHeight); 
  }
  if(textState === "crash") {
    strokeWeight(4);
    stroke('#65DFFF');
    fill('#3a0794');
    text("......S....*STATIC*...O...*STATIC*....S.....", dialogueTextX, dialogueTextY, dialogueMaxWidth, dialogueMaxHeight); 

  }
}

// A button used to change dialogue
function textButton() {
  let textButtonX = 1175;
  let textButtonY = height - 15;
  let textButtonWidth = 50;
  let textButtonHeight = 30;
  let hit = false;

  push();
  stroke("black");
  fill("grey");
  rect(textButtonX, textButtonY, textButtonWidth, textButtonHeight);
  pop();
  
  hit = collidePointRect(mouseX, mouseY,textButtonX-textButtonWidth/2, textButtonY - textButtonHeight/2, textButtonWidth, textButtonHeight);

}
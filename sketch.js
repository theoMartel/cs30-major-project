// CompSci 30 Final Major Project
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let startButtonX;
let startButtonY;
let startButtonWidth;
let startButtonHeight;

let startFont;
let menuScreen;
let gameState = "play";

let player = {
  x: 0,
  y: 0,
  size: 50,
};
let speed = 10;
let levelOne = [];
let cols;
let rows;
let levelSize = 30;
let groundTile;
const TILE_SIZE = 150;
let gridLocationX = -(levelSize/2* TILE_SIZE);
let gridLocationY = -(levelSize/2 * TILE_SIZE);
let playerLocationX;
let playerLocationY;

let wallLocation = {
  south: false,
  north: false,
  east: false,
  west: false,
};

async function setup() {
  createCanvas(windowWidth, windowHeight);
  cols = levelSize;
  rows = levelSize;
  levelOne = generateTiles(levelSize,levelSize);

  player.y = height/2;
  player.x = width/2;
  gridLocationX += player.x - TILE_SIZE/2;
  gridLocationY += player.y - TILE_SIZE/2;

  playerLocationX = gridLocationX;
  playerLocationY = gridLocationY;

  menuScreen = await loadImage("mainScreen.jpg");

  startFont = await loadFont("startFont.ttf");
  
  groundTile = await loadImage("groundTile.png");

}

function draw() {
  background(220);
  startScreen();
  fill("white");
}



function movePlayer() {
  if(gameState === "play") {

    playerLocationX =-1 * (gridLocationX - (player.x - TILE_SIZE/2)) / TILE_SIZE;
    playerLocationY = -1 * (gridLocationY - (player.y - TILE_SIZE/2)) / TILE_SIZE;

    // find out where the walls are
    if (levelOne[floor(playerLocationY) + 1][round(playerLocationX)] === 1) {
      wallLocation.south = true;
    }
    else {
      wallLocation.south = false;
    }
    if (levelOne[ceil(playerLocationY) - 1][round(playerLocationX)] === 1) {
      wallLocation.north = true;
    }
    else {
      wallLocation.north = false;
    }

    if (levelOne[round(playerLocationY)][floor(playerLocationX) + 1] === 1) {
      wallLocation.east = true;
    }
    else {
      wallLocation.east = false;
    }

    if (levelOne[round(playerLocationY)][ceil(playerLocationX) - 1] === 1) {
      wallLocation.west = true;
    }
    else {
      wallLocation.west = false;
    }


  
    if (wallLocation.south) {
      if (keyIsDown("s")) {
        if (!(playerLocationY + 0.2 >= floor(playerLocationY) + 0.5)) {
          gridLocationY -= speed;
        }
      }
    }
    else {
      if (keyIsDown("s")) {
        gridLocationY -= speed;
      }
    }

    if (wallLocation.north) {
      if (keyIsDown("w")) {
        if (!(playerLocationY - 0.2 <= ceil(playerLocationY) - 0.5)) {
          gridLocationY += speed;
        }
      }
    }
    else {
      if (keyIsDown("w")) {
        gridLocationY += speed;
      }
    }

    if (wallLocation.east) {
      if (keyIsDown("d")) {
        if (!(playerLocationX + 0.2 >= floor(playerLocationX) + 0.5)) {
          gridLocationX -= speed;
        }
      }

    }
    else {
      if (keyIsDown("d")) {
        gridLocationX -= speed;
      }
    }

    if (wallLocation.west) {
      if (keyIsDown("a")) {
        if (!(playerLocationX - 0.2 <= ceil(playerLocationX) - 0.5)) {
          gridLocationX += speed;
        }
      }

    }
    else {
      if (keyIsDown("a")) {
        gridLocationX += speed;
      }
    }
    
  
  }
}



function drawPlayer() {
  fill("red");
  circle(player.x,player.y,player.size);
}

function generateTiles(cols,rows) {
  if(gameState === "play") {
    let array = [];
    for (let y = 0; y < rows; y++) {
      array.push([]);
      for (let x = 0; x < cols; x++) {
        let colour = random(100);
        if (colour < 85) {
          array[y].push(0);
        }
        else {
          array[y].push(1);
        }
      }
    }
    return array;
    
  }
}




function drawTiles() {
  if(gameState === "play"){

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (levelOne[y][x] === 1) {
          fill("black");
          square(x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE);
        }
        else {
          fill("black");
          image(groundTile,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY,TILE_SIZE,TILE_SIZE);
          text(x,x * TILE_SIZE + gridLocationX, y * TILE_SIZE + gridLocationY);
          text (y, x * TILE_SIZE + gridLocationX + 20, y * TILE_SIZE + gridLocationY);
        }
        
      }
      
    }
  }
}

//Creates start screen and holds the functions to display start screen
function startScreen() {
  if(gameState === "startScreen") {
    image(menuScreen,0, 0, width, height);
    textFont(startFont);
    fill('#8F1728');
    textSize(95);
    textAlign(CENTER);
    text("PLANET EXPLORER", width/2, 150);

    startButton();
    startText();
  }
  else {
    drawTiles();
    movePlayer();
    drawPlayer();
    pressPlay();
  }
}

// Cretes the play button for start screen
function startButton() {
  startButtonX = width/2;
  startButtonY = height/2;
  startButtonWidth = 300;
  startButtonHeight = 100;

  rectMode(CENTER);
  fill('#9B5CFF');
  rect(startButtonX,startButtonY , startButtonWidth, startButtonHeight );
}

//Creates text for play Button
function startText() {
  let startTextX = width/2;
  let startTextY = height/2 + 10;

  textureMode(CENTER);
  fill("Black");
  textSize(35);
  text("Press Play", startTextX, startTextY);
}

function pressPlay() {
  let hit = false;
  hit = collidePointRect(mouseX,mouseY, startButtonX,startButtonY,startButtonWidth, startButtonHeight);
  if (hit) {
    gameState = "startAnimation";
    console.log("hit");
  }

}
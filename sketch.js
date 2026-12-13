function setup() {
  createCanvas(windowWidth, windowHeight);

  // Assign territories
  assignTerritories();

  // Assign starting troops
  assignTroops();
}

let territories = [

  // TOP LEFT LANDMASS
  {id:"TL5", name:"5", points:[[0,120],[140,172],[178,230],[55,330],[0,330]]},
  {id:"TL4", name:"4", points:[[55,330],[178,230],[315,230],[315,405],[180,405],[0,405]]},
  {id:"TL1", name:"1", points:[[315,230],[400,178],[520,180],[455,308],[315,308]]},
  {id:"TL3", name:"3", points:[[315,308],[455,308],[455,405],[315,405]]},
  {id:"TL2", name:"2", points:[[455,308],[520,275],[520,350],[455,405]]},
  {id:"TL8", name:"8", points:[[380,405],[455,405],[455,475],[435,475]]},
  {id:"TL6", name:"6", points:[[0,405],[180,405],[270,540],[0,540]]},
  {id:"TL7", name:"7", points:[[0,540],[270,540],[360,680],[225,680],[0,680]]},

  // BOTTOM LEFT LANDMASS
  {id:"BL3", name:"3", points:[[0,680],[225,680],[225,830],[0,935]]},
  {id:"BL2", name:"2", points:[[225,680],[365,680],[365,830],[225,830]]},
  {id:"BL1", name:"1", points:[[365,680],[505,680],[580,820],[580,855],[340,1065],[340,830],[365,830]]},
  {id:"BL4", name:"4", points:[[0,935],[225,830],[340,830],[340,1065],[0,1065]]},
  {id:"BL5", name:"5", points:[[0,1065],[110,1065],[200,1235],[200,1440],[0,1440]]},
  {id:"BL6", name:"6", points:[[110,1065],[340,1065],[340,1235],[200,1235]]},
  {id:"BL7", name:"7", points:[[200,1235],[340,1235],[340,1440],[200,1440]]},

  // TOP RIGHT LANDMASS
  {id:"TR1", name:"1", points:[[760,145],[935,135],[1080,140],[1080,425],[750,438],[815,315],[815,245],[770,245]]},
  {id:"TR2", name:"2", points:[[760,145],[770,245],[815,245],[815,315],[750,438],[685,345],[685,315],[645,278]]},
  {id:"TR3", name:"3", points:[[750,438],[1080,425],[1080,565],[815,565],[750,565]]},
  {id:"TR4", name:"4", points:[[685,438],[750,438],[750,745],[685,675],[660,640],[660,540],[685,510]]},
  {id:"TR5", name:"5", points:[[815,565],[1080,565],[1080,700],[1000,700],[900,700]]},
  {id:"TR6", name:"6", points:[[750,565],[815,565],[900,700],[830,745],[750,745]]},
  {id:"TR7", name:"7", points:[[830,745],[900,700],[1080,700],[1080,815],[810,815],[750,745]]},

  // BOTTOM RIGHT LANDMASS
  {id:"BR5", name:"5", points:[[820,1090],[1080,1080],[1080,1230],[780,1230],[780,1135]]},
  {id:"BR3", name:"3", points:[[530,1225],[620,1135],[680,1135],[680,1240]]},
  {id:"BR4", name:"4", points:[[680,1135],[780,1135],[780,1230],[680,1240]]},
  {id:"BR2", name:"2", points:[[530,1225],[680,1240],[650,1440],[530,1440]]},
  {id:"BR1", name:"1", points:[[680,1240],[780,1230],[1080,1230],[1080,1440],[650,1440]]},
  {id:"BR7", name:"7", points:[[625,975],[680,910],[700,925],[715,915],[740,975]]},
  {id:"BR8", name:"8", points:[[775,990],[815,945],[845,975],[805,1010]]},
  {id:"BR6", name:"6", points:[[710,1045],[750,1010],[775,1050],[740,1080]]}
];

// Stores the currently selected territory
let selectedTerritory = null;

// Create players
let player1 = 1;
let player2 = 2;

// Set the starting phase and round
let currentPhase = 1;
let currentRound = 1;

// Player 1 starts the game
let currentPlayer = player1;

// Number of reinforcements available
let reinforcements = 3;

// Stores the result of the latest battle
let battleMessage = "";

// Check whether the player has moved troops
let troopsMoved = false;

// Stores the winning player
let winner = null;

// Neighbouring territories
let neighbours = {

  // TOP LEFT LANDMASS
  TL1: ["TL3", "TL4"],
  TL2: ["TL3", "TL8", "TR2"],
  TL3: ["TL1", "TL2", "TL4", "TL8"],
  TL4: ["TL1", "TL3", "TL5", "TL6"],
  TL5: ["TL4"],
  TL6: ["TL4", "TL7"],
  TL7: ["TL6", "BL2", "BL3"],
  TL8: ["TL2", "TL3"],

  // BOTTOM LEFT LANDMASS
  BL1: ["BL2", "BL4", "TR4"],
  BL2: ["BL1", "BL3", "BL4", "TL7"],
  BL3: ["BL2", "BL4", "TL7"],
  BL4: ["BL1", "BL2", "BL3", "BL5", "BL6"],
  BL5: ["BL4", "BL6", "BL7"],
  BL6: ["BL4", "BL5", "BL7"],
  BL7: ["BL5", "BL6", "BR2"],

  // TOP RIGHT LANDMASS
  TR1: ["TR2", "TR3"],
  TR2: ["TR1", "TL2"],
  TR3: ["TR1", "TR4", "TR5", "TR6"],
  TR4: ["TR3", "TR6", "BL1"],
  TR5: ["TR3", "TR6", "TR7"],
  TR6: ["TR3", "TR4", "TR5", "TR7"],
  TR7: ["TR5", "TR6", "BR8"],

  // BOTTOM RIGHT LANDMASS
  BR1: ["BR2", "BR4", "BR5"],
  BR2: ["BR1", "BR3", "BL7"],
  BR3: ["BR2", "BR4"],
  BR4: ["BR1", "BR3", "BR5"],
  BR5: ["BR1", "BR4", "BR8"],
  BR6: ["BR7", "BR8"],
  BR7: ["BR6", "BR8"],
  BR8: ["BR5", "BR6", "BR7", "TR7"]

};

function draw() {

  background(0);

 // Horizontal and vertical scaling
 let scaleX = width / 1080;
 let scaleY = height / 1440;

 // Use the smaller scaling value
 let mapScale = min(scaleX, scaleY);

 // Calculate the centre position of the map
 let offsetX = (width - 1080 * mapScale) / 2;
 let offsetY = (height - 1440 * mapScale) / 2;

 push();

 // Move the map to the centre of the screen
 translate(offsetX, offsetY);

 // Scale the map without stretching it
 scale(mapScale);

 // Draw the ocean
 noStroke();
 fill(65, 125, 175);
 rect(0, 0, 1080, 1440);

  // Draw all territories
  for (let territory of territories) {
    drawTerritory(territory);
  }

  // Draw territory numbers on top of the map
  drawNumbers();

  // Draw sea links between territories
  stroke(35);
  strokeWeight(3);
  drawingContext.setLineDash([12, 12]);

  line(520, 315, 645, 278); // Top left 2 to top right 2
  line(550, 760, 680, 675); // Bottom left 1 to top right 4
  line(710, 960, 800, 990); // Island 7 to island 8
  line(800, 1000, 760, 1045); // Island 8 to island 6
  line(815, 990, 820, 1090); // Island 8 to bottom right 5
  line(340, 1300, 530, 1300); // Bottom left 7 to bottom right 2
  line(680, 970, 740, 1050); // Island 7 to island 6
  line(455, 475, 520, 345); // Top left 8 to territory 2
  line(880, 800, 810, 950); // Top right 7 to bottom right 8

  pop();

  // Draw the turn interface
  drawTurnInterface();

  // Display the victory screen
  if (winner != null) {
    drawVictory();
  }
}


// Draw an individual territory
function drawTerritory(territory) {

  // Set the colour based on territory ownership
  if (territory.owner == player1) {
    fill(195, 85, 85);
  } else if (territory.owner == player2) {
    fill(85, 115, 205);
  } else {
    fill(190, 190, 185);
  }

  // Highlight selected and neighbouring territories
  if (territory == selectedTerritory) {
    stroke(240, 210, 100);
    strokeWeight(6);
  } else if (isNeighbour(territory)) {
    stroke(150, 220, 150);
    strokeWeight(6);
  } else {
    stroke(35);
    strokeWeight(3);
  }

  // Start drawing the territory shape
  beginShape();

  // Go through each coordinate
  for (let point of territory.points) {
    vertex(point[0], point[1]);
  }

  // Close the territory shape
  endShape(CLOSE);
}


function drawNumbers() {

  // Set the appearance of the territory numbers
  noStroke();
  fill(30);
  textSize(18);
  textAlign(CENTER, CENTER);

  // TOP LEFT LANDMASS
  text("5", 62, 242);
  text("4", 174, 311);
  text("1", 401, 218);
  text("3", 385, 334);
  text("2", 488, 312);
  text("8", 431, 417);
  text("6", 113, 450);
  text("7", 171, 601);

  // BOTTOM LEFT LANDMASS
  text("3", 113, 758);
  text("2", 295, 732);
  text("1", 439, 800);
  text("4", 181, 922);
  text("5", 102, 1226);
  text("6", 248, 1127);
  text("7", 270, 1315);

  // TOP RIGHT LANDMASS
  text("1", 930, 252);
  text("2", 741, 268);
  text("3", 895, 489);
  text("4", 696, 546);
  text("5", 975, 623);
  text("6", 809, 641);
  text("7", 908, 730);

  // BOTTOM RIGHT LANDMASS
  text("5", 908, 1130);
  text("3", 628, 1161);
  text("4", 730, 1162);
  text("2", 598, 1313);
  text("1", 854, 1293);
  text("7", 690, 927);
  text("8", 810, 957);
  text("6", 744, 1023);


  // DRAW TROOP NUMBERS

  // TOP LEFT LANDMASS
  drawTroopNumber("TL5", 62, 265);
  drawTroopNumber("TL4", 174, 334);
  drawTroopNumber("TL1", 401, 241);
  drawTroopNumber("TL3", 385, 357);
  drawTroopNumber("TL2", 488, 335);
  drawTroopNumber("TL8", 431, 440);
  drawTroopNumber("TL6", 113, 473);
  drawTroopNumber("TL7", 171, 624);

  // BOTTOM LEFT LANDMASS
  drawTroopNumber("BL3", 113, 781);
  drawTroopNumber("BL2", 295, 755);
  drawTroopNumber("BL1", 439, 823);
  drawTroopNumber("BL4", 181, 945);
  drawTroopNumber("BL5", 102, 1249);
  drawTroopNumber("BL6", 248, 1150);
  drawTroopNumber("BL7", 270, 1338);

  // TOP RIGHT LANDMASS
  drawTroopNumber("TR1", 930, 275);
  drawTroopNumber("TR2", 741, 291);
  drawTroopNumber("TR3", 895, 512);
  drawTroopNumber("TR4", 696, 569);
  drawTroopNumber("TR5", 975, 646);
  drawTroopNumber("TR6", 809, 664);
  drawTroopNumber("TR7", 908, 753);

  // BOTTOM RIGHT LANDMASS
  drawTroopNumber("BR5", 908, 1153);
  drawTroopNumber("BR3", 628, 1184);
  drawTroopNumber("BR4", 730, 1185);
  drawTroopNumber("BR2", 598, 1336);
  drawTroopNumber("BR1", 854, 1316);
  drawTroopNumber("BR7", 690, 950);
  drawTroopNumber("BR8", 810, 980);
  drawTroopNumber("BR6", 744, 1046);
}

// Draw a circle containing the number of troops
function drawTroopNumber(id, x, y) {

  // Check each territory
  for (let territory of territories) {

    if (territory.id == id) {

      // Draw the circle
      fill(235, 235, 225);
      stroke(35);
      strokeWeight(2);
      circle(x, y, 30);

      // Draw the number of troops
      noStroke();
      fill(30);
      textSize(20);
      textAlign(CENTER, CENTER);
      text(territory.troops, x, y);

      break;
    }
  }
}

// Resize the canvas when the window changes size
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {

  // Stop gameplay if someone has won
  if (winner != null) {
    return;
  }

  // Calculate the map scaling
  let scaleX = width / 1080;
  let scaleY = height / 1440;

  let mapScale = min(scaleX, scaleY);

  // Calculate the position of the map
  let offsetX = (width - 1080 * mapScale) / 2;
  let offsetY = (height - 1440 * mapScale) / 2;

  // Adjust the mouse coordinates to match the map
  let mapX = (mouseX - offsetX) / mapScale;
  let mapY = (mouseY - offsetY) / mapScale;

  // Check each territory
  for (let territory of territories) {

    if (pointInsideTerritory(mapX, mapY, territory.points)) {

      // Attack during phase 2
      if (currentPhase == 2) {

       selectAttack(territory);

      // Move troops during phase 3
      } else if (currentPhase == 3) {

      selectMovement(territory);

      } else {

        selectedTerritory = territory;

        // Deploy one reinforcement per click
        if (currentPhase == 1 && territory.owner == currentPlayer && reinforcements > 0) {

          territory.troops = territory.troops + 1;
          reinforcements = reinforcements - 1;
        }
      }

      return;
    }
  }

  // Remove selection if the ocean is clicked
  selectedTerritory = null;
}

// Check if the mouse is inside a territory
function pointInsideTerritory(x, y, points) {

  // Create territory shape
  let shape = new Path2D();

  for (let point of points) {
    shape.lineTo(point[0], point[1]);
  }

  shape.closePath();

  // Check if the mouse is inside the shape
  drawingContext.save();
  drawingContext.resetTransform();

  let inside = drawingContext.isPointInPath(shape, x, y);

  drawingContext.restore();

  return inside;
}

// Check if a territory is connected to the selected territory
function isNeighbour(territory) {

  // Check if a territory has been selected
  if (selectedTerritory == null) {
    return false;
  }

  // Get the neighbours of the selected territory
  let connectedTerritories = neighbours[selectedTerritory.id];

  // Check each neighbouring territory
  for (let i = 0; i < connectedTerritories.length; i++) {

    if (connectedTerritories[i] == territory.id) {
      return true;
    }
  }

  return false;
}

// Assign territories to players
function assignTerritories() {

  // Separate territories into their continents
  let topLeft = territories.slice(0, 8);
  let bottomLeft = territories.slice(8, 15);
  let topRight = territories.slice(15, 22);
  let bottomRight = territories.slice(22, 30);

  // Evenly distribute the two larger continents
  assignContinent(topLeft, 4);
  assignContinent(bottomRight, 4);

  // Evenly distribute the two smaller continents
  if (random(0, 1) < 0.5) {

    assignContinent(bottomLeft, 3);
    assignContinent(topRight, 4);

  } else {

    assignContinent(bottomLeft, 4);
    assignContinent(topRight, 3);
  }
}

// Randomly assign territories within a continent
function assignContinent(continent, player1Amount) {

  let shuffledContinent = shuffle(continent);

  for (let i = 0; i < shuffledContinent.length; i++) {

    if (i < player1Amount) {
      shuffledContinent[i].owner = player1;
    } else {
      shuffledContinent[i].owner = player2;
    }
  }
}

// Assign starting troops to each territory
function assignTroops() {

  // Give every territory one troop
  for (let territory of territories) {

    territory.troops = 1;
  }

  // Distribute the remaining troops to each player
  distributeTroops(player1);
  distributeTroops(player2);
}

// Randomly distribute a player's remaining troops
function distributeTroops(player) {

  let ownedTerritories = [];

  // Find the territories owned by the player
  for (let territory of territories) {

    if (territory.owner == player) {
      ownedTerritories.push(territory);
    }
  }

  // Randomly distribute the remaining 30 troops
  for (let i = 0; i < 30; i++) {

    let randomTerritory = random(ownedTerritories);

    randomTerritory.troops = randomTerritory.troops + 1;
  }
}

// Move to the next phase
function nextPhase() {

  if (currentPhase == 1) {

    currentPhase = 2;

  } else if (currentPhase == 2) {

    currentPhase = 3;

  } else if (currentPhase == 3) {

    endTurn();
  }

  // Clear the selected territory
  selectedTerritory = null;

  battleMessage = "";
}

// End the current player's turn
function endTurn() {

  // Switch between players
  if (currentPlayer == player1) {

    currentPlayer = player2;

  } else {

    currentPlayer = player1;
    currentRound = currentRound + 1;
  }

  currentPhase = 1;
  selectedTerritory = null;
  reinforcements = calculateReinforcements();
  troopsMoved = false;
}

// Display the current player, round and phase
function drawTurnInterface() {

  noStroke();
  textAlign(LEFT, CENTER);
  textSize(24);

  // Display the current player
  if (currentPlayer == player1) {
    fill(195, 85, 85);
    text("Player 1's turn", 20, 40);
  } else {
    fill(85, 115, 205);
    text("Player 2's turn", 20, 40);
  }

  // Display the current round
  fill(255);
  textSize(18);
  text("Round: " + currentRound, 20, 80);

  // Display the current phase
  if (currentPhase == 1) {
    text("Phase: Reinforcements", 20, 120);
  } else if (currentPhase == 2) {
    text("Phase: Attack", 20, 120);
  } else if (currentPhase == 3) {
    text("Phase: Movement", 20, 120);
  }

  textSize(14);
  text("Press SPACE for next phase", 20, 160);
  
  // Display available reinforcements
  if (currentPhase == 1) {
  textSize(18);
  text("Reinforcements: " + reinforcements, 20, 200);
  textSize(14);
  text("Click to deploy one troop", 20, 230);
  text("+2 troops per owned continent", 20, 260);
 }

 // Display attack instructions and battle results
  if (currentPhase == 2) {

  textSize(14);
  text("Select a friendly territory", 20, 200);
  text("Then select an enemy neighbour", 20, 230);

  textSize(18);
  text(battleMessage, 20, 280);
 }
}

// Keyboard controls
function keyPressed() {

  // Restart the game
  if (key == "r" || key == "R") {
    restartGame();
    return false;
  }

  // Prevent phase changes after victory
  if (winner != null) {
    return false;
  }

  // Change phase when space is pressed
  if (key == " ") {
    nextPhase();
    return false;
  }
}

// Resolve a battle between two territories
function attackTerritory(attacker, defender) {

  // Leave one troop behind
  let attackingTroops = attacker.troops - 1;
  let defendingTroops = defender.troops;

  // Calculate the probability of victory
  let troopDifference = attackingTroops - defendingTroops;
  let winChance = 50 + troopDifference * 7.5;

  if (winChance > 99) {
    winChance = 99;
  }

  if (winChance < 1) {
    winChance = 1;
  }

  // Randomly determine the winner
  let battleResult = random(0, 100);

  if (battleResult < winChance) {

    // Attacker wins and captures the territory
    defender.owner = attacker.owner;
    defender.troops = max(1, attackingTroops - floor(defendingTroops / 2));

    battleMessage = "Attack successful!";

  } else {

    // Defender wins and retains the territory
    defender.troops = max(1, defendingTroops - floor(attackingTroops / 2));

    battleMessage = "Attack failed!";
  }

  // Leave one troop in the original territory
  attacker.troops = 1;

  // Check if a player has won
  checkVictory();
}

// Handle territory selection during the attack phase
function selectAttack(territory) {

  // Select a friendly territory
  if (territory.owner == currentPlayer) {
    selectedTerritory = territory;
    return;
  }

  // Check whether an attacking territory is selected
  if (selectedTerritory != null) {

    if (isNeighbour(territory) && selectedTerritory.troops > 1) {

      attackTerritory(selectedTerritory, territory);
      selectedTerritory = null;
    }
  }
}

// Move troops between friendly territories
function selectMovement(territory) {

  // Check ownership and whether movement is available
  if (territory.owner != currentPlayer || troopsMoved == true) {
    return;
  }

  // Check if a territory has already been selected
  if (selectedTerritory != null) {

    if (isNeighbour(territory) && selectedTerritory.troops > 1) {

      // Leave one troop behind
      let movingTroops = selectedTerritory.troops - 1;

      territory.troops = territory.troops + movingTroops;
      selectedTerritory.troops = 1;

      troopsMoved = true;
      selectedTerritory = null;
      return;
    }
  }

  selectedTerritory = territory;
}

// Check if the current player owns an entire continent
function ownsContinent(continent) {

  for (let territory of continent) {

    if (territory.owner != currentPlayer) {
      return false;
    }
  }

  return true;
}

// Calculate reinforcements and continental bonuses
function calculateReinforcements() {

  let total = 3;

  // Separate territories into continents
  let topLeft = territories.slice(0, 8);
  let bottomLeft = territories.slice(8, 15);
  let topRight = territories.slice(15, 22);
  let bottomRight = territories.slice(22, 30);

  // Add bonuses for fully controlled continents
  if (ownsContinent(topLeft)) {
    total = total + 2;
  }

  if (ownsContinent(bottomLeft)) {
    total = total + 2;
  }

  if (ownsContinent(topRight)) {
    total = total + 2;
  }

  if (ownsContinent(bottomRight)) {
    total = total + 2;
  }

  return total;
}

// Check whether a player has won
function checkVictory() {

  let player1Territories = 0;
  let player2Territories = 0;

  // Count the territories owned by each player
  for (let territory of territories) {

    if (territory.owner == player1) {
      player1Territories = player1Territories + 1;
    } else if (territory.owner == player2) {
      player2Territories = player2Territories + 1;
    }
  }

  // Check if either player controls 30 territories
  if (player1Territories >= 30) {
    winner = player1;
  } else if (player2Territories >= 30) {
    winner = player2;
  }
}

// Display the winning player
function drawVictory() {

  fill(0, 220);
  noStroke();
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);
  textSize(48);

  if (winner == player1) {
    fill(195, 85, 85);
    text("Player 1 Wins!", width / 2, height / 2);
  } else {
    fill(85, 115, 205);
    text("Player 2 Wins!", width / 2, height / 2);
  }

  fill(255);
  textSize(20);
  text("YOU WIN!", width / 2, height / 2 + 50);
  text("Press R to restart", width / 2, height / 2 + 90);
}

// Restart the game
function restartGame() {

  // Reset the game variables
  currentPlayer = player1;
  currentPhase = 1;
  currentRound = 1;
  reinforcements = 3;
  selectedTerritory = null;
  battleMessage = "";
  troopsMoved = false;
  winner = null;

  // Randomise territories and troops again
  assignTerritories();
  assignTroops();
}
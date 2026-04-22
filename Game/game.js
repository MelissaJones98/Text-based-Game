//menu functionality
function start() {    //using "on click" in the html, takes the user to level1.html
    window.location.href = "/level1.html";
};

function scoreboard() {   //using "on click" in the html, takes the user to scoreboard.html
    window.location.href = "/scoreboard.html";
};

function returnToMenu() {   //using "on click" in the html, takes the user back to the main menu
    window.location.href = "/menu.html";
};
//

//game elements
const startPos = 0;
const endPos = 100;
let knightPos = 0;

let backwardsBtn = document.getElementById("backwardsBtn");
let attackBtn = document.getElementById("attackBtn");
let forwardsBtn = document.getElementById("forwardsBtn");

let knight = {
    health: 100,
    defense: 10,
    atkDamage: 10
};
let enemies = [
    {
        name: "Small Monster",
        health: 20,
        atkDamage: 10
    },
    {
        name: "Large Monster",
        health: 50,
        atkDamage: 20
    },
    {
        name: "Boss",
        health: 100,
        atkDamage: 50
    },
];

function gameOver() {   // when you finish the game it takes you to scoreboard.html - scoreboard.html has a box that allows the player to enter their name and save their name and score to a csv file 
    window.location.href = "/scoreboard.html";
};

function randomIntFromInterval(min, max) {  //generates a number between a min and max at random
  return Math.floor(Math.random() * (max - min + 1) + min);
};

function moveForwards() {  //moves the knight forwards a random number of spaces (between 1 and 6) 
    knightPos += randomIntFromInterval(1, 6);
    if (knightPos > endPos) {
        knightPos = endPos;     //the knight cannot leave the boundary 
        console.log("The knight has reached the castle. You Win!");    
        gameOver();
    } else {
        console.log(`The knight walks forwards to space ${knightPos}.`);
        return knightPos;
    };
};

function moveBackwards() {  //moves the knight backwards a random number of spaces (between 1 and 6) 
    knightPos -= randomIntFromInterval(1, 6);
    if (knightPos < startPos) {
        knightPos = startPos;
        console.log("The knight cannot retreat any further");    //the knight cannot leave the boundary 
    } else {
        console.log(`The knight steps backwards to space ${knightPos}.`);
        return knightPos;
    };
};

// function attack() {     //how the knight attacks each enemy
//     knight.atkDamage 
// };

// function level1() {    
//     let enemyPos = 

// };
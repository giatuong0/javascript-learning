// Variable declarations
let randomLoc = Math.floor(Math.random()*5); //mathrandom make 0 to 0.99 then *5 and floor make it integer
let location1 = randomLoc;
let location2 = randomLoc + 1;
let location3 = randomLoc + 2;

let guess;
let hits = 0;
let guesses = 0;
let isSunk = false;

while (isSunk == false) {                          // While the battleship is not sunk
  guess = prompt("Ready, aim, fire! (enter a number 0-6):");     // GET user input
  if (guess < 0 || guess > 6) {
    alert("Please enter a valid cell number!");
  } else {
    guesses = guesses + 1;                //ADD 1 to guesses
    if (guess == location1 || guess == location2 || guess == location3) {                    //if matches a location
      alert("HIT!");   
      hits = hits + 1;                  //ADD 1 to hits         
      if (hits == 3) {                        //IF hits = 3
        isSunk = true;                        //set isSunk to true
        alert("You sank my battleship!");     //TELL user
      }  
    } else {
      alert("MISS!");                   // else TELL user MISS
    } 
  }
}
let stats = "You took " + guesses + " guesses to sink the battleship, " +
            "which means your shooting accuracy was " + (3 / guesses);
alert(stats);                           //TELL user stats


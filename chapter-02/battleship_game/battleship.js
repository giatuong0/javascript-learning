// Variable declarations
let location1 = 3;
let location2 = 4;
let location3 = 5;

let guess;
let hits = 0;
let guesses = 0;
let isSunk = false;

while (isSunk == false) { // While the battleship is not sunk
  guess = prompt("Ready, aim, fire! (enter a number 0-6):"); // GET user input
  if (guess < 0 || guess > 6) {
    alert("Please enter a valid cell number!");
  } else {
    guesses = guesses + 1; //ADD 1 to guesses

    if (guess == location1 || guess == location2 || guess == location3) { //if matches a location
        hits = hits + 1; //ADD 1 to hits
        alert("HIT!");    
      } else {
        alert("MISS!"); //TELL user MISS
      }
  }
  if (hits == 3) { //IF hits =3
    isSunk = true; //set isSunk to true
    alert("You sank my battleship!"); //TELL user
  }
}
let stats = "You took " + guesses + " guesses to sink the battleship, " +
            "which means your shooting accuracy was " + (3 / guesses);
alert(stats); //TELL user stats
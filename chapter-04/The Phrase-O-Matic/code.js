function makePhrases() {
      let words1 = ["24/7", "multi-tier", "30,000 foot", "B-to-B", "win-win"];
      let words2 = ["empowered", "value-added", "oriented", "focused", "aligned"];
      let words3 = ["process", "solution", "tipping point", "strategy", "vision"];

      let rand1 = Math.floor(Math.random() * words1.length);
      let rand2 = Math.floor(Math.random() * words2.length);
      let rand3 = Math.floor(Math.random() * words3.length);

      let phrase = words1[rand1] + " " + words2[rand2] + " " + words3[rand3];
      alert(phrase);
    }
    makePhrases();

/*
Math.random()   × 5    = stretched    Math.floor cut decimal → position ->  word
0.00            × 5    = 0.00         0                       "24/7"
0.19            × 5    = 0.95         0                       "24/7"
0.20            × 5    = 1.00         1                       "multi-tier"
0.45            × 5    = 2.25         2                       "30,000 foot"
0.73            × 5    = 3.65         3                       "B-to-B"
0.99            × 5    = 4.95         4                       "win-win"  
rand 1 2 3 will save the numbers only so we need words1[rand1] to point the number from "rand1" to array "words1" 
*/
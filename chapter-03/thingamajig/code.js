function clunk(times) {       // Part B
    let num = times;
    while (num > 0) {
        display("clunk");
        num = num - 1;
    }
} 
 
function thingamajig(size) {         // Part A
    let facky = 1;
    clunkCounter = 0;
    if (size == 0) {
       display("clank");
    } else if (size == 1) {
       display("thunk");
    } else {
        while (size > 1) {
            facky = facky * size;
            size = size - 1;
        }
        clunk(facky);
    }
} 
 
function display(output) {               // Part C
    console.log(output);
    clunkCounter = clunkCounter + 1;
}
let clunkCounter = 0;
thingamajig(5);
console.log(clunkCounter);

/*
# Thing-A-Ma-Jig: notes

## Part A: thingamajig(size) works out a number
- size 0 -> "clank", size 1 -> "thunk", size 2 and up -> else
- else: snowball loop, facky starts at 1 and is multiplied by size each round
  (size counts down, nothing printed)
 1 × 5 = 5
        5 × 4 = 20
                20 × 3 = 60
                         60 × 2 = 120
- then clunk(facky) is called once

## Part B: clunk(times) prints that many times
- facky (argument) is copied into times (parameter) = 120
- loop: display("clunk"), then num - 1, until num = 0
- 120 rounds = 120 prints

## Part C: display(output) prints and counts
- "clunk" (argument) is copied into output (parameter)
- prints it, then clunkCounter + 1

## Global vs local
- output = "clunk" (copy of the argument)
- console.log(output);                  show it
- clunkCounter = clunkCounter + 1;      no let, so it changes the GLOBAL counter
- Side effect: display also changes a variable outside itself

## Result for thingamajig(5)
- "clunk" printed 120 times,
- Two counters: num counts DOWN (stops the loop), clunkCounter counts UP (counts prints) */
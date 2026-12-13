Parameter = The variable name defined by the function to receive an input (function bark(name, age) { } name and age is parameter). 
Argument = The actual value or expression supplied when calling the function (bark= ("Rover");).
Variable = A named binding declared with let, const, or var.
Function = Reusable code you define or call.
Built-in function = Functionality already provided by JavaScript or its environment (console.log, alert, promt...).

- Function and its passed in arguments or declared variables inside a function is local which only exist inside that function, if not enough or have more arguements to pass in a func parameters it will ignore if redundant or undefined if not enough

- If you forget to declare a variable before using it, the variable will always be global (even if the first time you
use it is in a function)
- local variables will dissapear but u can use 'return' to pass it outside
- The parameter gets a COPY of the argument
- Changing the parameter does not change the original (same name or not)
Scope (closest room first)
- Global = declared outside every function
- Local  = directly inside a function's { }
- Block  = inside an inner { } (if, loop) of a function ( local )
- Shadowing = inner variable hides an outer one with the same name
- without declaring let/const variables inside a function changes/affects the global variable of that name
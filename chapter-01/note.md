27/11/2026
- Html for page structure, css is for set of rules like color and font.

- With JS u write statements, each statement specifies a small part of computation and all create the behavior of a page. each statement have variables and values like strings, numbers, booleans.

- To declare a variable we use "let" and to end statement use semicolon " ; " variable can be declare without initial value for later use. 

- When declare "let" can help with variables whose values can be vary(changable), and for variables that need to be constant we use "const" which can't be change (UPPERCASE variables is a sign of const too, JS is sensitive to lower and upper case)

-The two rules for name a variables and constants in JS
Rule 1: Start with a letter or an underscore.
Rule 2: After the first character, you can use letters, digits, underscores and dollar signs, as many as you like, also avoid JS built-in keywords, like let, function or false...

28/11
-   “camel case” when creating multiword variable names. Camel case, in which you capitalize the first letter of each word (other than the first) eg: twoHeadedDragonWithFire
- // Is a comment
- Don’t use quotes around the boolean values true, false

29/11
- while loop: while something true >0, loop until it runs out, then while is false
- lines of code inside {} is a code block eg: inside a loop
- console.log is like print in developer console for checking works

30/11
- Alert function to create a box of alert
- Doctument.write to write arbitrary HTML and content into page at any point but this considered bad form and exist in some old code
- Console.log can print ur string message into console log or use for troubleshooting or tracking errors
-Using the "document object model" requires knowledge of how your page is structured and of the programming interface that is used to read and write to the page ( get values user typed in, alter HTML, style, update content)

1/12
- Practice exercies

2/12
- Practice exercies
- Opening: eg <head> <script> and end with "/" </head> , </script>
- An src tag and inline code can't share one tag. If you need both, use two separate tags:
<script src="code.js"></script>
<script>
  console.log("This one will run");
</script>
- "JavaScript is most commonly found adding behavior to web
pages, but it’s also used to script many creative applications
and is used as a server-side programming language with
Node.js."
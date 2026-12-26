// Hoisting in JavaScript

console.log(x); // Output: undefined

hoist(); // Output: Hoisting in JavaScript

// hoist2(); // TypeError: hoist2 is not a function
// hoist3(); // TypeError: hoist3 is not a function

var x = 10;

// Function Declaration
function hoist() {
    console.log("Hoisting in JavaScript");
}

// Function Expression
var hoist2 = function () {
    console.log("Function Expression");
};

// Arrow Function
var hoist3 = () => {
    console.log("Arrow Function");
};


/*
 * Hoisting in JavaScript:
 *
 * Hoisting is a JavaScript mechanism that allows variables
 * and function declarations to be accessed before their
 * actual declaration in the code.
 *
 * JavaScript creates an Execution Context in two phases:
 *
 * 1. Memory Creation Phase
 * 2. Code Execution Phase
 *
 * During the Memory Creation Phase:
 *
 * - Variables declared using 'var' are allocated memory
 *   and initialized with 'undefined'.
 *
 * - Function declarations are allocated memory along with
 *   their complete function definition.
 *
 * - Function expressions and arrow functions declared
 *   using 'var' behave like normal variables and are
 *   initialized with 'undefined'.
 *
 * During the Code Execution Phase:
 *
 * - JavaScript executes the code line by line.
 *
 * - console.log(x) prints undefined because x has not
 *   been assigned the value 10 yet.
 *
 * - hoist() executes successfully because its complete
 *   function definition is already available in memory.
 *
 * - hoist2() and hoist3() throw a TypeError if called
 *   before their initialization because undefined
 *   is not a function.
 *
 * Important Note:
 *
 * JavaScript does not physically move declarations to
 * the top of the code. Instead, it allocates memory
 * for them before the code execution begins.
 */
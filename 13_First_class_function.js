// Functions in JavaScript
// Function Statement, Function Expression, Anonymous Function,
// Named Function Expression, First-Class Function and Arrow Function


// =====================================================
// 1. Function Statement
// =====================================================

function a() {
    console.log("a called");
}

a(); // Output: a called


// =====================================================
// 2. Function Expression
// =====================================================

var b = function () {
    console.log("b called");
};

b(); // Output: b called


// =====================================================
// 3. Anonymous Function
// =====================================================

// function () {
//     console.log("Anonymous Function");
// }

// SyntaxError: Function statements require a function name

// Correct way to use an anonymous function:

var anonymous = function () {
    console.log("Anonymous Function");
};

anonymous(); // Output: Anonymous Function


// =====================================================
// 4. Function Declaration
// =====================================================

function greet() {
    console.log("Hello JavaScript");
}

greet(); // Output: Hello JavaScript

// Function Statement and Function Declaration
// refer to the same concept.


// =====================================================
// 5. Named Function Expression
// =====================================================

var z = function xyz() {
    console.log("xyz called");
};

// xyz(); // ReferenceError: xyz is not defined

z(); // Output: xyz called


// =====================================================
// 6. Function Returning Another Function
// =====================================================

var fun = function xyz() {
    return function () {
        console.log("Inner function called");
    };
};

fun()(); // Output: Inner function called

console.log(fun()());

// Output:
// Inner function called
// undefined


// =====================================================
// 7. First-Class Functions
// =====================================================

// Assigning a function to a variable

var first = function () {
    console.log("First-Class Function");
};

first();


// Passing a function as an argument

function second(callback) {
    callback();
}

second(function () {
    console.log("Function passed as an argument");
});


// Returning a function from another function

function third() {
    return function () {
        console.log("Function returned from another function");
    };
}

var result = third();

result();


// =====================================================
// 8. Arrow Function
// =====================================================

const arrow = () => {
    console.log("Arrow Function called");
};

arrow(); // Output: Arrow Function called


// Arrow function with parameters

const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20)); // Output: 30


// Arrow function with implicit return

const multiply = (a, b) => a * b;

console.log(multiply(10, 20)); // Output: 200



/*
 * =====================================================
 *              FUNCTIONS IN JAVASCRIPT
 * =====================================================
 *
 * A function is a reusable block of code designed
 * to perform a particular task.
 *
 * Functions help us achieve:
 *
 * - Code reusability
 * - Modularity
 * - Abstraction
 * - Better code organization
 * - Avoidance of code duplication
 *
 * In JavaScript, functions are also objects and
 * can be treated as values.
 *
 *
 * =====================================================
 *                 FUNCTION STATEMENT
 * =====================================================
 *
 * A function statement is a way of defining a
 * function using the function keyword followed
 * by a function name.
 *
 * Syntax:
 *
 * function functionName() {
 *     // Code
 * }
 *
 * Example:
 *
 * function a() {
 *     console.log("a called");
 * }
 *
 * a();
 *
 * Function statements are also known as
 * Function Declarations.
 *
 * Function declarations are hoisted with their
 * complete function definitions.
 *
 * Therefore, they can be invoked before their
 * declaration in the source code.
 *
 * Example:
 *
 * a(); // Output: a called
 *
 * function a() {
 *     console.log("a called");
 * }
 *
 *
 * =====================================================
 *                FUNCTION EXPRESSION
 * =====================================================
 *
 * When a function is used as an expression and
 * assigned to a variable, it is commonly called
 * a Function Expression.
 *
 * Example:
 *
 * var b = function () {
 *     console.log("b called");
 * };
 *
 * b();
 *
 * Here, the function is treated as a value and
 * assigned to variable b.
 *
 * Unlike function declarations, function expressions
 * assigned using var are not initialized with their
 * complete function definitions during the Memory
 * Creation Phase.
 *
 * During the Memory Creation Phase:
 *
 * b : undefined
 *
 * During the Code Execution Phase:
 *
 * b : function () { ... }
 *
 * Therefore, calling b() before its assignment
 * results in a TypeError.
 *
 *
 * =====================================================
 * FUNCTION STATEMENT VS FUNCTION EXPRESSION
 * =====================================================
 *
 * The major difference between a Function Statement
 * and a Function Expression is their hoisting behavior.
 *
 * Example:
 *
 * a(); // Output: a called
 *
 * b(); // TypeError: b is not a function
 *
 * function a() {
 *     console.log("a called");
 * }
 *
 * var b = function () {
 *     console.log("b called");
 * };
 *
 *
 * During the Memory Creation Phase:
 *
 * a : complete function definition
 * b : undefined
 *
 *
 * During the Code Execution Phase:
 *
 * Step 1:
 *
 * a() is invoked successfully because its complete
 * function definition is already available in memory.
 *
 * Step 2:
 *
 * b() is invoked.
 *
 * However, b currently contains undefined.
 *
 * JavaScript attempts to invoke undefined as
 * a function, which results in:
 *
 * TypeError: b is not a function
 *
 * The uncaught error stops the current execution.
 *
 * If the function expression is assigned using
 * let or const instead of var, accessing it before
 * initialization results in a ReferenceError
 * because of the Temporal Dead Zone.
 *
 *
 * =====================================================
 *                 ANONYMOUS FUNCTION
 * =====================================================
 *
 * An anonymous function is a function expression
 * without an explicit function name.
 *
 * Example:
 *
 * function () {
 *     console.log("Hello");
 * }
 *
 * An anonymous function cannot be used as a standalone
 * function declaration in ordinary JavaScript code.
 *
 * It results in a SyntaxError because a normal
 * function declaration requires a function name.
 *
 * Anonymous functions are commonly used as:
 *
 * 1. Function Expressions
 * 2. Callback Functions
 * 3. Returned Functions
 * 4. Event Handlers
 * 5. Immediately Invoked Function Expressions
 *
 * Example:
 *
 * setTimeout(function () {
 *     console.log("Timer completed");
 * }, 2000);
 *
 * Here, an anonymous function is passed as a
 * callback to setTimeout().
 *
 * Note:
 *
 * JavaScript may infer the name of an anonymous
 * function from the variable to which it is assigned.
 *
 *
 * =====================================================
 *                FUNCTION DECLARATION
 * =====================================================
 *
 * A Function Declaration is another name for
 * a Function Statement.
 *
 * Example:
 *
 * function greet() {
 *     console.log("Hello");
 * }
 *
 * Function declarations are initialized with their
 * complete function definitions before the execution
 * of their containing code.
 *
 * Function Statement = Function Declaration
 *
 *
 * =====================================================
 *              NAMED FUNCTION EXPRESSION
 * =====================================================
 *
 * A Named Function Expression is a function expression
 * that has its own explicit function name.
 *
 * Example:
 *
 * var z = function xyz() {
 *     console.log("xyz called");
 * };
 *
 * z();   // Output: xyz called
 * xyz(); // ReferenceError: xyz is not defined
 *
 * Why does xyz() throw a ReferenceError?
 *
 * During the Memory Creation Phase:
 *
 * z : undefined
 *
 * During the Code Execution Phase:
 *
 * z : function xyz() { ... }
 *
 * The variable z is available in the outer scope.
 *
 * However, the name xyz is available inside the
 * function's own scope, not in the outer scope.
 *
 * Therefore, the function can be invoked using z()
 * from outside, but not directly using xyz().
 *
 * Named Function Expressions are useful for:
 *
 * - Recursion
 * - Debugging
 * - Readable stack traces
 * - Self-referencing functions
 *
 * Example of recursion:
 *
 * var factorial = function fact(n) {
 *     if (n <= 1) {
 *         return 1;
 *     }
 *
 *     return n * fact(n - 1);
 * };
 *
 * console.log(factorial(5)); // Output: 120
 *
 * Here, fact() can be accessed inside its own
 * function body for recursive calls.
 *
 *
 * =====================================================
 *          FUNCTION RETURNING ANOTHER FUNCTION
 * =====================================================
 *
 * JavaScript allows a function to return another
 * function as its return value.
 *
 * Example:
 *
 * var b = function xyz() {
 *     return function () {
 *     };
 * };
 *
 * console.log(b()());
 *
 *
 * Step 1:
 *
 * b()
 *
 * The outer function is invoked and returns
 * an anonymous function.
 *
 *
 * Step 2:
 *
 * b()()
 *
 * The second pair of parentheses invokes the
 * returned anonymous function.
 *
 *
 * Step 3:
 *
 * Since the inner function does not explicitly
 * return any value, it returns undefined.
 *
 *
 * Step 4:
 *
 * console.log(b()());
 *
 * Output: undefined
 *
 *
 * We can also write the same code as:
 *
 * var returnedFunction = b();
 *
 * var result = returnedFunction();
 *
 * console.log(result); // undefined
 *
 * This behavior is possible because functions
 * are first-class values in JavaScript.
 *
 *
 * =====================================================
 *               PARAMETERS VS ARGUMENTS
 * =====================================================
 *
 * Parameters are the variables declared in the
 * function definition.
 *
 * Arguments are the actual values passed to a
 * function when it is invoked.
 *
 * Example:
 *
 * function add(a, b) {
 *     return a + b;
 * }
 *
 * add(10, 20);
 *
 * Parameters: a, b
 * Arguments : 10, 20
 *
 * During function invocation, the parameters
 * are initialized with their corresponding arguments.
 *
 * JavaScript also allows functions to be passed
 * as arguments to other functions.
 *
 *
 * =====================================================
 *                FIRST-CLASS FUNCTIONS
 * =====================================================
 *
 * Functions in JavaScript are known as First-Class
 * Functions because they can be treated like
 * other values.
 *
 * The ability to use functions as values is known
 * as the first-class nature of functions.
 *
 * Functions can be:
 *
 * 1. Assigned to variables.
 *
 * 2. Passed as arguments to other functions.
 *
 * 3. Returned from other functions.
 *
 * 4. Stored inside arrays.
 *
 * 5. Stored as properties of objects.
 *
 *
 * Example 1: Assigning a function to a variable
 *
 * var greet = function () {
 *     console.log("Hello");
 * };
 *
 * greet();
 *
 *
 * Example 2: Passing a function as an argument
 *
 * function a(callback) {
 *     callback();
 * }
 *
 * function b() {
 *     console.log("b called");
 * }
 *
 * a(b);
 *
 * Here, function b is passed as an argument
 * to function a.
 *
 *
 * Example 3: Returning a function
 *
 * function a() {
 *     return function b() {
 *         console.log("b called");
 *     };
 * }
 *
 * var result = a();
 *
 * result();
 *
 *
 * Example 4: Storing functions inside an array
 *
 * const functions = [
 *     function () {
 *         console.log("First Function");
 *     },
 *     function () {
 *         console.log("Second Function");
 *     }
 * ];
 *
 * functions[0]();
 * functions[1]();
 *
 *
 * Example 5: Storing a function inside an object
 *
 * const obj = {
 *     greet: function () {
 *         console.log("Hello");
 *     }
 * };
 *
 * obj.greet();
 *
 * The first-class nature of functions is the
 * foundation of many important JavaScript concepts:
 *
 * - Callback Functions
 * - Higher-Order Functions
 * - Closures
 * - Functional Programming
 * - Event Handling
 * - Currying
 *
 *
 * =====================================================
 *              HIGHER-ORDER FUNCTIONS
 * =====================================================
 *
 * A Higher-Order Function is a function that:
 *
 * 1. Accepts another function as an argument.
 *                 OR
 * 2. Returns another function.
 *                 OR
 * 3. Performs both operations.
 *
 * Example:
 *
 * function calculate(a, b, operation) {
 *     return operation(a, b);
 * }
 *
 * function add(a, b) {
 *     return a + b;
 * }
 *
 * console.log(calculate(10, 20, add));
 *
 * Output: 30
 *
 * Here:
 *
 * calculate() : Higher-Order Function
 * add()       : Callback Function
 *
 * Common built-in Higher-Order Functions:
 *
 * - map()
 * - filter()
 * - reduce()
 * - forEach()
 *
 *
 * =====================================================
 *                  ARROW FUNCTIONS
 * =====================================================
 *
 * Arrow Functions were introduced in ES6
 * (ECMAScript 2015).
 *
 * They provide a shorter syntax for writing
 * function expressions.
 *
 * Normal Function Expression:
 *
 * const add = function (a, b) {
 *     return a + b;
 * };
 *
 * Arrow Function:
 *
 * const add = (a, b) => {
 *     return a + b;
 * };
 *
 * Arrow Function with Implicit Return:
 *
 * const add = (a, b) => a + b;
 *
 *
 * Arrow Function with a Single Parameter:
 *
 * const square = n => n * n;
 *
 * console.log(square(5)); // 25
 *
 *
 * Arrow Function without Parameters:
 *
 * const greet = () => console.log("Hello");
 *
 * greet();
 *
 *
 * Characteristics of Arrow Functions:
 *
 * 1. Provide shorter and cleaner syntax.
 *
 * 2. Do not have their own this binding.
 *
 * 3. Inherit this from the surrounding lexical scope.
 *
 * 4. Do not have their own arguments object.
 *
 * 5. Cannot be used as constructor functions.
 *
 * 6. Cannot be invoked using the new keyword.
 *
 * 7. Do not have their own prototype property
 *    for constructing instances.
 *
 * 8. Support implicit return for expression bodies.
 *
 *
 * =====================================================
 *          ARROW FUNCTIONS AND this KEYWORD
 * =====================================================
 *
 * Regular functions have a this binding whose value
 * generally depends on how the function is invoked.
 *
 * Arrow functions do not create their own this binding.
 *
 * Instead, they inherit this from their surrounding
 * lexical environment.
 *
 * Example:
 *
 * const student = {
 *     name: "Prakash",
 *
 *     greet: function () {
 *
 *         const arrow = () => {
 *             console.log(this.name);
 *         };
 *
 *         arrow();
 *     }
 * };
 *
 * student.greet(); // Output: Prakash
 *
 * The arrow function inherits this from the
 * surrounding greet() function.
 *
 *
 * =====================================================
 *                IMPORTANT POINTS
 * =====================================================
 *
 * 1. Function Statement and Function Declaration
 *    refer to the same concept.
 *
 * 2. Function Declarations are hoisted with their
 *    complete function definitions.
 *
 * 3. Function Expressions can be assigned to variables.
 *
 * 4. Function Expressions assigned using var are
 *    initially initialized with undefined.
 *
 * 5. Anonymous Functions do not have an explicit name.
 *
 * 6. Named Function Expressions have an internal name
 *    accessible within their own function scope.
 *
 * 7. Functions can be passed as arguments.
 *
 * 8. Functions can be returned from other functions.
 *
 * 9. JavaScript treats functions as first-class values.
 *
 * 10. Higher-Order Functions accept or return functions.
 *
 * 11. Arrow Functions were introduced in ES6.
 *
 * 12. Arrow Functions inherit this lexically.
 *
 * 13. Functions without an explicit return statement
 *     return undefined by default.
 *
 * 14. Every ordinary function invocation creates
 *     a new Function Execution Context.
 *
 */
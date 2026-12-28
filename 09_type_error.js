// ReferenceError, TypeError and SyntaxError in JavaScript

// =====================================================
// 1. ReferenceError
// =====================================================

// console.log(x); // ReferenceError: x is not defined

// console.log(a); // ReferenceError: Cannot access 'a' before initialization
let a = 10;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
const b = 20;

console.log(c); // undefined (Not a ReferenceError)
var c = 30;


// =====================================================
// 2. TypeError
// =====================================================

const num = 100;

// num = 200; // TypeError: Assignment to constant variable

var fun = 10;

// fun(); // TypeError: fun is not a function

let obj = null;

// console.log(obj.name); // TypeError: Cannot read properties of null


// =====================================================
// 3. SyntaxError
// =====================================================

let x = 10;

// let x = 20; // SyntaxError: Identifier 'x' has already been declared

// const y; // SyntaxError: Missing initializer in const declaration

// let z = ; // SyntaxError: Unexpected token ';'

// console.log("Hello"; // SyntaxError: Missing closing parenthesis


/*
 * =====================================================
 *               ERRORS IN JAVASCRIPT
 * =====================================================
 *
 * JavaScript provides different types of errors to
 * identify problems in a program.
 *
 * Three commonly encountered errors are:
 *
 * 1. ReferenceError
 * 2. TypeError
 * 3. SyntaxError
 *
 *
 * =====================================================
 *                  REFERENCE ERROR
 * =====================================================
 *
 * A ReferenceError occurs when JavaScript attempts
 * to access a variable that does not exist in the
 * accessible scope or has not been initialized yet.
 *
 * There are two common situations:
 *
 * 1. Accessing an undeclared variable.
 *
 *    console.log(x);
 *
 *    ReferenceError: x is not defined
 *
 *    JavaScript searches for x in the current
 *    Lexical Environment and its outer environments.
 *
 *    If x is not found anywhere in the Scope Chain,
 *    JavaScript throws a ReferenceError.
 *
 *
 * 2. Accessing a variable in the Temporal Dead Zone.
 *
 *    console.log(a);
 *    let a = 10;
 *
 *    ReferenceError: Cannot access 'a' before
 *    initialization.
 *
 *    During the Memory Creation Phase, memory is
 *    allocated for let and const variables, but
 *    their bindings remain uninitialized.
 *
 *    Accessing these variables before initialization
 *    results in a ReferenceError.
 *
 *
 * Important Note:
 *
 *    console.log(a);
 *    var a = 10;
 *
 *    Output: undefined
 *
 *    This is not a ReferenceError because var is
 *    initialized with undefined during the Memory
 *    Creation Phase.
 *
 *
 * =====================================================
 *                     TYPE ERROR
 * =====================================================
 *
 * A TypeError occurs when an operation is performed
 * on a value that does not support that operation,
 * or when an operation violates a type-related rule.
 *
 * Common situations:
 *
 * 1. Reassigning a const variable.
 *
 *    const a = 10;
 *    a = 20;
 *
 *    TypeError: Assignment to constant variable
 *
 *    The variable exists and is initialized, but
 *    reassignment is not permitted.
 *
 *
 * 2. Calling a variable that is not a function.
 *
 *    var a = 10;
 *    a();
 *
 *    TypeError: a is not a function
 *
 *
 * 3. Calling a function expression before its
 *    initialization.
 *
 *    greet();
 *
 *    var greet = function() {
 *        console.log("Hello");
 *    };
 *
 *    TypeError: greet is not a function
 *
 *    During the Memory Creation Phase:
 *
 *    greet : undefined
 *
 *    During the Code Execution Phase, JavaScript
 *    attempts to call undefined as a function.
 *
 *
 * 4. Accessing a property of null or undefined.
 *
 *    let obj = null;
 *    console.log(obj.name);
 *
 *    TypeError: Cannot read properties of null
 *
 *
 * =====================================================
 *                    SYNTAX ERROR
 * =====================================================
 *
 * A SyntaxError occurs when JavaScript code violates
 * the grammatical rules of the JavaScript language.
 *
 * Syntax errors in source code are generally detected
 * during parsing, before the code starts executing.
 *
 * Common situations:
 *
 * 1. Redeclaring a let variable in the same scope.
 *
 *    let a = 10;
 *    let a = 20;
 *
 *    SyntaxError: Identifier 'a' has already
 *    been declared.
 *
 *
 * 2. Redeclaring a const variable in the same scope.
 *
 *    const a = 10;
 *    const a = 20;
 *
 *    SyntaxError: Identifier 'a' has already
 *    been declared.
 *
 *
 * 3. Declaring const without an initializer.
 *
 *    const a;
 *
 *    SyntaxError: Missing initializer in const
 *    declaration.
 *
 *
 * 4. Missing parentheses or invalid syntax.
 *
 *    console.log("Hello";
 *
 *    SyntaxError: Missing closing parenthesis.
 *
 *
 * =====================================================
 *          ERRORS AND EXECUTION CONTEXT
 * =====================================================
 *
 * Consider the following stages of JavaScript execution:
 *
 * 1. Parsing
 * 2. Memory Creation Phase
 * 3. Code Execution Phase
 *
 *
 * Parsing:
 *
 * JavaScript checks the grammatical structure of
 * the source code.
 *
 * Syntax errors in the source code can prevent
 * the entire script from executing.
 *
 *
 * Memory Creation Phase:
 *
 * JavaScript creates bindings for variables and
 * function declarations.
 *
 * var       : undefined
 * let       : uninitialized
 * const     : uninitialized
 * function  : complete function definition
 *
 *
 * Code Execution Phase:
 *
 * JavaScript executes instructions.
 *
 * ReferenceError can occur when JavaScript cannot
 * resolve a variable or access an uninitialized binding.
 *
 * TypeError can occur when JavaScript attempts to
 * perform an invalid operation on a value or binding.
 *
 *
 * =====================================================
 *                 IMPORTANT POINTS
 * =====================================================
 *
 * 1. ReferenceError is related to variable resolution
 *    or accessing uninitialized bindings.
 *
 * 2. TypeError is related to invalid operations on
 *    values or bindings.
 *
 * 3. SyntaxError is related to invalid JavaScript syntax.
 *
 * 4. Accessing let and const during the Temporal Dead
 *    Zone results in a ReferenceError.
 *
 * 5. Reassigning a const variable results in a TypeError.
 *
 * 6. Redeclaring let or const in the same scope
 *    results in a SyntaxError.
 *
 * 7. Declaring const without an initializer results
 *    in a SyntaxError.
 *
 * 8. Calling undefined as a function results
 *    in a TypeError.
 *
 * 9. Accessing a hoisted var variable before its
 *    assignment returns undefined, not an error.
 *
 * 10. An uncaught runtime error stops the current
 *     execution flow.
 *
 * 11. A SyntaxError can also occur at runtime when
 *     parsing dynamic content, such as JSON.parse()
 *     or eval().
 *
 */
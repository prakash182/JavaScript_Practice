// var, let and const in JavaScript

// =====================================================
// 1. var Keyword
// =====================================================

var x = 10;
var x = 20; // Redeclaration is allowed
x = 30;     // Reassignment is allowed

console.log(x); // Output: 30


// =====================================================
// 2. let Keyword
// =====================================================

let a = 100;

// let a = 200; // SyntaxError: Identifier 'a' has already been declared

a = 200; // Reassignment is allowed

console.log(a); // Output: 200

let num; // Declaration without initialization is allowed

console.log(num); // Output: undefined

num = 20;

console.log(num); // Output: 20


// =====================================================
// 3. const Keyword
// =====================================================

const b = 111;

console.log(b); // Output: 111

// const b = 222; // SyntaxError: Identifier 'b' has already been declared

// b = 222; // TypeError: Assignment to constant variable

// const c; // SyntaxError: Missing initializer in const declaration

const c = 40;

console.log(c); // Output: 40


/*
 * =====================================================
 *           var, let and const IN JAVASCRIPT
 * =====================================================
 *
 * JavaScript provides three keywords to declare variables:
 *
 * 1. var
 * 2. let
 * 3. const
 *
 * The var keyword has existed since the early versions
 * of JavaScript.
 *
 * The let and const keywords were introduced in ES6
 * (ECMAScript 2015).
 *
 * They differ in terms of:
 *
 * - Declaration
 * - Redeclaration
 * - Reassignment
 * - Initialization
 * - Scope
 * - Hoisting
 * - Temporal Dead Zone
 *
 *
 * =====================================================
 *                  var KEYWORD
 * =====================================================
 *
 * The var keyword is used to declare function-scoped
 * or globally scoped variables.
 *
 * Characteristics of var:
 *
 * 1. Redeclaration is allowed in the same scope.
 *
 *    var a = 10;
 *    var a = 20;
 *
 * 2. Reassignment is allowed.
 *
 *    a = 30;
 *
 * 3. Declaration without initialization is allowed.
 *
 *    var a;
 *
 * 4. Variables declared using var are hoisted and
 *    initialized with undefined during the Memory
 *    Creation Phase.
 *
 * 5. var is function-scoped, not block-scoped.
 *
 * 6. A top-level var declaration in a classic browser
 *    script becomes a property of the window object.
 *
 *
 * =====================================================
 *                  let KEYWORD
 * =====================================================
 *
 * The let keyword is used to declare block-scoped
 * variables whose values can be reassigned.
 *
 * Characteristics of let:
 *
 * 1. Redeclaration is not allowed in the same scope.
 *
 *    let a = 10;
 *    let a = 20; // SyntaxError
 *
 * 2. Reassignment is allowed.
 *
 *    let a = 10;
 *    a = 20;
 *
 * 3. Declaration without initialization is allowed.
 *
 *    let a;
 *    a = 20;
 *
 * 4. Variables declared using let are also hoisted,
 *    but they remain uninitialized until their
 *    declaration is executed.
 *
 * 5. Accessing let variables before their declaration
 *    results in a ReferenceError.
 *
 * 6. let is block-scoped.
 *
 * 7. A global let declaration does not become a
 *    property of the window object.
 *
 *
 * =====================================================
 *                 const KEYWORD
 * =====================================================
 *
 * The const keyword is used to declare block-scoped
 * variables whose bindings cannot be reassigned.
 *
 * Characteristics of const:
 *
 * 1. Redeclaration is not allowed in the same scope.
 *
 *    const a = 10;
 *    const a = 20; // SyntaxError
 *
 * 2. Reassignment is not allowed.
 *
 *    const a = 10;
 *    a = 20; // TypeError
 *
 * 3. Initialization is mandatory at the time of
 *    declaration for an ordinary const declaration.
 *
 *    const a; // SyntaxError
 *
 *    Correct way:
 *
 *    const a = 10;
 *
 * 4. Variables declared using const are also hoisted,
 *    but they remain uninitialized until their
 *    declaration is executed.
 *
 * 5. Accessing const variables before initialization
 *    results in a ReferenceError.
 *
 * 6. const is block-scoped.
 *
 * 7. A global const declaration does not become a
 *    property of the window object.
 *
 *
 * =====================================================
 *       HOISTING AND MEMORY CREATION PHASE
 * =====================================================
 *
 * Consider the following example:
 *
 * console.log(x);
 * console.log(y);
 * console.log(z);
 *
 * var x = 10;
 * let y = 20;
 * const z = 30;
 *
 * During the Memory Creation Phase:
 *
 * x : undefined
 * y : uninitialized
 * z : uninitialized
 *
 * JavaScript creates bindings for all three variables
 * before executing the code.
 *
 * However, var is initialized with undefined, whereas
 * let and const remain uninitialized.
 *
 *
 * During the Code Execution Phase:
 *
 * console.log(x); // undefined
 * console.log(y); // ReferenceError
 * console.log(z); // ReferenceError if reached separately
 *
 * The first ReferenceError stops normal execution,
 * so the remaining statements are not executed.
 *
 *
 * =====================================================
 *              TEMPORAL DEAD ZONE (TDZ)
 * =====================================================
 *
 * The Temporal Dead Zone is the period between the
 * creation of a let or const binding and its
 * initialization.
 *
 * During this period, the variable exists in its
 * lexical environment but cannot be accessed.
 *
 * Example:
 *
 * console.log(a); // ReferenceError
 *
 * let a = 10;
 *
 * console.log(a); // 10, if execution reaches this line
 *
 * The variable a remains in the Temporal Dead Zone
 * until its declaration is executed.
 *
 * var does not have this Temporal Dead Zone behavior
 * because it is initialized with undefined during
 * the Memory Creation Phase.
 *
 *
 * =====================================================
 *          FUNCTION SCOPE VS BLOCK SCOPE
 * =====================================================
 *
 * A block is a group of statements enclosed within
 * curly braces {}.
 *
 * Example:
 *
 * {
 *     var p = 10;
 *     let q = 20;
 *     const r = 30;
 * }
 *
 * console.log(p); // 10
 * console.log(q); // ReferenceError
 * console.log(r); // ReferenceError if reached separately
 *
 * The variable p can be accessed outside the block
 * because var is not block-scoped.
 *
 * However, q and r cannot be accessed outside the
 * block because let and const are block-scoped.
 *
 *
 * =====================================================
 *          CONST WITH OBJECTS AND ARRAYS
 * =====================================================
 *
 * The const keyword prevents reassignment of the
 * variable binding, but it does not make objects
 * and arrays immutable.
 *
 * Example:
 *
 * const student = {
 *     name: "Prakash",
 *     age: 24
 * };
 *
 * student.age = 25; // Allowed
 *
 * console.log(student.age); // 25
 *
 * student = {}; // TypeError
 *
 *
 * Similarly, with arrays:
 *
 * const arr = [10, 20, 30];
 *
 * arr.push(40); // Allowed
 *
 * console.log(arr); // [10, 20, 30, 40]
 *
 * arr = [50, 60]; // TypeError
 *
 * We can modify the contents of an object or array,
 * but we cannot reassign the const variable itself.
 *
 *
 * =====================================================
 *              IMPORTANT POINTS
 * =====================================================
 *
 * 1. var is function-scoped, while let and const
 *    are block-scoped.
 *
 * 2. All three keywords undergo hoisting.
 *
 * 3. var is initialized with undefined during
 *    the Memory Creation Phase.
 *
 * 4. let and const remain uninitialized until
 *    their declarations are executed.
 *
 * 5. let and const experience the Temporal Dead Zone.
 *
 * 6. var allows redeclaration and reassignment.
 *
 * 7. let allows reassignment but not redeclaration
 *    in the same scope.
 *
 * 8. const allows neither redeclaration nor reassignment
 *    in the same scope.
 *
 * 9. const requires initialization at declaration
 *    in ordinary variable declarations.
 *
 * 10. const does not make objects and arrays immutable.
 *
 * 11. Prefer const by default, use let when reassignment
 *     is required, and avoid var in modern JavaScript
 *     unless there is a specific reason to use it.
 *
 */
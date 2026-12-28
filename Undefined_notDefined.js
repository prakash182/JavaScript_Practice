
// ======================================================
//           UNDEFINED vs NOT DEFINED IN JAVASCRIPT
// ======================================================

// JavaScript is a special language in which memory is
// allocated to variables and functions even before
// executing the code.

// When the Global Execution Context (GEC) is created,
// JavaScript executes the code in two phases:

// 1. Memory Creation Phase
// 2. Code Execution Phase


// ======================================================
// 1. Understanding undefined
// ======================================================

console.log(a); // undefined

var a = 10;

console.log(a); // 10

// Memory Creation Phase:
// ----------------------
// JavaScript allocates memory to variable 'a' and
// assigns a special value called undefined.

// Memory:
// a: undefined

// Code Execution Phase:
// ---------------------
// When the first console.log(a) is executed,
// the value of 'a' is undefined.

// When var a = 10 is executed, undefined is replaced
// with the actual value 10.

// Memory:
// a: 10

// Therefore, the second console.log(a) prints 10.

// undefined is a special value in JavaScript that
// indicates a variable exists but has not been
// assigned a value yet.


// ======================================================
// 2. Understanding not defined
// ======================================================

// console.log(x); // ReferenceError: x is not defined

// During the Memory Creation Phase, JavaScript does
// not allocate memory to 'x' because it has not
// been declared anywhere in the accessible scope.

// When JavaScript tries to access 'x', it cannot
// find it in the accessible scope.

// Therefore, it throws a ReferenceError.

// Note:
// The above statement is commented out because an
// uncaught ReferenceError stops further execution.


// ======================================================
// 3. Checking whether a variable is undefined
// ======================================================

var b;

if (b === undefined) {
    console.log("b is undefined");
} else {
    console.log("b is defined");
}

// Output: b is undefined

// Memory is allocated to 'b', but no value
// has been assigned to it.

b = 100;

if (b === undefined) {
    console.log("b is undefined");
} else {
    console.log("b is defined");
}

// Output: b is defined

// Now 'b' contains the value 100 instead of undefined.


// ======================================================
// 4. undefined is not equal to empty or zero
// ======================================================

var p;
var q = 0;
var r = "";
var s = null;

console.log(p); // undefined
console.log(q); // 0
console.log(r); // Empty string
console.log(s); // null

console.log(p === q); // false
console.log(p === r); // false
console.log(p === s); // false

// undefined is a special primitive value.
// It is not the same as zero, an empty string or null.


// ======================================================
// 5. JavaScript is a Loosely Typed Language
// ======================================================

// JavaScript is a loosely typed and dynamically
// typed programming language.

// We do not need to explicitly specify the data type
// of a variable while declaring it.

// A variable can hold different types of values
// at different points during program execution.

var value;

console.log(value);        // undefined
console.log(typeof value); // "undefined"

value = 10;

console.log(value);        // 10
console.log(typeof value); // "number"

value = "Hello JavaScript";

console.log(value);        // Hello JavaScript
console.log(typeof value); // "string"

value = true;

console.log(value);        // true
console.log(typeof value); // "boolean"

value = { name: "Prakash" };

console.log(value);        // { name: "Prakash" }
console.log(typeof value); // "object"

// The same variable 'value' can hold different
// types of values during code execution.

// This behavior is known as Dynamic Typing.

// JavaScript is also called loosely typed because
// it allows implicit type conversion (type coercion).

console.log(10 + "20"); // "1020"
console.log("10" - 5);  // 5


// ======================================================
// 6. JavaScript vs Statically Typed Languages
// ======================================================

// In C++:

// int num = 10;
// num = "Hello"; // Compilation error

// In JavaScript:

var num = 10;
num = "Hello"; // Valid
num = true;    // Valid

// In C++, the variable's declared type is fixed.

// In JavaScript, types are associated with values,
// and variables can hold values of different types.


// ======================================================
// 7. Should we manually assign undefined?
// ======================================================

var data = undefined;

// This is valid JavaScript, but generally we should
// avoid explicitly assigning undefined when we want
// to represent an intentionally empty value.

// Instead, we can use null.

var user = null;

// undefined generally represents a missing value.

// null generally represents the intentional
// absence of a value.


// ======================================================
// 8. typeof with undefined and not defined
// ======================================================

var result;

console.log(typeof result); // "undefined"

console.log(typeof xyz);    // "undefined"

// Even though xyz has not been declared, typeof
// returns the string "undefined" instead of throwing
// a ReferenceError for an undeclared identifier.

// console.log(xyz); // ReferenceError

// Note: typeof can still throw a ReferenceError
// for let/const variables in the Temporal Dead Zone.


// ======================================================
//                   KEY TAKEAWAYS
// ======================================================

// 1. undefined is a primitive value in JavaScript.

// 2. A var variable is initially assigned undefined
//    during the Memory Creation Phase.

// 3. Accessing an undeclared identifier normally
//    results in a ReferenceError.

// 4. undefined and not defined are different concepts.

// 5. JavaScript is dynamically typed because variables
//    can hold values of different data types.

// 6. JavaScript is loosely typed because it supports
//    implicit type conversion.

// 7. undefined is not the same as null, 0 or "".

// ======================================================

// ==========================================
// Block Scope and Shadowing in JavaScript
// ==========================================

// A block is a group of statements enclosed
// within curly braces {}.

// Block scope determines which variables can
// be accessed inside a particular block.

// var is function-scoped or globally scoped.
// let and const are block-scoped.


// ==========================================
// 1. Block Scope
// ==========================================

var a = 100;

{
    var a = 200;
    let b = 300;
    const c = 400;

    console.log(a); // 200
    console.log(b); // 300
    console.log(c); // 400
}

console.log(a); // 200

// console.log(b); // ReferenceError: b is not defined
// console.log(c); // ReferenceError: c is not defined

// var does not have block scope.
// Both declarations of a refer to the same variable.
// Therefore, its value changes from 100 to 200.

// let and const have their own block scope.
// They cannot be accessed outside the block.


// ==========================================
// 2. Shadowing with let
// ==========================================

let x = 100;

{
    let x = 200;

    console.log(x); // 200
}

console.log(x); // 100

// The inner variable x shadows the outer variable x.
// Both variables have separate memory bindings.
// Changing the inner x does not affect the outer x.


// ==========================================
// 3. Shadowing with const
// ==========================================

const y = 100;

{
    const y = 200;

    console.log(y); // 200
}

console.log(y); // 100

// const also supports block-level shadowing.
// The inner and outer variables are independent.


// ==========================================
// 4. Shadowing with var in Function Scope
// ==========================================

var num = 100;

function example() {
    var num = 200;

    console.log(num); // 200
}

example();

console.log(num); // 100

// var supports shadowing inside a function
// because var is function-scoped.


// ==========================================
// 5. Illegal Shadowing
// ==========================================

// let p = 100;

// {
//     var p = 200;
// }

// SyntaxError: Identifier 'p' has already been declared

// This is illegal shadowing because var is not
// block-scoped and conflicts with the outer let.


// ==========================================
// 6. Legal Shadowing
// ==========================================

var q = 100;

{
    let q = 200;

    console.log(q); // 200
}

console.log(q); // 100

// Shadowing var using let inside a block is legal
// because let has its own block scope.


// ==========================================
// 7. Block Scope and Lexical Scope
// ==========================================

const m = 10;

{
    const n = 20;

    {
        const o = 30;

        console.log(m); // 10
        console.log(n); // 20
        console.log(o); // 30
    }
}

// An inner block can access variables from its
// outer lexical environment.

// An outer block cannot access variables
// declared inside an inner block.
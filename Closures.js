// ==========================================
// Closures in JavaScript
// ==========================================

// A closure is the combination of a function
// and its lexical environment.

// A closure allows a function to access variables
// from its outer scope, even after the outer
// function has finished its execution.


// ==========================================
// 1. Basic Example of Closure
// ==========================================

function x() {
    var a = 10;

    return function y() {
        console.log(a);
    }
}

var z = x();

console.log(z); // function y() { console.log(a); }

z(); // 10

// When x() is called, it creates a variable a
// and returns the function y.

// After x() completes its execution, its execution
// context is removed from the call stack.

// However, function y still remembers the variable a
// because of closure.

// Function y forms a closure with its lexical
// environment.


// ==========================================
// 2. Closure Remembers Variable Bindings
// ==========================================

function x1() {
    var a = 10;

    function y() {
        console.log(a);
    }

    a = 100;

    return y;
}

var z1 = x1();

console.log(z1); // function y() { console.log(a); }

z1(); // 100

// A closure does not remember only the initial
// value of a variable.

// It retains access to the variable's binding.

// Initially, a = 10.
// Before returning function y, a becomes 100.

// Therefore, when z1() is executed,
// it prints 100 instead of 10.


// ==========================================
// 3. Closure with Multiple Lexical Environments
// ==========================================

function z2() {
    var b = 100;

    function x() {
        var a = 10;

        function y() {
            console.log(a, b);
        }

        y();
    }

    x();
}

z2(); // 10 100

// Function y has access to its own lexical
// environment and its outer lexical environments.

// Function y can access variable a from function x.
// Function y can access variable b from function z2.

// JavaScript searches for variables through
// the scope chain.

// Scope Chain:
// y() -> x() -> z2() -> Global Scope


// ==========================================
// 4. Closure for Data Privacy
// ==========================================

function counter() {
    let count = 0;

    return function increment() {
        count++;
        console.log(count);
    }
}

const incrementCounter = counter();

incrementCounter(); // 1
incrementCounter(); // 2
incrementCounter(); // 3

// Even after counter() finishes execution,
// increment() remembers the count variable.

// The count variable cannot be accessed directly
// from outside the counter function.

// Closures help achieve data privacy and
// data encapsulation.


// ==========================================
// 5. Independent Closures
// ==========================================

const counter1 = counter();
const counter2 = counter();

counter1(); // 1
counter1(); // 2
counter1(); // 3

counter2(); // 1
counter2(); // 2

// Every invocation of counter() creates
// a new lexical environment.

// counter1 and counter2 maintain their own
// independent count variables.


// ==========================================
// Applications of Closures
// ==========================================

// 1. Data hiding and encapsulation
// 2. Module design pattern
// 3. Function currying
// 4. Memoization
// 5. Maintaining state
// 6. setTimeout and asynchronous programming
// 7. Event handlers
// 8. Debouncing and throttling


// ==========================================
// Disadvantages of Closures
// ==========================================

// 1. Closures may retain variables in memory
//    even after the outer function has completed.

// 2. Unnecessary closures may increase memory usage.

// 3. Retaining unused references may cause
//    memory leaks.

// Once a closure and its retained data are no longer
// reachable, they can be garbage collected.
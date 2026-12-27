// Execution Context in JavaScript
// How Functions and Variables are initialized and executed

var x = 1;

a();
b();

console.log(x); // Output: 1

function a() {
    var x = 10;
    console.log(x); // Output: 10
}

function b() {
    var x = 100;
    console.log(x); // Output: 100
}

/*
 * Output:
 * 10
 * 100
 * 1
 */


/*
 * =====================================================
 *          EXECUTION CONTEXT IN JAVASCRIPT
 * =====================================================
 *
 * Whenever a JavaScript program runs, a Global Execution
 * Context (GEC) is created.
 *
 * Everything in JavaScript happens inside an Execution
 * Context.
 *
 * An Execution Context has two components:
 *
 * 1. Memory Component (Variable Environment)
 *    - Stores variables and function definitions
 *      in the form of key-value pairs.
 *
 * 2. Code Component (Thread of Execution)
 *    - Executes JavaScript code line by line.
 *
 *
 * An Execution Context is created in two phases:
 *
 * 1. Memory Creation Phase
 * 2. Code Execution Phase
 *
 *
 * =====================================================
 * STEP 1: GLOBAL EXECUTION CONTEXT CREATION
 * =====================================================
 *
 * Phase 1: Memory Creation Phase
 *
 * JavaScript allocates memory for all variables and
 * function declarations in the global scope.
 *
 * - Variable x is initialized with undefined.
 * - Function a is stored with its complete definition.
 * - Function b is stored with its complete definition.
 *
 * Global Memory:
 *
 * x : undefined
 * a : function a() { ... }
 * b : function b() { ... }
 *
 * At this point, no function has been executed.
 *
 *
 * Phase 2: Code Execution Phase
 *
 * JavaScript starts executing the code line by line.
 *
 * var x = 1;
 *
 * The value of x is updated from undefined to 1.
 *
 * Global Memory:
 *
 * x : 1
 * a : function a() { ... }
 * b : function b() { ... }
 *
 *
 * =====================================================
 * STEP 2: FUNCTION a() EXECUTION
 * =====================================================
 *
 * When JavaScript encounters a(), a new Function
 * Execution Context (FEC) is created.
 *
 * This execution context is pushed onto the Call Stack.
 *
 * Phase 1: Memory Creation Phase
 *
 * Memory is allocated for the local variable x.
 *
 * Local Memory of a():
 *
 * x : undefined
 *
 *
 * Phase 2: Code Execution Phase
 *
 * var x = 10;
 *
 * The local variable x is updated from undefined to 10.
 *
 * Local Memory:
 *
 * x : 10
 *
 * console.log(x);
 *
 * Output: 10
 *
 * JavaScript accesses the local variable x instead
 * of the global variable x.
 *
 * After the function completes its execution, its
 * execution context is removed from the Call Stack.
 *
 * Control returns to the Global Execution Context.
 *
 * The global variable x is still 1.
 *
 *
 * =====================================================
 * STEP 3: FUNCTION b() EXECUTION
 * =====================================================
 *
 * When JavaScript encounters b(), another new Function
 * Execution Context is created.
 *
 * This execution context is pushed onto the Call Stack.
 *
 * Phase 1: Memory Creation Phase
 *
 * Memory is allocated for the local variable x.
 *
 * Local Memory of b():
 *
 * x : undefined
 *
 *
 * Phase 2: Code Execution Phase
 *
 * var x = 100;
 *
 * The local variable x is updated from undefined to 100.
 *
 * Local Memory:
 *
 * x : 100
 *
 * console.log(x);
 *
 * Output: 100
 *
 * After completing the execution of function b(),
 * its execution context is removed from the Call Stack.
 *
 * Control returns to the Global Execution Context.
 *
 * The global variable x is still 1.
 *
 *
 * =====================================================
 * STEP 4: GLOBAL VARIABLE EXECUTION
 * =====================================================
 *
 * JavaScript encounters:
 *
 * console.log(x);
 *
 * Since this statement is outside both functions,
 * JavaScript accesses the global variable x.
 *
 * Global Memory:
 *
 * x : 1
 *
 * Output: 1
 *
 * After the entire synchronous program finishes,
 * the Global Execution Context is popped from
 * the Call Stack.
 *
 *
 * =====================================================
 *                 IMPORTANT POINTS
 * =====================================================
 *
 * 1. Whenever a JavaScript program starts, a Global
 *    Execution Context is created.
 *
 * 2. Whenever a function is invoked, a new Function
 *    Execution Context is created.
 *
 * 3. Every function has its own local variable
 *    environment.
 *
 * 4. Variables declared using var are initialized with
 *    undefined during the Memory Creation Phase.
 *
 * 5. Function declarations are stored with their
 *    complete function definitions.
 *
 * 6. Local variables do not modify global variables
 *    when they are declared separately inside functions.
 *
 * 7. When a local variable has the same name as a global
 *    variable, it shadows the global variable.
 *    This concept is known as Variable Shadowing.
 *
 * 8. The Call Stack manages the order of execution
 *    contexts using the LIFO principle.
 *
 *    LIFO: Last In, First Out.
 *
 * 9. After a function finishes its execution, its
 *    execution context is popped from the Call Stack.
 *
 * 10. JavaScript executes synchronous code line by line
 *     using a single thread of execution.
 *
 */
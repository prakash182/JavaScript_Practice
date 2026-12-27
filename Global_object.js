// Global Object, Window Object and 'this' Keyword in JavaScript

var a = 10;

function b() {
    console.log(window.a); // Output: 10
    console.log(this.a);   // Output: 10
    console.log(a);        // Output: 10
}

b();

console.log(this === window); // Output: true

/*
 * Note: This example runs in a browser using a classic
 * JavaScript script in non-strict mode.
 */


/*
 * =====================================================
 *              GLOBAL OBJECT IN JAVASCRIPT
 * =====================================================
 *
 * The Global Object is an object that provides globally
 * accessible variables, functions, and built-in APIs.
 *
 * The Global Object depends on the JavaScript runtime
 * environment.
 *
 * Browser    : window
 * Node.js    : global
 * Web Worker : self
 *
 * JavaScript also provides 'globalThis', which allows
 * us to access the global object across environments.
 *
 *
 * =====================================================
 *              GLOBAL EXECUTION CONTEXT
 * =====================================================
 *
 * Whenever a JavaScript script starts executing,
 * a Global Execution Context (GEC) is created.
 *
 * In a classic browser script, the global 'this'
 * binding refers to the window object.
 *
 * Therefore:
 *
 * this === window;       // true
 * globalThis === window; // true
 *
 * Even if a JavaScript file is empty, executing it
 * creates a Global Execution Context.
 *
 *
 * =====================================================
 * STEP 1: MEMORY CREATION PHASE
 * =====================================================
 *
 * JavaScript allocates memory for global variables
 * and function declarations.
 *
 * Global Memory:
 *
 * a : undefined
 * b : function b() { ... }
 *
 * Since 'a' is declared using var in a classic browser
 * script, it also becomes a property of the window
 * object.
 *
 * window.a : undefined
 *
 *
 * =====================================================
 * STEP 2: CODE EXECUTION PHASE
 * =====================================================
 *
 * JavaScript starts executing the code line by line.
 *
 * var a = 10;
 *
 * The value of a is updated from undefined to 10.
 *
 * Global Memory:
 *
 * a : 10
 * b : function b() { ... }
 *
 * Window Object:
 *
 * window.a : 10
 * window.b : function b() { ... }
 *
 *
 * =====================================================
 * STEP 3: FUNCTION b() EXECUTION
 * =====================================================
 *
 * When function b() is invoked, a new Function
 * Execution Context is created and pushed onto
 * the Call Stack.
 *
 * Function b() does not contain any local variable
 * declarations.
 *
 * Since b() is called as a normal function in
 * non-strict mode, its 'this' refers to the global
 * object (window).
 *
 *
 * =====================================================
 * STEP 4: UNDERSTANDING console.log(window.a)
 * =====================================================
 *
 * console.log(window.a);
 *
 * Here, JavaScript directly accesses the property 'a'
 * of the window object.
 *
 * Since window.a contains 10:
 *
 * Output: 10
 *
 *
 * =====================================================
 * STEP 5: UNDERSTANDING console.log(this.a)
 * =====================================================
 *
 * console.log(this.a);
 *
 * Inside a normal function called without an object,
 * 'this' refers to the global object in non-strict mode.
 *
 * Therefore:
 *
 * this.a === window.a
 *
 * Output: 10
 *
 *
 * =====================================================
 * STEP 6: UNDERSTANDING console.log(a)
 * =====================================================
 *
 * console.log(a);
 *
 * JavaScript first searches for variable 'a' inside
 * the local scope of function b().
 *
 * Since 'a' is not available in the local scope,
 * JavaScript searches its outer lexical environment.
 *
 * It finds 'a' in the global scope.
 *
 * Output: 10
 *
 * This mechanism is known as the Scope Chain.
 *
 *
 * =====================================================
 * STEP 7: FUNCTION EXECUTION COMPLETED
 * =====================================================
 *
 * After executing all the statements inside b(),
 * its Function Execution Context is removed from
 * the Call Stack.
 *
 * Control returns to the Global Execution Context.
 *
 *
 * =====================================================
 *               IMPORTANT POINTS
 * =====================================================
 *
 * 1. The global object in browsers is window.
 *
 * 2. The global object in Node.js is global.
 *
 * 3. globalThis provides a standard way to access
 *    the global object across JavaScript environments.
 *
 * 4. Variables declared using var in a classic
 *    browser script become properties of window.
 *
 * 5. Variables declared using let and const in the
 *    global scope do not become properties of window.
 *
 * 6. At the top level of a classic browser script,
 *    this === window is true.
 *
 * 7. The value of 'this' inside a regular function
 *    depends on how the function is invoked.
 *
 * 8. In strict mode, 'this' inside a standalone
 *    regular function is undefined.
 *
 * 9. In JavaScript ES modules, top-level 'this'
 *    is undefined.
 *
 * 10. JavaScript uses the Scope Chain to search for
 *     variables in outer lexical environments.
 *
 * 11. In Node.js modules, top-level var declarations
 *     do not automatically become properties of global.
 *
 */
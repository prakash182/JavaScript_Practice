// Introduction to JavaScript

console.log("Hello, World!");

console.log("This is a JavaScript introduction.");

console.log("JavaScript is a versatile programming language used for web development.");

console.log("console.log() is used to display messages in the console.");


/*
 * =====================================================
 *              INTRODUCTION TO JAVASCRIPT
 * =====================================================
 *
 * JavaScript is a high-level, dynamically typed,
 * interpreted and just-in-time compiled programming
 * language.
 *
 * It is commonly used to make websites interactive,
 * dynamic and responsive.
 *
 * JavaScript can be used for both client-side and
 * server-side development.
 *
 * Client-side:
 * JavaScript executes inside web browsers.
 *
 * Server-side:
 * JavaScript executes outside the browser using
 * runtime environments such as Node.js.
 *
 * JavaScript was created by Brendan Eich in 1995.
 *
 * ECMAScript is the standardized specification upon
 * which JavaScript is based.
 *
 *
 * =====================================================
 *               FEATURES OF JAVASCRIPT
 * =====================================================
 *
 * 1. High-level programming language.
 * 2. Dynamically typed language.
 * 3. Loosely typed language.
 * 4. Single-threaded execution model.
 * 5. Synchronous execution by default.
 * 6. Supports asynchronous programming.
 * 7. Supports object-oriented programming.
 * 8. Supports functional programming.
 * 9. Supports event-driven programming.
 * 10. Platform-independent language.
 * 11. Supports first-class functions.
 * 12. Prototype-based inheritance.
 *
 *
 * =====================================================
 *          APPLICATIONS OF JAVASCRIPT
 * =====================================================
 *
 * JavaScript is used in:
 *
 * 1. Frontend Web Development
 *    - React.js
 *    - Angular
 *    - Vue.js
 *
 * 2. Backend Web Development
 *    - Node.js
 *    - Express.js
 *
 * 3. Mobile Application Development
 *    - React Native
 *    - Ionic
 *
 * 4. Desktop Application Development
 *    - Electron.js
 *
 * 5. Game Development
 *
 * 6. Real-time Applications
 *    - Chat applications
 *    - Live notifications
 *
 * 7. API Development
 *
 * 8. Browser Automation and Testing
 *
 *
 * =====================================================
 *       JAVASCRIPT IS A SINGLE-THREADED LANGUAGE
 * =====================================================
 *
 * JavaScript executes one piece of code at a time
 * on a single execution thread.
 *
 * It has one Call Stack per execution thread, which
 * manages the execution of functions.
 *
 * Example:
 *
 * console.log("First");
 * console.log("Second");
 * console.log("Third");
 *
 * Output:
 *
 * First
 * Second
 * Third
 *
 * The second statement waits until the first statement
 * completes its execution.
 *
 * Similarly, the third statement waits until the
 * second statement completes its execution.
 *
 * Note:
 *
 * JavaScript runtime environments can support additional
 * threads through mechanisms such as Web Workers and
 * Node.js Worker Threads.
 *
 *
 * =====================================================
 *       JAVASCRIPT IS A SYNCHRONOUS LANGUAGE
 * =====================================================
 *
 * Synchronous execution means that instructions are
 * executed sequentially, one after another.
 *
 * The next synchronous instruction does not execute
 * until the current instruction completes.
 *
 * Example:
 *
 * console.log("Start");
 * console.log("Processing");
 * console.log("End");
 *
 * Output:
 *
 * Start
 * Processing
 * End
 *
 * JavaScript executes synchronous code in a
 * predictable sequence.
 *
 *
 * =====================================================
 *            ASYNCHRONOUS JAVASCRIPT
 * =====================================================
 *
 * Although JavaScript executes synchronous code on
 * a single thread, it also supports asynchronous
 * programming with the help of its runtime environment.
 *
 * Asynchronous programming allows JavaScript to
 * handle operations such as:
 *
 * - API requests
 * - Timers
 * - File operations
 * - Database operations
 * - User interactions
 * - Network requests
 *
 * JavaScript supports asynchronous programming using:
 *
 * 1. Callbacks
 * 2. Promises
 * 3. Async/Await
 *
 * Example:
 *
 * console.log("Start");
 *
 * setTimeout(function () {
 *     console.log("Timer completed");
 * }, 2000);
 *
 * console.log("End");
 *
 * Output:
 *
 * Start
 * End
 * Timer completed (after approximately 2 seconds)
 *
 * JavaScript does not wait for the timer to complete.
 * It continues executing the remaining synchronous code.
 *
 * This behavior is managed by the runtime environment
 * and the Event Loop.
 *
 *
 * =====================================================
 *            EXECUTION CONTEXT IN JAVASCRIPT
 * =====================================================
 *
 * Everything in JavaScript happens inside an
 * Execution Context.
 *
 * An Execution Context is an environment in which
 * JavaScript code is evaluated and executed.
 *
 * It contains information about:
 *
 * - Variables
 * - Functions
 * - Lexical environments
 * - Scope chain
 * - this binding
 *
 * Types of Execution Context:
 *
 * 1. Global Execution Context (GEC)
 * 2. Function Execution Context (FEC)
 * 3. Eval Execution Context
 *
 *
 * Global Execution Context:
 *
 * Whenever a JavaScript script starts executing,
 * a Global Execution Context is created.
 *
 * It is responsible for executing top-level code.
 *
 *
 * Function Execution Context:
 *
 * Whenever a function is invoked, a new Function
 * Execution Context is created.
 *
 * Every function invocation has its own execution
 * context and local variable environment.
 *
 *
 * =====================================================
 *          COMPONENTS OF EXECUTION CONTEXT
 * =====================================================
 *
 * For learning purposes, an Execution Context can
 * be understood using two main components:
 *
 * 1. Memory Component (Variable Environment)
 * 2. Code Component (Thread of Execution)
 *
 *
 * -----------------------------------------------------
 * 1. Memory Component (Variable Environment)
 * -----------------------------------------------------
 *
 * The Memory Component stores variables and function
 * declarations in the form of key-value bindings.
 *
 * Example:
 *
 * var a = 10;
 * var b = 20;
 *
 * Memory representation after assignment:
 *
 * a : 10
 * b : 20
 *
 * JavaScript also maintains lexical environments
 * and references to outer environments for resolving
 * variables through the Scope Chain.
 *
 *
 * -----------------------------------------------------
 * 2. Code Component (Thread of Execution)
 * -----------------------------------------------------
 *
 * The Code Component represents the execution of
 * JavaScript instructions.
 *
 * It executes synchronous code sequentially,
 * one instruction at a time.
 *
 * It is commonly referred to as the Thread of Execution
 * in introductory JavaScript tutorials.
 *
 *
 * =====================================================
 *       PHASES OF EXECUTION CONTEXT CREATION
 * =====================================================
 *
 * JavaScript execution can be understood in two phases:
 *
 * 1. Memory Creation Phase
 * 2. Code Execution Phase
 *
 *
 * -----------------------------------------------------
 * Phase 1: Memory Creation Phase
 * -----------------------------------------------------
 *
 * During this phase, JavaScript creates bindings
 * for variables and function declarations.
 *
 * Variables declared using var are initialized
 * with undefined.
 *
 * Variables declared using let and const remain
 * uninitialized until their declarations are executed.
 *
 * Function declarations are initialized with their
 * complete function definitions.
 *
 * Example:
 *
 * var a = 10;
 * let b = 20;
 * const c = 30;
 *
 * function greet() {
 *     console.log("Hello");
 * }
 *
 * Memory Creation Phase:
 *
 * a     : undefined
 * b     : uninitialized
 * c     : uninitialized
 * greet : complete function definition
 *
 *
 * -----------------------------------------------------
 * Phase 2: Code Execution Phase
 * -----------------------------------------------------
 *
 * During this phase, JavaScript executes the code
 * and assigns values to variables.
 *
 * Memory after declarations execute:
 *
 * a     : 10
 * b     : 20
 * c     : 30
 * greet : complete function definition
 *
 * Whenever a function is invoked, a new Function
 * Execution Context is created.
 *
 * After the function completes its execution,
 * its Execution Context is removed from the Call Stack.
 *
 *
 * =====================================================
 *                HOISTING IN JAVASCRIPT
 * =====================================================
 *
 * Hoisting is a JavaScript mechanism in which
 * variable and function declarations are registered
 * before the execution of their containing code.
 *
 * Example:
 *
 * console.log(a);
 * var a = 10;
 *
 * Output: undefined
 *
 * During the Memory Creation Phase:
 *
 * a : undefined
 *
 * During the Code Execution Phase:
 *
 * console.log(a); // undefined
 * a = 10;
 *
 * Important:
 *
 * JavaScript does not physically move variable
 * declarations to the top of the source code.
 *
 * Hoisting is the observable behavior resulting from
 * the creation of bindings before code execution.
 *
 *
 * =====================================================
 *              CALL STACK IN JAVASCRIPT
 * =====================================================
 *
 * The Call Stack is a data structure that manages
 * the execution order of Execution Contexts.
 *
 * It follows the LIFO principle.
 *
 * LIFO: Last In, First Out.
 *
 * Example:
 *
 * function a() {
 *     b();
 * }
 *
 * function b() {
 *     console.log("Hello");
 * }
 *
 * a();
 *
 * Execution process:
 *
 * Step 1: Global Execution Context is created.
 *
 * Step 2: Function a() is invoked.
 *         Its Execution Context is pushed onto the stack.
 *
 * Step 3: Function b() is invoked.
 *         Its Execution Context is pushed onto the stack.
 *
 * Step 4: Function b() completes.
 *         Its Execution Context is popped.
 *
 * Step 5: Function a() completes.
 *         Its Execution Context is popped.
 *
 * Step 6: Global code completes.
 *         The Global Execution Context is popped.
 *
 * The Call Stack maintains the order of execution
 * of Execution Contexts.
 *
 *
 * =====================================================
 *             EVENT LOOP IN JAVASCRIPT
 * =====================================================
 *
 * The Event Loop is a mechanism provided by the
 * runtime environment to coordinate asynchronous
 * operations and callback execution.
 *
 * Important components of a browser runtime:
 *
 * 1. Call Stack
 * 2. Web APIs
 * 3. Task Queue (Callback Queue)
 * 4. Microtask Queue
 * 5. Event Loop
 *
 * The browser provides Web APIs for operations such as:
 *
 * - setTimeout()
 * - fetch()
 * - DOM events
 * - setInterval()
 *
 * Once an asynchronous operation is ready, its
 * associated work is scheduled for execution.
 *
 * Promise reaction callbacks are scheduled as microtasks.
 *
 * Timer callbacks are scheduled as tasks.
 *
 * After the current synchronous execution completes,
 * the runtime processes pending microtasks before
 * selecting the next task.
 *
 * This mechanism allows JavaScript to handle
 * asynchronous operations without blocking the main
 * thread while waiting for those operations.
 *
 *
 * =====================================================
 *         JAVASCRIPT IS A DYNAMICALLY TYPED LANGUAGE
 * =====================================================
 *
 * JavaScript is dynamically typed, which means that
 * the type belongs to the value rather than being
 * permanently assigned to the variable.
 *
 * A variable can hold different types of values
 * at different points during execution.
 *
 * Example:
 *
 * let value = 10;
 * console.log(typeof value); // number
 *
 * value = "JavaScript";
 * console.log(typeof value); // string
 *
 * value = true;
 * console.log(typeof value); // boolean
 *
 * JavaScript determines the type of a value at runtime.
 *
 *
 * =====================================================
 *          JAVASCRIPT IS A LOOSELY TYPED LANGUAGE
 * =====================================================
 *
 * JavaScript is also commonly described as loosely
 * or weakly typed because it performs implicit
 * type conversion in certain operations.
 *
 * This behavior is known as Type Coercion.
 *
 * Example:
 *
 * console.log(10 + "20"); // "1020"
 * console.log("10" - 5);  // 5
 * console.log(10 == "10"); // true
 * console.log(10 === "10"); // false
 *
 * JavaScript automatically converts values between
 * compatible types depending on the operation.
 *
 *
 * =====================================================
 *              console.log() IN JAVASCRIPT
 * =====================================================
 *
 * console.log() is a method provided by the console API.
 *
 * It is used to display information in the console.
 *
 * It is commonly used for:
 *
 * 1. Debugging
 * 2. Displaying variable values
 * 3. Understanding program execution
 * 4. Checking function results
 * 5. Tracking application behavior
 *
 * Example:
 *
 * console.log("Hello, World!");
 * console.log(10);
 * console.log(true);
 * console.log([10, 20, 30]);
 * console.log({ name: "Prakash" });
 *
 * In browsers, output is displayed in the
 * Developer Tools Console.
 *
 * In Node.js, output is generally displayed
 * in the terminal.
 *
 *
 * =====================================================
 *                 IMPORTANT POINTS
 * =====================================================
 *
 * 1. JavaScript is a high-level programming language.
 *
 * 2. JavaScript is synchronous and single-threaded
 *    by default on its main execution thread.
 *
 * 3. Everything in JavaScript executes within
 *    an Execution Context.
 *
 * 4. An Execution Context can be understood using
 *    a Memory Component and a Code Component.
 *
 * 5. JavaScript execution can be understood in two
 *    phases: memory creation and code execution.
 *
 * 6. Variables declared using var are initialized
 *    with undefined before code execution.
 *
 * 7. Function declarations are initialized with
 *    their complete function definitions.
 *
 * 8. The Call Stack manages Execution Contexts.
 *
 * 9. The Call Stack follows the LIFO principle.
 *
 * 10. The Event Loop coordinates asynchronous execution.
 *
 * 11. JavaScript is dynamically and loosely typed.
 *
 * 12. JavaScript supports closures, callbacks,
 *     promises and async/await.
 *
 * 13. JavaScript can execute inside browsers as well
 *     as outside browsers using Node.js.
 *
 * 14. JavaScript supports multiple programming
 *     paradigms, including functional, procedural
 *     and object-oriented programming.
 *
 */
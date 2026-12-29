// Callback Functions and Event Listeners in JavaScript

// =====================================================
// 1. Callback Function with setTimeout()
// =====================================================

setTimeout(function () {
    console.log("Hello World");
}, 3000);

// Output: Hello World (after approximately 3 seconds)

// The anonymous function passed to setTimeout()
// is known as a callback function.


// =====================================================
// 2. Callback Function as an Argument
// =====================================================

function x(y) {
    console.log("x");
    y();
}

x(function y() {
    console.log("y");
});

// Output:
// x
// y

// Function y is passed as an argument to function x.
// Function x is responsible for invoking function y.


// =====================================================
// 3. Callback Function with Event Listener
// =====================================================

document.getElementById("clickMe")
    .addEventListener("click", function xyz() {
        console.log("Button Clicked");
    });

// Output: Button Clicked (whenever the button is clicked)


// =====================================================
// 4. Closures with Event Listeners
// =====================================================

function attachEventListener() {
    let count = 0;

    document.getElementById("clickMe")
        .addEventListener("click", function xyz() {
            console.log("Button Clicked", ++count);
        });
}

attachEventListener();

// First Click  : Button Clicked 1
// Second Click : Button Clicked 2
// Third Click  : Button Clicked 3

// The callback forms a closure with its outer
// lexical environment and retains access to count.


// =====================================================
// 5. Removing Event Listeners
// =====================================================

function handleClick() {
    console.log("Button Clicked");
}

const button = document.getElementById("clickMe");

button.addEventListener("click", handleClick);

// Removing the registered event listener:

button.removeEventListener("click", handleClick);



/*
 * =====================================================
 *               CALLBACK FUNCTIONS
 * =====================================================
 *
 * A callback function is a function that is passed
 * as an argument to another function, which can
 * invoke it when required.
 *
 * JavaScript treats functions as first-class values.
 *
 * Therefore, functions can be passed as arguments
 * to other functions.
 *
 * This is the foundation of callback functions.
 *
 * Example:
 *
 * function x(y) {
 *     console.log("x");
 *     y();
 * }
 *
 * x(function y() {
 *     console.log("y");
 * });
 *
 * Here:
 *
 * x() : Higher-Order Function
 * y() : Callback Function
 *
 * Important:
 *
 * A callback function does not necessarily execute
 * after the completion of the outer function.
 *
 * It can execute synchronously during the outer
 * function's execution or asynchronously later.
 *
 *
 * =====================================================
 *            TYPES OF CALLBACK FUNCTIONS
 * =====================================================
 *
 * There are two common categories of callbacks:
 *
 * 1. Synchronous Callbacks
 * 2. Asynchronous Callbacks
 *
 *
 * -----------------------------------------------------
 * 1. Synchronous Callback
 * -----------------------------------------------------
 *
 * A synchronous callback is executed immediately
 * when it is invoked during the execution of
 * another function.
 *
 * Example:
 *
 * function x(y) {
 *     console.log("Start");
 *     y();
 *     console.log("End");
 * }
 *
 * x(function () {
 *     console.log("Callback");
 * });
 *
 * Output:
 *
 * Start
 * Callback
 * End
 *
 * The outer function waits for the callback
 * to complete before continuing.
 *
 * Examples of synchronous callbacks:
 *
 * - map()
 * - filter()
 * - reduce()
 * - forEach()
 *
 *
 * -----------------------------------------------------
 * 2. Asynchronous Callback
 * -----------------------------------------------------
 *
 * An asynchronous callback is scheduled to execute
 * later, rather than during the current synchronous
 * execution flow.
 *
 * Example:
 *
 * console.log("Start");
 *
 * setTimeout(function () {
 *     console.log("Callback");
 * }, 3000);
 *
 * console.log("End");
 *
 * Output:
 *
 * Start
 * End
 * Callback (after approximately 3 seconds)
 *
 * Examples of asynchronous callbacks:
 *
 * - setTimeout()
 * - setInterval()
 * - User-generated DOM events
 * - Promise reaction callbacks
 * - Asynchronous file operations
 *
 *
 * =====================================================
 *                POWER OF CALLBACKS
 * =====================================================
 *
 * JavaScript executes synchronous code on a single
 * execution thread.
 *
 * It can execute only one piece of JavaScript code
 * at a time on that thread.
 *
 * However, callbacks allow us to schedule work
 * that can be performed later.
 *
 * With the help of runtime APIs and the Event Loop,
 * JavaScript can handle asynchronous operations
 * without blocking the main thread while waiting.
 *
 * Callbacks are useful for:
 *
 * 1. Asynchronous programming.
 * 2. Handling user interactions.
 * 3. Making API requests.
 * 4. Performing file operations.
 * 5. Executing timers.
 * 6. Handling events.
 * 7. Creating reusable functions.
 * 8. Implementing higher-order functions.
 *
 * Without asynchronous mechanisms, waiting
 * synchronously for a network request or timer
 * could block the main thread.
 *
 * Important:
 *
 * Callbacks themselves do not create new threads.
 *
 * Asynchronous behavior is supported by the
 * runtime environment and its scheduling mechanisms.
 *
 *
 * =====================================================
 *             BLOCKING THE MAIN THREAD
 * =====================================================
 *
 * JavaScript has a single Call Stack per
 * execution thread.
 *
 * If a function takes a long time to complete,
 * other JavaScript callbacks on the same thread
 * must wait until that function finishes.
 *
 * This situation is known as blocking the main thread.
 *
 * Example:
 *
 * console.log("Start");
 *
 * const startTime = Date.now();
 *
 * while (Date.now() - startTime < 5000) {
 *     // Blocking the main thread for 5 seconds
 * }
 *
 * console.log("End");
 *
 * Output:
 *
 * Start
 * End (after approximately 5 seconds)
 *
 * During these 5 seconds, the Call Stack is busy.
 *
 * In a browser, blocking the main thread can cause:
 *
 * - Unresponsive user interface.
 * - Delayed button click handlers.
 * - Delayed timer callbacks.
 * - Frozen animations.
 * - Poor user experience.
 *
 *
 * =====================================================
 *        setTimeout() AND MAIN THREAD BLOCKING
 * =====================================================
 *
 * Example:
 *
 * console.log("Start");
 *
 * setTimeout(function () {
 *     console.log("Callback");
 * }, 1000);
 *
 * const startTime = Date.now();
 *
 * while (Date.now() - startTime < 5000) {
 *     // Blocking the main thread
 * }
 *
 * console.log("End");
 *
 * Output:
 *
 * Start
 * End      (after approximately 5 seconds)
 * Callback (after approximately 5 seconds or later)
 *
 * Although the timer was registered for 1 second,
 * its callback cannot execute while the Call Stack
 * is occupied by the while loop.
 *
 * The timer callback becomes eligible for execution
 * after the specified delay.
 *
 * However, it must wait until the current
 * synchronous execution finishes.
 *
 * Therefore, setTimeout() does not guarantee
 * execution at the exact specified time.
 *
 *
 * =====================================================
 *                EVENT LISTENERS
 * =====================================================
 *
 * An event listener is a function registered to
 * respond to a particular event.
 *
 * Events can be generated by user interactions
 * or by other browser operations.
 *
 * Common DOM events:
 *
 * click       : Mouse click or equivalent activation
 * dblclick    : Double click
 * keydown     : Keyboard key pressed
 * keyup       : Keyboard key released
 * mouseover   : Mouse pointer enters an element
 * mouseout    : Mouse pointer leaves an element
 * submit      : Form submission
 * change      : Input value committed or changed
 * input       : User modifies an input value
 * scroll      : Scrolling
 * load        : Resource loading completed
 *
 *
 * Syntax:
 *
 * element.addEventListener(event, callback, options);
 *
 * element  : DOM element or another EventTarget
 * event    : Type of event
 * callback : Function executed when the event occurs
 * options  : Optional listener configuration
 *
 *
 * Example:
 *
 * document.getElementById("clickMe")
 *     .addEventListener("click", function xyz() {
 *         console.log("Button Clicked");
 *     });
 *
 * Here:
 *
 * clickMe : ID of the HTML element
 * click   : Type of event
 * xyz     : Callback function (event listener)
 *
 *
 * =====================================================
 *         HOW EVENT LISTENERS WORK INTERNALLY
 * =====================================================
 *
 * Step 1:
 *
 * JavaScript creates the Global Execution Context.
 *
 * Step 2:
 *
 * JavaScript executes:
 *
 * document.getElementById("clickMe");
 *
 * The browser returns the corresponding DOM element.
 *
 * Step 3:
 *
 * addEventListener() registers the callback function
 * with the target element for the specified event.
 *
 * Step 4:
 *
 * JavaScript continues executing the remaining code.
 *
 * It does not wait for the user to click the button.
 *
 * Step 5:
 *
 * When the user clicks the button, the browser
 * schedules the work required to dispatch the event.
 *
 * Step 6:
 *
 * When the runtime processes that task, the browser
 * dispatches the event and invokes the appropriate
 * registered event listeners.
 *
 * Step 7:
 *
 * A new Function Execution Context is created
 * for the callback function.
 *
 * Step 8:
 *
 * The callback is executed.
 *
 * console.log("Button Clicked");
 *
 * Step 9:
 *
 * The callback's Execution Context is removed
 * from the Call Stack.
 *
 * The listener remains registered for future events,
 * unless it is removed or configured to run once.
 *
 * Important:
 *
 * Programmatically dispatched events using
 * dispatchEvent() invoke their listeners synchronously.
 *
 * Not every event listener invocation is asynchronous.
 *
 *
 * =====================================================
 *          CLOSURES WITH EVENT LISTENERS
 * =====================================================
 *
 * A closure is a combination of a function and
 * access to its surrounding lexical environment.
 *
 * Event listeners frequently use closures because
 * their callback functions may execute long after
 * their outer functions have completed.
 *
 * Example:
 *
 * function attachEventListener() {
 *
 *     let count = 0;
 *
 *     document.getElementById("clickMe")
 *         .addEventListener("click", function xyz() {
 *
 *             console.log("Button Clicked", ++count);
 *
 *         });
 * }
 *
 * attachEventListener();
 *
 *
 * Step 1: Global Execution Context
 *
 * During the Memory Creation Phase:
 *
 * attachEventListener : complete function definition
 *
 *
 * Step 2: Function Execution Context
 *
 * When attachEventListener() is invoked, a new
 * Function Execution Context is created.
 *
 * Initially:
 *
 * count : uninitialized
 *
 * After executing let count = 0:
 *
 * count : 0
 *
 *
 * Step 3: Register Event Listener
 *
 * The callback function xyz is created.
 *
 * It forms a closure with the lexical environment
 * of attachEventListener().
 *
 * Therefore, xyz retains access to count.
 *
 *
 * Step 4: Outer Function Completes
 *
 * attachEventListener() completes its execution.
 *
 * Its Execution Context is removed from
 * the Call Stack.
 *
 * However, count remains accessible because
 * the registered callback retains its binding.
 *
 *
 * Step 5: First Button Click
 *
 * The callback function executes.
 *
 * Previous count : 0
 * Updated count  : 1
 *
 * Output: Button Clicked 1
 *
 *
 * Step 6: Second Button Click
 *
 * The callback executes again.
 *
 * Previous count : 1
 * Updated count  : 2
 *
 * Output: Button Clicked 2
 *
 *
 * Step 7: Third Button Click
 *
 * Previous count : 2
 * Updated count  : 3
 *
 * Output: Button Clicked 3
 *
 *
 * This happens because the callback retains access
 * to the same count binding through its closure.
 *
 * The count variable is not recreated every time
 * the button is clicked.
 *
 *
 * =====================================================
 *           SCOPE WITH EVENT LISTENERS
 * =====================================================
 *
 * Consider the following example:
 *
 * let globalCount = 100;
 *
 * function attachEventListener() {
 *
 *     let count = 0;
 *
 *     document.getElementById("clickMe")
 *         .addEventListener("click", function xyz() {
 *
 *             let localValue = 10;
 *
 *             console.log(localValue);
 *             console.log(++count);
 *             console.log(globalCount);
 *
 *         });
 * }
 *
 * attachEventListener();
 *
 * The callback function xyz has access to:
 *
 * 1. Its own Local Scope:
 *
 *    localValue : 10
 *
 * 2. Its outer Closure Scope:
 *
 *    count : initially 0
 *
 * 3. Global Scope:
 *
 *    globalCount : 100
 *
 * When JavaScript resolves a variable, it searches
 * the current lexical environment first.
 *
 * If the variable is not found, it searches the
 * outer lexical environments through the Scope Chain.
 *
 * Scope Chain:
 *
 * Local Scope
 *      |
 *      v
 * Closure Scope
 *      |
 *      v
 * Global Scope
 *      |
 *      v
 *     null
 *
 * If the variable cannot be resolved through the
 * Scope Chain, JavaScript throws a ReferenceError.
 *
 * Important:
 *
 * The variable localValue is created again for
 * every invocation of the callback function.
 *
 * However, count belongs to the outer function
 * and persists through the closure.
 *
 *
 * =====================================================
 *             GARBAGE COLLECTION
 * =====================================================
 *
 * Garbage Collection is the automatic memory
 * management mechanism used by JavaScript engines.
 *
 * It identifies memory that is no longer reachable
 * and makes that memory available for reuse.
 *
 * Modern JavaScript engines primarily use
 * reachability-based garbage collection algorithms,
 * such as Mark-and-Sweep and its variations.
 *
 * Example:
 *
 * let student = {
 *     name: "Prakash",
 *     age: 24
 * };
 *
 * student = null;
 *
 * If no other reachable reference points to the
 * original object, that object becomes eligible
 * for garbage collection.
 *
 * Garbage collection does not necessarily happen
 * immediately after an object becomes unreachable.
 *
 * The JavaScript engine decides when to perform it.
 *
 *
 * =====================================================
 *       GARBAGE COLLECTION AND EVENT LISTENERS
 * =====================================================
 *
 * Event listeners can retain references to
 * callback functions.
 *
 * These callback functions can retain access
 * to variables through closures.
 *
 * Example:
 *
 * function attachEventListener() {
 *
 *     let count = 0;
 *
 *     document.getElementById("clickMe")
 *         .addEventListener("click", function xyz() {
 *
 *             console.log(++count);
 *
 *         });
 * }
 *
 * attachEventListener();
 *
 * Even after attachEventListener() completes,
 * count cannot be reclaimed while the reachable
 * event listener still needs access to it.
 *
 * The reference chain can be understood as:
 *
 * Reachable DOM Element
 *          |
 *          v
 * Registered Event Listener
 *          |
 *          v
 * Callback Function
 *          |
 *          v
 * Closure Environment
 *          |
 *          v
 * Captured Variables
 *
 * If unnecessary event listeners remain registered
 * on reachable objects, they can retain memory
 * that the application no longer needs.
 *
 * This can contribute to memory leaks.
 *
 * However, event listeners do not automatically
 * cause memory leaks.
 *
 * An unreachable DOM element and its listeners
 * can be garbage collected, even if they contain
 * circular references.
 *
 *
 * =====================================================
 *              removeEventListener()
 * =====================================================
 *
 * removeEventListener() is used to remove a
 * previously registered event listener.
 *
 * Syntax:
 *
 * element.removeEventListener(event, callback, options);
 *
 * Example:
 *
 * const button = document.getElementById("clickMe");
 *
 * function handleClick() {
 *     console.log("Button Clicked");
 * }
 *
 * button.addEventListener("click", handleClick);
 *
 * button.removeEventListener("click", handleClick);
 *
 * After removing the event listener, future clicks
 * will no longer invoke handleClick through that
 * registration.
 *
 * To remove an event listener successfully,
 * the following must match:
 *
 * 1. The same event target.
 * 2. The same event type.
 * 3. The same callback function reference.
 * 4. The same capture flag.
 *
 *
 * =====================================================
 *     REMOVING ANONYMOUS EVENT LISTENERS
 * =====================================================
 *
 * Incorrect approach:
 *
 * button.addEventListener("click", function () {
 *     console.log("Clicked");
 * });
 *
 * button.removeEventListener("click", function () {
 *     console.log("Clicked");
 * });
 *
 * This does not remove the original listener.
 *
 * Although both functions contain identical code,
 * they are two different function objects.
 *
 * JavaScript compares their function identities,
 * not their source code.
 *
 *
 * Correct approach:
 *
 * const handleClick = function () {
 *     console.log("Clicked");
 * };
 *
 * button.addEventListener("click", handleClick);
 *
 * button.removeEventListener("click", handleClick);
 *
 * Both methods receive the same function reference.
 *
 *
 * =====================================================
 *            EVENT LISTENER OPTIONS
 * =====================================================
 *
 * addEventListener() supports several options.
 *
 * 1. once
 *
 * The event listener is automatically removed
 * after its first invocation.
 *
 * button.addEventListener("click", handleClick, {
 *     once: true
 * });
 *
 *
 * 2. capture
 *
 * Determines whether the listener is registered
 * for the capturing phase of event propagation.
 *
 * button.addEventListener("click", handleClick, {
 *     capture: true
 * });
 *
 *
 * 3. passive
 *
 * Indicates that the callback will not cancel
 * the event using preventDefault().
 *
 * It can help improve scrolling performance
 * for certain events.
 *
 *
 * 4. signal
 *
 * Allows event listeners to be removed using
 * an AbortController.
 *
 * const controller = new AbortController();
 *
 * button.addEventListener("click", handleClick, {
 *     signal: controller.signal
 * });
 *
 * controller.abort();
 *
 * The registered listener is removed automatically.
 *
 *
 * =====================================================
 *               IMPORTANT POINTS
 * =====================================================
 *
 * 1. Functions in JavaScript are first-class values.
 *
 * 2. A callback is a function passed to another
 *    function to be invoked when required.
 *
 * 3. Callbacks can be synchronous or asynchronous.
 *
 * 4. JavaScript executes one piece of code at a time
 *    on a single execution thread.
 *
 * 5. Long-running synchronous code can block
 *    the main thread.
 *
 * 6. Event listeners respond to registered events.
 *
 * 7. Event listeners can form closures.
 *
 * 8. Closures retain access to outer variables even
 *    after the outer function has completed.
 *
 * 9. The Scope Chain determines how JavaScript
 *    resolves variable references.
 *
 * 10. Garbage Collection automatically reclaims
 *     unreachable memory.
 *
 * 11. Reachable event listeners may retain variables
 *     through their closures.
 *
 * 12. Unnecessary listeners can contribute to
 *     memory leaks.
 *
 * 13. removeEventListener() removes a previously
 *     registered event listener.
 *
 * 14. Removing an event listener requires the
 *     same callback function reference.
 *
 * 15. Removing a listener can make its captured
 *     variables eligible for garbage collection
 *     if no other reachable references remain.
 *
 */
// setTimeout() and Closures in JavaScript

// =====================================================
// Example 1: Basic setTimeout() with Closure
// =====================================================

function x() {
    var i = 1;

    setTimeout(function () {
        console.log(i);
    }, 3000);

    console.log("Hello");
}

x();

/*
 * Output:
 *
 * Hello
 * 1 (after approximately 3 seconds)
 *
 * JavaScript does not wait for setTimeout() to complete.
 * It continues executing the remaining synchronous code.
 *
 * The callback function forms a closure with its outer
 * lexical environment and retains access to variable i,
 * even after function x() has completed its execution.
 */


// =====================================================
// Example 2: setTimeout() with let inside a loop
// =====================================================

function example2() {
    for (let i = 1; i <= 5; i++) {
        setTimeout(function () {
            console.log(i);
        }, i * 1000);
    }
}

example2();

/*
 * Output:
 *
 * 1 (after 1 second)
 * 2 (after 2 seconds)
 * 3 (after 3 seconds)
 * 4 (after 4 seconds)
 * 5 (after 5 seconds)
 *
 * Since let is block-scoped, a separate binding of i
 * is created for every iteration of the for loop.
 *
 * Every callback function forms a closure with its
 * respective iteration's binding of i.
 */


// =====================================================
// Example 3: setTimeout() with var inside a loop
// =====================================================

function example3() {
    for (var i = 1; i <= 5; i++) {
        setTimeout(function () {
            console.log(i);
        }, i * 1000);
    }
}

example3();

/*
 * Output:
 *
 * 6 (after 1 second)
 * 6 (after 2 seconds)
 * 6 (after 3 seconds)
 * 6 (after 4 seconds)
 * 6 (after 5 seconds)
 *
 * Since var is function-scoped, only one binding of i
 * is shared across all iterations of the loop.
 *
 * All callback functions form closures over the same
 * variable i.
 *
 * By the time the callback functions execute, the loop
 * has already completed and the value of i is 6.
 */


// =====================================================
// Example 4: Fixing var using Closures
// =====================================================

function example4() {
    for (var i = 1; i <= 5; i++) {

        function close(x) {
            setTimeout(function () {
                console.log(x);
            }, x * 1000);
        }

        close(i);
    }
}

example4();

/*
 * Output:
 *
 * 1 (after 1 second)
 * 2 (after 2 seconds)
 * 3 (after 3 seconds)
 * 4 (after 4 seconds)
 * 5 (after 5 seconds)
 *
 * Every time close(i) is invoked, a new Function
 * Execution Context is created.
 *
 * Each invocation has its own parameter x.
 *
 * The callback function forms a closure with the
 * lexical environment of its respective close() call.
 *
 * Therefore, each callback retains access to a
 * separate binding of x.
 */


/*
 * =====================================================
 *              setTimeout() IN JAVASCRIPT
 * =====================================================
 *
 * setTimeout() is a timer API provided by the
 * JavaScript runtime environment.
 *
 * In browsers, it is provided by Web APIs.
 * In Node.js, it is provided by the Node.js runtime.
 *
 * It schedules a callback function to execute after
 * a specified minimum delay.
 *
 * Syntax:
 *
 * setTimeout(callback, delay);
 *
 * callback : Function to be executed.
 * delay    : Time in milliseconds.
 *
 * 1000 milliseconds = 1 second.
 *
 * setTimeout() does not block the main thread.
 *
 * It does not guarantee that the callback will execute
 * at the exact specified time. The callback must wait
 * until the JavaScript Call Stack is available.
 *
 *
 * =====================================================
 *               CLOSURES IN JAVASCRIPT
 * =====================================================
 *
 * A closure is a combination of a function bundled
 * together with access to its lexical environment.
 *
 * Closure = Function + Access to Lexical Environment
 *
 * A closure allows a function to access variables
 * from its outer lexical environment even after
 * the outer function has completed its execution.
 *
 * Important:
 *
 * A closure retains access to variable bindings,
 * not necessarily a snapshot of their values.
 *
 * This is the main reason why setTimeout() behaves
 * differently with var and let inside a for loop.
 *
 *
 * =====================================================
 *       EXAMPLE 1: EXECUTION CONTEXT EXPLANATION
 * =====================================================
 *
 * Step 1: Global Execution Context is created.
 *
 * During the Memory Creation Phase:
 *
 * x : complete function definition
 *
 * Step 2: JavaScript invokes x().
 *
 * A new Function Execution Context is created
 * and pushed onto the Call Stack.
 *
 * Memory Creation Phase:
 *
 * i : undefined
 *
 * Code Execution Phase:
 *
 * i : 1
 *
 * Step 3: JavaScript encounters setTimeout().
 *
 * The timer is registered with the runtime environment.
 *
 * The callback function forms a closure with the
 * lexical environment of function x().
 *
 * Step 4: JavaScript continues executing the code.
 *
 * console.log("Hello");
 *
 * Output: Hello
 *
 * Step 5: Function x() completes its execution.
 *
 * Its Function Execution Context is popped from
 * the Call Stack.
 *
 * However, the callback still retains access to
 * the lexical binding of variable i.
 *
 * Step 6: After approximately 3000 milliseconds,
 * the callback becomes eligible for execution.
 *
 * In a browser, the timer callback is scheduled
 * as a task in the Task Queue (Callback Queue).
 *
 * Step 7: The Event Loop allows the callback to run
 * when the Call Stack is empty and the task is selected.
 *
 * A new Function Execution Context is created for
 * the callback function.
 *
 * console.log(i);
 *
 * Output: 1
 *
 *
 * =====================================================
 *        EXAMPLE 2: WHY let PRINTS 1, 2, 3, 4, 5
 * =====================================================
 *
 * The let keyword is block-scoped.
 *
 * In a for loop declared using let, JavaScript creates
 * a separate per-iteration binding for the loop variable.
 *
 * Iteration 1:
 * i = 1
 * Callback 1 retains access to its own i.
 *
 * Iteration 2:
 * i = 2
 * Callback 2 retains access to its own i.
 *
 * Iteration 3:
 * i = 3
 * Callback 3 retains access to its own i.
 *
 * Iteration 4:
 * i = 4
 * Callback 4 retains access to its own i.
 *
 * Iteration 5:
 * i = 5
 * Callback 5 retains access to its own i.
 *
 * Therefore, every callback has access to a different
 * binding of i through its closure.
 *
 * Final Output:
 *
 * 1
 * 2
 * 3
 * 4
 * 5
 *
 *
 * =====================================================
 *        EXAMPLE 3: WHY var PRINTS 6 FIVE TIMES
 * =====================================================
 *
 * The var keyword is function-scoped.
 *
 * During the Memory Creation Phase:
 *
 * i : undefined
 *
 * During the Code Execution Phase:
 *
 * Iteration 1: i = 1, timer registered for 1000 ms.
 * Iteration 2: i = 2, timer registered for 2000 ms.
 * Iteration 3: i = 3, timer registered for 3000 ms.
 * Iteration 4: i = 4, timer registered for 4000 ms.
 * Iteration 5: i = 5, timer registered for 5000 ms.
 *
 * After the fifth iteration, i is incremented to 6.
 *
 * The condition i <= 5 becomes false.
 *
 * The loop terminates.
 *
 * All five callback functions retain access to
 * the same variable i.
 *
 * They do not store separate copies of its value.
 *
 * When the first callback executes:
 *
 * i = 6
 *
 * When the second callback executes:
 *
 * i = 6
 *
 * Similarly, all remaining callbacks print 6.
 *
 * Final Output:
 *
 * 6
 * 6
 * 6
 * 6
 * 6
 *
 * Note:
 *
 * The timer delays are calculated immediately during
 * each iteration, but console.log(i) is evaluated
 * later when the callback executes.
 *
 *
 * =====================================================
 *         EXAMPLE 4: FIXING var USING CLOSURES
 * =====================================================
 *
 * What if an interviewer asks us to print 1 to 5
 * without replacing var with let?
 *
 * We can solve this problem using a separate function
 * and closures.
 *
 * function close(x) {
 *     setTimeout(function () {
 *         console.log(x);
 *     }, x * 1000);
 * }
 *
 * Whenever close(i) is invoked, a new Function
 * Execution Context is created.
 *
 * First Invocation:
 *
 * close(1);
 * Local parameter x = 1
 *
 * Second Invocation:
 *
 * close(2);
 * Local parameter x = 2
 *
 * Third Invocation:
 *
 * close(3);
 * Local parameter x = 3
 *
 * Fourth Invocation:
 *
 * close(4);
 * Local parameter x = 4
 *
 * Fifth Invocation:
 *
 * close(5);
 * Local parameter x = 5
 *
 * Each invocation creates its own parameter binding.
 *
 * Even after close() completes its execution,
 * the callback retains access to its respective x
 * through a closure.
 *
 * Therefore, every callback prints a different value.
 *
 *
 * =====================================================
 *                 IMPORTANT POINTS
 * =====================================================
 *
 * 1. setTimeout() is asynchronous and non-blocking.
 *
 * 2. JavaScript does not wait for a timer to complete
 *    before executing the next synchronous statement.
 *
 * 3. A closure retains access to its lexical environment.
 *
 * 4. Closures retain variable bindings, not simply
 *    copies of variable values.
 *
 * 5. var is function-scoped.
 *
 * 6. let is block-scoped.
 *
 * 7. A for loop using let creates a separate binding
 *    for each iteration.
 *
 * 8. A for loop using var shares the same binding
 *    across all iterations.
 *
 * 9. Every function invocation creates a new
 *    Function Execution Context.
 *
 * 10. Closures can be used to solve the var problem
 *     without using let.
 *
 * 11. Timer callbacks cannot interrupt currently
 *     executing synchronous JavaScript code.
 *
 * 12. setTimeout(callback, 0) does not mean that
 *     the callback will execute immediately.
 *
 */
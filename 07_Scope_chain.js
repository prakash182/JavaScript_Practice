// Scope, Scope Chain and Lexical Environment in JavaScript

function a() {
    function c() {
        var b = 10;
    }

    c();

    console.log(b); // ReferenceError: b is not defined
}

a();


/*
 * =====================================================
 *                 SCOPE IN JAVASCRIPT
 * =====================================================
 *
 * Scope determines where a variable or function can
 * be accessed in a JavaScript program.
 *
 * In simple words, scope is the accessibility of
 * variables and functions in our code.
 *
 * There are mainly three types of scope:
 *
 * 1. Global Scope
 * 2. Function Scope
 * 3. Block Scope
 *
 * Global Scope:
 * Variables declared in the global scope can be accessed
 * from nested scopes, unless they are shadowed.
 *
 * Function Scope:
 * Variables declared using var inside a function can
 * only be accessed within that function and its
 * nested scopes.
 *
 * Block Scope:
 * Variables declared using let and const inside a block
 * can only be accessed within that block and its
 * nested scopes.
 *
 *
 * =====================================================
 *                LEXICAL ENVIRONMENT
 * =====================================================
 *
 * Whenever an Execution Context is created, its
 * associated Lexical Environment is also established.
 *
 * A Lexical Environment consists of:
 *
 * 1. Environment Record (local variables and functions).
 * 2. Reference to the outer Lexical Environment.
 *
 * Lexical Environment =
 * Local Environment + Reference to Outer Environment
 *
 * The word "Lexical" refers to the physical placement
 * or hierarchical structure of the code.
 *
 * In the above example:
 *
 * - Function c() is lexically inside function a().
 * - Function a() is lexically inside the global scope.
 *
 * Therefore, function c() can access variables from
 * function a() and the global scope.
 *
 * However, function a() cannot access local variables
 * declared inside function c().
 *
 *
 * =====================================================
 *                     SCOPE CHAIN
 * =====================================================
 *
 * The Scope Chain is the mechanism through which
 * JavaScript searches for variables in the current
 * Lexical Environment and its outer Lexical Environments.
 *
 * Whenever JavaScript encounters a variable:
 *
 * 1. It searches the current Lexical Environment.
 *
 * 2. If the variable is not found, it searches the
 *    outer Lexical Environment.
 *
 * 3. This process continues until the variable is
 *    found or the outermost environment is reached.
 *
 * 4. If the variable is not found anywhere,
 *    JavaScript throws a ReferenceError when
 *    attempting to read it.
 *
 * The Scope Chain works from inner scope to outer scope,
 * not from outer scope to inner scope.
 *
 *
 * =====================================================
 * STEP 1: GLOBAL EXECUTION CONTEXT CREATION
 * =====================================================
 *
 * When the JavaScript program starts executing,
 * a Global Execution Context (GEC) is created.
 *
 * Phase 1: Memory Creation Phase
 *
 * The complete function definition of a() is stored
 * in memory.
 *
 * Global Memory:
 *
 * a : function a() { ... }
 *
 * Outer Lexical Environment: null
 *
 * The global environment is the outermost environment,
 * so its outer reference is null.
 *
 *
 * Phase 2: Code Execution Phase
 *
 * JavaScript starts executing the code line by line.
 *
 * When JavaScript encounters:
 *
 * a();
 *
 * A new Function Execution Context is created
 * for function a().
 *
 *
 * =====================================================
 * STEP 2: FUNCTION a() EXECUTION CONTEXT
 * =====================================================
 *
 * The Execution Context of a() is pushed onto
 * the Call Stack.
 *
 * Phase 1: Memory Creation Phase
 *
 * The complete function definition of c() is stored
 * inside the local memory of function a().
 *
 * Local Memory of a():
 *
 * c : function c() { ... }
 *
 * Outer Lexical Environment: Global Environment
 *
 *
 * Phase 2: Code Execution Phase
 *
 * JavaScript encounters:
 *
 * c();
 *
 * A new Function Execution Context is created
 * for function c().
 *
 *
 * =====================================================
 * STEP 3: FUNCTION c() EXECUTION CONTEXT
 * =====================================================
 *
 * The Execution Context of c() is pushed onto
 * the Call Stack.
 *
 * Phase 1: Memory Creation Phase
 *
 * Memory is allocated for variable b, and it is
 * initialized with undefined.
 *
 * Local Memory of c():
 *
 * b : undefined
 *
 * Outer Lexical Environment: Environment of a()
 *
 *
 * Phase 2: Code Execution Phase
 *
 * JavaScript executes:
 *
 * var b = 10;
 *
 * The value of b is updated from undefined to 10.
 *
 * Local Memory of c():
 *
 * b : 10
 *
 * Variable b belongs to the local scope of c().
 *
 * After completing the execution of c(), its
 * Execution Context is popped from the Call Stack.
 *
 * Control returns to the Execution Context of a().
 *
 *
 * =====================================================
 * STEP 4: EXECUTION OF console.log(b)
 * =====================================================
 *
 * JavaScript encounters:
 *
 * console.log(b);
 *
 * inside function a().
 *
 * JavaScript starts searching for variable b using
 * the Scope Chain.
 *
 * Search 1: Local Environment of a()
 *
 * b is not found.
 *
 * Search 2: Global Environment
 *
 * b is not found.
 *
 * Search 3: Outer reference of Global Environment
 *
 * null (End of Scope Chain)
 *
 * Since variable b is not found anywhere in the
 * accessible Scope Chain, JavaScript throws:
 *
 * ReferenceError: b is not defined
 *
 * JavaScript does not search inside function c()
 * because c() is a child scope of function a().
 *
 * A parent scope cannot access variables declared
 * exclusively inside its child scope.
 *
 *
 * =====================================================
 *                IMPORTANT POINTS
 * =====================================================
 *
 * 1. Scope determines the accessibility of variables
 *    and functions.
 *
 * 2. Lexical Environment contains local bindings and
 *    a reference to the outer Lexical Environment.
 *
 * 3. Lexical Scope is determined by where a function
 *    is defined, not where it is called.
 *
 * 4. The Scope Chain is formed by connecting Lexical
 *    Environments through their outer references.
 *
 * 5. A child function can access variables declared
 *    inside its parent function.
 *
 * 6. A parent function cannot directly access local
 *    variables declared inside its child function.
 *
 * 7. The Scope Chain works from inner to outer scope.
 *
 * 8. The outer reference of the Global Environment
 *    is null.
 *
 * 9. If a variable cannot be resolved through the
 *    Scope Chain, reading it throws a ReferenceError.
 *
 * 10. Scope Chain and Call Stack are different concepts.
 *     The Call Stack manages function execution, while
 *     the Scope Chain manages variable resolution.
 *
 */
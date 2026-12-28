var n = 2;

function square(num) {
    var ans = num * num;
    return ans;
}

var square2 = square(n); // here the function is called and the value of n is passed as an argument to the function. The function will execute and return the value of ans, which is then assigned to the variable square2. This demonstrates how functions can be used to encapsulate logic and return values based on input parameters.
var square4 = square(4); // here the function is called and the value of 4 is passed as an argument to the function. The function will execute and return the value of ans, which is then assigned to the variable square4. This demonstrates how functions can be used to encapsulate logic and return values based on input parameters.

//when you run this whole code, global execution ontext is created first, it has two phases, creation phase and execution phase. In the creation phase, memory is allocated for the variable n and the function square. In the execution phase, the value of n is assigned to 2, and then the function square is called twice with different arguments (n and 4). Each time the function is called, a new execution context is created for that function call, which also has its own creation and execution phases. The return values from each function call are then assigned to the variables square2 and square4 respectively.
//--->Global  Executation context
//In global execution context, in memory execution n, square, square2, square4 are stored. n is assigned undefined in creation phase and then assigned 2 in execution phase. square is assigned the function definition in creation phase. square2 and square4 are assigned undefined in creation phase and then assigned the return values of the function calls in execution phase.
//in code execution, first the value of n is assigned to 2, then the function square is called with n as an argument. This creates a new execution context for the function call, where the parameter num is assigned the value of n (which is 2). The function then calculates the square of num and returns the result, which is assigned to square2. The same process occurs when the function is called with 4 as an argument, resulting in square4 being assigned the value of 16.
/*
========================================
       GLOBAL EXECUTION CONTEXT
========================================

1. Memory Creation Phase
   - n       : undefined
   - square  : function definition
   - square2 : undefined
   - square4 : undefined

2. Code Execution Phase
   - n       : 2
   - square2 : 4
   - square4 : 16

Every function invocation creates
a new Function Execution Context.
*/
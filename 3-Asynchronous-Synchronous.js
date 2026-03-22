// Q3 What is Asynchronous JavaScript?
// Asynchronous JavaScript allows the execution of tasks in a non-blocking manner. 
// This means that while one operation (like fetching data from a server) is in progress, 
// other operations (like updating the UI or handling user input) can continue without 
// waiting for the first operation to finish.



                           //Synchronous (Blocking):

// Tasks are executed one at a time in order.
// A task must finish before the next one starts.
// Can lead to delays if a task takes a long time.

console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

                           //Asynchronous (Non-blocking):
                    
// Tasks can start but don't wait for each other to complete.
// Long-running tasks (like API calls) can execute in the background while other code runs.

console.log("Task 1");
setTimeout(() => console.log("Task 2 (Async)"), 2000); // Simulates a 2-second delay
console.log("Task 3");

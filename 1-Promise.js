// Q1.  What is a promise?
// Ans: A promise is a way to handle asynchronous operations in a more readable and easier way. 
// It is a JavaScript object that links a function with an event that is either fulfilled or rejected.

 
                                     // Example:1


let promise1 = new Promise((resolve,reject)=>{
    console.log("first")
 setTimeout(()=>{

reject("pleaase try again")
 },2000)
    
})

.catch((error)=>{
    console.log(error)
})
let promise2 = new Promise((resolve,reject)=>{
    console.log("second")
 setTimeout(()=>{

resolve("hello ashu")
 },2000)
    
})
 .then((result)=>{
console.log(result)
 })
.finally(()=>{
    console.log("Process is completed")
})

console.log(promise1,promise2)



                                            // Example:2       

                                  
const orderPizza = (available) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (available) {
          resolve("Pizza is ready! 🍕");
        } else {
          reject("Sorry, we're out of pizza. 😢");
        }
      }, 2000); // Simulates a 2-second delay
    });
  };
  
  // Using the promise
  orderPizza(true) // Change to false to simulate rejection
    .then((message) => {
      console.log(message); // Runs if the promise is fulfilled
    })
    .catch((error) => {
      console.log(error); // Runs if the promise is rejected
    })
    .finally(() => {
      console.log("Order process complete."); // Runs no matter what
    });
  
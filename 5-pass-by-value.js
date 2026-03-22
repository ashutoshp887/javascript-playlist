// Q5. what is pass by value?
// Ans: Pass by value means that the value of the variable is passed to the function. 
// The function receives a copy of the value, and any changes made to the copy do not affect the original variable.

 
//important : primitive data types are passed by value


                                      //1st Example

                                      let a= 10;
                                      let b=a 
                                      console.log(b,a)
                                       b=30
                                       console.log(b)


                                      //2nd Example

function updateValue(num) {
    num = num + 10; // Modify the local copy
    console.log("Inside function:", num); // Logs the modified value
}

let originalValue = 5;
console.log("Before function call:", originalValue); // Logs 5

updateValue(originalValue); // Passes a copy of originalValue

console.log("After function call:", originalValue); // Logs 5



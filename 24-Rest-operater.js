// Q1. whst is rest operator?
// Ans: In JavaScript, the rest operator is represented by three dots (...) and is used to collect multiple 
// elements into a single array. It allows you to represent an indefinite number of 
// arguments as an array, making it particularly useful in function parameters.
// The rest operator is often used when you want to handle an unknown number of arguments in a function.

// Usage: Used in function parameters or destructuring assignments when you want to gather remaining arguments
//  or properties.
// Example function

let arguments = [1,2,3,4,5,6,7,8,9,10]
function ashu(a,b,c,...arguments){
    console.log(arguments,)
}

ashu(1,2,3,4,5,6,7,8,9,10)



// Example Object 


const person={
    name:"lucky",
    age:26,
    city:"varanasi",
}

const{...args} = person;

console.log(args);
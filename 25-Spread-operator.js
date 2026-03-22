// Q25. What is the spread operator?
// Ans: The spread operator (...) is used to expand an iterable object, such as an array, into individual elements. 
// It allows you to copy or merge elements from one array into another, or to spread the elements of an array into a
//  function call.


// Usage: Used when you want to take elements from an array or properties from an object and spread 
// them out into another array or object.

// Function example:

function ashu(first, lastname){
    
    return first+" "+lastname
}
const name = ["ashu", "pathak"]
console.log(ashu(...name))

//object example

const person={
    name:"lucky",
    age:26,
    city:"varanasi",
}

const person1={
    ...person,
    occupation:"Goverment Teacher"

}

console.log(person1)


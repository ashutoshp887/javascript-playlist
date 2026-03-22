// Q26. what is currying?
// Ans: Currying is a technique in functional programming that allows you to transform a function 
// that takes multiple arguments into a sequence of functions that each take a single argument. 
// It is used to create a new function that takes a single argument and returns a new function
//  that takes another argument.




function add(a){
    return function(b){
        return function(c){
            return a+b+c
        }
    }
}

console.log(add(1)(2)(3))
// Q18. what is call apply bind?
// Ans: The call, apply, and bind methods are JavaScript functions that allow you to call a function with a specified this value and arguments. 
//     They are used to change the context of a function and pass arguments to it.

 const ashu={
    firstname:"Lucky",
    lastname:"Pathak",
 }
 let fullname = function(state,chocholate){
     console.log(this.firstname+" "+this.lastname+" "+state+" "+chocholate)
 }



//call()
// The call() method calls a function with a given this value and arguments provided individually.

fullname.call(ashu,"uttar pradesh","Dairy Milk")



//apply()   
// The apply() method calls a function with a given this value and arguments provided as an array.

fullname.apply(ashu,["uttar pradesh","Perk"])

//bind()
// The bind() method creates a new function that has the same body as the original function, but with a different this value.
// It returns a new function that can be called later with different arguments.

let newfullname = fullname.bind(ashu,"uttar pradesh","Kitkat")

console.log(newfullname)      
newfullname()
// Q27.what is closure?        
// Ans: A closure is a function that has access to variables in its parent scope, 
// even after the parent function has returned.     





function ashu(number){
  console.log("number "+number)
    function name(a){
        console.log("a "+a)
        console.log( "new result" ,number+a)

    }
    return name
}


let result = ashu(10);
result(15);
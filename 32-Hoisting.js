// Q32. what is Hoisting?
// Ans: Hoisting is a JavaScript feature that moves declarations to the top of their containing scope. 
// It allows you to access variables and functions before they are defined.


//1st Example var is hositing

console.log(x)
 var x=10;                                //var x= undefined declared before initialization javascript hoisting



 //2n  Example: function is hoisting
ashu();
 function ashu(){
    let x= 10;
    console.log(x)
 }


 // 3rd Exampe let and cosnt
console.log(name1)
 let name1="lucky"

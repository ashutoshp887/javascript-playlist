// Q22. what is debouncing?
// Ans: Debouncing is a technique used in JavaScript to limit the frequency of function calls. 
// It is a way to delay the execution of a function until a certain amount of time has passed since the last time it was called.



function getdata(){
    console.log("call debouncing")
}

function Debounce(call,d){
    let timer;
    return function(...args){
        if(timer)
            clearTimeout(timer)
            timer= setTimeout(()=>{
call();
            },d)
        }
    
}


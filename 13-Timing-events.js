// Q13. What are timing events in JavaScript?
// Ans: Timing events in JavaScript are events that occur at a specific point in time, such as 
// when a function is executed, a timeout is triggered, or an interval is set.



// Key Timing Methods:
// setTimeout: Executes a function after a specified delay (in milliseconds).
// setInterval: Repeatedly executes a function at regular intervals (in milliseconds).
// clearTimeout: Cancels a timeout set with setTimeout.
// clearInterval: Stops an interval set with setInterval.


function ashu(){
 let no1=   setTimeout(()=>{
        console.log("zomoto")

    },2000)
    clearTimeout(no1)
    console.log("clear finished")
  
}

ashu();

let count=0;
function ashu1(){
   let no= setInterval(()=>{
console.log("zomoto1",count++)
if(count==3){
    clearInterval(no)
}
    },1000)
}
ashu1();






let ashu=()=>{
    let lucky=setInterval(() => {
        console.warn("hello")
    }, 1000);
}
ashu()
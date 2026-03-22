// Q20. what is event bubbling?
// Ans: Event bubbling is a behavior in which events propagate from the target element to 
//     the its parent elements in the DOM.
// When an event is triggered on a child element, it also triggers on its parent elements.


let div= document.querySelector("div");
let button= document.querySelector("button")
div.addEventListener("click",()=>{
    console.log("div clicked")
})

button.addEventListener("click",()=>{
    console.log("button clicked")
})



//What is stop propagation?
// Ans: Stop propagation is a behavior in which events are stopped from propagating to its parent elements.

// let div= document.querySelector("div");
// let button= document.querySelector("button")
// div.addEventListener("click",()=>{
   
//     console.log("div clicked")
// })

// button.addEventListener("click",(e)=>{
//     e.stopPropagation()
//     console.log("button clicked")
// })

// Q21. what is event capaturing?
// Ans: Event capturing is a behavior in which events are triggered from the root element to the target element.

// from Parent to child

let div= document.querySelector("div");
let button= document.querySelector("button")
div.addEventListener("click",()=>{
    console.log("div clicked")
},true)

button.addEventListener("click",()=>{
    console.log("button clicked")
},true)

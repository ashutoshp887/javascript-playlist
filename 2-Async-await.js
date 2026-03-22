// Q2. What is async/await?
// async and await are modern JavaScript features that make working with asynchronous code easier
//  and more readable. 
// They simplify writing promises by making asynchronous code look more like synchronous code.


async function ashu(){
    let promise1 = new Promise ((resolve,reject)=>{
        setTimeout(()=>{
resolve("zomoto")
},10000)
})
let promise2 = new Promise ((resolve,reject)=>{
    setTimeout(()=>{
    resolve("swigy")
    },1000)
    })
let zom = await promise1
console.log("zom",zom)
let sw = await promise2
console.log("sw",sw)
return(zom,sw)
}

let result = ashu()

console.log(result)
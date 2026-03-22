// Q19. what is memoization?
// Ans: Memoization is a technique used to optimize the performance of a function by caching its 
//     previous results and returning them when the same input is passed again.
//     It is a technique used to optimize the performance of a function by caching its 
//     previous results and returning them when the same input is passed again.


const cache={};
function calculate (a,b){
    let result =(a+b)*(a+b)*(b+b);
    console.log("calculation function called",result)
    return result
}
function memory(a,b){
    const key = a+":"+b;
    if(!cache[key]){
        const result = calculate(a,b);
        cache[key]=result
        return result
    }else{
        console.log("result from cache",cache[key])
        return cache[key]
    }
    
}
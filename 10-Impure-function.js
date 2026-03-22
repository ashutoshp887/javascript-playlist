// Q10. what is impure function?
// Ans: An impure function is a function that has side effects, such as modifying external state, 
//     accessing or modifying the DOM, or making network requests. 
//     It does not always return the same result for the same input.


let count = 0;

function increment() {
  count++;
  return count;
}

console.log(increment()); // 1
console.log(increment()); // 2 (different output for the same call)

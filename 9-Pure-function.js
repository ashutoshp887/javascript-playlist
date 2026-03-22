// Q9. what is pure function?
// Ans: A pure function is a function that always returns the same result for the same input. 
// It does not modify any external state or side effects.


function add(a, b) {
    return a + b;
  }
  
  console.log(add(2, 3)); // 5
  console.log(add(2, 3)); // 5 (same input, same output)
  
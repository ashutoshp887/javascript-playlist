// Q11. what is Function constructor?
// Ans: Function constructor is a JavaScript function that creates a new function object.
//     It is a constructor function that returns a new function object.




function add(a, b) {
        return a + b;
    }
    
    const addFunction = new Function("a", "b", "return a + b;");
    
    console.log(add(2, 3)); // 5
    console.log(addFunction(2, 3)); // 5
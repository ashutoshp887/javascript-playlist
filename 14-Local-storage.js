// Q14. what is local storage?
// Ans: Local Storage in JavaScript is a part of the Web Storage API that allows you to
//  store key-value pairs in the browser. The data persists even after the browser is closed
//  and reopened, making it useful for saving user preferences, app state, or other data that 
// needs to persist across sessions.






// Key Methods:
// localStorage.setItem(key, value): Stores a key-value pair.
// localStorage.getItem(key): Retrieves the value for a given key.
// localStorage.removeItem(key): Removes the key-value pair by key.
// localStorage.clear(): Clears all stored data in local storage.
// localStorage.length: Returns the number of items in local storage.
// localStorage.key(index): Retrieves the key at a given index.



// 1. Save data to local storage
localStorage.setItem("username", "Ashu");
localStorage.setItem("age", "25");

// 2. Retrieve data from local storage
const username = localStorage.getItem("username");
const age = localStorage.getItem("age");

console.log(username); // Output: "Ashu"
console.log(age); // Output: "25"

// 3. Remove a specific item
localStorage.removeItem("age");

// Try to retrieve the removed item
console.log(localStorage.getItem("age")); // Output: null

// 4. Clear all items
localStorage.clear();

// Check the length of local storage
console.log(localStorage.length); // Output: 0

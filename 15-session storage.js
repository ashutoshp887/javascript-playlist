// Q15. what is session storage?
// Ans: Session storage is a web storage API that allows you to store key-value pairs in the user's session. 
// It is similar to localStorage, but The data persists only as long as the browser tab is open. 
// Once the tab is closed, the stored data is cleared.

// Key Methods:
// sessionStorage.setItem(key, value): Stores a key-value pair.
// sessionStorage.getItem(key): Retrieves the value for a given key.
// sessionStorage.removeItem(key): Removes the key-value pair by key.
// sessionStorage.clear(): Clears all stored data in session storage.
// sessionStorage.length: Returns the number of items in session storage.
// sessionStorage.key(index): Retrieves the key at a given index.



// 1. Save data to session storage
sessionStorage.setItem("username", "Ashu");
sessionStorage.setItem("age", "25");

// 2. Retrieve data from session storage
const username = sessionStorage.getItem("username");
const age = sessionStorage.getItem("age");

console.log(username); // Output: "Ashu"
console.log(age); // Output: "25"

// 3. Remove a specific item
sessionStorage.removeItem("age");

// Try to retrieve the removed item
console.log(sessionStorage.getItem("age")); // Output: null

// 4. Clear all items
sessionStorage.clear();

// Check the length of session storage
console.log(sessionStorage.length); // Output: 0

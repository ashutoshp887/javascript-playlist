// Q16. what is cookies?
// Ans: Cookies in JavaScript are small text files that are stored on the user's computer when a website is visited. 
// They are used to store information such as the user's preferences, session data, and authentication tokens.
// Cookies can also be used to track user behavior and analytics data.

// 1. Setting a cookie
document.cookie = "username=Ashu";

// 2. Reading cookies
console.log(document.cookie); // Output: "username=Ashu"

// 3. Updating a cookie
document.cookie = "username=AshuUpdated";

// 4. Deleting a cookie
document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
console.log(document.cookie); // Output: ""

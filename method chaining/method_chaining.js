// method chaining = calling one method after another in one continuous line of code

let userName = window.prompt("Enter your username");

// ----------- No method chaining ------------
// userName = userName.trim();
// let letter = userName.charAt(0);
// letter = letter.toUpperCase();

// let extrchars = userName.slice(1);
// extrchars = extrchars.toLowerCase();
// userName = letter + extrchars
// console.log(userName);

// ----------- method chaining ------------
userName = userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1).toLowerCase();
console.log(userName);
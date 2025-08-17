// string slicing = creating a substring from a portion of another string
//                  string.slice(start, end)

let name = "Bro Code";
console.log(name.slice(0, 3));
console.log(name.slice(4, 8));
console.log(name.slice(-8))

let firstName = name.slice(0, name.indexOf(" "))
let lastName = name.slice(name.indexOf(" ") + 1)

console.log(`your first name is ${firstName} and you last name is ${lastName}`);

let email = "joseph@gmail.com";
let userName = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@"),)

console.log(userName)
console.log(extension)
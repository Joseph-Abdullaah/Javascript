// String methods

let userName = "  yuUSuf  ";

console.log(userName.charAt(0));

console.log(userName.indexOf("s"));
console.log(userName.lastIndexOf('u'));

console.log(userName.length);

console.log(userName.trim());

console.log(userName.toUpperCase());
console.log(userName.toLowerCase());

console.log(userName.repeat(3));

console.log(userName.startsWith(' '))
console.log(userName.endsWith(' '))

console.log(userName.replaceAll(" ", ""))

let phone_num = "8098212342";


// add 0 in the start till the characters become 20
console.log(phone_num.padStart(20, '0')) 
// add 0 in the end till the characters become 20
console.log(phone_num.padEnd(20, "0"))

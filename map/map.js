// map() = accepts a callback and applies that function
//         to each element of an array, then returns a new array
//         array.map(callback)

//         [1, 2, 3].map(x => x * 2)  → [2, 4, 6]
//
// Use map() when you need a new transformed array .







const numbers = [1, 2, 3, 4, 5];
squared = numbers.map(double);
console.log(squared);

function double(element){
    return Math.pow(element, 2);
}


const student = ["ahmed", "mohamed", "ali"];
const studentUpper = student.map(uppercase);

console.log(studentUpper);

const studentLower = student.map(lowercase);
console.log(studentLower)

function uppercase(element){
    return element.toUpperCase();
}


function lowercase(element){
    return element.toLowerCase();
    
}


const date = ["2020-4-12", "2025-10-5", "2023-7-20"]
const formattedDates = date.map(formatDates);
console.log(formattedDates);


function formatDates(element){
    const parts = element.split("-");
    return `month: ${parts[1]}/day: ${parts[2]}/year: ${parts[0]}`;

}
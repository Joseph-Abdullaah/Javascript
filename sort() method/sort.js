// Sort() = used to sort elements of an array in place
//          sorts element as strings in lexicographic order, not alphabetical
//          lexicographic = (alphabet + numbers + symbols) as strings

let fruits = ["banana", "apple", "orange", "pineapple", "coconuts "]
console.log(fruits.sort())

let numbers = [2, 4, 5, 6, 7, 1, 3, 9, 8, 10];


/*
When the sort() function compares two values, 

it sends the values to the compare function,

and sorts the values according to the returned (negative, zero, positive) value.

If the result is negative, a is sorted before b.

If the result is positive, b is sorted before a.

If the result is 0, no changes are done with the sort order of the two values.

*/


numbers.sort((a, b) => (a - b));
console.log(numbers);

// reversed order

numbers.sort((a, b) =>(b - a));
console.log(numbers)

const people = [
    { name: "John", age: 51 },
    { name: "Mohamed", age: 15 },
    { name: "Ali", age: 32 }
  ];
  
  // Sort by age in ascending order
  people.sort((a, b) => a.age - b.age);
  console.log("Sorted by age (ascending):", people);
  
  // Sort by age in descending order
  people.sort((a, b) => b.age - a.age);
  console.log("Sorted by age (descending):", people);
  
  // Sort by name in lexicographic order (case-insensitive)
  people.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  console.log("Sorted by name (lexicographic):", people);
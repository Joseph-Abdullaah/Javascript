// rest parameter = (...rest) allow a function work with a variable
//                  number of arguments by bundling them into an array 
           
// spread expands the elements of an array into separate elements
// rest bundles the elements of an array into a single element 

function openFridge(...foods){
    console.log(foods);
    console.log(...foods);
    console.log(typeof foods)
}

const food1 = "sushi";
const food2 = "pizza";
const food3 = "pasta";
const food4 = "salad";

openFridge(food1, food2, food3, food4);
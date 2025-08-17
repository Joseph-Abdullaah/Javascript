// forEach() = method used to iterate over the elements
//             an array and applied to specified function (callback)
//             to each element 
//             it does not return new array
//             array.forEach(callback)
//             element, index , array are provided 
//
//             [1, 2, 3].forEach(x => console.log(x)) → Logs 1, 2, 3


// Use forEach() when you just want to perform an action on each element 
// without creating a new array.



let number = [1, 2, 3, 4, 5];
number.forEach(double);
number.forEach(display)

number.forEach(triple)
number.forEach(display)


function display(elements){
    console.log(elements)
}

function double(element, index, array){
    array[index]  = element * 2;
    
}

function triple(element, index, array){
    array[index] = element * 3;
}



let fruits = ["apple", "banana", "orange"];

fruits.forEach(uppercase);
fruits.forEach(show);


fruits.forEach(lowercase)
fruits.forEach(show);

fruits.forEach(capitalize);
fruits.forEach(show);


function show(element){
    console.log(element)
}

function uppercase(element,index,array){
    array[index] = element.toUpperCase();
}

function lowercase(element, index, array){
    array[index] = element.toLowerCase();
}

function capitalize(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1).toLowerCase()
}
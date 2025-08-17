// reduce() = combines all the elements of an array into a single value
//            it takes a callback function and an initial value which is accumulator by default 
//            array.reduce(callback, initialValue)




let numbers = [1, 2, -3, 4, 5];

// if we pass 0 as the initial value, then the accumulator will be 0
// if we didn't pass any value as the initial value, then the accumulator will be the first element of the array

// accumulator = 0, currentValue = 1 , accumulator = 1,
// accumulator = 1, currentValue = 2, accumulator = 3,
// accumulator = 3, currentValue = -3, accumulator = 0,
// accumulator = 0, currentValue = 4, accumulator = 4,
// accumulator = 4, currentValue = 5, accumulator = 9




const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
 }, 0)

console.log(sum)


sums = numbers.reduce(sm, 0);

function sm(accumulator, currentValue){
    return accumulator + currentValue
}

console.log(sums)
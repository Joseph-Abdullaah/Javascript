// filter() = creates a new by filtering 
//            out elements 


let numbers = [1, 2, 3, 4, 5, 6, 7];

evenNumbers = numbers.filter(isEven);
console.log(evenNumbers);

oddNumbers = numbers.filter(isOdd);
console.log(oddNumbers);

primeNumbers = numbers.filter(isPrime);
console.log(primeNumbers);

function isEven(element){
    return element % 2 === 0; // take element the return true
                              // stores them into new array 
}

function isOdd(element){
    return element % 2 !== 0;  // take element the return true
                               // stores them into new array
}

function isPrime(element){
    return element % 2 !== 0 && element % element === 0;
}
// Closure = a function defined inside of another function,
//           the inner function has access to the variables and scope
//           of the outer function

//           allow for private variables and state maintenance 
//           used frequently in JS framework like React and Angular 

let message = "hello "
function outer(){

    let message = "hello world";
    function inner(){
        console.log(message);
    }

    inner();
}

outer();



function createCounter(){
    let count = 0;
    function increment(){
        count++;
        console.log(`counter increase by ${count}`);
    }

    function getCount(){
        return count;
    }

    // it returns in as an object
    // its short hand of this 
    // return { increment: increment, getCount: getCount };
    return {increment, getCount};

}


let counter = createCounter();
counter.increment();
counter.increment();
console.log(`the current count is ${counter.getCount()}`)


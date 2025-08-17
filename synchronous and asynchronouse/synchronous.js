// synchronous = execute line by line consecutively in sequential manner
//               code that wait an operation to complete.

// asynchronous = allow multiple operation to be performed concurrently without waiting 
//                does't block execution flow  and allow the program to continue
//                (I/O operation, network, request, fetching date)
//                handled with: callback, promises, async/await

// setTimeOut() is one of the asynchronous function



setTimeout(() =>console.log("task 1"), 3000);

console.log("task 2")
console.log("task 3")
console.log("task 4")




function func1(callback){
    setTimeout(() => {console.log("(tast 1) which is asynchronous");
                     callback();}, 3000)
}

function func2(){
    console.log("task 2")
    console.log("task 3")
    console.log("task 4")
}

func1(func2);
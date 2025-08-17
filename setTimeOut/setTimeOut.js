// setTimeOut = function in javascript that allow you to schedule
//              the execution of a function after amount of time in (milliseconds)
//              Times are approximate (varies based on the work load of the javascript run time )

//              setTimeout(function, delayInMs)
// clearTimeOut() = can cancel timeOut before it triggers 

function sayHello(){
    alert("hello")
}

setTimeout(sayHello, 3000);

// also this works 

setTimeout(() => alert("hello world"), 3000)


const clearTimeOut = setTimeout(() => alert("hi"), 4000);
clearTimeout(clearTimeOut); // this cancels clearTimeOut execution
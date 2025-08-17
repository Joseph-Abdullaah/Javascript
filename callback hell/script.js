// callback hell : Situation in javascript where callback
//                 are nested within other callbacks to the degree 
//                 where the code is difficult to read and maintain
//                 old pattern to handle asynchronous code
//                 now replaced with promises and async/await



// Example of callback hell
function task1(callback){
    setTimeout(() => {
        console.log("Task 1 completed");
        callback();
    }, 2000);
}

function task2(callback){
    setTimeout(() => {
        console.log("Task 2 completed");
        callback();
    }, 1000);
}

function task3(callback){
    setTimeout(() => {
        console.log("Task 3 completed");
        callback();
    }, 1500);
}

function task4(callback){
    setTimeout(() => {
        console.log("Task 4 completed");
        callback();
    }, 2000);
}

// Using callback hell to execute tasks sequentially
task1(() => {
    task2(() => {
        task3(() => {
            task4(() => {
                console.log("All tasks completed");
            });
        });
    });
});
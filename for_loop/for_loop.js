// for loop = repeat some code in a LIMITED amount of times

for (let i = 1; i <= 3; i+=2){
    console.log(i)
    console.log("hello world");
}

for (let i = 1; i <= 20; i++){
    if (i === 13){
        continue; // 13 will be skipped from the loop
    }   
    else{
        console.log(i)
    }
}

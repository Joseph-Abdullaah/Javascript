// switch = can be an efficient replacement of many if else statements

//  switch(condition){
//        case condition:
//            code execution 
//            break
// }
// 
// break = breaks the switch once the case matches and its compulsory 


let day = 7;

switch(day){
    case 1:
        console.log("today is saturday")
        break
    
    case 2:
        console.log("today is sunday")
        break
    
    case 3:
        console.log("today is monday")
        break

    case 4:
        console.log("today is tuesday")
        break
    
    case 5:
        console.log("today is wednesday")
        break
    
    case 6:
        console.log("today is thursday ")
        break

    case 7:
        console.log("today is friday")
        break

    default:
        console.log(`${day} is not a day`)
}


let grade = 90;
let score;
switch(true){
    case grade >= 90:
        score = "A";
        break
}

console.log(score)
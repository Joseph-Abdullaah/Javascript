// Date object = object the contain values that represent date and time
//               these date objects can be formatted 

// Date(year, month, date, hours, minutes, seconds, milliseconds)

const date1 = new Date();
console.log(date1);

// month counts from 0 to 11
const date2 = new Date(2005, 0, 17);
console.log(date2);

// passing to the sting representation is also valid 
const date3 = new Date("2020-04-12T10:51:00Z");
console.log(date3)



// if you pass one parameter it interprets into second
// convert that second into full complete date
// Zero time is January 01, 1970 00:00:00 UTC.

const date4 = new Date(-100000);
console.log(date4)


// individual date components

const date5 = new Date();
year = date5.getFullYear();
console.log(year)

month = date5.getMonth();
console.log(month, "note javascript counts month from 0 to 11");

day = date5.getDate(); // its getDate() not getDay()
console.log(day);

hours = date5.getHours();
console.log(hours);

minutes = date5.getMinutes();
console.log(minutes);

seconds = date5.getSeconds();
console.log(seconds);

dayOfWeek = date5.getDay();
console.log(dayOfWeek); // day starts from monday = 1 to sunday = 0

// setting date components

const date6 = new Date();

date6.setFullYear(2020);
date6.setMonth(11);
date6.setDate(12);
date6.setHours(10);
date6.setMinutes(10);
date6.setSeconds(10);
date6.setMilliseconds(10);

console.log(date6);




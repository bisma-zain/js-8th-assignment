var now = new Date();
console.log(now);



var now = new Date();

console.log("Year: " + now.getFullYear());
console.log("Month: " + now.getMonth()); 
console.log("Date: " + now.getDate());
console.log("Day: " + now.getDay()); 
console.log("Hours: " + now.getHours());
console.log("Minutes: " + now.getMinutes());
console.log("Seconds: " + now.getSeconds());



var customDate = new Date(2026, 3, 24, 10, 30, 0);

console.log(customDate);



var now = new Date();

now.setFullYear(2030);


now.setMonth(11); 


now.setDate(15);


now.setHours(18);

console.log(now);
let d1 = new Date(); 
console.log(d1)
// let d2 = new Date("2026-11-01");
// console.log(d2)
// let d3 = new Date(2026, 10, 2);
// console.log(d3)
//getter methods
console.log(d1.getFullYear())
console.log(d1.getMonth())
console.log(d1.getDate())
console.log(d1.getDay())
console.log(d1.getHours())
console.log(d1.getMinutes())
console.log(d1.getSeconds())
console.log(d1.getMilliseconds())
console.log(d1.getTime())
console.log(d1.getTimezoneOffset())

//getter utc methods
console.log("Utc methos of getter")
console.log(d1.getUTCFullYear())
console.log(d1.getUTCMonth())
console.log(d1.getUTCDate())
console.log(d1.getUTCDay())
console.log(d1.getUTCHours())
console.log(d1.getUTCMinutes())
console.log(d1.getUTCSeconds())
console.log(d1.getUTCMilliseconds())
// //setter methods
// d1.setFullYear(2025)
// d1.setMonth(9)
// d1.setDate(20)
// d1.setHours(23)
// d1.setMinutes(57)
// d1.setSeconds(0)
// d1.setMilliseconds(0)
// console.log(d1)
//formatting string methods
console.log(d1.toString());
console.log(d1.toDateString())
console.log(d1.toTimeString());
console.log(d1.toISOString());
console.log(d1.toUTCString());
console.log(d1.toLocaleString());
console.log(d1.toLocaleDateString());
console.log(d1.toLocaleTimeString());
//static methods
console.log(Date.now());

console.log(Date.parse("2026-11-02"));

console.log(Date.UTC(2026, 10, 2));





/*let x={value:1};
let y={...x};
x.value=0;
console.log(x);
console.log(y);

/* جلسه جدید در رابطه با آبجکت های داخلی   */
/*const x=Math.sqrt(64);
const y=Math.min(64,53,7);
const z=Math.round(6.4);
console.log(x);
console.log(y);
console.log(z);
const date=new Date("April 10 1998 18:44");
console.log(date.toLocaleString("fa"));
const text="Hello my friend";
const length=text.length;
console.log(length);
console.log(text[0]);
console.log(text.includes("H"));
console.log(text.includes("s"));
console.log(text.startsWith("s"));
console.log(text.endsWith("0"));
console.log(text.replace("e", "a"));
console.log(text.toLowerCase());
console.log(text.toUpperCase());
console.log(text.split(" "));
// there are x students in class y
const classes=[{
    title:"a",
    population:"10",
},
{title:"b",
    population:"12",},
    {title:"c",
    population:"15",},
    {
title:"d",
    population:"17",},
    {
    title:"e",
    population:"11",},
];
for( let item of classes){
console.log(`there are ${item.population} students in class ${ item.title}`);
}

/* تمرین جلسه16 در رابطه با آبجکت های داخلی جاوااسکریپت  */
const text="my favorite color is red";
console.log(text.replace("red", "bule"));
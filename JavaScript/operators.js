let a=30;
let b=4;
console.log("Arithmetic operators");
//addition
console.log(a+b);
//subtraction
console.log(a-b);
//Multiplication
console.log(a*b);
//Division
console.log(a/b);
//Modulo
console.log(a%b);
//Exponentiation
console.log(a**b);
//Increment
console.log(++a);
//Decrement
console.log(--b);
// Arithmetic operator precedence
const x=2+3*4;
console.log(x);
// Assignment operators
console.log("Assignment operators");
// Simple Assignment
let c=7;
let d=5;
// addition Assignment
// c=c+5
c +=5;
console.log(c)
//subtraction Assignment
// d=d-4
d -=4;
console.log(d);
// comparison operators
console.log("comparison operators");
let e=1;
// Greater than 
console.log(e>0);
// Greater than  or equal
console.log(e>=1);
// less than
console.log(e<1);
// less than or equal to
console.log(e<=1);
//Equal to
console.log(e ===1);
// Not equal to
console.log(e !==1);
// Loosly Equal to 
console.log(e =="1");
// Ternary opertor عملگرهای سه تایی
console.log("Ternary Operator");
const f=10;
const isPozitive=f>0? "Yes" :"No";
console.log(isPozitive);
// Logical Operators عملگرهای منطقی
console.log("Logical Operators");
const g=10;
// AND  همه شرط ها باید درست باشن
console.log(true&& true);
console.log(true && false);
console.log(false && true);
console.log(false && false);
//OR کافیه یکی از شرط ها درست باشه تا جواب درست باشه
console.log(true|| true);
console.log(true || false);
console.log(false || true);
console.log(false || false);
//NOT همه چیز رو برعکس میکنه
console.log(!true);
console.log(!false);
// شبه صحیح و شبه غلط
//Falsy and Truthy values
// undefined
// null
//0
// ""
const isflase = false ? "NO" : "Yes";
console.log(isflase);








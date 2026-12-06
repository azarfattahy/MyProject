/*const mark=70;
const ispassed=mark >=60 ? true: false;
console.log(ispassed);

/*var mark=70;
var ispassed=mark >=60 ? true: false;
console.log(ispassed);*/

/*const price=600000;
if(price<100000){
    console.log("0% discount");
}else if(price <500000){
    console.log("10% discount ");
}else{
    console.log("20% discount");
}*/
/*
const price=200000;
let finalprice;
if(price<100000){
    finalprice=price;
}else if(price <500000){
const discount=(price*10)/100;
finalprice=price-discount;
}else{
    console.log("20% discount");
}
console.log(finalprice);
*/
/*
const price=600000;
let finalprice;
if(price<100000){
    finalprice=price;
}else if(price <500000){
const discount=(price*10)/100;
finalprice=price-discount;
}else{
    const discount=(price*20)/100;
    finalprice=price-discount;
}
console.log(finalprice);*/

/* tamrin jalaseh 8 if/else*/


/*let price=400000;
//let finalprice;
if(price<500000){
    const discount=(price*20)/100;
    //price=price-discount;
    price-=discount;
}
console.log(price);*/

const mark= 33;
let grade;
if(mark <0 || mark>100){ 
   console.log("نمره بین 0 تا 100 باشد");
}if(mark < 70){
    grade='F';
    console.log("نمره شما F است");
}else if (mark>=71 && mark <=80){
    grade='C';
    console.log("C");
} else if(mark>=81 && mark <=90){
    grade='B';
    console.log("B");
}
else{
     mark >=91 && mark <=100
     grade='A';
         console.log("A");
}





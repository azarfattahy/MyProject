function calculateDiscount(discount,price){
    const discountedprice=(price*discount)/100;
  const result=price-discountedprice;
  return result;
}
const finalprice=calculateDiscount(10,1000000);
console.log(finalprice);
/*محاسبه قیمت چند محصول باهم*/

function calculateDiscount1(discount,...prices){
    console.log(prices);
    let totalprice=0;
    for(let price of prices){
      totalprice+=price;  
    }
   const discountedprice=(totalprice*discount)/100;
  const result=totalprice-discountedprice;
  return result;
}
const finalprice1=calculateDiscount1(10,1000000,2000000,300000,500000);
console.log(finalprice1);

/* تمرین جلسه 19 در رابطه با توابع عملگر 
یک اَرو فانکشن بنویسید که یک عدد دریافت میکنه به اسم مینمم یا حداقل..
بعد از ورودی اول، فانکشن تعداد نامشخصی از اعداد دریافت میکنه.
داخل فانکشن یک لوپ بنویسید که تک تک اعداد ورودی را چک میکنه
 و اگر از حداقل  یا مینیمم بزرگتر بودند کانسول لاگ شون میکنه
*/

function findMax(Minimum=0){
let Max=Minimum;
while(true){
let number=Number(
prompt("یک عدد وارد کنید; برای پایان یک عدد منفی بنویسید:"
));
if (number<0){
break;
}
if(numer>Max){
Max=number;}
}
console.log("500", Max);}
findMax(100,300,500,6,5,78,6);
/*
const minOrMax=(num) =>{
    return(...numbers) =>{
        numbers.forEach((n) =>{
            if(n>num){
                console.log(n);
            }
        });
    }
};

const checkNumbers=minOrMax(10);
checkNumbers(5,12,20,8,3);
const checkOtherNumbers=minOrMax(50);
checkOtherNumbers(40,60,30,75);*/
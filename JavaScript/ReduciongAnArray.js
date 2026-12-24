const numbers=[3,2,1,10,27,36,47,4,100];
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
    const result=products.reduce((accumilator,item)=>{    
   return accumilator+item.price;
}, 0 );
console.log(result);

/*   تمرین جلسه سی و پنجم
ریدوس کردن آرایه
میانگین قیمت ماشین ها را حساب کن
*/
const Products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
const Result=products.reduce
((sum,car)=>
    sum+car.price,0)/Products.length;
console.log(Result);
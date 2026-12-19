const numbers=[3,2,1,10,27,36,47,4,100];
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
     const result=products.map((item)=>{    
    //return item.title;
    return `<li>
    <div>${item.title}</div>
    <div>${item.price}</div>
    </li>`;
});
console.log(result);
/*     تمرین جلسه سی و چهارم: مپ کردن آیتم های آرایه
یک اَری جدید درست کن که فقط شامل قیمت ماشین هاست.
*/
const cars=[
{carName:"A",price:30000},
{carName:"B",price:70000},
{carName:"C",price:777000},
{carName:"D",price:1400},
{carName:"E",price:26000},
];
const Result=cars.map((item)=>{
return item.price;
});
console.log(Result);
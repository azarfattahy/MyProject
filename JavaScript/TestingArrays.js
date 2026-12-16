const numbers=[3,2,1,10,27,36,47,4,100];
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
//const result=numbers.every(function(item){
//const result=products.every(function(item){
    const result=products.some(function(item){
    //return item>10;
    
    return item.price===400;
        //return item.price>=1;
});
console.log(result);
/*      تمرین جلسه سی و دوم  
چک کن آیا تمام آیتم های داخل اَری ماشین ها سال تولیدشون بعد از 1400 هستش یا خیر
*/
const cars=[
    {title:"pride", production:1404},
     {title:"benz", production:2022},
    {title:"bmv", production:2020},
    {title:"glx", production:1386},
    {title:"mercedes", production:2023},
    {title:"206", production:1399},

];
//const Result=cars.every(function(items){
const Result=cars.some(function(items){
return items.production>1400;
});
console.log(Result);
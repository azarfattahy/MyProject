const numbers=[3,2,1,10,27,36,47,4,100];
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
   // const result=numbers.filter(function(item){   
    //const result=products.filter(function(item){ 
     const result=products.filter((item)=>{    
    
    return item.price<30000;
});
console.log(result);
/*  تمرین جلسه سی و سوم
تمام ماشین هاب قدیمی تر از 1400 را از داخل اَری ماشین ها فیلتر کن و بقیه موارد را نگه دار
*/
const cars=[
    {title:"pride", production:1404},
     {title:"benz", production:1401},
    {title:"bmv", production:1394},
    {title:"glx", production:1397},
    {title:"mercedes", production:1402},
    {title:"206", production:1399},

];
const Result=cars.filter((items)=>{
return items.production>=1400;
});
console.log(Result);
/*const fruits=["Orange","Banana", "apple","appricot"];
const sortedFruits=fruits.sort(function(a, b){
const first=a.toLocaleLowerCase();
const second=b.toLocaleLowerCase();
//const second=b.toLocaleUpperCase();
if(first>second){
    return 1
}else if(first<second){
return -1
}else{
    return 0
}
});
console.log(sortedFruits); 
*/
/*
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
const sortedProducts=products.sort(function(first,second){
if(first.price>second.price){
return -1
}else if(first.price<second.price){
    return 1
}else{
        return 0
}
});
console.log(sortedProducts);
/*
const numbers=[3,2,1,5,0,8,10,27,36,47,4,100];
//const sorterNumbers=numbers.reverse();
const sorterNumbers=numbers.sort(function(first,second){
    //if(first>second){
      //  return 1
    //}else if(first<second){
      //  return-1
    //}
    if(first>second){
        return -1
    }else if(first<second){
        return 1
    }
    else{
        return 0
    }
});
console.log(sorterNumbers);*/

/*     تمرین جلسه سی و یکم  مرتب سازی آرایه ها
اَری ماشین ها را براساس تولید از جدید به قدیم مرتب کن

*/

const cars=[
    {title:"pride", production:2017},
     {title:"benz", production:2022},
    {title:"bmv", production:2020},
    {title:"glx", production:2007},
    {title:"mercedes", production:2023},
    {title:"206", production:2010},

];
const sortedcars=cars.sort(function(New,old){
if(New.production>old.production){
    return -1
}else if(New.production<old.production){
    return 1
}else{
    return 0
}
});
console.log(sortedcars);
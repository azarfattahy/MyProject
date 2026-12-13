const numbers=[1,2,3,4,5,6];
//for(let number of numbers){
  //  console.log(number);
//}
/* لوپ for... of دقیقا مشابه متد forEach() هستش و هر دو یک کار رو انجام میدهند.*/
//numbers.forEach(function(number,index){
numbers.forEach((number,index)=>{
 console.log(number);
    console.log(index);
})

/* تمرین جلسه 29
با استفاده از متد forEach 
روی اَری ماشین ها لوپ بزن و مواردی که ایندکس اشون مثبته در کانسول لاگ کن.
*/

const cars=["BMV","Benz","Audi","Toyota","Honda"];
cars.forEach((car,index)=>{
    if(index>0){
        console.log(car,index);
    }
});
   

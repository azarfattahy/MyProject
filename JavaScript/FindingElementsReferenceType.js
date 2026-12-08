const users=[
    {
     id:"1",
     firstName:"Hamid",
     lastName:"Ahmadi",
     age:30,
    },
    {
        id:"2",
          firstName:"keyvan",
     lastName:"Azizi",
     age:25,
    },
    {
        id:"3",
          firstName:"Hamid",
     lastName:"Hassani",
     age:20,
    },
];
//const foundUser= users.find(function (user) {
    const foundUser= users.findIndex(function (user) {
   return user.firstName ==="Reza";
});
console.log(foundUser);

/*   تمرین جلسه 27 
توی اری ماشین ها جستجو کندو یک ماشین که قیمتش کمتر از 200 میلیون است را پیدا کن
*/
const cars=[
    {
        id:"1",
        carName:"Mercedes",
        model:"2016",
        price:20000000000,
},
{
     id:"2",
        carName:"Benz",
        model:"2013",
        price:30000000000,
},
{
     id:"3",
        carName:"pride",
        model:"2010",
        price:190000000,
},
];
const foundCar=cars.find(function(car){
return car.price<2000000000
});
console.log(foundCar);
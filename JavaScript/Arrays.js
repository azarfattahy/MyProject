const numbers=[3];
numbers.unshift(1,2);
numbers.push(5,6);
numbers.splice(3,0,4);
console.log(numbers);

/* تمرین جلسه 24 */
const cars=[{brand:"toyota",color: "red", Year:"2012",price:20000},
    {brand:"honda",color: "white", Year:"2018",price:17000},
    {brand:"ford",color: "blue", Year:"2021",price:22000}
];
const newCar={brand:"BMW", color:"red", Year:"2023", price:"4500"};
cars.splice(2,0,newCar);
//localStorage.setItem('savedcars',JSON.stringify(cars));
console.log(cars);

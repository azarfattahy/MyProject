//const first=[1,2,3];
//const second=[4,5,6];
//const first=[{value:1}];
//const second=[{value:2}];
//const combined=[...first,...second,{value:3}];
//const combined=first.concat(second);
//console.log(combined);
const numbers=[1,2,3,4,5,6];
const slice=numbers.slice(2,4);
console.log(slice);

/*  تمرین جلسه 26 از ترکیب و برش آرایه ها  */

const carName=["Pride", "Benz","BMV",206,"Mercedes",207,"MVM"];
const ArrayNew=["Maserati", "Ferrari","Bugatti",405];
const Arrays=[...carName,...ArrayNew,{value:3}];
console.log(Arrays);
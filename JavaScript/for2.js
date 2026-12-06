/* for...in*/
const userInfo={
firstName:"hamid",
LastName:"Javadi",
age: 30,
isMarried: false,
phoneNummer:"09121234567",
};
//console.log(userInfo.phoneNummer);
//console.log(userInfo["phoneNummer"]);
for(let key in userInfo){
    //console.log(key);
    console.log(userInfo [key]);
}
/* tamrin jalseh 11 for..in  */
const filmInfo={
    filmName:"خفاش",
    directorsName:"علی اصغر شادروان",
    Yearofconstruction:"1376",
    Actors:"بیژن امکانیان- ژاله صامتی-رامبد شرآبی",
};
for(let key in filmInfo){
    console.log(filmInfo[key]);
}
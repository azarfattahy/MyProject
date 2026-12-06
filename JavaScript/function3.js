/*function sum(num1,num2){
    console.log(arguments);
    //if(num1 && num2){
    //return num1 + num2;
   // }else{
    //    return "ورودی غلط";
    //}
}
const total=sum(5,2,6);
console.log(total);*/

function sum(){
    let result=0;
    for(let item of arguments){
        if(typeof item==="number"){
        result +=item
        }
        console.log(result);
    }
    return result;
}
const total=sum(2,5,6,10,23,17, undefined,7);
console.log(total);

/*   */
const checkNumbers=(numbersarray) => {
for(const number of numbersarray){
    if (number>0){
        console.log("positive");
    }else if(number<0){
        console.log("navigation");
    }else{
     console.log("zero")
    }
}};
checkNumbers([1,0,2,0,-5,0,-3]);
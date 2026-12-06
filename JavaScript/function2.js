hi("hamid");
function hi(userName){
    console.log("hi " + userName );
}
const bye=function(userName){
    console.log("bye " + userName );
};
bye("samira");
const greetings=(userName)=>{
console.log(`hi, how are you ${userName}?`);
};  
greetings("keyvan");
/*  جواب تمرین جلسه 17 در مورد فانکشن یا تابع*/
const checkEvenOrOdd=(number)=>{
    if(number%2===0){
        return "Even";
    }else{
        return "Odd";
    }
};
console.log(checkEvenOrOdd(4));
console.log(checkEvenOrOdd(11));

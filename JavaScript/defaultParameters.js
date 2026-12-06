/*function calculateInteres(amount,time,rate){
const interes=amount*rate/100*time;
return amount+interes;
}
const finalAmount=calculateInteres(100000000,5,12);
console.log(finalAmount);
*/
const calculateInteres=(amount,time=5,rate=12)=>{
const interes=amount*rate/100*time;
return amount+interes;
}
//const finalAmount=calculateInteres(100000000,10,20);
const finalAmount=calculateInteres(100000000,undefined,20);
console.log(finalAmount);
/* حل تمرین جلسه 20 */
const addNamber=(addaval,adddovom=3)=>{
    const Add=addaval**adddovom;
    return Add;
}
const finalAdd=addNamber(7,undefined);
console.log(finalAdd);
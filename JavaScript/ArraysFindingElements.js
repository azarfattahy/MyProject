const Arrays=[1,2,3,4,5,6,1,2];
const itemIndex = Arrays.indexOf(7);
//const isInArray = Arrays.indexOf(7)!==-1;
const isInArray = Arrays.includes(3);
console.log(isInArray);
console.log(itemIndex);
console.log(Arrays.lastIndexOf(6));

/*  تمرین جلسه 26 */
const numbers=[4,1,23,5,19,3,7,9,17,13];
const hasEvenNumber= numbers.some(num=>num%2===0);
if(hasEvenNumber){
    console.log("این آرایه حداقل دارای یک عدد زوج است");
}else{
    console.log("هیچ عدد زوجی در این آرایه وجود ندارد");
}
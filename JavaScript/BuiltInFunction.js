/*
//const x=5;
const x="100";
//const y=x.toString();
//const y=parseInt(x);
//const y=+x;
const y=50;
//console.log(x +y);
console.log(+x +y);
//console.log( typeof y);*/
/*
setInterval(function(){
    console.log("Interval");
},3000);
setTimeout(function(){
console.log("Timer");
},3000);*/



const Interval= setInterval(function(){
    console.log("Interval");
},1000);
setTimeout(function(){
clearInterval(Interval);
},3000);

/*     تمرین جلسه 23 */
setTimeout(function(){
    console.log("alert");
},10000);
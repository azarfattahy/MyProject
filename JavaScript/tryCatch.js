const division=(a ,b)=>{
    try{
if(b==0){
        throw new Error("خطای تقسیم بر صفر");
    }
    }
    catch(error){
     return error;
    }   
};
const result=division(10,0);
//const result=division(10,2);
console.log(result); 

/* تمرین جلسه 21 */
const division1=(a,b)=>{
if(a===undefined||b===undefined){
    throw new Error("هر دو عدد برای انجام عملیات تقسیم ضروری هستند.");
}
if(typeof a!=='number'||typeof b!=='number'){
    throw new Error("ورودی ها باید از نوع عددی باشند");
}
if(b===0){
    throw new Error("تقسیم بر صفر مجاز نیست");
}
return a/b;
};
try{
    console.log("نتیجه تقسیم 10بر 2:", division1(10,2));
}
catch(error){
    console.log(error.message);
}
try{
    console.log("نتیجه تقسیم 5 بر 0:", division1(5,0));
}
catch(error){
    console.error(error.message);
}
try{
    console.log("تلاش برای تقسیم با ورودی ناقص:",division1(10));
}
catch (error){
    console.error(error.message);
}
try{
    console.log("نتیجه تقسیم 5 بر 0:", division1(5,0));
}
catch(error){
    console.error(error.message);
}
try{
    console.log("تلاش برای تقسیم با ورودی ناقص:",division1(10));
}
catch (error){
    console.error(error.message);
}
try{
    console.log("تلاش برای تقسیم با ورودی غیرعددی:", division1(10,"a"));
}
catch(error){
    console.error(error.message);
}
try{
    console.log("تلاش برای تقسیم با ورودی نامشخص:",division1());
}
catch (error){
    console.error(error.message);
}
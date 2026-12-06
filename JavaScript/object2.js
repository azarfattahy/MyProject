/*const product={
    brand:"Apple",
    title:"Mackbook pro",
    ram:"1TB",
    //color:"silver",
    stock: {
        silver:10,
        white:15,
    },
    isActive:true,
    price: 100000000,
    discount:10,
    accessories:["charger", "mouse","pad"],
};
/*console.log(product.price);
console.log(product["color"]);
console.log(product.discount + " " +product.ram);*/
/*
function finalprice(price,discount){
    const discountedprice=(price*discount)/100;
    finalprice=price-discountedprice;
    return finalprice;
}
for(let key in product){
    console.log(key);
    console.log(product[key]);
}
const finalpriceValue=finalprice(product.price, product.discount);
console.log(finalpriceValue);*/
/*   تمرین جلسه 14 با موضوع آبجکت ها*/
const userInfo={
    Name:"azar",
    birthYear: 2002,
    Education:"Bachelors Degree",
    Address:"Iran",
    isUnderThirty(){
 const currentYear=new Date().getFullYear();
    console.log(currentYear);
    const age= currentYear-this.birthYear;
    console.log(age);
    //console.log(this.isUnderThirty);
    return age<30;
    }
};
const isUnderThirty=(userInfo.birthYear);
console.log( userInfo.isUnderThirty());

class user{
    constructor(Name,birthYear,Education,Address){
        this.Name=Name;
        this.birthYear=birthYear;
        this.Education=Education;
        this.Address=Address;
    }
    isUnderThirty(){
    const currentYear=new Date().getFullYear();
    console.log(currentYear);
    const age= currentYear-this.birthYear;
    console.log(age);
    return age<30;
} 
}
    const user1= new user("azar",1992 ,"Bachelors Degree","Iran");
console.log(user1.isUnderThirty());

/*
const product={
    brand:"Apple",
    title:"Mackbook pro",
    ram:"1TB",
    //color:"silver",
    stock: {
        silver:10,
        white:15,
    },
    isActive:true,
    price: 100000000,
    discount:10,
    accessories:["charger", "mouse","pad"],
    finalprice(){
    const discountedprice=(this.price * this.discount)/100;
     const finalprice=this.price - discountedprice;
    return finalprice;
}
}; 
product.weight="1KG"
delete product.stock
    
for(let key in product){
    console.log(key);
    console.log(product[key]);
}
const finalpriceValue=product.finalprice();
console.log(finalpriceValue);*/
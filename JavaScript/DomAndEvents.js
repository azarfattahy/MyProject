const h1=document.querySelector("#test");
console.log(h1);
h1.remove();
/*  events:  */
window.onload=function(){
console.log("Hello!")
};
const button=document.querySelector("#btn");
console.log(button);
//button.onclick=function(){
function test(){
  const ok=confirm("Are you ok?");
  console.log(ok);
  //console.log("test");
  //const userName=prompt("what is your name?");
  //console.log(userName);
}
button.addEventListener("click",test);
//button.addEventListener("mouseover",test);





//console.log(window.innerWidth);
//window.open("http://www.google.com");
//console.log(window.location);
//window.location.reload();

/*  */
//console.log(window.document);
//document.getElementsByTagName("h1");
/*
const headers=document.getElementsByTagName("h1");
console.log(headers);


const header=document.getElementById("test");
console.log(header);

//const Header=document.querySelectorAll("#test");
const Header=document.querySelector("#test");
console.log(Header);
Header.textContent="123";
header.style.color="red";*/
/*
const P=document.createElement("P");
P.textContent="test";
const body=document.querySelector("body");
body.appendChild(P);
const products=[
{title:"a",price:100000},
{title:"b",price:20000},
{title:"c",price:505000},
{title:"d",price:400},
{title:"e",price:6000},
];
     const result=products.map((item)=>{    
    //return item.title;
    return `<li>
    <div>${item.title}</div>
    <div>${item.price}</div>
    </li>`;
}).join(""); 
  /*این باعث میشه خروجی متد مپ که اَری لیست آیتم ها باشد وارد متد جوین بشه
    و محصول نهایی که تگ های بهم چسبیده هستش 
    در متد جوین خارج بشه و در متغیر ریزالت قرار بگیرد. */
//console.log(result);
//const list=document.querySelector("#list");
//list.innerHTML=result;
//const joinedTags=result.join("");
//console.log(joinedTags);
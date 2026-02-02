// let fullname = "akshay";
// let age = 21;
// price = 999.99;
// x = null;
// y = undefined;
// isfollow = true;
// isfollow = false;


// fullname = "bhupender";
// age = 90;
// console.log(age);

// const student = {
//     fullname : "akshay singh",
//     age : 21,
//     cgpa : 9.0,
//     ispass : true,
// }

// student ["age"] = student["age"] + 1
// student ["fullname"] = "akshay";

// console.log (student["age"]);

// const product = {
//     title : " Ball Pen",
//     rating : 4,
//     offer : 5,
//     price : 270,
// };
//  console.log(product);

// const profile = {
//     username : "shradhakhapra",
//     isfollow : true,
//     post : 195,
//     follower : 569,
//     following : 4,
//     fullname : "shradhakhapra",
//     bio : "entrepreneur",
// }
// console.log(profile);

// Day-1

// arithmetic operators

// let a = 8;
// let b = 2;
// console.log ("a =",a , "b=", b);
// console.log("a+b =",a+b);
// console.log("a-b =",a-b);
// console.log("a*b =",a*b);
// console.log("a/b =",a/b);
// console.log("a%b =",a%b);
// console.log("a**b =",a**b);

// Unary Operator
// let a = 8;
// let b = 2;

// console.log ("a =",a , "b=", b);
// a++;
// b = b+1;
// console.log(a);

// a--;
// b = b-1;
// console.log(a)

// Assignment Operators

// let a = 8;
// let b = 2;

// a+=4;
// a-=4;
// a*=4;
// a/=4;
// a%=4;
// a**=4;
// console.log("a =",a);

// Comparision Operators


// let a = 8;
// let b = 2;

// console.log("a==b=", a==b);
// console.log("a!=b=", a!=b);
// console.log("a===b=", a===b);
// console.log("a!==b=", a!==b);
// console.log("a>=b=", a>=b);

// Logical Operators

// let a = 8;
// let b = 2;

// let cond1 = a < b;
// let cond2 = a===8;

// console.log("cond1&&cond2=", cond1&&cond2);
// console.log("cond1||cond2=", cond1||cond2);

// Conditional Statements
// if Statement

// let age = 21;

// if (age > 18){
//     console.log("you can Vote");
// }

// if (age < 18){
//     console.log("you Can't Vote");

// }
// let mode = "light";
// let color ;

// if (mode==="dark"){
//     color="black";
// }

// if (mode ==="light"){
//     color="white";
// }
// console.log(color)

// if else Statement

// let mode = "light";
// let color ;

// if (mode==="dark"){
//     color="black";
// }else {
//     color ="white";
// }
// console.log(color);

// let age = 21;

// if (age>18){
//     console.log("you can vote");
// }else{
//     console.log("you can't vote");
// }

// let num = 2;

// if (num % 2===0){
//     console.log(num, "is even number");

// }else{
//     console.log(num, "is odd num");
// }

// else-if statements

// let mode = "red";
// let color;

// if (mode==="dark"){
//     color = "black";
// }else if (mode==="pink"){
//     color = "pink";
// }else if (mode==="blue"){
//     color = "blue";
// }else 
//     (color="white");

// console.log(color);

// let age = 25;

// let result = age>= 18 ? "adult" : "not adult";
// console.log(result);

// let fullname = prompt("hii");
// console.log(fullname);

// let num = prompt("enter a number:");
// if (num%5 ===0){
//     console.log(num, "num is mult of 5");

// }else{
//     console.log (num, "num is not mult of 5");
// }

// let score = 20;

// if(score>=90 && score<=100){
//     console.log("grade = A");
// }else if(score>=70 && score<=89){
//     console.log("grade = B")
// }else if(score>=60 && score<=69){
//     console.log("grade = C")
// }else if(score>=50 && score<=59){
//     console.log("grade = D")
// }else{
//     console.log("grade =F")
// }
// DAY -2

// LOOPS

// for(let count = 1; count<=10; count++){
//     console.log("akshay");
// }

// let sum = 0;
// for(let i = 1; i<=10; i++){
//     sum = sum+i

// }console.log(sum);

// let i = 1;
// while(i<=10){
//     console.log("i=", i);
//     i++;
// }


// let i = 20;
// do{
//     console.log("akshay");
//     i++;
// }
// while(i<=10){

// }

// Array

// let marks = [98, 97, 99, 95, 90];
// console.log(marks);
// console.log(marks.length);

// let heroes = ["ironman, superman, thor"];
// console.log(heroes);

// array indices


// let marks = [98, 97, 99, 95, 90];
// console.log(marks[0]=91);
// console.log(marks);

// let heroes = ["ironman, superman, thor"];
// for(let i=0; i<heroes.length; i++){
//     console.log(heroes[i]);
// }

// let cities = ["delhi, mumbai, agra, kolkata, mumbai"];
// for(let city of cities){
//     console.log(city);
// }

// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// for (let val of marks){
//     sum +=val;
// }
// let avg = sum / marks.length;
// console.log(`avg marks of the clas is ${avg}`);

// let items = [250, 645, 300, 900, 50];
// let i = 0;

// for(let val of items){
//     let offer = val / 10;
//     items[i] = items[i]-offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }

// array methods

// let fooditems = ["potato. tomato, onion, ginger, carrot"];
// fooditems.push("chips");
// console.log(fooditems);

// let marvels = ["thor. ironman, spiderman"];
// let dc = ["superman, batman"];

// let heroes = marvels.concat(dc);
// console.log(heroes);

// let fooditems = ["potato. tomato, onion, ginger, carrot"];
// console.log(fooditems);
// console.log(fooditems.slice(1,4));

// let company = ["bloomberg, microsoft, uber, google. IBM, netflix"];
// company.push("amazon");
// console.log(company);

// function

// function myfunction (){
//     console.log("akshay");
//     console.log("bhupender");
// }
// myfunction();


// function myfunction (msg){
//     console.log(msg);
// }
// myfunction("hellow");

// function sum(a , b){
//     console.log(a+b);

// }
// arrow function

// function sum(a,b){
//     return a+b;
// }

// const arrowSum=(a,b) => {
//     console.log(a+b);
// };

// function mul(a,b){
//     return a*b;
// }

// const arrowMul = (a,b)=>{
//    return a*b;
// };

// function countvowels(str){
//     let count = 0;
//     for(const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u")
//             count++
//     }
//     console.log(count);
// }

// const countvowels = (str) => { let count = 0;
//     for(const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u")
//             count++
//     }
//     console.log(count);
// }

// foreach loop

// let arr = [2, 3, 4];

// arr.forEach(function printval(val){
//     console.log(val);
// });
    
// let num = [1, 3, 4, 5, 6, 2 ,9, 88888];

// num.forEach((num) =>{
//     console.log(num *num);
// })

// array methods

// let num = [99, 88, 77, 66];
// num.map((val)=>{
//     console.log(val);
// })


// let num = [99, 88, 77, 66];
// let evennum = num.filter((val)=>{
//     return val % 2 === 0;
// });
// console.log(evennum);

// reduce array

// let arr = [1, 3, 5, 90];

// const output = arr.reduce((res, curr)=> {
//     return res > curr ? res : curr;
// });
// console.log(output);


// let arr = [91, 93, 95, 90, 85, 80, 75];

// const output = arr.filter((ret)=> {
//     return ret > 90;
// });
// console.log(output);

// let n= prompt ("enter a number : ");

// let arr = [];

// for(let i =1; i<=n; i++){
//     arr[i-1]= i;
// }
// console.log(arr);

// let sum = arr.reduce ((res, curr)=>{
//     return res+curr;
// })

// console.log(sum);


// let mul = arr.reduce ((res, curr)=>{
//     return res*curr;
// })

// console.log(mul);

// DOM

// let newBtn = document.createElement("button");
// newBtn.innerText= "clickme!";
// newBtn.style.color= "white";
// newBtn.style.backgroundColor= "red";
// document.querySelector("body").prepend(newBtn);

// let para = document.querySelector("p");
// para.classList.add("newClass");

// Event

// let btn1 = document.querySelector("#btn1");
// btn1.onclick = () => {
//     console.log("btn1 was clicked");
//     let a = 25;
//     a++;
//     console.log(a);
// }

// let box = document.querySelector(".box");
// box.onmouseover = () =>{
//     console.log("you are inside div")
// }

// let btn1 = document.querySelector("#btn1");
// btn1.addEventListener("click", ()=>{
//     console.log("button 1 was clicked handler-1");
// });

// btn1.addEventListener("click", ()=>{
//     console.log("button 1 was clicked handler-2");
// });

// const handler3=()=>{
//     console.log("button 1 was clicked handler-3");
// };

// btn1.addEventListener("click", ()=>{
//     console.log("button 1 was clicked handler-4");
// });

// btn1.removeEventListener("click", ()=>{
//     console.log("button 1 was clicked handler3");
// });

// let modeBtn = document.querySelector(".mode");
// let body = document.querySelector("body");
// let currMode = "light";


// modeBtn.addEventListener("click", ()=>{
//     if (currMode === "light"){
//         currMode = "dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
        
//     }else{
//         currMode = "light";
//         body.classList.add("light");
//         body.classList.remove("dark");

//     }
//     console.log(currMode);
// });

const student = {
    fullName : "akshay",
    marks : 94.4,
    printMarks : function(){
        console.log("marks = ",this.marks);
    }

}
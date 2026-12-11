let numberOne =document.getElementById("numberOne")
let numberTwo =document.getElementById("numberTwo")
let operator =document.getElementById("operator")
let calculate =document.getElementById("calculate")
let store =document.getElementById("store");




calculate.addEventListener("click",()=>{
 
let inputONe =Number( numberOne.value);
let inputTwo =Number( numberTwo.value);

let updetOperator = operator.value;

if(updetOperator === "+"){
    let sum = inputONe + inputTwo;
    store.innerText=sum 
   
   
}
if(updetOperator === "-"){
    let sub = inputONe - inputTwo;
    store.innerText=sub 
   
   
}
if(updetOperator === "*"){
    let multi = inputONe * inputTwo;
    store.innerText=multi 
   
   
}
if(updetOperator === "/"){
    let div = inputONe / inputTwo;
    store.innerText=div 
   
   
}






})



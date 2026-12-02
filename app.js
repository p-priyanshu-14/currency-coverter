const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fcurr = document.querySelector(".from select")
const tcurr = document.querySelector(".to select")
const msg = document.querySelector(".final-msg")
let i=0;
for(let select of dropdown){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        }else if (select.name === "To" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
}
const updateex = async() => {
 let amount = document.querySelector(".amount input");
    let amtval =  amount.value;
    if(amtval == "" || amtval<1){
        amtval =1;
        amount.value = 1
    }
    
    let url = `${BASE_URL}${fcurr.value.toLowerCase()}.json`
    let response = await fetch(url);
    const data = await response.json();
    const rate = data[fcurr.value.toLowerCase()][tcurr.value.toLowerCase()];
    const crate = amtval*rate;
    msg.innerText = `${amtval}${fcurr.value} = ${crate}${tcurr.value}`;
}

btn.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateex();

})
window.addEventListener("load",()=>{
    updateex();
})
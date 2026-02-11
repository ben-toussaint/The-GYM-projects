const textbox=document.getElementById("textbox");
const toferinherts=document.getElementById("toferinherts");
const tocelisius=document.getElementById("tocelisius");
const results=document.getElementById("results");

let temp;


function converter(){
    if(toferinherts.checked){
        temp=Number(textbox.value);
        temp=(temp*9/5)+32; 
        results.textContent=temp.toFixed(1) +"°F"; 
    }
    else if(tocelisius.checked){
        temp=Number(textbox.value);
        temp= ( temp-32)*5/9;
        results.textContent=temp.toFixed(1)+"°C";
    }
}
converter();
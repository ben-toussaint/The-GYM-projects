function rollDice(){
    const numberOfDice=document.getElementById("numberOfDice").value;
    const diceResults=document.getElementById("diceResults");
    const diceimages=document.getElementById("diceimages");

    //Creating empty array to store in values and images
    const values=[];
    const imagesofDices=[];

    for(let i=0;i<numberOfDice;i++){
        let value=Math.floor(Math.random()*6)+1;
        values.push(value);

        imagesofDices.push(`<img src=images/${value}.png>`);

    }
    diceResults.textContent=`${values.join(', ')}`;
    diceimages.innerHTML=`${imagesofDices.join('   ')}`;


}
const max=100;
const min=1;

let guess;
let attempts=0;
let answer=Math.floor(Math.random()*max)+min;



for(attempts;guess!=answer;attempts++){
guess=window.prompt(`Guess a number between ${min} - ${max}:`);
guess=Number(guess);
if(guess<answer&&guess>0){
    window.alert("Guess to low")
}
else if(isNaN(guess)){
    window.alert("Please Enter a number.")
}
else if(guess>answer&&guess<=100){
    window.alert("Guess to high")
}
else if (guess==answer){

   window.alert(`Congratulation! Your guess was collect Your attempts were ${attempts}`)

}
else{
    window.alert("OUT OF RANGE!");
}
}
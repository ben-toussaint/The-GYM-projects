


function StartGenerating(){
    
    const Numbers="0123456789";
    const Uppercharacters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercharacters="abcdefghijklmnopqrstuvwxyz";
    const symbols="!@#$%^&*()_+{}|<>?";

    const passwordlength=12;
    const includeNumbers= document.getElementById('getnum').checked;
    const includeUppercase= document.getElementById('getupper').checked;
    const includeLowercase= document.getElementById('getlower').checked;
    const includesymbols= document.getElementById('getsymbols').checked;

    let selectedchar='';
    let password='';

    selectedchar+=includeNumbers? Numbers:'';
    selectedchar+=includeUppercase? Uppercharacters:'';
    selectedchar+=includeLowercase? lowercharacters:'';
    selectedchar+=includesymbols? symbols:''; 

    const genpass=document.getElementById('genpass');
    
    if(selectedchar.length===0){
        genpass.textContent=`Please selecte at list one character!`;
    }
    else{
        for(let i=0;i<passwordlength;i++){
            let randomIndex=Math.floor(Math.random()*selectedchar.length);
            password+=selectedchar[randomIndex];
        }
        genpass.textContent=password;
    }
}
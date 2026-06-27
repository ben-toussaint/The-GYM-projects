let count=document.getElementById('count');
let input=document.getElementById('text');
input.addEventListener('input',function (){
    count.textContent=input.value.split(' ').length;
})

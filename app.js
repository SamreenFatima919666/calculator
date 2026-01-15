let input = document.getElementById('input');
let sound = new Audio('click.mp3');
let buttons  = document.querySelectorAll('button');

for(let i = 0; i < buttons.length; i++){
    buttons[i].addEventListener('click', () =>{
        click.currentTime = 0;
        click.play();
    })
}



function clearValue(){
input.value="";

}
function addValue(value){
    input.value += value;
}

function result(){
    try{
        input.value =eval(input.value)
    }
    catch{
        input.value = 'error';
    }
}

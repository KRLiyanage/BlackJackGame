function main(){
   let confirm=document.getElementById('mainresult').innerHTML;
   if(confirm=="You Lost !"){
    alert("Game over! Pleace restart the game");
   }
   else{
    let x;
    do {
    x = Math.floor(Math.random() * 100/7.6);
    }while(x == 0);

    let currentTT = parseInt(document.getElementById('result').innerHTML);
    let total = currentTT + x;
    document.getElementById('result').innerHTML=total;

    if(total < 21){
        document.getElementById('mainresult').innerHTML = "Generate another card";
    }
        else if (total == 21)
        {
            document.getElementById('mainresult').innerHTML="You've Won!";
            alert("Congratulation");
        }
        else if(total > 21) {
            document.getElementById('mainresult').innerHTML="You Lost !";
            alert("Click restart to play again");
        }
    
    
    var img = document.createElement("img");
    img.src = x+".png";
    img.height=250;
    document.body.appendChild(img);
} }

function restart(){
    location.reload();
}
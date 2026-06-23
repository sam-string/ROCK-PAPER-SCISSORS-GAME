let userScore =0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara= document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

choices.forEach((choice)=>
{
    choice.addEventListener("click", ()=>{
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
});
});

const playGame =(userChoice) =>{
console.log("User choice =",userChoice);
const compChoice = genCompChoice();
console.log("comp choice=",compChoice);

if(userChoice === compChoice){
    drawGame();
} 
else {
    let userWin = true;
    if(userChoice ==="rock"){
        userWin = compChoice ==="paper"? false : true ;

    }else if (userChoice ==="paper"){
        userWin = compChoice ==="scissors" ? false : true;
    }else {
        userWin = compChoice ==="rock"? false : true ;
    }
    showWinner(userWin, userChoice , compChoice);
}
};

const genCompChoice =() =>{
    const options =["rock" , "paper" , "scissors"];
    const randIdx= Math.floor(Math.random()*3); //math.random geenrate random numbr between 0 and 1 as we need number between 0 to2 so we multiplied it by 3 , to remove the decimal that comed in the random index we use math.floor
    return options[randIdx];
};

const drawGame=() =>{
    console.log("game was draw");
    msg.innerText="GAME DRAW!PLAY AGAIN";
    msg.style.backgroundColor="#5D2E46"
}
 const showWinner =(userWin, userChoice , compChoice) => {
    if(userWin){
        console.log("you win")
        msg.innerText=`YOU WIN! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
        userScore++;
        userScorePara.innerText= userScore;
    }else {
        console.log("you lose");
        msg.innerText=`YOU LOSE. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor ="red";
        compScore++;
        compScorePara.innerText= compScore;
    }
};

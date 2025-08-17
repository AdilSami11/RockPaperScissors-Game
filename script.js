let UserScore = 0;
let CompScore = 0;
const ChoicesAccess = document.querySelectorAll(".choice");
const MyMessage = document.querySelector("#msg");
const UserScorePara = document.querySelector("#user-score");
const CompScorePara = document.querySelector("#comp-score");

// Computer Choice Random Generator:
const CompChoiceGen = () => {
  const Options = ["rock", "paper", " Scissor"];
  let RndIndx = Math.floor(Math.random() * 3); // floor convert decimal to 1 number
  return Options[RndIndx];
};
//----------------------------------------------------------------
const DrawGame = () => {
  MyMessage.innerHTML = "Game is Draw Play Again !";
  MyMessage.style.backgroundColor = "blue";
};
//----------------------------------------------------------------
// Winner Function:
const UserWinner = (UserWin, UserChoice, ComChoice) => {
  if (UserWin) {
    UserScore++;
    UserScorePara.innerHTML = UserScore;
    MyMessage.innerHTML = `You Win ! Your ${UserChoice} Beats ${ComChoice}`;
    MyMessage.style.backgroundColor = "Green";
  } else {
    CompScore++;
    CompScorePara.innerHTML = CompScore;
    MyMessage.innerHTML = `You Lose ! Comp ${ComChoice} Beats Your ${UserChoice}`;
    MyMessage.style.backgroundColor = "red";
  }
};
//-----------------------------------------------------------------
// Computer Choice Function:
const PlayGame = (UserChoice) => {
  // Gen computer Choice / Calling Comp Choice:
  const ComChoice = CompChoiceGen();
  if (UserChoice === ComChoice) {
    // Draw Function:
    DrawGame();
  } else {
    let UserWin = true;
    if (UserChoice === "rock") {
      // Remain Paper , Seccisor
      UserWin = ComChoice === "paper" ? false : true;
    } else if (UserChoice === "paper") {
      // Remain rock , Seccisor
      UserWin = ComChoice === " Scissor" ? false : true;
    } else {
      // paper , rock:
      UserWin = ComChoice === "rock" ? false : true;
    }
    UserWinner(UserWin, UserChoice, ComChoice);
  }
};
//------------------------------------------------------------------------------------------------
// Acccesing Choices from Document:
ChoicesAccess.forEach((choice) => {
  choice.addEventListener("click", () => {
    let UserChoice = choice.getAttribute("id");
    PlayGame(UserChoice);
  });
});

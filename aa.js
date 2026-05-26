userscore = 0;
compscore =0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");

let Scoreuser = document.querySelector("#Scoreuser");
let Scorecomp = document.querySelector("#Scorecomp");


const Compchoice = () =>
{
    const option =["rock" , "paper", "Scissor"]
    const redidx = Math.floor(Math.random() * 3);
    console.log(option[redidx]);
    return option[redidx];
};

const Draw = () =>
{
    msg.innerText="Game is Draw";
    msg.style.backgroundColor="Blue";
};

const showwinner = (userwin) =>
{
    if(userwin)
    {
        userscore++;
        Scoreuser.innerText = userscore;
        msg.innerText="Your Win 🏆";
        msg.style.backgroundColor="green";
    }
    else 
    {
        compscore++;
        Scorecomp.innerText=compscore;
        msg.innerText="You Loose 😢";
        msg.style.backgroundColor="red";
    }
};


const playgame =(userchoice)=>
{
    const computer = Compchoice();

    if (userchoice === computer)
    {
    
        Draw();

    }
    else
    {let userwin=true ;
        if (userchoice === "rock") {
      //scissors, paper
        userwin = computer === "paper" ? false : true;
    } else if (userchoice === "paper") {
      //rock, scissors
        userwin = computer === "Scissor" ? false : true;
    } else {
      //rock, paper
        userwin = computer === "rock" ? false : true;
    }
    showwinner(userwin);
    }
    };


    choices.forEach((choice) => {
    choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
    });
});

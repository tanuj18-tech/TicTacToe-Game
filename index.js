let gameinfo = document.querySelector('.gameinfo');
let boxes = document.querySelectorAll('.box');
let newgame = document.querySelector('.btn');

let currPlayer;
let gamegrid;

let winningposition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,4,8],
    [2,4,6],
    [0,3,6],

    [1,4,7],
    [2,5,8]
];

initgame();

function initgame()
{
    currPlayer = "X";
    gamegrid = ["","","","","","","","",""];
    //ui par clear
    boxes.forEach((box,idx)=>{
        box.innerText = "";
           boxes[idx].style.pointerEvents = "all";
            box.classList.remove("win");

    });

    newgame.classList.remove("active");
    gameinfo.innerText = "Current Player - "+currPlayer;
}

function checkgameOver(){
    let ans = "";
    
    winningposition.forEach((position)=>{

        if( gamegrid[position[0]] !== ""  && gamegrid[position[1]] !== "" && gamegrid[position[2]] !== ""  && gamegrid[position[0]] === gamegrid[position[1]] 
            && gamegrid[position[1]] === gamegrid[position[2]] ) 
            {

                if(gamegrid[position[0]]==="X") ans = "X";
                else ans = "Y";

                boxes[position[0]].classList.add("win");
                  boxes[position[1]].classList.add("win");
                    boxes[position[2]].classList.add("win");
                    
                    boxes.forEach((box)=>{
                        box.style.pointerEvents = "none";
                    })
            }
    });

    if(ans!==""){
        gameinfo.innerText = "Winner Player - " + ans;
        newgame.classList.add("active");
        return;
    }

    //game tie
    let fillcount = 0;
    gamegrid.forEach((g)=>{
        if(g!=="") fillcount++;
    })


    if(fillcount==9){
        gameinfo.innerText = "Game Tied!!";
        newgame.classList.add("active");
    }
    
};



function swapTurn(){

    if(currPlayer==="X") currPlayer = "O";
    else currPlayer = "X";

    gameinfo.innerText = "Current Player - "+currPlayer;
}





function handleclick(idx) {
    if(gamegrid[idx]===""){
        boxes[idx].innerText = currPlayer;
        boxes[idx].style.pointerEvents = "none";
        gamegrid[idx] = currPlayer;
        
        swapTurn();
        checkgameOver();
    }
    
    
}






boxes.forEach((box,idx)=>{
    box.addEventListener("click",()=>{
        handleclick(idx);
    });
});


newgame.addEventListener("click",initgame);
let boxes = document.querySelectorAll(".boxes");
let main = document.querySelector(".main-box");
let h2 = document.querySelector("h2");

let restart = document.querySelector("#Restart");

let turnO = true ;
boxes.forEach((box) =>{
    box.addEventListener("click" ,()=>{
    if(turnO){
    box.innerHTML = 'O';
    h2.innerText = "Turn of X"
    turnO = false;
    }else{
        box.innerHTML = 'X';
        h2.innerText = "Turn of O"
        turnO = true;
    }
    box.classList.add("disabled");

    checkWinner();
  });

});

let winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const checkWinner = ()=>{
for(pattern of winPattern){

        let pos1 = boxes[pattern[0]].innerHTML ;
        let pos2 = boxes[pattern[1]].innerHTML;
        let pos3 = boxes[pattern[2]].innerHTML;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 == pos3){
                h2.innerText = `Winner is ${pos1}`;

                document.querySelector("body").style.backgroundColor = "green";
                
            }
        } 
        

    }

}

restart.addEventListener("click" , ()=>{
    for(box of boxes){
        box.innerHTML = "";
        box.classList.remove("disabled");
        document.querySelector("body").style.backgroundColor = "white";
    }
})


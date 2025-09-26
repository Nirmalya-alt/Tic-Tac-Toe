
let boxes = document.querySelectorAll(".box");
let msgBox = document.querySelector(".messege");
let newBtn = document.querySelector("#new-btn");
let resetBtn = document.querySelector("#reset");
let msg = document.querySelector("#msg");

let turn = "O";
let moves = 0;

const patterns = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // columns
  [0,4,8],[2,4,6]          // diagonals
];

// reset game
function reset() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerText = "";
    boxes[i].disabled = false;
  }
  turn = "O";
  moves = 0;
  msgBox.classList.add("hide");
}

// check winner
function checkwin() {
  for (let i = 0; i < patterns.length; i++) {
    let [a, b, c] = patterns[i];

    let pos1 = boxes[a].innerText;
    let pos2 = boxes[b].innerText;
    let pos3 = boxes[c].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      msg.innerText = "Winner: " + pos1;
      msgBox.classList.remove("hide");

      for (let j = 0; j < boxes.length; j++) {
        boxes[j].disabled = true;
      }
      return true;
    }
  }
  return false;
}

// main game
for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", function() {
    boxes[i].innerText = turn;
    boxes[i].disabled = true;

    // switch turn
    if (turn === "O") {
      turn = "X";
    } else {
      turn = "O";
    }

    moves++;

    // check win or draw
    if (checkwin()) return;

    if (moves === 9) {
      msg.innerText = "It's a Draw!";
      msgBox.classList.remove("hide");
    }
  });
}

// button actions
resetBtn.addEventListener("click", reset);
newBtn.addEventListener("click", reset);

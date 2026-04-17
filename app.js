// Start of the game

const playButton = document.getElementById("playButton");
if (playButton) {
  playButton.addEventListener("click", startGame);
}

function startGame() {
   window.location.href = "screen1.html";
}

const winSound = new Audio("https://codehs.com/uploads/23af2d70ed61a046633da47b42af7a49");
function playWinSound() {
  winSound.currentTime = 0;
  winSound.play();
}

const loseSound = new Audio("https://codehs.com/uploads/4eb1cd504d97f217c686efcf2700b558");
function playLoseSound() {
  loseSound.currentTime = 0;
  loseSound.play();
}

// Questions and answers array

const quiz = [
  {
    question: "Who is the 'King of Pop'?",
    options: ["Michael Jackson", "Elvis Presley", "Justin Bieber"],
    answer: "Michael Jackson",
    nextPage: "screen2.html"
  },
  {
    question: "Which band released the album 'Abbey Road'?",
    options: ["Queen", "The Rolling Stones", "The Beatles", "Aerosmith"],
    answer: "The Beatles",
    nextPage: "screen3.html"
  },
  {
    question: "What song starts with 'Just a small town girl...'?",
    options: [
      "Bohemian Rhapsody",
      "Sweet Child O' Mine",
      "Don't Stop Believin'",
      "About A Girl"
    ],
    answer: "Don't Stop Believin'",
    nextPage: "screen4.html"
  },
  {
    question: "Which artist performed 'Single Ladies'?",
    options: ["Beyoncé", "Adele", "Rihanna"],
    answer: "Beyoncé",
    nextPage: "winScreen.html"
    
  }
];


//These functions load each question in the array.

function loadQuestion(index) {
  const q = quiz[index];

  document.getElementById("questionText").innerText = q.question;

  const optionButtons = document.querySelectorAll(".option");

  optionButtons.forEach((btn, i) => {
    const textDiv = btn.querySelector(".button");
    textDiv.innerText = q.options[i];

    btn.onclick = () => {
      chooseAnswer(q.options[i], q.answer, q.nextPage);
    };
  });
}


// This function tells what to do if the answer is true or false.

function chooseAnswer(selected, correctAnswer, nextPage) {
  if (selected === correctAnswer) {

    // WIN CONDITION
    if (nextPage === "winScreen.html") {
      playWinSound(); 
      setTimeout(() => {
        window.location.href = "winScreen.html";
      }, 2000); 
      return;
    }

    // NEXT QUESTION
    window.location.href = nextPage;

  } else {

    // LOSE CONDITION
    playLoseSound(); 
    setTimeout(() => {
      window.location.href = "youLose.html";
    }, 2000);
  }
}